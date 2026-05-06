# 🧪 Lab: JavaScript พื้นฐาน

> 💡 **เป้าหมาย:** สังเคราะห์ความรู้ทั้งหมดในหมวดนี้โดยเขียนโปรแกรมจำลอง mini-backend ที่รันด้วย `node` ได้จริงโดยไม่ต้องมี package ใดๆ

::: warning Prerequisite
ควรเรียนครบทุกหัวข้อ (01–10) ก่อนเริ่ม lab นี้
:::

## ภาพรวม

```text
[ข้อมูล users + submissions]
         ↓
[ฟังก์ชัน query จำลอง]  ← async, คืน Promise
         ↓
[Business Logic]         ← filter, map, reduce
         ↓
[สร้าง Report]           ← template literal, join
         ↓
[แสดงผล + Error Handling]
```

## ขั้นตอน

### ขั้นตอนที่ 1 — เตรียมข้อมูล

สร้างไฟล์ `lab-js.js` แล้วเพิ่มข้อมูล:

```js
const users = [
  { id: 1, username: 'candidate01', role: 'candidate' },
  { id: 2, username: 'candidate02', role: 'candidate' },
  { id: 3, username: 'candidate03', role: 'candidate' },
  { id: 4, username: 'judge01',     role: 'judge' },
]

const submissions = [
  { id: 1, candidateId: 1, status: 'checked',  score: 85.5 },
  { id: 2, candidateId: 2, status: 'checked',  score: 92.0 },
  { id: 3, candidateId: 3, status: 'pending',  score: null },
]
```

### ขั้นตอนที่ 2 — async query จำลอง

เขียนฟังก์ชันที่คืน Promise (เหมือน pool.execute ในชีวิตจริง):

```js
const delay = (ms) => new Promise(r => setTimeout(r, ms))

const queryUsers = async () => {
  await delay(50)
  return users.filter(u => u.role === 'candidate')
}

const querySubmissions = async () => {
  await delay(50)
  return submissions
}
```

### ขั้นตอนที่ 3 — Business Logic

เขียนฟังก์ชันที่รวม users และ submissions:

- [ ] เรียก `queryUsers()` และ `querySubmissions()` **พร้อมกัน** ด้วย `Promise.all`
- [ ] map submissions เพื่อเพิ่มชื่อ candidate จาก users (`find`)
- [ ] คำนวณ rank โดยเรียงตาม score มากไปน้อย (`sort`)
- [ ] คำนวณ average score ของทุกคนที่ `status === 'checked'` (`filter` + `reduce`)

### ขั้นตอนที่ 4 — สร้าง Report

เขียนฟังก์ชัน `buildReport(rankedList)` ที่สร้าง string รายงาน:

```
=== ผลการแข่งขัน ===
#1 | candidate02 | 92.00 คะแนน
#2 | candidate01 | 85.50 คะแนน
#3 | candidate03 | ยังไม่มีผล

เฉลี่ย: 88.75 คะแนน
```

### ขั้นตอนที่ 5 — Error Handling

ครอบทุก async operation ด้วย `try/catch` และทดสอบกรณี error โดยเพิ่ม submission ที่มี `candidateId: 99` (ไม่มี user นี้) แล้วจัดการกรณีที่หา user ไม่พบ

### ขั้นตอนที่ 6 — ทดสอบ

```js
const run = async () => {
  try {
    const report = await buildFullReport()
    console.log(report)
  } catch (err) {
    console.log('Lab Error:', err.message)
  }
}

run()
```

## 🔥 Challenge (สำหรับคนที่ทำเสร็จก่อนเวลา)

1. เพิ่มฟังก์ชัน `buildCsv(rankedList)` ที่ export ผลเป็น CSV string
2. เพิ่ม pagination — รับ `page` และ `limit` แล้ว slice ข้อมูลให้ถูกต้อง
3. เพิ่ม `setTimeout` simulation ที่ทำให้ query บางตัวช้า 500ms แล้ววัดเวลาด้วย `console.time`
