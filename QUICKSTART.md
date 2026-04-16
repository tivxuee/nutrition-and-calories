# 快速开始指南

## 项目概述

这是一个功能完整的食物营养识别App原型，可以：
- 📷 拍照或上传食物图片
- 🔍 使用AI自动识别食物
- 📊 显示详细的营养信息（热量、蛋白质、脂肪等）
- 💾 本地保存历史记录
- 📈 统计今日摄入数据

## 前置要求

1. **Node.js 18+** - [下载安装](https://nodejs.org/)
2. **npm** - 随Node.js一起安装
3. **OpenAI API Key** - [获取免费API密钥](https://platform.openai.com/api-keys)
4. **智能手机** - 安装Expo Go应用（用于运行移动应用）
   - iOS: App Store搜索"Expo Go"
   - Android: Google Play搜索"Expo Go"

## 安装步骤

### 1. 安装后端依赖

```bash
cd backend
npm install
```

### 2. 配置后端环境变量

创建 `.env` 文件并添加你的OpenAI API密钥：

```env
PORT=3000
OPENAI_API_KEY=sk-your-actual-api-key-here
```

### 3. 启动后端服务

```bash
npm start
```

你会看到：
```
🚀 Food Tracker API server running on http://localhost:3000
📝 Health check: http://localhost:3000/api/health
📸 Upload endpoint: http://localhost:3000/api/analyze-food
```

**保持这个终端窗口打开！**

### 4. 安装前端依赖

打开新的终端窗口：

```bash
cd frontend
npm install
```

### 5. 启动前端应用

```bash
npm start
```

你会看到：
```
Starting development server...
› Press a to open Android
› Press i to open iOS simulator
› Press w to open web
› Press q to display QR code
```

## 运行应用

### 方法1：在真实手机上运行（推荐）

1. 在手机上安装 **Expo Go** 应用
2. 在终端中按 `q` 显示二维码
3. 用Expo Go扫描二维码
4. 等待应用加载完成（首次可能需要几分钟）
5. 开始使用！

### 方法2：在浏览器中运行（快速测试）

在终端中按 `w`，浏览器会自动打开 `http://localhost:19006`

**注意：** 浏览器版本功能有限，不支持相机拍照，只能上传图片。

## 使用说明

### 拍照识别

1. 点击 **"📷 拍照识别"** 按钮
2. 授予相机权限（首次使用）
3. 拍摄食物照片
4. 等待AI分析（约3-5秒）
5. 查看识别结果和营养信息

### 从相册选择

1. 点击 **"🖼️ 从相册选择"** 按钮
2. 选择食物图片
3. 等待AI分析
4. 查看结果

### 查看历史记录

1. 点击 **"📋 查看历史记录"**
2. 浏览所有识别记录
3. 点击任意记录查看详情
4. 长按或点击删除图标删除记录

## 功能演示

### 营养信息显示

每次识别成功后，会显示：
- 🍎 食物名称（中英文）
- 📊 详细营养成分
  - 热量 (kcal)
  - 蛋白质 (g)
  - 脂肪 (g)
  - 碳水化合物 (g)
  - 纤维 (g)
  - 糖分 (g)
- ✅ AI置信度评估

### 今日统计

首页实时显示：
- 今日总热量
- 今日总蛋白质
- 今日总脂肪
- 今日总碳水

## 常见问题

### Q: 后端无法启动？
**A:** 检查以下几点：
- 端口3000是否被占用
- .env文件中的API Key是否正确
- 是否已安装所有依赖（npm install）

### Q: 手机无法连接到后端？
**A:** 确保：
- 后端服务正在运行
- 手机和电脑在同一WiFi网络
- 电脑防火墙允许连接
- 在手机浏览器中访问 `http://[你的电脑IP]:3000/api/health` 测试连通性

**如何找到电脑IP：**
```bash
# Windows
ipconfig

# 查找 "IPv4 地址"，例如：192.168.1.100
```

修改 `frontend/services/api.ts`：
```typescript
const API_BASE_URL = 'http://192.168.1.100:3000/api'; // 替换为你的IP
```

### Q: 识别结果不准确？
**A:** 尝试以下方法：
- 在光线充足的环境下拍摄
- 确保食物清晰可见
- 拍摄多个角度
- 避免背景杂乱

### Q: OpenAI API额度用完了？
**A:** 每月有免费额度，用完后：
- 升级到付费账户
- 或使用演示API（只支持少量预设食物）

### Q: 图片上传失败？
**A:** 检查：
- 图片大小是否超过5MB
- 图片格式是否正确（jpeg, jpg, png, webp）
- 网络连接是否正常

## 项目结构

```
food-tracker-app/
├── README.md                    # 项目说明
├── QUICKSTART.md               # 快速开始（本文件）
├── backend/                    # 后端服务
│   ├── package.json
│   ├── server.js              # Express服务器
│   ├── .env.example           # 环境变量模板
│   └── README.md              # 后端文档
└── frontend/                   # 前端应用
    ├── package.json
    ├── App.tsx                # 主应用
    ├── screens/               # 页面
    │   ├── HomeScreen.tsx
    │   ├── ResultScreen.tsx
    │   └── HistoryScreen.tsx
    ├── components/            # 组件
    │   └── NutritionCard.tsx
    ├── services/              # 服务
    │   ├── api.ts            # API调用
    │   └── storage.ts        # 本地存储
    └── README.md             # 前端文档
```

## 技术栈

### 后端
- Node.js + Express
- OpenAI Vision API
- Multer (文件上传)

### 前端
- React Native
- Expo
- TypeScript
- React Navigation
- AsyncStorage

## 下一步

### 功能扩展
- [ ] 云端数据同步
- [ ] 多语言支持
- [ ] AI营养建议
- [ ] 饮食计划生成
- [ ] 社交分享
- [ ] 食物热量目标设定

### 性能优化
- [ ] 图片压缩
- [ ] 结果缓存
- [ ] 离线模式

### UI改进
- [ ] 深色模式
- [ ] 动画效果
- [ ] 图表可视化

## 获取帮助

如果遇到问题：
1. 查看终端错误信息
2. 检查README文档
3. 确认网络连接和API密钥

## 开发者信息

- 项目创建日期：2026-03-20
- 版本：1.0.0 (MVP原型)
- 状态：可演示、可运行

---

**祝你使用愉快！** 🎉
