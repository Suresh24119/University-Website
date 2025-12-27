@echo off
echo ========================================
echo MongoDB Installation Helper
echo ========================================
echo.

echo This script will help you install MongoDB.
echo.
echo Option 1: Download MongoDB Community Server
echo   - Opens download page in your browser
echo   - Install with "Install as Service" checked
echo.
echo Option 2: Use MongoDB Atlas (Cloud)
echo   - Opens MongoDB Atlas signup page
echo   - Free forever (M0 tier)
echo   - No installation needed
echo.

:menu
echo ========================================
echo Choose an option:
echo ========================================
echo.
echo 1. Download MongoDB Community Server
echo 2. Sign up for MongoDB Atlas (Cloud)
echo 3. Check if MongoDB is already installed
echo 4. Exit
echo.
set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" goto download
if "%choice%"=="2" goto atlas
if "%choice%"=="3" goto check
if "%choice%"=="4" goto end

echo Invalid choice. Please try again.
echo.
goto menu

:download
echo.
echo Opening MongoDB download page...
start https://www.mongodb.com/try/download/community
echo.
echo Installation Instructions:
echo 1. Download MongoDB Community Server
echo 2. Run the installer
echo 3. Choose "Complete" installation
echo 4. CHECK "Install MongoDB as a Service"
echo 5. Click Install
echo 6. After installation, run: npm run dev
echo.
pause
goto end

:atlas
echo.
echo Opening MongoDB Atlas signup page...
start https://www.mongodb.com/cloud/atlas/register
echo.
echo Setup Instructions:
echo 1. Create a free account
echo 2. Create a FREE M0 Cluster
echo 3. Click "Connect" - "Connect your application"
echo 4. Copy the connection string
echo 5. Update .env file with the connection string
echo 6. Run: npm run dev
echo.
echo See QUICK_FIX.md for detailed instructions
echo.
pause
goto end

:check
echo.
echo Checking MongoDB installation...
echo.

where mongod >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ MongoDB is installed!
    echo.
    mongod --version
    echo.
    echo Checking MongoDB service status...
    sc query MongoDB
    echo.
    echo To start MongoDB, run: net start MongoDB
) else (
    echo ❌ MongoDB is NOT installed
    echo.
    echo Please choose option 1 or 2 to install MongoDB
)
echo.
pause
goto menu

:end
echo.
echo Goodbye!
pause
