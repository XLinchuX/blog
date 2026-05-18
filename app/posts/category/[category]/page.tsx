import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBackground from "@/components/ui/PageBackground";
import InfinitePostList from "@/components/posts/InfinitePostList";
import { getPostsByCategory, getAllCategories } from "@/lib/posts";

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((c) => ({ category: c.category.toLowerCase() }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  return { title: `分类: ${category}` };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const { posts, totalPages } = await getPostsByCategory(category, 1);

  if (posts.length === 0) notFound();

  return (
    <PageBackground bgImage="posts.jpg" className="py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="surface">
          <h1 className="text-3xl font-bold mb-8">
            分类: <span className="text-accent-400">{category}</span>
          </h1>
          <InfinitePostList
            initialPosts={posts}
            initialPage={1}
            totalPages={totalPages}
            filterKey="category"
            filterValue={category}
          />
        </div>
      </div>
    </PageBackground>
  );
}
