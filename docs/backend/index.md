# Backend Development

Backend API มีคะแนนสูงสุดใน Marking Scheme

## Marking Scheme

| Area | Score |
|------|-------|
| **Backend API** | **40** |
| Frontend | 25 |
| Integration & Business Rules | 20 |
| Deployment in LAN | 10 |
| Code Quality | 5 |
| **Total** | **100** |

::: tip ทำ Backend ให้ดีที่สุดก่อน
40 คะแนนจาก backend + 20 คะแนน integration = **60 คะแนน** — ทำ backend ให้ครบก่อนแล้วค่อยไป frontend
:::

---

## หัวข้อที่ต้องเรียน

| # | หัวข้อ | ความยาก | คะแนนที่เกี่ยวข้อง |
|---|--------|--------|-------------------|
| 1 | JavaScript พื้นฐาน | ⭐⭐ | ฐานของทุกอย่าง |
| 2 | Node.js + Express | ⭐⭐ | Backend API 40 คะแนน |
| 3 | Database (mysql2) | ⭐⭐⭐ | Backend API 40 คะแนน |
| 4 | JWT Authentication | ⭐⭐⭐ | Backend + Integration |
| 5 | Middleware | ⭐⭐⭐ | Backend + Integration |
| 6 | Business Logic & Rules | ⭐⭐⭐ | Integration 20 คะแนน |

---

## เส้นทางการเรียน (แนะนำ)

```
วันที่ 1–2    JavaScript พื้นฐาน
              async/await → destructuring → optional chaining → try/catch

วันที่ 3–4    Node.js + Express
              CommonJS → dotenv → routing → req/res → HTTP status codes

วันที่ 5–7    Database (mysql2)
              pool.execute → JOIN → COUNT/AVG → RANK() OVER

วันที่ 8–9    JWT Authentication
              bcryptjs → jwt.sign/verify → full auth flow

วันที่ 10–11  Middleware
              next() → guard pattern → authenticate → role → autoClose

วันที่ 12–13  Business Logic
              session state → business rules → response format → pagination
```

---

## API Endpoints ทั้งหมด (18 endpoints)

| Method | Endpoint | Role |
|--------|----------|------|
| POST | /api/login | all |
| POST | /api/logout | all |
| GET | /api/config | all |
| GET | /api/tasks | all |
| GET | /api/my-submission | candidate |
| POST | /api/my-submission | candidate |
| PUT | /api/my-submission | candidate |
| GET | /api/my-result | candidate |
| GET | /api/candidates | judge |
| GET | /api/submissions | judge |
| PUT | /api/session/start | judge |
| PUT | /api/session/close | judge |
| POST | /api/submissions/:id/recheck | judge |
| PUT | /api/results/:candidate_id/confirm | judge |
| GET | /api/statistics/summary | manager |
| GET | /api/statistics/ranking | manager |
| GET | /api/statistics/status | manager |
| GET | /api/report | manager |
