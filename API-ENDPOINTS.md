# API端点使用说明

## ⚠️ 重要：每个端点的HTTP方法

### ✅ 正确的请求方式

| 端点 | 方法 | 说明 |
|--------|------|------|
| `/api/health` | GET | 健康检查 |
| `/api/analyze-food` | POST | 上传并分析图片 |
| `/api/food/:name` | GET | 查询食物信息 |
| `/` | GET | API文档页面 |

### ❌ 错误的请求方式

**不要这样：**
```
GET /api/analyze-food      ❌ 不支持
```

**应该这样：**
```
POST /api/analyze-food     ✅ 正确
```

## 📋 可用端点详解

### 1. 健康检查
```
GET http://localhost:3000/api/health
```

**响应示例：**
```json
{
  "status": "ok",
  "message": "Food Tracker API is running",
  "mode": "DEMO MODE (using sample data)"
}
```

### 2. 图像识别（上传图片）
```
POST http://localhost:3000/api/analyze-food
Content-Type: multipart/form-data

Body:
- image: [图片文件]
```

**重要：**
- 必须使用 POST 方法
- 必须使用 multipart/form-data
- 必须包含名为 `image` 的文件字段

**响应示例：**
```json
{
  "name": "苹果",
  "confidence": 0.95,
  "serving_size": "100g",
  "nutrition": {
    "calories": 52,
    "protein": 0.3,
    "fat": 0.2,
    "carbohydrates": 14,
    "fiber": 2.4,
    "sugar": 10
  },
  "image_url": "http://localhost:3000/uploads/food-123.jpg",
  "id": "food-1234567890",
  "timestamp": "2026-03-20T16:00:00.000Z"
}
```

### 3. 查询食物
```
GET http://localhost:3000/api/food/apple
GET http://localhost:3000/api/food/banana
```

**响应示例：**
```json
{
  "name": "苹果",
  "confidence": 0.95,
  "serving_size": "100g",
  "nutrition": {
    "calories": 52,
    "protein": 0.3,
    "fat": 0.2,
    "carbohydrates": 14,
    "fiber": 2.4,
    "sugar": 10
  }
}
```

### 4. API文档
```
GET http://localhost:3000/
```

返回一个HTML页面，列出所有可用的端点和使用说明。

## 🧪 如何测试

### 使用浏览器测试

**只能测试 GET 端点：**
- `http://localhost:3000/api/health` ✅
- `http://localhost:3000/api/food/apple` ✅
- `http://localhost:3000/` ✅

**无法直接测试 POST 端点：**
- 浏览器默认发送 GET 请求
- POST 需要使用专门的工具或前端应用

### 使用测试页面

我已经创建了一个测试页面：`test-api.html`

打开后可以：
- ✅ 测试所有GET端点
- ✅ 测试POST图像识别
- ✅ 查看详细的响应
- ✅ 上传真实图片测试

### 使用curl测试

**健康检查：**
```bash
curl http://localhost:3000/api/health
```

**查询食物：**
```bash
curl http://localhost:3000/api/food/apple
```

**上传图片（需要真实文件）：**
```bash
curl -X POST -F "image=@test.jpg" http://localhost:3000/api/analyze-food
```

### 使用前端应用

这是推荐的使用方式！

1. 后端在后台运行（`http://localhost:3000`）
2. 前端Expo运行并显示二维码
3. 手机上的Expo Go会自动：
   - ✅ 调用 `/api/analyze-food` (POST)
   - ✅ 上传图片
   - ✅ 接收响应
   - ✅ 显示结果

前端应用会正确处理所有的HTTP方法和数据格式。

## 🚨 为什么看到 "Cannot GET /api/analyze-food"？

因为：

1. **这是正常的HTTP行为**
   - 浏览器默认发送 GET 请求
   - 该端点只接受 POST 请求

2. **后端没有处理该端点的 GET 方法**
   - `app.post('/api/analyze-food', ...)` - 只定义了 POST
   - 没有定义 `app.get('/api/analyze-food', ...)`

3. **你不应该直接访问这个URL**
   - 这个端点设计给前端应用使用
   - 前端会正确地发送 POST 请求
   - 你应该通过App来使用这个功能

## ✅ 正确的使用流程

### 完整流程：

1. **启动后端**（已完成）
   ```
   后端运行在 http://localhost:3000
   ```

2. **启动前端**（已完成）
   ```
   Expo显示二维码
   ```

3. **在手机上运行App**
   ```
   安装Expo Go → 扫描二维码 → App加载
   ```

4. **使用App**
   ```
   点击"拍照识别" → App自动发送POST请求到后端
   ```

**你不需要：**
- ❌ 直接访问 `/api/analyze-food`
- ❌ 手动构造 POST 请求
- ❌ 使用 curl 测试（除非是为了调试）

**你应该：**
- ✅ 使用App的拍照功能
- ✅ 让App自动处理API调用
- ✅ 在测试页面中测试功能

## 📊 服务器状态验证

### 检查清单

使用这个测试页面验证：
1. 健康检查通过 ✅
2. 可以查询食物 ✅
3. 可以上传图片 ✅

所有测试都通过就说明后端完全正常！

### 手动验证

在浏览器访问：
```
http://localhost:3000/api/health
```

看到JSON响应就OK！

---

**记住：后端API已经完全正常运行！"/api/analyze-food" 不支持GET，这是设计如此。请使用App或测试页面来使用这个功能。**
