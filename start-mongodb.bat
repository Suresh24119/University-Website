@echo off
echo ========================================
echo Starting MongoDB Service
echo ========================================
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo This script requires administrator privileges.
    echo.
    echo Please:
    echo 1. Right-click this file
    echo 2. Select "Run as administrator"
    echo.
    echo Or use: start-mongodb-admin.ps1
    echo.
    pause
    exit /b 1
)

echo Attempting to start MongoDB service...
net start MongoDB

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo MongoDB started successfully!
    echo ========================================
    echo.
    echo You can now run: npm run dev
    echo.
) else (
    echo.
    echo Service start failed. Trying manual start...
    echo.
    
    REM Create data directory if it doesn't exist
    if not exist "C:\data\db" (
        echo Creating data directory...
        mkdir "C:\data\db"
    )
    
    REM Start MongoDB manually
    echo Starting MongoDB manually...
    start "MongoDB" "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" --dbpath "C:\data\db"
    
    echo.
    echo ========================================
    echo MongoDB started manually!
    echo ========================================
    echo.
    echo You can now run: npm run dev
    echo.
)

pause
