import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBackground from "@/components/ui/PageBackground";
import PostBody from "@/components/posts/PostBody";
import PostMeta from "@/components/posts/PostMeta";
import TableOfContents from "@/components/posts/TableOfContents";
import GiscusComments from "@/components/comments/GiscusComments";
import { getPostBySlug, getAllSlugs } from "@/lib/posts";
import { SITE_URL } from "@/lib/constants";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.excerpt,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.excerpt,
      type: "article",
      publishedTime: post.frontmatter.date,
      tags: post.frontmatter.tags,
      url: `${SITE_URL}/posts/${post.slug}`,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <PageBackground bgImage="posts.jpg" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-10">
          {/* Left spacer — balances TOC width, desktop only */}
          <div className="hidden lg:block w-56 shrink-0" />

          {/* Center: article */}
          <div className="flex-1 min-w-0 max-w-3xl">
            <div className="surface">
              <article>
                <header className="mb-8">
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                    {post.frontmatter.title}
                  </h1>
                  <PostMeta
                    date={post.frontmatter.date}
                    readingTime={post.readingTime}
                    tags={post.frontmatter.tags}
                    className="mt-4"
                  />
                </header>
                <PostBody html={post.html} />
              </article>
              <GiscusComments />
            </div>
          </div>

          {/* Right: TOC sidebar — desktop only */}
          <aside className="hidden lg:block w-56 shrink-0">
            <TableOfContents />
          </aside>
        </div>
      </div>
    </PageBackground>
  );
}
