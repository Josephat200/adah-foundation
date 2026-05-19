#!/bin/bash
# Production build script for Render deployment
# This script builds the entire monorepo for production

set -e

echo "🔨 Building Adah Foundation Software for production..."

# Ensure pnpm is installed
if ! command -v pnpm &> /dev/null; then
  echo "📦 Installing pnpm..."
  npm install -g pnpm
fi

echo "📥 Installing dependencies..."
pnpm install --frozen-lockfile --prod=false

echo "✅ Running typecheck..."
pnpm run typecheck || true

echo "🏗️  Building libraries..."
pnpm run typecheck:libs

echo "🎨 Building frontend..."
PORT=3000 BASE_PATH=/ pnpm -F @workspace/adah-foundation run build

echo "🔧 Building API server..."
pnpm -F @workspace/api-server run build

echo "✨ Production build complete!"
echo "Frontend: artifacts/adah-foundation/dist"
echo "API: artifacts/api-server/dist"
