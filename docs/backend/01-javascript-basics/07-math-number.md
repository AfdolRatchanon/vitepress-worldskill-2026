# Math & Number

> 💡 **เป้าหมาย:** หลังจากเรียนหัวข้อนี้ คุณจะสามารถปัดเศษ, แปลง string เป็นตัวเลข, และใช้ `Math` ที่ใช้บ่อยในการคำนวณคะแนนและ pagination ได้

## 📖 ทฤษฎีและแนวคิด (Theory & Concepts)

### 1. ทำไมถึงต้องรู้เรื่องนี้?

ค่าที่รับมาจาก query string หรือ input เป็น **string เสมอ** แม้จะดูเหมือนตัวเลข และตัวเลขทศนิยมที่ได้จากการคำนวณมักต้องปัดเศษก่อนแสดงผล ถ้าไม่รู้เรื่องนี้จะเจอค่า `NaN` หรือทศนิยมยาว 15 หลักโดยไม่รู้สาเหตุ

> 🧠 **อุปมา:** `parseInt` เหมือน **ล่ามแปลภาษา** — แปลง "85" (string) ให้เป็น 85 (number) ที่ใช้คำนวณได้

### 2. แปลง String → Number

```text
parseInt('42')      → 42      (ตัดทศนิยมทิ้ง)
parseFloat('42.5')  → 42.5    (เก็บทศนิยม)
Number('42')        → 42
+'42'               → 42      (shorthand ของ Number())

กรณีแปลงไม่ได้:
parseInt('abc')     → NaN
Number('')          → 0  ← ระวัง!
```

### 3. Math methods ที่ใช้บ่อย

```text
Math.floor(4.9)   → 4    (ปัดลง)
Math.ceil(4.1)    → 5    (ปัดขึ้น)
Math.round(4.5)   → 5    (ปัดปกติ)
Math.max(1,5,3)   → 5    (ค่ามากสุด)
Math.min(1,5,3)   → 1    (ค่าน้อยสุด)
Math.abs(-5)      → 5    (ค่าสัมบูรณ์)
Math.random()     → 0.xxx (สุ่ม 0–1)
```

### 4. ปัดทศนิยม และ Number.toFixed()

```text
(3.14159).toFixed(2)   → "3.14"   ← คืน string!
(3.14159).toFixed(0)   → "3"

ถ้าต้องการเป็น number อีกครั้ง:
  Number((3.14).toFixed(2))   → 3.14
```

### 5. ตรวจสอบ NaN

```text
isNaN('abc')     → true
isNaN(42)        → false
isNaN(NaN)       → true
Number.isNaN(NaN)   → true  (เข้มกว่า — ตรวจเฉพาะ NaN จริงๆ)
Number.isNaN('abc') → false (ต่างจาก isNaN!)
```

## ⚠️ ข้อผิดพลาดที่มือใหม่มักทำ

```js
// ❌ ผิด — ลืมแปลง string เป็น number
const pageStr = '3'
const offset  = (pageStr - 1) * 20   // 40 ← บังเอิญทำงานได้เพราะ JS แปลงให้
const label   = pageStr + 1           // '31' ← ต่อ string ไม่ใช่บวก!

// ✅ ถูก — parseInt ก่อนเสมอ
const page   = parseInt(pageStr)
const offset2 = (page - 1) * 20      // 40
const next   = page + 1               // 4
```

```js
// ❌ ผิด — toFixed คืน string ไม่ใช่ number
const avg = (85.5 + 92.0) / 2
const display = avg.toFixed(2)
console.log(typeof display)   // 'string' ← ไม่ใช่ number!

// ✅ ถูก — ถ้าต้องการ number ให้ wrap ด้วย Number()
const displayNum = Number(avg.toFixed(2))
```

---

## 💻 ตัวอย่างโค้ด (Code Implementation)

::: code-group
```js [01-number-conversion.js]
// string → number
console.log(parseInt('42'))       // 42
console.log(parseFloat('42.75'))  // 42.75
console.log(parseInt('abc'))      // NaN

// ตรวจสอบก่อนใช้
const raw = 'abc'
const n   = parseInt(raw)
if (isNaN(n)) {
  console.log('ค่าไม่ใช่ตัวเลข')
} else {
  console.log('ค่า:', n)
}
```

```js [02-math-methods.js]
// Math methods
console.log(Math.floor(4.9))   // 4
console.log(Math.ceil(4.1))    // 5
console.log(Math.round(4.5))   // 5
console.log(Math.max(10, 25, 8, 40))   // 40
console.log(Math.min(10, 25, 8, 40))   // 8

// สุ่มตัวเลข 0–100
const score = Math.floor(Math.random() * 101)
console.log('สุ่มได้:', score)

// คำนวณ pagination
const total = 53
const limit = 10
const lastPage = Math.ceil(total / limit)
console.log('หน้าสุดท้าย:', lastPage)   // 6
```

```js [03-toFixed.js]
const scores = [85.5, 92.0, 78.333, 60.666]

// หาค่าเฉลี่ย
const sum = scores.reduce((a, b) => a + b, 0)
const avg = sum / scores.length

console.log(avg)              // 79.124...
console.log(avg.toFixed(2))   // '79.12'  (string)
console.log(Number(avg.toFixed(2)))   // 79.12  (number)
```
:::

**Expected Output:**
```
42
42.75
NaN
ค่าไม่ใช่ตัวเลข
4
5
5
40
8
สุ่มได้: 73  (ค่าสุ่ม ได้ต่างกันทุกครั้ง)
หน้าสุดท้าย: 6
79.12425
79.12
79.12
```

## 🎯 Mini Exercise

**โจทย์ที่ 1:** เขียนฟังก์ชัน `calcAvg(scores)` ที่รับ array of numbers แล้วคืนค่าเฉลี่ยปัดทศนิยม 2 ตำแหน่งเป็น **number** (ไม่ใช่ string)

ทดสอบด้วย: `calcAvg([80, 90, 75, 85])` → ได้ `82.5`

::: details 💡 คำใบ้
- ใช้ `reduce` หาผลรวม
- หาร `scores.length`
- `Number(...toFixed(2))`
:::

**โจทย์ที่ 2:** เขียนฟังก์ชัน `calcLastPage(total, limit)` ที่คืนเลขหน้าสุดท้าย

ทดสอบ: `calcLastPage(53, 10)` → 6, `calcLastPage(50, 10)` → 5

## 🔥 Challenge

**โจทย์:** เขียนฟังก์ชัน `randomScore()` ที่สุ่มคะแนน:
- `frontend`: 0–25 (integer)
- `backend`: 0–40 (integer)
- `total`: ผลรวมทั้งสอง

คืน object `{ frontend, backend, total }` และทดสอบ 3 ครั้ง

## 🗣️ ทบทวน

::: details ❓ parseInt กับ Number() ต่างกันอย่างไร?
**คำตอบ:** `parseInt('42.9')` → `42` (ตัดทศนิยม), `Number('42.9')` → `42.9` (เก็บทั้งหมด), `Number('')` → `0` (ระวัง!), `parseInt('')` → `NaN`
:::

::: details ❓ ทำไม toFixed() คืน string?
**คำตอบ:** เพราะ `toFixed()` ถูกออกแบบมาเพื่อ "แสดงผล" — มันต้องควบคุมจำนวน decimal ที่แสดง ซึ่งเป็นเรื่องของ string ถ้าต้องการ number ให้ใช้ `Number(value.toFixed(n))`
:::

## 📚 แหล่งอ้างอิง

| หัวข้อ | แหล่งอ้างอิง |
|--------|-------------|
| `parseInt()` | [MDN — parseInt()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt) |
| `Math` | [MDN — Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math) |
| `Number.toFixed()` | [MDN — toFixed()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed) |
| `isNaN()` | [MDN — isNaN()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/isNaN) |
