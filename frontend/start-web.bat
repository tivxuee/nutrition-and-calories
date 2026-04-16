@echo off
chcp 65001 >nul
echo 🚀 Starting Expo in Web Mode...
echo.
echo 请稍等，浏览器会自动打开...
echo.
cd /d "%~dp0"
"C:\Program Files\nodejs\npx.cmd" expo start --web
pause
