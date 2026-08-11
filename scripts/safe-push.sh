#!/usr/bin/env bash
set -euo pipefail

if [ -z "${GITHUB_TOKEN:-}" ]; then
  echo "ERROR: GITHUB_TOKEN is missing."
  exit 1
fi

repo_root="$(git rev-parse --show-toplevel 2>/dev/null)" || {
  echo "ERROR: Run this script from inside the project repository."
  exit 1
}
cd "$repo_root"

npm run build

git_status="$(git status --short)"
if printf '%s\n' "$git_status" | grep -E '(^|[[:space:]])(\.env$|\.env\.local$|node_modules/|\.next/)'; then
  echo "ERROR: secret/generated files detected in git status."
  printf '%s\n' "$git_status"
  exit 1
fi

AUTH_HEADER=$(printf "x-access-token:%s" "$GITHUB_TOKEN" | base64 | tr -d '\n')

git -c http.extraHeader="Authorization: Basic ${AUTH_HEADER}" fetch origin main

if ! git merge-base --is-ancestor origin/main HEAD; then
  echo "ERROR: origin/main has commits not in local HEAD. Rebase before pushing."
  exit 1
fi

git -c http.extraHeader="Authorization: Basic ${AUTH_HEADER}" push origin HEAD:main

printf 'Final commit: %s\n' "$(git rev-parse HEAD)"
git log --oneline -3
