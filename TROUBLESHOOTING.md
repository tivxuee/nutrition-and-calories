# Food Tracker - 故障排除指南

## 问题：Cannot GET /

### ✅ 解决方案

这是**正常现象**！后端服务器已经正确运行。

### 为什么显示这个错误？

后端API只提供特定的端点，没有根路径（/）的处理：
- `http://localhost:3000/` - 根路径（不需要）
- `http://localhost:3000/api/health` - 健康检查 ✅
- `http://localhost:3000/api/analyze-food` - 图像识别 ✅

### 如何测试后端是否正常？

我已经为你打开了一个**API测试页面**，请使用它来验证后端状态：

#### 测试方法

**在打开的测试页面中：**

1. **健康检查** - 自动运行，检查API是否在线
2. **食物查询** - 点击按钮测试数据查询
3. **图像识别** - 上传图片测试识别功能
4. **服务器状态** - 检查服务器是否可访问

### 手动测试后端

在浏览器中访问这些URL：

**健康检查：**
```
http://localhost:3000/api/health
```

应该返回：
```json
{
  "status": "ok",
  "message": "Food Tracker API is running",
  "mode": "DEMO MODE (using sample data)"
}
```

**根路径（已添加）：**
```
http://localhost:3000/
```

现在会显示一个友好的HTML页面，说明所有可用的API端点。

### 使用正确的URL

**后端API：**
- 开发工具使用：`http://localhost:3000/api`
- 健康检查：`http://localhost:3000/api/health`
- 图像分析：`http://localhost:3000/api/analyze-food` (POST)
- 食物查询：`http://localhost:3000/api/food/:name` (GET)

**前端Expo：**
- QR Code扫描
- 或者浏览器：按 `w` 键
- Web版：`http://localhost:19006`

## 其他常见问题

### 问题：Expo无法连接

**原因：**
1. 手机和电脑不在同一WiFi网络
2. 防火墙阻止连接
3. Expo服务器未启动

**解决方案：**
1. 确保手机连接与电脑相同的WiFi
2. 临时关闭防火墙测试
3. 在终端窗口查看Expo状态
4. 尝试Web版本（按 `w` 键）

### 问题：后端连接失败

**检查步骤：**
1. 查看后端终端窗口
2. 确认显示：`Food Tracker API server running on http://localhost:3000`
3. 访问 `http://localhost:3000/api/health`
4. 如果失败，检查端口3000是否被占用

**重启后端：**
```bash
# 关闭后端窗口
# 重新打开
cd backend
node server.js
```

### 问题：npm命令找不到

**原因：** 环境变量未刷新

**解决方案：**
1. 关闭所有终端窗口
2. 打开新的终端窗口
3. 尝试运行：`node --version`
4. 如果仍然失败，使用完整路径：
   ```
   C:\Program Files\nodejs\node.exe
   ```

### 问题：Expo Go无法加载

**检查步骤：**
1. 等待2-3分钟（首次加载较慢）
2. 确保Expo Go已更新到最新版本
3. 尝试在Expo窗口中按 `r` 重新加载
4. 检查手机网络连接
5. 尝试Web版本（按 `w` 键）

### 问题：图片上传失败

**检查：**
1. 图片大小 < 5MB
2. 图片格式：jpeg, jpg, png, webp
3. 后端服务器正在运行
4. 查看后端窗口的错误信息

### 问题：演示模式 vs 生产模式

**演示模式（当前）：**
- ✅ 无需API Key
- ✅ 使用8种预设食物
- ✅ 随机返回结果
- ✅ 立即可用

**生产模式：**
- 需要OpenAI API Key
- 真实AI识别
- 更准确的结果
- 每次调用有费用

**切换到生产模式：**
1. 打开 `backend/.env`
2. 添加真实API Key
3. 重启后端

## 重启服务

### 方式1：使用脚本

关闭所有窗口，双击 `START-ALL.bat`

### 方式2：手动重启

**重启后端：**
```bash
# 1. 关闭后端终端窗口
# 2. 打开新的终端
cd backend
C:\Program Files\nodejs\node.exe server.js
```

**重启前端：**
```bash
# 1. 关闭前端终端窗口
# 2. 打开新的终端
cd frontend
C:\Program Files\nodejs\npx.exe expo start
```

### 重启快捷键

**在Expo窗口中：**
- `r` - 重新加载应用
- `shift+r` - 重启Expo服务器
- `d` - 打开开发者工具
- `w` - 在浏览器中打开

## 验证所有服务

### 检查清单

- [ ] 后端终端显示：`Food Tracker API server running on http://localhost:3000`
- [ ] 前端终端显示：`Ready in Xms`
- [ ] API测试页面健康检查通过
- [ ] 可以访问 `http://localhost:3000/api/health`
- [ ] Expo窗口显示二维码或URL

### 端口检查

```bash
# Windows PowerShell
netstat -ano | findstr :3000
netstat -ano | findstr :19006
```

如果端口被占用：
1. 关闭占用端口的进程
2. 或修改 `.env` 文件中的端口号
3. 重启服务

## 获取帮助

### 日志位置

- **后端日志**：后端终端窗口
- **前端日志**：前端终端窗口
- **Expo日志**：Expo窗口
- **手机日志**：Expo Go中的开发者菜单（摇一摇）

### 调试工具

**Chrome DevTools（Web版本）：**
1. 在浏览器中打开Web版（按 `w`）
2. 按 F12 打开开发者工具
3. 查看 Console 和 Network 标签

**React Native Debugger（移动版）：**
1. 在Expo窗口按 `d`
2. 或在手机上摇一摇打开菜单
3. 选择 "Debug" 或 "Inspect Element"

## 常用命令

```bash
# 健康检查
curl http://localhost:3000/api/health

# 测试API
curl -X POST -F "image=@test.jpg" http://localhost:3000/api/analyze-food

# 查询食物
curl http://localhost:3000/api/food/apple
```

---

**记住："Cannot GET /" 是正常的！后端只提供API端点，不是完整的网站。**

请使用打开的测试页面来验证后端状态，或访问 http://localhost:3000/ 查看API文档。
