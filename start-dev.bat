@echo off
echo ========================================
echo Starting Excellence University
echo Frontend + Backend Development Servers
echo ========================================
echo.

REM Check if running as administrator for MongoDB
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo [!] Starting MongoDB requires administrator privileges
    echo.
    echo Attempting to start MongoDB...
    net start MongoDB >nul 2>&1
)

echo [1/4] Starting MongoDB...
net start MongoDB >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] MongoDB is running
) else (
    echo [!] MongoDB may already be running or needs manual start
)

echo.
echo [2/4] Starting Backend Server...
start "Backend API" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul

echo.
echo [3/4] Starting Frontend Server...
start "Frontend App" cmd /k "cd frontend && npm run dev"

echo.
echo [4/4] Servers Starting...
echo.
echo ========================================
echo   SERVERS RUNNING
echo ========================================
echo.
echo   Backend:  http://localhost:5000
echo   Frontend: http://localhost:3000
echo   Admin:    http://localhost:3000/admin
echo.
echo ========================================
echo.
echo Press any key to stop all servers...
pause >nul

echo.
echo Stopping servers...
taskkill /FI "WINDOWTITLE eq Backend API*" /T /F >nul 2>&1
taskkill /FI "WINDOWTITLE eq Frontend App*" /T /F >nul 2>&1

echo.
echo Servers stopped.
pause
