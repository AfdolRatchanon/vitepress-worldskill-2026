# Variables & Data Types

> 💡 **เป้าหมาย:** เข้าใจความแตกต่างระหว่าง `const` และ `let` และรู้จักชนิดข้อมูลพื้นฐานใน JavaScript ที่ใช้ในทุกบรรทัดของ backend — เป็นรากฐานที่ขาดไม่ได้ก่อนเขียน controller หรือ middleware ใดๆ


## 📖 ทฤษฎีและแนวคิด (Theory & Concepts)

### 1. const, let, var — อะไรคืออะไร?

JavaScript มีคำสั่งประกาศตัวแปร 3 แบบ แต่ในโปรเจกต์นี้จะใช้แค่ 2 แบบ คือ **`const`** และ **`let`**

| คำสั่ง | เปลี่ยนค่าได้? | Scope | ใช้ใน project นี้? |
|--------|--------------|-------|-------------------|
| `const` | ❌ ไม่ได้ | Block | ✅ ส่วนใหญ่ |
| `let` | ✅ ได้ | Block | ✅ บางกรณี |
| `var` | ✅ ได้ | Function | ❌ ห้ามใช้ |

> **กฎง่ายๆ:** ใช้ `const` เสมอ ถ้าจำเป็นต้องเปลี่ยนค่าค่อยเปลี่ยนเป็น `let`


### Block Scope คืออะไร?

"Block" คือโค้ดที่อยู่ในวงเล็บปีกกา `{ }` เช่น if, for, function — ตัวแปรที่ประกาศด้วย `const` หรือ `let` จะ "มีชีวิต" แค่ภายใน block นั้น

```text
+--------------------------------------------------+
|  function login(req, res) {          ← Block A   |
|                                                  |
|    const username = req.body.username            |
|    // username ใช้ได้ทั้ง Block A               |
|                                                  |
|    if (!username) {                  ← Block B   |
|      const msg = 'required'                      |
|      // msg ใช้ได้แค่ใน Block B                 |
|    }                                             |
|                                                  |
|    // console.log(msg) ← ERROR! msg ตายแล้ว     |
|  }                                               |
+--------------------------------------------------+
```

### 2. ชนิดข้อมูลใน JavaScript (Data Types)

JavaScript มีชนิดข้อมูล 2 กลุ่มหลัก:

```text
JavaScript Data Types
│
├── Primitive (ค่าเดียว, ไม่เปลี่ยนแปลงโดยตรง)
│   ├── string    → "judge01", 'open', `Bearer ${token}`
│   ├── number    → 1, 25.5, 0, -1
│   ├── boolean   → true, false
│   ├── null      → ไม่มีค่า (ตั้งใจ)
│   └── undefined → ยังไม่มีค่า (ไม่ได้ตั้งใจ)
│
└── Complex (เก็บได้หลายค่า)
    ├── object    → { id: 1, role: 'judge', username: 'judge01' }
    └── array     → [{ id:1, ... }, { id:2, ... }]  ← rows จาก DB
```

### 3. ชนิดข้อมูลที่ใช้ในโปรเจกต์นี้

| ชนิด | ตัวอย่างในโปรเจกต์ | ตัวแปร/ค่า |
|------|-------------------|-----------|
| `string` | `'open'`, `'closed'`, `'candidate'` | status, role, username |
| `number` | `1`, `25.5`, `90` | id, score, duration_minutes |
| `boolean` | `true`, `false` | is_confirmed (จาก DB จะเป็น 0/1) |
| `null` | `null` | ไม่พบข้อมูล → `rows[0] \|\| null` |
| `undefined` | `undefined` | query param ที่ไม่ส่งมา |
| `object` | `{ id: 1, username: 'judge01', role: 'judge' }` | user object, session object |
| `array` | `[{ id:1, ... }, { id:2, ... }]` | rows จาก `pool.execute()` |

### 4. typeof — ตรวจสอบชนิดข้อมูล

`typeof` คืนค่าเป็น string บอกชนิดของตัวแปร

```text
ข้อควรระวังของ typeof:

typeof "hello"     → "string"    ✓
typeof 42          → "number"    ✓
typeof true        → "boolean"   ✓
typeof undefined   → "undefined" ✓
typeof null        → "object"    ← ⚠️ Bug เก่าของ JS! null ไม่ใช่ object
typeof {}          → "object"    ✓
typeof []          → "object"    ← ⚠️ array ก็เป็น object ด้วย!
typeof function(){} → "function" ✓
```

### 5. null vs undefined — ต่างกันอย่างไร?

```text
null      = "ไม่มีค่า" แบบ ตั้งใจ
           เช่น: ไม่พบ user ใน DB → return null

undefined = "ไม่มีค่า" แบบ ไม่ได้ตั้งใจ
           เช่น: ไม่ส่ง query param มา → req.query.session_id เป็น undefined
```

จากโค้ดจริงใน `statisticsController.js`:
```js
// session_id อาจเป็น undefined ถ้า client ไม่ส่งมา
const { format = 'json', session_id } = req.query
//                         ↑ undefined ถ้าไม่ส่งมา

// rows[0] คือ object ถ้าพบ, หรือ undefined ถ้าไม่พบ
// || null แปลง undefined → null ให้ชัดเจนกว่า
return rows[0] || null
```

---

## 💻 ตัวอย่างโค้ด (Code Implementation)

::: code-group
```js [01-const-let.js]
// ✅ const — ใช้เมื่อไม่ต้องการเปลี่ยนค่า (ใช้บ่อยที่สุด)
const username = 'judge01'
const role     = 'judge'
const id       = 1

// ❌ จะ error ถ้าพยายามเปลี่ยนค่า const
// username = 'manager01'  → TypeError: Assignment to constant variable.

// ✅ object ที่ประกาศด้วย const — เปลี่ยน property ได้ แต่เปลี่ยน reference ไม่ได้
const user = { id: 1, role: 'judge' }
user.role = 'manager'   // ✅ ได้ — เปลี่ยน property
// user = { id: 2 }     // ❌ ไม่ได้ — เปลี่ยน reference

console.log(user)

// ✅ let — ใช้เมื่อต้องการเปลี่ยนค่า
let status = 'waiting'
status = 'open'    // ✅ ได้
status = 'closed'  // ✅ ได้

console.log(status)
```

```js [02-data-types.js]
// string
const name     = 'WorldSkill'
const greeting = `Hello, ${name}!`   // template literal
const protocol = 'http:'

// number — ทั้ง integer และ decimal ใช้ชนิดเดียวกัน
const userId       = 1
const frontendScore = 18.5
const totalScore   = 58.75

// boolean
const isConfirmed  = false
const isOpen       = true

// null — ตั้งใจให้ว่าง
const result = null   // ยังไม่มีผลการตรวจ

// undefined — ยังไม่ได้กำหนดค่า
let sessionId         // undefined
console.log(sessionId)

// object — เหมือน row ที่ได้จาก DB
const session = {
  id:               1,
  status:           'open',
  duration_minutes: 90,
  opened_at:        '2026-05-06T09:00:00',
}

// array — เหมือน rows ที่ได้จาก pool.execute()
const rows = [
  { id: 1, username: 'candidate01', role: 'candidate' },
  { id: 2, username: 'candidate02', role: 'candidate' },
]

console.log(typeof name)       // "string"
console.log(typeof userId)     // "number"
console.log(typeof isOpen)     // "boolean"
console.log(typeof result)     // "object"  ← null bug!
console.log(typeof sessionId)  // "undefined"
console.log(typeof session)    // "object"
console.log(typeof rows)       // "object"  ← array ก็เป็น object
console.log(Array.isArray(rows)) // true ← วิธีเช็ค array ที่ถูกต้อง
```

```js [03-project-usage.js]
// ตัวอย่างการใช้งานจริงใน backend

// จาก authController.js — ดึงค่าจาก request
const { username, password } = req.body
// username และ password เป็น string

// จาก submissionsController.js — ตรวจสอบก่อนใช้งาน
if (!frontend_url || !backend_url) {
  // !undefined → true, !'' → true, !'http://...' → false
  return res.status(400).json({ success: false, message: 'Both URLs are required' })
}

// จาก statisticsController.js — ค่า default
const sessionId = session?.id ?? 0
// session.id เป็น number, ?? 0 คือถ้าไม่มีให้ใช้ 0

// จาก paginate.js — แปลงชนิดข้อมูล
const page  = Math.max(1, parseInt(req.query.page) || 1)
// req.query.page เป็น string! ต้องแปลงเป็น number ด้วย parseInt
```
:::

**Expected Output:**
```
{ id: 1, role: 'manager' }
closed
undefined
string
number
boolean
object
undefined
object
object
true
```

## 🎯 โจทย์ฝึกปฏิบัติเสริมความเข้าใจ (Mini Exercise)

**โจทย์ที่ 1:** เขียนโปรแกรมที่สร้างตัวแปรแทนข้อมูลของ session หนึ่งรอบ ให้มีครบทุกชนิดข้อมูล ดังนี้:
- `sessionId` — เลขที่ session (number)
- `status` — สถานะ session (string)
- `isActive` — เปิดอยู่หรือเปล่า (boolean)
- `closedAt` — เวลาปิด ถ้ายังไม่ปิดให้เป็น null
- `candidates` — array ของชื่อ candidates อย่างน้อย 3 คน

แล้ว `console.log` ทุกตัวแปรพร้อม `typeof` ของแต่ละตัว

---

**โจทย์ที่ 2:** โค้ดด้านล่างมีข้อผิดพลาด 3 จุด ให้หาและแก้ไขให้ถูกต้อง:

```js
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

::: details 💡 คำใบ้ (Hint)
- `var` ควรเปลี่ยนเป็นอะไร?
- `const` เปลี่ยนค่าได้ไหม?
- `score` ที่ยังไม่มีค่าจะเป็นชนิดอะไร และบวกกับ number จะได้อะไร?
- `typeof null` คืนค่าอะไร? (ดูตารางด้านบน)
:::

## 🔥 Challenge (โจทย์ท้าทาย!)

**โจทย์:** โดย **ห้าม** เลื่อนกลับไปดูโค้ดตัวอย่างด้านบน ให้เขียนโปรแกรมจากความจำโดย:

1. สร้าง object ชื่อ `submission` ที่มี properties: `id`, `candidateId`, `frontendUrl`, `backendUrl`, `status` (ค่าเริ่มต้น `'pending'`)
2. เปลี่ยน `status` ของ submission เป็น `'checking'` (คิดก่อนว่าต้องใช้ `const` หรือ `let`?)
3. สร้าง array ชื่อ `allSubmissions` และใส่ object `submission` ที่สร้างไว้เข้าไป
4. `console.log` ว่า `allSubmissions` เป็น array จริงหรือไม่ (ใช้วิธีที่ถูกต้อง ไม่ใช่ `typeof`)


## 🗣️ ทบทวน (Review)

::: details ❓ คำถามที่ 1: ทำไมไม่ใช้ var?
**คำถาม:** โค้ดด้านล่างนี้จะได้ผลลัพธ์อะไร และทำไม `const`/`let` จึงดีกว่า?

```js
var x = 1
if (true) {
  var x = 2   // var ไม่มี block scope!
}
console.log(x)
```

**แนวคำตอบ:** ได้ `2` เพราะ `var` ใช้ function scope ไม่ใช่ block scope — `x` ตัวใน `if` คือตัวเดียวกับ `x` ข้างนอก ทำให้ค่าถูกเขียนทับโดยไม่ตั้งใจ

ถ้าใช้ `let` หรือ `const` จะได้ `1` เพราะ `x` ใน `if` เป็นคนละตัวกัน
:::

::: details ❓ คำถามที่ 2: const กับ object
**คำถาม:** โค้ดด้านล่างนี้บรรทัดไหน error? ทำไม?

```js
const session = { status: 'waiting' }
session.status = 'open'        // A
session = { status: 'closed' } // B
```

**แนวคำตอบ:** บรรทัด **B** error เพราะ `const` ห้ามเปลี่ยน reference (ชี้ไปหา object ใหม่)
แต่บรรทัด **A** ไม่ error เพราะแค่เปลี่ยน property ของ object เดิม — object ยัง "อยู่ที่เดิม" ในหน่วยความจำ
:::

::: details ❓ คำถามที่ 3: เช็ค array อย่างไรให้ถูกต้อง?
**คำถาม:** ทำไม `typeof rows === 'array'` ถึงไม่ได้ผล?

**แนวคำตอบ:** เพราะ `typeof` คืน `'object'` สำหรับทั้ง array และ object ธรรมดา — วิธีที่ถูกต้องคือใช้ `Array.isArray(rows)` ซึ่งคืน `true` เฉพาะเมื่อเป็น array เท่านั้น

ในโปรเจกต์นี้ `pool.execute()` คืน array เสมอ จึงไม่จำเป็นต้องเช็ค แต่ควรรู้ไว้
:::

## 📚 แหล่งอ้างอิง

| หัวข้อ | แหล่งอ้างอิง |
|--------|-------------|
| `const` | [MDN — const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const) |
| `let` | [MDN — let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let) |
| `var` | [MDN — var](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var) |
| JavaScript Data Types | [MDN — JavaScript data types and data structures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures) |
| `typeof` | [MDN — typeof](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof) |
| `null` | [MDN — null](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null) |
| `undefined` | [MDN — undefined](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined) |
| `Array.isArray()` | [MDN — Array.isArray()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray) |
