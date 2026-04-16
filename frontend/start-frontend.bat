@echo off
echo Starting Food Tracker Frontend (Expo)...
echo.
echo Expo will start and show a QR code.
echo Install Expo Go app on your phone and scan the QR code.
echo.
echo Alternatively, press 'w' to run in web browser.
echo.
cd /d "%~dp0"
"C:\Program Files\nodejs\npx.exe" expo start
