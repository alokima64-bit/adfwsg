# 大飞 · AIGC 视觉设计师作品集

暗色 · 克制 · 科技感个人作品集网站（React + Vite，PC 端优先，版心 1700px）。

## 运行

```bash
npm install
npm run dev      # 开发预览 http://localhost:5173
npm run build    # 生产构建
```

## 目录说明

```
src/
├── data/resume.js        ← 所有个人信息、项目、优势、联系方式（改这里即可）
├── components/           ← Navbar / Hero / About / Projects / Skills / Contact
├── hooks/useReveal.js    ← 滚动渐入动画
└── styles/global.css     ← 全局设计系统（色彩变量 / 版心 / 动效）
```

## 后续替换素材（当前均为程序生成的占位）

| 位置 | 当前 | 替换方式 |
| --- | --- | --- |
| Hero 视频背景 | Canvas 粒子动画 | `Hero.jsx` 顶部 `VIDEO_SRC` 填入 `/videos/xxx.mp4`（文件放 `public/videos/`），并把 `<ParticleField />` 换成 `<VideoBackground />` |
| 头像 | SVG 占位（DF） | `About.jsx` 中 `.avatar__core` 内换成 `<img src="/images/avatar.jpg" />` |
| 项目图 | 渐变占位海报 | `Projects.jsx` 的 `<ProjArtwork />` 换成 `<img src="/images/proj-xx.jpg" />` |

## 设计说明

- 版心：`max-width: 1700px`，由 CSS 变量 `--container` 控制
- 强调色：电子紫 `#8b7cff` → 电光蓝 `#4dc9f6` 渐变（克制点缀，不铺满）
- 字体：中文系统字体栈 + 等宽字体（数字/标签），无外部字体依赖，国内访问稳定
- 细节：全屏噪点层、鼠标跟随光斑、章节编号系统、描边空心字、滚动渐入
