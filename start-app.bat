@echo off
echo ========================================
echo Excellence University - Startup Script
echo ========================================
echo.

echo Step 1: Starting MongoDB...
net start MongoDB

if %errorlevel% neq 0 (
    echo.
    echo ERROR: MongoDB failed to start!
    echo Please run 'start-mongodb.bat' as Administrator first.
    echo Or see START_MONGODB.md for help.
    pause
    exit /b 1
)

echo.
echo Step 2: MongoDB is running!
echo.

echo Step 3: Starting the application...
echo.
npm run dev

pause
