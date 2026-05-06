# async / await

::: warning Prerequisite
ควรเรียน **08 (try/catch)** และ **09 (Async Patterns)** ก่อน — หัวข้อนี้ต้องใช้ความรู้เรื่อง Promise และ try/catch เป็นพื้นฐาน
:::

> 💡 **เป้าหมาย:** หลังจากเรียนหัวข้อนี้ คุณจะสามารถเขียน async function, ใช้ `await` รอผลจาก async operation ได้ถูกต้อง และจัดการ error ด้วย `try/catch` ใน async context ได้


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

### 5. รับค่าจาก async function อย่างถูกต้อง

```text
async function คืน Promise เสมอ → ต้องใช้ await เพื่อรับค่าจริง

const fetchUser = async (id) => {
  await delay(100)   // รอ 100ms (จำลอง async)
  return { id, username: `user${id}` }
}

ถ้าใช้ await:
  const user = await fetchUser(1)
  console.log(user.username)   // 'user1'  ✓

ถ้าไม่ใช้ await:
  const user = fetchUser(1)    // Promise { <pending> }
  console.log(user.username)   // undefined  ✗
```

### 6. Error Handling ด้วย try/catch

```text
ถ้า async operation ล้มเหลว → throw error
ต้องดักด้วย try/catch ไม่งั้น error จะลอยขึ้นทำให้โปรแกรม crash

const fetchData = async (id) => {
  await delay(100)
  if (id <= 0) throw new Error('id ต้องมากกว่า 0')
  return { id, name: `item${id}` }
}

const getItem = async (id) => {
  try {
    const data = await fetchData(id)
    console.log('สำเร็จ:', data)

  } catch (err) {
    console.log('Error:', err.message)
  }
}

getItem(1)    // สำเร็จ: { id: 1, name: 'item1' }
getItem(-1)   // Error: id ต้องมากกว่า 0
```

### 7. Sequential vs Parallel Async

```text
Sequential — รอทีละอัน (ใช้เมื่อ operation ที่ 2 ต้องใช้ผลจาก operation ที่ 1)

  const user    = await fetchUser(1)          // รอ 100ms
  const profile = await fetchProfile(user.id) // รอ 100ms
  // รวม: ~200ms

Parallel — รันพร้อมกัน (ใช้เมื่อ operation เป็นอิสระต่อกัน)

  const [user, settings] = await Promise.all([
    fetchUser(1),        // เริ่มพร้อมกัน
    fetchSettings(1),    // เริ่มพร้อมกัน
  ])
  // รวม: ~100ms (นานสุดของทั้งคู่)

กฎง่ายๆ: ถ้าต้องใช้ผลจาก await แรกใน await ที่สอง → sequential
          ถ้า operation ไม่ขึ้นต่อกัน → Promise.all
```

### 8. สร้าง sleep ด้วย setTimeout

```text
setTimeout ไม่ใช่ async function โดยธรรมชาติ — ต้อง wrap ด้วย Promise ก่อน:

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// ใช้งาน
const processTask = async (id) => {
  console.log(`[${id}] เริ่ม...`)
  await sleep(2000)   // หยุดรอ 2 วินาที
  console.log(`[${id}] เสร็จ!`)
}

processTask(1)
// [1] เริ่ม...
// (รอ 2 วินาที)
// [1] เสร็จ!
```

## ⚠️ ข้อผิดพลาดที่มือใหม่มักทำ

```js
// ❌ ผิด — ลืม async หน้าฟังก์ชัน
const getScore = () => {
  const result = await fetchData(1)  // SyntaxError: await is only valid in async functions
}

// ✅ ถูก — ต้องมี async ทุกฟังก์ชันที่ใช้ await
const getScore = async () => {
  const result = await fetchData(1)
}
```

```js
// ❌ ผิด — ลืม await
const fetchData = (id) =>
  new Promise(resolve => setTimeout(() => resolve({ id, name: 'item' }), 100))

const run = async () => {
  const data = fetchData(1)        // ได้ Promise ไม่ใช่ object!
  console.log(data.name)           // undefined

  // ✅ ถูก
  const data2 = await fetchData(1) // รอจน Promise resolve
  console.log(data2.name)          // 'item'
}
```

```js
// ❌ ผิด — ไม่มี try/catch
const getItem = async (id) => {
  const data = await fetchData(id)   // ถ้า reject → โปรแกรม crash!
  console.log(data)
}

// ✅ ถูก
const getItem = async (id) => {
  try {
    const data = await fetchData(id)
    console.log(data)
  } catch (err) {
    console.log('Error:', err.message)
  }
}
```

```js
// ❌ ผิด — await ใน loop ทีละตัว (ช้ามาก!)
for (const id of ids) {
  const result = await fetchScore(id)   // รอทีละตัว — 5 ids = 5 × 100ms = 500ms
}

// ✅ ถูก — ใช้ Promise.all() รันพร้อมกัน
const results = await Promise.all(ids.map(id => fetchScore(id)))   // ~100ms
```

---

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

```js [02-try-catch.js]
// ── async function พร้อม try/catch ──────────────────

const delay = (ms) => new Promise(r => setTimeout(r, ms))

// จำลอง operation ที่อาจล้มเหลว
const fetchUser = async (id) => {
  await delay(50)
  if (id <= 0) throw new Error('id ต้องมากกว่า 0')
  return { id, username: `user${id}` }
}

const getUser = async (id) => {
  try {
    const user = await fetchUser(id)
    console.log('สำเร็จ:', user)
  } catch (err) {
    console.log('Error:', err.message)
  }
}

const run = async () => {
  await getUser(1)    // สำเร็จ
  await getUser(-1)   // Error
}

run()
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
สำเร็จ: { id: 1, username: 'user1' }
Error: id ต้องมากกว่า 0
sequential: ~300ms
parallel: ~200ms
[42] status: checking
[42] status: checked, score: 27   (หลัง 2 วินาที)
```

## 🎯 โจทย์ฝึกปฏิบัติเสริมความเข้าใจ (Mini Exercise)

**โจทย์ที่ 1:** โค้ดด้านล่างมีข้อผิดพลาด 3 จุด ให้หาและแก้ไข:

```js
const fetchItems = (id) =>
  new Promise(resolve => setTimeout(() => resolve([{ id, name: 'item' }]), 50))

const getItem = (id) => {
  const items = fetchItems(id)

  if (items.length === 0) {
    console.log('ไม่พบ')
    return
  }

  console.log(items[0])
}

getItem(1)
```

::: details 💡 คำใบ้ (Hint)
- ฟังก์ชันที่ใช้ `await` ต้องประกาศด้วยอะไร?
- `fetchItems()` คืน Promise — ถ้าไม่ใช้ `await` จะ `.length` ได้ไหม?
- ถ้า Promise reject จะเกิดอะไรขึ้นถ้าไม่มี error handling?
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

**โจทย์:** เขียนฟังก์ชัน `processTask(id)` ที่ทำงานแบบ non-blocking:

1. `console.log` ว่า "task รับแล้ว" ทันที (ไม่รอ)
2. รัน background task โดย **ไม่ await** — background task ทำสิ่งนี้:
   - รอ 2 วินาที
   - สุ่มคะแนน 0–100
   - `console.log` ผลลัพธ์
3. `console.log` ว่า "เสร็จสิ้น" หลัง log "task รับแล้ว"

Expected Output:
```
task รับแล้ว
เสร็จสิ้น
(รอ 2 วินาที...)
score: 73
```

> 💡 **힌ต:** เรียก async function โดยไม่ต้อง `await` มัน — function นั้นจะรันต่อใน background

## 🗣️ ทบทวน (Review)

::: details ❓ คำถามที่ 1: ลืม await จะเกิดอะไร?
**คำถาม:** โค้ดสองตัวนี้ต่างกันอย่างไร?

```js
const getData = async () =>
  new Promise(r => setTimeout(() => r({ id: 1 }), 50))

// A
const a = await getData()
console.log(a.id)

// B
const b = getData()
console.log(b.id)
```

**แนวคำตอบ:** แบบ A ได้ `1` — `await` รอจน Promise resolve แล้วแกะค่าออกมา

แบบ B ได้ `undefined` — `b` คือ `Promise { <pending> }` ไม่ใช่ object ดังนั้น `b.id` จึงเป็น `undefined`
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
const delay = (ms, val) => new Promise(r => setTimeout(() => r(val), ms))

// A — sequential รวม ~200ms
const a = await delay(100, 'user')
const b = await delay(100, 'settings')

// B — parallel รวม ~100ms
const [a2, b2] = await Promise.all([
  delay(100, 'user'),
  delay(100, 'settings'),
])
```

**แนวคำตอบ:** ใช้ `Promise.all` (แบบ B) เมื่อ operation ทั้งสองเป็น **อิสระต่อกัน** — รันพร้อมกันได้ ประหยัดเวลา

ใช้ sequential (แบบ A) เมื่อต้องใช้ **ผลของ operation แรก** ใน operation ที่สอง

ข้อควรระวัง: `Promise.all` จะ reject ทันทีถ้ามี Promise ใด fail
:::

## 📚 แหล่งอ้างอิง

| หัวข้อ | แหล่งอ้างอิง |
|--------|-------------|
| async function | [MDN — async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) |
| await | [MDN — await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await) |
| Promise | [MDN — Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) |
| Promise.all() | [MDN — Promise.all()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) |
| setTimeout | [MDN — setTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/setTimeout) |
