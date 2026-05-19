#!/bin/bash
# Quick start deployment script for Railway

set -e

echo "Adah Foundation - Railway Deployment Quick Start"
echo "==============================================="

echo "1) Verify local build"
echo "   pnpm install"
echo "   pnpm run typecheck"
echo "   pnpm run build"
echo ""

echo "2) Commit and push"
echo "   git add ."
echo "   git commit -m 'Prepare for Railway deployment'"
echo "   git push origin main"
echo ""

echo "3) Railway setup"
echo "   - Create a new project from GitHub repo"
echo "   - Railway will detect railway.json + Dockerfile"
echo "   - Add PostgreSQL service and attach to app"
echo ""

echo "4) Environment variables"
echo "   NODE_ENV=production"
echo "   LOG_LEVEL=info"
echo "   VITE_API_URL=/api/v1"
echo "   CORS_ORIGIN=https://your-frontend-domain.com"
echo "   DATABASE_URL=<from Railway PostgreSQL>"
echo ""

echo "5) Post deploy checks"
echo "   - /health returns status ok"
echo "   - /api/v1/health returns status ok"
echo ""
