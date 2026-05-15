# 页面布局与背景自定义指南

## 相关文件一览

| 文件 | 控制内容 |
|------|----------|
| `app/layout.tsx` | 全局 HTML 结构、字体、highlight.js 主题 |
| `styles/globals.css` | 全局背景色、文字色、暗色模式变量 |
| `tailwind.config.ts` | 颜色、字体、间距等设计令牌 |
| `components/layout/Header.tsx` | 顶栏导航 |
| `components/layout/Footer.tsx` | 页脚 |
| `components/ui/Container.tsx` | 内容区最大宽度和边距 |

---

## 1. 修改背景色

编辑 `styles/globals.css`，找到 `body` 的样式：

```css
@layer base {
  body {
    @apply bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100 antialiased;
  }
}
```

### 常见背景方案

**纯色背景：**
```css
body {
  @apply bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100 antialiased;
}
```

**渐变背景：**
```css
body {
  @apply bg-gradient-to-br from-blue-50 to-white text-gray-900 
         dark:from-gray-950 dark:to-gray-900 dark:text-gray-100 antialiased;
}
```

**加入网格/点阵纹理：** 在 `styles/globals.css` 中添加：

```css
body {
  background-image: radial-gradient(circle, #d1d5db 1px, transparent 1px);
  background-size: 24px 24px;
}
.dark body {
  background-image: radial-gradient(circle, #374151 1px, transparent 1px);
}
```

---

## 2. 调整内容宽度

编辑 `components/ui/Container.tsx`，修改 `max-w-*`：

```tsx
// 更窄的内容区
<div className={cn("max-w-3xl mx-auto px-4 sm:px-6", className)}>

// 更宽的内容区
<div className={cn("max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", className)}>
```

Tailwind 宽度参考：`max-w-3xl`(768px) / `max-w-5xl`(1024px，当前) / `max-w-7xl`(1280px)

---

## 3. 修改导航栏

编辑 `components/layout/Header.tsx`。

**透明/毛玻璃效果（当前）：**
```tsx
<header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur ...">
```

**纯色导航：**
```tsx
<header className="sticky top-0 z-50 bg-white dark:bg-gray-950 border-b ...">
```

**带颜色的导航：**
```tsx
<header className="sticky top-0 z-50 bg-blue-600 text-white ...">
```

**修改导航链接：** 找到 `NAV_LINKS` 数组，增删改链接：
```tsx
const NAV_LINKS = [
  { href: "/", label: "首页" },
  { href: "/posts", label: "文章" },
  { href: "/search", label: "搜索" },
  { href: "/about", label: "关于" },
  // 添加新的
  { href: "/projects", label: "项目" },
];
```

---

## 4. 修改代码高亮主题

编辑 `app/layout.tsx`，替换 highlight.js CDN 链接。可选主题：

| 主题 | CDN 路径 |
|------|----------|
| GitHub Dark（当前） | `highlight.js/11.9.0/styles/github-dark.min.css` |
| GitHub Light | `highlight.js/11.9.0/styles/github.min.css` |
| Monokai | `highlight.js/11.9.0/styles/monokai.min.css` |
| Atom One Dark | `highlight.js/11.9.0/styles/atom-one-dark.min.css` |
| Tokyo Night Dark | `highlight.js/11.9.0/styles/tokyo-night-dark.min.css` |
| VS Code Dark | `highlight.js/11.9.0/styles/vs2015.min.css` |

修改 `<head>` 中的 `<link>`：
```tsx
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/tokyo-night-dark.min.css"
/>
```

---

## 5. 修改文章排版样式

编辑 `components/posts/PostBody.tsx`，调整 `prose` 相关 class：

```tsx
// 更大的字号
prose-lg  →  prose-xl
// 更紧凑
prose-lg  →  prose

// 自定义 prose 颜色主题
prose dark:prose-invert prose-lg
→ prose-slate dark:prose-invert prose-lg    // slate 色调
→ prose-gray dark:prose-invert prose-lg     // gray 色调
→ prose-neutral dark:prose-invert prose-lg  // neutral 色调
```

在 `tailwind.config.ts` 中可进一步覆盖 prose 样式：
```ts
typography: {
  DEFAULT: {
    css: {
      maxWidth: "none",
      a: { color: "#2563eb", "&:hover": { color: "#1d4ed8" } },
      "code::before": { content: '""' },
      "code::after": { content: '""' },
      code: {
        backgroundColor: "#f1f5f9",
        borderRadius: "0.25rem",
        padding: "0.125rem 0.25rem",
        fontWeight: "400",
      },
    },
  },
},
```

---

## 6. 修改页脚

编辑 `components/layout/Footer.tsx`，直接替换内容。

---

## 7. 添加自定义字体

在 `app/layout.tsx` 的 `<head>` 中添加 Google Fonts：

```tsx
<head>
  <link
    href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap"
    rel="stylesheet"
  />
</head>
```

然后在 `styles/globals.css` 或 `tailwind.config.ts` 中应用：

```css
/* globals.css */
body {
  font-family: 'Noto Sans SC', sans-serif;
}
```

---

## 8. 完整自定义示例：暗系极简风

一步到位的暗色强化方案，修改这些地方：

`styles/globals.css` → body 背景加深：
```css
body {
  @apply bg-gray-950 text-gray-100 antialiased;
}
```

`components/layout/Header.tsx` → 导航栏透明加深：
```tsx
<header className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur border-b border-gray-800">
```

`components/posts/PostCard.tsx` → 卡片边框弱化：
```tsx
<article className="... border-gray-800 hover:border-gray-600 ...">
```

`tailwind.config.ts` → prose 内联代码样式：
```ts
extend: {
  typography: {
    DEFAULT: {
      css: {
        maxWidth: "none",
        "code::before": { content: '""' },
        "code::after": { content: '""' },
        code: {
          backgroundColor: "#1e293b",
          borderRadius: "0.25rem",
          padding: "0.125rem 0.375rem",
        },
      },
    },
  },
},
```

---

修改后运行 `npm run dev` 预览效果。每次改动文件后浏览器会自动刷新。
