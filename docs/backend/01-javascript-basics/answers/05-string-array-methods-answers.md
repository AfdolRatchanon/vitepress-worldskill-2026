# เฉลย: String & Array Methods

> ⚠️ **คำเตือน:** พยายามทำโจทย์ด้วยตัวเองให้ครบก่อนที่จะเปิดดูเฉลย — การอ่านเฉลยโดยไม่ลองทำเองจะไม่ช่วยให้จำได้ในวันสอบจริง

## เฉลย Mini Exercise โจทย์ที่ 1

**โจทย์:** หา / กรอง / แปลง / เช็ค submissions

```js
// ✅ เฉลย

const isValidUrl = (url) => {
  if (typeof url !== 'string') return false
  const s = url.trim()
  return s.startsWith('http://') || s.startsWith('https://')
}

const submissions = [
  { id: 1, candidateId: 1, status: 'checked',  frontendUrl: 'http://192.168.1.10:3000' },
  { id: 2, candidateId: 2, status: 'pending',  frontendUrl: 'ftp://wrong.com' },
  { id: 3, candidateId: 3, status: 'checking', frontendUrl: 'https://192.168.1.12:3000' },
  { id: 4, candidateId: 4, status: 'checked',  frontendUrl: '' },
]

// 1. หา submission ที่ status === 'checked'
const checked = submissions.filter(s => s.status === 'checked')
console.log(checked)
// [{ id:1, ... }, { id:4, ... }]

// 2. กรองเฉพาะที่ frontendUrl ผ่าน isValidUrl
const validUrl = submissions.filter(s => isValidUrl(s.frontendUrl))
console.log(validUrl)
// [{ id:1, ... }, { id:3, ... }]

// 3. แปลงเป็น array ของ candidateId เท่านั้น
const candidateIds = submissions.map(s => s.candidateId)
console.log(candidateIds)
// [1, 2, 3, 4]

// 4. เช็คว่ามี pending อยู่ไหม
const hasPending = submissions.some(s => s.status === 'pending')
console.log(hasPending)
// true
```

**Expected Output:**
```
[ { id: 1, candidateId: 1, status: 'checked', frontendUrl: 'http://192.168.1.10:3000' },
  { id: 4, candidateId: 4, status: 'checked', frontendUrl: '' } ]
[ { id: 1, ... }, { id: 3, ... } ]
[ 1, 2, 3, 4 ]
true
```

**อธิบาย:**
- ข้อ 1 ใช้ `filter` ไม่ใช่ `find` — เพราะต้องการ **หลาย** element (`find` คืนแค่ตัวแรก)
- ข้อ 2 ส่ง `s.frontendUrl` เข้า `isValidUrl` โดยตรงใน callback ของ `filter`
- ข้อ 3 `map` คืน array ใหม่ที่มี element เท่าเดิม แต่แปลง format — ที่นี่ดึงแค่ `candidateId`
- ข้อ 4 `some` หยุดทันทีที่เจอ element แรกที่ผ่าน condition — เร็วกว่า `filter().length > 0`

---

## เฉลย Mini Exercise โจทย์ที่ 2

**โจทย์:** เขียน `extractToken(header)`

```js
// ✅ เฉลย

const extractToken = (header) => {
  if (typeof header !== 'string') return null
  if (!header.startsWith('Bearer ')) return null
  return header.split(' ')[1]
}

const header1 = 'Bearer abc123token'
const header2 = 'Basic wrongformat'
const header3 = ''

console.log(extractToken(header1))  // 'abc123token'
console.log(extractToken(header2))  // null
console.log(extractToken(header3))  // null
```

**อธิบาย:**
- เช็ค `startsWith('Bearer ')` — สังเกตว่ามี **space** หลัง Bearer เพื่อกัน `'Bearerxxx'` ผ่านได้
- `.split(' ')[1]` ตัดตรง space แล้วเอา part ที่ 2 — ถ้าใช้ `.slice(7)` ก็ได้เหมือนกัน (ข้าม `'Bearer '` 7 ตัว)

---

## เฉลย Challenge

**โจทย์:** สร้าง `buildCsv(rows, fields)` ที่ยืดหยุ่น

```js
// ✅ เฉลย

const buildCsv = (rows, fields) => {
  const header = fields.join(',')
  const dataRows = rows.map(row =>
    fields.map(field => row[field]).join(',')
  )
  return [header, ...dataRows].join('\n')
}

const data = [
  { id: 1, username: 'candidate01', total_score: 85.5, rank: 2 },
  { id: 2, username: 'candidate02', total_score: 92.0, rank: 1 },
]

console.log(buildCsv(data, ['rank', 'username', 'total_score']))
```

**Expected Output:**
```
rank,username,total_score
2,candidate01,85.5
1,candidate02,92
```

**อธิบาย:**
- `fields.map(field => row[field])` — วนลูปใน `fields` แล้วดึงค่าจาก object ด้วย dynamic key `row[field]`
  - `row['rank']` → `2`
  - `row['username']` → `'candidate01'`
  - `row['total_score']` → `85.5`
- ผลได้ `[2, 'candidate01', 85.5]` แล้ว `.join(',')` → `'2,candidate01,85.5'`
- `[header, ...dataRows].join('\n')` รวม header กับทุก row ด้วย newline

**จุดสำคัญ:** ใช้ `row[field]` (bracket notation) ไม่ใช่ `row.field` เพราะ `field` เป็น variable ที่เปลี่ยนค่าได้ — `row.field` จะหา property ชื่อว่า `"field"` จริงๆ ซึ่งไม่มีใน object
