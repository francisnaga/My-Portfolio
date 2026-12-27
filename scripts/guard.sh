#!/usr/bin/env bash
# Tripwire for the build-time malware this repo was hit with in December 2026.
# Plain shell on purpose: it runs before `npm ci`, so it does not trust anything it is checking.
# It catches that attack and close copies. It is not protection: turn on branch protection too.
set -uo pipefail
cd "$(dirname "$0")/.."
bad=0
fail() { echo "GUARD: $1" >&2; bad=1; }

grep -qE '"(preinstall|install|postinstall|prepare|prebuild|postbuild)"[[:space:]]*:' package.json && fail 'package.json has a lifecycle script'
grep -qE '\bnode[[:space:]]+init\b' package.json && fail 'package.json runs `node init`'
[ -e init ] && fail 'a file called init is back'
[ -e scripts/utils ] && fail 'scripts/utils is back'
[ -e .vscode/tasks.json ] && grep -q 'folderOpen' .vscode/tasks.json && fail 'a VS Code task runs on folder open'
grep -qE 'child_process|eval\(|createRequire' vite.config.js && fail 'vite.config.js can run other code'

# Hidden payloads are pushed off screen behind a long run of spaces.
while IFS= read -r file; do
  [ -f "$file" ] && grep -qE '[^[:space:]][[:space:]]{80,}[^[:space:]]' "$file" && fail "$file hides text far off to the right"
done < <(git ls-files -- '*.js' '*.jsx' '*.mjs' '*.cjs' '*.ts' '*.json' '*.sh' '*.py' ':!package-lock.json')

[ "$bad" -eq 0 ] && echo 'GUARD: clean'
exit "$bad"
