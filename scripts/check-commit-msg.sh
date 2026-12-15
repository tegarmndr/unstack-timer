#!/usr/bin/env bash
# Checks a commit message (or PR title) against Conventional Commits 1.0.0:
#   https://www.conventionalcommits.org/en/v1.0.0/
#
#   <type>[optional scope][!]: <description>
#
#   [optional body]
#
#   [optional footer(s)]
#
# Used by the local commit-msg hook (.githooks/commit-msg) and by CI (.github/workflows/pr-checks.yml).
# Usage: scripts/check-commit-msg.sh "<full message or single subject line>"
set -euo pipefail

msg="${1-}"
header="${msg%%$'\n'*}"

# feat and fix are defined by the spec; the rest are the commitlint/Angular set the spec recommends.
types='feat|fix|build|chore|ci|docs|style|refactor|perf|test|revert'

fail() {
  cat >&2 <<MSG
✖ Not a Conventional Commit: "$header"
  $1

  Format:  <type>[optional scope][!]: <description>
  Types:   ${types//|/, }
  Example: feat(mini): reopen mini timer on first interaction
           fix(timer): stop alarm when a problem is solved
           feat(api)!: drop the old session format
  Spec:    https://www.conventionalcommits.org/en/v1.0.0/  ·  see CONTRIBUTING.md
MSG
  exit 1
}

[[ -n "$header" ]] || fail "The message is empty."

# Rules 1, 4, 5, 13, 15: type, optional (scope) noun, optional "!", then ": " and a description.
# Types and scopes are case-insensitive (rule 15).
shopt -s nocasematch
pattern="^(${types})(\([^()[:space:]]+\))?!?: [^[:space:]]"
[[ "$header" =~ $pattern ]] || fail "The first line must be <type>[optional scope][!]: <description>."
shopt -u nocasematch

# Rule 6: a body or footer starts one blank line after the description.
if [[ "$msg" == *$'\n'* ]]; then
  line2="$(printf '%s\n' "$msg" | sed -n 2p)"
  [[ -z "${line2//[[:space:]]/}" ]] || fail "Leave one blank line between the description and the body."
fi

# Rules 12, 15, 16: a breaking-change footer must be uppercase BREAKING CHANGE (or BREAKING-CHANGE), then ": ".
bad_footer="$(printf '%s\n' "$msg" | sed 1d | grep -iE '^breaking[ -]change *:' | grep -vE '^BREAKING[ -]CHANGE: ' || true)"
[[ -z "$bad_footer" ]] || fail "Write the breaking-change footer as \"BREAKING CHANGE: <description>\" (uppercase)."

exit 0
