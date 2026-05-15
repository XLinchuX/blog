import Link from "next/link";
import PageBackground from "@/components/ui/PageBackground";
import PostCard from "@/components/posts/PostCard";
import { getRecentPosts } from "@/lib/posts";

export default async function HomePage() {
  const posts = await getRecentPosts(5);

  return (
    <PageBackground bgImage="home.jpg" className="py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="surface mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            欢迎来到我的博客
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl">
            分享 Web 开发、TypeScript、React 等技术文章。记录学习，分享知识。
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="/posts"
              className="px-5 py-2 rounded-lg bg-white text-gray-950 text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              阅读文章
            </Link>
            <Link
              href="/about"
              className="px-5 py-2 rounded-lg border border-gray-700 text-sm font-medium text-gray-300 hover:bg-gray-800 hover:border-gray-600 transition-colors"
            >
              关于我
            </Link>
          </div>
        </section>

        <section className="surface">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">最新文章</h2>
            {posts.length > 0 && (
              <Link
                href="/posts"
                className="text-sm text-accent-400 hover:text-accent-500 transition-colors"
              >
                查看全部 →
              </Link>
            )}
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <p className="text-lg">还没有文章</p>
              <p className="mt-2 text-sm">
                在 <code className="bg-gray-800 px-1 rounded">content/posts/</code> 下创建
                .md 文件开始写作
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </section>
      </div>
    </PageBackground>
  );
}
