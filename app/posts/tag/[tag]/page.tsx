import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBackground from "@/components/ui/PageBackground";
import InfinitePostList from "@/components/posts/InfinitePostList";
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
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const { posts, totalPages } = await getPostsByTag(tag, 1);

  if (posts.length === 0) notFound();

  return (
    <PageBackground bgImage="posts.jpg" className="py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="surface">
          <h1 className="text-3xl font-bold mb-8">
            标签: <span className="text-accent-400">{tag}</span>
          </h1>
          <InfinitePostList
            initialPosts={posts}
            initialPage={1}
            totalPages={totalPages}
            filterKey="tag"
            filterValue={tag}
          />
        </div>
      </div>
    </PageBackground>
  );
}
