# Food Tracker Backend

后端API服务，提供食物图像识别和营养信息查询功能。

## 安装依赖

```bash
npm install
```

## 配置环境变量

复制 `.env.example` 为 `.env` 并配置你的API密钥：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
PORT=3000
OPENAI_API_KEY=your_openai_api_key_here
```

## 运行

开发模式（带自动重启）：
```bash
npm run dev
```

生产模式：
```bash
npm start
```

## API端点

### 1. 健康检查
```
GET /api/health
```

### 2. 分析食物图片
```
POST /api/analyze-food
Content-Type: multipart/form-data

Body:
- image: 图片文件 (最大5MB, 支持jpeg, jpg, png, webp)
```

响应示例：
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
  "image_url": "http://localhost:3000/uploads/food-1234567890.jpg",
  "id": "food-1234567890",
  "timestamp": "2026-03-20T15:30:00.000Z"
}
```

### 3. 根据名称查询营养信息（演示数据）
```
GET /api/food/:name
```

支持的食物名称：apple, banana, rice, chicken, beef

## 技术栈

- Express.js - Web框架
- OpenAI API - 图像识别
- Multer - 文件上传处理
- CORS - 跨域支持
