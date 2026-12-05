# Stage 3.15 — Publication Readiness & File Clearance

Audit date: 2026-12-05<br>
Branch: `feat/exhibition-foundation`<br>
HEAD: `ab9bbfd` (`chore: upgrade Astro to v7.4.14`)

## 1. Executive Summary

การตรวจเริ่มจาก inventory ใน Stage 3.14: 107 Git-visible files (INCLUDE 41, EXCLUDE 1, REVIEW 65) ก่อนสร้างรายงานฉบับนี้ โดย `src/pages/index.astro` เป็น tracked modified และมี untracked files อยู่เดิม

ผล clearance ของ REVIEW 65 รายการ:

| ผลหลังตรวจ | จำนวน | สรุป |
| --- | ---: | --- |
| INCLUDE | 0 | ไม่มีไฟล์จาก 65 รายการที่ต้องเพิ่มเข้า website/public repository เพิ่มเติม |
| EXCLUDE | 56 | Font source copies ที่มีสิทธิ์ OFL แต่ซ้ำกับ web assets ที่ใช้จริงหรือเป็นรูปแบบที่เว็บไซต์ไม่ใช้ |
| REVIEW | 9 | Design references 3 ไฟล์และ project/internal documents 6 ไฟล์ ไม่มีหลักฐานพออนุมัติให้เผยแพร่สู่ public repository |

นอกจากนี้ homepage ที่ modified จัดเป็น **REVIEW ก่อน stage** เพราะมีข้อความ editorial บางส่วนซึ่งไม่พบในเอกสารอ้างอิงและควรได้รับการยืนยันจากเจ้าของงาน ส่วน report นี้เป็นไฟล์ใหม่หลัง snapshot และจัดเป็น REVIEW เช่นกัน

เมื่อรวมสถานะใหม่ก่อนรายงานนี้: INCLUDE 40, EXCLUDE 57 (รวม Sukhumvit TTC เดิม), REVIEW 10 จาก 107 ไฟล์ เมื่อรวม report ฉบับนี้แล้ว: **108 Git-visible files — INCLUDE 40, EXCLUDE 57, REVIEW 11**

การจัด EXCLUDE สำหรับ font source copies หมายถึงไม่เสนอให้ใส่ใน public repository ของ website ชุดนี้ เพราะไม่จำเป็นต่อ build และมีไฟล์ที่ใช้จริงอยู่ใน `public/fonts/`; **ไม่ได้หมายถึงให้ลบหรือเปลี่ยนไฟล์ใน `Element/`**

## 2. File-by-file Classification

### REVIEW 65 files from Stage 3.14

| File | สถานะหลังตรวจ | เหตุผล |
| --- | --- | --- |
| `Element/Exhibition coming soon.png` | REVIEW | โปสเตอร์มีภาพบุคคล/ภาพประกอบและข้อความ “Assisted by AI”; ในโฟลเดอร์ไม่มีเอกสารระบุสิทธิ์ขององค์ประกอบภาพหรือการอนุญาตให้เผยแพร่โปสเตอร์ใน public repository |
| `Element/Project_CI.png` | REVIEW | CI board มีภาพและองค์ประกอบกราฟิกหลายชิ้น; ไม่พบเอกสารสิทธิ์หรือ provenance ขององค์ประกอบทั้งหมด |
| `Element/Project_Moodboard.png` | REVIEW | Moodboard มีภาพอ้างอิง/ภาพถ่าย/พื้นผิวหลายชิ้น; ไม่มีหลักฐานสิทธิ์เผยแพร่ต่อสาธารณะ |
| `AGENTS.md` | REVIEW | เป็นคำสั่งภายในสำหรับการทำงานและมี personal project framing; ไม่จำเป็นต่อ build และยังไม่มีการยืนยันว่าจะเปิดเผยเอกสารนี้ใน public repository |
| `docs/checkpoints/C1-astro-stage-1.md` | REVIEW | บันทึก checkpoint และรายละเอียดการทดสอบ/การย้ายเวอร์ชันภายใน; ไม่ใช่ build input |
| `docs/stage-3.4-source-inventory.md` | REVIEW | มีรายละเอียดแหล่ง Artwork และชื่อ/path ของ source material ที่อยู่นอก repository; ไม่จำเป็นต่อ build และควรให้เจ้าของยืนยันการเปิดเผย |
| `docs/stage-3.7-art-direction.md` | REVIEW | เป็นบันทึกการออกแบบภายในและมีข้อความประวัติที่ระบุว่าเคยนำ Sukhumvit เข้า `public/` ซึ่งไม่ตรงกับสถานะปัจจุบัน หากเผยแพร่ควรพิจารณาความชัดเจนของบริบทประวัติ |
| `docs/stage-3.13-final-review.md` | REVIEW | รายงานตรวจความพร้อมภายใน มีสถานะงานและรายการยืนยันจากเจ้าของ; ไม่จำเป็นต่อ website build |
| `docs/stage-3.14-publication-audit.md` | REVIEW | รายงานตรวจไฟล์และ Git ภายใน; ไม่จำเป็นต่อ website build หรือผู้เข้าชมเว็บไซต์ |

รายการข้างต้นเป็น 9 ไฟล์ที่ยังคง REVIEW จากเดิม 65 รายการ

#### Font source copies ที่จัด EXCLUDE จาก public repository (56 files)

สิทธิ์ของ Kanit และ LINE Seed ได้รับการยืนยันตาม license ด้านล่าง แต่ source copies เหล่านี้ไม่จำเป็นต่อ build ปัจจุบัน: เว็บไซต์ใช้ไฟล์ที่คัดลอกไว้ใน `public/fonts/` อยู่แล้ว จึงไม่เสนอให้เผยแพร่ชุด source ซ้ำใน repo ของ website เก็บต้นฉบับใน `Element/` ตามเดิม

| Files | จำนวน | สถานะ | เหตุผล |
| --- | ---: | --- | --- |
| `Element/Kanit/Kanit-Black.ttf`, `Kanit-Bold.ttf`, `Kanit-ExtraBold.ttf`, `Kanit-ExtraLight.ttf`, `Kanit-Light.ttf`, `Kanit-Medium.ttf`, `Kanit-Regular.ttf`, `Kanit-SemiBold.ttf`, `Kanit-Thin.ttf` | 9 | EXCLUDE | Upright TTF ต้นฉบับ; web copies ที่ใช้งานจริงอยู่ใน `public/fonts/` แล้ว |
| `Element/Kanit/Kanit-BlackItalic.ttf`, `Kanit-BoldItalic.ttf`, `Kanit-ExtraBoldItalic.ttf`, `Kanit-ExtraLightItalic.ttf`, `Kanit-Italic.ttf`, `Kanit-LightItalic.ttf`, `Kanit-MediumItalic.ttf`, `Kanit-SemiBoldItalic.ttf`, `Kanit-ThinItalic.ttf` | 9 | EXCLUDE | Italic TTF ไม่ได้ใช้ในเว็บไซต์ปัจจุบัน |
| `Element/Kanit/OFL.txt` | 1 | EXCLUDE | ต้นฉบับ license อยู่ในชุด Kanit ที่ Element; public web copy ใช้ `public/fonts/OFL-Kanit.txt` แล้ว |
| `Element/LINE_Seed_Sans_TH_V1.003/App/OTF/LINESeedSansTH_A_Bd.otf`, `LINESeedSansTH_A_He.otf`, `LINESeedSansTH_A_Rg.otf`, `LINESeedSansTH_A_Th.otf`, `LINESeedSansTH_A_XBd.otf` | 5 | EXCLUDE | App OTF variants ไม่ได้ใช้ใน website build |
| `Element/LINE_Seed_Sans_TH_V1.003/App/TTF/LINESeedSansTH_A_Bd.ttf`, `LINESeedSansTH_A_He.ttf`, `LINESeedSansTH_A_Rg.ttf`, `LINESeedSansTH_A_Th.ttf`, `LINESeedSansTH_A_XBd.ttf` | 5 | EXCLUDE | App TTF variants ไม่ได้ใช้ใน website build |
| `Element/LINE_Seed_Sans_TH_V1.003/Desktop/OTF/LINESeedSansTH_Bd.otf`, `LINESeedSansTH_He.otf`, `LINESeedSansTH_Rg.otf`, `LINESeedSansTH_Th.otf`, `LINESeedSansTH_XBd.otf` | 5 | EXCLUDE | Desktop OTF variants ไม่ได้ใช้ใน website build |
| `Element/LINE_Seed_Sans_TH_V1.003/Desktop/TTF/LINESeedSansTH_Bd.ttf`, `LINESeedSansTH_He.ttf`, `LINESeedSansTH_Rg.ttf`, `LINESeedSansTH_Th.ttf`, `LINESeedSansTH_XBd.ttf` | 5 | EXCLUDE | Desktop TTF variants ไม่ได้ใช้; website ใช้ WOFF2 |
| `Element/LINE_Seed_Sans_TH_V1.003/Game/OTF/LINESeedSansTH_G_Bd.otf`, `Element/LINE_Seed_Sans_TH_V1.003/Game/TTF/LINESeedSansTH_G_Bd.ttf` | 2 | EXCLUDE | Game-specific variants ไม่ได้ใช้ใน website |
| `Element/LINE_Seed_Sans_TH_V1.003/Web/EOT/LINESeedSansTH_W_Bd.eot`, `LINESeedSansTH_W_He.eot`, `LINESeedSansTH_W_Rg.eot`, `LINESeedSansTH_W_Th.eot`, `LINESeedSansTH_W_XBd.eot` | 5 | EXCLUDE | Legacy EOT formats ไม่ได้ใช้ |
| `Element/LINE_Seed_Sans_TH_V1.003/Web/WOFF/LINESeedSansTH_W_Bd.woff`, `LINESeedSansTH_W_He.woff`, `LINESeedSansTH_W_Rg.woff`, `LINESeedSansTH_W_Th.woff`, `LINESeedSansTH_W_XBd.woff` | 5 | EXCLUDE | WOFF variants ไม่ได้ใช้; website ใช้ WOFF2 |
| `Element/LINE_Seed_Sans_TH_V1.003/Web/WOFF2/LINESeedSansTH_W_Bd.woff2`, `LINESeedSansTH_W_He.woff2`, `LINESeedSansTH_W_Rg.woff2`, `LINESeedSansTH_W_Th.woff2`, `LINESeedSansTH_W_XBd.woff2` | 5 | EXCLUDE | Source WOFF2 ซ้ำกับสำเนา web fonts ที่ใช้ใน `public/fonts/`; ไม่จำเป็นต้องส่ง source copy ซ้ำใน repository |
| **รวม** | **56** | **EXCLUDE** | สิทธิ์อนุญาตให้ redistribute ตาม license แต่ไฟล์ source เหล่านี้ไม่จำเป็นต่อ site repository; การจัดประเภทนี้ไม่ลบ/ย้ายไฟล์ต้นฉบับ |

#### Sukhumvit TTC (เดิมเป็น EXCLUDE; ไม่รวมใน 65 REVIEW)

| File | สถานะ | เหตุผล |
| --- | --- | --- |
| `Element/SukhumvitSet.ttc` | EXCLUDE | Project instruction ระบุว่าไม่อนุญาตให้เผยแพร่ไฟล์นี้; ยืนยันจาก inventory ว่าไม่อยู่ใน `public/` หรือ website build output; เก็บต้นฉบับไว้ใน `Element/` |

### Existing INCLUDE files and modified homepage

สถานะจาก Stage 3.14 ของไฟล์ที่ยังพร้อมสำหรับ staging มี 40 INCLUDE files; `src/pages/index.astro` ถูกย้ายไป REVIEW ชั่วคราวตามผล editorial clearance:

| File set | สถานะ | เหตุผล |
| --- | --- | --- |
| `.gitignore`, `.nvmrc`, `astro.config.mjs`, `package.json`, `package-lock.json`, `tsconfig.json` | INCLUDE | Repository/build configuration ที่จำเป็น |
| `src/components/ArtworkCard.astro`, `src/components/ArtworkMedia.astro`, `src/components/SiteFooter.astro`, `src/components/SiteHeader.astro`, `src/components/StatusBadge.astro`, `src/consts.ts`, `src/content.config.ts`, `src/content/artworks/in-my-solitude.md`, `src/content/artworks/ive-nothing-to-say-in-your-dialogue.md`, `src/content/artworks/ladybird-lbx1.md`, `src/content/artworks/short-story-and-long-behind.md`, `src/content/artworks/walking-image.md`, `src/layouts/SiteLayout.astro`, `src/pages/about/index.astro`, `src/pages/archive/index.astro`, `src/pages/artworks/[slug].astro`, `src/pages/explore/index.astro`, `src/styles/global.css` | INCLUDE | Website source and five content records required by the build; no source Artwork edits proposed |
| `public/fonts/Kanit-Black.ttf`, `Kanit-Bold.ttf`, `Kanit-ExtraBold.ttf`, `Kanit-ExtraLight.ttf`, `Kanit-Light.ttf`, `Kanit-Medium.ttf`, `Kanit-Regular.ttf`, `Kanit-SemiBold.ttf`, `Kanit-Thin.ttf`, `public/fonts/LINESeedSansTH_W_Bd.woff2`, `LINESeedSansTH_W_He.woff2`, `LINESeedSansTH_W_Rg.woff2`, `LINESeedSansTH_W_Th.woff2`, `LINESeedSansTH_W_XBd.woff2`, `public/fonts/OFL-Kanit.txt`, `public/media/artworks/Homo song.png` | INCLUDE | Public website fonts/license notice and verified artwork display image used by the site |
| **Subtotal** | **40 INCLUDE** | 6 configuration + 18 untracked `src/` + 16 `public/` files |
| `src/pages/index.astro` (tracked modified) | REVIEW | Required by build, but its current diff introduces editorial homepage phrases that are not verbatim in `AGENTS.md` or source inventory: “Every piece tells a story. Every story becomes a part of me.” and “A life, held in moments.” The project’s approved central perspective and time/memory dimensions support a related direction, but authorship/approval of these exact phrases is not documented. Hold this modified file out of the proposed staging list until the artist approves the wording. No edit or revert was made. |

## 3. Font & Asset Licensing Status

### Fonts

- **LINE Seed Sans TH:** LINE’s official licensing page says all LINE Seed fonts are under SIL Open Font License 1.1, permits personal and commercial use, prohibits third-party standalone sale of the font files, and strongly recommends attribution for commercial use. [Official LINE Seed licensing](https://seed.line.me/index_th.html). The site uses the WOFF2 copies under `public/fonts/`; no separate LINE license text is present in `Element/LINE_Seed_Sans_TH_V1.003/`. The official statement is the permission evidence used here; whether the exhibition is commercial and whether the owner wants visible attribution remains for the owner to confirm.
- **Kanit:** `Element/Kanit/OFL.txt` states SIL OFL 1.1; `public/fonts/OFL-Kanit.txt` is included with the web font files. Terms allow bundling/embedding/redistribution under OFL conditions and prohibit selling the font files by themselves.
- Compared the 9 used Kanit upright TTFs and 5 used LINE Seed WOFF2s in `Element/` with their `public/fonts/` copies; all 14 pairs are byte-identical.
- **Sukhumvit Set:** Source TTC is EXCLUDE by project instruction; current website does not reference it and build output does not contain it.
- **Font source copies in Element:** licenses permit redistribution for Kanit and LINE Seed, but copies are redundant for this site build. Their EXCLUDE decision is scope-based, not a claim that the licenses prohibit use.

### Artwork, Poster, CI and Moodboard

- `public/media/artworks/Homo song.png` is the verified LadyBird web-display image recorded in the source inventory; it remains an INCLUDE website asset. No artwork master, audio candidate, or other unverified media is proposed for publication.
- Poster, CI and Moodboard are reference files only and are not in `public/` or the website build. Their embedded photo/collage components’ publication rights are not documented in the repository, so all three remain REVIEW for public source publication.
- `Element/` is not copied into `dist/`; public-repository inclusion is a separate decision from deployment assets.

## 4. Homepage Diff Review

`git diff -- src/pages/index.astro` shows 72 insertions and 14 deletions relative to the tracked starter page. It replaces the minimal starter HTML with the Home page: shared `SiteLayout`, project constants, hero, statement, five-record index, and archive teaser.

**Identity consistency:** `src/consts.ts` defines `ความเป็นจริง`, `On Becoming Jing`, and `ความเป็นจริง | On Becoming Jing`; the Homepage uses these constants. Header, Footer, page titles, Open Graph site name and other route metadata also use the shared project identity. `On Becoming (20s)` remains exhibition context, not the primary project name. No artwork title, slug, route, metadata field, dependency, or lockfile change appears in this homepage diff.

**Content review:** `An Archive of Becoming.` is the project signature documented in `AGENTS.md`. The general archive framing aligns with the project overview. The exact homepage sentences “Every piece tells a story. Every story becomes a part of me.” and “A life, held in moments.” are not found in the project/source inventory text reviewed. They are not artwork descriptions, but their artist-authored/editorial approval is unverified; keep the modified file REVIEW until the artist confirms them. The diff remains untouched.

## 5. Remaining Risks

1. Public-sharing permission/provenance for images embedded in the Poster, CI and Moodboard is not documented; keep these files REVIEW and out of a public commit unless cleared.
2. The six documentation files expose internal project/source/QA context and are not build inputs; owner approval is needed before public repository inclusion.
3. Exact homepage editorial statements need owner approval before staging the modified Homepage.
4. Commercial status and visible LINE Seed attribution are not confirmed; LINE’s official page recommends attribution for commercial use.
5. The total of 65 REVIEW items has been reclassified, but the nine unresolved references/documents remain REVIEW. The new report is also REVIEW for public-source release.
6. No full commercial/legal review or external secret-scanner scan was run. The previous targeted scan did not find credentials, but this does not guarantee absence of every secret pattern.

## 6. Proposed Git Staging List

No staging was performed. This is a proposal only.

### INCLUDE — 40 files ready for a reviewed commit

The 40 INCLUDE paths are listed under “Existing INCLUDE files and modified homepage”: six root configuration files, 18 `src/` implementation/content files, and 16 `public/` web assets. Stage only those explicit paths after reviewing the cached diff. Do not use `git add .` or `git add -A`.

### EXCLUDE — 57 files

- `Element/SukhumvitSet.ttc` (1): not permitted for publication by project instruction.
- 56 source font files listed above: source/original copies are unnecessary to build the website because the licensed web files already reside in `public/fonts/`. Preserve all in `Element/`; do not delete them.

### REVIEW — 11 files in current state

- 3 reference files: `Element/Exhibition coming soon.png`, `Element/Project_CI.png`, `Element/Project_Moodboard.png`.
- 6 project/internal documentation files: `AGENTS.md`, `docs/checkpoints/C1-astro-stage-1.md`, `docs/stage-3.4-source-inventory.md`, `docs/stage-3.7-art-direction.md`, `docs/stage-3.13-final-review.md`, `docs/stage-3.14-publication-audit.md`.
- `src/pages/index.astro` (modified tracked file): await approval of the exact new editorial wording.
- `docs/stage-3.15-publication-readiness.md` (this report): owner decides whether the internal clearance report is public.

The 11 REVIEW files comprise 9 unresolved items from the original 65, the Homepage, and this report. With the status changes proposed here, the current 108-file total reconciles as 40 INCLUDE + 57 EXCLUDE + 11 REVIEW.

## 7. Recommendation for Next Stage

Ask the artist to confirm the two homepage editorial phrases, whether the poster/CI/moodboard images may be shared publicly, whether internal reports/AGENTS/checkpoint belong in a public source repository, and whether commercial font attribution is needed. After those decisions, stage only explicitly approved INCLUDE paths, inspect `git diff --cached --name-status`, then rerun `git status` and `git diff --check`. Do not delete, rewrite, commit, push, merge, or deploy as part of this audit.
