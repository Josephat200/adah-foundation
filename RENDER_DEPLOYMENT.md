# Render Deployment Guide - Adah Foundation Software

## Overview
This is a full-stack monorepo deployed on Render with:
- **Backend API**: Express.js (Node.js)
- **Frontend**: React + Vite
- **Database**: PostgreSQL
- **Package Manager**: pnpm

## Deployment Steps

### 1. Prerequisites
- Render.com account
- GitHub repository connected to Render

### 2. Automatic Deployment with `render.yaml`

Option A: Use the `render.yaml` configuration file (Recommended)
```bash
# Push to GitHub - Render will auto-detect render.yaml
git push origin main
```

The `render.yaml` file will:
- ✅ Build using Docker
- ✅ Provision PostgreSQL database
- ✅ Set up environment variables
- ✅ Configure health checks

### 3. Manual Deployment (if render.yaml not recognized)

1. **Create Web Service**
   - Go to Render Dashboard → New → Web Service
   - Connect GitHub repo
   - Settings:
     - Name: `adah-foundation-api`
     - Environment: `Docker`
     - Dockerfile path: `./Dockerfile`
     - Auto-deploy: Yes

2. **Create PostgreSQL Database**
   - Go to Render Dashboard → New → PostgreSQL
   - Settings:
     - Name: `adah-postgres`
     - Database: `adah_foundation`
     - User: `adah_user`
     - Region: Same as web service

3. **Configure Environment Variables**
   Add these to your Web Service:
   ```
   NODE_ENV=production
   PORT=8080
   LOG_LEVEL=info
   VITE_API_URL=/api/v1
   DATABASE_URL=<Render will provide>
   ```

### 4. Post-Deployment Tasks

1. **Run Database Migrations** (if any)
   ```bash
   # In Render Shell
   pnpm run db:push
   ```

2. **Monitor Logs**
   - Render Dashboard → Logs tab
   - Look for "Server listening" confirmation

3. **Test Health Check**
   ```bash
   curl https://your-app-name.onrender.com/health
   # Should return: {"status":"ok","timestamp":"..."}
   ```

## Directory Structure

```
├── artifacts/
│   ├── api-server/          # Express backend
│   │   ├── src/
│   │   ├── dist/            # Build output
│   │   └── package.json
│   └── adah-foundation/     # React frontend
│       ├── src/
│       ├── dist/            # Build output (served by API)
│       └── package.json
├── lib/
│   ├── api-zod/            # Shared Zod schemas
│   ├── api-client-react/   # React API client
│   └── db/                 # Drizzle ORM database
├── Dockerfile              # Multi-stage production build
├── render.yaml            # Render deployment config
└── pnpm-workspace.yaml    # Monorepo configuration
```

## Important Configuration Details

### API Base URL
- **Development**: `http://localhost:8080/api`
- **Production**: `/api/v1` (same-origin, no absolute URL needed)

The frontend is served from the same API server, so relative paths work perfectly.

### Port Configuration
- API listens on port **8080** (mapped to 80 via Render routing)
- Frontend served at root `/`
- API endpoints at `/api/v1/*`
- Health check at `/health`

### Build Process
The Docker build:
1. **Stage 1 (deps)**: Install dependencies with pnpm
2. **Stage 2 (builder)**: TypeScript compilation
3. **Stage 3 (frontend-builder)**: React build with Vite
4. **Stage 4 (runtime)**: Minimal Alpine image with production dependencies

### Database Migrations
The database uses Drizzle ORM. Schema is in `lib/db/src/schema/`.

To apply migrations in production:
```bash
# Via Render Shell
pnpm -F @workspace/db run push
```

## Troubleshooting

### Build Fails
- Check logs: `git log` and Render build logs
- Ensure `pnpm-lock.yaml` is committed
- Verify all dependencies are in `package.json`

### Database Connection Issues
- Verify `DATABASE_URL` is set in environment
- Check PostgreSQL instance is running on Render
- Ensure connection string format: `postgresql://user:pass@host:5432/db`

### Frontend Not Loading
- Check frontend build output in Render logs
- Verify `VITE_API_URL=/api/v1` is set
- Check browser console for API call failures

### API Not Responding
- Check "Server listening" message in logs
- Verify PORT environment variable (should be 8080)
- Test `/health` endpoint

## Local Development

```bash
# Install dependencies
pnpm install

# Development servers
pnpm -F @workspace/adah-foundation run dev    # Frontend on 3000
pnpm -F @workspace/api-server run dev         # API on 8080

# Production build
pnpm run build

# Start production server (local)
NODE_ENV=production PORT=8080 pnpm -F @workspace/api-server run start
```

## Environment Variables Reference

| Variable | Required | Example | Notes |
|----------|----------|---------|-------|
| `NODE_ENV` | Yes | `production` | Must be `production` for Render |
| `PORT` | Yes | `8080` | Render assigns this |
| `DATABASE_URL` | Yes | `postgresql://...` | Rendered provides automatically |
| `VITE_API_URL` | No | `/api/v1` | Frontend API base path |
| `LOG_LEVEL` | No | `info` | Pino log level |

## Monitoring & Logs

Access logs via Render Dashboard:
- Real-time logs stream
- Filter by level (info, warn, error)
- Search by keyword

Use structured logging:
```javascript
logger.info({ userId, action }, "User action");
logger.error({ err }, "Error occurred");
```

## Scaling

As traffic grows on Render Free Plan → Free Plan Pro → Paid Plans

- **Free Plan**: Good for prototyping, light traffic
- **Pro Plan**: Better for production, $7/month minimum
- **Paid**: Pay-as-you-go for high-traffic apps

## Support

For deployment issues:
1. Check Render documentation: https://render.com/docs
2. Review logs in Render Dashboard
3. Verify all environment variables are set
4. Test locally first: `NODE_ENV=production pnpm run build && pnpm -F @workspace/api-server run start`
