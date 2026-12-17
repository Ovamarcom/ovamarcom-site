#!/usr/bin/env bash
set -euo pipefail

# ===== Config =====
SSH_HOST="ovamarcom-hostinger"
REMOTE_PATH="/home/USER/domains/example.com/public_html"
LOCAL_BUILD="./out"
PRESERVE=("other-project-a" "other-project-b")  # folders on the server to NEVER touch

# ===== Colors =====
GREEN='\033[0;32m'; RED='\033[0;31m'; YELLOW='\033[1;33m'; NC='\033[0m'

echo -e "${YELLOW}▶ Step 1/5${NC}  Building static export..."
npm run build

if [ ! -d "$LOCAL_BUILD" ]; then
  echo -e "${RED}✗ Build failed — $LOCAL_BUILD not found${NC}"; exit 1
fi

BUILD_SIZE=$(du -sh "$LOCAL_BUILD" | cut -f1)
FILE_COUNT=$(find "$LOCAL_BUILD" -type f | wc -l | tr -d ' ')
echo -e "${GREEN}✓ Build ready${NC}  size=${BUILD_SIZE}  files=${FILE_COUNT}"
echo

echo -e "${YELLOW}▶ Step 2/5${NC}  Dry-run preview (no changes yet)..."
RSYNC_EXCLUDES=""
for dir in "${PRESERVE[@]}"; do
  RSYNC_EXCLUDES="$RSYNC_EXCLUDES --exclude=/$dir"
done

# Show what would change
rsync -avz --delete --dry-run $RSYNC_EXCLUDES \
  "$LOCAL_BUILD/" "$SSH_HOST:$REMOTE_PATH/" | tail -30

echo
echo -e "${YELLOW}▶ Step 3/5${NC}  Confirmation gate"
echo -e "About to deploy to ${GREEN}https://ovamarcom.tech${NC}"
echo -e "Server path: ${REMOTE_PATH}"
echo -e "Preserving on server: ${PRESERVE[*]}"
read -p "Deploy now? (yes/no): " CONFIRM

if [ "$CONFIRM" != "yes" ]; then
  echo -e "${RED}✗ Deployment cancelled.${NC}"; exit 0
fi

echo
echo -e "${YELLOW}▶ Step 4/5${NC}  Uploading via rsync..."
rsync -avz --delete $RSYNC_EXCLUDES \
  "$LOCAL_BUILD/" "$SSH_HOST:$REMOTE_PATH/"

echo
echo -e "${YELLOW}▶ Step 5/5${NC}  Verifying..."
STATUS=$(curl -sI "https://ovamarcom.tech" | head -1)
echo -e "HTTP: $STATUS"

echo -e "${GREEN}✓ Deployment complete${NC}"
echo -e "  → https://ovamarcom.tech"
echo -e "  → deployed at $(date '+%Y-%m-%d %H:%M:%S')"
