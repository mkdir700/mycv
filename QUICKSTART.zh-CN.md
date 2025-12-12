# 🚀 快速入门指南

5分钟内让你的个人简历网站运行起来！

## 第一步：Fork 或克隆此仓库

### 方式 A：使用模板（推荐）
1. 点击仓库顶部的 "Use this template" 按钮
2. 为你的新仓库命名（例如：`my-cv-website`）
3. 克隆你的新仓库：
   ```bash
   git clone https://github.com/你的用户名/my-cv-website.git
   cd my-cv-website
   ```

### 方式 B：Fork
1. 点击右上角的 "Fork" 按钮
2. 克隆你的 fork：
   ```bash
   git clone https://github.com/你的用户名/mycv.git
   cd mycv
   ```

---

## 第二步：安装依赖

```bash
npm install
```

---

## 第三步：设置你的配置

### 创建配置文件：
```bash
cp config.example.ts config.ts
```

### 编辑 `config.ts` 填入你的信息：

**最少需要修改的内容：**

1. **个人信息**（第 15-28 行）：
   - 修改 `name`（姓名）、`title`（职位）、`bio`（简介）
   - 更新 `avatar.url` 为你的照片
   - 添加你的 `email`、`location`、`website`

2. **社交链接**（第 33-56 行）：
   - 更新所有 URL 为你的个人资料链接
   - 不想显示的设置 `show: false`

3. **技能**（第 76-115 行）：
   - 替换为你的实际技能
   - 保持图标和颜色的格式

4. **工作经历**（第 120-149 行）：
   - 添加你的工作历史
   - 使用要点列出成就

5. **项目**（第 154-188 行）：
   - 展示你最好的作品
   - 包含在线演示和代码链接

---

## 第四步：添加你的资源文件

### 需要的文件：

1. **头像图片**（可选 - 你也可以使用 URL）
   - 放在 `/public/avatar.jpg`
   - 推荐尺寸：400x400px
   - 更新配置：`avatar.url: "/avatar.jpg"`

2. **简历 PDF**（可选）
   - 放在 `/public/resume.pdf`
   - 更新配置：`resume.url: "/resume.pdf"`

3. **Open Graph 图片**（可选但推荐）
   - 放在 `/public/opengraph-image.jpg`
   - 推荐尺寸：1200x630px
   - 用于社交媒体预览

---

## 第五步：设置环境变量

### 创建 `.env.local` 文件：
```bash
cp .env.example .env.local
```

### 编辑 `.env.local` 填入你的值：

**基本功能所需：**
```env
# 数据库（使用 Neon、Supabase 或任何 PostgreSQL）
DATABASE_URL="postgresql://..."

# 应用 URL
APP_URL="http://localhost:3000"

# NextAuth 密钥（生成命令：openssl rand -base64 32）
NEXTAUTH_SECRET="你的密钥"

# GitHub OAuth（可选 - 用于认证功能）
GITHUB_ID="你的-github-oauth-id"
GITHUB_SECRET="你的-github-oauth-secret"

# Stripe（可选 - 用于支付功能）
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET_KEY="whsec_..."
STRIPE_SUBSCRIPTION_PRICE_ID="price_..."
```

**注意：** 如果你只是构建简历网站，不需要认证或支付功能，现在可以使用虚拟值。

---

## 第六步：运行开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000)。

---

## 第七步：进一步自定义（可选）

### 隐藏不需要的部分

在 `config.ts` 中，将功能设置为 `false`：

```typescript
features: {
  showContributions: false,  // 如果没有开源贡献就隐藏
  showBlog: false,           // 如果没有博客就隐藏
  showProjects: true,        // 保留你的项目
  showSkills: true,
  showExperience: true,
  languageSwitcher: false,   // 如果只用一种语言就隐藏
  themeSwitcher: true,
}
```

### 更改主题颜色

```typescript
theme: {
  primaryColor: "#你的颜色十六进制值",  // 你的品牌色
  darkMode: {
    enabled: true,
    default: "dark",  // 或 "light" 或 "system"
  },
}
```

### 添加翻译（可选）

编辑 `/messages` 中的语言文件：
- `/messages/en.json` - 英文
- `/messages/pl.json` - 波兰语
- `/messages/zh-CN.json` - 简体中文（你可以创建）

---

## 第八步：部署到 Vercel

### 快速部署：

1. 将代码推送到 GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 点击 "New Project"
4. 导入你的仓库
5. 添加环境变量
6. 点击 "Deploy"

### 或使用 Vercel CLI：

```bash
npm install -g vercel
vercel
```

---

## 🎨 自定义检查清单

- [ ] 更新了个人信息
- [ ] 添加了头像图片
- [ ] 更新了社交链接
- [ ] 添加了技能
- [ ] 添加了工作经历
- [ ] 添加了项目
- [ ] 添加了简历 PDF（可选）
- [ ] 创建了 Open Graph 图片（可选）
- [ ] 设置了环境变量
- [ ] 自定义了主题颜色
- [ ] 隐藏了未使用的部分
- [ ] 在移动端和桌面端测试
- [ ] 部署到生产环境

---

## 📚 下一步

- 阅读完整的[配置指南](./CONFIGURATION.md)了解详细选项
- 查看 [Tailwind CSS 文档](https://tailwindcss.com)学习样式
- 探索 [Lucide Icons](https://lucide.dev) 了解更多图标选项
- 在 Vercel 上设置自定义域名

---

## 🆘 常见问题

### "Module not found" 错误
```bash
rm -rf node_modules package-lock.json
npm install
```

### 更改没有显示
```bash
# 重启开发服务器
# 按 Ctrl+C，然后运行：
npm run dev
```

### 配置中的 TypeScript 错误
- 确保所有必填字段都已填写
- 检查图标名称是否匹配可用选项
- 验证颜色类是否为有效的 Tailwind 颜色

### 数据库连接错误
- 检查 `.env.local` 中的 `DATABASE_URL`
- 运行迁移：`npm run db:push`

---

## 🎉 完成！

你的简历网站现在已经准备好了。与世界分享吧！🌍

**需要更多帮助？** 查看[配置指南](./CONFIGURATION.md)或在 GitHub 上提出问题。

---

## 🔧 有用的命令

```bash
# 开发
npm run dev              # 启动开发服务器
npm run build            # 构建生产版本
npm run start            # 启动生产服务器

# 验证
npm run validate-config  # 验证你的配置文件
npm run typecheck        # 检查 TypeScript 错误
npm run lint             # 检查代码质量

# 测试
npm run test             # 运行单元测试
npm run e2e              # 运行端到端测试

# 格式化
npm run format:check     # 检查代码格式
npm run format:write     # 格式化代码
```

---

**祝你好运！如果你用这个模板创建了很棒的简历网站，欢迎分享！** ⭐

