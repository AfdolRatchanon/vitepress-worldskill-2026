# เฉลย: Functions & Arrow Functions

> ⚠️ **คำเตือน:** พยายามทำโจทย์ด้วยตัวเองให้ครบก่อนที่จะเปิดดูเฉลย — การอ่านเฉลยโดยไม่ลองทำเองจะไม่ช่วยให้จำได้ในวันสอบจริง

## เฉลย Mini Exercise โจทย์ที่ 1

**โจทย์:** เขียน 3 arrow function: `isValidScore`, `formatName`, `calcTotal`

```js
// ✅ เฉลย

// 1. isValidScore — เช็ค type ก่อน แล้วเช็ค range
const isValidScore = (score) =>
  typeof score === 'number' && score >= 0 && score <= 100

// 2. formatName — ใช้ .trim() เพื่อตัด space ที่อาจเหลืออยู่
const formatName = (first, last = '') => `${first} ${last}`.trim()

// 3. calcTotal — ใช้ rest parameter + reduce
const calcTotal = (...scores) => scores.reduce((total, s) => total + s, 0)

console.log(isValidScore(85))            // true
console.log(isValidScore(-5))            // false
console.log(isValidScore('hi'))          // false
console.log(formatName('John', 'Doe'))   // "John Doe"
console.log(formatName('Alice'))         // "Alice"
console.log(calcTotal(18.5, 35, 5))     // 58.5
```

**Expected Output:**
```
true
false
false
John Doe
Alice
58.5
```

**อธิบาย:**
- `isValidScore` ต้องเช็ค `typeof` ก่อนเสมอ เพราะ `'hi' >= 0` ใน JS เป็น `false` แต่ `'50' >= 0` เป็น `true` — ไม่ตรวจ type ก็จะ bug
- `formatName` ใช้ `.trim()` เพื่อกำจัด space ที่เหลือเมื่อ `last = ''` ทำให้ได้ `"Alice "` → `"Alice"`
- `calcTotal` ใช้ rest parameter รับ argument ไม่จำกัดจำนวน แล้วรวมด้วย `reduce`

---

## เฉลย Mini Exercise โจทย์ที่ 2

**โจทย์:** หาและแก้ไขข้อผิดพลาด

```js
// โค้ดที่มีข้อผิดพลาด:
const getCandidate = (id, role = 'candidate') {
  return { id, role }
}

const double = n => { n * 2 }
```

**Bug ที่ 1 — บรรทัด 1: ขาด `=>` ใน arrow function**
```js
// ❌ ผิด — Syntax Error: missing arrow
const getCandidate = (id, role = 'candidate') {
  return { id, role }
}

// ✅ ถูก
const getCandidate = (id, role = 'candidate') => {
  return { id, role }
}
```
**เหตุผล:** Arrow function ต้องมี `=>` ระหว่าง parameter list และ function body เสมอ

---

**Bug ที่ 2 — บรรทัด 4: implicit return ไม่ทำงานใน `{ }`**
```js
// ❌ ผิด — คืน undefined เพราะมี {} แต่ไม่มี return
const double = n => { n * 2 }

// ✅ ถูก แบบที่ 1 — implicit return (ลบ {} ออก)
const double = n => n * 2

// ✅ ถูก แบบที่ 2 — explicit return
const double = n => {
  return n * 2
}
```
**เหตุผล:** เมื่อมี `{ }` ใน arrow function ต้องเขียน `return` เองเสมอ — ถ้าไม่เขียน function คืน `undefined` โดยไม่มี error

---

## เฉลย Challenge

**โจทย์:** สร้าง `buildResponse` และ `buildError` utility functions

```js
// ✅ เฉลย

const buildResponse = (success, data = null, message = '', meta = {}) => ({
  success,
  data,
  message,
  meta,
})

const buildError = (message, statusCode = 400) => ({
  statusCode,
  body: buildResponse(false, null, message),
})

console.log(buildResponse(true, { id: 1, username: 'judge01' }))
console.log(buildResponse(false, null, 'Unauthorized'))
console.log(buildError('Not found', 404))
```

**Expected Output:**
```
{ success: true, data: { id: 1, username: 'judge01' }, message: '', meta: {} }
{ success: false, data: null, message: 'Unauthorized', meta: {} }
{ statusCode: 404, body: { success: false, data: null, message: 'Not found', meta: {} } }
```

**อธิบาย:**
- `buildResponse` ใช้ implicit return กับ object literal — ต้องห่อด้วย `()` เพราะไม่งั้น JS จะเข้าใจว่า `{` คือ function body
  ```js
  // ❌ ผิด — { } ถูกตีความเป็น function body ว่างๆ
  const fn = () => { success: true }
  // ✅ ถูก — ( ) บอกว่านี่คือ object literal
  const fn = () => ({ success: true })
  ```
- `buildError` เรียกใช้ `buildResponse` ซ้ำ — ฟังก์ชันสามารถเรียกฟังก์ชันอื่นได้ตามปกติ
- Default parameter (`data = null`, `message = ''`) ทำให้ไม่ต้องส่งทุก argument เสมอ
