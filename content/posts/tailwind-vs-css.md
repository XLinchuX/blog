---
title: "Tailwind CSS vs 原生 CSS：我的选择"
date: "2026-05-01"
slug: "tailwind-vs-css"
tags: ["CSS", "Tailwind", "前端"]
category: "Web 开发"
excerpt: "对比 Tailwind CSS 和原生 CSS 的优缺点，分享我在实际项目中的选择思路。"
---

## Tailwind CSS 的优势

### 1. 原子化思维

不需要离开 HTML 就能控制样式：

```html
<div class="flex items-center gap-4 p-6 bg-gray-900 rounded-xl">
  <span class="text-sm text-gray-400">快速原型</span>
</div>
```

### 2. 生产级性能

PurgeCSS 自动移除未使用的样式，最终 CSS 通常只有 3-8KB。

### 3. 设计系统内建

间距、颜色、断点都有统一的设计令牌，减少了随意选择带来的不一致。

## 原生 CSS 的优势

### 1. 零学习成本

传统的 `style.css` 任何人都能维护。

### 2. CSS Modules

Next.js 内建支持，为每个组件提供局部作用域。

### 3. 现代 CSS 能力

`@layer`、`container queries`、`nesting` 等新特性让原生 CSS 越来越强大。

## 我的选择

小项目用 Tailwind，快速出原型。需要高度定制设计时用 CSS Modules。
