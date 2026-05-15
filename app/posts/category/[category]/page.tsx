import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBackground from "@/components/ui/PageBackground";
import PostList from "@/components/posts/PostList";
import PostPagination from "@/components/posts/PostPagination";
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
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const [{ category }, sp] = [await params, await searchParams];
  const page = Math.max(1, parseInt(sp.page ?? "1", 10) || 1);
  const { posts, totalPages, currentPage } = await getPostsByCategory(
    category,
    page
  );

  if (posts.length === 0 && page === 1) notFound();

  return (
    <PageBackground bgImage="posts.jpg" className="py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="surface">
          <h1 className="text-3xl font-bold mb-8">
            分类: <span className="text-accent-400">{category}</span>
          </h1>
          <PostList posts={posts} />
          <PostPagination
            currentPage={currentPage}
            totalPages={totalPages}
            basePath={`/posts/category/${encodeURIComponent(category.toLowerCase())}`}
          />
        </div>
      </div>
    </PageBackground>
  );
}
