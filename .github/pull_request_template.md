<!--
PR title = the commit message on main (squash merge), so use Conventional Commits 1.0.0
(https://www.conventionalcommits.org/en/v1.0.0/):
  <type>[optional scope][!]: <description>    e.g.  feat(mini): reopen mini timer on first interaction
-->

## Summary

<!-- What does this change, and why? One to three sentences.
One PR = one scope. If this needs "and" to describe, split it into separate PRs. -->

**Scope:** `<scope>`

## Type of change

- [ ] `feat`: new feature
- [ ] `fix`: bug fix
- [ ] `refactor` / `perf`: no behaviour change / faster
- [ ] `style`: formatting or visual polish only
- [ ] `docs` / `chore` / `ci` / `build`: no change to the app
- [ ] Breaking change (`!` in the title, and a `BREAKING CHANGE:` note below)

## Changes

-

<!-- Breaking change only: what breaks and what to do about it. Delete otherwise.
BREAKING CHANGE:
-->

## Screenshots

<!-- For UI changes: before / after, light and dark if relevant. Delete this section if not applicable. -->

| Before | After |
| ------ | ----- |
|        |       |

## How to test

1.

## Checklist

- [ ] PR title follows `<type>[optional scope][!]: <description>`
- [ ] This PR covers one scope only; unrelated changes are in their own PR
- [ ] `npm test` passes, with a test for new timer or session behaviour
- [ ] Tested in Chrome or Edge (the mini timer needs Document Picture-in-Picture)
- [ ] Checked light and dark theme
- [ ] No errors in the browser console

<!-- Related issue, if any: Closes #123 -->
