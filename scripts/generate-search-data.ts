import fs from "fs";
import path from "path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const OUTPUT = path.join(process.cwd(), "public", "search.json");

if (!fs.existsSync(POSTS_DIR)) {
  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, "[]");
  console.log("Generated empty search index (no posts directory)");
  process.exit(0);
}

const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));

const data = files.map((file) => {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf-8");
  const { data: fm, content } = matter(raw);

  const plainText = content
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[#*`~>\[\]()!|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return {
    title: fm.title ?? "Untitled",
    slug: fm.slug ?? file.replace(".md", ""),
    excerpt: fm.excerpt ?? "",
    tags: fm.tags ?? [],
    category: fm.category ?? "Uncategorized",
    date: fm.date ?? new Date().toISOString().slice(0, 10),
    plainText,
  };
});

fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
fs.writeFileSync(OUTPUT, JSON.stringify(data));
console.log(`Generated search index with ${data.length} posts`);
