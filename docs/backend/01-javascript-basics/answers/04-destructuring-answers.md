# เฉลย: Destructuring & Spread

> ⚠️ **คำเตือน:** พยายามทำโจทย์ด้วยตัวเองก่อนที่จะเปิดดูเฉลย

## เฉลย Mini Exercise โจทย์ที่ 1

```js
const submission = { id: 5, candidateId: 2, status: 'pending', score: null }

const { id, status, candidateId: candidate } = submission

console.log(id)        // 5
console.log(status)    // pending
console.log(candidate) // 2
```

**อธิบาย:** `candidateId: candidate` คือ alias — key ของ object คือ `candidateId` แต่ชื่อตัวแปรที่ได้คือ `candidate`

---

## เฉลย Mini Exercise โจทย์ที่ 2

```js
const ranking = ['Alice', 'Bob', 'Charlie', 'Diana']

const [first, ...rest] = ranking

console.log(first)  // 'Alice'
console.log(rest)   // ['Bob', 'Charlie', 'Diana']
```

---

## เฉลย Challenge

```js
const updateScore = (submission, newScore) => ({
  ...submission,
  score:  newScore,
  status: 'checked',
})

const sub = { id: 1, candidateId: 2, status: 'pending', score: null }
const updated = updateScore(sub, 85)

console.log(sub.status)      // 'pending'  ← object เดิมไม่เปลี่ยน
console.log(updated.status)  // 'checked'
console.log(updated.score)   // 85
```

**อธิบาย:**
- `...submission` copy ทุก field จาก object เดิมก่อน
- `score: newScore` และ `status: 'checked'` เขียนทับ field ที่ต้องการเปลี่ยน
- ใส่ `()` รอบ `{}` เพราะ arrow function ที่ return object literal ต้องครอบด้วย `()` ไม่งั้น `{}` จะถูกตีความเป็น function body
