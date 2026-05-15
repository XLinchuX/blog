import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Post, PostSummary, PaginatedResult } from "@/types/post";
import { POSTS_PER_PAGE } from "./constants";
import { getHtml } from "./markdown";
import { estimateReadingTime } from "./utils";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

let cachedPosts: Post[] | null = null;

export async function getAllPosts(): Promise<Post[]> {
  if (cachedPosts) return cachedPosts;

  if (!fs.existsSync(POSTS_DIR)) {
    cachedPosts = [];
    return cachedPosts;
  }

  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));
  const posts: Post[] = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    const html = await getHtml(content);
    posts.push({
      frontmatter: {
        title: data.title ?? "Untitled",
        date: data.date ?? new Date().toISOString().slice(0, 10),
        slug: data.slug ?? file.replace(".md", ""),
        tags: data.tags ?? [],
        category: data.category ?? "Uncategorized",
        excerpt: data.excerpt ?? "",
        cover: data.cover,
        draft: data.draft ?? false,
      },
      content,
      html,
      readingTime: estimateReadingTime(content),
      slug: data.slug ?? file.replace(".md", ""),
    });
  }

  cachedPosts = posts
    .filter((p) => !p.frontmatter.draft || process.env.NODE_ENV === "development")
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
    );

  return cachedPosts;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const posts = await getAllPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function getPaginatedPosts(
  page: number = 1
): Promise<PaginatedResult> {
  const posts = await getAllPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * POSTS_PER_PAGE;
  return {
    posts: posts.slice(start, start + POSTS_PER_PAGE).map(toSummary),
    totalPages,
    currentPage: safePage,
    totalPosts: posts.length,
  };
}

export async function getPostsByTag(
  tag: string,
  page: number = 1
): Promise<PaginatedResult> {
  const filtered = (await getAllPosts()).filter((p) =>
    p.frontmatter.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * POSTS_PER_PAGE;
  return {
    posts: filtered.slice(start, start + POSTS_PER_PAGE).map(toSummary),
    totalPages,
    currentPage: safePage,
    totalPosts: filtered.length,
  };
}

export async function getPostsByCategory(
  category: string,
  page: number = 1
): Promise<PaginatedResult> {
  const filtered = (await getAllPosts()).filter(
    (p) => p.frontmatter.category.toLowerCase() === category.toLowerCase()
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * POSTS_PER_PAGE;
  return {
    posts: filtered.slice(start, start + POSTS_PER_PAGE).map(toSummary),
    totalPages,
    currentPage: safePage,
    totalPosts: filtered.length,
  };
}

export async function getRecentPosts(n: number = 5): Promise<PostSummary[]> {
  return (await getAllPosts())
    .slice(0, n)
    .map(toSummary);
}

export async function getAllTags(): Promise<{ tag: string; count: number }[]> {
  const posts = await getAllPosts();
  const counts = new Map<string, number>();
  for (const p of posts) {
    for (const tag of p.frontmatter.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

export async function getAllCategories(): Promise<
  { category: string; count: number }[]
> {
  const posts = await getAllPosts();
  const counts = new Map<string, number>();
  for (const p of posts) {
    counts.set(
      p.frontmatter.category,
      (counts.get(p.frontmatter.category) ?? 0) + 1
    );
  }
  return [...counts.entries()]
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(POSTS_DIR, f), "utf-8");
      const { data } = matter(raw);
      return data.slug ?? f.replace(".md", "");
    });
}

function toSummary(post: Post): PostSummary {
  return {
    title: post.frontmatter.title,
    slug: post.slug,
    date: post.frontmatter.date,
    tags: post.frontmatter.tags,
    category: post.frontmatter.category,
    excerpt: post.frontmatter.excerpt,
    readingTime: post.readingTime,
    cover: post.frontmatter.cover,
  };
}
