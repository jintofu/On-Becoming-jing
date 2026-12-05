# Stage 3.13 — Final Exhibition Review & Pre-deployment Audit

วันที่ตรวจ: 2026-12-05<br>
Branch: `feat/exhibition-foundation`<br>
HEAD: `ab9bbfd` (`chore: upgrade Astro to v7.4.14`)

## สรุปความพร้อม

**ยังไม่พร้อมเผยแพร่จริง** แม้ production build และการตรวจหน้าเว็บผ่าน: working tree มีไฟล์ที่ยังไม่ tracked จำนวนมาก, มี `Element/SukhumvitSet.ttc` อยู่ใน source tree ซึ่งไม่ควรเผยแพร่, และยังไม่ได้ทดสอบ `prefers-reduced-motion` ใน browser ที่จำลอง preference ได้ การตรวจครั้งนี้ไม่แก้ไข Artwork ต้นฉบับ ไม่ stage/commit/push และไม่ deploy

## ผลตรวจสอบ

| หมวด | ผล | หลักฐาน / หมายเหตุ |
| --- | --- | --- |
| Art Direction / CI | PASS | `src/styles/global.css` ใช้ Chromatic Archive tokens: coral `#EF4355`, yellow `#F9D83F`, blue `#568CC9`, cyan `#7DD0DB`, paper `#F9F9F9`, ink `#202020`; layout และ color fragments ยังเป็นระบบเดิม |
| Typography | PASS | Browser ตรวจ font family ของหน้าและตัวอย่างข้อความได้; LINE Seed ภาษา Latin และ Kanit ภาษาไทยผ่านการโหลดที่ 400/700; ภาพหน้าจอหน้า Home และ LadyBird แสดงผลปกติ |
| Responsive / Overflow | PASS | CSS viewport จริง 375, 390, 768, 1280px; ตรวจ 9 routes ทุกขนาด ไม่มี horizontal overflow และมี `main`/document title ครบ |
| Image scaling / Alt | PASS | LadyBird image โหลดสำเร็จ: 2552×4252; rendered 647×1079 มีอัตราส่วน 0.6002 ตรงกับต้นฉบับ; alt text อธิบายหัวข้อและแถบสี |
| Artwork content | PASS* | รายการทั้ง 5 ตรงกับ `docs/stage-3.4-source-inventory.md`; LadyBird มี Concept/Caption ภาษาไทยและ translation แยกชัดเจน; อีก 4 รายการไม่มีการเติม narrative หรือ media ที่ไม่มีหลักฐาน |
| Incomplete status | PASS | records ทั้งห้าระบุ `incomplete` และหน้าเว็บแสดง “In progress”; field ที่ไม่มีข้อมูลยังระบุว่าไม่บันทึก/ไม่พร้อม |
| Keyboard / Focus | PASS | Tab ไปยัง Skip to content ได้; computed focus outline เป็น `solid 3px` |
| Color contrast | PASS* | คำนวณจาก token บนพื้น paper: ink 15.48:1, ink-soft 9.70:1, muted 5.45:1, accent-strong 5.97:1, blue 3.33:1; blue ใช้กับข้อความขนาดใหญ่ ซึ่งเกินเกณฑ์ 3:1 สำหรับ large text |
| Reduced motion | NOT TESTED | CSS มี `@media (prefers-reduced-motion: reduce)` แต่ browser capability ที่มีให้ไม่มี media emulation; ค่า browser ปัจจุบันเป็น `reduce=false` จึงยืนยันการทำงานขณะเปิด preference ไม่ได้ |
| Browser console | PASS | ไม่พบ error หรือ warning ใน routes ที่ตรวจ |
| Production build | PASS | `npm run build` สำเร็จ สร้าง static output 9 หน้า: Home, Explore, Archive, About และ Artwork Detail 5 หน้า |
| `git diff --check` | PASS | ไม่พบ whitespace error |
| Secret scan | PASS* | ไม่พบ `.env`, private-key/credential ชื่อไฟล์ หรือรูปแบบ secret ตาม pattern ที่ค้นหา; เป็น targeted scan ไม่ใช่ full secret-scanning product |
| Git readiness | FAIL | Branch ไม่เปลี่ยน แต่มี tracked file modified 1 รายการและ untracked entries 14 รายการ รวมไฟล์ untracked 96 ไฟล์; ยังไม่มีการ stage |
| Build asset scope | PASS | `dist/` มีหน้าเว็บ, fonts และ artwork display image; ไม่พบไฟล์จาก `Element/` ใน build output และไม่มี Sukhumvit TTC ใน `dist/` |

\* มีข้อจำกัด/รายการยืนยันจากเจ้าของตามหัวข้อด้านล่าง

## Content QA และ Source Inventory

| Artwork | หลักฐานและเนื้อหาที่มีในเว็บไซต์ | สถานะ / รายการยืนยัน |
| --- | --- | --- |
| LadyBird (LBX1) | ปี 2020, original concept และ caption ภาษาไทย, English translation แยกส่วน, ภาพ `Homo song.png`; hash `b27c629212ad83320a37a64f4ec9eceaac22be059e380cd120eff97f14ca85b6` ตรงกับที่บันทึกใน source inventory | In progress; medium และ dimensions ไม่ได้บันทึก |
| Short Story and Long Behind | ชื่อและปี 2023 ตาม source inventory; ไม่มี concept, caption หรือ media ที่ผูกกับผลงานได้ชัดเจน | In progress; ควรยืนยันว่า 2023 หมายถึงปีสร้าง ปีจัดแสดง หรือปีใน planning record ก่อนใช้เป็น creation year |
| I've Nothing to Say in Your Dialogue | ชื่อ; source inventory ระบุว่าอยู่ใน planning list แต่ไม่มีเอกสาร artwork หรือ media ที่ตรงกัน | In progress; ปีไม่แสดงเป็นปีที่ยืนยันแล้ว |
| In My Solitude | ชื่อ; พบเพียงข้อความคล้ายกันในรายการ status ที่ไม่ยืนยันว่าเป็นผลงานเดียวกัน | In progress; ไม่มีวันที่, description หรือ media ที่ยืนยันได้ |
| Walking Image | ชื่อ; source inventory ระบุ planning status “Idea” และไม่พบ source document/media ที่ตรงกัน | In progress; ไม่มีวันที่, description หรือ media ที่ยืนยันได้ |

Source inventory ระบุว่ารายการ 2020/2023 มาจาก project planning list; ควรยืนยันความหมายของ field `year` สำหรับการเผยแพร่ ส่วนข้อความไทยและ translation ของ LadyBird แยก language/role และคงที่มาตามการตรวจใน inventory ไม่มีการแก้ไขเนื้อหาในรอบนี้

## Accessibility, Visual และ Media

- Focus indicator มองเห็นได้บน keyboard focus
- Alt text ของภาพ LadyBird มีอยู่และสอดคล้องกับภาพจริง
- ขนาดภาพที่ render ยังคง original aspect ratio; ไม่มีการ crop/stretch
- สีข้อความหลักผ่าน contrast ที่คำนวณ; สีน้ำเงินที่อัตรา 3.33:1 ใช้กับตัวอักษรขนาดใหญ่เท่านั้น
- Reduced-motion CSS มีอยู่ แต่ต้องตรวจซ้ำใน browser ที่จำลอง `prefers-reduced-motion: reduce` ได้ก่อนสรุป PASS
- ตรวจ responsive และหน้าเว็บผ่าน browser; ไม่ได้ทดสอบกับ screen reader จริง

## Repository, Security และ Deployment

### Git

- Branch: `feat/exhibition-foundation`
- HEAD: `ab9bbfd`
- Tracked files: 9; tracked modified: `src/pages/index.astro` (มีการเปลี่ยนแปลงอยู่ก่อน audit นี้ และเก็บไว้โดยไม่เขียนทับ)
- Untracked: 96 files ใน 14 entries: `Element/` 60, `docs/` 2, `public/` 16 และ `src/` 18
- ไฟล์ untracked ใน `public/` และ `src/` เป็นส่วนประกอบที่ build ใช้; ยังไม่ถูก stage
- ไม่มีการเปลี่ยน branch หรือ Git history

### `.gitignore` และ Secrets

`.gitignore` ครอบคลุม `node_modules/`, `dist/`, `.astro/`, `.env`, `.env.*` และยกเว้น `.env.example` อย่างชัดเจน ไม่พบไฟล์ env/credential/private key ที่ค้นหาด้วยชื่อหรือ secret patterns ที่กำหนด และไม่พบไฟล์สำคัญที่ถูก ignore โดยไม่ตั้งใจจากการตรวจครั้งนี้ ทั้งนี้ `.gitignore` ไม่ได้กำหนด pattern ทั่วไปสำหรับ `*.pem` หรือ `*.key`; ควรทบทวนตามนโยบาย repository ก่อนเปิด source repository สู่สาธารณะ

### Fonts และ Original / Reference Files

- LINE Seed: หน้า licensing ทางการระบุ SIL Open Font License 1.1, ใช้ส่วนตัว/เชิงพาณิชย์ได้, ห้ามขายไฟล์ฟอนต์แยกเดี่ยว และแนะนำการระบุ attribution สำหรับ commercial use: [LINE Seed Licensing](https://seed.line.me/index_th.html)
- Kanit: `public/fonts/OFL-Kanit.txt` ถูกคัดลอกมาพร้อม font assets
- ไม่พบ LINE license text แยกในโฟลเดอร์ local; การยืนยันสิทธิ์ใช้ LINE Seed อ้างอิงหน้า licensing ทางการ
- `Element/` ไม่ถูกรวมใน `dist/` แต่ยังมีไฟล์อ้างอิง/ฟอนต์ต้นฉบับ รวมถึง `Element/SukhumvitSet.ttc` ซึ่งไม่ควรถูกเผยแพร่ และทั้งโฟลเดอร์เป็น untracked หากนำ source repository ขึ้น public remote ต้องตัดสินใจเรื่องการ exclude/เก็บ private ก่อน
- `dist/` มีเพียง display copy `public/media/artworks/Homo song.png`; source inventory ยืนยัน hash เดียวกันกับต้นฉบับ web-display export และไม่พบ source artwork master เพิ่มใน build output
- CSS มีการอ้างอิงเครดิต/License ของ LINE ใน comment แต่ไม่มี attribution ที่ผู้เข้าชมเว็บไซต์เห็น; หากใช้เชิงพาณิชย์ ให้เจ้าของยืนยันว่าต้องการเพิ่ม visible credit ตามคำแนะนำของ LINE หรือไม่

## รายการที่ต้องแก้ไขหรือยืนยันก่อนเผยแพร่

ไม่มีเหตุให้แก้ Artwork, source text หรือ original media จากการตรวจครั้งนี้ รายการต่อไปนี้ต้องจัดการก่อน release โดยยังไม่ได้แก้ไข:

1. เจ้าของยืนยันนโยบายการเผยแพร่ repository และจัดการ `Element/SukhumvitSet.ttc`/reference bundle ไม่ให้ติดไปกับ public repository โดยไม่ตั้งใจ
2. ยืนยันความหมายของปี 2020 และ 2023 ที่ได้จาก planning records ก่อนแสดงว่าเป็น creation year
3. ทำ reduced-motion verification ใน browser ที่ emulate preference ได้
4. ยืนยันว่าจะเผยแพร่เชิงพาณิชย์หรือไม่ และต้องการแสดง LINE Seed attribution บนหน้าเว็บไซต์หรือไม่
5. ตรวจและ stage เฉพาะไฟล์ที่ตั้งใจเผยแพร่จาก 96 untracked files และ tracked modification ที่มีอยู่; อย่า stage ทั้งหมดโดยไม่ review รายไฟล์

## รายการพร้อมเผยแพร่ทางเทคนิค

- Astro static build ผ่านและสร้าง routes ครบ 9 หน้า
- Public web assets ที่ build ใช้ ได้แก่ LINE Seed WOFF2 5 น้ำหนัก, Kanit upright TTF 9 น้ำหนัก, Kanit OFL notice และ artwork display image
- ไม่มี Artwork detail/media ที่ไม่ยืนยันเพิ่มเข้ามา
- `Element/` ไม่อยู่ใน output ของเว็บไซต์

**ข้อสรุป:** ผ่านด้าน build และ browser responsive review แต่ยังไม่ควรปล่อย production จนกว่าจะเคลียร์ Git/untracked source exposure, ยืนยันความหมายปีในรายการ, และทดสอบ reduced motion จริง รายงานนี้ไม่ได้เผยแพร่เว็บไซต์หรือเปลี่ยน Git state
