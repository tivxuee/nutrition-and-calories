# Food Tracker Frontend

基于React Native + Expo的移动应用，提供拍照识别食物和显示营养信息功能。

## 安装依赖

```bash
npm install
```

## 运行应用

启动开发服务器：
```bash
npm start
```

在手机上运行：
- **iOS**: 扫描二维码，使用Expo Go应用
- **Android**: 扫描二维码，使用Expo Go应用
- **Web**: 按 `w` 在浏览器中打开

## 功能特性

- 📷 拍照识别食物
- 🖼️ 从相册选择图片
- 📊 显示详细营养信息
- 💾 本地历史记录存储
- 📈 今日营养概览
- 🗑️ 删除记录功能

## 项目结构

```
frontend/
├── App.tsx              # 主应用入口
├── screens/             # 页面组件
│   ├── HomeScreen.tsx       # 首页
│   ├── ResultScreen.tsx     # 结果页
│   └── HistoryScreen.tsx    # 历史记录页
├── components/          # 可复用组件
│   └── NutritionCard.tsx   # 营养信息卡片
├── services/            # 服务层
│   ├── api.ts              # API服务
│   └── storage.ts          # 本地存储服务
└── assets/              # 静态资源
```

## 技术栈

- React Native 0.73
- Expo SDK 50
- TypeScript
- React Navigation
- AsyncStorage
- expo-camera
- expo-image-picker

## 注意事项

1. 确保后端服务已启动（默认运行在 http://localhost:3000）
2. 首次运行需要授予相机和相册权限
3. 图片上传最大限制为5MB

## 常见问题

**Q: 无法连接到后端服务？**
A: 检查后端服务是否正常运行，确认API_BASE_URL配置正确。

**Q: 相机权限被拒绝？**
A: 在手机设置中找到Expo Go应用，授予相机权限。

**Q: 识别结果不准确？**
A: 尝试在光线充足的环境下拍摄，确保食物清晰可见。
