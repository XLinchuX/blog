---
title: "Next.js 15 新特性速览"
date: "2026-05-10"
slug: "nextjs-15-features"
tags: ["Next.js", "React", "前端"]
category: "Web 开发"
excerpt: "Next.js 15 带来了 React 19 支持、after() 稳定版、Turbopack 改进等多项重磅更新。"
---

## Next.js 15 概览

Next.js 15 是一次重大更新，主要变化包括：

### 1. React 19 支持

Next.js 15 完全拥抱 React 19，带来 Server Components 稳定版、Actions 等新特性。

### 2. 异步请求 API

`params`、`searchParams`、`cookies()`、`headers()` 现在都返回 Promise：

```typescript
// Next.js 15
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // ...
}
```

### 3. `after()` 稳定

用于在响应完成后执行非阻塞的后处理任务：

```typescript
import { after } from "next/server";

export async function POST() {
  // 处理请求...
  after(() => {
    // 响应已发送后执行：发送告警、更新缓存等
    sendNotification();
  });
  return Response.json({ ok: true });
}
```

### 4. Turbopack 改进

Turbopack 在开发模式下的热更新速度持续提升，大项目体验明显改善。

## 迁移建议

如果你在使用 Next.js 14，官方的 codemod 可以处理大部分 API 变更：

```bash
npx @next/codemod@canary upgrade latest
```

值得升级！
