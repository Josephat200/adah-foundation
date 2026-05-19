#!/bin/bash
# Quick start deployment script for Render

echo "🚀 Adah Foundation - Render Deployment Quick Start"
echo "=================================================="
echo ""

# Check Git is available
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

echo "✅ Prerequisites:"
echo "  - Node.js 24+ installed"
echo "  - pnpm package manager"
echo "  - GitHub account with repo"
echo "  - Render.com account"
echo ""

echo "📋 Deployment Checklist:"
echo ""

echo "1️⃣  Verify local setup"
echo "   Command: pnpm install && pnpm run typecheck && pnpm run build"
echo ""

echo "2️⃣  Commit and push all changes"
echo "   Commands:"
echo "   $ git add ."
echo "   $ git commit -m 'Prepare for Render deployment'"
echo "   $ git push origin main"
echo ""

echo "3️⃣  Deploy to Render"
echo "   Option A (Recommended): Push render.yaml"
echo "     - Go to render.com/dashboard"
echo "     - Click 'New' → 'Blueprint'  (if using render.yaml)"
echo "     - Select your GitHub repo"
echo "     - Render auto-deploys based on render.yaml"
echo ""
echo "   Option B: Manual Setup"
echo "     - Create Web Service: Express app with Docker"
echo "     - Create PostgreSQL: Free tier or Pro"
echo "     - Add environment variables from .env.production"
echo ""

echo "4️⃣  Post-deployment"
echo "   - Wait 5-10 minutes for build to complete"
echo "   - Check Render Dashboard logs for errors"
echo "   - Test /health endpoint"
echo "   - Verify frontend loads at app root"
echo ""

echo "📚 Full Documentation: RENDER_DEPLOYMENT.md"
echo ""

echo "🔗 Important Links:"
echo "   - Render Docs: https://render.com/docs"
echo "   - Your App: https://your-app-name.onrender.com"
echo ""
