@echo off
echo ============================================
echo   Food Tracker App - Quick Start
echo ============================================
echo.
echo This will start BOTH backend and frontend.
echo Two windows will open.
echo.
echo 1. Backend Server (http://localhost:3000)
echo 2. Expo Frontend (QR Code for mobile)
echo.
echo Press any key to continue...
pause >nul
echo.
echo Starting Backend Server...
start cmd /k "cd /d backend && start-server.bat"
echo.
echo Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak >nul
echo.
echo Starting Frontend (Expo)...
start cmd /k "cd /d frontend && start-frontend.bat"
echo.
echo Both servers are starting...
echo.
echo INSTRUCTIONS:
echo 1. Wait for both windows to show success messages
echo 2. In the Expo window, you'll see a QR code
echo 3. Install 'Expo Go' app on your phone
echo 4. Scan the QR code with Expo Go
echo 5. App will load on your phone!
echo.
echo For web version, press 'w' in the Expo window.
echo.
pause
