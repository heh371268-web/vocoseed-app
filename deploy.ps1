# Vercel 快速部署脚本
# 使用方法：.\deploy.ps1

Write-Host "🚀 开始部署到 Vercel..." -ForegroundColor Cyan
Write-Host ""

# 检查是否安装了 Git
$gitVersion = git --version 2>$null
if (-not $gitVersion) {
    Write-Host "❌ 错误：未检测到 Git，请先安装 Git" -ForegroundColor Red
    Write-Host "下载地址：https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Git 已安装: $gitVersion" -ForegroundColor Green

# 检查是否初始化了 Git
if (-not (Test-Path ".git")) {
    Write-Host "📝 初始化 Git 仓库..." -ForegroundColor Yellow
    git init
    Write-Host "✅ Git 仓库已初始化" -ForegroundColor Green
}

# 添加所有文件
Write-Host "📦 添加文件到 Git..." -ForegroundColor Yellow
git add .

# 提交更改
$commitMessage = Read-Host "请输入提交信息（直接回车使用默认信息）"
if ([string]::IsNullOrWhiteSpace($commitMessage)) {
    $commitMessage = "Deploy to Vercel - $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
}

git commit -m $commitMessage

Write-Host ""
Write-Host "✅ 代码已提交到本地 Git" -ForegroundColor Green
Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""

# 提示用户下一步操作
Write-Host "📋 接下来的步骤：" -ForegroundColor Cyan
Write-Host ""
Write-Host "1️⃣  在 GitHub 上创建新仓库：" -ForegroundColor Yellow
Write-Host "   访问：https://github.com/new" -ForegroundColor White
Write-Host "   仓库名：vocoseed-app" -ForegroundColor White
Write-Host ""

$githubRepo = Read-Host "2️⃣  输入你的 GitHub 仓库地址（例如：https://github.com/username/vocoseed-app.git）"

if (-not [string]::IsNullOrWhiteSpace($githubRepo)) {
    Write-Host "🔗 添加远程仓库..." -ForegroundColor Yellow
    git remote remove origin 2>$null
    git remote add origin $githubRepo
    
    Write-Host "📤 推送到 GitHub..." -ForegroundColor Yellow
    
    # 检测分支名称
    $branch = git branch --show-current
    if ([string]::IsNullOrWhiteSpace($branch)) {
        $branch = "main"
        git checkout -b $branch
    }
    
    git push -u origin $branch
    
    Write-Host ""
    Write-Host "✅ 代码已推送到 GitHub！" -ForegroundColor Green
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "3️⃣  部署到 Vercel：" -ForegroundColor Yellow
Write-Host ""
Write-Host "   🌐 访问：https://vercel.com" -ForegroundColor White
Write-Host "   📝 注册/登录（使用 GitHub 账号）" -ForegroundColor White
Write-Host "   ➕ 点击 'Add New Project'" -ForegroundColor White
Write-Host "   🔍 选择 'vocoseed-app' 仓库" -ForegroundColor White
Write-Host "   ⚙️  确认配置（Vite 会自动检测）" -ForegroundColor White
Write-Host "   🚀 点击 'Deploy'" -ForegroundColor White
Write-Host ""
Write-Host "💡 提示：" -ForegroundColor Cyan
Write-Host "   - 如果需要 API 密钥，在 Environment Variables 中添加" -ForegroundColor White
Write-Host "   - 部署完成后会获得一个 https://xxx.vercel.app 的链接" -ForegroundColor White
Write-Host "   - 任何人都可以在任何地方访问这个链接！" -ForegroundColor White
Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "🎉 准备完成！现在去 Vercel 部署吧！" -ForegroundColor Green
Write-Host ""
