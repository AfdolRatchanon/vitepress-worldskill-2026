# เฉลย: Async Patterns

> ⚠️ **คำเตือน:** พยายามทำโจทย์ด้วยตัวเองก่อนที่จะเปิดดูเฉลย

## เฉลย Mini Exercise โจทย์ที่ 1

```js
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms))

wait(500).then(() => console.log('รอครบแล้ว'))
```

**อธิบาย:** `setTimeout(resolve, ms)` — เมื่อ timeout ครบ จะเรียก `resolve()` ซึ่ง fulfill Promise

---

## เฉลย Mini Exercise โจทย์ที่ 2

```js
const fetchScore = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 10) reject(new Error('id ไม่มี'))
      else         resolve({ id, score: 75 + id })
    }, 50)
  })

fetchScore(3)
  .then(data => console.log('ได้:', data))
  .catch(err => console.log('Error:', err.message))

fetchScore(15)
  .then(data => console.log('ได้:', data))
  .catch(err => console.log('Error:', err.message))
```

**Expected Output:**
```
ได้: { id: 3, score: 78 }
Error: id ไม่มี
```

---

## เฉลย Challenge

```js
const fetchScore = (id) =>
  new Promise(resolve => setTimeout(() => resolve({ id, score: 75 + id }), 50))

const run = async () => {
  const results = await Promise.all([1, 2, 3, 4, 5].map(id => fetchScore(id)))
  console.log(results)
}

run()
```

**Expected Output:**
```
[
  { id: 1, score: 76 },
  { id: 2, score: 77 },
  { id: 3, score: 78 },
  { id: 4, score: 79 },
  { id: 5, score: 80 },
]
```

**อธิบาย:** `[1,2,3,4,5].map(id => fetchScore(id))` สร้าง array ของ 5 Promise, `Promise.all(...)` รอให้ทุกตัว resolve พร้อมกัน แล้วได้ array ของผลลัพธ์
