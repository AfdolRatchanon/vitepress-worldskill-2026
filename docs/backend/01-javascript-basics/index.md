# หมวดที่ 1: JavaScript พื้นฐาน

> 💡 **ภาพรวม:** หมวดนี้ปูพื้นฐาน JavaScript ทีละขั้น จากตัวแปรและฟังก์ชัน ไปจนถึง async/await — ทุก concept ใช้โค้ดที่รันด้วย `node` ได้ทันทีโดยไม่ต้องติดตั้ง package ใดๆ

---

## 🛠️ Setup ก่อนเริ่มเรียน

### 1. ติดตั้ง Node.js

ดาวน์โหลด **Node.js LTS** จาก [nodejs.org](https://nodejs.org) แล้วตรวจสอบ:

```bash
node --version    # ควรได้ v20.x.x หรือสูงกว่า
```

### 2. เขียนและรันโปรแกรมแรก

สร้างไฟล์ชื่อ `hello.js` ด้วย Text Editor (VS Code, Notepad ฯลฯ) แล้วพิมพ์:

```js
console.log('Hello, WorldSkill 2026!')
```

เปิด Terminal แล้วรัน:

```bash
node hello.js
```

ผลลัพธ์:
```
Hello, WorldSkill 2026!
```

### 3. console.log คืออะไร?

`console.log(...)` คือคำสั่ง **แสดงผลข้อความใน terminal** — ใช้ดูว่าตัวแปรมีค่าอะไร หรือโปรแกรมรันถึงบรรทัดไหนแล้ว

```js
const score = 85
console.log(score)           // 85
console.log('score =', score) // score = 85
console.log(typeof score)    // number
```

::: tip
ทุกโค้ดตัวอย่างในหมวดนี้มี `console.log` เพื่อแสดงผล — ลอง copy ไปรันด้วย `node` แล้วดูผลลัพธ์จริงเสมอ
:::

### 4. อ่าน Error Message อย่างไร?

เมื่อโค้ดผิด Node.js จะแสดง error พร้อมระบุว่าผิดที่ไหน:

```
/path/to/hello.js:3
console.log(name)
            ^
ReferenceError: name is not defined
    at Object.<anonymous> (/path/to/hello.js:3:13)
```

```text
บรรทัดที่ 1 — ไฟล์และบรรทัดที่ error เกิด (hello.js:3 = บรรทัด 3)
บรรทัดที่ 2 — โค้ดที่มีปัญหา
ReferenceError — ประเภท error (ดูตารางด้านล่าง)
"name is not defined" — สาเหตุ
```

| Error Type | ความหมาย | สาเหตุบ่อยที่สุด |
|-----------|---------|----------------|
| `ReferenceError` | ใช้ตัวแปรที่ไม่มีอยู่ | พิมพ์ชื่อผิด หรือยังไม่ได้ประกาศ |
| `SyntaxError` | โค้ดเขียนผิด syntax | ลืม `)`, `}`, หรือ `"` |
| `TypeError` | ใช้ค่าผิดชนิด | เรียก method บน `null` หรือ `undefined` |

::: warning วิธีแก้ error
1. อ่านชื่อ error และข้อความ — มักบอกสาเหตุตรงๆ
2. ดูเลขบรรทัดแล้วไปดูโค้ดบรรทัดนั้น
3. ถ้ายังไม่เข้าใจ ลอง copy ข้อความ error ไป search ใน Google
:::

---

## 🎯 สิ่งที่จะได้เรียนรู้

- ✅ `const` / `let` และชนิดข้อมูล (string, number, boolean, null, undefined, object, array)
- ✅ Function Declaration, Function Expression และ Arrow Function
- ✅ Template Literals — backtick string และ `${expression}`
- ✅ Destructuring object และ array, Spread / Rest operator
- ✅ String & Array methods — `trim`, `map`, `filter`, `find`, `reduce`
- ✅ Optional Chaining (`?.`) และ Nullish Coalescing (`??`)
- ✅ Math และการจัดการตัวเลข
- ✅ `try` / `catch` — จัดการ error
- ✅ Async Patterns — callback, Promise
- ✅ `async` / `await` — รูปแบบ async ที่ใช้งานจริง

## 🔗 Prerequisite

> ไม่มี — หมวดนี้เริ่มจาก Zero ได้เลย ขอแค่ใช้ terminal ได้และเปิด/บันทึกไฟล์เป็น

## 📚 หัวข้อในหมวดนี้

| ลำดับ | หัวข้อ | ไฟล์ |
| :---: | :--- | :--- |
| 01 | Variables & Data Types | `01-variables.md` |
| 02 | Functions & Arrow Functions | `02-functions.md` |
| 03 | Template Literals | `03-template-literals.md` |
| 04 | Destructuring & Spread | `04-destructuring.md` |
| 05 | String & Array Methods | `05-string-array-methods.md` |
| 06 | Optional Chaining & ?? | `06-optional-chaining.md` |
| 07 | Math & Number | `07-math-number.md` |
| 08 | try / catch | `08-try-catch.md` |
| 09 | Async Patterns | `09-async-patterns.md` |
| 10 | async / await | `10-async-await.md` |
| 🧪 | Lab | `99-lab.md` |

::: tip ลำดับการเรียน
เรียนตามลำดับ — แต่ละหัวข้อต่อยอดจากหัวข้อก่อนหน้า โดยเฉพาะ **10 (async/await)** ซึ่งต้องเข้าใจ 08 (try/catch) และ 09 (Async Patterns) ก่อน
:::
