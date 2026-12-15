#!/usr/bin/env bash
# Keeps a PR to one context: the PR title and its commits may name at most one scope.
# Different types are fine (feat + test + docs on the same scope); commits without a scope are fine.
#
# Usage: scripts/check-pr-scope.sh "<PR title>" < subjects.txt   (one commit subject per line)
set -euo pipefail

title="${1-}"
scope_of() {   # prints the lowercased scope of a Conventional Commit header, or nothing
  printf '%s\n' "$1" | sed -nE 's/^[A-Za-z]+\(([^()[:space:]]+)\)!?: .*/\1/p' | tr '[:upper:]' '[:lower:]'
}

title_scope="$(scope_of "$title")"
scopes="$title_scope"
report="  PR title  → ${title_scope:-(no scope)}   $title"$'\n'
while IFS= read -r subject; do
  [[ -n "$subject" ]] || continue
  s="$(scope_of "$subject")"
  [[ -n "$s" ]] && scopes+=$'\n'"$s"
  report+="  commit    → ${s:-(no scope)}   $subject"$'\n'
done

distinct="$(printf '%s\n' "$scopes" | sed '/^$/d' | sort -u)"
count="$(printf '%s' "$distinct" | grep -c . || true)"

if (( count > 1 )); then
  cat >&2 <<MSG
✖ This PR mixes more than one scope: $(printf '%s' "$distinct" | paste -sd ',' - | sed 's/,/, /g')
  One PR = one context. Split it into one PR per scope.

$report
  See "One PR, one scope" in CONTRIBUTING.md
MSG
  exit 1
fi

if [[ -z "$title_scope" && "$count" -eq 1 ]]; then
  echo "✖ The commits use the scope \"$distinct\", so the PR title should too: e.g. \"feat($distinct): …\"" >&2
  exit 1
fi

printf '✔ One scope: %s\n' "${distinct:-(none)}"
