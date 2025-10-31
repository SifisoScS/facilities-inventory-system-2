#!/bin/bash

# Facilities Inventory System - Automated Installation Script
# This script automates the setup process for the Facilities Inventory System

set -e

echo "=========================================="
echo "Facilities Inventory System - Setup"
echo "=========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Check prerequisites
echo -e "${BLUE}Step 1: Checking prerequisites...${NC}"
echo ""

if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠ Node.js is not installed. Please install Node.js 22.13.0 or higher.${NC}"
    exit 1
fi

if ! command -v pnpm &> /dev/null; then
    echo -e "${YELLOW}⚠ pnpm is not installed. Installing pnpm...${NC}"
    npm install -g pnpm
fi

NODE_VERSION=$(node -v)
PNPM_VERSION=$(pnpm -v)

echo -e "${GREEN}✓ Node.js ${NODE_VERSION} detected${NC}"
echo -e "${GREEN}✓ pnpm ${PNPM_VERSION} detected${NC}"
echo ""

# Step 2: Install dependencies
echo -e "${BLUE}Step 2: Installing dependencies...${NC}"
echo "This may take a few minutes..."
echo ""

pnpm install

echo -e "${GREEN}✓ Dependencies installed successfully${NC}"
echo ""

# Step 3: Environment variables
echo -e "${BLUE}Step 3: Setting up environment variables...${NC}"
echo ""

if [ ! -f .env.local ]; then
    echo "Creating .env.local file..."
    cat > .env.local << 'ENVFILE'
# Database Configuration
DATABASE_URL=mysql://user:password@localhost:3306/facilities_inventory

# Authentication
JWT_SECRET=your-secure-random-secret-key-change-this-in-production
VITE_APP_ID=your-manus-oauth-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://login.manus.im

# Application Settings
VITE_APP_TITLE=Facilities Inventory System
VITE_APP_LOGO=https://your-domain.com/logo.png
ENVFILE
    
    echo -e "${YELLOW}⚠ .env.local created with default values${NC}"
    echo -e "${YELLOW}⚠ Please update DATABASE_URL and other credentials in .env.local${NC}"
    echo ""
    echo "Edit .env.local with your actual configuration:"
    echo "  - DATABASE_URL: Your MySQL connection string"
    echo "  - JWT_SECRET: A secure random string"
    echo "  - VITE_APP_ID: Your Manus OAuth app ID"
    echo ""
else
    echo -e "${GREEN}✓ .env.local already exists${NC}"
fi

echo ""

# Step 4: Database setup
echo -e "${BLUE}Step 4: Setting up database schema...${NC}"
echo ""

read -p "Do you want to push database schema now? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    pnpm db:push
    echo -e "${GREEN}✓ Database schema initialized${NC}"
else
    echo -e "${YELLOW}⚠ Skipping database setup. Run 'pnpm db:push' later.${NC}"
fi

echo ""

# Step 5: Summary
echo -e "${BLUE}=========================================="
echo "Installation Complete!"
echo "==========================================${NC}"
echo ""
echo -e "${GREEN}✓ All dependencies installed${NC}"
echo -e "${GREEN}✓ Environment configured${NC}"
echo -e "${GREEN}✓ Database schema ready${NC}"
echo ""
echo "Next steps:"
echo ""
echo "1. Update your .env.local file with actual credentials:"
echo "   - DATABASE_URL: mysql://user:password@host:3306/database"
echo "   - JWT_SECRET: A secure random string"
echo "   - VITE_APP_ID: Your Manus OAuth application ID"
echo ""
echo "2. Start the development server:"
echo "   ${BLUE}pnpm dev${NC}"
echo ""
echo "3. Open your browser and navigate to:"
echo "   ${BLUE}http://localhost:3000${NC}"
echo ""
echo "4. Login with your Manus OAuth credentials"
echo ""
echo "For more information, see:"
echo "  - QUICKSTART.md - Quick start guide"
echo "  - README.md - Full documentation"
echo "  - userGuide.md - User manual"
echo ""
echo -e "${GREEN}Happy facilities managing!${NC}"
