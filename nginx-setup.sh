#!/bin/bash
# Setup Nginx for Salestext Tax
# Run this on EC2 server

set -e

echo "🔧 Setting up Nginx for Salestext Tax"
echo "======================================"

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo "❌ Please run as root or with sudo"
    exit 1
fi

# Install Nginx if not installed
if ! command -v nginx &> /dev/null; then
    echo "📦 Installing Nginx..."
    apt-get update
    apt-get install -y nginx
    echo "✅ Nginx installed"
else
    echo "✅ Nginx already installed"
fi

# Create logs directory
mkdir -p /var/log/nginx

# Backup existing config if exists
if [ -f /etc/nginx/sites-available/salestext-tax ]; then
    echo "📦 Backing up existing config..."
    cp /etc/nginx/sites-available/salestext-tax /etc/nginx/sites-available/salestext-tax.backup.$(date +%Y%m%d_%H%M%S)
fi

# Copy new config
echo "📝 Installing Nginx configuration..."
cp /home/ubuntu/salestext-tax-frontend/nginx-config /etc/nginx/sites-available/salestext-tax

# Enable site
if [ ! -L /etc/nginx/sites-enabled/salestext-tax ]; then
    ln -s /etc/nginx/sites-available/salestext-tax /etc/nginx/sites-enabled/
    echo "✅ Site enabled"
fi

# Remove default site if exists
if [ -L /etc/nginx/sites-enabled/default ]; then
    rm /etc/nginx/sites-enabled/default
    echo "✅ Default site removed"
fi

# Test configuration
echo "🧪 Testing Nginx configuration..."
nginx -t

# Reload Nginx
echo "🔄 Reloading Nginx..."
systemctl reload nginx
systemctl enable nginx

echo ""
echo "✅ Nginx setup complete!"
echo ""
echo "📊 Status:"
systemctl status nginx --no-pager | head -10
echo ""
echo "🌐 Nginx is now configured for:"
echo "   Frontend: https://tax.jarli.no → http://localhost:3000"
echo "   Backend API: https://tax.jarli.no/api → http://localhost:3001"
echo ""
echo "📋 Next steps:"
echo "   1. Update DNS to point tax.jarli.no to this server"
echo "   2. Run ./ssl-setup.sh to get SSL certificate"
echo ""
