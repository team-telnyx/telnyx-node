#!/usr/bin/env python3
# pyright: basic
from __future__ import annotations

import unittest
import importlib.util
from pathlib import Path

MODULE_PATH = Path(__file__).with_name("classify_production_ci.py")
spec = importlib.util.spec_from_file_location("classify_production_ci", MODULE_PATH)
assert spec and spec.loader
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class FakeVerifier:
    def __init__(self, result=False, error=None):
        self.result = result
        self.error = error
        self.calls = []

    def is_verified_release_merge(self, repository, sha, default_branch):
        self.calls.append((repository, sha, default_branch))
        if self.error:
            raise self.error
        return self.result


def push(branch, sha="a" * 40, message="ordinary commit"):
    return {
        "event_name": "push",
        "ref": f"refs/heads/{branch}",
        "after": sha,
        "repository": {"full_name": "team-telnyx/telnyx-cli", "default_branch": "main"},
        "head_commit": {"message": message},
    }


class ProductionCIWorkflowContractTests(unittest.TestCase):
    def test_full_ci_runs_complete_jest_suite(self):
        workflow = (MODULE_PATH.parents[1] / "workflows" / "ci.yml").read_text()
        self.assertIn("\n  test:\n", workflow)
        self.assertIn("name: test", workflow)
        self.assertIn("run: ./scripts/test", workflow)
        self.assertIn("needs: classify-production-ci", workflow)


class ClassificationTests(unittest.TestCase):
    def test_release_pr_runs_full_ci(self):
        event = {
            "event_name": "pull_request",
            "pull_request": {
                "head": {"ref": "release-please--branches--main"},
                "base": {"ref": "main"},
            },
            "repository": {"full_name": "team-telnyx/telnyx-cli", "default_branch": "main"},
        }
        decision = module.classify_event(event, FakeVerifier())
        self.assertTrue(decision.run_full)
        self.assertEqual("release_pr_full", decision.mode)

    def test_ordinary_pr_runs_full_ci(self):
        event = {
            "event_name": "pull_request",
            "pull_request": {"head": {"ref": "fix/example"}, "base": {"ref": "main"}},
            "repository": {"full_name": "team-telnyx/telnyx-cli", "default_branch": "main"},
        }
        decision = module.classify_event(event, FakeVerifier())
        self.assertTrue(decision.run_full)
        self.assertEqual("ordinary_pr_full", decision.mode)

    def test_next_push_is_lightweight(self):
        decision = module.classify_event(push("next"), FakeVerifier())
        self.assertFalse(decision.run_full)
        self.assertEqual("next_lightweight", decision.mode)

    def test_release_branch_push_is_deduplicated(self):
        decision = module.classify_event(push("release-please--branches--main"), FakeVerifier())
        self.assertFalse(decision.run_full)
        self.assertEqual("release_branch_push_lightweight", decision.mode)

    def test_verified_release_merge_skips_duplicate_full_ci(self):
        verifier = FakeVerifier(result=True)
        decision = module.classify_event(push("main"), verifier)
        self.assertFalse(decision.run_full)
        self.assertEqual("verified_release_merge_lightweight", decision.mode)
        self.assertEqual(1, len(verifier.calls))

    def test_unverified_default_push_runs_full_ci(self):
        decision = module.classify_event(push("main"), FakeVerifier(result=False))
        self.assertTrue(decision.run_full)
        self.assertEqual("ordinary_push_full", decision.mode)

    def test_api_failure_fails_safe_to_full_ci(self):
        decision = module.classify_event(push("main"), FakeVerifier(error=RuntimeError("503")))
        self.assertTrue(decision.run_full)
        self.assertEqual("ordinary_push_full", decision.mode)
        self.assertIn("verification unavailable", decision.reason)

    def test_other_branch_push_runs_full_ci(self):
        decision = module.classify_event(push("feature/example"), FakeVerifier())
        self.assertTrue(decision.run_full)
        self.assertEqual("ordinary_push_full", decision.mode)


class ReleaseMergeVerifierTests(unittest.TestCase):
    def make_api(self, *, tree_match=True, missing_check=None, ambiguous=False):
        sha = "a" * 40
        head = "b" * 40
        checks = [
            ("build", "github-actions"),
            ("lint", "github-actions"),
            ("test", "github-actions"),
            ("protected-paths", "github-actions"),
            ("release doctor", "github-actions"),
            ("Analyze (actions)", "github-actions"),
            ("Analyze (go)", "github-actions"),
            ("CodeQL", "github-advanced-security"),
        ]
        runs = [
            {
                "name": name,
                "status": "completed",
                "conclusion": "success",
                "app": {"slug": app},
                "completed_at": "2026-08-17T22:00:00Z",
            }
            for name, app in checks
            if name != missing_check
        ]
        pull = {
            "number": 85,
            "state": "closed",
            "merged_at": "2026-08-17T22:00:00Z",
            "merge_commit_sha": sha,
            "title": "release: 0.28.0",
            "base": {"ref": "main"},
            "head": {"ref": "release-please--branches--main", "sha": head},
        }
        pulls = [pull, dict(pull, number=86)] if ambiguous else [pull]
        payloads = {
            f"repos/team-telnyx/telnyx-cli/commits/{sha}/pulls?per_page=100": pulls,
            f"repos/team-telnyx/telnyx-cli/git/commits/{sha}": {"tree": {"sha": "c" * 40}},
            f"repos/team-telnyx/telnyx-cli/git/commits/{head}": {
                "tree": {"sha": ("c" if tree_match else "d") * 40}
            },
            f"repos/team-telnyx/telnyx-cli/commits/{head}/check-runs?per_page=100": {
                "check_runs": runs
            },
            f"repos/team-telnyx/telnyx-cli/commits/{head}/status": {
                "statuses": [{"context": "release-provenance", "state": "success"}]
            },
        }
        return module.StaticAPI(payloads), sha

    def test_exact_release_merge_with_exact_head_checks_is_verified(self):
        api, sha = self.make_api()
        verifier = module.GitHubReleaseMergeVerifier(api)
        self.assertTrue(verifier.is_verified_release_merge("team-telnyx/telnyx-cli", sha, "main"))

    def test_ambiguous_associated_release_prs_fail_closed(self):
        api, sha = self.make_api(ambiguous=True)
        verifier = module.GitHubReleaseMergeVerifier(api)
        self.assertFalse(verifier.is_verified_release_merge("team-telnyx/telnyx-cli", sha, "main"))

    def test_tree_mismatch_fails_closed(self):
        api, sha = self.make_api(tree_match=False)
        verifier = module.GitHubReleaseMergeVerifier(api)
        self.assertFalse(verifier.is_verified_release_merge("team-telnyx/telnyx-cli", sha, "main"))

    def test_missing_required_check_fails_closed(self):
        api, sha = self.make_api(missing_check="test")
        verifier = module.GitHubReleaseMergeVerifier(api)
        self.assertFalse(verifier.is_verified_release_merge("team-telnyx/telnyx-cli", sha, "main"))

    def test_non_success_release_provenance_status_fails_closed(self):
        api, sha = self.make_api()
        api.payloads[f"repos/team-telnyx/telnyx-cli/commits/{'b' * 40}/status"] = {
            "statuses": [{"context": "release-provenance", "state": "pending"}]
        }
        verifier = module.GitHubReleaseMergeVerifier(api)
        self.assertFalse(verifier.is_verified_release_merge("team-telnyx/telnyx-cli", sha, "main"))


class ReleaseHeadTest(unittest.TestCase):
    def test_classifier_failure_fails_required_checks_before_checkout(self):
        workflow = (Path(__file__).resolve().parents[1] / "workflows/ci.yml").read_text()
        jobs = workflow.split("    needs: ")[1:]
        self.assertEqual(len(jobs), 3)
        for job in jobs:
            condition, steps = job.split("    steps:\n", 1)
            self.assertIn("!cancelled() && (needs.classify-production-ci.result != 'success' ||", condition)
            self.assertIn("needs.classify-production-ci.outputs.run_full == 'true'", condition)
            self.assertTrue(steps.startswith("      - name: Require successful CI classification\n        if: ${{ needs.classify-production-ci.result != 'success' }}\n        run: exit 1\n"))

    def test_no_delay_or_queries_for_unrelated_events(self):
        from unittest.mock import Mock, patch

        repo = {"full_name": "team-telnyx/telnyx-node", "default_branch": "master"}
        for name, ref, owner in [("push", "release-please--branches--master", repo),
                                 ("pull_request", "feature", repo),
                                 ("pull_request", "release-please--branches--master", {"full_name": "fork/sdk"})]:
            head = {"repo": owner, "sha": "a" * 40, "ref": ref}
            pr = {"number": 9, "state": "open", "head": head, "base": {"ref": "master", "repo": repo}}
            get = Mock()
            with patch.object(module.time, "sleep") as sleep:
                self.assertFalse(module.superseded_release({"repository": repo, "event_name": name,
                                                           "number": 9, "pull_request": pr}, get))
                get.assert_not_called()
                sleep.assert_not_called()

    def test_only_confirmed_obsolete_heads_stop_before_outputs(self):
        import json
        import os
        import tempfile
        from unittest.mock import patch

        repo = {"full_name": "team-telnyx/telnyx-node", "default_branch": "master"}
        head = {"ref": "release-please--branches--master", "repo": repo, "sha": "a" * 40}
        pr = {"number": 9, "state": "open", "head": head, "base": {"ref": "master", "repo": repo}}
        newer = dict(pr, head=dict(head, sha="b" * 40))
        event = {"repository": repo, "number": 9, "pull_request": pr}
        for responses, stopped in [([newer, newer], True), ([pr], False), ([newer, pr], False),
                                   ([newer, dict(pr, head=dict(head, sha="c" * 40))], False),
                                   ([OSError()], False), ([{}], False), ([newer, {}], False), ([dict(newer, number=10)], False),
                                   ([dict(newer, state="closed")], False)]:
            with self.subTest(responses=responses), tempfile.TemporaryDirectory() as tmp:
                source, output = Path(tmp) / "event", Path(tmp) / "output"
                source.write_text(json.dumps(event))
                env = {"GH_TOKEN": "test", "GITHUB_EVENT_NAME": "pull_request", "GITHUB_OUTPUT": str(output)}
                with patch.dict(os.environ, env, clear=True), patch.object(module.time, "sleep") as sleep, \
                        patch.object(module.GitHubAPI, "get", side_effect=responses) as get:
                    result = module.main(["--event-path", str(source)])
                if stopped:
                    self.assertNotEqual(result, 0)
                    self.assertFalse(output.exists())
                    self.assertEqual(get.call_count, 2)
                    sleep.assert_any_call(20)
                else:
                    self.assertEqual(result, 0)
                    self.assertIn("run_full=true", output.read_text())


class RunningGuard(unittest.TestCase):
    def test_running_guard(self) -> None:
        import os
        import sys
        import json
        import tempfile
        from unittest.mock import patch

        repo = {"full_name": "team-telnyx/telnyx-ruby", "default_branch": "master"}
        head = {"ref": "release-please--branches--master", "repo": repo, "sha": "a" * 40}
        pr = {"number": 9, "state": "open", "head": head, "base": {"ref": "master", "repo": repo}}
        newer = dict(pr, head=dict(head, sha="b" * 40))
        event = {"repository": repo, "number": 9, "pull_request": pr}
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp) / "event"
            source.write_text(json.dumps(event))
            env = {"CI_HEAD_TOKEN": "test", "GITHUB_EVENT_NAME": "pull_request"}
            args = ["--event-path", str(source), "--watch", sys.executable, "-c"]
            with patch.dict(os.environ, env, clear=True), patch.object(module.time, "sleep"), \
                    patch.object(module.GitHubAPI, "get", side_effect=[newer, newer]):
                self.assertEqual(module.main([*args, "raise SystemExit(7)"]), 1)
            started = Path(tmp) / "started"
            child = "import os,sys,time,pathlib; assert 'CI_HEAD_TOKEN' not in os.environ; "
            child += "pathlib.Path(sys.argv[1]).touch(); time.sleep(6)"

            def live(_path: str) -> object:
                return newer if started.exists() else pr

            with patch.dict(os.environ, env, clear=True), patch.object(module, "POLL_SECONDS", 0.05), \
                    patch.object(module.GitHubAPI, "get", side_effect=live):
                self.assertEqual(module.main([*args, child, str(started)]), 1)
                self.assertTrue(started.exists())

            moving = dict(pr, head=dict(head, sha="c" * 40))
            for reads in ([pr], [newer, pr], [newer, moving], [RuntimeError()], [newer, OSError()]):
                with patch.dict(os.environ, env, clear=True), patch.object(module.time, "sleep"), \
                        patch.object(module.GitHubAPI, "get", side_effect=reads):
                    self.assertEqual(module.main([*args, "raise SystemExit(7)"]), 7)


    def test_repeated_term_cannot_interrupt_cleanup(self) -> None:
        import os
        import sys
        import signal
        import select
        import subprocess

        # A stubborn child sends a second TERM exactly during the grace period.
        child = """
import os, signal, time
parent = os.getppid()
signal.signal(signal.SIGTERM, lambda *_: os.kill(parent, signal.SIGTERM))
# Only the grandchild announces readiness, after ignoring TERM.
if os.fork() == 0:
    signal.signal(signal.SIGTERM, signal.SIG_IGN)
    print(os.getpgrp(), flush=True)
time.sleep(15)
"""
        args = [sys.executable, str(MODULE_PATH), "--watch", sys.executable, "-c", child]
        with subprocess.Popen(args, stdout=subprocess.PIPE, env={}) as wrapper:
            stream = wrapper.stdout
            assert stream is not None
            self.assertTrue(select.select([stream], [], [], 5)[0])
            pid = int(stream.readline())
            try:
                wrapper.terminate()
                self.assertEqual(wrapper.wait(timeout=8), 143)
                # EOF proves the child and grandchild did not outlive the wrapper.
                self.assertTrue(select.select([stream], [], [], 1)[0], "child survived cleanup")
                self.assertEqual(stream.read(1), b"")
            finally:
                if not select.select([stream], [], [], 0)[0]:
                    os.killpg(pid, signal.SIGKILL)

    def test_guard_shell(self) -> None:
        workflow = (MODULE_PATH.parents[1] / "workflows" / "ci.yml").read_text()
        import re

        expected = [
            ('lint', './scripts/bootstrap'),
            ('lint', './scripts/lint'),
            ('test', './scripts/bootstrap'),
            ('test', './scripts/test'),
            ('build', './scripts/bootstrap'),
            ('build', './scripts/build'),
            ('build', './scripts/test-package-imports'),
            ('build', 'pnpm --dir packages/mcp-server test:deno-execute'),
        ]
        shell = "shell: python3 .github/scripts/classify_production_ci.py --watch bash -e {0}"
        token = (
            "          CI_HEAD_TOKEN: ${{ github.event_name == 'pull_request' && "
            "github.event.pull_request.head.repo.full_name == github.repository && "
            "startsWith(github.head_ref, 'release-please--') && github.token || '' }}"
        )
        # Scope every assertion to a single job and step, including unnamed installs.
        jobs = re.split(r"(?m)^  ([\w-]+):$", workflow)
        for job, command in expected:
            with self.subTest(job=job, command=command):
                body = jobs[jobs.index(job) + 1]
                steps = body.split("\n      - ")[1:]
                matches = [step for step in steps if any(
                    line.strip() in (command, "run: " + command) for line in step.splitlines()
                )]
                self.assertEqual(len(matches), 1)
                lines = matches[0].splitlines()
                self.assertIn(shell, [line.lstrip() for line in lines if not line.startswith("          ")])
                env = lines.index("        env:")
                self.assertIn(token, lines[env + 1:])


if __name__ == "__main__":
    unittest.main()
