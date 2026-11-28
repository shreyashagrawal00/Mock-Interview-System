# Database Documentation

**Database:** MongoDB (local ya Atlas) | **ODM:** Mongoose

## Collections

### sessions
Har interview ke liye ek Session document. Isme store hota hai:
- interview mode (Standard / Timed / STAR / Code Sandbox)
- role aur seniority
- questions, user answers aur AI feedback (scores)
- bookmarked questions
- timestamps (history aur analytics ke liye)

## Files
- `config/db.js`: MongoDB connection
- `models/Session.js`: Session schema
- `config/roles.js`: selectable job roles

## Local setup
1. MongoDB install karo ya Atlas free cluster banao
2. `backend/.env` me `MONGODB_URI` set karo
3. `npm install && node server.js`

## Atlas setup
1. Cluster banao, Database Access me user add karo
2. Network Access me IP allow karo (Render ke liye 0.0.0.0/0)
3. Connection string `MONGODB_URI` me daalo
## API aur Database mapping

| Endpoint | Database kaam |
|----------|---------------|
| `POST /api/session/start` | Naya Session document banata hai |
| `POST /api/session/:id/answer` | Answer aur AI score session me save karta hai |
| `GET /api/session/:id` | Ek session aur uska transcript padhta hai |
| `GET /api/session` | Session history list padhta hai |
| `POST /api/session/:id/restart` | Same role ke liye session dobara shuru karta hai |
| `POST /api/session/:id/question/:index/model-answer` | Benchmark answer session me save karta hai |
| `POST /api/session/:id/question/:index/bookmark` | Question ka bookmark toggle karta hai |
| `GET /api/session/analytics/overview` | Saare sessions se stats aur trends nikalta hai |
| `DELETE /api/session/:id` | Session document delete karta hai |

`GET /api/health` aur `GET /api/roles` ka database se koi lena dena nahi hai (roles `config/roles.js` se aate hain).

## Useful scripts

```bash
npm run db:check   # connection test
npm run db:stats   # collections aur document count
```

Troubleshooting ke liye `DB_TROUBLESHOOTING.md` dekho.
