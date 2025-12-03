#!/bin/bash
# Setup SSL with Let's Encrypt for Salestext Tax
# Run this on EC2 server AFTER DNS is configured

set -e

echo "🔐 Setting up SSL with Let's Encrypt"
echo "===================================="

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo "❌ Please run as root or with sudo"
    exit 1
fi

DOMAIN="tax.jarli.no"
EMAIL="din-email@example.com"  # CHANGE THIS!

echo ""
echo "📋 Configuration:"
echo "   Domain: $DOMAIN"
echo "   Email: $EMAIL"
echo ""

# Verify DNS before proceeding
echo "🔍 Checking DNS configuration..."
CURRENT_IP=$(curl -s ifconfig.me)
DOMAIN_IP=$(dig +short $DOMAIN | tail -n1)

echo "   Server IP: $CURRENT_IP"
echo "   Domain IP: $DOMAIN_IP"

if [ "$CURRENT_IP" != "$DOMAIN_IP" ]; then
    echo ""
    echo "⚠️  WARNING: DNS mismatch!"
    echo "   Your domain does not point to this server yet."
    echo ""
    echo "   Please configure DNS first:"
    echo "   1. Go to Domeneshop"
    echo "   2. Add A record:"
    echo "      Type: A"
    echo "      Host: tax"
    echo "      Value: $CURRENT_IP"
    echo "      TTL: 3600"
    echo "   3. Wait 5-15 minutes for DNS propagation"
    echo "   4. Run this script again"
    echo ""
    read -p "Continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Install Certbot if not installed
if ! command -v certbot &> /dev/null; then
    echo "📦 Installing Certbot..."
    apt-get update
    apt-get install -y certbot python3-certbot-nginx
    echo "✅ Certbot installed"
else
    echo "✅ Certbot already installed"
fi

# Obtain certificate
echo ""
echo "🔐 Obtaining SSL certificate..."
echo "   This will:"
echo "   1. Verify domain ownership"
echo "   2. Obtain certificate from Let's Encrypt"
echo "   3. Configure Nginx automatically"
echo "   4. Setup auto-renewal"
echo ""

# Stop if certificate already exists
if [ -d "/etc/letsencrypt/live/$DOMAIN" ]; then
    echo "⚠️  Certificate already exists for $DOMAIN"
    echo ""
    read -p "Renew certificate? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        certbot renew --nginx
    fi
else
    # Obtain new certificate
    certbot --nginx \
        -d $DOMAIN \
        --non-interactive \
        --agree-tos \
        --email $EMAIL \
        --redirect \
        --hsts \
        --staple-ocsp

    echo "✅ SSL certificate obtained!"
fi

# Test auto-renewal
echo ""
echo "🧪 Testing auto-renewal..."
certbot renew --dry-run

# Setup auto-renewal cron job
echo ""
echo "⚙️  Setting up auto-renewal..."
CRON_CMD="0 0,12 * * * /usr/bin/certbot renew --quiet --nginx --deploy-hook 'systemctl reload nginx'"

# Check if cron job exists
if ! crontab -l 2>/dev/null | grep -q "certbot renew"; then
    (crontab -l 2>/dev/null; echo "$CRON_CMD") | crontab -
    echo "✅ Auto-renewal cron job added"
else
    echo "✅ Auto-renewal already configured"
fi

# Reload Nginx
systemctl reload nginx

echo ""
echo "✅ SSL setup complete!"
echo ""
echo "🔐 Certificate information:"
certbot certificates
echo ""
echo "🌐 Your site is now available at:"
echo "   https://$DOMAIN"
echo ""
echo "📋 Certificate details:"
echo "   Expires: 90 days from now"
echo "   Auto-renewal: Configured (twice daily check)"
echo "   Certificate location: /etc/letsencrypt/live/$DOMAIN/"
echo ""
echo "🧪 Test your site:"
echo "   curl -I https://$DOMAIN"
echo ""
echo "🎉 Done! Your site is now secured with HTTPS!"
