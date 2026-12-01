#!/usr/bin/env bash
set -euo pipefail

# Provision an Always Free GCP Compute Engine VM with Caddy + Auto-HTTPS for kash.sh
# Usage:
#   PROJECT_ID="your-gcp-project-id" ./scripts/setup-gcp-vm.sh

PROJECT_ID="${PROJECT_ID:-}"
REGION="${REGION:-us-west1}"
ZONE="${ZONE:-us-west1-b}"
VM_NAME="${VM_NAME:-kash-sh-vm}"
IP_NAME="${IP_NAME:-kash-sh-ip}"
DOMAIN="${DOMAIN:-kash.sh}"

if [[ -z "$PROJECT_ID" ]]; then
  echo "Error: PROJECT_ID is required. Example: PROJECT_ID=my-project ./scripts/setup-gcp-vm.sh" >&2
  exit 1
fi

echo "==> Using GCP Project: $PROJECT_ID ($ZONE)"
gcloud services enable compute.googleapis.com --project="$PROJECT_ID"

# Reserve Static Regional External IP (idempotent)
if ! gcloud compute addresses describe "$IP_NAME" --region="$REGION" --project="$PROJECT_ID" >/dev/null 2>&1; then
  echo "==> Reserving static IP '$IP_NAME' in $REGION..."
  gcloud compute addresses create "$IP_NAME" --region="$REGION" --project="$PROJECT_ID"
else
  echo "==> Static IP '$IP_NAME' already exists."
fi

STATIC_IP="$(gcloud compute addresses describe "$IP_NAME" --region="$REGION" --project="$PROJECT_ID" --format='value(address)')"
echo "==> Reserved Static IP: $STATIC_IP"

# Ensure HTTP/HTTPS firewall rules exist (idempotent)
if ! gcloud compute firewall-rules describe default-allow-http --project="$PROJECT_ID" >/dev/null 2>&1; then
  gcloud compute firewall-rules create default-allow-http \
    --project="$PROJECT_ID" \
    --allow=tcp:80 \
    --target-tags=http-server \
    --source-ranges=0.0.0.0/0
fi

if ! gcloud compute firewall-rules describe default-allow-https --project="$PROJECT_ID" >/dev/null 2>&1; then
  gcloud compute firewall-rules create default-allow-https \
    --project="$PROJECT_ID" \
    --allow=tcp:443 \
    --target-tags=https-server \
    --source-ranges=0.0.0.0/0
fi

# Startup script to install Caddy and configure automatic HTTPS for $DOMAIN
STARTUP_SCRIPT="$(cat <<EOF
#!/usr/bin/env bash
set -euo pipefail

apt-get update -y
apt-get install -y debian-keyring debian-archive-keyring apt-transport-https curl gnupg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | tee /etc/apt/sources.list.d/caddy-stable.list
apt-get update -y
apt-get install -y caddy

mkdir -p /var/www/${DOMAIN}
chmod 775 /var/www/${DOMAIN}

cat <<CADDY > /etc/caddy/Caddyfile
${DOMAIN} {
    root * /var/www/${DOMAIN}
    encode zstd gzip
    try_files {path} /index.html
    file_server
}

www.${DOMAIN} {
    redir https://${DOMAIN}{uri} permanent
}
CADDY

systemctl enable caddy
systemctl restart caddy
EOF
)"

# Create VM if it does not exist
if ! gcloud compute instances describe "$VM_NAME" --zone="$ZONE" --project="$PROJECT_ID" >/dev/null 2>&1; then
  echo "==> Creating Always Free e2-micro VM '$VM_NAME'..."
  gcloud compute instances create "$VM_NAME" \
    --project="$PROJECT_ID" \
    --zone="$ZONE" \
    --machine-type=e2-micro \
    --image-family=ubuntu-2404-lts-amd64 \
    --image-project=ubuntu-os-cloud \
    --boot-disk-type=pd-standard \
    --boot-disk-size=30GB \
    --tags=http-server,https-server \
    --address="$STATIC_IP" \
    --metadata="startup-script=${STARTUP_SCRIPT}"
else
  echo "==> VM '$VM_NAME' already exists in $ZONE."
fi

echo ""
echo "================================================================"
echo "VM '$VM_NAME' is ready!"
echo "Static External IP: $STATIC_IP"
echo ""
echo "Next steps:"
echo "1. In Spaceship Advanced DNS for ${DOMAIN}, set A records:"
echo "     @   -> $STATIC_IP"
echo "     www -> $STATIC_IP"
echo "2. Deploy your site:"
echo "     PROJECT_ID=$PROJECT_ID ./scripts/deploy.sh"
echo "================================================================"
