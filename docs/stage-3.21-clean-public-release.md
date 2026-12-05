# Stage 3.21 — Clean Public Release History

**Project:** ความเป็นจริง (Jing) | On Becoming (20s)
**Audit date:** 2026-12-05
**Result:** Clean release history prepared and verified locally. Push was stopped because the target repository already exists with different contents; no remote data was changed.

## 1. Original Repository Preservation

| Check | Result | Evidence |
|---|---|---|
| Original branch before work | PASS | `feat/exhibition-foundation` |
| Original HEAD before work | PASS | `ab9bbfd38dec9e5ebc4c748bb826d97f0c390366` |
| Original remote before work | PASS | None configured. |
| Original history modified | PASS | No reset, rebase, rewrite, delete, or commit was made on the original branch. |
| Original working tree | PASS | Remains on `feat/exhibition-foundation`; existing modified and untracked project work remains present. |

The public release was built as an independent Git repository with a root commit, separate from the original local history. Its release branch is `public-release`.

## 2. Release History and Identity

- Release root commit: `42b482b` — `chore: prepare clean public release`.
- The release root has **zero parents**, so it does not contain or descend from the original local history.
- The commit author and committer use `130638297+jintofu@users.noreply.github.com`. The connected account reports login `jintofu`, ID `130638297`; GitHub documents the ID-based noreply format as `ID+USERNAME@users.noreply.github.com` ([GitHub email address reference](https://docs.github.com/en/account-and-profile/reference/email-addresses-reference)).
- The release history contains the initial root commit followed by this documentation commit. Both commits' author and committer identity fields were checked.
- `gh auth status` is unavailable because GitHub CLI is not installed. The connected GitHub integration reports the authenticated account `jintofu`.

## 3. File Inventory and Publication Classification

The curated snapshot contains **118 project files** before this report. All were copied from the working tree based on `git ls-files -co --exclude-standard` and reviewed before staging. Owner authorization covers all project files subject to license terms.

| Classification | Count | Decision |
|---|---:|---|
| INCLUDE | 118 | All current tracked and non-ignored project candidate files, including code, artwork/media, fonts, references, documentation, and required licenses. |
| EXCLUDE | 1 policy path | `Element/SukhumvitSet.ttc`; it is absent from the working tree and does not appear in the release tree. |
| REVIEW | 0 | The owner authorized the previously reviewed project files; font redistribution notices are present. |

The required `.gitignore` exclusions were not copied into the snapshot: `node_modules/`, `dist/`, `.astro/`, `.DS_Store`, `.env`, and `.env.*`. `dist/`, `.astro/`, `node_modules/`, and `.DS_Store` entries were observed in the ignored-path listing and excluded. No `.env` file was found among release candidates.

Release-tree checks:

- 118 files in the initial release commit.
- No `.ttc`, `SukhumvitSet.ttc`, `.env`, credential/private-key filename, dependency directory, generated build output, or `.DS_Store` path.
- Required Kanit and LINE Seed web font files, artwork media, root README/LICENSE, project configuration, and documentation are present.

## 4. License and Attribution

- `LICENSE` states No Project License / All Rights Reserved for project-authored code, artwork, text, design, and documentation; it does not grant an open-source license.
- Kanit includes its SIL Open Font License 1.1 in `Element/Kanit/OFL.txt` and `public/fonts/OFL-Kanit.txt`.
- LINE Seed Sans TH includes the SIL Open Font License 1.1 and the LY Corporation notice in its source package and `public/fonts/`.
- License copies were compared with their source-package copies. License text was preserved. `.gitattributes` narrowly marks the two Kanit license text files to allow their existing end-of-line whitespace through Git whitespace checks.
- `README.md` credits both typefaces and describes their license terms.
- `Element/SukhumvitSet.ttc` remains excluded.

## 5. Security Audit

Scanned all **118** candidate files as text where readable. The following pattern checks returned zero matches: personal email addresses, Thai mobile numbers, 13-digit Thai ID-like strings, private-key headers, common API/token key formats, and credential assignments. Candidate path checks also returned zero secret/credential filenames and zero excluded build/dependency/TTC paths.

This is a pattern-based audit, not a guarantee against every possible sensitive value. No actual personal email address was included in this report. The old local Git history, which contains non-noreply author metadata, is not part of the release repository.

## 6. Build, Routes, Assets, and Whitespace Verification

| Check | Status | Evidence |
|---|---|---|
| `npm run build` | PASS | Astro 7.4.14 built 9 static pages. |
| Routes | PASS | All 9 generated route documents exist: Home, Explore, Archive, About, and five artwork detail pages. |
| Local asset references | PASS | Parsed generated HTML: 9 HTML pages; zero missing local `href`/`src` references. |
| Required assets | PASS | Kanit TTF, LINE Seed WOFF2, both font licenses, LINE notice, and artwork image exist in `dist/`. |
| Release candidate staging | PASS | 118 explicit candidate paths staged in the separate release repository; no blanket staging was used. |
| `git diff --check` | PASS | Staged release snapshot passed with CRLF-aware whitespace handling and file-specific attributes preserving the original Kanit license text. |

## 7. Existing GitHub Repository and Publication Gate

The authenticated browser is on the public repository [`jintofu/On-Becoming-jing`](https://github.com/jintofu/On-Becoming-jing). Its `main` branch currently has a single `Initial commit` (`a38d80f5ab4123e5587e03387dd4f073b472e3d1`) and the repository page shows only `README.md`. GitHub repository names are case-insensitive, so this is the requested `on-becoming-jing` name.

The existing repository has content that differs from the prepared release. No commit, branch, file, or remote in that repository was changed. No push was attempted. The clean release branch is retained as a separate local history; the owner must decide whether to add a new `public-release` branch to this existing repository or choose another repository name/destination.

## 8. Files Changed and Remaining Steps

Release-preparation changes in the source working tree:

- Added `.gitattributes` to preserve license whitespace semantics during Git checks.
- Updated README and C1 checkpoint line breaks to avoid trailing-space whitespace errors without changing their wording.
- Added this Stage 3.21 report.
- Created and verified a separate local root history; the original branch and commit remain unchanged.

Not completed:

1. No Public Repository was created; the target name is already in use by the existing public repository.
2. No release branch was pushed to avoid changing an existing repository with different contents.
3. No Cloudflare Pages deployment was attempted.

**Next decision:** confirm whether the clean `public-release` branch should be pushed as a new branch to `jintofu/On-Becoming-jing` while preserving its `main`, or provide an approved alternative repository name/destination. Do not force-push or replace the existing branch.
