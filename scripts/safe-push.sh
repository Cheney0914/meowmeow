#!/usr/bin/env bash

set -euo pipefail

readonly EXPECTED_BRANCH="main"
readonly EXPECTED_REMOTE="https://github.com/Cheney0914/meowmeow.git"
readonly PROTECTED_PATHS=(.env .env.local node_modules .next)

fail() {
  printf 'Error: %s\n' "$*" >&2
  exit 1
}

[[ -n "${GITHUB_TOKEN:-}" ]] || fail "GITHUB_TOKEN must be set."

repo_root="$(git rev-parse --show-toplevel 2>/dev/null)" \
  || fail "Run this script from inside a Git repository."
cd "$repo_root"

current_branch="$(git branch --show-current)"
[[ "$current_branch" == "$EXPECTED_BRANCH" ]] \
  || fail "Current branch is '$current_branch'; switch to '$EXPECTED_BRANCH' before pushing."

if [[ -n "$(git ls-files -- "${PROTECTED_PATHS[@]}")" ]]; then
  fail "Protected paths (.env, .env.local, node_modules, .next) must not be tracked."
fi

if ! git diff --cached --quiet -- "${PROTECTED_PATHS[@]}"; then
  fail "Protected paths (.env, .env.local, node_modules, .next) must not be staged."
fi

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$EXPECTED_REMOTE"
else
  git remote add origin "$EXPECTED_REMOTE"
fi

git -c http.extraHeader="Authorization: Bearer ${GITHUB_TOKEN}" fetch origin main

if ! git merge-base --is-ancestor origin/main HEAD; then
  fail "origin/main has commits missing from local HEAD. Rebase onto origin/main before pushing."
fi

git -c http.extraHeader="Authorization: Bearer ${GITHUB_TOKEN}" push origin HEAD:main

printf 'Pushed commit: %s\n' "$(git rev-parse HEAD)"
