import Link from "next/link";
import PageBackground from "@/components/ui/PageBackground";
import SectionReveal from "@/components/ui/SectionReveal";
import InfinitePostList from "@/components/posts/InfinitePostList";
import { getPaginatedPosts } from "@/lib/posts";

export default async function HomePage() {
  const { posts, totalPages } = await getPaginatedPosts(1);

  return (
    <PageBackground bgImage="home.jpg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Hero ── */}
        <section className="surface max-w-2xl mx-auto text-center mt-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            欢迎来到我的博客
          </h1>
          <p className="mt-4 text-lg text-gray-400">
            分享 Web 开发、TypeScript、React 等技术文章。记录学习，分享知识。
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <a
              href="#articles"
              className="px-6 py-2.5 rounded-lg bg-white text-gray-950 text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer"
            >
              阅读文章
            </a>
            <Link
              href="/about"
              className="px-6 py-2.5 rounded-lg border border-gray-700 text-sm font-medium text-gray-300 hover:bg-gray-800 hover:border-gray-600 transition-colors"
            >
              关于我
            </Link>
          </div>

          {/* Scroll-down indicator */}
          <div className="mt-10 flex justify-center">
            <a
              href="#articles"
              className="flex flex-col items-center gap-1 text-gray-600 hover:text-gray-400 transition-colors cursor-pointer"
            >
              <span className="text-xs">向下滚动</span>
              <svg
                className="w-4 h-4 animate-bounce"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </a>
          </div>
        </section>

        {/* ── Visual transition divider ── */}
        <div className="flex items-center gap-4 my-16 max-w-2xl mx-auto">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gray-700" />
          <span className="text-xs text-gray-600 tracking-widest uppercase">
            最新文章
          </span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gray-700" />
        </div>

        {/* ── Articles ── */}
        <SectionReveal>
          <section id="articles" className="surface scroll-mt-24">
            <InfinitePostList
              initialPosts={posts}
              initialPage={1}
              totalPages={totalPages}
            />
          </section>
        </SectionReveal>

        {/* Bottom spacer */}
        <div className="h-16" />
      </div>
    </PageBackground>
  );
}
