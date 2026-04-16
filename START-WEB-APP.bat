@echo off
title Food Tracker Web App Server
echo ========================================
echo   Food Tracker Web App 启动中...
echo ========================================
echo.
echo 后端服务器: http://localhost:3000
echo 前端服务器: http://localhost:5173
echo.
echo 按 Ctrl+C 可以停止服务器
echo ========================================
echo.

cd /d "%~dp0web-app"
start cmd /k "title Food Tracker Backend && cd /d "%~dp0backend" && node server.js"
timeout /t 3 /nobreak >nul
npm run dev

pause
