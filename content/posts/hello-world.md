---
title: "Hello World — 我的第一篇博客"
date: "2026-05-15"
slug: "hello-world"
tags: ["博客", "Next.js"]
category: "Web 开发"
excerpt: "这是我的个人博客的第一篇文章，记录我使用 Next.js 搭建博客的过程和心得。"
---

## 欢迎

你好！这是我的全新个人博客。我使用 **Next.js** 和 **Tailwind CSS** 从零搭建了它。

## 为什么要自己搭建博客？

1. 完全掌控自己的内容和样式
2. 学习 Next.js 和 React 服务端组件
3. Markdown 写文章，版本控制友好
4. 极快的页面加载速度

## 代码示例

```typescript
// 一个简单的 Next.js 服务端组件
export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <article>
      <h1>{post.frontmatter.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
```

## 接下来

我会陆续分享关于 Web 开发、TypeScript、React 等方面的内容。Stay tuned！
