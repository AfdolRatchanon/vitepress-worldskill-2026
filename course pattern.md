# 📘 JavaScript + Node.js: Content Pattern & Standard

คู่มือและมาตรฐานการเขียนเนื้อหาสำหรับเอกสารประกอบการเรียนการสอน JavaScript และ Node.js สำหรับการแข่งขัน WorldSkill 2026 Web Technologies เน้นการสร้าง REST API Backend เป็นหลัก

---

## ⚙️ กฎการสร้างเนื้อหาบทเรียน (Content Generation Rules)

เมื่อต้องสร้างเนื้อหาใหม่ ผู้เขียน/ผู้สร้าง ต้องปฏิบัติตามกฎเหล็กดังนี้:

1. **Naming Convention ตรงตามโครงสร้าง:** ใช้รูปแบบโฟลเดอร์รายหัวข้อ เช่น `backend/` และไฟล์ย่อย `01-topic.md`
2. **เน้นบริบท REST API:** ตัวอย่างโค้ดทุกชิ้นต้องสามารถรันได้ใน Node.js + Express เป็นหลัก ไม่อิงกับ Frontend Framework
3. **JavaScript + Node.js เป็น Tech Stack หลัก:** โฟกัสที่ JavaScript (ES6+) และ Node.js runtime เป็นแกนกลาง ใช้เฉพาะ npm packages ที่กำหนดเท่านั้น (`express`, `mysql2`, `jsonwebtoken`, `bcryptjs`, `dotenv`, `pdfkit`)
4. **Comprehensive Theory & Visuals:** ทฤษฎีต้อง "อัดแน่นและละเอียดที่สุด" และต้องอธิบายโครงสร้างผ่าน **ASCII Art** ให้เห็นภาพชัดเจน โดยเฉพาะ flow ของ Request/Response และ Middleware Chain
5. **Usable Code Examples:** โค้ดตัวอย่างต้องสมบูรณ์ คัดลอกแล้วรันได้ทันทีโดยไม่ต้องแก้ไขเพิ่มเติม (มี `require` ครบ, มี context เพียงพอ)
6. **Creative yet Accessible Exercises:** โจทย์ Mini Exercise ต้องมีความคิดสร้างสรรค์ (แตกต่างจากตัวอย่าง) แต่ **ห้ามยากเกินขอบเขตของทฤษฎีที่เพิ่งเรียน** เพื่อให้ทำหน้าที่เป็น "การทบทวน" อย่างแท้จริง
7. **เนื้อหาต้องครบองค์ประกอบ:** ทุกไฟล์ต้องมี ทฤษฎี + ASCII Art อย่างน้อย 1 ชิ้น + ตัวอย่างโค้ดที่รันได้ + Mini Exercise อย่างน้อย 2 ข้อ
8. **Progressive Difficulty ระหว่างบท:** แต่ละบทต้อง **build on** ความรู้จากบทก่อนหน้า ห้ามใช้ concept ที่ยังไม่ได้สอน และ `index.md` ของทุกบทต้องระบุ prerequisite ไว้ชัดเจน
9. **ความยาวและความลึกซึ้งของเนื้อหา (Depth & Length):** เนื้อหาของแต่ละไฟล์ (รวมถึงไฟล์ทฤษฎี Lab และเฉลย) ต้องมีความยาวและอัดแน่นไปด้วยความรู้ โดยกำหนดให้ **ต้องมีอย่างน้อย 300 บรรทัดขึ้นไปต่อ 1 ไฟล์** เพื่อให้ครอบคลุมทฤษฎีเชิงลึก, โฟลว์ชาร์ต ASCII, Edge Cases, การอธิบายโค้ดที่ละเอียดยิบ และ Best Practices
10. **อ้างอิงแหล่งข้อมูลจาก MDN และ Official Docs:** ทุกไฟล์เนื้อหาต้องมีส่วน `## 📚 แหล่งอ้างอิง` ท้ายไฟล์เสมอ โดยลิงก์ไปยัง MDN Web Docs, Node.js official docs, หรือ npm package docs ที่เกี่ยวข้องกับหัวข้อนั้นโดยตรง เพื่อให้นักเรียนสามารถศึกษาเพิ่มเติมจากแหล่งที่น่าเชื่อถือและเป็นปัจจุบันได้
11. **ไฟล์เฉลยต้องครบทุกหัวข้อ:** ทุกไฟล์เนื้อหา `XX-topic.md` ที่มี Mini Exercise หรือ Challenge ต้องมีไฟล์เฉลยคู่ `answers/XX-topic-answers.md` เสมอ — ไม่ใช่แค่ไฟล์ lab เท่านั้น

---

## 📁 Naming Convention (โครงสร้างโฟลเดอร์และไฟล์)

โครงสร้างหลักจะแบ่งตาม **หมวด (Section)** -> **หัวข้อย่อย (Topic)**

| ประเภท | รูปแบบโฟลเดอร์/ไฟล์ | ตัวอย่าง |
| :--- | :--- | :--- |
| โฟลเดอร์หมวด | `backend/` หรือ `frontend/` | `backend/` |
| ไฟล์ภาพรวมหมวด | `index.md` | `backend/index.md` |
| ไฟล์เนื้อหาทฤษฎี | `XX-topic-name.md` (มีเลขลำดับ) | `backend/01-javascript-basics.md` |
| ไฟล์แล็บปฏิบัติ | `99-lab-topic.md` (ใช้เลข **99 เสมอ** เพื่อให้ไฟล์ Lab ไปอยู่ท้ายสุดของ Sidebar เสมอ ไม่ว่าหมวดนั้นจะมีกี่หัวข้อ) | `backend/99-lab-submission-api.md` |
| ไฟล์เฉลยหัวข้อ | `answers/XX-topic-answers.md` (อยู่ใน subfolder `answers/`) | `backend/01-javascript-basics/answers/01-variables-answers.md` |
| ไฟล์เฉลย lab | `answers/99-lab-answers.md` (อยู่ใน subfolder `answers/`) | `backend/01-javascript-basics/answers/99-lab-answers.md` |

> ⚠️ **หมายเหตุเรื่องไฟล์เฉลย:** โฟลเดอร์ `answers/` จะ **ไม่ถูกเชื่อมต่อกับ Sidebar** โดยตรง การเข้าถึงเฉลยและวิธีเปิดไฟล์เหล่านี้จะระบุไว้ใน `README.md` เท่านั้น ห้ามใส่ลิงก์เฉลยในเนื้อหาบทเรียนโดยเด็ดขาด

**ตัวอย่างโครงสร้างหมวด (01-javascript-basics):**
```
01-javascript-basics/
├── index.md
├── 01-variables.md
├── 02-functions.md
├── 03-string-array-methods.md
├── 04-async-await.md
├── 05-destructuring.md
├── 06-template-literals.md
├── 07-optional-chaining.md
├── 08-try-catch.md
├── 09-async-patterns.md
├── 10-math-number.md
├── 99-lab.md                         ← Lab (เสมออยู่ท้ายสุด)
└── answers/
    ├── 01-variables-answers.md       ← เฉลยทุก topic ที่มี Exercise
    ├── 02-functions-answers.md
    ├── 03-string-array-methods-answers.md
    ├── 04-async-await-answers.md
    ├── 05-destructuring-answers.md
    ├── 06-template-literals-answers.md
    ├── 07-optional-chaining-answers.md
    ├── 08-try-catch-answers.md
    ├── 09-async-patterns-answers.md
    ├── 10-math-number-answers.md
    └── 99-lab-answers.md             ← เฉลย lab แยกต่างหาก
```

---

## 🏅 Content Standard — Layout Blueprint

โครงสร้างหน้าเว็บ (Markdown) ต้องใช้ Layout ด้านล่างนี้เป็นแกนกลางในการสร้างไฟล์เนื้อหาทุกครั้ง เพื่อความสม่ำเสมอ:

````markdown
# ชื่อหัวข้อ

> 💡 **เป้าหมาย:** สรุปสั้นๆ 1-2 บรรทัดว่าหัวข้อนี้สำคัญอย่างไรและนักเรียนจะได้เรียนรู้อะไร

## 📖 ทฤษฎีและแนวคิด (Theory & Concepts)
[อธิบายทฤษฎีพื้นฐานที่นักเรียนต้องรู้ก่อนลงมือเขียนโค้ด โดยต้องลงรายละเอียดจากง่ายไปยาก พร้อมวาดภาพประกอบแบบ ASCII Art]

```text
[ตัวอย่าง ASCII Art อธิบายการทำงาน — เช่น Middleware Chain]

Request POST /api/my-submission
    |
    v
+------------------+
|  autoClose       |  ← เช็ค session หมดเวลา (global middleware)
+------------------+
    |
    v
+------------------+
|  authenticate    |  ← jwt.verify() → req.user = { id, role, ... }
+------------------+
    |
    v
+------------------+
|  authorize       |  ← roles.includes(req.user.role)
+------------------+
    |
    v
+------------------+
|  controller      |  ← business logic + DB query
+------------------+
    |
    v
Response { success: true, data: {...}, meta: {} }
```

## 💻 ตัวอย่างโค้ด (Code Implementation)
[หลังจากอธิบายทฤษฎีแล้ว ให้แสดงตัวอย่างโค้ดที่รันได้จริงใน Node.js + Express]

::: code-group
```js [controller.js]
// [1] คอมเมนต์อธิบายบรรทัดสำคัญ
async function createSubmission(req, res) {
  const { frontend_url, backend_url } = req.body
  // ...
  res.status(201).json({ success: true, data: newRow, meta: {} })
}
```

```js [routes.js]
const router = require('express').Router()
router.post('/my-submission', authenticate, authorize('candidate'), createSubmission)
module.exports = router
```
:::

**Expected Output (HTTP Response):**
```json
{
  "success": true,
  "data": { "id": 1, "frontend_url": "http://...", "status": "pending" },
  "meta": {}
}
```

## 🎯 โจทย์ฝึกปฏิบัติเสริมความเข้าใจ (Mini Exercise)
[โจทย์ที่สั่ง **ต้องแตกต่าง** จากตัวอย่างโค้ดด้านบนอย่างสิ้นเชิง เพื่อบังคับให้นักเรียนประยุกต์ใช้ความรู้ (Apply) ไม่ใช่แค่ทำซ้ำ (Duplicate)]
- **โจทย์ที่ 1:** ให้นักเรียนเขียน controller function ที่...
- **โจทย์ที่ 2:** ให้นักเรียนแก้ไขโค้ดให้รองรับ...

::: details 💡 คำใบ้ (Hint)
[ใส่คำใบ้เล็กน้อยเพื่อช่วยนักเรียนทบทวน โดยให้ซ่อนเอาไว้ในกล่อง details]
:::

## 🔥 Challenge (โจทย์ท้าทาย!)
[เพิ่มความท้าทายให้นักเรียนคิดด้วยตัวเอง]
- **โจทย์:** ให้นักเรียนลองสร้าง... โดย **ห้าม** เลื่อนกลับไปดูโค้ดตัวอย่างด้านบน ให้ใช้ความจำและความเข้าใจเขียนขึ้นมาใหม่ทั้งหมด

## 🗣️ ทบทวน (Review)
::: details ❓ คำถามทบทวนความเข้าใจ
**คำถาม:** ทำไมเราถึงต้องใช้... ?
**แนวคำตอบ:** เพราะ...
:::

## 📚 แหล่งอ้างอิง (References)
- [MDN Web Docs — ชื่อหัวข้อ](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/...)
- [Node.js Docs — ชื่อ module](https://nodejs.org/api/...)
- [npm — ชื่อ package](https://www.npmjs.com/package/...)
````

---

## 📝 Lab Pattern (โครงสร้างแล็บปฏิบัติประจำหมวด)

สำหรับไฟล์ `99-lab-topic.md` ซึ่งจะเป็นการนำเนื้อหาย่อยทั้งหมดในหมวดนั้นๆ มารวมกันเพื่อสร้าง API Endpoint จริงๆ โครงสร้างจะเน้นไปที่เป้าหมายและขั้นตอนการทำ:

````markdown
# 💻 Lab: ชื่อ API ประจำหมวด

> 💡 **เป้าหมาย:** สังเคราะห์ความรู้ทั้งหมดที่เรียนในหมวดนี้ออกมาเป็น REST API Endpoint ที่ทำงานได้จริง ทดสอบด้วย Postman หรือ curl

## 📖 ภาพรวมของ API (API Overview)
[อธิบายว่าจะสร้าง endpoint อะไร รับ Request แบบไหน ตอบ Response อะไร พร้อมวาด ASCII Art แสดง Flow การทำงาน]

```text
[Flow ของ API]
Client
  |  POST /api/my-submission
  |  Authorization: Bearer <token>
  |  Body: { frontend_url, backend_url }
  v
authenticate → authorize('candidate')
  |
  v
getActiveSession() → session.status === 'open' ?
  |  ไม่ → 403 Forbidden
  v  ใช่ → ไปต่อ
checkDuplicateSubmission()
  |  ซ้ำ → 409 Conflict
  v  ไม่ซ้ำ → ไปต่อ
INSERT INTO submissions ...
  |
  v
201 Created: { success: true, data: {...}, meta: {} }
```

## ⏱️ เวลาที่ใช้: [ระบุเวลา เช่น 60 นาที]

## 📝 ขั้นตอนการทำงาน (Step-by-Step)
### ขั้นตอนที่ 1: สร้าง Route
- [ ] สร้างไฟล์ `routes/submissions.js`
- [ ] กำหนด method, path, middlewares, controller

### ขั้นตอนที่ 2: สร้าง Controller
- [ ] ตรวจสอบ session status
- [ ] ตรวจสอบ submission ซ้ำ
- [ ] INSERT ข้อมูลลงฐานข้อมูล
- [ ] ส่ง response format ที่ถูกต้อง

### ขั้นตอนที่ 3: ทดสอบ
- [ ] ทดสอบ Happy Path (ส่งสำเร็จ)
- [ ] ทดสอบ Error Cases (session ปิด, submission ซ้ำ, ไม่มี token)

## 🔥 Challenge (โจทย์ท้าทาย สำหรับคนที่ทำเสร็จก่อนเวลา!)
- **โจทย์:** [โจทย์ที่สั่งให้เพิ่มฟีเจอร์ โดยใช้ความรู้เดิม แต่มีความซับซ้อนขึ้น เช่น เพิ่ม URL validation, เพิ่ม pagination]
````

---

## 📋 Chapter Index Blueprint (โครงสร้าง `index.md` ภาพรวมหมวด)

ไฟล์ `index.md` ทุกไฟล์ต้องประกอบด้วย 4 ส่วนนี้เสมอ เพื่อให้นักเรียนเข้าใจภาพรวมและเตรียมตัวได้ก่อนเรียน:

````markdown
# หมวดที่ X: ชื่อหมวด

> 💡 **ภาพรวม:** อธิบายสั้นๆ ว่าหมวดนี้สอนอะไร และนักเรียนจะสามารถทำอะไรได้หลังจากเรียนจบ

## 🎯 สิ่งที่จะได้เรียนรู้ในหมวดนี้
- ✅ [หัวข้อที่ 1]
- ✅ [หัวข้อที่ 2]
- ✅ [หัวข้อที่ 3]

## 🔗 Prerequisite (ความรู้ที่ต้องมีก่อน)
> ⚠️ นักเรียนควรเข้าใจสิ่งต่อไปนี้ก่อนเริ่มหมวดนี้:
- [ความรู้จากหมวดก่อนหน้าที่จำเป็น เช่น "JavaScript พื้นฐาน (หมวดที่ 1)"]
- [ถ้าเป็นหมวดแรกให้ระบุว่า "ไม่มี — เริ่มจาก Zero ได้เลย"]

## 📚 หัวข้อในหมวดนี้
| ลำดับ | หัวข้อ | ไฟล์ |
| :---: | :--- | :--- |
| 01 | [ชื่อหัวข้อ] | `01-topic.md` |
| 02 | [ชื่อหัวข้อ] | `02-topic.md` |
| 🧪 Lab | [ชื่อ Lab] | `99-lab-topic.md` |
````

---

## 🚫 Anti-Patterns (สิ่งที่ต้องหลีกเลี่ยง)

| ❌ ห้ามทำ | ✅ ควรทำแทน |
| :--- | :--- |
| โค้ดล้วนไม่มีทฤษฎี | ต้องอธิบายทฤษฎีและมี **ASCII Art** เพื่อให้เห็น flow ของ Request → Middleware → Controller → Response ก่อนเสมอ |
| ไม่แสดง Expected Output ของโค้ด | ต้องมีบล็อก `Expected Output (HTTP Response):` ท้ายทุกตัวอย่างโค้ดเสมอ ในรูปแบบ JSON |
| โจทย์แบบฝึกหัดเหมือนกับตัวอย่างโค้ดเป๊ะ | โจทย์ (Mini Exercise) ต้อง **แตกต่าง** จากตัวอย่าง เพื่อบังคับให้ประยุกต์ใช้ความรู้ |
| ใช้ตัวอย่างที่ซับซ้อนเกินบทที่สอน | ตัวอย่างโค้ดต้องอยู่ใน **ขอบเขตของทฤษฎีในหมวดนั้นเท่านั้น** |
| ชื่อไฟล์ยาวและไม่มีลำดับ | ใช้ `01-topic.md`, `02-topic.md` เพื่อจัดเรียงใน Sidebar ให้สวยงาม |
| ไม่มีโจทย์ฝึกปฏิบัติในแต่ละหัวข้อ | ต้องมีแท็บ `## 🎯 โจทย์ฝึกปฏิบัติเสริมความเข้าใจ` ทุกครั้ง |
| ใส่ลิงก์เฉลยในเนื้อหาบทเรียนหรือ Sidebar | เฉลยต้องอยู่ใน `answers/` subfolder เท่านั้น **ห้ามระบุที่อยู่ในเนื้อหา** — วิธีเข้าถึงเฉลยให้เขียนไว้ที่ `README.md` แห่งเดียว |
| ใช้ npm package นอกเหนือจากที่กำหนด | ยึดเฉพาะ `express`, `mysql2`, `jsonwebtoken`, `bcryptjs`, `dotenv`, `pdfkit`, `cors` เท่านั้น จนกว่าจะถึงหมวดที่กำหนดให้ใช้อื่น |
| Response format ไม่ตรง spec | ทุก success response ต้องมี `{ success, data, meta }` และ error ต้องมี `{ success: false, message }` เท่านั้น — ห้ามเปลี่ยน format |
| ใส่ค่าตัวแปรใน SQL string โดยตรง | ใช้ `?` placeholder และ `pool.execute(sql, [params])` ทุกครั้ง — ห้าม string concat ใน SQL เด็ดขาด |
| ไม่มีไฟล์เฉลยประจำหัวข้อ | ทุก `XX-topic.md` ที่มี Mini Exercise ต้องมี `answers/XX-topic-answers.md` คู่กันเสมอ — เฉลยต้องอธิบายเหตุผลทุกขั้นตอน ไม่ใช่แค่โค้ดเฉลย |
| ไม่มีแหล่งอ้างอิง | ทุกไฟล์เนื้อหาต้องมีส่วน `## 📚 แหล่งอ้างอิง` พร้อมลิงก์ MDN หรือ official docs ที่ตรงกับหัวข้อนั้น |
| ใช้ `---` (horizontal rule) คั่นระหว่างหัวข้อย่อย `### X.` ใน Section ทฤษฎี | **ห้ามใช้ `---` ระหว่างหัวข้อย่อยภายใน `## 📖 ทฤษฎีและแนวคิด` เด็ดขาด** — หัวข้อ `###` แต่ละอันเป็นโครงสร้างของ Markdown เอง ไม่จำเป็นต้องใช้เส้นคั่น `---` จะทำให้ Sidebar กระพิบและ layout แตก ใช้ `---` ได้เฉพาะระหว่าง Section ใหญ่ (`##`) เท่านั้น |
