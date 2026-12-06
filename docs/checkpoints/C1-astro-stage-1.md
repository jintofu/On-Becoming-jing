# Checkpoint C1 — Astro Migration Stage 1

วันที่บันทึก: 2026-12-01<br>
สถานะ: รออนุมัติก่อนสร้าง commit<br>
Branch: `chore/astro-7-migration`<br>
Baseline: `a55fe1730e92e3a7cfdeb72533ac098e96b103fb` บน `master`

## ขอบเขต

เอกสารนี้บันทึกผลการทดสอบชั่วคราวของการย้าย Astro 5.18.2 ไป Astro 6.4.8 (Stage 1) เท่านั้น ไม่ใช่การรับรอง Production และไม่อนุมัติ Stage 2, การ Merge หรือการ Deploy

## Git และไฟล์

- `master` และ HEAD ยังคงอ้างอิง baseline commit เดิม
- Stage 1 เปลี่ยน `package.json` โดยกำหนด Astro เป็นเวอร์ชัน exact `6.4.8` และปรับ `package-lock.json` ให้ตรงกับ dependency tree
- ไม่มีการเปลี่ยน source code หรือ TypeScript strict configuration
- เอกสาร C1 นี้เป็นไฟล์ใหม่ที่บันทึกผลทดสอบ
- ก่อนสร้างเอกสาร working tree มีเฉพาะการเปลี่ยน `package.json` และ `package-lock.json` จาก Stage 1

## Build และ Regression

- **Build: PASS** — `npm run build` สำเร็จ สร้าง static output `dist/index.html` ซึ่งมี `lang="th"`, viewport meta, title `JING Interactive Exhibition` และ H1 เดิม
- **Development Server: PASS** — เริ่มด้วย `npm run dev -- --host 127.0.0.1 --port 4321`; listener ผูกอยู่กับ loopback และ HTTP GET ตอบ `200 text/html` เซิร์ฟเวอร์ไม่ได้เปิดรับเครือข่ายภายนอก
- **Network เบื้องต้น: PASS ตามหลักฐานที่ตรวจ** — หน้า HTML ตอบ HTTP 200; output ไม่มี image, script, stylesheet, navigation หรือ link resource ที่อ้างอิงภายนอก
- **Desktop Regression: PASS ตามขอบเขตที่ตรวจ** — Browser แสดงชื่อหน้าและ H1 ที่ viewport 1280×720; document กว้างเท่ากับ viewport ไม่มี horizontal overflow
- **Tablet และ Mobile: NOT TESTED** — ยังไม่ได้ทดสอบ เพราะ Browser ที่เชื่อมต่อไม่มี viewport override
- **Browser Console: PASS** — ไม่พบ error หรือ warning ใน Console logs ที่อ่านได้จาก Browser API
- **Network DevTools: NOT VERIFIED** — Web Preview API ที่ใช้ไม่มี Network panel จึงตรวจรายการ requests และ failed requests ใน DevTools โดยตรงไม่ได้
- หน้า Stage 1 เป็น starter ขั้นต่ำ ไม่มีภาพหรือนำทาง จึงไม่มีองค์ประกอบดังกล่าวให้ทำ regression test

## Security Audit — Astro 6.4.8

รายงาน `npm audit --json` ล่าสุดหลัง Stage 1 พบรวม **3 vulnerabilities: 1 Critical, 1 High และ 1 Low**:

| Package | เวอร์ชันติดตั้ง | ประเภท dependency | ผลที่พบ |
|---|---:|---|---|
| Astro | 6.4.8 | Direct | Critical — AVIF Remote Code Execution, `GHSA-26w7-cxv4-gfx2`; เวอร์ชันที่ได้รับผลกระทบคือ Astro ต่ำกว่า 7.2.8 |
| Sharp | 0.34.5 | Transitive | High — Sharp advisory ที่รวมปัญหาใน dependency; รายงานระบุว่าต้องใช้ Sharp อย่างน้อย 0.35.5 เพื่อแก้รายการที่เกี่ยวข้อง |
| Esbuild | 0.27.7 | Transitive | Low — advisory สำหรับ dev server บน Windows; รายงานระบุรุ่นแก้ไขตั้งแต่ 0.28.1 |

ไม่มีการอัปเดต dependency เพื่อแก้ advisory ใน Stage 1 การผ่าน Build และ Regression ไม่ได้หมายความว่า dependency ปลอดภัย

## ข้อสรุปและข้อจำกัด

Astro 6.4.8 ใช้สำหรับทดสอบ Migration ภายในเท่านั้นและ **ห้าม Deploy** เนื่องจากยังมี Critical AVIF RCE และ advisory ระดับ High/Low ตาม audit นี้ การทดสอบ Browser ยังไม่ครอบคลุม Network DevTools, Tablet และ Mobile จึงควรตีความผล regression ตามขอบเขตที่ระบุข้างต้น

เอกสารนี้จัดทำเพื่อเสนอ Checkpoint C1 เท่านั้น ยังไม่มีการสร้าง commit, Merge เข้า `master`, Deploy หรือเริ่ม Stage 2 ต้องรออนุมัติจากผู้ใช้ก่อนสร้าง commit ข้อความ commit ที่เสนอคือ `chore: checkpoint C1 - Astro foundation verified`
