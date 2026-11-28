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