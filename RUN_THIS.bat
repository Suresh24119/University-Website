@echo off
color 0A
title Excellence University - Quick Start

echo.
echo  ========================================
echo   EXCELLENCE UNIVERSITY - QUICK START
echo  ========================================
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo  [!] This script needs administrator privileges
    echo.
    echo  Right-click this file and select:
    echo  "Run as administrator"
    echo.
    pause
    exit /b 1
)

echo  [1/3] Starting MongoDB...
echo  ----------------------------------------

REM Try to start MongoDB service
net start MongoDB >nul 2>&1

if %errorlevel% equ 0 (
    echo  [OK] MongoDB service started!
) else (
    echo  [!] Service not found, starting manually...
    
    REM Create data directory
    if not exist "C:\data\db" (
        mkdir "C:\data\db"
        echo  [OK] Created data directory
    )
    
    REM Start MongoDB manually
    start "MongoDB Server" /MIN "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" --dbpath "C:\data\db"
    timeout /t 3 /nobreak >nul
    echo  [OK] MongoDB started manually!
)

echo.
echo  [2/3] Seeding Database...
echo  ----------------------------------------

call npm run seed

echo.
echo  [3/3] Starting Application...
echo  ----------------------------------------
echo.

echo  ========================================
echo   READY! Opening browser...
echo  ========================================
echo.
echo   Home: http://localhost:5000
echo   Admin: http://localhost:5000/admin
echo.

REM Open browser
timeout /t 2 /nobreak >nul
start http://localhost:5000/admin

REM Start the dev server
call npm run dev
