# Template Literals

> 💡 **เป้าหมาย:** หลังจากเรียนหัวข้อนี้ คุณจะสามารถสร้าง string ที่มีตัวแปรแทรกอยู่ได้โดยไม่ต้องใช้ `+` ต่อสาย

## 📖 ทฤษฎีและแนวคิด (Theory & Concepts)

### 1. ทำไมถึงต้องรู้เรื่องนี้?

ก่อนมี Template Literals ถ้าจะสร้าง string ที่มีตัวแปรต้องใช้ `+` ต่อสาย:

```js
const name = 'Alice'
const msg = 'Hello, ' + name + '! Score: ' + score + ' points.'
```

ยิ่งมีตัวแปรเยอะ ยิ่งอ่านยาก Template Literals แก้ปัญหานี้ทันที

> 🧠 **อุปมา:** Template Literal เหมือน **ฟอร์มกรอกข้อมูล** — ช่อง `${ }` คือช่องว่างที่รอให้ใส่ค่า

### 2. Template Literal คืออะไร?

```text
ใช้ backtick ( ` ) แทน quote (' หรือ ")
และใส่ expression ด้วย ${ }

`Hello, ${name}!`
         ↑
    ค่าของตัวแปร name จะมาแทนที่ตรงนี้
```

### 3. วิธีใช้งาน

```text
แบบธรรมดา:
  `Hello, ${name}!`

แบบ multiline (ขึ้นบรรทัดใหม่ได้โดยไม่ต้อง \n):
  `ชื่อ: ${name}
   คะแนน: ${score}`

ใส่ expression ได้เลย:
  `ผลรวม: ${a + b}`
  `สถานะ: ${score >= 60 ? 'ผ่าน' : 'ไม่ผ่าน'}`
```

### 4. เปรียบเทียบแบบเก่า vs Template Literal

```text
แบบเก่า — อ่านยาก ลืมช่องว่างได้ง่าย:
  'Hello, ' + name + '! You scored ' + score + '/100'

Template Literal — อ่านเหมือนประโยคปกติ:
  `Hello, ${name}! You scored ${score}/100`
```

## ⚠️ ข้อผิดพลาดที่มือใหม่มักทำ

```js
// ❌ ผิด — ใช้ quote ธรรมดาแทน backtick
const msg = "Hello, ${name}!"   // ได้ "Hello, ${name}!" เป็นตัวอักษรจริงๆ

// ✅ ถูก — ต้องใช้ backtick `
const msg = `Hello, ${name}!`
```

```js
// ❌ ผิด — ลืม $ ข้างหน้า { }
const msg = `Hello, {name}!`   // ได้ "Hello, {name}!" เป็นตัวอักษรจริงๆ

// ✅ ถูก
const msg = `Hello, ${name}!`
```

---

## 💻 ตัวอย่างโค้ด (Code Implementation)

::: code-group
```js [01-basic.js]
const name  = 'Alice'
const score = 85

const result = `${name} ได้ ${score} คะแนน`
console.log(result)

const status = `สถานะ: ${score >= 60 ? 'ผ่าน' : 'ไม่ผ่าน'}`
console.log(status)

console.log(`1 + 1 = ${1 + 1}`)
```

```js [02-multiline.js]
const username = 'judge01'
const role     = 'judge'
const duration = 90

const summary = `ผู้ใช้:  ${username}
บทบาท:  ${role}
เวลา:   ${duration} นาที`

console.log(summary)
```
:::

**Expected Output:**
```
Alice ได้ 85 คะแนน
สถานะ: ผ่าน
1 + 1 = 2
ผู้ใช้:  judge01
บทบาท:  judge
เวลา:   90 นาที
```

## 🎯 Mini Exercise

**โจทย์ที่ 1:** เขียนฟังก์ชัน `greet(name, score)` ที่คืน string รูปแบบ:
```
"สวัสดี Alice! คุณได้ 85 คะแนน — ผ่าน"
```
(ถ้า score < 60 ให้แสดง "ไม่ผ่าน")

::: details 💡 คำใบ้
ใช้ Template Literal กับ ternary `score >= 60 ? 'ผ่าน' : 'ไม่ผ่าน'` ใน `${ }`
:::

**โจทย์ที่ 2:** เขียนโค้ดที่สร้าง string แสดงข้อมูล 3 บรรทัด:
```
session #3
status: open
เหลือเวลา: 45 นาที
```
โดยใช้ตัวแปร `id = 3`, `status = 'open'`, `remaining = 45`

## 🔥 Challenge

**โจทย์:** เขียนฟังก์ชัน `buildRow(rank, name, score)` ที่คืน string หนึ่งบรรทัดรูปแบบ:
```
#1 | Alice | 92 คะแนน
```
แล้วทดสอบกับข้อมูล 3 คน และ `console.log` ทุกบรรทัด

## 🗣️ ทบทวน

::: details ❓ Template Literal ต่างจาก string ธรรมดาอย่างไร?
**คำตอบ:** Template Literal ใช้ backtick (\`) แทน quote — ข้อดีคือใส่ expression ด้วย `${}` ได้โดยตรง และเขียน string หลายบรรทัดได้โดยไม่ต้องใช้ `\n`
:::

::: details ❓ ${} ใส่อะไรได้บ้าง?
**คำตอบ:** ใส่ได้ทุกอย่างที่เป็น JavaScript expression — ตัวแปร, การคำนวณ `${a + b}`, ternary `${x > 0 ? 'บวก' : 'ลบ'}`, หรือ function call `${fn()}`
:::

## 📚 แหล่งอ้างอิง

| หัวข้อ | แหล่งอ้างอิง |
|--------|-------------|
| Template Literals | [MDN — Template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) |
