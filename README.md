# Signal — Full-Stack Traffic Analytics Dashboard

A full-stack web analytics app: an Express API that ingests page-view events
and aggregates them, and a React + Recharts dashboard that visualizes traffic,
top pages, devices, referrers, and countries.

```
scholarx-analytics/
├── backend/     Express API + JSON datastore
└── frontend/    React + Vite dashboard
```

## Features

- `POST /api/events` — ingest a page-view/session event
- Aggregation endpoints: summary, timeseries, top pages, devices, referrers, countries
- Dashboard with live-updating charts, a bounce-rate indicator, and a signature
  "pulse" waveform built from real session data
- Demo seed script that generates 30 days of realistic traffic instantly
- No native/binary dependencies — deploys anywhere Node runs

## 1. Run it locally

**Backend**
```bash
cd backend
npm install
cp .env.example .env
npm run seed      # loads 30 days of demo traffic (optional but recommended)
npm start          # runs on http://localhost:4000
```

**Frontend** (in a second terminal)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev         # runs on http://localhost:5173
```

Open http://localhost:5173 — you should see the dashboard populated with demo
data.

## 2. Deploy the backend (Render)

1. Push this repo to GitHub.
2. On [render.com](https://render.com) → **New → Web Service** → connect the repo.
3. Root directory: `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add an environment variable `CORS_ORIGIN` set to your deployed frontend
   URL (you can set it after step 3 below and redeploy).
7. Deploy. Render gives you a URL like `https://signal-api.onrender.com`.

Railway or Fly.io work the same way — any platform that runs `npm install &&
npm start` on a Node service is fine, since there's no database server or
native build step required.

## 3. Deploy the frontend (Vercel)

1. On [vercel.com](https://vercel.com) → **New Project** → import the same repo.
2. Root directory: `frontend`
3. Framework preset: Vite (auto-detected)
4. Add environment variable `VITE_API_URL` = your Render backend URL from
   step 2 (e.g. `https://signal-api.onrender.com`)
5. Deploy. Vercel gives you the live dashboard URL — that's what you submit.

Netlify works the same way (build command `npm run build`, publish directory
`dist`).

## 4. Sending real events (optional)

Anywhere in a real site or app, send a `POST` request on page load:

```js
fetch("https://your-api-url/api/events", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    page: window.location.pathname,
    referrer: document.referrer || "direct",
    device: /Mobi/.test(navigator.userAgent) ? "mobile" : "desktop",
    sessionId: localStorage.getItem("sid") || crypto.randomUUID(),
  }),
});
```

## Notes on the data layer

Events are stored in `backend/data/events.json`. That's intentional for a
project like this: zero setup, zero native modules, works on every hosting
platform without a build step. If you outgrow it, swap `backend/db.js` for a
Postgres or MongoDB-backed version — the route handlers only call
`readAll()` / `addEvent()`, so nothing else needs to change.

## Tech stack

- **Backend**: Node.js, Express, JSON file storage
- **Frontend**: React, Vite, Recharts
- **Fonts**: Space Grotesk (display), Inter (body), JetBrains Mono (data)
