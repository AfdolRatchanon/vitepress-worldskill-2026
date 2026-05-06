# String & Array Methods

> 💡 **เป้าหมาย:** หลังจากเรียนหัวข้อนี้ คุณจะสามารถใช้ string และ array method ที่ใช้จริงในโปรเจกต์ได้ — ตั้งแต่ validate URL, แยก JWT token, แปลง DB rows, ไปจนถึงสร้าง CSV report


## 📖 ทฤษฎีและแนวคิด (Theory & Concepts)

### 1. ทำไมถึงต้องรู้เรื่องนี้?

ข้อมูลที่ได้จาก client และ database อยู่ในรูป string และ array เกือบทั้งหมด — username, URL, JWT token ล้วนเป็น string; rows ที่ได้จาก `pool.execute()` เป็น array ของ object ทุกครั้ง ถ้าไม่รู้ method เหล่านี้ จะไม่สามารถ validate input, แปลงข้อมูล หรือสร้าง CSV report ได้เลย

> 🧠 **อุปมา:** String method เหมือน **กรรไกรและเทป** — ตัด, ต่อ, และแปลง text ได้ตามต้องการ; Array method เหมือน **สายพานผลิตภัณฑ์** — วิ่งผ่าน rows ทีละตัวแล้วทำอะไรบางอย่างกับแต่ละตัว

```text
String ที่เจอใน backend:

req.body.username         → 'judge01'
req.body.frontend_url     → 'http://192.168.1.10:3000'
session.status            → 'open' | 'closed' | 'waiting'
req.headers.authorization → 'Bearer eyJhbGc...'

ทุกค่าที่มาจาก client เป็น string เสมอ
→ ต้องตรวจสอบและแปลงก่อนใช้เสมอ
```

### 2. String Methods ที่ใช้บ่อย

```text
Method              คืนค่า        ใช้ทำอะไรในโปรเจกต์
─────────────────   ──────────    ─────────────────────────────────
.trim()             string        ตัด space หน้า-หลัง ก่อนเก็บลง DB
.toLowerCase()      string        normalize input ก่อนเปรียบเทียบ
.toUpperCase()      string        แปลงเป็นตัวพิมพ์ใหญ่
.includes(str)      boolean       เช็คว่ามี substring อยู่ไหม
.startsWith(str)    boolean       เช็ค prefix เช่น 'http://'
.endsWith(str)      boolean       เช็ค suffix เช่น '.csv'
.split(sep)         array         ตัด string เป็น array, แยก CSV
.replace(old, new)  string        แทนที่ substring
.slice(start, end)  string        ตัด substring ตาม index
.padStart(n, ch)    string        เติม character ด้านหน้าให้ครบ n ตัว
```

### 3. การ Validate URL — ใช้จริงใน submissionsController

```text
โปรเจกต์ต้องตรวจสอบว่า URL ที่ candidate ส่งมาถูกต้อง:

1. ต้องเป็น string ที่ไม่ว่าง
2. ต้องขึ้นต้นด้วย http:// หรือ https://

const isValidUrl = (url) => {
  if (typeof url !== 'string') return false
  const trimmed = url.trim()
  return (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://')
  )
}
```

### 4. JWT Header Parsing — ใช้จริงใน authenticate middleware

```text
Authorization header มีรูปแบบ: 'Bearer <token>'

ขั้นตอนดึง token ออกมา:
  'Bearer eyJhbGciOiJIUzI1NiJ9...'
       ↓ .split(' ')
  ['Bearer', 'eyJhbGciOiJIUzI1NiJ9...']
       ↓ [1]
  'eyJhbGciOiJIUzI1NiJ9...'

หรือใช้ .startsWith() เช็คก่อน:
  if (!header.startsWith('Bearer ')) → 401
```

### 5. Array Methods ที่ใช้บ่อย

```text
Method               คืนค่า     ใช้ทำอะไรในโปรเจกต์
──────────────────   ────────   ─────────────────────────────────────
.map(fn)             array      แปลง rows จาก DB → format ที่ต้องการ
.filter(fn)          array      กรอง rows ตาม condition
.find(fn)            value      หา row แรกที่ตรง condition
.findIndex(fn)       number     หา index ของ row ที่ตรง condition
.some(fn)            boolean    มี element ไหนที่ผ่าน condition บ้าง?
.every(fn)           boolean    ทุก element ผ่าน condition ไหม?
.reduce(fn, init)    any        รวมคะแนน, สร้าง object จาก array
.forEach(fn)         undefined  วนลูปโดยไม่คืนค่า
.join(sep)           string     รวม array เป็น string (สร้าง CSV row)
.includes(value)     boolean    มีค่านี้ใน array ไหม? (เช็ค roles)
```

### 6. Map vs Filter vs Find — ความต่างที่สำคัญ

```text
rows = [
  { id: 1, username: 'c01', score: 85 },
  { id: 2, username: 'c02', score: 45 },
  { id: 3, username: 'c03', score: 92 },
]

.map()    → คืน array ใหม่ที่มีขนาดเท่าเดิม ทุก element ถูกแปลง
  rows.map(r => r.username)
  → ['c01', 'c02', 'c03']         ← 3 elements เหมือนเดิม

.filter() → คืน array ใหม่ที่มีเฉพาะ element ที่ผ่าน condition
  rows.filter(r => r.score >= 60)
  → [{ id:1, ... }, { id:3, ... }]  ← 2 elements

.find()   → คืน element เดียว (ไม่ใช่ array!) ตัวแรกที่ตรง condition
  rows.find(r => r.id === 2)
  → { id: 2, username: 'c02', score: 45 }  ← object เดียว
  rows.find(r => r.id === 99)
  → undefined                              ← ไม่พบ
```

### 7. Reduce — สร้างสิ่งที่ซับซ้อนจาก array

```text
reduce(fn, initialValue) คือ "พับ" array ให้เป็นค่าเดียว

ตัวอย่าง: รวมคะแนนทั้งหมด
rows.reduce((total, row) => total + row.score, 0)

ขั้นตอน:
  total=0,   row={ score:85 } → 0  + 85 = 85
  total=85,  row={ score:45 } → 85 + 45 = 130
  total=130, row={ score:92 } → 130+ 92 = 222
  → ผลลัพธ์: 222

ตัวอย่าง: สร้าง object จาก array
rows.reduce((acc, row) => {
  acc[row.id] = row.username
  return acc
}, {})
→ { 1: 'c01', 2: 'c02', 3: 'c03' }
```

### 8. Join — สร้าง CSV Row

```text
.join(separator) รวม array เป็น string โดยคั่นด้วย separator

ใช้จริงใน reportController.js สำหรับสร้าง CSV:

const headers = ['rank', 'username', 'total_score']
headers.join(',')
→ 'rank,username,total_score'

const row = [1, 'candidate01', 92.5]
row.join(',')
→ '1,candidate01,92.5'

const csvContent = [
  headers.join(','),
  ...rows.map(r => [r.rank, r.username, r.total_score].join(','))
].join('\n')
```

### 9. Chaining — ต่อ Method หลายตัว

```text
Array method หลายตัวสามารถ chain ต่อกันได้ เพราะคืน array ใหม่ทุกตัว:

rows
  .filter(r => r.is_confirmed)         ← กรองเฉพาะที่ confirm แล้ว
  .map(r => ({                         ← แปลง format
    rank:  r.rank,
    name:  r.username,
    score: r.total_score,
  }))
  .sort((a, b) => b.score - a.score)   ← เรียงคะแนนมากไปน้อย

⚠️ .forEach() ต่อ chain ไม่ได้ เพราะคืน undefined
```


## ⚠️ ข้อผิดพลาดที่มือใหม่มักทำ

```js
// ❌ ผิด — map แล้วลืมใช้ผลลัพธ์
rows.map(r => r.username)   // สร้าง array แต่ไม่เก็บไว้!

// ✅ ถูก
const names = rows.map(r => r.username)
```

```js
// ❌ ผิด — ใช้ find แล้วไม่เช็ค undefined
const user = rows.find(r => r.id === 999)
console.log(user.username)   // TypeError: Cannot read properties of undefined

// ✅ ถูก — เช็คก่อนเสมอ
const user = rows.find(r => r.id === 999)
if (!user) return res.status(404).json({ success: false, message: 'Not found' })
console.log(user.username)   // ปลอดภัย
```

```js
// ❌ ผิด — forEach แล้วพยายาม chain ต่อ
const names = rows.forEach(r => r.username).filter(...)
// TypeError: Cannot read properties of undefined (forEach returns undefined)

// ✅ ถูก — ถ้าต้องการ chain ใช้ map
const names = rows.map(r => r.username).filter(n => n !== '')
```

```js
// ❌ ผิด — reduce ไม่มี initialValue แล้ว array ว่าง
const total = [].reduce((sum, n) => sum + n)
// TypeError: Reduce of empty array with no initial value

// ✅ ถูก — ใส่ 0 เสมอ
const total = [].reduce((sum, n) => sum + n, 0)   // 0
```

---

## 💻 ตัวอย่างโค้ด (Code Implementation)

::: code-group
```js [01-string-methods.js]
// ── String Methods ──────────────────────────────

const username = '  Judge01  '
console.log(username.trim())               // 'Judge01'
console.log(username.trim().toLowerCase()) // 'judge01'

// ตรวจสอบ URL (pattern จาก submissionsController)
const isValidUrl = (url) => {
  if (typeof url !== 'string') return false
  const s = url.trim()
  return s.startsWith('http://') || s.startsWith('https://')
}

console.log(isValidUrl('http://192.168.1.10:3000'))  // true
console.log(isValidUrl('ftp://wrong.com'))            // false
console.log(isValidUrl(''))                           // false
console.log(isValidUrl(null))                         // false

// แยก JWT token ออกจาก Authorization header
const authHeader = 'Bearer eyJhbGciOiJIUzI1NiJ9.payload.sig'
const token = authHeader.startsWith('Bearer ')
  ? authHeader.split(' ')[1]
  : null

console.log(token)  // 'eyJhbGciOiJIUzI1NiJ9.payload.sig'

// สร้าง CSV header
const fields = ['id', 'username', 'total_score', 'rank']
console.log(fields.join(','))  // 'id,username,total_score,rank'
```

```js [02-array-methods.js]
// ── Array Methods ────────────────────────────────

const rows = [
  { id: 1, username: 'candidate01', total_score: 85.5, is_confirmed: true },
  { id: 2, username: 'candidate02', total_score: 45.0, is_confirmed: false },
  { id: 3, username: 'candidate03', total_score: 92.0, is_confirmed: true },
  { id: 4, username: 'candidate04', total_score: 60.5, is_confirmed: true },
]

// map — แปลง format ส่งไปหา client
const formatted = rows.map(r => ({
  id:       r.id,
  username: r.username,
  score:    r.total_score,
}))
console.log(formatted)

// filter — เอาเฉพาะที่ confirm แล้ว
const confirmed = rows.filter(r => r.is_confirmed)
console.log(confirmed.length)  // 3

// find — หา candidate คนเดียวจาก id
const target = rows.find(r => r.id === 2)
console.log(target?.username)  // 'candidate02'

// some / every
console.log(rows.some(r => r.total_score >= 90))   // true
console.log(rows.every(r => r.total_score >= 40))  // true

// reduce — รวมคะแนน
const totalAll = rows.reduce((sum, r) => sum + r.total_score, 0)
console.log(totalAll)               // 283
console.log((totalAll / rows.length).toFixed(2))  // '70.75'
```

```js [03-csv-builder.js]
// ── สร้าง CSV จาก rows (pattern จาก reportController) ──

const results = [
  { rank: 1, username: 'candidate03', frontend_score: 22, backend_score: 38, total_score: 92.0 },
  { rank: 2, username: 'candidate01', frontend_score: 18, backend_score: 35, total_score: 85.5 },
  { rank: 3, username: 'candidate04', frontend_score: 15, backend_score: 30, total_score: 60.5 },
]

const headers = ['rank', 'username', 'frontend_score', 'backend_score', 'total_score']

const csvRows = results.map(r =>
  [r.rank, r.username, r.frontend_score, r.backend_score, r.total_score].join(',')
)

const csv = [headers.join(','), ...csvRows].join('\n')
console.log(csv)
```
:::

**Expected Output:**
```
Judge01
judge01
true
false
false
false
eyJhbGciOiJIUzI1NiJ9.payload.sig
id,username,total_score,rank
[
  { id: 1, username: 'candidate01', score: 85.5 },
  { id: 2, username: 'candidate02', score: 45 },
  { id: 3, username: 'candidate03', score: 92 },
  { id: 4, username: 'candidate04', score: 60.5 }
]
3
candidate02
true
true
283
70.75
rank,username,frontend_score,backend_score,total_score
1,candidate03,22,38,92
2,candidate01,18,35,85.5
3,candidate04,15,30,60.5
```

## 🎯 โจทย์ฝึกปฏิบัติเสริมความเข้าใจ (Mini Exercise)

**โจทย์ที่ 1:** กำหนด array ของ submission ดังนี้:

```js
const submissions = [
  { id: 1, candidateId: 1, status: 'checked',  frontendUrl: 'http://192.168.1.10:3000' },
  { id: 2, candidateId: 2, status: 'pending',  frontendUrl: 'ftp://wrong.com' },
  { id: 3, candidateId: 3, status: 'checking', frontendUrl: 'https://192.168.1.12:3000' },
  { id: 4, candidateId: 4, status: 'checked',  frontendUrl: '' },
]
```

ให้เขียนโค้ดที่:
1. หา submission ทั้งหมดที่มี `status === 'checked'`
2. กรอง submissions ที่ `frontendUrl` ผ่าน `isValidUrl()` (เขียน isValidUrl เองด้วย)
3. แปลง submissions ทั้งหมดให้เป็น array ของ `candidateId` เท่านั้น
4. เช็คว่ามี submission ที่ยัง `pending` อยู่ไหม (คืน boolean)

::: details 💡 คำใบ้ (Hint)
- ข้อ 1 ต้องการหลาย element → `filter` ไม่ใช่ `find`
- ข้อ 2 ใช้ `filter` ร่วมกับ `isValidUrl`
- ข้อ 3 ต้องการแค่ field เดียว → `map`
- ข้อ 4 ถามว่า "มีอย่างน้อย 1 ตัว" → `some`
:::

**โจทย์ที่ 2:** กำหนด string จาก Authorization header ดังนี้:

```js
const header1 = 'Bearer abc123token'
const header2 = 'Basic wrongformat'
const header3 = ''
```

ให้เขียนฟังก์ชัน `extractToken(header)` ที่:
- ถ้า header ขึ้นต้นด้วย `'Bearer '` → คืน token ส่วนที่เหลือ
- ถ้าไม่ใช่ → คืน `null`

ทดสอบกับทั้ง 3 ค่าด้านบน

::: details 💡 คำใบ้ (Hint)
- ใช้ `.startsWith('Bearer ')` เช็คก่อน
- ใช้ `.split(' ')[1]` หรือ `.slice(7)` ดึง token ออกมา
:::

## 🔥 Challenge (โจทย์ท้าทาย!)

**โจทย์:** สร้างฟังก์ชัน `buildCsv(rows, fields)` ที่รับ:
- `rows` — array of objects
- `fields` — array ของ field names ที่ต้องการ export

แล้วคืน CSV string ที่มี header row และ data rows

ทดสอบด้วย:
```js
const data = [
  { id: 1, username: 'candidate01', total_score: 85.5, rank: 2 },
  { id: 2, username: 'candidate02', total_score: 92.0, rank: 1 },
]

console.log(buildCsv(data, ['rank', 'username', 'total_score']))
```

Expected Output:
```
rank,username,total_score
2,candidate01,85.5
1,candidate02,92
```

## 🗣️ ทบทวน (Review)

::: details ❓ คำถามที่ 1: map กับ forEach ต่างกันอย่างไร?
**คำถาม:** สองโค้ดด้านล่างต่างกันอย่างไร? และควรใช้ตัวไหนเมื่อไร?

```js
// A
const names = rows.map(r => r.username)

// B
rows.forEach(r => console.log(r.username))
```

**แนวคำตอบ:** `map` คืน array ใหม่ — ใช้เมื่อต้องการ **แปลงข้อมูล** และเก็บผลไว้ใช้ต่อ

`forEach` คืน `undefined` — ใช้เมื่อต้องการ **ทำบางอย่าง** กับแต่ละ element โดยไม่สนใจผลลัพธ์ เช่น log หรือ side effect อื่นๆ

ดังนั้น `forEach` ต่อ `.filter()` ไม่ได้เพราะคืน `undefined` — ถ้าต้องการ chain ต้องใช้ `map`
:::

::: details ❓ คำถามที่ 2: ทำไม reduce ต้องมี initialValue?
**คำถาม:** โค้ดนี้จะได้ผลต่างกันไหม?

```js
const nums = [1, 2, 3, 4]

// A — มี initialValue
nums.reduce((sum, n) => sum + n, 0)

// B — ไม่มี initialValue
nums.reduce((sum, n) => sum + n)
```

**แนวคำตอบ:** ผลลัพธ์เหมือนกัน (`10`) แต่ถ้า array ว่าง:
- แบบ A คืน `0` (initialValue)
- แบบ B โยน `TypeError: Reduce of empty array with no initial value`

ในโปรเจกต์นี้ rows จาก DB อาจว่างได้ — ใส่ `0` เสมอเพื่อป้องกัน error
:::

::: details ❓ คำถามที่ 3: ทำไม find() ถึงปลอดภัยกว่า rows[0]?
**คำถาม:** ทั้งสองโค้ดด้านล่างต่างกันอย่างไร?

```js
// A
const user = rows.find(r => r.id === targetId)

// B
const user = rows[0]
```

**แนวคำตอบ:** แบบ B สมมติว่า row แรกเสมอคือของที่ต้องการ — ถ้า query ไม่ได้ filter ด้วย `WHERE id = ?` ก็จะได้ user ผิดคน

แบบ A เช็ค condition จาก `id` โดยตรง — ถ้าไม่พบคืน `undefined` แทนที่จะเป็น row ผิด

ในโปรเจกต์นี้ `pool.execute('SELECT ... WHERE id = ?', [id])` filter ใน SQL แล้ว ดังนั้นใช้ `rows[0]` ได้ แต่ถ้า query ไม่ได้ filter ต้องใช้ `find`
:::

## 📚 แหล่งอ้างอิง

| หัวข้อ | แหล่งอ้างอิง |
|--------|-------------|
| String methods ทั้งหมด | [MDN — String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) |
| `Array.prototype.map()` | [MDN — map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) |
| `Array.prototype.filter()` | [MDN — filter()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) |
| `Array.prototype.find()` | [MDN — find()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find) |
| `Array.prototype.reduce()` | [MDN — reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) |
| `Array.prototype.some()` | [MDN — some()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some) |
| `Array.prototype.join()` | [MDN — join()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join) |
