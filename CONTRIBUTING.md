# Contributing

## Workflow

`main` is protected. Every change goes through a pull request:

1. Branch off `main`: `git switch -c feat/short-name`
2. Commit using [Conventional Commits](#commit-messages).
3. Push and open a PR. Fill in the template.
4. Keep it to [one scope](#one-pr-one-scope). Wait for the **conventional-commits**, **build** and **test** checks to pass, and resolve any review threads.
5. **Squash and merge.** The PR title becomes the single commit on `main`.

Direct pushes, force pushes and deleting `main` are blocked for everyone, admins included.

## One PR, one scope

Each PR covers **one context**: one scope, one reason to change. If you're tempted to write "and" in
the PR title, it's probably two PRs.

- The PR title and all its commits may use **at most one scope**. CI fails the PR otherwise.
- Different **types** on the same scope are fine: `feat(mini)` + `test(mini)` + `docs(mini)`.
- Commits **without** a scope are allowed (e.g. a `docs:` touch-up), but if the commits have a scope,
  the PR title must name it too.
- Unrelated fixes you notice along the way go in their own PR, even if they're one line.
- If one change depends on another, open them as **stacked PRs**: the second branch starts from the first,
  and its PR targets the first branch until that one is merged.

Scopes we use:

| Scope   | Covers                                                    |
| ------- | --------------------------------------------------------- |
| `timer` | Rounds, countdown, alarm, session and rest logic          |
| `mini`  | The picture-in-picture mini timer                         |
| `ui`    | Main page layout, styles, favicon, tab title              |
| `theme` | Light / dark / system theme                               |
| `a11y`  | Accessibility                                             |
| `share` | Sharing a session as an image or text                     |
| `i18n`  | Text in the dictionary and translations                   |
| `repo`  | Repo rules, CI, templates, contributing docs              |

Add a new scope here when a new part of the app appears, rather than stretching an existing one.

## Text in the app

Every piece of text the app shows lives in `js/i18n.js`, keyed by name: buttons, labels, the guide,
the share card. Code calls `t("key", { vars })`; static text in `index.html` carries
`data-i18n="key"` (or `data-i18n-attr="placeholder:key"`). To change wording, edit the dictionary,
not the markup or the code. Add new text there too, so it can be translated.

## Commit messages

We follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):

```
<type>[optional scope][!]: <description>

[optional body]

[optional footer(s)]
```

| Type       | Use for                                           |
| ---------- | ------------------------------------------------- |
| `feat`     | A new feature (required by the spec for features) |
| `fix`      | A bug fix (required by the spec for bug fixes)    |
| `refactor` | Code change with no behaviour change              |
| `perf`     | Faster or lighter, same behaviour                 |
| `style`    | Formatting or visual polish only                  |
| `docs`     | Documentation only                                |
| `test`     | Adding or fixing tests                            |
| `build`    | Build tooling or dependencies                     |
| `ci`       | GitHub Actions and other CI config                |
| `chore`    | Repo housekeeping that fits nothing above         |
| `revert`   | Reverting an earlier commit (add a `Refs:` footer) |

`feat` and `fix` come from the spec. The other types are the set the spec recommends (commitlint's
config-conventional). The check only accepts the types in this table.

Rules (checked by CI and the local hook):

- **Type** first, then an optional **scope** in parentheses: a noun for a part of the app, with no spaces,
  from the [scope list](#one-pr-one-scope).
- Then `: ` (colon and space) and a short **description**.
- A **body** or **footers** start after **one blank line**.
- **Breaking change:** add `!` before the colon, or a footer `BREAKING CHANGE: <description>`, or both.
  The footer token must be uppercase (`BREAKING-CHANGE` also works).
- Footers use git-trailer style: `Token: value` or `Token #value`, with `-` instead of spaces
  (`Reviewed-by: Name`, `Refs: #12`).

House style (not enforced, keep it consistent):

- Lowercase type and scope, imperative description with no full stop: "add", not "added".
- Keep the first line short, around 72 characters, so it isn't cut off in GitHub and `git log --oneline`.

Examples:

```
feat(mini): reopen mini timer on first interaction
fix(timer): stop the alarm when a problem is solved
style(mini): pin header to the top and actions to the bottom
docs: add contributing guide
```

```
feat(timer)!: change round lengths to 10/10/5 minutes

Shorter last round, based on how long hints actually take.

BREAKING CHANGE: saved sessions from older versions show the old round lengths.
Refs: #12
```

## Local check (recommended)

Enable the commit-msg hook once per clone, so bad messages are caught before you push:

```sh
git config core.hooksPath .githooks
```

The same check, `scripts/check-commit-msg.sh`, runs in CI on the PR title and on the full message of every commit in the PR.

## Tests

```sh
npm test
```

They use Node's own test runner (20.11 or later), so there's nothing to install. CI runs them on every
PR, and a push to `main` is only deployed if they pass.

| File                   | Covers                                                                    |
| ---------------------- | ------------------------------------------------------------------------- |
| `test/timer.test.js`   | What each button does, rounds, work and rest time                         |
| `test/session.test.js` | Keeping the session, putting it back, time away, two tabs, damaged data   |
| `test/i18n.test.js`    | Every language has every text, and every text that's asked for exists     |
| `test/format.test.js`  | Countdown and durations                                                   |

`test/browser.js` stands in for the browser and its clock. It draws nothing, so layout, sound, the mini
timer and the share images still need a look in a real browser. When you fix a bug in the timer or the
saved session, add a test that fails without the fix.

## Releasing

Releases are cut from `main` after the PRs for them are merged. Each one is a GitHub release with a
`vX.Y.Z` tag and notes written for people who use the app.

### Version number

Versions follow [Semantic Versioning](https://semver.org/). Pick the bump from the commits on `main`
since the last release (`git log --oneline vLAST..main`):

| Since the last release                          | Bump          | Example         |
| ----------------------------------------------- | ------------- | --------------- |
| Any `!` or `BREAKING CHANGE`                    | **major**     | 1.1.0 → 2.0.0   |
| Any `feat`                                      | **minor**     | 1.1.0 → 1.2.0   |
| Only `fix` or `perf`                            | **patch**     | 1.1.0 → 1.1.1   |
| Only `docs`, `chore`, `ci`, `build`, `style`, `refactor`, `test` | no release needed | |

The highest row that applies wins: a `feat` plus a `fix` is a minor release.

### Notes

Start from [`.github/release-notes-template.md`](.github/release-notes-template.md):

- **What's new**, **Fixes**, **Breaking changes**: one bullet per change, linked to its PR.
  Delete the sections that have nothing in them.
- Describe the change from the user's side ("Problems finished with the solution are now recorded"),
  not the code's side ("add `done` counter to blocks").
- End with the **Live** link and the **Full changes** compare link between the two tags.

### Steps

1. Merge the PRs for the release and update `main`.
2. Choose the version with the table above.
3. Fill in a copy of the notes template.
4. Create the release from the latest commit on `main`:

   ```sh
   gh release create vX.Y.Z --target "$(git rev-parse origin/main)" \
     --title "Unstuck vX.Y.Z" --notes-file notes.md
   ```

5. Check the release page and that the live site shows the change.

### Deployment

Every push to `main` runs the **Deploy** workflow: `scripts/build-site.py` copies the app into
`_site` and adds `?v=<hash of the file>` to every CSS, JS, font and image reference (JS modules through an
import map), then the workflow publishes `_site` to GitHub Pages if the [tests](#tests) pass. GitHub Pages lets browsers cache
files for 10 minutes; the hashes make sure a new `index.html` never loads an old stylesheet or script.
Nothing in the repo needs a version number, and pull requests run the same build to catch mistakes.

The actions in `.github/workflows` are pinned to exact commits, with the version in a comment, because a
tag can be moved to other code. Dependabot opens one PR a month with the updates. `deploy` doesn't run on
PRs, so after merging one, check that the deploy succeeded. Pin any new action the same way.

If you add a new CSS or JS file that `index.html` or another file references by path, add it to
`scripts/build-site.py`; the build fails if `index.html` is left with an unversioned reference.
