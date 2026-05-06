# เฉลย: try / catch

> ⚠️ **คำเตือน:** พยายามทำโจทย์ด้วยตัวเองก่อนที่จะเปิดดูเฉลย

## เฉลย Mini Exercise โจทย์ที่ 1

```js
const divide = (a, b) => {
  if (b === 0) throw new Error('หารด้วย 0 ไม่ได้')
  return a / b
}

try {
  console.log(divide(10, 2))   // 5
  console.log(divide(10, 0))   // throw!
} catch (err) {
  console.log('Error:', err.message)   // Error: หารด้วย 0 ไม่ได้
}
```

---

## เฉลย Mini Exercise โจทย์ที่ 2

โค้ดเดิมมีปัญหา: catch block ว่างเปล่า → error หายเงียบ

```js
// ✅ แก้แล้ว — เพิ่ม log และ return ค่าที่สมเหตุสมผล
const getUser = (id) => {
  try {
    if (id <= 0) throw new Error('id ไม่ถูกต้อง')
    return { id, name: `user${id}` }
  } catch (e) {
    console.log('Error:', e.message)
    return null
  }
}

console.log(getUser(-1))
// Error: id ไม่ถูกต้อง
// null
```

---

## เฉลย Challenge

```js
const safeParseJSON = (str) => {
  try {
    return JSON.parse(str)
  } catch (err) {
    console.log('parse ไม่สำเร็จ:', err.message)
    return null
  }
}

console.log(safeParseJSON('{"name":"Alice"}'))   // { name: 'Alice' }
console.log(safeParseJSON('not valid json'))      // parse ไม่สำเร็จ: ... → null
```

**อธิบาย:** `JSON.parse()` throw `SyntaxError` เมื่อ string ไม่ใช่ JSON ที่ถูกต้อง — `try/catch` ดักไว้แล้วคืน null แทน
