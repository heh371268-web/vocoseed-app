# Vercel 部署完整指南 🚀

## 什么是 Vercel？

Vercel 是一个免费的云平台，专门用于部署前端应用。部署后，你会获得一个**全球可访问的 HTTPS 链接**，例如：
```
https://vocoseed.vercel.app
```

**任何人都可以在任何地方、任何 WiFi 下访问！**

---

## 📋 部署前准备（2分钟）

### 1. 注册 GitHub 账号（如果还没有）

访问：https://github.com/signup
- 免费
- 只需要邮箱

### 2. 创建 GitHub 仓库

1. 访问 https://github.com/new
2. 仓库名称：`vocoseed-app`
3. 选择 **Public**（公开）
4. 点击 **Create repository**

### 3. 上传代码到 GitHub

在你的项目目录打开命令行（PowerShell）：

```powershell
# 初始化 git（如果还没初始化）
git init

# 添加所有文件
git add .

# 提交代码
git commit -m "Initial commit"

# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/vocoseed-app.git

# 推送到 GitHub
git push -u origin main
```

**注意**：如果你的主分支是 `master` 而不是 `main`，最后一句改为：
```powershell
git push -u origin master
```

---

## 🚀 部署到 Vercel（5分钟）

### 方法一：通过 GitHub 自动部署（推荐）

#### 第1步：注册/登录 Vercel

1. 访问：https://vercel.com
2. 点击 **"Sign Up"** 或 **"Log In"**
3. 选择 **"Continue with GitHub"**
4. 授权 Vercel 访问你的 GitHub

#### 第2步：导入项目

1. 登录后，点击 **"Add New Project"**
2. 找到并选择 `vocoseed-app` 仓库
3. 点击 **"Import"**

#### 第3步：配置项目

Vercel 会自动检测这是 Vite 项目，大部分设置都是默认的：

- **Project Name**: vocoseed-app（可以修改）
- **Framework Preset**: Vite（已自动检测）
- **Build Command**: `npm run build`（已自动填充）
- **Output Directory**: `dist`（已自动填充）

⚠️ **重要**：如果你使用了 API 密钥，需要添加环境变量：

点击 **"Environment Variables"**，添加：
```
VITE_OPENAI_API_KEY = 你的API密钥
VITE_OPENAI_MODEL = glm-4-flash
```

#### 第4步：开始部署

点击 **"Deploy"** 按钮

等待约 1-2 分钟...

#### 第5步：部署成功！🎉

你会看到：
```
🎉 Congratulations!
Your project has been successfully deployed.

https://vocoseed.vercel.app  ← 这就是你的应用地址！
```

**复制这个链接，发给任何人，他们在任何地方都能访问！**

---

### 方法二：使用 Vercel CLI（适合开发者）

如果你更喜欢命令行：

```powershell
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 登录 Vercel
vercel login

# 3. 部署项目
vercel

# 4. 生产环境部署
vercel --prod
```

---

## 🌍 部署后的效果

### 你将获得：

✅ **全球可访问的 URL**
```
https://vocoseed.vercel.app
```

✅ **自动 HTTPS**
- 无需配置证书
- 浏览器显示安全锁标志 🔒

✅ **CDN 加速**
- 全球节点分发
- 访问速度快

✅ **自动更新**
- 每次推送到 GitHub，Vercel 自动重新部署
- 用户总是看到最新版本

✅ **移动端完美支持**
- 在手机浏览器打开
- 添加到主屏幕
- 像原生 App 一样使用

---

## 📱 用户在手机上使用

### iOS (iPhone/iPad)

1. 打开 **Safari**
2. 访问 `https://vocoseed.vercel.app`
3. 点击底部 **分享按钮** 📤
4. 选择 **"添加到主屏幕"**
5. 点击 **"添加"**
6. 完成！现在可以从主屏幕打开了

### Android

1. 打开 **Chrome**
2. 访问 `https://vocoseed.vercel.app`
3. 点击右上角 **菜单** ⋮
4. 选择 **"添加到主屏幕"** 或 **"安装应用"**
5. 点击 **"添加"**
6. 完成！

---

## 🔧 管理环境变量（如果需要 AI 功能）

如果你的应用需要 API 密钥：

1. 登录 Vercel Dashboard
2. 选择你的项目
3. 点击 **"Settings"** → **"Environment Variables"**
4. 添加变量：
   ```
   VITE_OPENAI_API_KEY = 你的密钥
   VITE_OPENAI_MODEL = glm-4-flash
   ```
5. 点击 **"Save"**
6. **重新部署**（每次修改环境变量后需要重新部署）

---

## 🔄 更新应用

当你修改了代码后：

### 方法一：通过 Git（自动）

```powershell
# 提交更改
git add .
git commit -m "更新功能"
git push

# Vercel 会自动检测并重新部署！
```

### 方法二：手动触发

1. 登录 Vercel Dashboard
2. 进入项目
3. 点击 **"Deployments"**
4. 点击最新部署旁边的 **"..."** → **"Redeploy"**

---

## 📊 查看部署状态

在 Vercel Dashboard 可以看到：

- ✅ 部署历史
- 📈 访问量统计
- 🌍 访问来源
- ⚡ 性能分析
- 🐛 错误日志

---

## 🎯 自定义域名（可选）

如果你想用自己的域名（如 `app.yourdomain.com`）：

1. 购买域名（阿里云、腾讯云等）
2. 在 Vercel Dashboard 点击 **"Settings"** → **"Domains"**
3. 输入你的域名
4. 按照提示配置 DNS 记录
5. 等待 DNS 生效（几分钟到几小时）

---

## ❓ 常见问题

### Q: 部署后看不到我的数据？
A: PWA 的数据保存在每个用户的浏览器中，不会共享。这是正常的。

### Q: 如何确保数据安全？
A: 
- API 密钥放在 Vercel 的环境变量中，不要写在代码里
- 不要在 GitHub 上传 `.env` 文件
- 检查 `.gitignore` 包含 `.env`

### Q: 访问速度慢？
A: 
- Vercel 使用全球 CDN，通常很快
- 首次加载可能需要几秒
- 后续访问会非常快（缓存）

### Q: 免费额度够吗？
A: Vercel 免费套餐：
- ✅ 无限部署
- ✅ 每月 100GB 带宽
- ✅ 足够个人项目和小规模使用

### Q: 如何删除项目？
A: 
1. Vercel Dashboard → 项目
2. Settings → General
3. 滚动到底部 → Delete Project

---

## 🎉 完成后的好处

对比之前的局域网访问：

| 特性 | 之前（局域网） | 现在（Vercel） |
|------|--------------|--------------|
| 访问范围 | 仅同一 WiFi | 全球任何地方 |
| 网络要求 | 必须同一网络 | 有网络即可 |
| HTTPS | ❌ 无 | ✅ 自动启用 |
| 稳定性 | 依赖本地电脑 | 云端高可用 |
| 分享难度 | 需要告知 IP | 分享链接即可 |
| 更新方式 | 手动重启 | 自动部署 |

---

## 📞 下一步

1. ✅ 按照上述步骤部署到 Vercel
2. ✅ 测试在线访问
3. ✅ 分享给朋友试用
4. ✅ 收集反馈并改进

**部署完成后，把链接发给我，我可以帮你测试！**

有任何问题随时问我！🚀
