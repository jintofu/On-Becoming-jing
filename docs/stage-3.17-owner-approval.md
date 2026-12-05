# Stage 3.17 — Final Owner Approval & Publication Preparation

วันที่ตรวจ: 2026-12-05<br>
Branch: `feat/exhibition-foundation`<br>
HEAD: `ab9bbfd` (`chore: upgrade Astro to v7.4.14`)

## 1. Owner Approval Confirmation

ผู้ใช้ยืนยันในคำขอ Stage 3.17 ว่าอนุญาตให้เผยแพร่ไฟล์ REVIEW ทั้ง 12 รายการตาม Stage 3.16 รวม Project Identity/ข้อความหน้าเว็บไซต์, Poster, CI, Moodboard/Design References, เอกสารโครงการ, Artwork images/documentation, source code และ website assets

การอนุมัตินี้ใช้กับการจัดประเภทเพื่อเตรียมเผยแพร่เท่านั้น รายงานนี้ไม่ stage, commit, push, สร้าง GitHub repository หรือ deploy เว็บไซต์ และไม่ถือเป็นการตรวจยืนยันสิทธิ์จากบุคคลภายนอก

ตรวจทานกับตาราง REVIEW ใน `docs/stage-3.16-owner-approval.md` แล้ว รายการ 12 paths ที่เจ้าของอนุมัติคือ:

| # | File path | Decision |
| ---: | --- | --- |
| 1 | `Element/Exhibition coming soon.png` | INCLUDE — approved by owner |
| 2 | `Element/Project_CI.png` | INCLUDE — approved by owner |
| 3 | `Element/Project_Moodboard.png` | INCLUDE — approved by owner |
| 4 | `AGENTS.md` | INCLUDE — approved by owner |
| 5 | `docs/checkpoints/C1-astro-stage-1.md` | INCLUDE — approved by owner |
| 6 | `docs/stage-3.4-source-inventory.md` | INCLUDE — approved by owner |
| 7 | `docs/stage-3.7-art-direction.md` | INCLUDE — approved by owner |
| 8 | `docs/stage-3.13-final-review.md` | INCLUDE — approved by owner |
| 9 | `docs/stage-3.14-publication-audit.md` | INCLUDE — approved by owner |
| 10 | `docs/stage-3.15-publication-readiness.md` | INCLUDE — approved by owner |
| 11 | `src/pages/index.astro` | INCLUDE — approved by owner; existing modified content unchanged |
| 12 | `docs/stage-3.16-owner-approval.md` | INCLUDE — approved by owner |

## 2. Updated Publication Classification

| Classification | จำนวนตาม Stage 3.16 inventory | การจัดการใน Stage 3.17 |
| --- | ---: | --- |
| INCLUDE | 40 | คง INCLUDE |
| REVIEW ที่เจ้าของอนุมัติ | 12 | เปลี่ยนเป็น INCLUDE ตามการอนุมัติของเจ้าของ |
| EXCLUDE | 57 | คง EXCLUDE; รวม Sukhumvit TTC และ source-font files ที่ไม่จำเป็นต่อเว็บ |
| REVIEW คงเหลือจากรายการเดิม | 0 | ไม่เหลือรายการจากชุด 12 ที่รอการตัดสินใจของเจ้าของ |

ตามตัวเลขใน Stage 3.16 การอนุมัติจะทำให้เดิม 40 INCLUDE + 12 REVIEW กลายเป็น 52 INCLUDE และคง 57 EXCLUDE. อย่างไรก็ดี จำนวนนี้ยังไม่ reconcile กับ `git ls-files` รอบปัจจุบัน (9 tracked + 100 untracked = 109 paths) เมื่อรวมรายงาน Stage 3.17 ซึ่งเป็นไฟล์ untracked ใหม่ จึงไม่รายงานยอด classification รวมเป็นจำนวนที่ยืนยันแล้ว; ให้ยึด path decision 12 รายการในตารางและผล `git status` รอบนี้เป็นหลัก. ไม่มีการ stage ไฟล์.

ไฟล์รายงาน Stage 3.17 เป็นเอกสารใหม่สำหรับ internal record และไม่ได้อยู่ในรายการ 12 ไฟล์ของ Stage 3.16 จึงคงเป็น **REVIEW — ยังไม่มีการอนุมัติแยกให้เผยแพร่รายงานนี้ต่อสาธารณะ**. จำนวน classification รวมต้อง reconcile กับ inventory ที่อัปเดตแล้วก่อนใช้จัด staging.

## 3. Licensing Status

| Font asset | Evidence checked | Status |
| --- | --- | --- |
| `public/fonts/` — Kanit TTF files | `public/fonts/OFL-Kanit.txt` มี SIL Open Font License 1.1 และ copyright notice; ต้นฉบับ license อยู่ที่ `Element/Kanit/OFL.txt` | INCLUDE; เก็บ license notice ไว้ร่วมกับไฟล์ฟอนต์ |
| `public/fonts/` — LINE Seed Sans TH WOFF2 files | ตรวจหน้า LINE Seed ทางการรอบนี้: ระบุ SIL OFL 1.1, อนุญาตใช้ส่วนตัว/เชิงพาณิชย์, ห้ามบุคคลอื่นขายไฟล์ฟอนต์เดี่ยว และแนะนำ attribution อย่างยิ่งสำหรับการใช้เชิงพาณิชย์: [LINE Seed](https://seed.line.me/index_th.html) | INCLUDE ตามการอนุมัติและ OFL. พบ attribution/copyright comment ใน `src/styles/global.css`; ไม่พบไฟล์ license แยกของ LINE ใน `public/fonts/`. Commercial-use status ยังไม่ยืนยัน; การปฏิบัติตามเงื่อนไขการแจกจ่ายไฟล์ฟอนต์ครบถ้วนยังต้องตรวจ |
| `Element/SukhumvitSet.ttc` | ไม่มีหลักฐานสิทธิ์เผยแพร่ไฟล์ต้นฉบับที่ตรวจพบ | **EXCLUDE** ตามข้อกำหนดโดยตรง; ห้ามนำเข้ารายการ public แม้ได้รับอนุมัติกลุ่ม REVIEW |

Stage 3.17 ยืนยันการมีอยู่ของ Kanit license notice และรายชื่อ assets ใน `public/fonts/`; hash ของ `public/fonts/OFL-Kanit.txt` ตรงกับ `Element/Kanit/OFL.txt`. LINE Seed page ระบุ license, permissions and attribution recommendation; ไม่มี LINE license text file แยกใน fonts folder. `global.css` มี comment attribution/copyright แต่ไม่ได้ยืนยันว่า comment นั้นคงอยู่ใน compiled CSS หรือว่า binary font metadata มี notice ครบ. Source copies อื่นใน `Element/` ยังคง EXCLUDE ตามรายการเดิมและไม่จำเป็นต่อ web build.

## 4. Git Repository Status

ผลตรวจรอบต่อเนื่องนี้:

- Branch: `feat/exhibition-foundation` (ตรงตามสถานะเดิม)
- HEAD: `ab9bbfd chore: upgrade Astro to v7.4.14`
- Staged: ไม่มี staged entries (`git diff --cached --name-status` ว่าง)
- Modified tracked file: `src/pages/index.astro`
- Untracked paths: 100 files ตาม `git ls-files --others --exclude-standard`; อยู่ใน `Element/`, `public/`, `src/` และรายงาน `docs/` (รวม Stage 3.17 report). `git status --short` แสดง untracked directories เป็นกลุ่มในบางกรณี
- Tracked paths: 9 ตาม `git ls-files`
- Remote: `git remote -v` ไม่แสดง remote ที่ตั้งค่าไว้; ยังไม่มี GitHub remote เชื่อมต่อใน repository นี้
- `.gitignore`: ignore `node_modules/`, `dist/`, `.astro/`, `.DS_Store`, `.env`, `.env.*`; อนุญาต `.env.example` โดยข้อยกเว้น
- Sensitive-file name scan: ไม่พบ `.env`, `.env.*`, credential, private-key, `.pem` หรือ `.key` ใน repository โดยตัด `.git`, `node_modules`, `dist`, `.astro` ออก
- High-confidence content scan: ไม่พบ private-key blocks, GitHub token patterns, AWS access-key IDs หรือ assignment patterns สำหรับ API key/token/client secret/password. สแกนนี้ไม่ครอบคลุมรูปแบบ secret ทุกชนิด; ไม่แสดงค่าใดในรายงาน

การตรวจ Git เป็น read-only; ไม่มีเปลี่ยน branch, stage หรือ history.

## 5. Homepage Review

ตรวจ `src/pages/index.astro` และ diff ที่มีอยู่โดยไม่แก้ไขไฟล์. ชื่อหลักแสดงจาก constants `PROJECT_NAME_TH` และ `PROJECT_NAME_EN` เป็น `ความเป็นจริง` และ `On Becoming Jing`; browser title ที่เห็นใน Preview คือ `ความเป็นจริง | On Becoming Jing`. ข้อความ `On Becoming (20s)` ยังคงใช้เป็น exhibition context ตามบทบาทเดิม.

ข้อความ `Every piece tells a story. Every story becomes a part of me.`, `A life, held in moments.` และ `Time, memory, return` ยังคงอยู่ในหน้าแรก. ผู้ใช้อนุมัติข้อความหน้าเว็บไซต์ในกลุ่ม REVIEW แล้ว จึงจัดเป็น INCLUDE; ไม่ได้แก้ถ้อยคำหรือเปลี่ยนเนื้อหาใน Stage 3.17. Diff ปัจจุบันยังเป็น modified จาก starter (72 insertions/14 deletions ตามการตรวจใน Stage 3.16); Stage 3.17 อ่าน diff ซ้ำและไม่ได้เปลี่ยน `src/pages/index.astro`.

## 6. Build & Technical Verification

| Check | Result | Evidence / limitation |
| --- | --- | --- |
| `npm run build` | PASS | Astro build สำเร็จและสร้าง 9 static pages: `/`, `/explore/`, `/archive/`, `/about/` และ artwork detail 5 routes |
| Route output | PASS | Build output ยืนยัน 9 routes; เปิด Browser Preview ครบ `/`, `/explore/`, `/archive/`, `/about/` และ Artwork detail ทั้ง 5 routes; page titles/AX headings แสดงตามหน้า |
| Homepage project identity | PASS | Browser Preview แสดงชื่อไทย/อังกฤษและ document title `ความเป็นจริง | On Becoming Jing`; `On Becoming (20s)` คงเป็นบริบทนิทรรศการ |
| Keyboard navigation / visible focus | PASS | กด Tab ใน Browser แล้ว focus เคลื่อนจาก Skip to content ไป Home link ตามลำดับ และ screenshot แสดง focus ring รอบลิงก์แรก |
| Reduced-motion behavior | NOT TESTED | ไม่สามารถจำลอง `prefers-reduced-motion` ด้วย Browser API ที่มีใน session นี้; ตรวจ source พบ CSS `@media (prefers-reduced-motion: reduce)` ที่ `src/styles/global.css` แต่ไม่ถือเป็น runtime test |
| Browser responsive at 375, 390, 768, 1280px | NOT TESTED | ไม่มี viewport override API ใน Browser session ที่ใช้ จึงไม่ได้ปรับ CSS viewport widths |
| Horizontal overflow | NOT TESTED | ไม่ได้วัด `scrollWidth` เทียบ `clientWidth` ที่ viewport เป้าหมาย |
| Computed font family/weight and actual font network loading | NOT TESTED | เห็น typography render ใน Browser screenshot และตรวจ CSS/font files ได้ แต่ไม่มี computed styles หรือ Network panel; ไม่ยืนยัน actual font face/load |
| Browser console / failed network requests | NOT TESTED | Browser Preview แสดงหน้าได้ แต่ไม่มี API อ่าน console/network log ใน session นี้ |
| Secret scan | PASS (scoped) | Filename scan และ high-confidence pattern scan ไม่พบ match; ดู scope/ข้อจำกัดในหัวข้อ 4 |
| `git diff --check` | PASS | ตรวจ tracked diff หลัง build; ไม่มี whitespace error |
| Report whitespace check | PASS | ตรวจ untracked report ด้วย `git diff --no-index --check /dev/null docs/stage-3.17-owner-approval.md`; ไม่มี output error. Exit 1 หมายถึงมี diff จาก `/dev/null`, ไม่ใช่ whitespace failure |

## 7. Remaining Issues

1. ต้องตรวจ responsive viewport ทั้ง 4 ขนาด, overflow, computed font/loading, browser console/network และ runtime reduced-motion ก่อนยืนยัน technical readiness.
2. `src/pages/index.astro` เป็น modified file ที่ยังไม่ staged; เนื้อหามี owner approval ตามคำขอนี้ แต่ยังต้องรวมใน staging plan อย่างระมัดระวัง.
3. Remote ยังไม่ได้ตั้งค่า; ยังไม่ได้สร้างหรือเชื่อม Public GitHub repository.
4. Sukhumvit TTC และ source font files ใน `Element/` ยังคง EXCLUDE; ห้ามเผยแพร่ TTC จนมีหลักฐานสิทธิ์.
5. ตัวเลข Stage 3.16 (109 = 40 INCLUDE + 57 EXCLUDE + 12 REVIEW) ไม่ reconcile กับ Git count ปัจจุบัน 109 paths หลังเพิ่ม Stage 3.17 report. ต้องตรวจ file inventory ก่อน staging; ไม่ควรใช้ยอดรวมเดิมเป็น manifest.
6. LINE Seed license evidence อนุญาต redistribution ภายใต้ OFL 1.1; ไม่มี full license text file แยกใน `public/fonts/`. ตรวจการปฏิบัติตาม notice/license condition และ commercial attribution recommendation ก่อน public distribution.
7. การอนุมัติของเจ้าของเป็นหลักฐานเจตนาเผยแพร่ แต่ไม่แทน license จาก third-party rights holders.

## 8. Recommendation for Public GitHub Repository

การอนุมัติของเจ้าของทำให้รายการ REVIEW 12 รายการใน Stage 3.16 จัดเป็น INCLUDE ตามเจตนาของเจ้าของ โดยคง `Element/SukhumvitSet.ttc` เป็น EXCLUDE. รายงาน Stage 3.17 เองยัง REVIEW. Repository **ยังไม่พร้อมเปิดเป็น Public GitHub repository** จนกว่าจะ reconcile inventory, ตรวจ responsive/font/runtime/console, ยืนยันการแนบ LINE Seed license notice ให้ครบ และทบทวน public scope ของเอกสารภายในก่อน staging.

ก่อนสร้าง/เปิด repository:

- [ ] ตรวจ responsive ที่ 375, 390, 768 และ 1280 CSS px พร้อม overflow
- [ ] ตรวจ computed font และ network response ของ Kanit/LINE Seed รวม console errors และ failed resources
- [ ] ทดสอบ reduced-motion เปิด/ปิดใน browser จริง
- [ ] Reconcile file-by-file classification counts กับ `git ls-files` และ `git ls-files --others --exclude-standard`
- [ ] ยืนยันว่า LINE Seed license/notice ที่ต้องแนบอยู่กับไฟล์ที่เผยแพร่; ตัดสินใจ attribution หากใช้เชิงพาณิชย์
- [ ] รัน `git diff --check` และตรวจรายการ `git status --short` รอบสุดท้าย
- [ ] รัน secret scan ที่ไม่เปิดเผยค่าความลับ และทบทวนผล match ที่เป็นไปได้ด้วยเจ้าของ
- [ ] ทบทวน INCLUDE paths แบบ explicit; ยืนยัน `Element/SukhumvitSet.ttc` และ source copies ที่ไม่จำเป็นอยู่นอก staging
- [ ] ตรวจ license/credit ที่เผยแพร่ร่วมกับ fonts และวัสดุ third-party ทุกชิ้น
- [ ] เชื่อม remote/สร้าง public repository เฉพาะเมื่อได้รับคำสั่งในขั้นตอนถัดไป

รายงานนี้ไม่แก้ source files หรือ Git history และไม่อนุมัติสิทธิ์แทนเจ้าของหรือผู้ถือสิทธิ์รายอื่น.
