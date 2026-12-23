#!/bin/zsh
# Fail fast so a missing papers/ directory or asset copy cannot deploy a
# broken bundle. NULL_GLOB still lets unmatched globs such as *.png expand
# to nothing instead of aborting the copy.
set -e
# Unmatched globs must not abort the copy. There is no root-level *.png,
# and zsh nomatch used to fail the whole cp, so the jpegs never shipped.
setopt NULL_GLOB

# --- Configuration ---
PROJECT_NAME="jhfnetboy"
DEPLOY_DIR=".deploy_staging"

echo "🚀 Preparing deployment for Cloudflare Pages: $PROJECT_NAME..."

# 1. Create a clean staging directory
rm -rf "$DEPLOY_DIR"
mkdir -p "$DEPLOY_DIR/papers"

# 2. Copy static assets. papers/ is linked from the HTML pages.
echo "📦 Collecting static assets..."
cp -f *.html *.js *.jpeg *.jpg *.png "$DEPLOY_DIR/"
cp -f papers/* "$DEPLOY_DIR/papers/"

# 3. Deploy using Wrangler
# Note: This assumes wrangler is installed and authenticated
echo "☁️  Uploading to Cloudflare Pages..."
pnpm dlx wrangler pages deploy "$DEPLOY_DIR" --project-name "$PROJECT_NAME"

# 4. Cleanup
echo "🧹 Cleaning up..."
rm -rf $DEPLOY_DIR

echo "✅ Deployment finished!"
