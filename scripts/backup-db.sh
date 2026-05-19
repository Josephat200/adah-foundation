#!/usr/bin/env bash
set -euo pipefail

# Usage: ./scripts/backup-db.sh [output-file]
# Requires: pg_dump available in PATH and DATABASE_URL env var set

OUT=${1:-"backups/backup-$(date +%Y%m%d-%H%M%S).dump"}
mkdir -p $(dirname "$OUT")

if [ -z "${DATABASE_URL:-}" ]; then
  echo "DATABASE_URL is not set. Aborting."
  exit 1
fi

echo "Creating DB backup to $OUT"
pg_dump "$DATABASE_URL" -Fc -f "$OUT"

echo "Backup complete: $OUT"
