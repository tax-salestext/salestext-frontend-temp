#!/bin/bash
# ONE-LINER DEPLOY SCRIPT - Kjør dette på din Mac!

set -e

echo "🚀 DEPLOYING SALESTEXT TAX FRONTEND TO EC2"
echo "=========================================="

# EC2 connection
EC2_HOST="ec2-13-51-206-34.eu-north-1.compute.amazonaws.com"
EC2_USER="ubuntu"
SECRET="JsTeXImBnv0PEBPCXdBL3p7+IbQLYRA28THGvTDVlCQ="

# Upload deployment package
echo "📤 Uploading to EC2..."
scp ~/Downloads/salestext-tax-frontend\ 2/deployment.tar.gz $EC2_USER@$EC2_HOST:/tmp/

# Deploy on EC2
echo "🚀 Deploying..."
ssh $EC2_USER@$EC2_HOST << 'ENDSSH'
set -e

# Setup directory
mkdir -p ~/salestext-tax-frontend
cd ~/salestext-tax-frontend

# Backup old if exists
if [ -d ".next" ]; then
    tar -czf ~/backup-$(date +%Y%m%d-%H%M%S).tar.gz .next public 2>/dev/null || true
fi

# Extract new deployment
tar -xzf /tmp/deployment.tar.gz
rm /tmp/deployment.tar.gz

# Setup environment
if [ ! -f .env.production ]; then
    cat > .env.production << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXTAUTH_URL=https://tax.jarli.no
NEXTAUTH_SECRET=JsTeXImBnv0PEBPCXdBL3p7+IbQLYRA28THGvTDVlCQ=
EOF
fi

# Install dependencies
npm ci --production

# Install PM2 if not exists
if ! command -v pm2 &> /dev/null; then
    npm install -g pm2
fi

# Restart with PM2
pm2 stop salestext-frontend 2>/dev/null || true
pm2 delete salestext-frontend 2>/dev/null || true
pm2 start ecosystem.config.js
pm2 save

echo "✅ Frontend deployed!"
pm2 status

ENDSSH

echo ""
echo "✅ DEPLOYMENT COMPLETE!"
echo ""
echo "🌐 Frontend is running!"
echo ""
echo "📋 Next steps:"
echo "   1. Setup Nginx: ssh $EC2_USER@$EC2_HOST 'cd ~/salestext-tax-frontend && sudo ./nginx-setup.sh'"
echo "   2. Setup SSL: ssh $EC2_USER@$EC2_HOST 'cd ~/salestext-tax-frontend && sudo ./ssl-setup.sh'"
echo "   3. Visit https://tax.jarli.no"
echo ""
