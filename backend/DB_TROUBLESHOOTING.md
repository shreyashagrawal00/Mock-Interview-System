# Database Troubleshooting

Pehle connection check chalao:

```bash
cd backend
npm run db:check
```

## Common errors

| Error | Matlab | Fix |
|-------|--------|-----|
| `uri parameter ... got "undefined"` | `.env` me Mongo URI nahi mila | `.env.example` ko `.env` copy karo aur URI daalo |
| `ECONNREFUSED 127.0.0.1:27017` | Local MongoDB chal hi nahi raha | MongoDB start karo ya Atlas URI use karo |
| `Authentication failed` | Username ya password galat | Atlas > Database Access me user check karo |
| `Server selection timed out` | IP allow nahi hai ya internet issue | Atlas > Network Access me IP add karo |
| `querySrv ENOTFOUND` | Connection string galat | Atlas se string dobara copy karo |

## Tips

- Password me special characters (`@`, `#`, `/`) ho to URL-encode karo.
- `.env` ko kabhi git me commit mat karo.
- Render par deploy karte time environment variables dashboard me set karo.
- Collections aur documents dekhne ke liye: `npm run db:stats`
