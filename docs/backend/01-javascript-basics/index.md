# หมวดที่ 1: JavaScript พื้นฐาน

> 💡 **ภาพรวม:** หมวดนี้ปูพื้นฐาน JavaScript ที่จำเป็นต้องใช้ในการเขียน backend ทั้งหมด — ตั้งแต่ตัวแปร ฟังก์ชัน การจัดการ string/array ไปจนถึง async/await และ error handling ทุก concept ในหมวดนี้จะนำไปใช้โดยตรงใน controller, middleware และ utility function ของโปรเจกต์


## 🛠️ Setup ก่อนเริ่มเรียน

### ติดตั้ง Node.js

ดาวน์โหลดและติดตั้ง **Node.js LTS** จาก [nodejs.org](https://nodejs.org) แล้วตรวจสอบว่าติดตั้งสำเร็จ:

```bash
node --version    # ควรได้ v20.x.x หรือสูงกว่า
```

### คำสั่งพื้นฐานที่ต้องรู้

```text
node <file.js>      รันไฟล์ JavaScript
node -e "..."       รันโค้ดสั้นๆ โดยตรงใน terminal
```

ตัวอย่าง — สร้างไฟล์ `hello.js` แล้วรัน:

```js
console.log('Hello, WorldSkill 2026!')
console.log('Node version:', process.version)
```

```bash
node hello.js
```

```
Hello, WorldSkill 2026!
Node version: v20.x.x
```

> 💡 ในหมวดนี้ทุกโค้ดสามารถรันด้วย `node <filename.js>` ได้ทันที ไม่จำเป็นต้องมี project หรือ package ใดๆ


## 🎯 สิ่งที่จะได้เรียนรู้ในหมวดนี้

- ✅ `const` / `let` และชนิดข้อมูลพื้นฐาน (string, number, boolean, null, undefined, object, array)
- ✅ Function Declaration, Function Expression และ Arrow Function
- ✅ String methods ที่ใช้ใน backend (`trim`, `includes`, `startsWith`, `split`)
- ✅ Array methods ที่ใช้กับ DB rows (`map`, `filter`, `find`, `reduce`)
- ✅ `async` / `await` และการรอผล `pool.execute()`
- ✅ Destructuring object และ array — รับค่าจาก `req.body` และ `[rows]` จาก DB
- ✅ Template Literals — สร้าง SQL query string และ response message
- ✅ Optional Chaining (`?.`) และ Nullish Coalescing (`??`) — handle ค่า null/undefined อย่างปลอดภัย
- ✅ `try` / `catch` — จัดการ error จาก DB และ async function
- ✅ Async Patterns — Promise, callback และ pattern ที่ใช้ใน Express
- ✅ `Math` และการจัดการตัวเลข — คำนวณคะแนน, pagination

## 🔗 Prerequisite (ความรู้ที่ต้องมีก่อน)

> ไม่มี — หมวดนี้เริ่มจาก Zero ได้เลย แต่ควรใช้ terminal ได้และเปิด/บันทึกไฟล์เป็น

## 📚 หัวข้อในหมวดนี้

| ลำดับ | หัวข้อ | ไฟล์ | เชื่อมกับ TP2026 |
| :---: | :--- | :--- | :--- |
| 01 | Variables & Data Types | `01-variables.md` | ทุก controller — รับ/ส่งข้อมูล |
| 02 | Functions & Arrow Functions | `02-functions.md` | ทุก controller และ middleware |
| 03 | String & Array Methods | `03-string-array-methods.md` | CSV export, validate URL, map rows |
| 04 | async / await | `04-async-await.md` | ทุก `pool.execute()` |
| 05 | Destructuring & Spread | `05-destructuring.md` | `req.body`, `[rows]` จาก DB |
| 06 | Template Literals | `06-template-literals.md` | SQL query string, response message |
| 07 | Optional Chaining & ?? | `07-optional-chaining.md` | handle null จาก DB |
| 08 | try / catch | `08-try-catch.md` | error handling ทุก controller |
| 09 | Async Patterns | `09-async-patterns.md` | Promise, setTimeout (re-check) |
| 10 | Math & Number | `10-math-number.md` | คำนวณคะแนน, pagination |
| 🧪 Lab | JavaScript Basics Lab | `99-lab.md` | สังเคราะห์ทุกหัวข้อ |

> 💡 **แนะนำ:** อย่าข้ามหัวข้อ — แต่ละหัวข้อ build on กัน โดยเฉพาะ **async/await (04)** ซึ่งจำเป็นต้องเข้าใจก่อนเขียน controller จริงใดๆ
