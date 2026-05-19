#!/usr/bin/env bash
set -euo pipefail

# Usage: ./scripts/restore-db.sh <backup-file>
# WARNING: This will restore into the database pointed by DATABASE_URL and may
# overwrite data. Use with caution.

if [ "$#" -ne 1 ]; then
  echo "Usage: $0 <backup-file>"
  exit 1
fi

BACKUP_FILE="$1"
if [ ! -f "$BACKUP_FILE" ]; then
  echo "Backup file not found: $BACKUP_FILE"
  exit 1
fi

if [ -z "${DATABASE_URL:-}" ]; then
  echo "DATABASE_URL is not set. Aborting."
  exit 1
fi

echo "Restoring $BACKUP_FILE to database"
pg_restore --clean --no-owner --dbname "$DATABASE_URL" "$BACKUP_FILE"

echo "Restore complete"
