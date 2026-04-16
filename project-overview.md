# Food Tracker App - 项目总览

## 🎯 项目简介

这是一个基于AI的移动应用，通过拍照识别食物并自动计算营养成分（热量、蛋白质、脂肪、碳水化合物等）。

**核心价值**：
- ⚡ 即时识别 - 拍照3-5秒出结果
- 🎯 精准营养 - AI驱动的营养分析
- 📱 跨平台 - 同时支持iOS和Android
- 💾 数据本地化 - 隐私安全，无需联网查看历史

## ✨ 已实现功能

### 核心功能
- ✅ 拍照识别食物
- ✅ 从相册选择图片
- ✅ AI图像识别（OpenAI Vision）
- ✅ 营养信息展示（热量、蛋白质、脂肪、碳水、纤维、糖分）
- ✅ 本地历史记录存储
- ✅ 今日营养统计
- ✅ 记录删除功能
- ✅ 置信度评估

### UI特性
- ✅ 现代化卡片设计
- ✅ 响应式布局
- ✅ 流畅的页面导航
- ✅ 加载动画
- ✅ 空状态提示
- ✅ 长按删除交互

## 📂 项目文件清单

```
food-tracker-app/
├── README.md                           # 项目说明
├── QUICKSTART.md                        # 快速开始指南
├── project-overview.md                  # 本文件 - 项目总览
│
├── backend/                             # 后端服务
│   ├── package.json                      # Node.js依赖
│   ├── server.js                        # Express服务器主文件
│   ├── .env.example                     # 环境变量模板
│   ├── .gitignore                       # Git忽略文件
│   └── README.md                        # 后端文档
│
└── frontend/                            # React Native应用
    ├── package.json                     # Node.js依赖
    ├── App.tsx                          # 应用入口
    ├── App.json                         # Expo配置
    ├── babel.config.js                  # Babel配置
    ├── tsconfig.json                    # TypeScript配置
    ├── .gitignore                       # Git忽略文件
    ├── README.md                        # 前端文档
    │
    ├── screens/                         # 页面组件
    │   ├── HomeScreen.tsx               # 首页（拍照、今日统计）
    │   ├── ResultScreen.tsx             # 结果页（营养详情）
    │   └── HistoryScreen.tsx            # 历史记录页
    │
    ├── components/                      # 可复用组件
    │   └── NutritionCard.tsx            # 营养信息卡片
    │
    ├── services/                        # 服务层
    │   ├── api.ts                       # API调用服务
    │   └── storage.ts                   # 本地存储服务
    │
    └── assets/                          # 静态资源
        ├── icon.png                     # 应用图标（占位符）
        ├── splash.png                   # 启动屏（占位符）
        ├── adaptive-icon.png            # 自适应图标（占位符）
        └── favicon.png                  # 网站图标（占位符）
```

## 🏗️ 技术架构

### 后端架构
```
Express.js Server
├── /api/health          - 健康检查
├── /api/analyze-food    - 图像识别API
│   ├── Multer middleware (文件上传)
│   ├── OpenAI Vision API (AI分析)
│   └── JSON响应格式化
└── /api/food/:name      - 营养查询API（演示数据）
```

### 前端架构
```
React Native App
├── Navigation (Stack Navigator)
│   ├── HomeScreen       - 首页
│   ├── ResultScreen     - 结果页
│   └── HistoryScreen    - 历史页
├── Services
│   ├── API Service      - HTTP请求
│   └── Storage Service  - AsyncStorage
└── Components
    └── NutritionCard    - 营养信息展示
```

### 数据流
```
用户拍照 → ImagePicker → 上传到后端 → OpenAI Vision分析 → 返回营养数据 → 本地存储 → 显示结果
```

## 📊 数据模型

### 食物识别结果
```typescript
interface FoodResult {
  id: string;                    // 唯一标识
  name: string;                 // 食物名称
  confidence: number;           // 置信度 (0-1)
  image_url: string;            // 图片URL
  serving_size: string;         // 份量
  nutrition: {
    calories: number;          // 卡路里
    protein: number;           // 蛋白质
    fat: number;               // 脂肪
    carbohydrates: number;     // 碳水化合物
    fiber: number;            // 纤维
    sugar: number;            // 糖分
  };
  timestamp: string;            // 时间戳
}
```

## 🔑 API端点

| 端点 | 方法 | 描述 | 认证 |
|------|------|------|------|
| `/api/health` | GET | 健康检查 | 否 |
| `/api/analyze-food` | POST | 分析食物图片 | 否 |
| `/api/food/:name` | GET | 查询营养信息 | 否 |

## 🚀 快速开始

### 最快方式（5分钟体验）

1. **安装依赖**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **配置API密钥**
   ```bash
   cd backend
   cp .env.example .env
   # 编辑.env，添加你的OpenAI API Key
   npm start
   ```

3. **运行应用**
   ```bash
   # 新终端
   cd frontend
   npm start
   ```

4. **在手机上运行**
   - 安装Expo Go应用
   - 扫描终端显示的二维码

详细步骤请参考 [QUICKSTART.md](./QUICKSTART.md)

## 📱 功能截图说明

### 首页
- 顶部：应用标题和欢迎语
- 中间：今日营养统计卡片（热量、蛋白质、脂肪、碳水）
- 底部：三个操作按钮（拍照识别、相册选择、查看历史）

### 结果页
- 顶部：食物大图
- 中间：食物名称 + 置信度徽章 + 时间戳
- 下方：营养信息卡片（6项营养成分，彩色标识）
- 底部：三个按钮（继续拍照、查看历史、删除记录）

### 历史页
- 顶部：标题 + 清空全部按钮
- 列表：所有历史记录（缩略图、名称、时间、营养标签）
- 空状态：友好提示 + 引导按钮

## ⚙️ 配置说明

### 后端环境变量（.env）
```env
PORT=3000                                    # 服务器端口
OPENAI_API_KEY=sk-...                       # OpenAI API密钥
```

### 前端配置（services/api.ts）
```typescript
const API_BASE_URL = 'http://localhost:3000/api';
```

**注意**：在真机上运行时，需要将localhost替换为电脑的IP地址。

## 🔧 技术栈详解

### 后端
- **Express.js** - Web框架，处理HTTP请求
- **Multer** - 文件上传中间件
- **OpenAI API** - GPT-4o Vision模型进行图像识别
- **CORS** - 跨域资源共享

### 前端
- **React Native 0.73** - 跨平台移动框架
- **Expo SDK 50** - 开发工具链和原生模块
- **TypeScript** - 类型安全
- **React Navigation 6** - 页面导航
- **AsyncStorage** - 本地键值存储
- **expo-camera** - 相机功能
- **expo-image-picker** - 图片选择

## 🎯 使用场景

1. **健身人群** - 快速记录每餐营养，追踪热量摄入
2. **减肥人群** - 了解食物热量，控制饮食
3. **糖尿病患者** - 监控糖分和碳水摄入
4. **营养师** - 快速分析客户饮食
5. **健康生活** - 培养良好饮食习惯

## 📈 性能指标

- **识别速度**：3-5秒（取决于网络和OpenAI响应）
- **图片大小**：最大5MB
- **存储空间**：约100KB/条记录（含图片）
- **离线使用**：历史记录可离线查看

## 🚧 已知限制

1. **依赖网络** - 需要互联网连接才能使用AI识别
2. **API费用** - OpenAI API按使用量计费（有免费额度）
3. **识别准确度** - 取决于图片质量和OpenAI模型能力
4. **本地存储** - 数据存储在设备上，不支持跨设备同步

## 🔄 后续开发计划

### 短期（1-2周）
- [ ] 添加食物热量目标设定
- [ ] 实现周/月统计数据图表
- [ ] 优化图片上传速度
- [ ] 添加更多营养数据库（USDA、Edamam）

### 中期（1-2月）
- [ ] 云端数据同步（Firebase/Supabase）
- [ ] 用户账户系统
- [ ] 多语言支持（英文、繁体中文）
- [ ] 深色模式

### 长期（3-6月）
- [ ] AI营养建议和饮食计划
- [ ] 社交分享功能
- [ ] 多食物批量识别
- [ ] 条形码扫描
- [ ] 餐厅食物识别

## 📝 开发者笔记

### 关键代码位置

| 功能 | 文件位置 |
|------|---------|
| 后端API路由 | `backend/server.js` |
| 图像识别逻辑 | `backend/server.js` (analyzeFood函数) |
| 拍照功能 | `frontend/screens/HomeScreen.tsx` (takePhoto) |
| 本地存储 | `frontend/services/storage.ts` |
| 营养卡片UI | `frontend/components/NutritionCard.tsx` |

### 调试技巧

1. **查看后端日志** - 终端运行`npm start`查看请求日志
2. **前端调试** - 使用React Native Debugger或Chrome DevTools
3. **API测试** - 使用Postman或curl测试后端API
4. **网络问题** - 检查手机和电脑是否在同一WiFi

### 性能优化建议

1. **图片压缩** - 上传前压缩图片减少带宽
2. **结果缓存** - 缓存相同食物的识别结果
3. **懒加载** - 历史记录列表使用分页加载
4. **离线模式** - 优先使用本地营养数据库

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

1. Fork本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建Pull Request

## 📄 许可证

MIT License - 详见LICENSE文件

## 📞 联系方式

如有问题或建议，欢迎联系：
- 项目Issues：[GitHub Issues]
- 邮箱：your-email@example.com

---

**创建日期**：2026-03-20  
**版本**：1.0.0 (MVP原型)  
**状态**：✅ 可演示、可运行
