@echo off
chcp 65001 >nul
echo 🔍 检查服务器状态...
echo.
echo ========================================
echo 后端服务器 (端口 3000)
echo ========================================
curl -s http://localhost:3000/api/health 2>nul || echo ❌ 后端未运行
echo.
echo ========================================
echo 前端服务器 (端口 19006)
echo ========================================
curl -s http://localhost:19006 2>nul | findstr /C:"Food Tracker" >nul && echo ✅ 前端运行中 || echo ❌ 前端未运行
echo.
echo ========================================
echo 端口状态
echo ========================================
netstat -ano | findstr ":3000" && echo ✅ 3000端口已使用 || echo ❌ 3000端口未使用
netstat -ano | findstr ":19006" && echo ✅ 19006端口已使用 || echo ❌ 19006端口未使用
netstat -ano | findstr ":19000" && echo ✅ 19000端口已使用 || echo ❌ 19000端口未使用
echo.
pause
