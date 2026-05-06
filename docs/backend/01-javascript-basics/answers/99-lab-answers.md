# เฉลย: Lab JavaScript พื้นฐาน

> ⚠️ **คำเตือน:** พยายามทำ lab ด้วยตัวเองให้ครบก่อนที่จะเปิดดูเฉลย

## เฉลยครบถ้วน

```js
const users = [
  { id: 1, username: 'candidate01', role: 'candidate' },
  { id: 2, username: 'candidate02', role: 'candidate' },
  { id: 3, username: 'candidate03', role: 'candidate' },
  { id: 4, username: 'judge01',     role: 'judge' },
]

const submissions = [
  { id: 1, candidateId: 1, status: 'checked', score: 85.5 },
  { id: 2, candidateId: 2, status: 'checked', score: 92.0 },
  { id: 3, candidateId: 3, status: 'pending', score: null },
]

const delay = (ms) => new Promise(r => setTimeout(r, ms))

const queryUsers = async () => {
  await delay(50)
  return users.filter(u => u.role === 'candidate')
}

const querySubmissions = async () => {
  await delay(50)
  return submissions
}

const buildRanking = (candidates, subs) =>
  candidates
    .map(user => {
      const sub = subs.find(s => s.candidateId === user.id)
      return {
        username: user.username,
        status:   sub?.status ?? 'ไม่มีข้อมูล',
        score:    sub?.score ?? null,
      }
    })
    .sort((a, b) => {
      if (b.score === null) return -1
      if (a.score === null) return 1
      return b.score - a.score
    })
    .map((item, i) => ({ rank: i + 1, ...item }))

const calcAvg = (ranked) => {
  const checked = ranked.filter(r => r.score !== null)
  if (checked.length === 0) return 0
  const sum = checked.reduce((a, r) => a + r.score, 0)
  return Number((sum / checked.length).toFixed(2))
}

const buildReport = (ranked) => {
  const rows = ranked.map(r => {
    const scoreStr = r.score !== null ? `${r.score.toFixed(2)} คะแนน` : 'ยังไม่มีผล'
    return `#${r.rank} | ${r.username} | ${scoreStr}`
  })
  return `=== ผลการแข่งขัน ===\n${rows.join('\n')}\n\nเฉลี่ย: ${calcAvg(ranked)} คะแนน`
}

const buildFullReport = async () => {
  const [candidates, subs] = await Promise.all([queryUsers(), querySubmissions()])
  return buildReport(buildRanking(candidates, subs))
}

const run = async () => {
  try {
    console.log(await buildFullReport())
  } catch (err) {
    console.log('Lab Error:', err.message)
  }
}

run()
```

**Expected Output:**
```
=== ผลการแข่งขัน ===
#1 | candidate02 | 92.00 คะแนน
#2 | candidate01 | 85.50 คะแนน
#3 | candidate03 | ยังไม่มีผล

เฉลี่ย: 88.75 คะแนน
```

## Concept ที่ใช้ในเฉลย

| บรรทัด | Concept |
|--------|---------|
| `filter`, `map`, `find`, `sort`, `reduce` | Array methods (05) |
| `Promise.all` + `async/await` | Async Patterns (09) + async/await (10) |
| `sub?.status ?? 'ไม่มีข้อมูล'` | Optional Chaining (06) |
| `{ rank: i + 1, ...item }` | Destructuring & Spread (04) |
| `.toFixed(2)` | Math & Number (07) |
| Template Literals `` `#${r.rank}...` `` | Template Literals (03) |
| `try/catch` | try/catch (08) |
