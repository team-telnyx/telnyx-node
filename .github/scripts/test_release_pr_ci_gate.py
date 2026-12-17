#!/usr/bin/env python3
import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
class CITriggerTests(unittest.TestCase):
    def test_only_development_ci_branches_defer_to_pr_checks(self):
        ci = (ROOT / ".github/workflows/ci.yml").read_text(encoding="utf-8")
        push, pr = ci.split("  pull_request:\n", 1)
        patterns = [line.strip()[3:-1] for line in push.splitlines()
                    if line.strip().startswith("- '")]
        self.assertEqual(patterns[-2:], ["!ci/*", "ci/readiness-control"])
        self.assertEqual(patterns[0], "**")
        self.assertIn("codegen/stl/**", patterns)
        self.assertEqual(pr.split("\n\n", 1)[0].split("branches-ignore:\n")[1].splitlines(),
                         ["      - 'stl-preview-head/**'", "      - 'stl-preview-base/**'"])


class NodeGateTests(unittest.TestCase):
 def test_classifier_owns_full_jobs(self):
  w=(ROOT/'.github/workflows/ci.yml').read_text(); self.assertIn('classify production CI',w); self.assertNotIn('>> "$GITHUB_OUTPUT"',w)
  self.assertEqual(w.count('needs: classify-production-ci'),3); self.assertEqual(w.count("if: ${{ !cancelled() && (needs.classify-production-ci.result != 'success' || needs.classify-production-ci.outputs.run_full == 'true') }}"),3)
  for t in ('test_classify_production_ci.py','test_validate_next_provenance.py','test_verify_npm_release.py'): self.assertIn(t,w)
 def test_lightweight_next(self):
  w=(ROOT/'.github/workflows/next-readiness.yml').read_text(); self.assertIn('validate_next_provenance.py',w); self.assertNotIn('./scripts/lint',w); self.assertNotIn('./scripts/build',w)
 def test_npm_availability(self):
  w=(ROOT/'.github/workflows/release-please.yml').read_text(); self.assertIn('Verify NPM release availability',w); self.assertIn('verify_npm_release.py',w); self.assertNotIn('release-pr-auto-merge.yml',w); self.assertNotIn('Dispatch exact-head release PR gate',w)
 def test_release_sync_preserves_generated_lockfile(self):
  w=(ROOT/'.github/workflows/release-please.yml').read_text()
  self.assertIn('pnpm/action-setup@b906affcce14559ad1aafd4ab0e942779e9f58b1',w)
  self.assertIn('copy_package_version.py',w)
  self.assertIn('git diff --exit-code origin/next -- pnpm-lock.yaml',w)
  self.assertIn('pnpm install --frozen-lockfile --ignore-scripts',w)
  self.assertNotIn('pnpm install --lockfile-only --ignore-scripts',w)
  self.assertNotIn('pnpm exec prettier --write pnpm-lock.yaml',w)
  self.assertNotIn('git add pnpm-lock.yaml',w)
 def test_readiness_dry_run(self):
  w=(ROOT/'.github/workflows/release-pr-readiness.yml').read_text(); self.assertIn('--dry-run',w); self.assertNotIn('--merge',w)


class ReadinessTests(unittest.TestCase):
    def test_readiness_resolves_live_ci_head(self):
        import json
        import os
        import subprocess
        import tempfile
        import textwrap

        workflow = Path(".github/workflows/release-pr-readiness.yml").read_text()
        self.assertIn("workflow_run:", workflow)
        self.assertNotIn("pull_request_target:", workflow)
        script = textwrap.dedent(workflow.split("id: candidate", 1)[1].split("run: |", 1)[1].split("\n      - name:", 1)[0])
        repo = {"full_name": "team-telnyx/telnyx-node"}
        sha = "a" * 40
        ci = dict(event="pull_request", workflow_id=183884775, path=".github/workflows/ci.yml",
                  head_sha=sha, head_branch="feature", head_repository=repo, repository=repo,
                  status="completed", conclusion="success", pull_requests=[])
        pr = dict(number=42, state="open", base=dict(ref="master", repo=repo),
                  head=dict(sha=sha, ref="feature", repo=repo))
        with tempfile.TemporaryDirectory(dir=".") as tmp:
            root = Path(tmp).resolve()
            gh = root / "gh"
            gh.write_text('#!/bin/sh\nprintf "%s" "$PAGES"\n')
            gh.chmod(0o755)
            output = root / "out"
            event = root / "event"

            def check(run, prs, expected=None, *, error=None, **overrides):
                output.write_text("")
                event.write_text(json.dumps({"workflow_run": run}))
                env = dict(PATH=f"{root}:{os.environ['PATH']}", GITHUB_EVENT_PATH=str(event),
                           GITHUB_OUTPUT=str(output), GITHUB_REPOSITORY=repo["full_name"],
                           GITHUB_REF="refs/heads/master", GITHUB_REF_PROTECTED="true",
                           GITHUB_EVENT_NAME="workflow_run", PAGES=json.dumps(prs))
                env.update(overrides)
                result = subprocess.run(["bash", "-c", script], env=env, capture_output=True, text=True)
                if error:
                    self.assertEqual(result.stderr.strip(), error)
                    self.assertNotEqual(result.returncode, 0)
                    self.assertEqual(output.read_text(), "")
                else:
                    self.assertEqual(result.returncode, 0, result.stderr)
                    self.assertEqual(output.read_text().splitlines(),
                                     ["pr_number=42", f"head_sha={sha}", f"candidate={expected}"])

            check(ci, [[pr]], "false")
            bad_ci = "Unexpected CI run"
            for field, value, reason in [
                ("event", "push", bad_ci), ("workflow_id", 1, bad_ci), ("path", "wrong", bad_ci),
                ("head_sha", "b" * 40, "Stale or ambiguous head"), ("head_branch", "other", "Source mismatch"),
                ("head_repository", None, "Source mismatch"), ("conclusion", "failure", bad_ci),
            ]:
                check(dict(ci, **{field: value}), [[pr]], error=reason)
            check(ci, [[pr], [dict(pr, number=43)]], error="Stale or ambiguous head")
            check(ci, [[dict(pr, state="closed")]], error="Unexpected PR base or state")
            link = dict(number=42, head=dict(sha=sha))
            check(dict(ci, pull_requests=[link]), [[pr]], "false")
            for links in [[dict(link, number=43)], [dict(link, head=dict(sha="b" * 40))], [link, link]]:
                check(dict(ci, pull_requests=links), [[pr]], error="PR association mismatch")

            release = "release-please--branches--master"
            candidate = dict(pr, head=dict(pr["head"], ref=release))
            check(dict(ci, head_branch=release), [[candidate]], "true")
            fork = dict(full_name="other/telnyx-go")
            check(dict(ci, head_branch=release, head_repository=fork),
                  [[dict(candidate, head=dict(candidate["head"], repo=fork))]], error="Unexpected release source")

            dispatch = dict(GITHUB_EVENT_NAME="workflow_dispatch", INPUT_PR_NUMBER="42", INPUT_EXPECTED_HEAD=sha)
            check({}, [[candidate]], "true", **dispatch)
            check({}, [[pr]], error="Expected release PR", **dispatch)
            for key, value, message in [
                ("INPUT_PR_NUMBER", "43", "Expected release PR"),
                ("INPUT_EXPECTED_HEAD", "b" * 40, "Stale or ambiguous head"),
                ("GITHUB_REF_PROTECTED", "false", "Expected protected master"),
                ("GITHUB_REF", "refs/heads/ci/readiness-control", "Expected protected master"),
            ]:
                check({}, [[candidate]], error=message, **dict(dispatch, **{key: value}))

    def test_readiness_ci_and_concurrency(self):
        workflow = Path(".github/workflows/release-pr-readiness.yml").read_text()
        self.assertIn("group: release-pr-readiness-${{ github.event.workflow_run.head_sha || inputs.expected_head }}", workflow)
        self.assertIn("cancel-in-progress: false", workflow)
        ci = Path(".github/workflows/ci.yml").read_text()
        self.assertIn("python3 .github/scripts/test_release_pr_ci_gate.py -v", ci)
        self.assertIn("types: [opened, synchronize, reopened, ready_for_review]", ci)


if __name__=='__main__': unittest.main()
