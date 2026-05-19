# Render Deployment Checklist

## Pre-Deployment Setup (Complete Locally First)

### 1. Environment Configuration
- [ ] Create `.env.production` with all required variables
- [ ] Test locally with `NODE_ENV=production`
- [ ] Verify all environment variables are documented

### 2. Code Quality
- [ ] Run `pnpm run typecheck` - all checks pass
- [ ] Run `pnpm run build` - builds without errors
- [ ] No `console.log()` statements in production code (use logger)
- [ ] Test API `/health` endpoint locally

### 3. Database Readiness
- [ ] Database schema is final and tested
- [ ] Migrations are documented in `lib/db/`
- [ ] Connection string format verified
- [ ] Test with local PostgreSQL

### 4. Git Repository
- [ ] All files committed to git
- [ ] No `.env` files with secrets committed
- [ ] `.gitignore` includes sensitive files
- [ ] `render.yaml` committed (for Blueprint deployment)
- [ ] Push to GitHub main branch

## Render Deployment

### 5. Render Setup (Option A: Blueprint - Recommended)
- [ ] Go to https://render.com/dashboard
- [ ] Click "New" → "Blueprint" (or "New" → "Web Service")
- [ ] Select GitHub repository
- [ ] Authorize Render with GitHub
- [ ] Choose main branch
- [ ] Click "Deploy"

### 6. Render Setup (Option B: Manual Web Service)
- [ ] Create Web Service in Render Dashboard
- [ ] Set Name: `adah-foundation-api`
- [ ] Set Environment: `Docker`
- [ ] Set Dockerfile path: `./Dockerfile`
- [ ] Set Region: Ohio (or preferred)
- [ ] Set Plan: Free (start here)
- [ ] Enable Auto-Deploy: Yes

### 7. Database Setup
- [ ] Create PostgreSQL instance
- [ ] Set Name: `adah-postgres`
- [ ] Copy connection string
- [ ] Add `DATABASE_URL` to Web Service environment variables

### 8. Environment Variables
Add these to your Web Service on Render:
```
NODE_ENV=production
PORT=8080
LOG_LEVEL=info
VITE_API_URL=/api/v1
DATABASE_URL=<Render will provide>
CORS_ORIGIN=https://your-app.onrender.com
```

### 9. Build & Deploy
- [ ] Push code to GitHub
- [ ] Render auto-detects changes
- [ ] Monitor build in Render Dashboard (takes 5-10 min)
- [ ] Check logs for errors
- [ ] Wait for "Service is live" message

## Post-Deployment Validation

### 10. Health Checks
- [ ] Visit https://your-app.onrender.com/health
  - Should return: `{"status":"ok","timestamp":"..."}`
- [ ] Check Render Dashboard health status is "Live"
- [ ] View logs for any errors

### 11. Frontend Testing
- [ ] Visit https://your-app.onrender.com (home page loads)
- [ ] Check browser console for API errors
- [ ] Verify frontend can reach API at `/api/v1/*`
- [ ] Test a few key features

### 12. API Testing
```bash
# Test API health
curl https://your-app.onrender.com/health

# Test CORS
curl -i -X OPTIONS https://your-app.onrender.com/api/v1/health \
  -H "Origin: https://your-app.onrender.com"

# Test actual endpoints
curl https://your-app.onrender.com/api/v1/status
```

### 13. Database Verification
- [ ] Database shows in Render Dashboard
- [ ] Check database shell for tables
- [ ] Verify data persistence

### 14. Performance
- [ ] Test page load time < 3 seconds
- [ ] Check Render Dashboard metrics
- [ ] Verify no obvious memory leaks in logs

## Troubleshooting

### Build Failures
**Symptom**: Build fails during Docker build
**Solutions**:
- [ ] Check build logs for specific error
- [ ] Verify `pnpm-lock.yaml` is committed
- [ ] Ensure all dependencies in `package.json`
- [ ] Test build locally: `docker build .`

### Runtime Failures
**Symptom**: Service crashes after deploy
**Solutions**:
- [ ] Check logs for error message
- [ ] Verify `DATABASE_URL` is set
- [ ] Ensure `NODE_ENV=production`
- [ ] Check `PORT=8080` is set
- [ ] Verify database is running

### Database Connection Issues
**Symptom**: "Cannot connect to database"
**Solutions**:
- [ ] Check `DATABASE_URL` in environment
- [ ] Verify PostgreSQL instance is running
- [ ] Test connection from Render shell
- [ ] Check database user credentials
- [ ] Ensure firewall allows connections

### Frontend Not Loading
**Symptom**: Home page shows 404 or blank
**Solutions**:
- [ ] Verify frontend build succeeded in logs
- [ ] Check Vite build output in Docker logs
- [ ] Ensure `BASE_PATH=/` in build command
- [ ] Verify `dist/` folder created and has `index.html`

### API Not Responding
**Symptom**: `/health` returns 404
**Solutions**:
- [ ] Check logs for "Server listening"
- [ ] Verify `PORT=8080` environment variable
- [ ] Check if health endpoint exists in code
- [ ] Look for Node.js errors in startup

## Monitoring

### Continuous Monitoring Checklist
- [ ] Subscribe to Render alerts
- [ ] Check logs daily for errors
- [ ] Monitor resource usage in Dashboard
- [ ] Track performance metrics

### Log Analysis
- [ ] Search for ERROR level logs
- [ ] Watch for repeated connection timeouts
- [ ] Monitor query performance
- [ ] Check for memory warnings

## Scaling

### When to Scale
- [ ] Traffic exceeds Free tier limits (visits/compute)
- [ ] Response times > 2 seconds consistently
- [ ] Database shows performance warnings
- [ ] Memory usage constantly high

### Scale Up Options
1. Upgrade to Pro Plan ($7/month base)
2. Upgrade database to Pro
3. Add Redis cache if needed
4. Enable auto-scaling for peak times

## Rollback Plan

### If Deployment Goes Wrong
1. [ ] Render automatically keeps previous deployment
2. [ ] Click "Deploy" dropdown → select previous version
3. [ ] Or push fix to GitHub and redeploy
4. [ ] Monitor logs during rollback

### Before Major Changes
- [ ] Create backup of database
- [ ] Test changes locally first
- [ ] Have rollback plan ready
- [ ] Schedule deployment for low-traffic time

## Security Checklist

- [ ] No API keys/secrets in `.env` committed to git
- [ ] All environment variables are secrets/config in Render
- [ ] CORS is properly configured for production domain
- [ ] DATABASE_URL uses strong password
- [ ] SSL/TLS enabled (automatic on Render)
- [ ] No debug mode in production (`NODE_ENV=production`)

## Documentation

- [ ] Update README with deployment instructions
- [ ] Document all environment variables
- [ ] Keep RENDER_DEPLOYMENT.md up to date
- [ ] Document any special setup steps
- [ ] Create runbook for common issues

## Success Criteria

✅ Deployment is complete when:
- [ ] `/health` endpoint returns 200 OK
- [ ] Frontend loads without 404 errors
- [ ] API endpoints respond correctly
- [ ] Database persists data across deploys
- [ ] Logs show no ERROR level messages
- [ ] Page loads in < 3 seconds
- [ ] All critical features work

---

**Deployment Date**: ___________  
**Deployed By**: ___________  
**Version**: ___________  
**Notes**: _______________________________________________________
