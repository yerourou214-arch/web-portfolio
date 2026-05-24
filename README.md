# 叶楠 / Ye Nan — 体验设计作品集

> 为复杂业务设计简单的人机协作。

这是叶楠的个人作品集网页，使用原生 HTML / CSS / JavaScript 构建，无构建步骤，开箱即用。

## 在本地预览

```bash
# 任意一种静态服务即可
python3 -m http.server 8000
# 或
npx serve .
```

然后浏览器打开 <http://localhost:8000>。

## 文件结构

```
├── index.html      主页面结构与内容
├── styles.css      样式（温暖编辑风：奶油白 / 深墨 / 锈橙）
├── app.js          交互（cursor 跟随、滚动进场、筛选、悬浮预览、计数器、时钟）
├── data.js         作品案例数据
└── README.md
```

## 设计要点

- **视觉**：奶油白 `#f4f0e8` 打底 + 深墨 `#14110d` 前景 + 锈橙 `#c2542c` 强调
- **字体**：Noto Serif SC（标题）+ Noto Sans SC（正文）+ JetBrains Mono（数字与标签）
- **交互**：自定义光标、列表悬浮预览、滚动进场、案例按"领域 / 角色"切换归纳

## 关于内容

页面内的项目数据维护在 `data.js`，包含标题、副标题、角色、领域、标签、结果数据等。
带 `data-placeholder` 的段落为占位文案，可按真实情况替换。

## 部署 & 更新

**线上地址：** https://portfolio-six-hazel-58.vercel.app  
**GitHub 仓库：** https://github.com/yerourou214-arch/web-portfolio  
**Vercel 控制台：** https://vercel.com/343191540-7589s-projects/portfolio

更新流程（由 Claude Code 代为执行）：

```bash
cd /Users/yenan12/web-portfolio/portfolio
git add .
git commit -m "更新描述"
git push
```

push 后 Vercel 自动部署，约 30 秒生效，线上地址不变。

## 联系

- Email · <343191540@qq.com>

---

© 2026 叶楠 Ye Nan. All rights reserved.
