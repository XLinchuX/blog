---
title: "5 个实用的 TypeScript 技巧"
date: "2026-05-08"
slug: "typescript-tips"
tags: ["TypeScript", "前端"]
category: "Web 开发"
excerpt: "分享 5 个日常开发中常用的 TypeScript 小技巧，提升代码质量和开发效率。"
---

## 1. 使用 satisfies 进行类型检查

`satisfies` 操作符在保留类型推断的同时确保满足某个类型约束：

```typescript
const config = {
  port: 3000,
  host: "localhost",
} satisfies Record<string, string | number>;

// config.port 自动推断为 number
```

## 2. const 类型参数

```typescript
function getValue<T extends readonly string[]>(keys: T) {
  // T 被推断为 readonly ["a", "b", "c"] 而非 string[]
}
```

## 3. 模板字面量类型

```typescript
type Route = `/${string}`;
type ApiRoute = `/api/${string}`;
```

## 4. 可选的类型守卫

用 `is` 关键字创建自定义类型守卫：

```typescript
function isPost(obj: unknown): obj is Post {
  return typeof obj === "object" && obj !== null && "slug" in obj;
}
```

## 5. NoInfer 工具类型

防止 TypeScript 从参数推断泛型类型：

```typescript
function createMap<K, V>(key: NoInfer<K>, value: V) {}
```
