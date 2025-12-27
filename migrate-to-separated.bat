@echo off
color 0A
title Excellence University - Migration to Separated Structure

echo.
echo ========================================
echo   MIGRATION TO SEPARATED STRUCTURE
echo ========================================
echo.
echo This script will:
echo 1. Copy client files to frontend/
echo 2. Copy server files to backend/
echo 3. Copy configuration files
echo 4. Create .env files
echo.
echo Press any key to continue or Ctrl+C to cancel...
pause >nul

echo.
echo [1/8] Creating frontend directory structure...
if not exist "frontend\src" mkdir "frontend\src"
if not exist "frontend\public" mkdir "frontend\public"

echo [2/8] Copying client files to frontend...
xcopy /E /I /Y client\src frontend\src >nul 2>&1
xcopy /E /I /Y client\public frontend\public >nul 2>&1
copy /Y client\index.html frontend\ >nul 2>&1

echo [3/8] Copying frontend configuration files...
copy /Y tailwind.config.ts frontend\ >nul 2>&1
copy /Y postcss.config.js frontend\ >nul 2>&1
copy /Y components.json frontend\ >nul 2>&1

echo [4/8] Creating backend directory structure...
if not exist "backend\src" mkdir "backend\src"
if not exist "backend\src\models" mkdir "backend\src\models"
if not exist "backend\src\config" mkdir "backend\src\config"

echo [5/8] Copying server files to backend...
xcopy /E /I /Y server\models backend\src\models >nul 2>&1
xcopy /E /I /Y server\config backend\src\config >nul 2>&1
copy /Y server\index.ts backend\src\ >nul 2>&1
copy /Y server\routes.ts backend\src\ >nul 2>&1
copy /Y server\storage.ts backend\src\ >nul 2>&1
copy /Y server\seed.ts backend\src\ >nul 2>&1

echo [6/8] Creating .env files...
copy /Y frontend\.env.example frontend\.env >nul 2>&1
copy /Y backend\.env.example backend\.env >nul 2>&1

echo [7/8] Verifying structure...
if exist "frontend\src" (
    echo [OK] Frontend structure created
) else (
    echo [ERROR] Frontend structure failed
)

if exist "backend\src" (
    echo [OK] Backend structure created
) else (
    echo [ERROR] Backend structure failed
)

echo [8/8] Migration complete!
echo.
echo ========================================
echo   NEXT STEPS
echo ========================================
echo.
echo 1. Install frontend dependencies:
echo    cd frontend
echo    npm install
echo.
echo 2. Install backend dependencies:
echo    cd backend
echo    npm install
echo.
echo 3. Start MongoDB:
echo    net start MongoDB
echo.
echo 4. Seed database:
echo    cd backend
echo    npm run seed
echo.
echo 5. Start development servers:
echo    Run: start-dev.bat
echo.
echo ========================================
echo.
echo See SEPARATION_GUIDE.md for details!
echo.
pause
