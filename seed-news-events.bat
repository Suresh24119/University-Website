@echo off
echo ========================================
echo News, Events & Management Seeder
echo ========================================
echo.
echo This will seed your database with:
echo - 4 sample news articles
echo - 5 sample events
echo - 5 management profiles
echo.
echo Press Ctrl+C to cancel, or
pause

echo.
echo Creating indexes...
call npm run indexes:create

echo.
echo Seeding data...
call npm run seed:news

echo.
echo ========================================
echo Done! Check the output above for results.
echo ========================================
pause
