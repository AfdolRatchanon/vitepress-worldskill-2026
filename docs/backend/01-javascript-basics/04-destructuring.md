# Destructuring & Spread Operator

> 💡 **เป้าหมาย:** หลังจากเรียนหัวข้อนี้ คุณจะสามารถดึงค่าออกจาก object และ array ได้ในบรรทัดเดียว และใช้ spread/rest operator ได้ถูกต้อง

## 📖 ทฤษฎีและแนวคิด (Theory & Concepts)

### 1. ทำไมถึงต้องรู้เรื่องนี้?

ก่อนมี destructuring ถ้าอยากดึงค่าออกจาก object ต้องเขียนแบบนี้:

```js
const username = user.username
const role     = user.role
const id       = user.id
```

Destructuring ย่อเหลือบรรทัดเดียว และอ่านง่ายกว่ามาก

> 🧠 **อุปมา:** Destructuring เหมือน **แกะกล่องพัสดุ** — แทนที่จะยกกล่องทั้งใบ เราเปิดกล่องแล้วหยิบเฉพาะของที่ต้องการออกมา

### 2. Object Destructuring

```text
แทนที่:
  const username = user.username
  const role     = user.role

ใช้:
  const { username, role } = user

ตั้งชื่อใหม่:
  const { username: name, role: userRole } = user

ค่า default:
  const { limit = 20 } = req.query   ← ถ้าไม่มี limit ใช้ 20
```

### 3. Array Destructuring

```text
const [first, second] = [10, 20, 30]
// first = 10, second = 20 (ตัวที่ 3 ถูกทิ้ง)

ข้ามตัวที่ไม่ต้องการ:
  const [, second] = [10, 20]   ← เว้น comma เพื่อข้าม

ใช้จริง:
  const [rows] = await pool.execute(sql)
  ↑ pool.execute คืน [rows, fields] — เราต้องการแค่ rows
```

### 4. Spread Operator (`...`)

```text
Spread — กระจาย array/object ออก:

  const a = [1, 2, 3]
  const b = [0, ...a, 4]   → [0, 1, 2, 3, 4]

  const obj1 = { a: 1 }
  const obj2 = { ...obj1, b: 2 }   → { a: 1, b: 2 }
```

### 5. Rest Operator (`...` ในฝั่งรับ)

```text
Rest — รวม "ส่วนที่เหลือ" เป็น array:

  const [first, ...rest] = [1, 2, 3, 4]
  // first = 1, rest = [2, 3, 4]

  const { id, ...others } = { id: 1, name: 'Alice', role: 'judge' }
  // id = 1, others = { name: 'Alice', role: 'judge' }
```

## ⚠️ ข้อผิดพลาดที่มือใหม่มักทำ

```js
// ❌ ผิด — ชื่อต้องตรงกับ key ของ object
const user = { username: 'Alice', role: 'judge' }
const { name } = user   // name = undefined! ไม่มี key ชื่อ "name"

// ✅ ถูก — ชื่อต้องตรง หรือใช้ alias
const { username } = user         // 'Alice'
const { username: name } = user   // name = 'Alice' (alias)
```

```js
// ❌ ผิด — destructure จาก null/undefined
const session = null
const { status } = session   // TypeError: Cannot destructure property 'status' of null

// ✅ ถูก — เช็คก่อน หรือใส่ default
const { status } = session || {}   // status = undefined (ไม่ crash)
```

---

## 💻 ตัวอย่างโค้ด (Code Implementation)

::: code-group
```js [01-object-destructuring.js]
const user = { id: 1, username: 'judge01', role: 'judge', score: 0 }

// แบบปกติ
const { id, username, role } = user
console.log(id, username, role)   // 1 judge01 judge

// ตั้งชื่อใหม่
const { username: name } = user
console.log(name)   // judge01

// ค่า default
const { limit = 20, page = 1 } = {}
console.log(limit, page)   // 20 1
```

```js [02-array-destructuring.js]
const scores = [92, 85, 78, 60]

const [first, second] = scores
console.log(first, second)   // 92 85

// ข้ามตัวแรก
const [, runner] = scores
console.log(runner)   // 85

// Rest — เก็บส่วนที่เหลือ
const [top, ...others] = scores
console.log(top)     // 92
console.log(others)  // [85, 78, 60]
```

```js [03-spread.js]
// Spread array
const a = [1, 2, 3]
const b = [0, ...a, 4]
console.log(b)   // [0, 1, 2, 3, 4]

// Spread object — copy + เพิ่ม field
const base = { status: 'pending', score: 0 }
const updated = { ...base, status: 'checked', score: 85 }
console.log(updated)   // { status: 'checked', score: 85 }

// Merge 2 objects
const defaults = { page: 1, limit: 20, sort: 'asc' }
const override = { limit: 10 }
const options  = { ...defaults, ...override }
console.log(options)   // { page: 1, limit: 10, sort: 'asc' }
```
:::

**Expected Output:**
```
1 judge01 judge
judge01
20 1
92 85
85
92
[85, 78, 60]
[0, 1, 2, 3, 4]
{ status: 'checked', score: 85 }
{ page: 1, limit: 10, sort: 'asc' }
```

## 🎯 Mini Exercise

**โจทย์ที่ 1:** กำหนด object ต่อไปนี้:
```js
const submission = { id: 5, candidateId: 2, status: 'pending', score: null }
```
ให้ destructure ดึง `id`, `status` ออกมา และตั้งชื่อ `candidateId` เป็น `candidate` แล้ว `console.log` ทั้ง 3 ค่า

::: details 💡 คำใบ้
`const { id, status, candidateId: candidate } = submission`
:::

**โจทย์ที่ 2:** กำหนด array ต่อไปนี้:
```js
const ranking = ['Alice', 'Bob', 'Charlie', 'Diana']
```
ให้ดึง `first` (อันดับ 1) และ `rest` (อันดับ 2 เป็นต้นไป) ออกมาโดยใช้ array destructuring + rest

## 🔥 Challenge

**โจทย์:** เขียนฟังก์ชัน `updateScore(submission, newScore)` ที่:
- รับ `submission` object และ `newScore` number
- คืน object ใหม่ที่มีทุก field เดิม แต่ `score` เปลี่ยนเป็น `newScore` และ `status` เปลี่ยนเป็น `'checked'`
- ห้ามแก้ไข object เดิม (ใช้ spread เพื่อ copy)

ทดสอบด้วย:
```js
const sub = { id: 1, candidateId: 2, status: 'pending', score: null }
const updated = updateScore(sub, 85)
console.log(sub.status)      // 'pending'  ← object เดิมไม่เปลี่ยน
console.log(updated.status)  // 'checked'
console.log(updated.score)   // 85
```

## 🗣️ ทบทวน

::: details ❓ Spread กับ Rest ต่างกันอย่างไร?
**คำตอบ:** ใช้ syntax `...` เหมือนกัน แต่ตำแหน่งต่าง:
- **Spread** — อยู่ฝั่ง "ส่ง" → กระจายค่าออก: `[...arr]`, `{...obj}`
- **Rest** — อยู่ฝั่ง "รับ" → รวมค่าที่เหลือ: `const [first, ...rest] = arr`
:::

::: details ❓ Object destructuring ต้องใช้ชื่อตรงกัน key เสมอไหม?
**คำตอบ:** โดย default ต้องตรง แต่ถ้าต้องการชื่อต่างออกไปให้ใช้ alias: `const { username: name } = user` — ซ้ายคือ key, ขวาคือชื่อตัวแปรใหม่
:::

## 📚 แหล่งอ้างอิง

| หัวข้อ | แหล่งอ้างอิง |
|--------|-------------|
| Destructuring | [MDN — Destructuring assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment) |
| Spread syntax | [MDN — Spread syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax) |
| Rest parameters | [MDN — Rest parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters) |
