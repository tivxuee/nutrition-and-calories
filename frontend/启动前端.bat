@echo off
chcp 65001 >nul
echo 🚀 Starting Food Tracker App - Frontend
echo.
echo ========================================
echo 📱 Expo Server Starting...
echo ========================================
echo.
echo 等待几秒钟，Expo会显示二维码...
echo.
cd /d "%~dp0"
call "C:\Program Files\nodejs\npx.cmd" expo start
pause
