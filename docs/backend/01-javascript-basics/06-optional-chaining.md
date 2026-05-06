# Optional Chaining & Nullish Coalescing

> 💡 **เป้าหมาย:** หลังจากเรียนหัวข้อนี้ คุณจะสามารถอ่านค่าจาก object ที่อาจเป็น `null` ได้อย่างปลอดภัยโดยไม่ต้อง if ซ้อนหลายชั้น

## 📖 ทฤษฎีและแนวคิด (Theory & Concepts)

### 1. ทำไมถึงต้องรู้เรื่องนี้?

ในโปรแกรมจริงข้อมูลบางอย่างอาจ "ไม่มี" ได้ — user ที่ยังไม่ login, result ที่ยังไม่คำนวณ ถ้าเรียก `.property` บน `null` โดยตรงจะ crash ทันที:

```js
const user = null
console.log(user.username)   // TypeError: Cannot read properties of null
```

> 🧠 **อุปมา:** `?.` เหมือน **การเคาะประตูก่อนเข้า** — ถ้าไม่มีห้องอยู่ก็ไม่พังประตู แค่คืน `undefined`

### 2. Optional Chaining (`?.`)

```text
?.  — "ถ้ามีอยู่ค่อยเข้าถึง, ถ้าไม่มีคืน undefined"

แทนที่:
  if (user && user.profile && user.profile.avatar) {
    return user.profile.avatar
  }

ใช้ ?. แทน:
  user?.profile?.avatar   ← ถ้า user หรือ profile เป็น null/undefined คืน undefined
```

### 3. Nullish Coalescing (`??`)

```text
??  — "ถ้าค่าซ้ายเป็น null หรือ undefined ให้ใช้ค่าขวาแทน"

const limit = input ?? 20
           ↑ ถ้า input เป็น null/undefined ใช้ 20

ต่างจาก || ตรงที่:
  0 ?? 20   → 0    (0 ไม่ใช่ null/undefined)
  0 || 20   → 20   (0 เป็น falsy ก็ trigger ||)
```

### 4. ใช้ร่วมกัน

```text
const score = result?.totalScore ?? 0
              ↑ ถ้า result เป็น null    → undefined
                ถ้า result.totalScore เป็น null/undefined → 0
```

## ⚠️ ข้อผิดพลาดที่มือใหม่มักทำ

```js
// ❌ ผิด — ใช้ || แทน ?? กับตัวเลข
const score = result?.score || 0
// ถ้า score เป็น 0 (ผ่านแต่ได้ 0) → ได้ 0 เป็น falsy → ใช้ 0 (บังเอิญถูก)
// แต่ถ้า score เป็น 0 และเราต้องการค่า 0 จริงๆ ก็ทำงานผิด concept

// ✅ ถูก — ใช้ ?? เมื่อต้องการ default เฉพาะตอน null/undefined
const score = result?.score ?? 0
```

```js
// ❌ ผิด — ใช้ ?. กับ function call แต่ syntax ผิด
user.getProfile?   // ผิด — ไม่ใช่ function call

// ✅ ถูก — ใส่ () ข้างหลัง
user.getProfile?.()   // ถ้า getProfile มีอยู่ถึงจะเรียก
```

---

## 💻 ตัวอย่างโค้ด (Code Implementation)

::: code-group
```js [01-optional-chaining.js]
const user1 = { id: 1, profile: { avatar: 'pic.jpg' } }
const user2 = { id: 2, profile: null }
const user3 = null

console.log(user1?.profile?.avatar)   // 'pic.jpg'
console.log(user2?.profile?.avatar)   // undefined (ไม่ crash)
console.log(user3?.profile?.avatar)   // undefined (ไม่ crash)

// ใช้กับ array
const first = user1?.scores?.[0]
console.log(first)   // undefined (ไม่มี scores)
```

```js [02-nullish-coalescing.js]
// ?? vs ||
const a = 0   ?? 100   // 0   — 0 ไม่ใช่ null/undefined
const b = 0   || 100   // 100 — 0 เป็น falsy
const c = null ?? 100  // 100 — null trigger ??
const d = ''  ?? 'x'   // ''  — string ว่างไม่ใช่ null/undefined

console.log(a, b, c, d)   // 0 100 100 ''

// ใช้กับ ?.
const result1 = { score: 0 }
const result2 = null

console.log(result1?.score ?? 'N/A')   // 0
console.log(result2?.score ?? 'N/A')   // 'N/A'
```
:::

**Expected Output:**
```
pic.jpg
undefined
undefined
undefined
0 100 100
0
N/A
```

## 🎯 Mini Exercise

**โจทย์ที่ 1:** กำหนดข้อมูลต่อไปนี้:
```js
const sessions = [
  { id: 1, result: { score: 85, confirmed: true } },
  { id: 2, result: null },
  { id: 3, result: { score: 0, confirmed: false } },
]
```
ให้ `console.log` score ของทุก session โดย ถ้า result เป็น null ให้แสดง `0` (ใช้ `?.` และ `??`)

::: details 💡 คำใบ้
`session.result?.score ?? 0`
:::

**โจทย์ที่ 2:** อธิบายความต่างระหว่าง 3 บรรทัดนี้:
```js
const x = value || 'default'
const y = value ?? 'default'
const z = value?.nested ?? 'default'
```
และเขียน test case ที่ทำให้ x และ y ได้ผลต่างกัน

## 🔥 Challenge

**โจทย์:** เขียนฟังก์ชัน `getSafeScore(user)` ที่:
- ถ้า `user` เป็น null → คืน 0
- ถ้า `user.result` เป็น null → คืน 0
- ถ้า `user.result.score` เป็น null หรือ undefined → คืน 0
- ถ้ามีค่าจริงๆ → คืน score นั้น (แม้จะเป็น 0)

ทดสอบกับ: `null`, `{ result: null }`, `{ result: { score: 0 } }`, `{ result: { score: 75 } }`

## 🗣️ ทบทวน

::: details ❓ ?? กับ || ต่างกันอย่างไร?
**คำตอบ:** `||` ใช้ค่าขวาเมื่อค่าซ้ายเป็น **falsy** (0, '', false, null, undefined) — `??` ใช้ค่าขวาเฉพาะเมื่อค่าซ้ายเป็น **null หรือ undefined** เท่านั้น ดังนั้นเมื่อ value เป็น `0` หรือ `''` — `||` จะทำงาน แต่ `??` จะไม่ทำงาน
:::

::: details ❓ เมื่อไรควรใช้ ?. แทน if?
**คำตอบ:** ใช้ `?.` เมื่อต้องการอ่านค่าจาก property ที่อาจเป็น null/undefined แต่ไม่ต้องทำอะไรพิเศษในกรณี null — ถ้าต้องการ if/else ที่มี logic ต่างกันมากยังควรใช้ if
:::

## 📚 แหล่งอ้างอิง

| หัวข้อ | แหล่งอ้างอิง |
|--------|-------------|
| Optional Chaining | [MDN — Optional chaining (?.)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining) |
| Nullish Coalescing | [MDN — Nullish coalescing operator (??)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing) |
