"use client";

import Link from "next/link";
import PageBackground from "@/components/ui/PageBackground";
import PageSection from "@/components/layout/PageSection";
import PageProgressFooter from "@/components/layout/PageProgressFooter";
import InfinitePostList from "@/components/posts/InfinitePostList";
import { usePageFlip } from "@/hooks/usePageFlip";
import type { PostSummary } from "@/types/post";

const PAGE_IDS = ["hero", "articles"];

export default function HomePageClient({
  posts,
  totalPages,
}: {
  posts: PostSummary[];
  totalPages: number;
}) {
  const { containerRef, bindScrollEl, getPageStyle, goTo, totalProgress } =
    usePageFlip(PAGE_IDS);

  return (
    <PageBackground bgImage="home.jpg" className="flex-1 relative">
      <div ref={containerRef} className="page-flip-stage">

        {/* ── Page 0: Hero ── */}
        <PageSection pageId="hero" style={getPageStyle(0)} onMount={bindScrollEl}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12">
            <section className="surface max-w-2xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                欢迎来到我的博客
              </h1>
              <p className="mt-4 text-lg text-gray-400">
                分享 Web 开发、TypeScript、React
                等技术文章。记录学习，分享知识。
              </p>
              <div className="mt-8 flex justify-center gap-3">
                <button
                  onClick={() => goTo(1)}
                  className="px-6 py-2.5 rounded-lg bg-white text-gray-950 text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  阅读文章
                </button>
                <Link
                  href="/about"
                  className="px-6 py-2.5 rounded-lg border border-gray-700 text-sm font-medium text-gray-300 hover:bg-gray-800 hover:border-gray-600 transition-colors"
                >
                  关于我
                </Link>
              </div>

              <div className="mt-10 flex justify-center">
                <button
                  onClick={() => goTo(1)}
                  className="flex flex-col items-center gap-1 text-gray-600 hover:text-gray-400 transition-colors cursor-pointer"
                >
                  <span className="text-xs">向下翻页</span>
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
                </button>
              </div>
            </section>
          </div>
        </PageSection>

        {/* ── Page 1: Articles ── */}
        <PageSection pageId="articles" style={getPageStyle(1)} onMount={bindScrollEl}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-12">
            <section className="surface">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex-1 h-px bg-gray-800" />
                <h2 className="text-xl font-bold text-gray-200 whitespace-nowrap">
                  最新文章
                </h2>
                <div className="flex-1 h-px bg-gray-800" />
              </div>
              <InfinitePostList
                initialPosts={posts}
                initialPage={1}
                totalPages={totalPages}
              />
            </section>
          </div>
        </PageSection>

      </div>

      {/* Fixed footer with progress bar */}
      <PageProgressFooter progress={totalProgress} />
    </PageBackground>
  );
}
