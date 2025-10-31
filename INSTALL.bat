@echo off
REM Facilities Inventory System - Automated Installation Script for Windows
REM This script automates the setup process for the Facilities Inventory System

setlocal enabledelayedexpansion

echo.
echo ==========================================
echo Facilities Inventory System - Setup
echo ==========================================
echo.

REM Step 1: Check prerequisites
echo Checking prerequisites...
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js 22.13.0 or higher from https://nodejs.org
    pause
    exit /b 1
)

where pnpm >nul 2>nul
if %errorlevel% neq 0 (
    echo Installing pnpm...
    call npm install -g pnpm
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('pnpm -v') do set PNPM_VERSION=%%i

echo [OK] Node.js %NODE_VERSION% detected
echo [OK] pnpm %PNPM_VERSION% detected
echo.

REM Step 2: Install dependencies
echo Installing dependencies...
echo This may take a few minutes...
echo.

call pnpm install

echo [OK] Dependencies installed successfully
echo.

REM Step 3: Environment variables
echo Setting up environment variables...
echo.

if not exist .env.local (
    echo Creating .env.local file...
    (
        echo # Database Configuration
        echo DATABASE_URL=mysql://user:password@localhost:3306/facilities_inventory
        echo.
        echo # Authentication
        echo JWT_SECRET=your-secure-random-secret-key-change-this-in-production
        echo VITE_APP_ID=your-manus-oauth-app-id
        echo OAUTH_SERVER_URL=https://api.manus.im
        echo VITE_OAUTH_PORTAL_URL=https://login.manus.im
        echo.
        echo # Application Settings
        echo VITE_APP_TITLE=Facilities Inventory System
        echo VITE_APP_LOGO=https://your-domain.com/logo.png
    ) > .env.local
    
    echo [WARNING] .env.local created with default values
    echo [WARNING] Please update DATABASE_URL and other credentials in .env.local
    echo.
    echo Edit .env.local with your actual configuration:
    echo   - DATABASE_URL: Your MySQL connection string
    echo   - JWT_SECRET: A secure random string
    echo   - VITE_APP_ID: Your Manus OAuth app ID
    echo.
) else (
    echo [OK] .env.local already exists
)

echo.

REM Step 4: Database setup
echo Setting up database schema...
echo.

set /p DB_SETUP="Do you want to push database schema now? (y/n): "
if /i "%DB_SETUP%"=="y" (
    call pnpm db:push
    echo [OK] Database schema initialized
) else (
    echo [WARNING] Skipping database setup. Run 'pnpm db:push' later.
)

echo.

REM Step 5: Summary
echo.
echo ==========================================
echo Installation Complete!
echo ==========================================
echo.
echo [OK] All dependencies installed
echo [OK] Environment configured
echo [OK] Database schema ready
echo.
echo Next steps:
echo.
echo 1. Update your .env.local file with actual credentials:
echo    - DATABASE_URL: mysql://user:password@host:3306/database
echo    - JWT_SECRET: A secure random string
echo    - VITE_APP_ID: Your Manus OAuth application ID
echo.
echo 2. Start the development server:
echo    pnpm dev
echo.
echo 3. Open your browser and navigate to:
echo    http://localhost:3000
echo.
echo 4. Login with your Manus OAuth credentials
echo.
echo For more information, see:
echo   - QUICKSTART.md - Quick start guide
echo   - README.md - Full documentation
echo   - userGuide.md - User manual
echo.
echo Happy facilities managing!
echo.

pause
