# Functions & Arrow Functions

> 💡 **เป้าหมาย:** เข้าใจการเขียนฟังก์ชันทั้งแบบ `function` และ arrow function (`=>`) รู้ว่าแต่ละแบบใช้เมื่อไร — เพราะ controller และ middleware ทุกตัวในโปรเจกต์นี้คือฟังก์ชัน


## 📖 ทฤษฎีและแนวคิด (Theory & Concepts)

### 1. ฟังก์ชันใน JavaScript มีกี่แบบ?

```text
JavaScript Functions
│
├── Function Declaration  → function name() { }
│     hoisted ขึ้นไปด้านบน — เรียกก่อนประกาศได้
│
├── Function Expression  → const name = function() { }
│     ไม่ hoist — เรียกก่อนประกาศไม่ได้
│
└── Arrow Function       → const name = () => { }
      ไม่ hoist, ไม่มี this ของตัวเอง
      ใช้บ่อยที่สุดใน callback และ middleware
```

ในโปรเจกต์นี้ใช้หลักๆ 2 แบบ:
- **Arrow Function** — ใน controller, callback ของ `pool.execute()`, middleware
- **Function Declaration/Expression** — ใน utility function ระดับ module

### 2. Arrow Function — Syntax

```text
แบบเต็ม (มีหลาย statement):
const fn = (a, b) => {
  const result = a + b
  return result
}

แบบ implicit return (1 expression):
const fn = (a, b) => a + b

แบบ parameter เดียว (ไม่ต้องมีวงเล็บ):
const double = n => n * 2

แบบไม่มี parameter:
const greet = () => 'Hello'
```

### 3. Parameter และ Default Value

```text
Default parameter — ค่าที่ใช้เมื่อไม่ได้ส่ง argument มา:

const greet = (name = 'Guest') => `Hello, ${name}!`
greet('judge01')   → "Hello, judge01!"
greet()            → "Hello, Guest!"

ใช้ใน paginate.js:
const parsePagination = (query, defaultLimit = 20) => { ... }
```

### 4. Rest Parameters และ Arguments

```text
Rest parameter (...args) — รับ argument ที่เหลือเป็น array:
const sum = (...nums) => nums.reduce((a, b) => a + b, 0)
sum(1, 2, 3, 4)   → 10

ต่างจาก arguments object (ใช้ได้แค่ใน regular function):
function old() { console.log(arguments) }   // ✅
const arrow = () => { console.log(arguments) }  // ❌ ReferenceError
```

### 5. ฟังก์ชัน vs Arrow Function — ความต่างหลัก

```text
┌──────────────────────────────────────────────────────┐
│  สิ่งที่ต่างกัน          Function     Arrow Function  │
│  ─────────────────────  ──────────  ────────────────  │
│  this binding           มี this      ไม่มี this       │
│  arguments object       มี           ไม่มี            │
│  ใช้เป็น constructor    ได้           ไม่ได้           │
│  Hoisting               ได้ (decl.)  ไม่ได้           │
└──────────────────────────────────────────────────────┘

ในโปรเจกต์นี้:
- ไม่ใช้ class → ไม่สนเรื่อง this
- ใช้ arrow function ใน callback เสมอ
- Express middleware → arrow function ปกติ
```

### 6. Express Controller Pattern

ทุก controller function ในโปรเจกต์รับ `(req, res)` เป็น parameter:

```text
Request Object (req):
  req.body        ← ข้อมูลจาก POST/PUT body (JSON)
  req.params.id   ← :id จาก URL path
  req.query.page  ← ?page=1 จาก URL query string
  req.user        ← ข้อมูล user จาก JWT (ใส่โดย authenticate middleware)

Response Object (res):
  res.json({ ... })           ← ส่ง JSON response
  res.status(404).json({...}) ← พร้อม HTTP status code
```

---

## 💻 ตัวอย่างโค้ด (Code Implementation)

::: code-group
```js [01-function-basics.js]
// Function Declaration — hoist ขึ้นด้านบน เรียกก่อนประกาศได้
function add(a, b) {
  return a + b
}

// Function Expression — ไม่ hoist
const multiply = function(a, b) {
  return a * b
}

// Arrow Function — รูปแบบที่ใช้บ่อยที่สุด
const subtract = (a, b) => a - b

// Arrow Function แบบหลาย statement
const divide = (a, b) => {
  if (b === 0) return null
  return a / b
}

console.log(add(3, 4))         // 7
console.log(multiply(3, 4))    // 12
console.log(subtract(10, 4))   // 6
console.log(divide(10, 0))     // null
console.log(divide(10, 2))     // 5
```

```js [02-default-rest.js]
// Default parameter
const createSession = (duration = 90, status = 'waiting') => ({
  status,
  duration_minutes: duration,
  opened_at: null,
})

console.log(createSession())          // { status: 'waiting', duration_minutes: 90, opened_at: null }
console.log(createSession(60))        // { status: 'waiting', duration_minutes: 60, opened_at: null }
console.log(createSession(45, 'open')) // { status: 'open', duration_minutes: 45, opened_at: null }

// Rest parameter
const sumScores = (...scores) => scores.reduce((total, s) => total + s, 0)

console.log(sumScores(18.5, 35, 5))   // 58.5
console.log(sumScores(20, 40))         // 60
```

```js [03-controller-pattern.js]
// รูปแบบ controller จริงในโปรเจกต์

// ตัวอย่าง: authController.js
const login = async (req, res) => {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required',
      meta: {},
    })
  }

  // ... logic ...
  // res.json({ success: true, data: { token, user }, meta: {} })
}

// ตัวอย่าง: middleware pattern
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader) {
    return res.status(401).json({ success: false, message: 'No token', meta: {} })
  }
  // ... verify token ...
  next()
}

// ตัวอย่าง: callback ใน pool.execute
const getUsers = async (req, res) => {
  const [rows] = await pool.execute('SELECT id, username FROM users')
  // rows เป็น array ของ object
  res.json({ success: true, data: rows, meta: {} })
}

module.exports = { login, authenticate, getUsers }
```
:::

**Expected Output:**
```
7
12
6
null
5
{ status: 'waiting', duration_minutes: 90, opened_at: null }
{ status: 'waiting', duration_minutes: 60, opened_at: null }
{ status: 'open', duration_minutes: 45, opened_at: null }
58.5
60
```

## 🎯 โจทย์ฝึกปฏิบัติเสริมความเข้าใจ (Mini Exercise)

**โจทย์ที่ 1:** เขียนฟังก์ชันต่อไปนี้ด้วย arrow function:
1. `isValidScore(score)` — คืน `true` ถ้า score เป็น number และอยู่ระหว่าง 0–100
2. `formatName(first, last = '')` — คืน string รูปแบบ `"first last"` (ตัด space ถ้า last ว่าง)
3. `calcTotal(...scores)` — รับ score กี่ตัวก็ได้ แล้วคืนผลรวม

ทดสอบด้วย:
```js
console.log(isValidScore(85))      // true
console.log(isValidScore(-5))      // false
console.log(isValidScore('hi'))    // false
console.log(formatName('John', 'Doe'))  // "John Doe"
console.log(formatName('Alice'))        // "Alice"
console.log(calcTotal(18.5, 35, 5))    // 58.5
```

---

**โจทย์ที่ 2:** โค้ดด้านล่างมีข้อผิดพลาด ให้หาและแก้ไข:

```js
const getCandidate = (id, role = 'candidate') {
  return { id, role }
}

const double = n => { n * 2 }

console.log(getCandidate(1))
console.log(double(5))
```

::: details 💡 คำใบ้ (Hint)
- Arrow function ใช้สัญลักษณ์อะไรแทน `{` หลัง parameter list?
- Arrow function แบบ `{ }` จะ return ค่าอัตโนมัติได้ไหม?
:::

## 🔥 Challenge (โจทย์ท้าทาย!)

**โจทย์:** เขียน utility function ชื่อ `buildResponse` ที่ใช้จริงใน backend:

1. สร้าง `buildResponse(success, data = null, message = '', meta = {})` — คืน object ตาม format `{ success, data, message, meta }`
2. สร้าง `buildError(message, statusCode = 400)` — คืน object `{ statusCode, body: buildResponse(false, null, message) }`
3. ทดสอบด้วย:
```js
console.log(buildResponse(true, { id: 1, username: 'judge01' }))
console.log(buildResponse(false, null, 'Unauthorized'))
console.log(buildError('Not found', 404))
```

Expected Output:
```js
{ success: true, data: { id: 1, username: 'judge01' }, message: '', meta: {} }
{ success: false, data: null, message: 'Unauthorized', meta: {} }
{ statusCode: 404, body: { success: false, data: null, message: 'Not found', meta: {} } }
```

## 🗣️ ทบทวน (Review)

::: details ❓ คำถามที่ 1: เมื่อไรควรใช้ arrow function แทน regular function?
**คำถาม:** ถ้าต้องเขียน controller function ควรใช้ arrow function หรือ function declaration?

**แนวคำตอบ:** ในโปรเจกต์นี้ใช้ arrow function เสมอสำหรับ controller และ middleware เพราะ:
- ไม่ต้องการ `this` binding (Express ไม่ใช้ `this`)
- Syntax กระชับกว่า
- Consistent กับ callback ของ `pool.execute()` และ middleware chain

`function declaration` ใช้เฉพาะกรณีที่ต้องการ hoisting (เรียกก่อนประกาศ) ซึ่งในโปรเจกต์นี้แทบไม่จำเป็น
:::

::: details ❓ คำถามที่ 2: implicit return คืออะไร?
**คำถาม:** สองโค้ดด้านล่างต่างกันอย่างไร?

```js
// A
const fn1 = (x) => x * 2

// B
const fn2 = (x) => { x * 2 }
```

**แนวคำตอบ:** `fn1` ใช้ implicit return — ไม่มี `{}` ดังนั้น expression `x * 2` จะถูก return อัตโนมัติ

`fn2` มี `{}` ทำให้ต้องเขียน `return` เองเสมอ — ถ้าไม่เขียน function คืน `undefined`

`fn1(5)` → `10`, `fn2(5)` → `undefined`
:::

::: details ❓ คำถามที่ 3: default parameter vs ternary ต่างกันอย่างไร?
**คำถาม:** สองแบบนี้ให้ผลเหมือนกันไหม?

```js
// A — default parameter
const fn = (limit = 20) => limit

// B — ternary ใน body
const fn = (limit) => limit !== undefined ? limit : 20
```

**แนวคำตอบ:** เกือบเหมือนกัน — แต่ **ต่างกันตรงที่** default parameter ทำงานเมื่อ argument เป็น `undefined` เท่านั้น (รวมถึงกรณีไม่ส่งมา)

ถ้าส่ง `null` มา: แบบ A จะได้ `null` (ไม่ trigger default), แบบ B ก็ได้ `null` เช่นกัน (เพราะเช็คแค่ `undefined`)

ในโปรเจกต์นี้ใช้ default parameter เสมอ — กระชับและอ่านง่ายกว่า
:::

## 📚 แหล่งอ้างอิง

| หัวข้อ | แหล่งอ้างอิง |
|--------|-------------|
| Arrow Functions | [MDN — Arrow function expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) |
| Default Parameters | [MDN — Default parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters) |
| Rest Parameters | [MDN — Rest parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters) |
| Function Declaration | [MDN — function declaration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function) |
| `return` statement | [MDN — return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return) |
