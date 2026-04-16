# 🍎 Food Tracker App - 拍照识别食物营养信息

一个通过拍照识别食物并显示热量、蛋白质、脂肪等营养信息的移动应用原型。

## ✨ 核心功能

- 📷 **拍照识别** - 拍照或上传食物图片
- 🔍 **AI识别** - 使用OpenAI Vision API识别食物类型
- 📊 **营养分析** - 显示热量、蛋白质、脂肪、碳水化合物等信息
- 💾 **历史记录** - 本地保存识别记录
- 📱 **跨平台** - React Native + Expo，支持iOS和Android

## 🏗️ 项目结构

```
food-tracker-app/
├── frontend/           # React Native前端
│   ├── App.tsx       # 主应用
│   ├── screens/      # 页面组件
│   ├── components/   # UI组件
│   └── services/     # API服务
├── backend/          # Node.js后端
│   ├── server.js     # Express服务器
│   ├── routes/       # API路由
│   └── utils/        # 工具函数
└── README.md         # 项目说明
```

## 🚀 快速开始

### 前置要求

- Node.js 18+
- npm 或 yarn
- Expo CLI: `npm install -g expo-cli`
- OpenAI API Key（用于图像识别）

### 1. 安装依赖

```bash
# 前端
cd frontend
npm install

# 后端
cd backend
npm install
```

### 2. 配置环境变量

在 `backend/.env` 文件中配置：

```env
PORT=3000
OPENAI_API_KEY=your_openai_api_key_here
```

### 3. 启动后端服务

```bash
cd backend
npm start
```

后端将运行在 `http://localhost:3000`

### 4. 启动前端应用

```bash
cd frontend
npm start
```

使用 Expo Go 应用扫描二维码，在手机上运行。

## 📱 使用方法

1. 打开应用，点击"拍照"按钮
2. 拍摄食物照片或从相册选择
3. 等待AI识别（约3-5秒）
4. 查看识别结果和营养信息
5. 记录会自动保存到历史列表

## 🔧 技术栈

### 前端
- **React Native** - 跨平台移动开发
- **Expo** - 开发工具链
- **TypeScript** - 类型安全
- **expo-camera** - 相机功能
- **expo-image-picker** - 图片选择
- **@react-navigation** - 路由导航
- **AsyncStorage** - 本地存储

### 后端
- **Node.js** - 运行时
- **Express** - Web框架
- **OpenAI API** - 图像识别
- **CORS** - 跨域支持
- **Multer** - 文件上传

## 📊 数据模型

```typescript
// 食物识别结果
interface FoodResult {
  id: string;
  name: string;
  confidence: number;
  imageUrl: string;
  nutrition: {
    calories: number;      // 卡路里 (kcal)
    protein: number;       // 蛋白质 (g)
    fat: number;           // 脂肪 (g)
    carbohydrates: number; // 碳水化合物 (g)
    fiber: number;        // 纤维 (g)
    sugar: number;        // 糖分 (g)
  };
  servingSize: string;
  timestamp: Date;
}
```

## 🎯 后续扩展

- [ ] 云端同步（Firebase/Supabase）
- [ ] 多语言支持
- [ ] AI营养建议
- [ ] 饮食计划生成
- [ ] 社交分享功能
- [ ] 更多营养数据库集成

## 📝 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**开发者**: Your Name
**日期**: 2026-03-20
