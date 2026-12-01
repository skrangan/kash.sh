#!/usr/bin/env bash
set -euo pipefail

# Build kash.sh and deploy clean static bundles (without AppleDouble ._ files) to kash-sh-vm
# Usage:
#   PROJECT_ID="gen-lang-client-0012567072" ./scripts/deploy.sh

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORTFOLIO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
HUKUM_DIR="/Users/skrangan/Documents/Hukum 2"
MORTGAGE_DIR="/Users/skrangan/Documents/Mortage Calculator"
TIMER_DIR="/Users/skrangan/Documents/Interval timer"
STOCKS_DIR="/Users/skrangan/Documents/Stock analysis"

PROJECT_ID="${PROJECT_ID:-gen-lang-client-0012567072}"
ZONE="${ZONE:-us-west1-b}"
VM_NAME="${VM_NAME:-kash-sh-vm}"
DOMAIN="${DOMAIN:-kash.sh}"

echo "==> Building kash.sh, HUKUM 2, and Mortgage Calculator..."
(cd "$PORTFOLIO_DIR" && npm run build)
(cd "$HUKUM_DIR" && npm run build)
(cd "$MORTGAGE_DIR" && npm run build)

STAGE="$(mktemp -d)"
mkdir -p "$STAGE/root" "$STAGE/hukum2" "$STAGE/mortgage" "$STAGE/timer" "$STAGE/stocks"
cp -R "$PORTFOLIO_DIR/dist/." "$STAGE/root/"
cp "$HUKUM_DIR/dist/index.html" "$STAGE/hukum2/"
cp -R "$HUKUM_DIR/dist/assets" "$STAGE/hukum2/"
cp -R "$MORTGAGE_DIR/dist/." "$STAGE/mortgage/"
cp "$TIMER_DIR/index.html" "$TIMER_DIR/styles.css" "$TIMER_DIR/app.js" "$STAGE/timer/"
cp "$STOCKS_DIR/static/index.html" "$STAGE/stocks/index.html"
cp "$SCRIPT_DIR/Caddyfile.kash.sh" "$STAGE/Caddyfile"

TARBALL="/tmp/kash_deploy.tar.gz"
COPYFILE_DISABLE=1 tar --no-xattrs -C "$STAGE" -czf "$TARBALL" .
rm -rf "$STAGE"

gcloud compute scp "$TARBALL" "${VM_NAME}:/tmp/kash_deploy.tar.gz" --zone="$ZONE" --project="$PROJECT_ID" --quiet
rm -f "$TARBALL"

gcloud compute ssh "$VM_NAME" --zone="$ZONE" --project="$PROJECT_ID" --quiet --command="set -e
rm -rf /tmp/kash_extract && mkdir -p /tmp/kash_extract
tar -xzf /tmp/kash_deploy.tar.gz -C /tmp/kash_extract
find /var/www/${DOMAIN} -name '._*' -delete
rm -rf /var/www/${DOMAIN}/assets && cp -R /tmp/kash_extract/root/. /var/www/${DOMAIN}/
rm -rf /var/www/${DOMAIN}/hukum2/assets && mkdir -p /var/www/${DOMAIN}/hukum2/assets
cp /tmp/kash_extract/hukum2/index.html /var/www/${DOMAIN}/hukum2/
cp -R /tmp/kash_extract/hukum2/assets/. /var/www/${DOMAIN}/hukum2/assets/
rm -rf /var/www/${DOMAIN}/mortgage/* && cp -R /tmp/kash_extract/mortgage/. /var/www/${DOMAIN}/mortgage/
rm -rf /var/www/${DOMAIN}/timer/* && cp -R /tmp/kash_extract/timer/. /var/www/${DOMAIN}/timer/
cp /tmp/kash_extract/stocks/index.html /opt/stocks-analyzer/static/index.html
sudo cp /tmp/kash_extract/Caddyfile /etc/caddy/Caddyfile
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
sudo systemctl restart stocks-kash
rm -rf /tmp/kash_extract /tmp/kash_deploy.tar.gz"

echo "==> Deployment complete! Live at https://${DOMAIN}"
