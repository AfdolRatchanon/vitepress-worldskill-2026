# เฉลย: Optional Chaining & Nullish Coalescing

> ⚠️ **คำเตือน:** พยายามทำโจทย์ด้วยตัวเองก่อนที่จะเปิดดูเฉลย

## เฉลย Mini Exercise โจทย์ที่ 1

```js
const sessions = [
  { id: 1, result: { score: 85, confirmed: true } },
  { id: 2, result: null },
  { id: 3, result: { score: 0, confirmed: false } },
]

sessions.forEach(s => {
  console.log(`session ${s.id}:`, s.result?.score ?? 0)
})
```

**Expected Output:**
```
session 1: 85
session 2: 0
session 3: 0
```

**อธิบาย:** `s.result?.score` — ถ้า result เป็น null คืน undefined, แล้ว `?? 0` แปลง undefined เป็น 0 — สำคัญ: session 3 มี score = 0 จริงๆ และ `??` ไม่ trigger กับ 0 (ถ้าใช้ `||` จะได้ 0 เหมือนกันในกรณีนี้ แต่ concept ต่างกัน)

---

## เฉลย Mini Exercise โจทย์ที่ 2

```js
const value = 0

const x = value || 'default'   // 'default' — เพราะ 0 เป็น falsy
const y = value ?? 'default'   // 0         — เพราะ 0 ไม่ใช่ null/undefined
const z = value?.nested ?? 'default'   // 'default' — 0 ไม่มี .nested

console.log(x, y, z)   // default  0  default
```

**test case ที่ทำให้ x ≠ y:** ทุก falsy value ที่ไม่ใช่ null/undefined — เช่น `0`, `''`, `false`

---

## เฉลย Challenge

```js
const getSafeScore = (user) => user?.result?.score ?? 0

console.log(getSafeScore(null))                    // 0
console.log(getSafeScore({ result: null }))        // 0
console.log(getSafeScore({ result: { score: 0 } }))  // 0  (ไม่ใช่ default! score จริงๆ คือ 0)
console.log(getSafeScore({ result: { score: 75 } })) // 75
```

**อธิบาย:** `user?.result?.score ?? 0` — chain `?.` ทั้งสองชั้น ถ้าขั้นใดเป็น null/undefined จะได้ undefined แล้ว `?? 0` แปลงเป็น 0
