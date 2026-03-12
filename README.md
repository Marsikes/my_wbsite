# 个人展示网站

这是一个现代化的个人展示网站,采用**多页面结构**,包含独立的首页、关于我、作品展示、获奖证书和联系方式页面。

## 功能特性

- 🎨 现代化UI设计,响应式布局
- 📱 移动端友好,自适应各种屏幕尺寸
- 🚀 纯HTML/CSS/JavaScript,无需后端
- ✨ 流畅的动画效果和交互体验
- 📄 **多页面结构**,每个模块独立展示
- 🔗 导航栏高亮显示当前页面
- 🎯 快速导航卡片,一键跳转各页面

## 网站结构

```
个人网站/
├── index.html          # 首页(欢迎页面 + 快速导航)
├── about.html          # 关于我页面
├── portfolio.html     # 作品展示页面
├── certificates.html   # 获奖证书页面
├── contact.html        # 联系方式页面
├── styles.css          # 统一样式文件
├── script.js           # 交互脚本
├── README.md           # 说明文档
├── config-example.json # 配置示例
├── .gitignore          # Git忽略文件
└── assets/             # 资源文件夹(用于存放图片等)
```

## 页面说明

### 1. 首页 (index.html)
- 个人简介和职位展示
- 头像展示
- 快速导航卡片,可点击跳转到其他页面
- 美观的渐变背景

### 2. 关于我 (about.html)
- 详细个人介绍
- 核心优势展示
- 专业技能分类
- 教育背景时间线
- 工作经验时间线
- 简历下载按钮

### 3. 作品展示 (portfolio.html)
- 项目卡片展示
- 项目分类标签
- 技术栈标签
- 项目时间和类型
- 演示链接和GitHub链接

### 4. 获奖证书 (certificates.html)
- 证书卡片展示
- 证书分类
- 统计数字动画
- 查看证书链接

### 5. 联系方式 (contact.html)
- 邮箱、电话、地址
- 社交媒体链接
- 快速联系按钮
- 相关资料下载链接

## 使用指南

### 1. 修改个人信息

**首页 (index.html)**
- `[你的名字]` - 替换为你的真实姓名
- `[你的职位/专业领域]` - 替换为你的职位或专业
- `[一句话介绍自己]` - 写一句简洁的自我介绍

**关于我页面 (about.html)**
- 个人简介段落
- 核心优势描述
- 教育背景信息
- 工作经验详情
- 专业技能标签

**作品展示页面 (portfolio.html)**
- 项目名称和描述
- 技术栈标签
- 项目链接(演示链接和GitHub链接)
- 项目时间和类型

**获奖证书页面 (certificates.html)**
- 证书名称和描述
- 获得时间
- 证书分类
- 查看证书链接

**联系方式页面 (contact.html)**
- 邮箱地址
- 电话号码
- 工作地点
- 社交媒体链接
- 简历下载链接

### 2. 添加图片

在项目根目录创建 `assets` 文件夹,并将你的图片文件放入其中:

```
assets/
├── avatar.jpg          # 首页头像
├── resume.pdf         # 简历PDF文件
├── projects/          # 项目图片文件夹
│   ├── project1.jpg
│   ├── project2.jpg
│   └── project3.jpg
└── certificates/      # 证书图片文件夹
    ├── cert1.jpg
    ├── cert2.jpg
    └── cert3.jpg
```

**在首页添加头像:**
```html
<!-- 在 index.html 中 -->
<div class="hero-image">
    <img src="assets/avatar.jpg" alt="头像" class="avatar-img">
</div>
```

**在作品展示页面添加项目图片:**
```html
<!-- 在 portfolio.html 中 -->
<div class="portfolio-image">
    <img src="assets/projects/project1.jpg" alt="项目名称1">
</div>
```

**在CSS中添加图片样式:**
```css
/* 头像样式 */
.avatar-img {
    width: 350px;
    height: 350px;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid white;
    box-shadow: var(--shadow-lg);
}

/* 项目图片样式 */
.portfolio-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
```

### 3. 本地预览

**方法一:直接打开文件**
- 双击任意 `.html` 文件(推荐从 `index.html` 开始)
- 在浏览器中查看效果

**方法二:使用本地服务器(推荐)**
```bash
# 使用Python启动简单服务器
cd d:/work/workbuddy/个人网站
python -m http.server 8000

# 或使用Node.js的http-server
cd d:/work/workbuddy/个人网站
npx http-server

# 然后在浏览器访问
http://localhost:8000
```

**注意事项:**
- 建议使用本地服务器预览,避免某些浏览器的跨域限制
- 可以直接点击导航栏中的链接在不同页面间跳转
- 每个页面都包含完整的导航栏,方便导航

### 4. 在线部署

网站部署后,面试官可以通过链接直接访问你的个人主页。推荐以下部署平台:

**免费托管平台:**

1. **GitHub Pages** (推荐)
   - 将代码推送到GitHub仓库
   - 在仓库设置中启用GitHub Pages
   - 自动生成访问链接: `https://yourusername.github.io/repository-name`
   - 支持多页面结构,直接访问 `index.html` 作为首页

2. **Vercel**
   - 连接GitHub仓库
   - 自动部署,生成链接
   - 支持自定义域名

3. **Netlify**
   - 拖拽文件夹到Netlify
   - 即可免费部署
   - 自动HTTPS

4. **CloudBase Pages**
   - 腾讯云提供的静态网站托管服务
   - 国内访问速度快
   - 支持CDN加速

**CloudBase 部署步骤:**
1. 注册并登录腾讯云
2. 进入CloudBase控制台
3. 创建静态网站托管环境
4. 上传项目文件或连接Git仓库
5. 获取访问链接

## 页面导航

网站采用多页面结构,每个模块都是独立的HTML页面:

```
index.html (首页)
    ↓ 点击导航或快速导航卡片
about.html (关于我)
portfolio.html (作品展示)
certificates.html (获奖证书)
contact.html (联系方式)
```

**导航方式:**
1. **顶部导航栏** - 固定在页面顶部,始终可见
2. **快速导航卡片** - 首页提供四个卡片,直接点击跳转
3. **页面内链接** - 各页面之间相互链接

**当前页面标识:**
- 导航栏会自动高亮显示当前所在页面
- 鼠标悬停时会有背景色变化提示

## 自定义样式

可以在 `styles.css` 中修改以下变量来调整网站配色:

```css
:root {
    --primary-color: #2563eb;      /* 主色调(蓝色) */
    --secondary-color: #1e40af;    /* 次要色调(深蓝) */
    --accent-color: #3b82f6;       /* 强调色 */
    --text-color: #1f2937;         /* 文字颜色 */
    --text-light: #6b7280;         /* 浅色文字 */
    --bg-color: #ffffff;           /* 背景色 */
    --bg-light: #f9fafb;           /* 浅色背景 */
}
```

**配色建议:**
- 绿色主题: `--primary-color: #10b981; --secondary-color: #059669;`
- 紫色主题: `--primary-color: #8b5cf6; --secondary-color: #7c3aed;`
- 红色主题: `--primary-color: #ef4444; --secondary-color: #dc2626;`

## 增强功能建议

1. **添加博客/文章模块**
   - 创建 `blog.html` 页面
   - 展示你的技术文章和学习笔记
   - 在导航栏添加"博客"链接

2. **添加作品详情页**
   - 为每个项目创建独立的详情页面
   - 在作品卡片添加"查看详情"链接
   - 展示更多项目截图、视频和详细说明

3. **添加在线联系表单**
   - 使用Formspree等免费服务
   - 或使用CloudBase云函数
   - 在联系方式页面添加表单

4. **添加搜索功能**
   - 使用JavaScript实现简单搜索
   - 搜索作品、文章等内容

5. **添加暗色模式**
   - 在CSS中添加暗色主题变量
   - 添加切换按钮
   - 使用localStorage保存用户偏好

6. **添加页面访问统计**
   - 使用百度统计、Google Analytics等
   - 了解网站访问情况

## 浏览器兼容性

- Chrome/Edge (推荐)
- Firefox
- Safari
- 移动端浏览器

## 技术栈

- HTML5
- CSS3 (包含Flexbox和Grid布局)
- JavaScript (ES6+)
- 响应式设计
- CSS动画和过渡效果

## 注意事项

1. 确保所有占位符内容都已替换为真实信息
2. 测试所有链接是否正常工作
3. 在不同设备上测试响应式效果
4. 优化图片大小,提升加载速度
5. 定期更新内容和项目展示

## 常见问题

**Q: 如何修改网站配色?**
A: 在 `styles.css` 中修改 `:root` 下的CSS变量。

**Q: 如何添加更多作品?**
A: 在 `portfolio.html` 中复制 `.portfolio-card` 块,修改内容即可。

**Q: 如何添加社交媒体链接?**
A: 在 `contact.html` 的社交媒体部分修改 `<a>` 标签的 `href` 属性。

**Q: 如何添加新的页面?**
A: 复制任意一个HTML文件,修改内容,然后在所有页面的导航栏中添加新页面的链接。

**Q: 为什么导航栏没有高亮当前页面?**
A: 确保导航栏链接的 `href` 属性与实际文件名一致(如 `about.html`)。

**Q: 网站加载慢怎么办?**
A: 压缩图片文件,使用WebP格式,或使用CDN加速。

**Q: 可以修改页面布局吗?**
A: 可以!所有页面都使用统一的 `styles.css`,你可以根据需要调整每个页面的布局和样式。

**Q: 如何在每个页面底部添加返回首页的链接?**
A: 每个页面底部已经有页脚,包含返回首页的链接。你也可以在页面内容中添加返回按钮。

## 更新日志

### v2.0.0 (2026-03-12) - 多页面版本
- ✅ 重构为多页面结构
- ✅ 每个模块独立页面展示
- ✅ 添加页面间导航链接
- ✅ 导航栏自动高亮当前页面
- ✅ 首页添加快速导航卡片
- ✅ 优化页面切换动画
- ✅ 完善各页面内容和布局

### v1.0.0 (2026-03-12) - 单页版本
- ✅ 创建基础网站结构
- ✅ 实现响应式设计
- ✅ 添加动画效果
- ✅ 完成所有核心模块

## 许可证

MIT License - 你可以自由使用和修改此网站模板。

---

**祝你求职顺利!** 🎉

如有问题或建议,欢迎反馈。

