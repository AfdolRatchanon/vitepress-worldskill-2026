# try / catch

> 💡 **เป้าหมาย:** หลังจากเรียนหัวข้อนี้ คุณจะสามารถดัก error ที่เกิดขึ้นในโปรแกรมได้ และเข้าใจว่าทำไม error handling จึงสำคัญก่อนเรียน async/await

## 📖 ทฤษฎีและแนวคิด (Theory & Concepts)

### 1. ทำไมถึงต้องรู้เรื่องนี้?

เมื่อโปรแกรมเจอสถานการณ์ผิดปกติ — เช่น แปลงค่าที่ไม่ใช่ตัวเลข, เรียก method บน null — JavaScript จะ "throw error" และหยุดทำงาน ถ้าไม่มีกลไก catch โปรแกรมทั้งหมดจะ crash

> 🧠 **อุปมา:** `try/catch` เหมือน **กรมธรรม์ประกัน** — ลองทำก่อน ถ้าเกิดปัญหาค่อยจัดการ แทนที่จะไม่ทำอะไรเพราะกลัว

### 2. โครงสร้าง try/catch

```text
try {
  // โค้ดที่อาจเกิด error
} catch (err) {
  // จัดการ error — err คือ Error object
} finally {
  // รันทุกครั้งไม่ว่าจะมี error หรือไม่ (optional)
}
```

### 3. Error Object

```text
err.name     → ชื่อ error เช่น "TypeError", "ReferenceError"
err.message  → ข้อความอธิบาย error
err.stack    → stack trace (ไม่ค่อยใช้ใน production)
```

### 4. throw — สร้าง Error เอง

```text
throw new Error('ข้อความอธิบายปัญหา')

ใช้เมื่อต้องการแจ้ง caller ว่า "เกิดปัญหา" เช่น:
  if (score < 0) throw new Error('score ต้องไม่ติดลบ')
```

## ⚠️ ข้อผิดพลาดที่มือใหม่มักทำ

```js
// ❌ ผิด — catch แบบเงียบ (ไม่ทำอะไรเลย)
try {
  riskyOperation()
} catch (err) {
  // ← ไม่มีอะไรเลย! error หายเงียบ ไม่รู้ว่าเกิดอะไร
}

// ✅ ถูก — อย่างน้อยต้อง log error
try {
  riskyOperation()
} catch (err) {
  console.log('Error:', err.message)
}
```

```js
// ❌ ผิด — try ครอบทั้งหมดโดยไม่จำเป็น
try {
  const name = 'Alice'   // บรรทัดนี้ไม่มีทาง error
  const greeting = `Hello ${name}`
  riskyOperation()       // บรรทัดนี้ต่างหากที่อาจ error
} catch (err) { ... }

// ✅ ถูก — try เฉพาะส่วนที่อาจ error
const name = 'Alice'
const greeting = `Hello ${name}`
try {
  riskyOperation()
} catch (err) { ... }
```

---

## 💻 ตัวอย่างโค้ด (Code Implementation)

::: code-group
```js [01-basic-try-catch.js]
// ดักค่าที่ทำให้ crash
const parseAge = (input) => {
  const age = parseInt(input)
  if (isNaN(age)) throw new Error(`"${input}" ไม่ใช่ตัวเลข`)
  if (age < 0)    throw new Error('อายุต้องไม่ติดลบ')
  return age
}

try {
  console.log(parseAge('25'))    // 25
  console.log(parseAge('abc'))   // throw!
} catch (err) {
  console.log('Error:', err.message)
}

console.log('โปรแกรมยังทำงานต่อได้')
```

```js [02-finally.js]
// finally รันเสมอ — ใช้กับ cleanup
const readData = (shouldFail) => {
  console.log('เปิดไฟล์...')
  try {
    if (shouldFail) throw new Error('ไฟล์เสีย')
    return 'ข้อมูล OK'
  } catch (err) {
    console.log('Error:', err.message)
    return null
  } finally {
    console.log('ปิดไฟล์แล้ว')   // รันทุกกรณี
  }
}

console.log(readData(false))
console.log(readData(true))
```
:::

**Expected Output:**
```
25
Error: "abc" ไม่ใช่ตัวเลข
โปรแกรมยังทำงานต่อได้
เปิดไฟล์...
ปิดไฟล์แล้ว
ข้อมูล OK
เปิดไฟล์...
Error: ไฟล์เสีย
ปิดไฟล์แล้ว
null
```

## 🎯 Mini Exercise

**โจทย์ที่ 1:** เขียนฟังก์ชัน `divide(a, b)` ที่:
- ถ้า `b` เป็น 0 → `throw new Error('หารด้วย 0 ไม่ได้')`
- ถ้าปกติ → คืนผลหาร

แล้วเรียกใช้ทั้งกรณีปกติและกรณี error ด้วย try/catch

**โจทย์ที่ 2:** โค้ดด้านล่างมีปัญหา — ถ้ารัน error จะ "หายเงียบ" โดยไม่รู้สาเหตุ แก้ให้ถูกต้อง:

```js
const getUser = (id) => {
  try {
    if (id <= 0) throw new Error('id ไม่ถูกต้อง')
    return { id, name: `user${id}` }
  } catch (e) {
  }
}

console.log(getUser(-1))
```

## 🔥 Challenge

**โจทย์:** เขียนฟังก์ชัน `safeParseJSON(str)` ที่:
- พยายาม `JSON.parse(str)`
- ถ้าสำเร็จ → คืน object
- ถ้า error (JSON ผิดรูปแบบ) → คืน `null` และ `console.log` ว่า parse ไม่สำเร็จ

ทดสอบด้วย `'{"name":"Alice"}'` และ `'not valid json'`

## 🗣️ ทบทวน

::: details ❓ finally ต่างจากโค้ดหลัง try/catch อย่างไร?
**คำตอบ:** โค้ดหลัง try/catch รันเฉพาะเมื่อ **ไม่มี error หรือ error ถูก catch แล้ว** — `finally` รัน **ทุกกรณี** รวมถึงกรณีที่มีการ `return` ใน try ด้วย
:::

::: details ❓ เมื่อไรควรใช้ throw?
**คำตอบ:** ใช้ `throw` เมื่อต้องการบอก caller ว่า "ฉันทำไม่ได้" เช่น input ผิด, ไม่พบข้อมูล, เงื่อนไขไม่ครบ — caller จะต้องจัดการด้วย try/catch
:::

## 📚 แหล่งอ้างอิง

| หัวข้อ | แหล่งอ้างอิง |
|--------|-------------|
| try...catch | [MDN — try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch) |
| Error object | [MDN — Error](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error) |
| throw | [MDN — throw](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw) |
