# VocoSeed - AI创意孵化工具 🌱

一个基于 React + TypeScript + Vite 的渐进式 Web 应用（PWA），帮助你记录、管理和扩展创意想法。

## ✨ 特性

- 📝 **创意管理** - 记录和整理你的灵感
- 🤖 **AI 教练** - 与 AI 对话，获得创意建议
- 🎙️ **语音输入** - 支持语音识别录入
- 🔊 **文本朗读** - AI 回复可以朗读出来
- 🔍 **智能搜索** - 快速查找历史创意
- 📱 **PWA 支持** - 可安装到手机，离线可用
- 💾 **本地存储** - 数据保存在浏览器中
- 📤 **导出功能** - 导出为 Markdown 文件

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 配置环境变量
复制 `.env.example` 为 `.env`，填入你的 API 密钥：
```bash
cp .env.example .env
```

编辑 `.env` 文件，添加你的智谱 AI 或 OpenAI API 密钥。

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 📱 PWA 功能

VocoSeed 已支持 PWA（渐进式 Web 应用）功能！

### 如何安装到手机

1. **部署应用到服务器**（或使用 `npm run preview` 本地测试）
2. **用手机浏览器访问**应用地址
3. **添加到主屏幕**：
   - iOS: 点击分享按钮 → "添加到主屏幕"
   - Android: 菜单 → "添加到主屏幕" 或 "安装应用"
4. **从主屏幕打开**，像原生 App 一样使用！

### PWA 特性
- ✅ 可安装到主屏幕
- ✅ 离线访问基本功能
- ✅ 自动更新
- ✅ 全屏显示，无浏览器 UI
- ✅ 移动端优化

详细指南请查看：
- [PWA 完整使用指南](./PWA_SETUP_GUIDE.md)
- [快速测试指南](./QUICK_TEST.md)
- [图标制作指南](./PWA_ICON_GUIDE.md)
- [PWA 转换总结](./PWA_SUMMARY.md)

## 技术栈

- **React 19** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **React Router** - 路由管理
- **Lucide React** - 图标库
- **Vite PWA** - PWA 支持

## 项目结构

```
src/
├── components/          # UI 组件
│   ├── bottomnav.tsx    # 底部导航
│   ├── chatbubble.tsx   # 聊天气泡
│   ├── header.tsx       # 页面头部
│   ├── ideacard.tsx     # 创意卡片
│   ├── onboarding.tsx   # 新手引导
│   ├── PWAInstallPrompt.tsx  # PWA 安装提示
│   └── ...
├── context/             # 全局状态
│   └── appcontext.tsx   # 应用上下文
├── data/                # 数据类型和模拟数据
│   ├── types.ts         # TypeScript 类型定义
│   └── mockdata.ts      # 模拟数据
├── hooks/               # 自定义 Hooks
│   └── useMobileOptimization.ts  # 移动端优化
├── pages/               # 页面组件
│   ├── homepage.tsx     # 首页
│   ├── chatpage.tsx     # 聊天页
│   ├── generatepage.tsx # 生成页
│   └── ...
├── services/            # API 服务
│   ├── openai.ts        # AI API
│   ├── searchservice.ts # 搜索服务
│   ├── exportservice.ts # 导出服务
│   └── ...
├── utils/               # 工具函数
│   └── helpers.ts       # 辅助函数
└── App.tsx              # 主应用组件
```

## 部署指南

### 🌐 部署到互联网（推荐）

让应用在任何地方、任何 WiFi 都能访问！

#### Vercel（最简单，5分钟完成）

1. **上传代码到 GitHub**
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/你的用户名/vocoseed-app.git
   git push -u origin main
   ```

2. **部署到 Vercel**
   - 访问 https://vercel.com
   - 用 GitHub 账号登录
   - 导入 `vocoseed-app` 仓库
   - 点击 Deploy
   - 获得链接：`https://vocoseed.vercel.app`

3. **分享给任何人**
   - 把链接发给朋友
   - 他们可以在任何地方访问
   - 可以添加到手机主屏幕

📖 **详细指南**：查看 [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) 或 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

### 💻 本地开发

```bash
# 安装依赖
npm install

# 开发模式（局域网访问）
npm run dev

# 构建生产版本
npm run build

# 预览生产版本（局域网访问）
npm run preview
```

**注意**：本地预览只能在同一 WiFi 下访问。要让任何人都能访问，请部署到 Vercel。

## 许可证

MIT

---

**Made with ❤️ by VocoSeed Team**
