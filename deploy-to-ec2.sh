#!/bin/bash
# Deploy Salestext Tax Frontend to EC2
# Usage: ./deploy-to-ec2.sh

set -e  # Exit on error

echo "🚀 Deploying Salestext Tax Frontend to EC2"
echo "============================================"

# Configuration
EC2_HOST="ec2-13-51-206-34.eu-north-1.compute.amazonaws.com"
EC2_USER="ubuntu"  # Change if different
APP_DIR="/home/ubuntu/salestext-tax-frontend"
DOMAIN="tax.jarli.no"

echo ""
echo "📋 Configuration:"
echo "   EC2 Host: $EC2_HOST"
echo "   EC2 User: $EC2_USER"
echo "   App Directory: $APP_DIR"
echo "   Domain: $DOMAIN"
echo ""

# Check if SSH key exists
if [ ! -f ~/.ssh/id_rsa ] && [ ! -f ~/.ssh/salestext-tax.pem ]; then
    echo "❌ Error: No SSH key found!"
    echo "   Expected: ~/.ssh/id_rsa or ~/.ssh/salestext-tax.pem"
    exit 1
fi

# Determine SSH key
if [ -f ~/.ssh/salestext-tax.pem ]; then
    SSH_KEY="-i ~/.ssh/salestext-tax.pem"
else
    SSH_KEY=""
fi

echo "✅ SSH key found"

# Step 1: Build locally
echo ""
echo "📦 Step 1: Building application locally..."
npm install
npm run build

echo "✅ Build complete"

# Step 2: Create deployment package
echo ""
echo "📦 Step 2: Creating deployment package..."
tar -czf deployment.tar.gz \
    .next \
    public \
    package.json \
    package-lock.json \
    next.config.js \
    ecosystem.config.js

echo "✅ Package created: deployment.tar.gz"

# Step 3: Upload to EC2
echo ""
echo "📤 Step 3: Uploading to EC2..."
scp $SSH_KEY deployment.tar.gz $EC2_USER@$EC2_HOST:/tmp/

echo "✅ Upload complete"

# Step 4: Deploy on EC2
echo ""
echo "🚀 Step 4: Deploying on EC2..."

ssh $SSH_KEY $EC2_USER@$EC2_HOST << 'ENDSSH'
set -e

APP_DIR="/home/ubuntu/salestext-tax-frontend"

# Create app directory
mkdir -p $APP_DIR
cd $APP_DIR

# Backup old deployment if exists
if [ -d ".next" ]; then
    echo "📦 Backing up old deployment..."
    timestamp=$(date +%Y%m%d_%H%M%S)
    mkdir -p backups
    tar -czf backups/backup_$timestamp.tar.gz .next public || true
    echo "✅ Backup created: backups/backup_$timestamp.tar.gz"
fi

# Extract new deployment
echo "📦 Extracting deployment package..."
tar -xzf /tmp/deployment.tar.gz
rm /tmp/deployment.tar.gz

# Install dependencies (production only)
echo "📦 Installing dependencies..."
npm ci --production

# Setup environment variables if not exists
if [ ! -f .env.production ]; then
    echo "⚙️ Creating .env.production..."
    cat > .env.production << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXTAUTH_URL=https://tax.jarli.no
NEXTAUTH_SECRET=CHANGE_ME_TO_SECURE_SECRET_MIN_32_CHARS
EOF
    echo "⚠️  WARNING: Please edit .env.production with secure values!"
fi

# Restart application with PM2
echo "🔄 Restarting application..."

# Check if PM2 is installed
if ! command -v pm2 &> /dev/null; then
    echo "Installing PM2..."
    npm install -g pm2
fi

# Stop old process if running
pm2 stop salestext-frontend || true
pm2 delete salestext-frontend || true

# Start new process
pm2 start npm --name "salestext-frontend" -- start
pm2 save

echo "✅ Application started"

# Show status
pm2 status salestext-frontend

ENDSSH

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📊 Next steps:"
echo "   1. SSH to EC2: ssh $SSH_KEY $EC2_USER@$EC2_HOST"
echo "   2. Edit .env.production with secure values"
echo "   3. Restart: pm2 restart salestext-frontend"
echo "   4. Setup Nginx (see nginx-setup.sh)"
echo "   5. Setup SSL (see ssl-setup.sh)"
echo ""
echo "🌐 Frontend will be available at: https://$DOMAIN"
echo ""

# Clean up
rm deployment.tar.gz

echo "🎉 Done!"
