# Food Tracker App - 服务器运行指南

## 🎯 当前状态

✅ **后端服务器**: 已启动，运行在 `http://localhost:3000`
⏳ **前端服务器**: 正在启动...

## 📱 如何使用App

### 方法1: 使用手机（推荐）

1. **安装 Expo Go**
   - iOS: App Store 搜索 "Expo Go"
   - Android: Google Play 搜索 "Expo Go"

2. **查找二维码**
   - 查看新打开的 CMD 窗口（标题会显示 "Expo"）
   - 窗口中会显示二维码
   - 格式类似：
   ```
   QR code:
   ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
   ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
   ...
   ```

3. **扫描二维码**
   - 打开 Expo Go
   - 点击 "Scan QR Code"
   - 扫描屏幕上的二维码
   - App 会自动加载！

### 方法2: 在浏览器中使用（快速测试）

如果窗口已打开，在 CMD 窗口中按键盘上的 **`w`** 键

App 会在浏览器中打开，地址通常是：
`http://localhost:19006`

### 方法3: 使用 Android 模拟器

1. 启动 Android 模拟器
2. 在 CMD 窗口中按键盘上的 **`a`** 键

## 🔍 验证服务器状态

### 后端服务器检查

在浏览器中访问：
```
http://localhost:3000
```

应该看到 API 文档页面，显示 "🎮 DEMO MODE"

### 后端健康检查

在浏览器中访问：
```
http://localhost:3000/api/health
```

应该看到 JSON 响应：
```json
{
  "status": "ok",
  "message": "Food Tracker API is running",
  "mode": "DEMO MODE (using sample data)"
}
```

### 前端服务器检查

如果 Expo 启动成功，CMD 窗口会显示：
```
› Metro waiting on exp://192.168.x.x:19000
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
› Press w │ open in browser
› Press a │ open Android emulator
```

## 📂 快速启动脚本

如果服务器停止了，可以双击以下脚本重新启动：

- `START-ALL.bat` - 同时启动前后端（推荐）
- `backend/start-server.bat` - 只启动后端
- `frontend/启动前端.bat` - 只启动前端

## ⚠️ 常见问题

### 问题1: 看不到二维码

**原因**: Expo 可能还在初始化，或者窗口被其他窗口遮挡

**解决**:
1. 等待 10-30 秒让 Expo 完全启动
2. 检查任务栏，查找新打开的 CMD 窗口
3. 如果还是没有，尝试按 `w` 键在浏览器中打开

### 问题2: 二维码显示但扫描失败

**原因**: 网络连接问题或防火墙阻止

**解决**:
1. 确保手机和电脑在同一 WiFi 网络
2. 尝试按 `w` 键在浏览器中使用
3. 使用 USB 调试模式（需要 ADB）

### 问题3: 后端 "Cannot GET /"

**原因**: 正常！后端是 API 服务器，不是网页

**解决**:
- 访问 `http://localhost:3000/api/health` 检查状态
- 使用 App 而不是直接访问后端 URL

### 问题4: 前端启动失败

**原因**: 端口被占用或依赖问题

**解决**:
1. 检查端口 19000, 19001, 19002 是否被占用
2. 删除 `node_modules` 并重新安装依赖
3. 查看 CMD 窗口的错误信息

## 🎮 App 功能说明

当前运行在 **演示模式**，特点：
- ✅ 无需 API Key
- ✅ 随机返回 8 种预设食物之一
- ✅ 完整 UI 和交互体验
- ✅ 本地历史记录存储

**预设食物**:
- 苹果 (52 kcal)
- 香蕉 (89 kcal)
- 米饭 (130 kcal)
- 鸡肉 (165 kcal)
- 牛肉 (250 kcal)
- 鸡蛋 (143 kcal)
- 蔬菜沙拉 (45 kcal)
- 三明治 (250 kcal)

## 🚀 切换到 AI 模式

如果想使用真实的 OpenAI Vision API：

1. 打开 `backend/.env`
2. 将 `OPENAI_API_KEY=demo` 替换为你的真实 API Key
3. 重启后端服务器

获取 API Key: https://platform.openai.com/api-keys

## 📞 需要帮助？

如果还有问题，请检查：
- CMD 窗口的具体错误信息
- 浏览器控制台的错误信息
- 项目根目录的 `TROUBLESHOOTING.md` 文件

---

**祝使用愉快！** 🎉
