#!/bin/bash
# DEPLOY SCRIPT - Med salestextTAX-key.pem
set -e

echo "🚀 DEPLOYING SALESTEXT TAX FRONTEND"
echo "===================================="

# Variabler
EC2_HOST="ec2-13-51-206-34.eu-north-1.compute.amazonaws.com"
EC2_USER="ubuntu"
SSH_KEY="~/Downloads/salestextTAX-key.pem"

# Sjekk deployment.tar.gz
if [ ! -f "deployment.tar.gz" ]; then
    echo "❌ Finner ikke deployment.tar.gz"
    exit 1
fi

echo "✅ Fant deployment.tar.gz"

# Fix SSH key permissions
echo ""
echo "🔑 Setter riktige permissions på SSH-nøkkel..."
chmod 400 ~/Downloads/salestextTAX-key.pem
echo "✅ SSH-nøkkel klar"

# Test connection
echo ""
echo "🧪 Tester SSH-tilkobling..."
if ssh -i $SSH_KEY -o ConnectTimeout=5 -o StrictHostKeyChecking=no $EC2_USER@$EC2_HOST "echo 'SSH OK'" 2>/dev/null; then
    echo "✅ SSH fungerer!"
else
    echo "❌ SSH feilet!"
    echo ""
    echo "Sjekk at nøkkelen er riktig for denne EC2-instansen"
    exit 1
fi

# Last opp
echo ""
echo "📤 Laster opp til EC2..."
scp -i $SSH_KEY deployment.tar.gz $EC2_USER@$EC2_HOST:/tmp/

echo "✅ Opplastet!"

# Deploy
echo ""
echo "🚀 Deployer på EC2..."
ssh -i $SSH_KEY $EC2_USER@$EC2_HOST << 'ENDSSH'
set -e

mkdir -p ~/salestext-tax-frontend
cd ~/salestext-tax-frontend

if [ -d ".next" ]; then
    echo "📦 Tar backup..."
    tar -czf ~/backup-$(date +%Y%m%d-%H%M%S).tar.gz .next public 2>/dev/null || true
fi

echo "📦 Pakker ut deployment..."
tar -xzf /tmp/deployment.tar.gz
rm /tmp/deployment.tar.gz

if [ ! -f .env.production ]; then
    echo "⚙️  Lager .env.production..."
    cat > .env.production << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXTAUTH_URL=https://tax.jarli.no
NEXTAUTH_SECRET=JsTeXImBnv0PEBPCXdBL3p7+IbQLYRA28THGvTDVlCQ=
EOF
fi

echo "📦 Installerer dependencies..."
npm ci --production 2>&1 | tail -5

if ! command -v pm2 &> /dev/null; then
    echo "📦 Installerer PM2..."
    npm install -g pm2
fi

echo "🔄 Restarter frontend..."
pm2 stop salestext-frontend 2>/dev/null || true
pm2 delete salestext-frontend 2>/dev/null || true
pm2 start ecosystem.config.js
pm2 save

echo ""
echo "✅ Frontend deployed og kjører!"
echo ""
pm2 status

ENDSSH

echo ""
echo "════════════════════════════════════════"
echo "✅ DEPLOYMENT FERDIG!"
echo "════════════════════════════════════════"
echo ""
echo "🌐 Frontend kjører på EC2!"
echo ""
echo "📋 NESTE STEG:"
echo ""
echo "1. Setup Nginx:"
echo "   ssh -i ~/Downloads/salestextTAX-key.pem $EC2_USER@$EC2_HOST"
echo "   cd ~/salestext-tax-frontend"
echo "   sudo ./nginx-setup.sh"
echo ""
echo "2. Setup SSL:"
echo "   nano ssl-setup.sh  # Endre email"
echo "   sudo ./ssl-setup.sh"
echo ""
echo "3. Test: https://tax.jarli.no"
echo ""
echo "🎉 Frontend er deployed!"
echo ""