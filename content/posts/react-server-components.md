---
title: "React Server Components 入门指南"
date: "2026-05-05"
slug: "react-server-components"
tags: ["React", "Next.js", "前端"]
category: "Web 开发"
excerpt: "理解 React Server Components 的工作原理，以及它们如何改变前端架构。"
---

## 什么是 Server Components

React Server Components (RSC) 是一种新型组件，在服务端渲染，永远不会发送到客户端。

### Server Components 的优势

1. **零客户端 JavaScript** — 服务端组件不增加 bundle 大小
2. **直接访问数据层** — 可以在组件中直接查询数据库
3. **自动代码分割** — React 自动决定哪些组件是客户端，哪些是服务端

### 什么时候用 Client Components

```typescript
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

需要使用 Client Component 的场景：
- `useState` / `useEffect`
- 事件处理器
- 浏览器 API

## RSC 渲染流程

1. 服务端渲染 RSC 树
2. 序列化为特殊格式传输
3. 客户端 React 合并并 hydrate
