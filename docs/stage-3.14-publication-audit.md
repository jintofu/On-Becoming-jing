# Stage 3.14 — Publication File Audit

Audit date: 2026-12-05<br>
Branch: `feat/exhibition-foundation`<br>
HEAD: `ab9bbfd` (`chore: upgrade Astro to v7.4.14`)

## Audit scope and counts

The inventory snapshot was taken before this report was created. At that point the repository contained **106 Git-visible files**: 9 tracked files and 97 untracked files. Of these, 1 tracked file was modified (`src/pages/index.astro`) and 96 other untracked files were already present before the Stage 3.13 report was added. The snapshot has 14 untracked status entries because Git reports some directories as a single entry.

| Publication decision | Count in snapshot | Meaning |
| --- | ---: | --- |
| INCLUDE | 41 | Website source/configuration and assets needed for the current build |
| EXCLUDE | 1 | Not to be published; preserve locally |
| REVIEW | 64 | Not required by the website build or contains project/reference material; owner decides whether to include in a public source repository |
| **Total** | **106** | Tracked plus untracked Git-visible files |

This report itself is a new untracked file created after the snapshot. It is **REVIEW** for a public source repository because it contains project and audit details. The current total after creating it is therefore 107 Git-visible files: 41 INCLUDE, 1 EXCLUDE, 65 REVIEW. Ignored files such as `.DS_Store`, `node_modules/`, `.astro/`, and `dist/` are outside these counts.

## A. Website source and configuration

| File | Decision | Reason |
| --- | --- | --- |
| `src/pages/index.astro` (modified tracked file) | INCLUDE | Home route; required for the site build. Modification was already present before this audit and was not changed here. |
| `src/components/ArtworkCard.astro` | INCLUDE | Used by Explore artwork listings. |
| `src/components/ArtworkMedia.astro` | INCLUDE | Renders verified artwork media and accessible media controls. |
| `src/components/SiteFooter.astro` | INCLUDE | Shared site footer. |
| `src/components/SiteHeader.astro` | INCLUDE | Shared navigation and project identity. |
| `src/components/StatusBadge.astro` | INCLUDE | Displays artwork record status. |
| `src/consts.ts` | INCLUDE | Shared exhibition/project constants. |
| `src/content.config.ts` | INCLUDE | Astro Content Collection schema and loader. |
| `src/content/artworks/in-my-solitude.md` | INCLUDE | One of the five public artwork records. |
| `src/content/artworks/ive-nothing-to-say-in-your-dialogue.md` | INCLUDE | One of the five public artwork records. |
| `src/content/artworks/ladybird-lbx1.md` | INCLUDE | Verified record content and translations for the public artwork page. |
| `src/content/artworks/short-story-and-long-behind.md` | INCLUDE | One of the five public artwork records. |
| `src/content/artworks/walking-image.md` | INCLUDE | One of the five public artwork records. |
| `src/layouts/SiteLayout.astro` | INCLUDE | Shared document metadata and layout. |
| `src/pages/about/index.astro` | INCLUDE | About route. |
| `src/pages/archive/index.astro` | INCLUDE | Archive route. |
| `src/pages/artworks/[slug].astro` | INCLUDE | Artwork detail routes. |
| `src/pages/explore/index.astro` | INCLUDE | Explore route. |
| `src/styles/global.css` | INCLUDE | Global design system, responsive rules, typography and font declarations. |
| `astro.config.mjs` (tracked, unchanged) | INCLUDE | Astro build configuration. |
| `package.json` (tracked, unchanged) | INCLUDE | Build script and Astro dependency declaration. |
| `package-lock.json` (tracked, unchanged) | INCLUDE | Reproducible dependency install. |
| `tsconfig.json` (tracked, unchanged) | INCLUDE | TypeScript/Astro configuration. |
| `.nvmrc` (tracked, unchanged) | INCLUDE | Project Node runtime declaration. |
| `.gitignore` (tracked, unchanged) | INCLUDE | Excludes generated and environment files. |

**A subtotal: 25 INCLUDE files** (18 untracked `src/` files, 6 tracked configuration files, and 1 modified tracked homepage).

## B. Website assets

The following 16 untracked `public/` files are used by the website or accompany a distributed font. They are **INCLUDE** for a website/source release:

| Files | Reason |
| --- | --- |
| `public/fonts/Kanit-Black.ttf`, `Kanit-Bold.ttf`, `Kanit-ExtraBold.ttf`, `Kanit-ExtraLight.ttf`, `Kanit-Light.ttf`, `Kanit-Medium.ttf`, `Kanit-Regular.ttf`, `Kanit-SemiBold.ttf`, `Kanit-Thin.ttf` | Upright Kanit faces used by the site’s Thai font declarations. The corresponding OFL notice is included below. |
| `public/fonts/LINESeedSansTH_W_Bd.woff2`, `LINESeedSansTH_W_He.woff2`, `LINESeedSansTH_W_Rg.woff2`, `LINESeedSansTH_W_Th.woff2`, `LINESeedSansTH_W_XBd.woff2` | Web WOFF2 files used for English/Latin font rendering. LINE’s official licensing information states SIL OFL 1.1; the files are not sold separately. Commercial attribution is recommended. [Official LINE Seed licensing](https://seed.line.me/index_th.html). |
| `public/fonts/OFL-Kanit.txt` | License notice distributed with Kanit web font assets. |
| `public/media/artworks/Homo song.png` | Verified LadyBird display image referenced by the artwork record and included in the production build. Its SHA-256 matches the Stage 3.4 source inventory. |

The built `dist/` output contains these web assets. It does not contain the `Element/` reference or source-font files, and no `SukhumvitSet.ttc` is present in `public/` or `dist/`.

## C. Project documentation

These files are relevant to project history/source integrity but are not needed by Astro to build the site. Mark **REVIEW** before publishing a public source repository:

| File | Reason for review |
| --- | --- |
| `AGENTS.md` (tracked, unchanged) | Contains project identity, working principles, and artist’s personal exhibition framing; decide whether it belongs in a public repository. |
| `docs/checkpoints/C1-astro-stage-1.md` (tracked, unchanged) | Internal project checkpoint; not a build input. |
| `docs/stage-3.4-source-inventory.md` | Records source-reconciliation decisions and paths to artwork source materials outside this repository. |
| `docs/stage-3.7-art-direction.md` | Design rationale and historical implementation notes; not a build input. |
| `docs/stage-3.13-final-review.md` | Pre-deployment audit with project readiness and owner follow-ups; not a build input. |
| `docs/stage-3.14-publication-audit.md` (this report; created after snapshot) | Repository file inventory and publication decisions; owner should decide if this internal audit is public. |

**C subtotal: 6 REVIEW files** (5 in the snapshot plus this report created afterward).

## D. Design references and original font files under `Element/`

These 60 files are untracked, are not required to build the website, and are not copied into `dist/`. For GitHub/source-repository publication, mark all source/reference items **REVIEW** except the restricted TTC below. This preserves the files locally and does not decide whether they may be shared in a public repository.

| Files | Decision | Reason |
| --- | --- | --- |
| `Element/Exhibition coming soon.png` | REVIEW | Poster/reference; not a website asset or build input. Confirm public sharing rights and project intent. |
| `Element/Project_CI.png` | REVIEW | CI reference; not included in the site build. Confirm whether to publish with source. |
| `Element/Project_Moodboard.png` | REVIEW | Moodboard/reference; not included in the site build. Confirm whether to publish with source. |
| `Element/Kanit/Kanit-Black.ttf`, `Kanit-Bold.ttf`, `Kanit-ExtraBold.ttf`, `Kanit-ExtraLight.ttf`, `Kanit-Light.ttf`, `Kanit-Medium.ttf`, `Kanit-Regular.ttf`, `Kanit-SemiBold.ttf`, `Kanit-Thin.ttf` | REVIEW | Original upright font inputs; duplicates of the web faces copied to `public/fonts/`; not needed at build time. OFL permits redistribution, but owner should decide whether to retain these source copies in a public repository. |
| `Element/Kanit/Kanit-BlackItalic.ttf`, `Kanit-BoldItalic.ttf`, `Kanit-ExtraBoldItalic.ttf`, `Kanit-ExtraLightItalic.ttf`, `Kanit-Italic.ttf`, `Kanit-LightItalic.ttf`, `Kanit-MediumItalic.ttf`, `Kanit-SemiBoldItalic.ttf`, `Kanit-ThinItalic.ttf` | REVIEW | Italic source faces are not used by the current website. Preserve locally; public inclusion is unnecessary for the current build. |
| `Element/Kanit/OFL.txt` | REVIEW | Original Kanit license source; `public/fonts/OFL-Kanit.txt` is the license notice used for web distribution. Keep the source copy if retaining the font source package. |
| `Element/LINE_Seed_Sans_TH_V1.003/App/OTF/LINESeedSansTH_A_Bd.otf`, `LINESeedSansTH_A_He.otf`, `LINESeedSansTH_A_Rg.otf`, `LINESeedSansTH_A_Th.otf`, `LINESeedSansTH_A_XBd.otf` | REVIEW | App OTF variants are not used in the website build. |
| `Element/LINE_Seed_Sans_TH_V1.003/App/TTF/LINESeedSansTH_A_Bd.ttf`, `LINESeedSansTH_A_He.ttf`, `LINESeedSansTH_A_Rg.ttf`, `LINESeedSansTH_A_Th.ttf`, `LINESeedSansTH_A_XBd.ttf` | REVIEW | App TTF variants are not used in the website build. |
| `Element/LINE_Seed_Sans_TH_V1.003/Desktop/OTF/LINESeedSansTH_Bd.otf`, `LINESeedSansTH_He.otf`, `LINESeedSansTH_Rg.otf`, `LINESeedSansTH_Th.otf`, `LINESeedSansTH_XBd.otf` | REVIEW | Desktop OTF variants are not used in the website build. |
| `Element/LINE_Seed_Sans_TH_V1.003/Desktop/TTF/LINESeedSansTH_Bd.ttf`, `LINESeedSansTH_He.ttf`, `LINESeedSansTH_Rg.ttf`, `LINESeedSansTH_Th.ttf`, `LINESeedSansTH_XBd.ttf` | REVIEW | Desktop TTF variants are not used in the website build; the web WOFF2 files are used instead. |
| `Element/LINE_Seed_Sans_TH_V1.003/Game/OTF/LINESeedSansTH_G_Bd.otf`, `Element/LINE_Seed_Sans_TH_V1.003/Game/TTF/LINESeedSansTH_G_Bd.ttf` | REVIEW | Game-specific font variants are not used in the site. |
| `Element/LINE_Seed_Sans_TH_V1.003/Web/EOT/LINESeedSansTH_W_Bd.eot`, `LINESeedSansTH_W_He.eot`, `LINESeedSansTH_W_Rg.eot`, `LINESeedSansTH_W_Th.eot`, `LINESeedSansTH_W_XBd.eot` | REVIEW | Legacy EOT web formats are not used by the current site. |
| `Element/LINE_Seed_Sans_TH_V1.003/Web/WOFF/LINESeedSansTH_W_Bd.woff`, `LINESeedSansTH_W_He.woff`, `LINESeedSansTH_W_Rg.woff`, `LINESeedSansTH_W_Th.woff`, `LINESeedSansTH_W_XBd.woff` | REVIEW | WOFF variants are not used; the site uses WOFF2 versions. |
| `Element/LINE_Seed_Sans_TH_V1.003/Web/WOFF2/LINESeedSansTH_W_Bd.woff2`, `LINESeedSansTH_W_He.woff2`, `LINESeedSansTH_W_Rg.woff2`, `LINESeedSansTH_W_Th.woff2`, `LINESeedSansTH_W_XBd.woff2` | REVIEW | Original WOFF2 inputs duplicate the exact web fonts copied to `public/fonts/`; not required separately for the build. Owner decides whether to retain source copies in a public repository. |
| `Element/SukhumvitSet.ttc` | EXCLUDE | The project instruction states this file is not permitted for website publication. It is not in `public/` or `dist/`; do not include it in a public source release. Preserve it locally. |

**D subtotal: 59 REVIEW and 1 EXCLUDE file.** No `Element/` file is used as a public website asset in the current build.

## E. Temporary, ignored, and secret-file checks

- No unignored temporary or credential file was found in the working tree inventory.
- Targeted filename checks found no `.env`, `.env.*`, `.pem`, `.key`, `*secret*`, or `*credential*` file in the project outside excluded `node_modules/`, `dist/`, and `.git/` paths.
- A targeted content-pattern scan found no common private-key block, AWS access-key pattern, `api_key`, or `client_secret` assignment. This is not a full secret scanner.
- `.gitignore` excludes `node_modules/`, `dist/`, `.astro/`, `.DS_Store`, `.env`, and `.env.*`, with `.env.example` explicitly allowed. It does not globally ignore `*.pem`/`*.key`; no such candidate is present in the Git-visible inventory.
- `.DS_Store` files are ignored and excluded from the 106-file snapshot. Generated `dist/` and installed `node_modules/` are also ignored and are not commit candidates.

## F. File count reconciliation

| Group | Files |
| --- | ---: |
| Tracked files before audit | 9 |
| Untracked `Element/` | 60 |
| Untracked `docs/` before this report | 3 |
| Untracked `public/` | 16 |
| Untracked `src/` | 18 |
| **Snapshot total** | **106** |
| This audit report, added after snapshot | +1 |
| **Current Git-visible total** | **107** |

The decision totals for the 106-file snapshot reconcile as **41 INCLUDE + 1 EXCLUDE + 64 REVIEW = 106**. Including this new report as REVIEW gives **41 INCLUDE + 1 EXCLUDE + 65 REVIEW = 107**.

## Publication decision and commit recommendation

- The public website build needs the source/configuration and the 16 `public/` assets marked INCLUDE. The previously modified homepage is part of the intended site source but must be reviewed in its existing diff before staging.
- Do not stage `Element/SukhumvitSet.ttc`; do not publish `Element/` as a whole without an explicit repository-visibility decision. No files were deleted or moved during this audit.
- Review each documentation/reference file marked REVIEW for public disclosure rights and whether it belongs in a public source repository. None of these is necessary for Astro’s production build.
- When approved, stage explicit paths from the INCLUDE inventory only; avoid `git add .` or `git add -A`. Recheck `git status` and `git diff --cached --name-status` before committing.
- No files were staged, committed, pushed, deleted, moved, or edited by this audit other than creating this requested report.
