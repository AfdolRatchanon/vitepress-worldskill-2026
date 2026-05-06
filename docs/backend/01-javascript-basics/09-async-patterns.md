# Async Patterns

> 💡 **เป้าหมาย:** หลังจากเรียนหัวข้อนี้ คุณจะเข้าใจ callback, Promise และรู้จัก pattern ที่จำเป็นก่อนเรียน async/await ในหัวข้อถัดไป

::: warning Prerequisite
ควรเรียน **08 (try/catch)** ก่อน — หัวข้อนี้ใช้ try/catch เป็นพื้นฐาน
:::

## 📖 ทฤษฎีและแนวคิด (Theory & Concepts)

### 1. ทำไมถึงต้องรู้เรื่องนี้?

JavaScript รันทีละบรรทัด แต่บางงานใช้เวลานาน — เช่น รอ timer, รอข้อมูลจาก network ถ้ารอแบบ synchronous จะทำให้ทุกอย่างค้าง async pattern คือวิธีแก้ปัญหานี้

> 🧠 **อุปมา:** การรอ async เหมือน **สั่งอาหารแล้วรับบัตรคิว** — ไม่ต้องยืนรอที่เคาน์เตอร์ เดินไปทำอย่างอื่นก่อนแล้วค่อยกลับมารับเมื่อพร้อม

### 2. Callback

```text
Callback คือฟังก์ชันที่ส่งเป็น argument ให้ฟังก์ชันอื่น
และจะถูกเรียกเมื่อ "งานเสร็จ"

setTimeout(callback, delay)
           ↑ ฟังก์ชันนี้จะถูกเรียกหลัง delay ms
```

### 3. Promise

```text
Promise คือ "สัญญา" ว่าจะมีผลลัพธ์ในอนาคต
มี 3 สถานะ:
  pending   — รอผลลัพธ์
  fulfilled — สำเร็จ (resolve)
  rejected  — ล้มเหลว (reject)

สร้าง Promise:
  new Promise((resolve, reject) => {
    // ทำงาน...
    if (success) resolve(value)
    else         reject(new Error('msg'))
  })

รับค่าจาก Promise:
  promise.then(value => { ... })
         .catch(err => { ... })
```

### 4. Promise.all — รันพร้อมกัน

```text
Promise.all([p1, p2, p3]) — รอให้ทุก Promise เสร็จพร้อมกัน

  const [a, b] = await Promise.all([fetchA(), fetchB()])
                         ↑ ทั้งสองเริ่มรันพร้อมกัน

ถ้า Promise ใด reject → Promise.all reject ทันที
```

### 5. วิวัฒนาการ Async Pattern

```text
ยุค 1: Callback (อ่านยากเมื่อซ้อนกันหลายชั้น)
  getData(function(data) {
    process(data, function(result) { ... })
  })

ยุค 2: Promise (.then/.catch)
  getData()
    .then(data => process(data))
    .then(result => ...)
    .catch(err => ...)

ยุค 3: async/await (เรียนหัวข้อถัดไป)
  const data   = await getData()
  const result = await process(data)
```

## ⚠️ ข้อผิดพลาดที่มือใหม่มักทำ

```js
// ❌ ผิด — คิดว่า setTimeout รอแบบ synchronous
console.log('ก่อน')
setTimeout(() => console.log('กลาง'), 0)
console.log('หลัง')
// พิมพ์: ก่อน, หลัง, กลาง  ← ไม่ใช่ ก่อน, กลาง, หลัง!

// setTimeout รันเมื่อ call stack ว่าง เสมอ
```

```js
// ❌ ผิด — ลืมจัดการกรณี reject
fetchData().then(data => console.log(data))
// ถ้า reject → Unhandled Promise Rejection Warning

// ✅ ถูก — ใส่ .catch() เสมอ
fetchData()
  .then(data => console.log(data))
  .catch(err => console.log('Error:', err.message))
```

---

## 💻 ตัวอย่างโค้ด (Code Implementation)

::: code-group
```js [01-callback-timer.js]
console.log('เริ่ม')

setTimeout(() => {
  console.log('รอ 1 วินาทีแล้ว')
}, 1000)

console.log('โค้ดต่อมา (รันก่อน timeout!)')
```

```js [02-promise.js]
// สร้าง Promise เอง
const fetchUser = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) reject(new Error('id ไม่ถูกต้อง'))
      else         resolve({ id, name: `user${id}` })
    }, 100)
  })

// รับค่าด้วย .then/.catch
fetchUser(1)
  .then(user => console.log('ได้ user:', user))
  .catch(err => console.log('Error:', err.message))

fetchUser(-1)
  .then(user => console.log('ได้ user:', user))
  .catch(err => console.log('Error:', err.message))
```

```js [03-promise-all.js]
const delay = (ms, val) => new Promise(r => setTimeout(() => r(val), ms))

// Sequential — รวม ~300ms
const runSequential = async () => {
  console.time('sequential')
  const a = await delay(100, 'Alice')
  const b = await delay(200, 'Bob')
  console.timeEnd('sequential')
  return [a, b]
}

// Parallel — รวม ~200ms
const runParallel = async () => {
  console.time('parallel')
  const [a, b] = await Promise.all([
    delay(100, 'Alice'),
    delay(200, 'Bob'),
  ])
  console.timeEnd('parallel')
  return [a, b]
}

const run = async () => {
  await runSequential()
  await runParallel()
}

run()
```
:::

**Expected Output:**
```
เริ่ม
โค้ดต่อมา (รันก่อน timeout!)
รอ 1 วินาทีแล้ว   (หลัง 1 วินาที)
ได้ user: { id: 1, name: 'user1' }
Error: id ไม่ถูกต้อง
sequential: ~300ms
parallel: ~200ms
```

## 🎯 Mini Exercise

**โจทย์ที่ 1:** เขียนฟังก์ชัน `wait(ms)` ที่คืน Promise ซึ่ง resolve หลัง `ms` milliseconds แล้วใช้ `.then()` เพื่อ log ว่า "รอครบแล้ว"

::: details 💡 คำใบ้
`new Promise(resolve => setTimeout(resolve, ms))`
:::

**โจทย์ที่ 2:** เขียนฟังก์ชัน `fetchScore(id)` ที่:
- resolve `{ id, score: 75 + id }` หลัง 50ms
- ถ้า `id > 10` ให้ reject ด้วย `new Error('id ไม่มี')`

แล้วเรียกด้วย `id = 3` และ `id = 15` ด้วย `.then/.catch`

## 🔥 Challenge

**โจทย์:** เขียนโค้ดที่ fetch scores ของ users ทั้ง 5 คน (`id = 1–5`) **พร้อมกัน** โดยใช้ `Promise.all` แล้ว `console.log` scores ทุกตัว

Expected Output:
```
[{ id: 1, score: 76 }, { id: 2, score: 77 }, ...]
```

## 🗣️ ทบทวน

::: details ❓ Promise กับ Callback ต่างกันอย่างไร?
**คำตอบ:** Callback คือแค่ฟังก์ชันที่ส่งเป็น argument — ไม่มีโครงสร้างมาตรฐานในการจัดการ error Promise มีสถานะ (pending/fulfilled/rejected) และ API มาตรฐาน (.then/.catch) ทำให้จัดการ error และ chain ต่อกันได้ง่ายกว่า
:::

::: details ❓ เมื่อไรใช้ Promise.all และเมื่อไรใช้ await ต่อกัน?
**คำตอบ:** `Promise.all` เมื่อ operation เป็น **อิสระต่อกัน** — รันพร้อมกันประหยัดเวลา / `await` ต่อกันเมื่อ operation ที่สอง **ต้องใช้ผลของ operation แรก**
:::

## 📚 แหล่งอ้างอิง

| หัวข้อ | แหล่งอ้างอิง |
|--------|-------------|
| Promise | [MDN — Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) |
| Promise.all() | [MDN — Promise.all()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) |
| setTimeout | [MDN — setTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/setTimeout) |
