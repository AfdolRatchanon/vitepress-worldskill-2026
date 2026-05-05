# async / await

> 💡 **เป้าหมาย:** เข้าใจว่า async/await คืออะไร ทำงานอย่างไร และใช้ถูกต้องในทุก controller — เพราะทุกคำสั่งที่ติดต่อ database (`pool.execute()`) และทุกการ verify JWT ใช้ async/await ทั้งหมด


## 📖 ทฤษฎีและแนวคิด (Theory & Concepts)

### 1. ทำไมต้องมี async/await?

JavaScript รันทีละบรรทัดตามลำดับ แต่บางงานใช้เวลานาน เช่น query database หรืออ่านไฟล์ — ถ้ารอแบบ synchronous จะทำให้ทุกอย่างค้าง

```text
ปัญหา: Synchronous รอจริง
────────────────────────────────────────────
  บรรทัด 1: รับ request
  บรรทัด 2: query DB ← รอ 200ms... ไม่มีใครทำอะไรได้เลย!
  บรรทัด 3: ส่ง response

วิธีแก้: Asynchronous
────────────────────────────────────────────
  บรรทัด 1: รับ request
  บรรทัด 2: สั่ง query DB แล้ว "ไปทำอย่างอื่นก่อน" (non-blocking)
             ← Node.js รับ request อื่นได้ระหว่างรอ!
  บรรทัด 3: เมื่อ DB ตอบกลับ → ทำต่อ → ส่ง response
```

### 2. วิวัฒนาการของ Async ใน JavaScript

```text
ยุคที่ 1 — Callback (เก่า, ซ้อนกันหลายชั้น = "Callback Hell")

  db.query(sql, function(err, rows) {
    if (err) { ... }
    db.query(sql2, function(err2, rows2) {
      if (err2) { ... }
      // ซ้อนไปเรื่อยๆ → อ่านยากมาก
    })
  })

ยุคที่ 2 — Promise (.then/.catch)

  db.query(sql)
    .then(rows => db.query(sql2))
    .then(rows2 => res.json(rows2))
    .catch(err => res.status(500).json({ error: err }))

ยุคที่ 3 — async/await (ปัจจุบัน — อ่านเหมือนโค้ดธรรมดา)

  const [rows] = await pool.execute(sql)
  const [rows2] = await pool.execute(sql2)
  res.json(rows2)
  // Error จัดการด้วย try/catch แทน .catch()
```

### 3. async function คืออะไร?

```text
ฟังก์ชันที่มี async ข้างหน้าจะ:
  1. คืนค่าเป็น Promise เสมอ (แม้ return ค่าธรรมดา)
  2. อนุญาตให้ใช้ await ข้างใน

const fn = async () => {
  return 42
}

fn()           → Promise { 42 }   ← ไม่ใช่ 42 โดยตรง!
await fn()     → 42               ← ต้องใช้ await ถึงจะได้ค่า

ใน Express: ทุก controller ต้องเป็น async function
เพราะต้องใช้ await กับ pool.execute()
```

### 4. await คืออะไร?

```text
await บอกให้ "หยุดรอ" จนกว่า Promise จะ resolve แล้วค่อยทำต่อ

ใช้ได้เฉพาะใน async function เท่านั้น!

const getData = async () => {
  const result = await someAsyncOperation()
  //             ↑ หยุดรอตรงนี้จนได้ค่า
  console.log(result)  // ← บรรทัดนี้รันหลัง await เสร็จ
}

ถ้าไม่ใช้ await:
  const result = someAsyncOperation()  // ได้ Promise object ไม่ใช่ค่าจริง!
  console.log(result)  // Promise { <pending> }  ← ผิด!
```

### 5. Pattern ที่ใช้กับ mysql2 pool.execute()

```text
pool.execute() คืน Promise ที่ resolve เป็น [rows, fields]
                                              ↑      ↑
                               array ของ rows  metadata (ไม่ค่อยใช้)

วิธีรับค่าที่ถูกต้อง:
  const [rows] = await pool.execute(sql, [params])
        ↑
  Destructuring — รับแค่ rows ตัวแรก ทิ้ง fields

ตัวอย่างจริง:
  const [rows] = await pool.execute(
    'SELECT * FROM users WHERE username = ?',
    [username]   ← ส่ง params เป็น array เสมอ (ป้องกัน SQL Injection)
  )

  rows คือ array เสมอ:
    ถ้าพบ 1 แถว  → [{ id:1, username:'judge01', ... }]
    ถ้าพบหลายแถว → [{ ... }, { ... }, ...]
    ถ้าไม่พบเลย  → []   (array ว่าง ไม่ใช่ null!)
```

### 6. Error Handling ด้วย try/catch

```text
ถ้า pool.execute() ล้มเหลว (DB ล่ม, SQL ผิด, connection หมด)
จะ throw error → ต้องดัก error ด้วย try/catch

const controller = async (req, res) => {
  try {
    const [rows] = await pool.execute(sql, [params])
    res.json({ success: true, data: rows, meta: {} })

  } catch (err) {
    res.status(500).json({ success: false, message: err.message, meta: {} })
  }
}

ถ้าไม่มี try/catch → error จะลอยขึ้นไปและทำให้ server crash!
```

### 7. Sequential vs Parallel Async

```text
Sequential — รอทีละอัน (ใช้เมื่อ query ที่ 2 ต้องใช้ผลจาก query ที่ 1)

  const [sessions]    = await pool.execute('SELECT ...')
  const [submissions] = await pool.execute('SELECT ... WHERE session_id = ?', [sessions[0].id])

Parallel — รันพร้อมกัน (ใช้เมื่อ query เป็นอิสระต่อกัน)

  const [sessionsP, submissionsP] = await Promise.all([
    pool.execute('SELECT * FROM test_sessions'),
    pool.execute('SELECT * FROM submissions'),
  ])
  const [sessions]    = sessionsP
  const [submissions] = submissionsP

  ข้อดี: ถ้าแต่ละ query ใช้เวลา 100ms
         Sequential = 200ms รวม
         Parallel   = ~100ms รวม (เร็วกว่า 2 เท่า!)
```

### 8. setTimeout กับ async/await — ใช้ใน re-check simulation

```text
โปรเจกต์นี้มี re-check ที่ simulate delay 2 วินาที:

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const recheck = async () => {
  // อัปเดต status → 'checking'
  await pool.execute('UPDATE submissions SET status = ? WHERE id = ?', ['checking', id])

  // รอ 2 วินาที (simulate การตรวจ)
  await sleep(2000)

  // อัปเดต status → 'checked' พร้อมคะแนน
  await pool.execute('UPDATE ...', ['checked', score, id])
}
```


## 💻 ตัวอย่างโค้ด (Code Implementation)

::: code-group
```js [01-async-basics.js]
// ── async/await พื้นฐาน ──────────────────────────

// จำลอง async operation (เหมือน pool.execute())
const fakeQuery = (data, delay = 100) =>
  new Promise(resolve => setTimeout(() => resolve(data), delay))

// async function — ใช้ await ได้
const getUser = async (id) => {
  console.log('กำลัง query...')
  const user = await fakeQuery({ id, username: `user${id}` })
  console.log('ได้ข้อมูลแล้ว:', user)
  return user
}

// เรียกใช้
const run = async () => {
  const user = await getUser(1)
  console.log('ผลลัพธ์:', user)
}

run()
```

```js [02-pool-execute-pattern.js]
// ── Pattern ที่ใช้กับ mysql2 (จำลอง pool.execute) ──

// จำลอง pool.execute ที่คืน [rows, fields]
const pool = {
  execute: async (sql, params = []) => {
    const fakeData = [
      [
        { id: 1, username: 'judge01',     role: 'judge' },
        { id: 2, username: 'candidate01', role: 'candidate' },
      ],
      []  // fields metadata (ไม่ใช้)
    ]
    return fakeData
  }
}

// Pattern จาก authController, candidatesController ฯลฯ
const getUsers = async (req, res) => {
  try {
    // Destructuring [rows] — รับแค่ rows ทิ้ง fields
    const [rows] = await pool.execute(
      'SELECT id, username, role FROM users'
    )

    // rows เป็น array เสมอ — เช็ค empty ด้วย .length
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No users found',
        meta: {},
      })
    }

    res.json({ success: true, data: rows, meta: {} })

  } catch (err) {
    res.status(500).json({ success: false, message: err.message, meta: {} })
  }
}

// จำลอง req/res
const mockRes = {
  status: (code) => ({ json: (data) => console.log(`[${code}]`, data) }),
  json: (data) => console.log('[200]', data),
}

getUsers({}, mockRes)
```

```js [03-sequential-parallel.js]
// ── Sequential vs Parallel ──────────────────────

const delay = (ms, val) => new Promise(r => setTimeout(() => r(val), ms))

// Sequential — รอทีละอัน รวม ~300ms
const sequential = async () => {
  console.time('sequential')
  const session    = await delay(100, { id: 1, status: 'open' })
  const submission = await delay(200, { id: 5, session_id: session.id })
  console.timeEnd('sequential')
  return { session, submission }
}

// Parallel — รันพร้อมกัน รวม ~200ms (นานสุดของทั้งคู่)
const parallel = async () => {
  console.time('parallel')
  const [session, submission] = await Promise.all([
    delay(100, { id: 1, status: 'open' }),
    delay(200, { id: 5, session_id: 1 }),
  ])
  console.timeEnd('parallel')
  return { session, submission }
}

const run = async () => {
  await sequential()
  await parallel()
}

run()

// ── setTimeout simulation (re-check pattern) ──
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const simulateRecheck = async (submissionId) => {
  console.log(`[${submissionId}] status: checking`)
  await sleep(2000)
  const score = Math.floor(Math.random() * 40)
  console.log(`[${submissionId}] status: checked, score: ${score}`)
}

simulateRecheck(42)
```
:::

**Expected Output:**
```
กำลัง query...
ได้ข้อมูลแล้ว: { id: 1, username: 'user1' }
ผลลัพธ์: { id: 1, username: 'user1' }
[200] { success: true, data: [ { id: 1, username: 'judge01', role: 'judge' }, { id: 2, ... } ], meta: {} }
sequential: ~300ms
parallel: ~200ms
[42] status: checking
[42] status: checked, score: 27   (หลัง 2 วินาที)
```

## 🎯 โจทย์ฝึกปฏิบัติเสริมความเข้าใจ (Mini Exercise)

**โจทย์ที่ 1:** โค้ดด้านล่างมีข้อผิดพลาด 3 จุด ให้หาและแก้ไข:

```js
const getSession = (req, res) => {
  const [rows] = pool.execute('SELECT * FROM test_sessions ORDER BY id DESC LIMIT 1')

  if (rows.length === 0) {
    return res.status(404).json({ success: false, message: 'No session' })
  }

  res.json({ success: true, data: rows[0] })
}
```

::: details 💡 คำใบ้ (Hint)
- ฟังก์ชันที่ใช้ `await` ต้องประกาศด้วยอะไร?
- `pool.execute()` คืน Promise — ถ้าไม่ใช้ `await` จะได้อะไร?
- ถ้า DB ล้มเหลวระหว่างรัน จะเกิดอะไรขึ้นถ้าไม่มี error handling?
:::

**โจทย์ที่ 2:** เขียนฟังก์ชัน `fetchUserById(id)` ที่:
- จำลอง `pool.execute()` ด้วย Promise ที่ resolve หลัง 50ms
- ถ้า `id` เป็น `999` ให้ resolve เป็น array ว่าง `[]` (ไม่พบ)
- ถ้า `id` เป็นค่าอื่น ให้ resolve เป็น `[{ id, username: 'user' + id }]`
- ถ้า `id` เป็น `0` ให้ reject ด้วย `new Error('Invalid id')`

แล้วเรียกใช้ด้วย `id = 1`, `id = 999`, `id = 0` พร้อม try/catch

::: details 💡 คำใบ้ (Hint)
- `new Promise((resolve, reject) => { ... })` ใช้สร้าง Promise เอง
- ใช้ `setTimeout` เพื่อจำลอง delay
- เช็ค `rows.length === 0` หลัง await เพื่อจัดการกรณีไม่พบข้อมูล
:::

## 🔥 Challenge (โจทย์ท้าทาย!)

**โจทย์:** เขียน `recheckController` จำลองที่ทำงานแบบ non-blocking:

1. รับ `submissionId` จาก `req.params.id`
2. อัปเดต status เป็น `'checking'` ทันที แล้ว **ตอบ response กลับไปเลย** (ไม่รอให้เสร็จ)
3. หลังจากตอบ response แล้ว ให้รัน background task ที่:
   - รอ 2 วินาที
   - สุ่มคะแนน `frontend_score` 0–25 และ `backend_score` 0–40
   - log ผลลัพธ์ออกมา (แทน DB update)

ทดสอบโดยสร้าง mock req/res และเรียกฟังก์ชัน

> 💡 **힌ต:** ตอบ response ก่อน แล้วค่อยเรียก async function โดยไม่ต้อง `await` มัน — background task จะรันต่อหลัง response ส่งไปแล้ว

## 🗣️ ทบทวน (Review)

::: details ❓ คำถามที่ 1: ลืม await จะเกิดอะไร?
**คำถาม:** โค้ดสองตัวนี้ต่างกันอย่างไร?

```js
// A
const [rows] = await pool.execute('SELECT * FROM users')
console.log(rows.length)

// B
const [rows] = pool.execute('SELECT * FROM users')
console.log(rows.length)
```

**แนวคำตอบ:** แบบ A ทำงานถูกต้อง — รอจนได้ข้อมูล แล้ว destructure `[rows]` จาก array ผลลัพธ์

แบบ B: `pool.execute()` คืน `Promise` — การ destructure `[rows]` จาก Promise จะได้ `undefined` ทันที แล้ว `undefined.length` จะ throw `TypeError` ทำให้ server crash
:::

::: details ❓ คำถามที่ 2: async function คืนค่าอะไร?
**คำถาม:** โค้ดนี้จะพิมพ์อะไร?

```js
const getScore = async () => 92.5

const result = getScore()
console.log(result)
console.log(await getScore())
```

**แนวคำตอบ:** `console.log(result)` พิมพ์ `Promise { 92.5 }` — เพราะ async function คืน Promise เสมอ แม้จะ return ค่าธรรมดา

`console.log(await getScore())` พิมพ์ `92.5` — เพราะ `await` แกะค่าออกจาก Promise

ในโปรเจกต์นี้: controller เป็น async function แต่ Express จัดการ Promise ให้เอง — ไม่ต้อง await controller จากข้างนอก
:::

::: details ❓ คำถามที่ 3: Promise.all ต่างจาก await ต่อกันอย่างไร?
**คำถาม:** ควรใช้ `Promise.all` เมื่อไร?

```js
// A
const [a] = await pool.execute(sql1)
const [b] = await pool.execute(sql2)

// B
const [[a], [b]] = await Promise.all([
  pool.execute(sql1),
  pool.execute(sql2),
])
```

**แนวคำตอบ:** ใช้ `Promise.all` (แบบ B) เมื่อ query ทั้งสองเป็น **อิสระต่อกัน** — รันพร้อมกันได้ ประหยัดเวลา

ใช้ sequential (แบบ A) เมื่อ query ที่สองต้องใช้ **ผลจาก query แรก** เช่น ต้องได้ `session.id` ก่อนแล้วค่อย query submissions ของ session นั้น

ข้อควรระวัง: `Promise.all` จะ reject ทันทีถ้า Promise ใดใด fail — ทุก query ล้มเหลว
:::

## 📚 แหล่งอ้างอิง

| หัวข้อ | แหล่งอ้างอิง |
|--------|-------------|
| async function | [MDN — async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) |
| await | [MDN — await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await) |
| Promise | [MDN — Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) |
| Promise.all() | [MDN — Promise.all()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) |
| setTimeout | [MDN — setTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/setTimeout) |
| mysql2 pool.execute | [npm — mysql2](https://www.npmjs.com/package/mysql2) |
