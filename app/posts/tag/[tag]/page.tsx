import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBackground from "@/components/ui/PageBackground";
import PostList from "@/components/posts/PostList";
import PostPagination from "@/components/posts/PostPagination";
import { getPostsByTag, getAllTags } from "@/lib/posts";

export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map((t) => ({ tag: t.tag.toLowerCase() }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag } = await params;
  return { title: `标签: ${tag}` };
}

export default async function TagPage({
  params,
  searchParams,
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const [{ tag }, sp] = [await params, await searchParams];
  const page = Math.max(1, parseInt(sp.page ?? "1", 10) || 1);
  const { posts, totalPages, currentPage } = await getPostsByTag(tag, page);

  if (posts.length === 0 && page === 1) notFound();

  return (
    <PageBackground bgImage="posts.jpg" className="py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="surface">
          <h1 className="text-3xl font-bold mb-8">
            标签: <span className="text-accent-400">{tag}</span>
          </h1>
          <PostList posts={posts} />
          <PostPagination
            currentPage={currentPage}
            totalPages={totalPages}
            basePath={`/posts/tag/${encodeURIComponent(tag.toLowerCase())}`}
          />
        </div>
      </div>
    </PageBackground>
  );
}
