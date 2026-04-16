# Food Tracker App - 启动指南

## 🎯 两种运行方式

### 方式1：静态演示版本（推荐，无需服务器）

**优点**：
- ✅ 无需安装任何依赖
- ✅ 无需启动服务器
- ✅ 立即可使用
- ✅ 完整UI展示

**如何使用**：
1. 双击打开 `web-demo.html`
2. 或直接在浏览器中访问：
```
file:///c:/Users/xuesy/WorkBuddy/20260320150405/food-tracker-app/web-demo.html
```

---

### 方式2：真实服务器版本（前后端分离）

**需要**：
- Node.js 已安装
- 依赖已安装
- 手动启动服务器

**启动步骤**：

#### 1. 启动后端
```cmd
双击：backend\start-server.bat
```
或在 CMD 中：
```cmd
cd c:\Users\xuesy\WorkBuddy\20260320150405\food-tracker-app\backend
"C:\Program Files\nodejs\node.exe" server.js
```

后端运行在：`http://localhost:3000`

#### 2. 启动前端
```cmd
双击：frontend\启动前端.bat
```
或在 CMD 中：
```cmd
cd c:\Users\xuesy\WorkBuddy\20260320150405\food-tracker-app\frontend
"C:\Program Files\nodejs\npx.cmd" expo start
```

前端运行在：`http://localhost:19006`

#### 3. 使用App
- 在 Expo 窗口中按 `w` 键在浏览器中打开
- 或扫描二维码在手机上使用

## 📱 对比说明

| 功能 | 静态演示 | 真实服务器 |
|------|---------|----------|
| 需要服务器 | ❌ | ✅ |
| 拍照功能 | 模拟 | 真实 |
| API 调用 | 模拟数据 | 真实 API |
| 本地存储 | 无 | AsyncStorage |
| UI 展示 | ✅ 完整 | ✅ 完整 |
| 启动时间 | 立即 | 30-60秒 |

## ⚠️ 故障排除

### 问题：后端启动失败

**检查**：
1. Node.js 是否安装？
```cmd
"C:\Program Files\nodejs\node.exe" --version
```
2. 依赖是否安装？
```cmd
cd backend
"C:\Program Files\nodejs\npm.cmd" install
```

### 问题：前端启动失败

**检查**：
1. Expo 是否安装？
```cmd
cd frontend
"C:\Program Files\nodejs\npx.cmd" --version
```
2. 依赖是否安装？
```cmd
cd frontend
"C:\Program Files\nodejs\npm.cmd" install
```

### 问题：端口被占用

**解决**：
1. 检查端口占用：
```cmd
netstat -ano | findstr ":3000"
netstat -ano | findstr ":19006"
```
2. 关闭占用端口的程序
3. 或重启电脑

## 🚀 快速开始

**推荐**：直接打开静态演示版本体验App！

```
web-demo.html
```

**想要真实服务器？**
1. 先启动后端：`backend/start-server.bat`
2. 再启动前端：`frontend/启动前端.bat`
3. 等待30秒让服务完全启动

---

**现在就打开演示版体验吧！** 🎉
