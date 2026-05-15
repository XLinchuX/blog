import type { Metadata } from "next";
import PageBackground from "@/components/ui/PageBackground";
import PostList from "@/components/posts/PostList";
import PostPagination from "@/components/posts/PostPagination";
import { getPaginatedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "所有文章",
};

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);
  const { posts, totalPages, currentPage } = await getPaginatedPosts(page);

  return (
    <PageBackground bgImage="posts.jpg" className="py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="surface">
          <h1 className="text-3xl font-bold mb-8">所有文章</h1>
          <PostList posts={posts} />
          <PostPagination
            currentPage={currentPage}
            totalPages={totalPages}
            basePath="/posts"
          />
        </div>
      </div>
    </PageBackground>
  );
}
