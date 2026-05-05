# เฉลย: async / await

> ⚠️ **คำเตือน:** พยายามทำโจทย์ด้วยตัวเองให้ครบก่อนที่จะเปิดดูเฉลย — การอ่านเฉลยโดยไม่ลองทำเองจะไม่ช่วยให้จำได้ในวันสอบจริง

## เฉลย Mini Exercise โจทย์ที่ 1

**โจทย์:** หาและแก้ไขข้อผิดพลาด 3 จุด

```js
// โค้ดที่มีข้อผิดพลาด:
const getSession = (req, res) => {
  const [rows] = pool.execute('SELECT * FROM test_sessions ORDER BY id DESC LIMIT 1')

  if (rows.length === 0) {
    return res.status(404).json({ success: false, message: 'No session' })
  }

  res.json({ success: true, data: rows[0] })
}
```

**Bug ที่ 1 — ฟังก์ชันไม่มี `async`**
```js
// ❌ ผิด
const getSession = (req, res) => { ... }

// ✅ ถูก
const getSession = async (req, res) => { ... }
```
**เหตุผล:** ฟังก์ชันที่ต้องการใช้ `await` ต้องประกาศเป็น `async` เสมอ — ถ้าไม่มี `async` จะได้ `SyntaxError: await is only valid in async functions`

---

**Bug ที่ 2 — ลืม `await` หน้า `pool.execute()`**
```js
// ❌ ผิด — rows คือ Promise object ไม่ใช่ข้อมูล!
const [rows] = pool.execute('SELECT ...')

// ✅ ถูก
const [rows] = await pool.execute('SELECT ...')
```
**เหตุผล:** `pool.execute()` คืน Promise — ถ้าไม่ `await` การ destructure `[rows]` จาก Promise จะได้ `undefined` แล้ว `undefined.length` จะ throw `TypeError`

---

**Bug ที่ 3 — ไม่มี `try/catch`**
```js
// ❌ ผิด — ถ้า DB ล้มเหลว error จะลอยขึ้นไปและอาจทำ server crash
const getSession = async (req, res) => {
  const [rows] = await pool.execute('...')
  ...
}

// ✅ ถูก
const getSession = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM test_sessions ORDER BY id DESC LIMIT 1')

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'No session', meta: {} })
    }

    res.json({ success: true, data: rows[0], meta: {} })

  } catch (err) {
    res.status(500).json({ success: false, message: err.message, meta: {} })
  }
}
```
**เหตุผล:** ทุก `await` ที่อาจล้มเหลวต้องอยู่ใน `try/catch` — ในโปรเจกต์นี้ทุก controller ที่ query DB ต้องมี `try/catch` เสมอ

---

## เฉลย Mini Exercise โจทย์ที่ 2

**โจทย์:** เขียน `fetchUserById(id)` ที่จำลอง `pool.execute()`

```js
// ✅ เฉลย

const fetchUserById = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 0) {
        reject(new Error('Invalid id'))
      } else if (id === 999) {
        resolve([])  // array ว่าง = ไม่พบ
      } else {
        resolve([{ id, username: 'user' + id }])
      }
    }, 50)
  })

const run = async () => {
  // กรณี id = 1 (พบข้อมูล)
  try {
    const rows = await fetchUserById(1)
    if (rows.length === 0) {
      console.log('id=1: ไม่พบ')
    } else {
      console.log('id=1:', rows[0])
    }
  } catch (err) {
    console.log('id=1 error:', err.message)
  }

  // กรณี id = 999 (ไม่พบ)
  try {
    const rows = await fetchUserById(999)
    if (rows.length === 0) {
      console.log('id=999: ไม่พบข้อมูล')
    }
  } catch (err) {
    console.log('id=999 error:', err.message)
  }

  // กรณี id = 0 (error)
  try {
    const rows = await fetchUserById(0)
    console.log('id=0:', rows)
  } catch (err) {
    console.log('id=0 error:', err.message)
  }
}

run()
```

**Expected Output:**
```
id=1: { id: 1, username: 'user1' }
id=999: ไม่พบข้อมูล
id=0 error: Invalid id
```

**อธิบาย:**
- `new Promise((resolve, reject) => { ... })` สร้าง Promise เอง — `resolve` คือ "สำเร็จ", `reject` คือ "ล้มเหลว"
- `setTimeout` ทำให้ async จริงๆ — เหมือน `pool.execute()` ที่ต้องรอ DB ตอบ
- `await fetchUserById(0)` จะ throw error ออกมา → `catch` รับ

---

## เฉลย Challenge

**โจทย์:** เขียน `recheckController` ที่ตอบ response ก่อนแล้วค่อย background task

```js
// ✅ เฉลย

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const recheckController = async (req, res) => {
  const submissionId = Number(req.params.id)

  try {
    // [1] ตอบ response ทันที — ไม่รอ background task
    res.json({
      success: true,
      message: 'Re-check started',
      meta: {},
    })

    // [2] background task — รันหลัง response ส่งไปแล้ว
    //     ไม่ใช้ await → ไม่บล็อก → client ได้ response ก่อน
    ;(async () => {
      console.log(`[${submissionId}] status → checking`)

      await sleep(2000)

      const frontendScore = Math.floor(Math.random() * 26)  // 0–25
      const backendScore  = Math.floor(Math.random() * 41)  // 0–40

      console.log(`[${submissionId}] status → checked`)
      console.log(`[${submissionId}] frontend: ${frontendScore}, backend: ${backendScore}`)
    })()

  } catch (err) {
    res.status(500).json({ success: false, message: err.message, meta: {} })
  }
}

// ── ทดสอบ ──
const req = { params: { id: '42' } }
const res = {
  json: (data) => console.log('[Response]', data),
  status: (code) => ({ json: (data) => console.log(`[${code}]`, data) }),
}

recheckController(req, res)
```

**Expected Output:**
```
[Response] { success: true, message: 'Re-check started', meta: {} }
[42] status → checking
(รอ 2 วินาที...)
[42] status → checked
[42] frontend: 17, backend: 33
```

**อธิบาย:**
- `res.json(...)` ส่ง response กลับไปก่อน — client ได้รับทันที
- `(async () => { ... })()` คือ IIFE (Immediately Invoked Function Expression) แบบ async — สร้างและเรียกทันที แต่ไม่ `await` มัน
- เพราะไม่มี `await` หน้า IIFE → function หลักไม่รอ → background task รันต่อหลัง response ส่งไปแล้ว
- Pattern นี้คือที่โปรเจกต์ใช้ใน `recheckController.js` จริงๆ
