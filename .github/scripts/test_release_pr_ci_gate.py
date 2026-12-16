#!/usr/bin/env python3
import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
class NodeGateTests(unittest.TestCase):
 def test_classifier_owns_full_jobs(self):
  w=(ROOT/'.github/workflows/ci.yml').read_text(); self.assertIn('classify production CI',w); self.assertNotIn('>> "$GITHUB_OUTPUT"',w)
  self.assertEqual(w.count('needs: classify-production-ci'),3); self.assertEqual(w.count("if: needs.classify-production-ci.outputs.run_full == 'true'"),3)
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


class ControlTests(unittest.TestCase):
    def test_control_dispatch(self):
        import json
        import os
        import textwrap
        from unittest.mock import patch

        workflow = (ROOT / ".github/workflows/release-pr-readiness.yml").read_text()
        self.assertIn("  bootstrap-564:", workflow)
        script = textwrap.dedent(workflow.split("shell: python\n        run: |\n")[1])
        repo = dict(full_name="team-telnyx/telnyx-node")
        sha = "5fd938c9b389a3eb689350a1817eda89f5cbe62a"
        base = "0dd743acaeb8e745fa95c23d39b2f2f69d07a5ff"
        env = dict(GITHUB_REPOSITORY=repo["full_name"], GITHUB_EVENT_NAME="workflow_dispatch",
                   GITHUB_REF="refs/heads/ci/readiness-control", GITHUB_REF_PROTECTED="true",
                   INPUT_PR_NUMBER="564", INPUT_EXPECTED_HEAD=sha, GITHUB_RUN_ID="123")
        pr = dict(number=564, state="open", head=dict(ref="ci/trusted-readiness", sha=sha, repo=repo),
                  base=dict(ref="master", sha=base, repo=repo))
        run = dict(id=49780439181, workflow_id=183884775, path=".github/workflows/ci.yml",
                   event="pull_request", status="completed", conclusion="success", repository=repo,
                   head_sha=sha, head_branch=pr["head"]["ref"], head_repository=repo, pull_requests=[pr])
        jobs = [dict(name=name, conclusion="success") for name in ("build", "lint", "test")]

        def check(error=None, *, inputs=env, ci=run, rows=jobs, pulls=None):
            pages = [[pr]] if pulls is None else pulls
            root = "repos/team-telnyx/telnyx-node"
            run_path = f"{root}/actions/runs/49780439181"
            reads = iter([
                (["gh", "api", run_path], ci),
                (["gh", "api", f"{run_path}/jobs?per_page=100"], dict(jobs=rows)),
                (["gh", "api", "--paginate", "--slurp", f"{root}/pulls?state=open&per_page=100"], pages),
            ])

            def read(args):
                expected, response = next(reads)
                self.assertEqual(args, expected)
                return json.dumps(response)

            with patch.dict(os.environ, inputs, clear=True), patch("subprocess.check_output",
                    side_effect=read), patch("subprocess.run") as publish:
                if error:
                    with self.assertRaisesRegex(SystemExit, error):
                        exec(script, {})
                    publish.assert_not_called()
                else:
                    exec(script, {})
                    self.assertIsNone(next(reads, None))
                    publish.assert_called_once()
                    args = publish.call_args.args[0]
                    self.assertIn(f"repos/team-telnyx/telnyx-node/statuses/{sha}", args)
                    self.assertIn("context=release-provenance", args)
                    self.assertIn("state=success", args)

        check()
        for field, value in [("GITHUB_REF", "refs/heads/master"), ("GITHUB_REF_PROTECTED", "false"),
                             ("INPUT_PR_NUMBER", "565"), ("INPUT_EXPECTED_HEAD", "a" * 40)]:
            check("Invalid dispatch", inputs=dict(env, **{field: value}))
        check("Invalid CI", ci=dict(run, conclusion="failure"))
        check("Invalid CI", ci=dict(run, pull_requests=[]))
        check("Invalid CI", ci=dict(run, head_sha="b" * 40))
        check("Unexpected PR", pulls=[[dict(pr, number=565)]])
        check("Missing successful jobs", rows=jobs[:-1])
        check("Ambiguous or stale", pulls=[[pr], [dict(pr, number=565)]])
        check("Unexpected PR", pulls=[[dict(pr, head=dict(pr["head"], ref="release-please--master"))]])
        check("Unexpected PR", pulls=[[dict(pr, base=dict(pr["base"], sha="b" * 40))]])


if __name__=='__main__': unittest.main()
