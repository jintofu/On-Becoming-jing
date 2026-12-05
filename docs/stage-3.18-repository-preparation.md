# Stage 3.18 — Repository Preparation & Final Audit

ตรวจเมื่อ 2026-12-05<br>
Branch: `feat/exhibition-foundation`<br>
HEAD: `ab9bbfd` (`chore: upgrade Astro to v7.4.14`)

## 1. Files Inventory

### Git state and reconciliation

ตรวจ `git ls-files`, `git ls-files --others --exclude-standard`, `git status --short`, `git diff --cached` และ ignored paths:

| Group | Count before this report | Status |
| --- | ---: | --- |
| Tracked paths | 9 | รวม config, AGENTS/checkpoint, package files และ modified `src/pages/index.astro` |
| Untracked paths | 100 | `Element/` 59, `docs/` 7, `public/` 16, `src/` 18 |
| Staged paths | 0 | ไม่มี |
| Modified tracked paths | 1 | `src/pages/index.astro` เท่านั้น |
| Git candidate paths | 109 | 9 tracked + 100 untracked; ไม่รวม report Stage 3.18 ซึ่งเพิ่งสร้าง และไม่รวม ignored paths |

รายงาน Stage 3.17 อ้างตัวเลขจาก Stage 3.16 ที่ไม่ตรงกับ file-by-file count ปัจจุบัน และระบุว่าไม่พบ `Element/SukhumvitSet.ttc`. ตรวจซ้ำใน workspace รอบนี้แล้วยังไม่พบไฟล์ `.ttc` หรือชื่อ Sukhumvit ใน `Element/`. จัด path นี้เป็น **EXCLUDE** ตามข้อกำหนด แต่สถานะจริงคือ “ไม่พบใน workspace” ไม่ใช่ไฟล์ที่กำลังถูก ignore หรือ untracked. ไม่มีการลบ/ย้ายไฟล์ในงานนี้; หากต้องเก็บ original TTC ไว้ ต้องตรวจหาแหล่งเก็บต้นฉบับนอก repository แยกต่างหาก.

ไฟล์ที่พบใน Git candidate inventory แบ่งตาม directory และประเภท:

| Path group | Count | Classification | Purpose / evidence |
| --- | ---: | --- | --- |
| Root tracked config and project files | 8 | INCLUDE | `.gitignore`, `.nvmrc`, `AGENTS.md`, Astro/package/TypeScript config; project instructions are owner-approved |
| `docs/checkpoints/C1-astro-stage-1.md` tracked | 1 | INCLUDE | Project checkpoint, owner approved |
| `Element/` poster, CI and moodboard | 3 | INCLUDE | Owner explicitly approved project design references |
| `Element/Kanit/` | 19 | INCLUDE | 18 TTF files plus original `OFL.txt`; OFL terms present |
| `Element/LINE_Seed_Sans_TH_V1.003/` | 37 | EXCLUDE | Unused/redundant source font variants (app/desktop/game/EOT/WOFF and duplicate WOFF2); the site uses only the 5 WOFF2 copies in `public/fonts/`. Preserve locally; no source files deleted |
| Untracked `docs/` | 7 | INCLUDE | Source inventory, art-direction and Stage 3.13–3.17 reports; owner approved project documentation generally |
| `public/` | 16 | 11 INCLUDE, 5 REVIEW | 9 Kanit web fonts, Kanit OFL copy and artwork image are INCLUDE; 5 LINE WOFF2 assets REVIEW until a license/copyright notice is distributed with them |
| Untracked `src/` | 18 | INCLUDE | Components, content schema/records, layout, routes and global CSS required by the site |
| **Total current Git candidate paths** | **109** | **67 INCLUDE / 5 REVIEW / 37 EXCLUDE** | `Element/SukhumvitSet.ttc` is additionally EXCLUDE by instruction but absent from this path inventory |

Classification is about publication readiness, not a staging action. The broad owner approval permits publication of project files; the 37 unused LINE Seed source variants are nevertheless EXCLUDE from this website repository because they are redundant and not used by the build. The 5 active LINE Seed WOFF2s remain REVIEW until their license notice is packaged. The previous Stage 3.17 40/57/12 summary does not reconcile with the current path-level inventory, so do not use it as a Git staging manifest.

### Required site files and ignored files

- `npm run build` succeeded and generated all 9 expected static routes. The used Artwork image `public/media/artworks/Homo song.png` and font assets exist.
- `public/fonts/` contains 9 Kanit TTF files, 5 LINE Seed WOFF2 files and `OFL-Kanit.txt`.
- Root `.DS_Store` and several `Element/**/.DS_Store` files are ignored by `.gitignore`; classify them EXCLUDE. `node_modules/`, `dist/`, and `.astro/` are also ignored and are generated/development files, not publication inputs.
- No `README.md`, root `LICENSE`, or `LICENSE.txt` currently exists.

## 2. Font License Status

| Typeface | Evidence | Current files | Status / required action |
| --- | --- | --- | --- |
| Kanit | `Element/Kanit/OFL.txt` and byte-identical `public/fonts/OFL-Kanit.txt` carry the SIL Open Font License 1.1 and copyright notice | License file is present alongside the 9 used public TTFs; remaining source TTFs are in `Element/Kanit/` | **PASS** for license evidence and public notice presence. Keep the existing notice with the font files |
| LINE Seed Sans TH | [LINE Seed official licensing page](https://seed.line.me/index_th.html) says SIL OFL 1.1 applies, personal/commercial use is allowed, third parties may not sell font files standalone, and attribution is strongly recommended for commercial use. The [official OFL 1.1 text](https://openfontlicense.org/open-font-license-official-text/) requires each distributed copy to include copyright notice and the license, either in an accessible file/header/metadata | `public/fonts/` has 5 WOFF2 assets but no LINE-specific license text file. `src/styles/global.css` has a copyright/attribution comment; source package under `Element/LINE_Seed_Sans_TH_V1.003/` has no license/readme document found | **REVIEW** for binary redistribution packaging: source establishes permission, but repository does not include the complete OFL text alongside LINE files and embedded font metadata was not verified. Proposed source is the official OFL 1.1 text linked above; include it verbatim with LY Corp copyright attribution after approval. Do not draft replacement license language |
| Sukhumvit Set | No `.ttc` file found in this workspace; no permission evidence present | Path `Element/SukhumvitSet.ttc` absent | **EXCLUDE** by owner instruction; no file staged or copied. Check the original archive/location if retaining it is required |

The LINE Seed provider recommends visible product/service attribution for commercial use; the exhibition's commercial status is not established here. The existing CSS comment is source-code attribution, not verified as a license copy or guaranteed to survive minification. No font assets were modified.

## 3. Technical Audit

| Check | Status | Evidence |
| --- | --- | --- |
| `npm run build` | PASS | Astro 7.4.14 build completed; generated 9 static pages |
| Routes | PASS | Build output includes `/`, `/explore/`, `/archive/`, `/about/`, and all 5 artwork routes. Browser Preview opened the Landing page and showed the project title/navigation |
| Homepage project identity | PASS | Browser title/heading showed `ความเป็นจริง | On Becoming Jing`; no editorial copy was edited |
| Responsive 375, 390, 768, 1280 CSS px | NOT TESTED | Browser tool in this session has no viewport emulation control; no claim made about responsive behavior |
| Horizontal overflow | NOT TESTED | No measured `scrollWidth`/`clientWidth` at requested CSS widths |
| Font URL serving | PASS (limited) | Preview server returned HTTP 200 for `/fonts/LINESeedSansTH_W_Rg.woff2` (29,740 bytes) and `/fonts/Kanit-Regular.ttf` (169,744 bytes) |
| Computed font family/weight in rendered page | NOT TESTED | No computed-style inspection API available in the Browser session |
| Browser console/network errors | NOT TESTED | Browser console/network log API unavailable; HTTP checks only tested the two listed font URLs |
| Keyboard navigation | PASS (limited) | In Browser Preview, Tab moved focus from Skip to content to the Home link |
| Focus visibility | PASS (limited) | Screenshot showed a visible outline around the focused Skip to content link |
| Reduced motion | NOT TESTED | Stylesheet contains a `prefers-reduced-motion: reduce` rule, but runtime reduced-motion state was not emulated |
| `git diff --check` | To be recorded after this report is written | Final command will check tracked diff and this untracked report separately |

## 4. Git Status & Exposure Review

Snapshot before writing this report:

- Current branch: `feat/exhibition-foundation`
- HEAD: `ab9bbfd chore: upgrade Astro to v7.4.14`
- Remote: none listed by `git remote -v`
- Tracked: 9 paths; untracked: 100 paths; staged: 0; modified tracked: `src/pages/index.astro`
- `.gitignore` excludes `node_modules/`, `dist/`, `.astro/`, `.DS_Store`, `.env`, and `.env.*`; `.env.example` is explicitly allowed
- Secret scan: no `.env` or credential/private-key filenames found; no high-confidence private-key blocks, GitHub token/AWS key patterns or credential assignments found. Scan is pattern-limited and does not guarantee detection of every secret format
- The browser report does not expose secret values. No remote, branch or Git history was changed

This report is one additional project document and is covered by the owner's approval to publish project-scope files. The post-report count is 110 Git candidate paths: 68 INCLUDE, 37 EXCLUDE, and 5 REVIEW (the active LINE Seed WOFF2 assets pending license packaging). The absent Sukhumvit TTC is not counted. Staging/commit/push remain outside this audit.

## 5. README Proposal (not created)

There is no README. Suggested public-facing outline and draft content:

~~~~markdown
# ความเป็นจริง | On Becoming Jing

An online personal exhibition and evolving archive of the artist’s works,
experiences, experiments, interests, and reflections throughout their twenties.

## Exhibition

ความเป็นจริง (Jing) — On Becoming (20s), 2026.
An Archive of Becoming.

The archive presents works with their available original descriptions and
confirmed metadata. Unrecorded details remain identified as unavailable.

## Technology

- Astro 7.4.14
- Node.js (use the version specified by `.nvmrc`)
- npm

## Local development

```sh
npm install
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

The static site is generated in `dist/`. Select and configure a static hosting
provider separately before deployment.

## Typography credits and licenses

Thai: Kanit by Cadson Demak, SIL Open Font License 1.1; see
`public/fonts/OFL-Kanit.txt`.

Latin: LINE Seed Sans TH by LY Corporation, SIL Open Font License 1.1. Include
the official license text and copyright notice with the distributed font files;
see the [LINE Seed licensing page](https://seed.line.me/index_th.html).

## Project code and artwork

The project has no root `LICENSE` yet. Confirm separate permissions for code,
artist-authored text, artwork, and design references before publishing terms.

This is a proposal only. The `npm install` command above is documentation, not run during this audit. No README or root LICENSE was created. GitHub states that without a repository license, default copyright applies; see [GitHub Docs: Licensing a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository). Owner should choose a project-code license (or explicitly keep all rights reserved) and define separate artwork/media terms before public release.

~~~~

## 6. Repository Readiness

**Not ready for a clean Public GitHub release yet.** The owner has approved project files for publication except Sukhumvit Set, but two concrete items remain: LINE Seed font-package license notice completion, and a project-level code license/README decision. The 375/390/768/1280 viewport checks, overflow, computed font checks, console, and runtime reduced-motion test are NOT TESTED; public release readiness cannot claim those as passed.

## 7. Remaining Issues & Recommended Next Step

1. Obtain the official SIL OFL 1.1 text and distribute it with LINE Seed font binaries together with the correct LY Corp copyright notice. Source the text from the official OFL page; do not author a substitute.
2. Decide whether the project code has an open-source license or remains all-rights-reserved; artwork/media rights should be stated separately. Then prepare the README using the proposal above.
3. Reconcile a path-by-path manifest against `git ls-files` and `git ls-files --others --exclude-standard`; do not use Stage 3.17 aggregate totals. Preserve `Element/SukhumvitSet.ttc` as EXCLUDE; the file is absent from this workspace inventory.
4. In a Browser with viewport and DevTools support, verify 375/390/768/1280 CSS px, overflow, computed fonts, console/network and reduced-motion enabled/disabled.
5. Only after these decisions and checks, prepare an explicit staging list; this report performs no Git mutation.

### Final Git verification

- Branch/HEAD: `feat/exhibition-foundation` / `ab9bbfd chore: upgrade Astro to v7.4.14`.
- Remote: none configured.
- After adding this report: 9 tracked paths, 101 untracked paths, 0 staged paths; `src/pages/index.astro` remains the only modified tracked file.
- `git diff --check`: PASS, no output. The report-specific `git diff --no-index --check /dev/null docs/stage-3.18-repository-preparation.md` also emitted no whitespace diagnostics (exit 1 is expected because the new file differs from `/dev/null`).
- No branch/history changes or staging occurred.
