# เฉลย: Template Literals

> ⚠️ **คำเตือน:** พยายามทำโจทย์ด้วยตัวเองก่อนที่จะเปิดดูเฉลย

## เฉลย Mini Exercise โจทย์ที่ 1

```js
const greet = (name, score) =>
  `สวัสดี ${name}! คุณได้ ${score} คะแนน — ${score >= 60 ? 'ผ่าน' : 'ไม่ผ่าน'}`

console.log(greet('Alice', 85))   // สวัสดี Alice! คุณได้ 85 คะแนน — ผ่าน
console.log(greet('Bob', 45))     // สวัสดี Bob! คุณได้ 45 คะแนน — ไม่ผ่าน
```

**อธิบาย:** ternary `score >= 60 ? 'ผ่าน' : 'ไม่ผ่าน'` ใส่ใน `${}` ได้โดยตรง

---

## เฉลย Mini Exercise โจทย์ที่ 2

```js
const id        = 3
const status    = 'open'
const remaining = 45

const info = `session #${id}
status: ${status}
เหลือเวลา: ${remaining} นาที`

console.log(info)
```

---

## เฉลย Challenge

```js
const buildRow = (rank, name, score) =>
  `#${rank} | ${name} | ${score} คะแนน`

console.log(buildRow(1, 'Alice',   92))
console.log(buildRow(2, 'Bob',     85))
console.log(buildRow(3, 'Charlie', 78))
```

**Expected Output:**
```
#1 | Alice | 92 คะแนน
#2 | Bob | 85 คะแนน
#3 | Charlie | 78 คะแนน
```
