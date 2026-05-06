# เฉลย: Math & Number

> ⚠️ **คำเตือน:** พยายามทำโจทย์ด้วยตัวเองก่อนที่จะเปิดดูเฉลย

## เฉลย Mini Exercise โจทย์ที่ 1

```js
const calcAvg = (scores) => {
  const sum = scores.reduce((a, b) => a + b, 0)
  return Number((sum / scores.length).toFixed(2))
}

console.log(calcAvg([80, 90, 75, 85]))   // 82.5
console.log(calcAvg([100, 0]))           // 50
```

**อธิบาย:** `toFixed(2)` คืน string → ครอบด้วย `Number()` แปลงกลับเป็น number

---

## เฉลย Mini Exercise โจทย์ที่ 2

```js
const calcLastPage = (total, limit) => Math.ceil(total / limit)

console.log(calcLastPage(53, 10))   // 6
console.log(calcLastPage(50, 10))   // 5
console.log(calcLastPage(1, 10))    // 1
```

**อธิบาย:** `Math.ceil` ปัดขึ้นเสมอ — 53/10 = 5.3 → ปัดขึ้นเป็น 6

---

## เฉลย Challenge

```js
const randomScore = () => {
  const frontend = Math.floor(Math.random() * 26)   // 0–25
  const backend  = Math.floor(Math.random() * 41)   // 0–40
  return {
    frontend,
    backend,
    total: frontend + backend,
  }
}

console.log(randomScore())
console.log(randomScore())
console.log(randomScore())
```

**อธิบาย:** `Math.random() * 26` สุ่ม 0–25.999... แล้ว `Math.floor` ตัดทศนิยมทิ้งให้เหลือ integer 0–25
