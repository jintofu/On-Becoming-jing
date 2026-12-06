# Stage 3.16 — Final Review & Owner Approval

วันที่ตรวจ: 2026-12-05<br>
Branch: `feat/exhibition-foundation`<br>
HEAD: `ab9bbfd` (`chore: upgrade Astro to v7.4.14`)

## 1. Remaining Review Files

ตรวจ 11 รายการที่ Stage 3.15 ระบุว่า REVIEW แล้ว ไม่มีรายการใดถูกเปลี่ยนเป็น INCLUDE โดยไม่มีหลักฐานหรือการยืนยันจากเจ้าของ ตารางแยกสถานะปัจจุบันออกจากสถานะที่แนะนำ:

| File path | File type | Purpose | Reason for REVIEW | Publication risk | Required owner decision | Recommended classification |
| --- | --- | --- | --- | --- | --- | --- |
| `Element/Exhibition coming soon.png` | Poster image (PNG) | Typography/visual reference และ mockup นิทรรศการ | ไม่มีเอกสารสิทธิ์ของภาพประกอบ/องค์ประกอบภาพ; มีข้อความ “Assisted by AI” แต่ไม่ระบุแหล่งภาพหรือเงื่อนไขการใช้ | อาจเผยแพร่ภาพหรือองค์ประกอบของบุคคล/งานที่ไม่มีสิทธิ์ชัดเจน; ไม่จำเป็นต่อ website build | ยืนยันผู้สร้างและสิทธิ์ทุกองค์ประกอบ รวมถึงอนุญาตให้เผยแพร่ไฟล์โปสเตอร์ใน public repo หรือไม่ | EXCLUDE จนกว่าจะมีหลักฐานอนุญาต; หากยืนยันครบจึงพิจารณา INCLUDE เป็น project reference |
| `Element/Project_CI.png` | CI reference (PNG) | แสดง color palette และ graphic identity | ไม่พบเอกสาร license/provenance ของภาพและองค์ประกอบที่นำมาประกอบ | อาจมีภาพหรือวัสดุอ้างอิง third-party; ไม่จำเป็นต่อการ build | ยืนยันสิทธิ์ของภาพ/องค์ประกอบและขอบเขตการเผยแพร่ | EXCLUDE จนกว่าจะยืนยันสิทธิ์; ถ้าอนุญาตอาจเก็บใน private/design archive หรือ public docs ตามเจตนาเจ้าของ |
| `Element/Project_Moodboard.png` | Moodboard (PNG) | รวบรวมภาพ mood/visual reference สำหรับ art direction | ไม่มีเครดิตหรือ license ของภาพถ่าย/พื้นผิว/ภาพอ้างอิงทั้งหมดในไฟล์ | เสี่ยงเผยแพร่ภาพ reference ที่ไม่ใช่ของโครงการหรือไม่มีสิทธิ์ redistribute; ไม่จำเป็นต่อ build | ยืนยันสิทธิ์เผยแพร่ภาพแต่ละชิ้นหรืออนุญาตเผยแพร่ moodboard ทั้งไฟล์ | EXCLUDE จนกว่าจะยืนยันสิทธิ์; คงต้นฉบับใน `Element/` |
| `AGENTS.md` | Project instruction/document (Markdown) | แนวทางการทำงาน อัตลักษณ์และหลักการ curator | เป็นคำสั่งสำหรับ agent/development ภายใน ไม่ใช่ site content; มี framing ส่วนตัวและ project perspective | เปิดเผยข้อความ/แนวคิดภายในโดยไม่จำเป็นต่อเว็บไซต์ | ยืนยันว่าเนื้อหาในไฟล์นี้ตั้งใจเผยแพร่ต่อสาธารณะหรือไม่ | EXCLUDE จาก public repo โดยปริยาย; INCLUDE เฉพาะเมื่อเจ้าของเลือกเผยแพร่ |
| `docs/checkpoints/C1-astro-stage-1.md` | Technical checkpoint (Markdown) | ประวัติ migration และผลตรวจสอบภายใน | ไม่ใช่ build input และบันทึกสถานะ/ข้อจำกัดในช่วงพัฒนา | เปิดเผย project workflow และ technical history โดยไม่ช่วยผู้เข้าชมเว็บไซต์ | ยืนยันว่าต้องการเปิดเผย history นี้หรือไม่ | EXCLUDE จาก public repo เว้นแต่ต้องการเผยแพร่ technical history |
| `docs/stage-3.4-source-inventory.md` | Artwork source inventory (Markdown) | บันทึกแหล่งข้อมูลและการจับคู่ Artwork | มีชื่อและ path ของ source materials ที่อยู่ภายนอก repository รวมถึงข้อมูลการตัดสินใจคัดเลือกสื่อ | เปิดเผยโครงสร้างไฟล์/source context ที่ไม่จำเป็นต่อ site; อาจเปิดเผยงานที่ยังไม่อนุมัติให้เผยแพร่ | ยืนยันว่ารายละเอียด source inventory และชื่อไฟล์ภายนอกเผยแพร่ได้หรือไม่ | EXCLUDE จาก public repo จนกว่าจะตัดสินใจเผยแพร่เอกสารนี้โดยเจตนา |
| `docs/stage-3.7-art-direction.md` | Art direction/history (Markdown) | บันทึกระบบภาพและการตัดสินใจจาก Stage 3.7 | เป็นบันทึกภายในและมีข้อความประวัติเดิมเกี่ยวกับ Sukhumvit ที่ไม่แทนสถานะปัจจุบัน | อาจทำให้ผู้อ่านเข้าใจผิดว่ามี TTC ที่ใช้ในเว็บไซต์; ไม่มีความจำเป็นต่อ build | ยืนยันว่าต้องการเผยแพร่ design history หรือไม่; หากใช่ควรให้บริบทว่าเป็น historical note | EXCLUDE จาก public repo เว้นแต่เตรียมเผยแพร่/อธิบายประวัติให้ชัด |
| `docs/stage-3.13-final-review.md` | Pre-deployment audit (Markdown) | รายงานสถานะและความเสี่ยงก่อน deploy | เป็นรายงานตรวจภายใน ไม่ใช่ public project documentation | เปิดเผย audit findings และรายละเอียด repository/build โดยไม่จำเป็น | ยืนยันว่ารายงานตรวจภายในควรเปิดเผยหรือไม่ | EXCLUDE จาก public repo |
| `docs/stage-3.14-publication-audit.md` | Publication file audit (Markdown) | บันทึก inventory และ file clearance | มีข้อมูลจำนวน/สถานะไฟล์และแผน staging ภายใน | เปิดเผยสถานะ repository และไฟล์ที่ไม่ได้ตั้งใจเผยแพร่ | ยืนยันว่ารายงาน audit ควรอยู่ใน public repo หรือไม่ | EXCLUDE จาก public repo |
| `docs/stage-3.15-publication-readiness.md` | Owner-readiness audit (Markdown) | บันทึก license, homepage approval และ staging recommendation | เป็นเอกสารภายในที่ยังรอคำตอบจากเจ้าของ | อาจทำให้คำแนะนำหรือความเสี่ยงภายในถูกเข้าใจว่าเป็นข้อสรุปสาธารณะ | ยืนยันว่าต้องการเผยแพร่รายงานอนุมัติภายในหรือไม่ | EXCLUDE จาก public repo |
| `src/pages/index.astro` | Modified Astro page | Home/Entrance route และรายการ Artwork | project identity กับ layout ใช้ constants ที่สอดคล้องกัน แต่ข้อความ editorial 2 จุดยังไม่มีหลักฐานอนุมัติที่ชัดเจน | ข้อความอาจสื่อสารเสียง/มุมมอง curator แทนศิลปินโดยไม่ได้ตั้งใจ | อนุมัติข้อความที่ระบุในหัวข้อ 2 หรือเลือกทางเลือกก่อน stage | REVIEW; INCLUDE หลังยืนยันข้อความ หรือแก้ไขโดยได้รับอนุมัติ |

## 2. Homepage Editorial Review

### ข้อความปัจจุบัน

เนื้อหาที่เปลี่ยนใน `src/pages/index.astro` ประกอบด้วย:

- `Online personal exhibition / 2026 / On Becoming (20s)`
- `ความเป็นจริง` / `On Becoming Jing`
- `An Archive of Becoming.`
- `JING 20—29`
- `A personal archive`
- `Works, experiences, experiments and reflections gathered across a decade of becoming.`
- Section label `A note to begin`
- `Every piece tells a story. Every story becomes a part of me.`
- `An open archive · 5 records` และ `Works entering the archive`
- `Time, memory, return` / `A life, held in moments.`
- `Move through the archive by the years that are known. Where a date has not been recorded, the work remains open rather than placed in time.`

### มีหลักฐานยืนยันแล้ว

| Copy | หลักฐาน |
| --- | --- |
| `ความเป็นจริง` / `On Becoming Jing` | ตรงกับ identity constants ใน `src/consts.ts` และชื่อโครงการที่ผู้ใช้กำหนดใน Stage 3.9 |
| `2026` และ `On Becoming (20s)` | อยู่ใน project constants/AGENTS; Stage 3.9 อนุญาตให้คง `(20s)` ไว้เป็นบริบท ไม่ใช่ชื่อหลัก |
| `An Archive of Becoming.` | ตรงกับ Signature ใน `AGENTS.md` |
| `A personal archive`; works/experiences/experiments/reflections across the twenties | สอดคล้องกับ Project Overview ใน `AGENTS.md` ซึ่งระบุโครงการเป็น personal archive ของผลงาน ประสบการณ์ ความสนใจ การทดลอง และการสะท้อนตลอดวัยยี่สิบ |
| `JING 20—29` | สื่อช่วง twenties ที่ระบุใน project overview; ไม่ได้เพิ่มวันที่ของ Artwork |
| `An open archive · 5 records` | จำนวน records คำนวณจาก Content Collection และตรงกับ 5 ระเบียนปัจจุบัน |
| ข้อความ Archive เกี่ยวกับปีที่บันทึก/ไม่ได้บันทึก | อธิบายการจัดกลุ่มใน Archive route และไม่เพิ่มปีหรือข้อมูล Artwork ใหม่ |
| `Time, memory` | สอดคล้องกับมิติ “Archive of Moments — Time & Memory” ใน AGENTS.md |

### ต้องการ Owner Approval

- **`Every piece tells a story. Every story becomes a part of me.`** ไม่พบประโยคนี้ใน source inventory หรือ AGENTS.md โดยตรง เป็นข้อความบุรุษที่หนึ่งที่อาจถูกอ่านว่าเป็นคำพูดของศิลปิน และเชื่อมผลงานทั้งหมดด้วยแนวคิดเดียว จึงต้องยืนยันถ้อยคำ/ความหมายก่อนเผยแพร่
- **`A life, held in moments.`** เป็น editorial heading ที่ไม่พบในเอกสารอ้างอิงโดยตรง และอาจตีความประสบการณ์ของศิลปิน จึงต้องยืนยัน
- **`return`** ใน label `Time, memory, return` ไม่ปรากฏในรายการสี่มิติที่ตรวจพบ; ยืนยันว่าต้องการใช้เป็นคำ curator หรือไม่
- `A note to begin` เป็น UI/editorial label ความเสี่ยงต่ำ แต่ถ้าต้องการให้ทุกข้อความหน้าแรกเป็น copy ที่ศิลปินอนุมัติ ให้ยืนยันพร้อมชุดข้อความข้างต้น

### ทางเลือกข้อความ (ข้อเสนอเท่านั้น; ไม่ได้แก้ไฟล์)

1. **คงข้อความปัจจุบัน** — เมื่อเจ้าของยืนยันว่าเป็นถ้อยคำที่ตั้งใจใช้ในฐานะ statement/curatorial copy
2. **พักข้อความที่ต้องยืนยัน** — เอา statement/heading ที่ไม่ได้รับอนุมัติออกจากรายการเผยแพร่ในภายหลัง โดยคง project identity, signature และรายการ Artwork ที่ตรวจสอบได้
3. **ใช้ถ้อยคำจากเอกสารโครงการตามต้นฉบับ** — พิจารณาประโยคใน AGENTS.md: “I am not a finished work. I am a collection of everything I've made, experienced, and become.” ต้องขออนุมัติเช่นกันก่อนนำข้อความจากเอกสารภายในไปใช้บนหน้าเว็บ
4. สำหรับ teaser ที่ Archive ใช้ข้อความเชิงหน้าที่ เช่น “Browse works by the years recorded in the archive.” เป็นตัวเลือกที่ไม่เพิ่มข้อมูล Artwork; ต้องได้รับอนุมัติก่อนแทนข้อความปัจจุบัน

ไม่มีการแก้ไขหรือย้อนคืน `src/pages/index.astro` ใน Stage 3.16

## 3. Design Asset Clearance

| กลุ่ม | จำเป็นต่อ website build? | สถานะการเผยแพร่ |
| --- | --- | --- |
| `public/` fonts และ Kanit license notice | จำเป็นต่อ typography ของเว็บไซต์; LINE Seed มีหลักฐาน OFL 1.1 ทางการ และ Kanit มี `OFL.txt`/สำเนา license ใน public | INCLUDE ตามรายการ Stage 3.15; LINE แนะนำ attribution เมื่อใช้เชิงพาณิชย์: [LINE Seed Licensing](https://seed.line.me/index_th.html) |
| `public/media/artworks/Homo song.png` | เป็น Artwork display image ที่หน้าเว็บไซต์ใช้อยู่ | INCLUDE ตามการอนุมัติ integrate สำหรับนิทรรศการก่อนหน้า; ก่อน public GitHub ให้ยืนยันอีกครั้งว่าต้องการให้ Artwork file เผยแพร่ผ่าน source repository ด้วยหรือไม่ |
| `Element/Exhibition coming soon.png` | ไม่จำเป็นต่อ build; ใช้เป็น typography/design reference | REVIEW/แนะนำ EXCLUDE จนกว่าจะยืนยัน provenance และสิทธิ์ของภาพ/องค์ประกอบ |
| `Element/Project_CI.png` | ไม่จำเป็นต่อ build; ใช้เป็น CI reference | REVIEW/แนะนำ EXCLUDE จนกว่าจะยืนยันสิทธิ์ของภาพประกอบทั้งหมด |
| `Element/Project_Moodboard.png` | ไม่จำเป็นต่อ build; รวมภาพ mood/reference หลายแหล่ง | REVIEW/แนะนำ EXCLUDE จนกว่าจะยืนยันสิทธิ์รายองค์ประกอบหรือสิทธิ์เผยแพร่ทั้งภาพ |
| `Element/SukhumvitSet.ttc` | ไม่จำเป็นและไม่ถูกอ้างใน site/build | EXCLUDE จาก public repository ตามข้อกำหนดเดิม; เก็บไฟล์ต้นฉบับไว้ |
| Font source copies ใน `Element/Kanit/` และ `Element/LINE_Seed_Sans_TH_V1.003/` | ไม่จำเป็น; มีสำเนา web assets ที่ใช้จริงใน `public/fonts/` | EXCLUDE จาก site repository ตามแผน Stage 3.15; เก็บใน `Element/` โดยไม่ลบหรือย้าย |

## 4. Owner Decisions Required

1. อนุมัติหรือปฏิเสธ statement `Every piece tells a story...` และ heading `A life, held in moments.` รวมถึงคำ `return` ใน teaser
2. ยืนยันสิทธิ์เผยแพร่ Poster, CI และ Moodboard พร้อมองค์ประกอบภาพภายในไฟล์; หากยังไม่มีหลักฐาน ให้ไม่เผยแพร่
3. ยืนยันว่าจะเปิด public repository พร้อม `AGENTS.md`, C1 checkpoint, source inventory, art-direction history และ audit reports หรือไม่ (ข้อเสนอคือไม่ใส่เอกสารภายในเหล่านี้)
4. ยืนยันว่า Artwork display image `Homo song.png` สามารถเปิดให้ดาวน์โหลดจาก public source repository ได้ นอกเหนือจากการแสดงใน exhibition website
5. ยืนยันว่าเว็บไซต์มีการใช้เชิงพาณิชย์หรือไม่ และต้องการแสดง LINE Seed attribution ที่ผู้เข้าชมมองเห็นหรือไม่; license ทางการแนะนำ attribution เมื่อเป็น commercial use
6. อนุมัติ scope ของ GitHub release: เว็บไซต์ source + build assets เท่านั้น หรือรวม design/history archive ด้วย

## 5. Proposed Final Publication List

### INCLUDE — website source and assets (40 files currently cleared)

ใช้รายการ 40 paths จาก Stage 3.15: root build/config files 6 รายการ, `src/` implementation/content 18 รายการ และ `public/` web assets 16 รายการ จุดนี้ **ไม่รวม `src/pages/index.astro`** จนกว่า owner จะตัดสินข้อความ editorial

`public/media/artworks/Homo song.png` ถูกอนุมัติให้ใช้เป็น exhibition display asset จาก Stage ก่อนหน้า แต่ขอให้ยืนยันแยกอีกครั้งสำหรับการแจกจ่ายใน public source repository ตามหัวข้อ 4

### EXCLUDE — 57 files

- `Element/SukhumvitSet.ttc` (1)
- Kanit source copies 19 และ LINE Seed source copies 37 ใน `Element/` ที่ไม่จำเป็นต่อ build และซ้ำกับ/เป็นรูปแบบที่ไม่ใช้ใน `public/fonts/` (รวม 56)

EXCLUDE หมายถึงไม่นำเข้า public repository ของ website; ห้ามลบหรือย้ายต้นฉบับจาก `Element/`

### REVIEW — 12 files หลังสร้างรายงานนี้

- 3 reference files: `Element/Exhibition coming soon.png`, `Element/Project_CI.png`, `Element/Project_Moodboard.png`
- 6 เอกสารภายใน: `AGENTS.md`, `docs/checkpoints/C1-astro-stage-1.md`, `docs/stage-3.4-source-inventory.md`, `docs/stage-3.7-art-direction.md`, `docs/stage-3.13-final-review.md`, `docs/stage-3.14-publication-audit.md`
- `src/pages/index.astro` (modified): รออนุมัติ copy
- `docs/stage-3.15-publication-readiness.md`: เอกสารตรวจภายใน
- `docs/stage-3.16-owner-approval.md` (รายงานนี้): เอกสารอนุมัติภายใน ยังไม่ถือว่าอนุมัติเผยแพร่ตัวเอง

## 6. GitHub Readiness Assessment

**ยังไม่พร้อมสร้าง/เปิด Public GitHub Repository** จนกว่าจะยืนยัน homepage copy, สิทธิ์ของ design references, ขอบเขตเอกสารภายใน และการเผยแพร่ Artwork image ใน source repository

สถานะเริ่มต้นของ Stage 3.16: branch `feat/exhibition-foundation`, HEAD `ab9bbfd`; มี `src/pages/index.astro` modified และ untracked files 99 รายการก่อนสร้างรายงานนี้ (รวม 108 Git-visible files) หลังสร้างรายงานนี้มี untracked file เพิ่ม 1 รายการ รวม 109 Git-visible files; ไม่มีการ stage/commit/push/merge/deploy หรือเปลี่ยน branch

Checklist ก่อนสร้าง Public GitHub Repository:

- [ ] Owner อนุมัติข้อความ Homepage หรือเลือกข้อความทางเลือก
- [ ] ยืนยันสิทธิ์ Poster, CI และ Moodboard; หากยังไม่ยืนยัน ให้คงไว้นอก public repository
- [ ] ยืนยันชุดเอกสารที่จะแสดง public; ข้อเสนอคือไม่รวม internal instructions, source inventory และ audit reports
- [ ] ยืนยันสิทธิ์แจกจ่าย Artwork display file ผ่าน GitHub source repository
- [ ] ยืนยัน LINE Seed attribution หากเว็บไซต์ใช้ในเชิงพาณิชย์
- [ ] คง `Element/SukhumvitSet.ttc` และ source/reference files ที่ไม่ได้อนุมัติไว้นอก public staging โดยไม่ลบต้นฉบับ
- [ ] Stage เฉพาะ explicit INCLUDE file paths; ตรวจ `git diff --cached --name-status` ก่อน commit
- [ ] ตรวจ `git status` และ `git diff --check` อีกครั้ง

**Recommendation:** ขอคำตอบจากเจ้าของในหัวข้อ 4 ก่อน แล้วค่อยจัด final INCLUDE/EXCLUDE/REVIEW และสร้าง staging list ที่อนุมัติแล้ว รายงานนี้ไม่ได้อนุมัติสิทธิ์แทนเจ้าของและไม่ได้เปลี่ยน source files
