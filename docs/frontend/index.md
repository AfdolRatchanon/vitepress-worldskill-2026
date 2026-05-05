# Frontend Development

::: warning เนื้อหากำลังจะมา
บทเรียน Frontend อยู่ในระหว่างการเตรียม จะครอบคลุมหัวข้อด้านล่างนี้
:::

## หัวข้อที่จะสอน

| # | หัวข้อ | ความยาก |
|---|--------|--------|
| 1 | React พื้นฐาน: useState, useEffect | ⭐⭐ |
| 2 | Context API + AuthContext | ⭐⭐⭐ |
| 3 | axios + JWT header | ⭐⭐ |
| 4 | React Router + Protected Route | ⭐⭐⭐ |
| 5 | Tailwind CSS + Responsive Design | ⭐⭐ |
| 6 | Custom Hooks (useCountdown) | ⭐⭐⭐ |
| 7 | File Download (URL.createObjectURL) | ⭐⭐ |

## Marking Scheme (Frontend)

| Area | Score |
|------|-------|
| Login page | – |
| Candidate Dashboard (countdown, form, result) | – |
| Judge Dashboard (table, session control, recheck) | – |
| Manager Dashboard (stats, ranking, export) | – |
| **Frontend รวม** | **25** |

## ระหว่างนี้ — ศึกษาจากโค้ดในโปรเจกต์

- `frontend/src/contexts/AuthContext.jsx` — JWT store + login/logout
- `frontend/src/services/api.js` — axios instance + interceptor
- `frontend/src/router/ProtectedRoute.jsx` — role-based routing
- `frontend/src/hooks/useCountdown.js` — countdown timer logic
