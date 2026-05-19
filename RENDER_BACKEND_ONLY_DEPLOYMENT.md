# Render Backend-Only Deployment Guide

This guide deploys only the API server to Render and keeps frontend deployment separate.

## 1) Push latest code

From repository root:

```bash
git pull
git checkout main
git push origin main
```

## 2) Create PostgreSQL on Render

1. Render Dashboard -> New -> PostgreSQL
2. Use name `adah-postgres`
3. Keep same region as your web service
4. After creation, keep the database attached for `DATABASE_URL`

## 3) Create backend web service

1. Render Dashboard -> New -> Web Service
2. Connect your GitHub repo
3. Choose Docker environment
4. Use `Dockerfile.backend` (or blueprint file `render.backend.yaml`)
5. Set Health Check Path to `/api/v1/health`

## 4) Configure backend environment variables

Set these on the backend service:

```bash
NODE_ENV=production
LOG_LEVEL=info
CORS_ORIGIN=https://your-frontend-domain.com
DATABASE_URL=<from Render PostgreSQL>
```

Important:
- Do not set `PORT` manually on Render.
- `CORS_ORIGIN` can be comma-separated for multiple frontend origins.

## 5) Deploy and verify backend

After deploy, verify:

```bash
curl https://your-backend-service.onrender.com/api/v1/health
```

Expected response:

```json
{"status":"ok"}
```

## 6) Run DB schema push

Run from repo root on your machine (or Render shell):

```bash
# bash/zsh
export DATABASE_URL="postgresql://..."
pnpm -F @workspace/db run push
```

For Windows PowerShell:

```powershell
$env:DATABASE_URL="postgresql://..."
pnpm -F @workspace/db run push
```

## 7) Frontend configuration for separate backend

If frontend is hosted elsewhere, set frontend env variable:

```bash
VITE_API_URL=https://your-backend-service.onrender.com
```

Notes:
- Keep only origin/base URL. The generated client already calls `/api/v1/*`.
- If you provide `https://.../api/v1`, the app trims that suffix automatically.

## 8) Post-deploy checklist

- Backend health returns `200` at `/api/v1/health`
- Render logs show "Server listening"
- Frontend can call backend without CORS errors
- Database connection succeeds (no `DATABASE_URL` errors)
