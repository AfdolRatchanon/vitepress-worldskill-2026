# เฉลย: Variables & Data Types

> ⚠️ **คำเตือน:** พยายามทำโจทย์ด้วยตัวเองให้ครบก่อนที่จะเปิดดูเฉลย — การอ่านเฉลยโดยไม่ลองทำเองจะไม่ช่วยให้จำได้ในวันสอบจริง

## เฉลย Mini Exercise โจทย์ที่ 1

**โจทย์:** สร้างตัวแปรแทนข้อมูล session ให้ครบทุกชนิดข้อมูล

```js
// ✅ เฉลย
const sessionId = 3              // number
const status    = 'open'         // string
const isActive  = true           // boolean
const closedAt  = null           // null (ยังไม่ปิด = ตั้งใจให้ว่าง)
const candidates = [             // array (ซึ่งเป็น object ชนิดหนึ่ง)
  'candidate01',
  'candidate02',
  'candidate03',
]

console.log(sessionId, typeof sessionId)     // 3 "number"
console.log(status,    typeof status)        // open "string"
console.log(isActive,  typeof isActive)      // true "boolean"
console.log(closedAt,  typeof closedAt)      // null "object"  ← null bug!
console.log(candidates, typeof candidates)   // [...] "object"
```

**Expected Output:**
```
3 'number'
open 'string'
true 'boolean'
null 'object'
[ 'candidate01', 'candidate02', 'candidate03' ] 'object'
```

**อธิบาย:**
- `closedAt = null` ใช้ `null` ไม่ใช่ `undefined` เพราะเรา **ตั้งใจ** ให้ว่าง (session ยังไม่ปิด)
- `typeof null` คืน `'object'` เป็น bug เก่าของ JavaScript ที่ยังคงไว้เพื่อ backward compatibility
- `typeof candidates` คืน `'object'` เพราะ array เป็น object — ใช้ `Array.isArray(candidates)` ถ้าต้องการเช็คว่าเป็น array จริงๆ

---

## เฉลย Mini Exercise โจทย์ที่ 2

**โจทย์:** หาและแก้ไขข้อผิดพลาด 3 จุด

```js
// โค้ดที่มีข้อผิดพลาด:
var userId = 5
const username = 'candidate01'
username = 'candidate02'
let score
console.log(score + 10)
const result = null
if (typeof result === 'null') {
  console.log('ไม่มีผล')
}
```

**Bug ที่ 1 — บรรทัด 1: ใช้ `var`**
```js
// ❌ ผิด
var userId = 5

// ✅ ถูก — ใช้ const เพราะไม่มีการเปลี่ยนค่า
const userId = 5
```
**เหตุผล:** `var` มี function scope และถูก hoist ทำให้เกิด bug ที่แก้ยาก — ใช้ `const` หรือ `let` เสมอ

---

**Bug ที่ 2 — บรรทัด 2-3: `const` แต่พยายาม reassign**
```js
// ❌ ผิด — TypeError: Assignment to constant variable
const username = 'candidate01'
username = 'candidate02'

// ✅ ถูก — ถ้าต้องการเปลี่ยนค่า ต้องใช้ let
let username = 'candidate01'
username = 'candidate02'   // ✅
```
**เหตุผล:** `const` ห้าม reassign (ชี้ไปหาค่าใหม่) — ถ้าต้องการเปลี่ยนค่า ต้องประกาศด้วย `let`

---

**Bug ที่ 3 — บรรทัด 4-5: `undefined + 10`**
```js
// ❌ ผิด — score เป็น undefined → undefined + 10 = NaN (Not a Number)
let score
console.log(score + 10)   // NaN

// ✅ ถูก — กำหนดค่าเริ่มต้น
let score = 0
console.log(score + 10)   // 10

// หรือถ้าต้องการให้ยังไม่มีค่า ต้องเช็คก่อนใช้
let score
if (score !== undefined) {
  console.log(score + 10)
}
```
**เหตุผล:** ตัวแปรที่ประกาศแต่ไม่ได้กำหนดค่าจะเป็น `undefined` และ `undefined + 10` ได้ `NaN`

---

**Bug ที่ 4 — บรรทัด 7: `typeof null === 'null'`**
```js
// ❌ ผิด — typeof null คืน 'object' ไม่ใช่ 'null' → เงื่อนไขไม่มีวันเป็น true!
const result = null
if (typeof result === 'null') {   // false เสมอ!
  console.log('ไม่มีผล')
}

// ✅ ถูก — เช็ค null ตรงๆ
if (result === null) {
  console.log('ไม่มีผล')   // ✅ แสดงผล
}

// หรือใช้ nullish check
if (result == null) {   // == จะ match ทั้ง null และ undefined
  console.log('ไม่มีผล')
}
```
**เหตุผล:** `typeof null` คืน `'object'` เป็น bug ของ JavaScript — การเช็ค null ที่ถูกต้องคือใช้ `=== null`

> 💡 **สังเกต:** โจทย์บอกว่ามี 3 จุด แต่จริงๆ มี 4 จุด — ฝึกสังเกตโค้ดให้ละเอียด!

## เฉลย Challenge

**โจทย์:** สร้าง `submission` object, เปลี่ยน status, ใส่ array, เช็ค Array.isArray

```js
// ✅ เฉลย

// [1] สร้าง submission object ด้วย const
//     เพราะเราจะเปลี่ยนแค่ property ไม่ได้เปลี่ยน reference
const submission = {
  id:          1,
  candidateId: 3,
  frontendUrl: 'http://192.168.1.10:3000',
  backendUrl:  'http://192.168.1.10:8080',
  status:      'pending',
}

// [2] เปลี่ยน status — const + object property เปลี่ยนได้
submission.status = 'checking'

// [3] สร้าง array และใส่ submission เข้าไป
const allSubmissions = [submission]

// [4] เช็คว่าเป็น array ด้วย Array.isArray (ไม่ใช่ typeof!)
console.log(Array.isArray(allSubmissions))   // true
console.log(allSubmissions)
```

**Expected Output:**
```
true
[
  {
    id: 1,
    candidateId: 3,
    frontendUrl: 'http://192.168.1.10:3000',
    backendUrl: 'http://192.168.1.10:8080',
    status: 'checking'
  }
]
```

**อธิบาย:**
- `const submission` ใช้ `const` ได้เพราะไม่ได้ชี้ไป object ใหม่ — แค่เปลี่ยน property
- `submission.status = 'checking'` ทำได้กับ `const` เพราะ object ยัง "อยู่ที่เดิม" ในหน่วยความจำ
- `Array.isArray()` คือวิธีเดียวที่เชื่อถือได้สำหรับเช็ค array — `typeof` คืน `'object'` เหมือนกันทั้ง array และ plain object
