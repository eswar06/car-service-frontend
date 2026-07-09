# Car Service Frontend

React + Vite frontend for the Car Service Management app.

## Local setup

```bash
npm install
npm run dev
```

Create `.env` locally:

```bash
VITE_API_BASE_URL=https://car-service-backend-ts8p.onrender.com
```

## Vercel deployment

Use these settings:

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

Add this environment variable in Vercel:

```bash
VITE_API_BASE_URL=https://car-service-backend-ts8p.onrender.com
```
