# Stage 3.20 — First Public Release Report

**Project:** ความเป็นจริง (Jing) | On Becoming (20s)
**Audit date:** 2026-12-05
**Publication status:** BLOCKED — no public repository was created and nothing was pushed.

## 1. Repository Information

| Check | Result | Evidence |
|---|---|---|
| Local repository | PASS | Git commands completed in the project directory. |
| Branch | PASS | `feat/exhibition-foundation` |
| HEAD at audit | PASS | `ab9bbfd` — `chore: upgrade Astro to v7.4.14` |
| Remote | BLOCKED | `git remote -v` returned no remotes. |
| Git state before this report | PASS | 9 tracked paths, 107 untracked paths, one tracked file modified, no staged files. |
| GitHub account | PASS | Authenticated GitHub connector reports `jintofu`; `gh auth status` could not run because the `gh` executable is not installed. |
| Target repository | PASS | No `on-becoming-jing` repository appeared in the account repository listing or repository search. No repository was created. |

This report adds one untracked path. No commit was created as the publication gate did not pass.

## 2. GitHub Account and Repository URL

- Account available through the connected GitHub integration: `jintofu`.
- Requested repository name: `on-becoming-jing`.
- Existing exact-name repository found: none in the available account listing/search.
- Repository URL and `origin`: none; repository creation and remote setup were not performed.
- GitHub CLI authentication: NOT TESTED through `gh`; the CLI is unavailable. The connected GitHub integration is authenticated.

## 3. Published and Excluded Files

- **Published files:** none. The work remains local and unpushed.
- **Local release candidate inventory before this report:** 9 tracked paths plus 107 untracked paths (116 unique Git candidate paths, including the existing modification to a tracked path).
- **Current report path:** `docs/stage-3.20-first-public-release.md` is an additional untracked path.
- **Explicit exclusion:** `Element/SukhumvitSet.ttc` was not present in the working tree, Git index, untracked candidate list, or checked Git history paths. It was not staged or published.
- `.gitignore` excludes `node_modules/`, `dist/`, `.astro/`, `.DS_Store`, `.env`, and `.env.*`; `.env.example` is allowed.

The current working tree contains no staged files. Modified/untracked project materials have not been committed.

## 4. Font License Status

| Font | Evidence | Result |
|---|---|---|
| Kanit | `public/fonts/OFL-Kanit.txt` and original `Element/Kanit/OFL.txt` contain the SIL Open Font License 1.1 notice. | PASS for font redistribution with the included notice. |
| LINE Seed Sans TH | Included official SIL OFL 1.1 text and `public/fonts/LINE-Seed-NOTICE.txt`; the notice identifies © LY Corporation and links the official LINE Seed licensing page. Font metadata and official package files were checked in the preceding Stage 3.20 work. | PASS for font redistribution with the included notice. |
| Sukhumvit Set | `Element/SukhumvitSet.ttc` is explicitly excluded; no such file exists in the checked worktree/history. | EXCLUDE. |

The project-authored source, artwork, text, and design are not granted an open-source license. Root `LICENSE` states No Project License / All Rights Reserved and preserves third-party license terms. `README.md` explains these reuse limits and credits both fonts.

## 5. Security Audit

| Check | Result | Evidence / limit |
|---|---|---|
| Secret-like filenames in tracked and untracked Git candidates | PASS | No `.env`, private-key, credentials, secret, or token filename candidates found. |
| Secret-pattern scan | PASS, scoped | Prior Stage 3.20 scan reported no high-confidence key/token/password matches. This is pattern-based and cannot prove absence of every secret. |
| Git history secret-pattern scan | PASS, scoped | Prior scan found no high-confidence secret-pattern match in history. |
| Sukhumvit TTC in history | PASS | No `.ttc`/`SukhumvitSet.ttc` path or blob was found in the checked history. |
| Historical author contact information | FAIL — privacy gate | All 3 existing commits have author email metadata that is not GitHub's `users.noreply.github.com` form. The actual addresses are intentionally omitted from this report. Pushing the existing history could expose personal contact details. |
| Git history changes | PASS | No history rewrite was performed. |

Because the existing history contains personal author email metadata, the public-release gate is not satisfied. The user prohibited changing Git history, so no rewrite or filtering was attempted. Do not publish this history until the owner chooses an approved privacy remedy or explicitly accepts the exposure.

## 6. Build and Technical Verification

| Check | Status | Evidence |
|---|---|---|
| `npm run build` | PASS | Astro 7.4.14 completed a static build and generated 9 pages. |
| HTTP routes | PASS | Local Preview returned HTTP 200 for `/`, `/explore/`, `/archive/`, `/about/`, and all five artwork routes including `/artworks/ladybird-lbx1/`. |
| Font and license resources | PASS | Local Preview returned HTTP 200 for a Kanit TTF, a LINE Seed WOFF2, and the included font license/notice files. This confirms HTTP serving, not computed browser font selection. |
| Browser Landing Page | PASS, partial | Browser Preview loaded the page with the expected document title and exposed navigation, skip link, content and five artwork links in its accessibility tree. |
| Responsive viewports 375/390/768/1280px | NOT TESTED | No viewport emulation evidence captured. |
| Horizontal overflow | NOT TESTED | No measured viewport/document-width comparison captured. |
| Computed font family / browser font rendering | NOT TESTED | Resource HTTP checks do not establish computed styles or actual glyph rendering. |
| Browser console errors | NOT TESTED | No console inspection evidence captured. |
| Keyboard focus visibility | NOT TESTED in this continuation | The accessibility tree showed a skip link; no key-by-key focus/visible-ring verification was captured in this continuation. |
| Reduced motion | NOT TESTED | No browser emulation of either preference state was captured. |
| `git diff --check` | PASS | Completed after the report was created; a separate no-index whitespace check of this untracked report also passed after removing two trailing spaces. |

## 7. Publication Status and Remaining Issues

**Publication is blocked.** No files were staged or committed, no GitHub repository was created, no remote was connected, and nothing was pushed. This avoids publishing existing personal author email metadata in the immutable commit history. The `gh` CLI is unavailable, though the GitHub connector is authenticated. No Cloudflare Pages deployment was attempted.

Before a public release:

1. Resolve the historical author-email privacy issue without violating the no-history-rewrite instruction, or obtain an explicit owner decision to accept that exposure.
2. Install/use GitHub CLI only if needed for the requested CLI-specific check; otherwise the connected integration can be used for repository operations after the release gate is cleared.
3. Re-run the final `git diff --check` and browser checks, particularly responsive sizing, computed fonts, console, focus visibility, and reduced motion.
4. After approval and a clear gate, explicitly inspect and stage the intended paths, create the local release commit, create/connect the public repository, push without force, and verify the published file tree. Do not include `Element/SukhumvitSet.ttc`.

No files were published and this report does not claim that a public release is complete.
