# Food Tracker App - 服务器已启动

## 🎯 当前状态（17:09）

### ✅ 后端服务器
- **状态**: ✅ 运行中
- **地址**: http://localhost:3000
- **模式**: 演示模式（预设食物数据）

### ⏳ 前端服务器
- **状态**: 正在启动...
- **预期地址**: http://localhost:19006
- **二维码端口**: 19000

## 📱 如何使用

### 方法1: 在浏览器中使用（推荐，快速）

1. **等待 10-20 秒**让 Expo 完全启动
2. **查看任务栏**，找到新打开的 CMD 窗口
3. **在 CMD 窗口中按 `w` 键**
4. App 会在浏览器中自动打开，地址：`http://localhost:19006`

### 方法2: 使用手机（完整体验）

1. **等待 Expo 完全启动**（窗口会显示二维码）
2. **安装 Expo Go**
   - iOS: App Store 搜索 "Expo Go"
   - Android: Google Play 搜索 "Expo Go"
3. **打开 Expo Go**
4. **点击 "Scan QR Code"**
5. **扫描 CMD 窗口中显示的二维码**
6. App 自动加载！

### 方法3: 手动在浏览器中打开

如果 Expo 启动成功，直接访问：
```
http://localhost:19006
```

## 🔍 验证服务器状态

### 检查后端

在浏览器中访问：
```
http://localhost:3000
```

应该看到 API 文档页面

或访问健康检查：
```
http://localhost:3000/api/health
```

应该看到：
```json
{
  "status": "ok",
  "message": "Food Tracker API is running",
  "mode": "DEMO MODE (using sample data)"
}
```

### 运行服务器检查脚本

双击运行：
```
check-servers.bat
```

这会显示所有服务器的状态和端口使用情况。

## 📊 打开的窗口说明

START-ALL.bat 应该打开了 2 个 CMD 窗口：

**窗口 1 - 后端服务器**
- 标题包含 "Food Tracker API"
- 显示 "🎮 DEMO MODE"
- 运行在端口 3000
- 内容类似：
```
🎮 DEMO MODE
Food Tracker API server running on http://localhost:3000
📝 Health check: http://localhost:3000/api/health
📸 Upload endpoint: http://localhost:3000/api/analyze-food
⚠️  Using demo data (no API key configured)
```

**窗口 2 - 前端服务器**
- 标题包含 "Expo"
- 显示二维码
- 运行在端口 19000/19006
- 内容类似：
```
Starting development server...
QR code:
[二维码图像]

› Metro waiting on exp://192.168.x.x:19000
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
› Press w │ open in browser
› Press a │ open Android emulator
› Press r │ reload app
› Press m │ toggle menu
```

## ⚠️ 如果前端没有启动

如果只看到一个窗口（后端），或前端窗口显示错误：

### 可能的原因

1. **依赖未安装** - 重新运行 `npm install`
2. **端口被占用** - 关闭其他程序或重启电脑
3. **Expo 初始化慢** - 等待 30-60 秒

### 解决方案

**重新启动前端**：
```
双击：frontend/启动前端.bat
```

**或在 CMD 中手动启动**：
```cmd
cd c:\Users\xuesy\WorkBuddy\20260320150405\food-tracker-app\frontend
C:\Program Files\nodejs\npx.cmd expo start
```

## 🚀 常用命令

### 在 Expo 窗口中按这些键：

| 按键 | 功能 |
|------|------|
| `w` | 在浏览器中打开 |
| `a` | 在 Android 模拟器中打开 |
| `i` | 在 iOS 模拟器中打开 |
| `r` | 重新加载应用 |
| `m` | 显示菜单 |
| `q` | 退出 |

## 📝 演示模式说明

当前运行在演示模式，特点：
- ✅ 无需 API Key
- ✅ 随机返回 8 种预设食物之一
- ✅ 完整 UI 和交互体验
- ✅ 本地历史记录存储

**预设食物**：
- 苹果 (52 kcal)
- 香蕉 (89 kcal)
- 米饭 (130 kcal)
- 鸡肉 (165 kcal)
- 牛肉 (250 kcal)
- 鸡蛋 (143 kcal)
- 蔬菜沙拉 (45 kcal)
- 三明治 (250 kcal)

## 🔧 停止服务器

**关闭窗口**：
- 关闭两个 CMD 窗口即可停止服务器

**重新启动**：
- 双击 `START-ALL.bat` 重新启动

## 📞 需要帮助？

1. **查看检查脚本输出** - 双击 `check-servers.bat`
2. **查看日志** - 查看 CMD 窗口中的错误信息
3. **阅读文档** - 查看 `TROUBLESHOOTING.md`

---

## ✅ 快速开始（3步）

1. **等待 20 秒**让服务器完全启动
2. **在 Expo 窗口中按 `w`** 在浏览器中打开
3. **开始使用 App** 🎉

---

**祝使用愉快！** 🎊
