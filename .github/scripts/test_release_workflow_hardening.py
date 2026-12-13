#!/usr/bin/env python3
"""Fleet release-workflow hardening regression tests."""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import tempfile
import textwrap
import unittest
from pathlib import Path

from release_pr_auto_merge import GateError, GateConfig, require_version_only_change


class ReleaseWorkflowHardeningTests(unittest.TestCase):
    def test_mixed_manifests_allow_only_the_expected_version_field(self):
        cases: list[tuple[str, str, str, str]] = [
            ("toml-version", "version = \"4.179.0\"\ndependencies = [\"safe\"]\n", "version = \"4.178.0\"\ndependencies = [\"safe\"]\n", "4.179.0"),
            ("json-version", '{\n  "version": "7.20.0",\n  "dependencies": {}\n}\n', '{\n  "version": "7.19.0",\n  "dependencies": {}\n}\n', "7.20.0"),
            ("gradle-version", 'version = "6.92.0" // x-release-please-version\ndependencies {}\n', 'version = "6.91.0" // x-release-please-version\ndependencies {}\n', "6.92.0"),
        ]
        for kind, head, next_text, version in cases:
            with self.subTest(kind=kind):
                require_version_only_change(kind, head, next_text, version)
                with self.assertRaisesRegex(GateError, "changed outside its marked version field"):
                    require_version_only_change(kind, self._drift(kind, head), next_text, version)

    @staticmethod
    def _drift(kind: str, text: str) -> str:
        if kind == "toml-version":
            return text.replace("safe", "stale")
        if kind == "json-version":
            return text.replace('"dependencies": {}', '"dependencies": {"standardwebhooks": "^1.0.0"}')
        return text.replace("dependencies {}", 'dependencies { implementation("stale:dependency:1") }')

    def test_fleet_manifest_policy_is_fail_closed(self):
        expected: dict[str, tuple[dict[str, str], set[str]]] = {
            "team-telnyx/telnyx-python": ({"pyproject.toml": "toml-version"}, set()),
            "team-telnyx/telnyx-node": ({"package.json": "json-version"}, {"pnpm-lock.yaml"}),
            "team-telnyx/telnyx-java": ({"build.gradle.kts": "gradle-version"}, set()),
            "team-telnyx/telnyx-ruby": ({}, {"telnyx.gemspec"}),
            "team-telnyx/telnyx-php": ({}, {"composer.json", "composer.lock"}),
            "team-telnyx/telnyx-go": ({}, set()),
            "team-telnyx/telnyx-cli": ({}, set()),
        }
        for repository, (semantic, exact) in expected.items():
            with self.subTest(repository=repository):
                config = GateConfig.for_repository(repository)
                self.assertEqual(dict(config.version_only_files), semantic)
                for path in exact:
                    self.assertNotIn(path, config.release_files)

    def test_release_workflow_uses_verified_exact_tool_and_singleton_pr(self):
        workflow = Path(".github/workflows/release-please.yml").read_text()
        self.assertIn(".github/scripts/install_release_please.sh", workflow)
        self.assertNotIn("release-please@17\n", workflow)
        self.assertIn("expected exactly one open Release Please PR", workflow)
        self.assertIn('[ "$open_prs" -ne 1 ]', workflow)
        self.assertIn("Refusing to synchronize with $release_pr_count open Release Please PRs", workflow)
        self.assertNotIn('[ "$open_prs" -gt 0 ]', workflow)
        installer = Path(".github/scripts/install_release_please.sh").read_text()
        self.assertIn("17.11.2", installer)
        self.assertIn("we0+NgyHjvczxrilD6aujnRNuASd65Jem0dY5evevxSZvz8BnKnB/QRN3UzGA229fcV09lKCYbqeE9HgkXzGmA==", installer)
        self.assertIn("persist-credentials: false", workflow)
        self.assertIn("gh auth setup-git", workflow)
        self.assertIn("--force-with-lease", workflow)
        self.assertNotIn("git push --force origin", workflow)

    def test_auto_merge_workflow_can_only_attest(self):
        workflow = Path(".github/workflows/release-pr-auto-merge.yml").read_text()
        self.assertIn("--dry-run", workflow)
        self.assertNotIn('DRY_RUN="false"', workflow)
        self.assertNotIn("INPUT_DRY_RUN", workflow)
        self.assertNotIn("Attest exact head and merge normally", workflow)

    def test_auto_merge_gate_rejects_fork_heads_before_the_job_starts(self):
        workflow = Path(".github/workflows/release-pr-auto-merge.yml").read_text()
        gate = workflow.split("\n  gate:\n", 1)[1].split("\n    runs-on:", 1)[0]
        self.assertIn(
            "github.event.pull_request.head.repo.full_name == github.repository",
            gate,
        )


class MCPRelease(unittest.TestCase):
    owner = 'io.github.team-telnyx/telnyx'
    repo = Path(__file__).resolve().parents[2]

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.source = self.root / 'packages/mcp-server/package.json'
        self.source.parent.mkdir(parents=True)
        self.source.write_text('{"name":"telnyx-mcp","version":"0.1.0"}')
        (self.root / 'package.json').write_text('{"name":"telnyx","version":"1.2.3"}')
        self.calls = self.root / 'calls'
        self.calls.touch()
        self.stub('publish-npm', 'echo "$PWD $*" >> "$HOME/calls"')

    def stub(self, name, script):
        path = self.root / 'bin' / name
        path.parent.mkdir(exist_ok=True)
        path.write_text('#!/bin/bash\nset -eu\n' + script)
        path.chmod(0o755)

    def fragment(self, workflow):
        text = (self.repo / f'.github/workflows/publish-{workflow}.yml').read_text()
        return textwrap.dedent(text.split('run: |\n')[2 if workflow == 'npm' else 1].split('\n      - ')[0])

    def shell(self, script, **env):
        settings = dict(PATH=f'{self.root}/bin:{os.environ["PATH"]}', HOME=str(self.root),
                        GITHUB_REF='refs/tags/v1.2.3', ACTIONS_ID_TOKEN_REQUEST_TOKEN='fixture',
                        npm_config_offline='true', REAL_NPM=shutil.which('npm'))
        return subprocess.run(['bash', '-ec', script], cwd=self.root, env=settings | env,
                              text=True, capture_output=True, timeout=15)

    def test_before_root(self):
        script = self.fragment('npm')
        for ref in ['refs/heads/v1.2.3', 'refs/tags/v1.2.4']:
            self.assertNotEqual(self.shell(script, GITHUB_REF=ref).returncode, 0)
        self.source.write_text('{"name":"telnyx-mcp","mcpName":"other"}')
        self.assertNotEqual(self.shell(script).returncode, 0)
        self.assertEqual(self.calls.read_text(), '')
        self.source.write_text('{"name":"telnyx-mcp"}')
        result = self.shell(script)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(self.source.read_text())['mcpName'], self.owner)
        self.assertIn('--mcp 1.2.3', self.calls.read_text())


    package = {'name': 'telnyx-mcp', 'version': '1.2.3', 'mcpName': owner,
               'bin': {'mcp-server': './index.js'}}

    def helper(self):
        shutil.copyfile(self.repo / 'bin/publish-npm', self.root / 'bin/publish-npm')
        self.stub('pnpm', """
if [[ $1 == build ]]; then
  mkdir -p dist
  printf '%s' "$FINAL" > dist/package.json
  if [[ ${MISSING:-} ]]; then rm -f dist/index.js; else echo ok > dist/index.js; fi
else
  echo "$*" >> "$HOME/calls"
fi""")
        self.stub('npm', """
case $1 in
  pack) "$REAL_NPM" "$@"; cp "${@: -1}"/*.tgz "$HOME/packed" ;;
  view) echo '"1.0.0"' ;;
  install) mkdir -p ../oidc/node_modules/.bin; cp "$0" ../oidc/node_modules/.bin/npm ;;
  publish) echo "$*" >> "$HOME/calls"; cmp "$2" "$HOME/packed" ;;
  *) exit 2 ;;
esac""")
        self.stub('curl', 'echo 404')
        return 'bash bin/publish-npm --mcp 1.2.3'

    def test_packed_artifact(self):
        script = self.helper()
        for field in ('name', 'version', 'mcpName', 'bin'):
            bad = self.package | {field: 'wrong'}
            self.assertNotEqual(self.shell(script, FINAL=json.dumps(bad)).returncode, 0, field)
        good = json.dumps(self.package)
        self.assertNotEqual(self.shell(script, FINAL=good, MISSING='1').returncode, 0)
        self.assertEqual(self.calls.read_text(), '')
        result = self.shell(script, FINAL=good)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(len(self.calls.read_text().splitlines()), 1)
        self.assertIn('--tag latest', self.calls.read_text())

    def registry(self):
        self.stub('sleep', ':')
        self.stub('curl', """
[[ ${@: -1} == https://registry.npmjs.org/telnyx-mcp/1.2.3 ]]
echo request >> "$HOME/requests"
if (( $(wc -l < "$HOME/requests") <= ${DELAY:-0} )); then echo 404; exit; fi
while [[ $1 != --output ]]; do shift; done
printf '%s' "$PUBLIC" > "$2"
echo 200""")

    def test_existing_version(self):
        script = self.helper()
        self.registry()
        good = json.dumps(self.package)
        self.assertNotEqual(self.shell(script, FINAL=good, PUBLIC='{}').returncode, 0)
        result = self.shell(script, FINAL=good, PUBLIC=good)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.calls.read_text(), '')

    def test_manifest(self):
        self.helper()
        self.registry()
        script = self.fragment('mcp')
        good = json.dumps(self.package)
        result = self.shell(script, PUBLIC=good)
        self.assertEqual(result.returncode, 0, result.stderr)
        manifest = json.loads((self.root / 'server.json').read_text())
        self.assertEqual(manifest['name'], self.owner)
        self.assertEqual(manifest['packages'][0]['version'], '1.2.3')
        self.assertNotEqual(self.shell(script, PUBLIC=good, GITHUB_REF='refs/heads/main').returncode, 0)
        for field in ('stdio', 'TELNYX_API_KEY', '2025-12-11', 'team-telnyx/telnyx-node'):
            mutated = script.replace(field, 'wrong', 1)
            self.assertNotEqual(self.shell(mutated, PUBLIC=good).returncode, 0, field)

    def test_readback_before_login(self):
        self.helper()
        self.registry()
        script = self.fragment('mcp') + '\necho login >> "$HOME/calls"'
        requests = self.root / 'requests'
        for field in ('name', 'version', 'mcpName', 'bin'):
            bad = json.dumps(self.package | {field: 'wrong'})
            self.assertNotEqual(self.shell(script, PUBLIC=bad).returncode, 0)
        good = json.dumps(self.package)
        requests.write_text('')
        self.assertNotEqual(self.shell(script, PUBLIC=good, DELAY='100').returncode, 0)
        self.assertEqual(len(requests.read_text().splitlines()), 30)
        self.assertEqual(self.calls.read_text(), '')
        requests.write_text('')
        result = self.shell(script, PUBLIC=good, DELAY='2')
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(len(requests.read_text().splitlines()), 3)
        self.assertEqual(self.calls.read_text(), 'login\n')

if __name__ == "__main__":
    unittest.main()
