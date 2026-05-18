import type { Metadata } from "next";
import PageBackground from "@/components/ui/PageBackground";
import InfinitePostList from "@/components/posts/InfinitePostList";
import { getPaginatedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "所有文章",
};

export default async function PostsPage() {
  const { posts, totalPages } = await getPaginatedPosts(1);

  return (
    <PageBackground bgImage="posts.jpg" className="py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="surface">
          <h1 className="text-3xl font-bold mb-8">所有文章</h1>
          <InfinitePostList
            initialPosts={posts}
            initialPage={1}
            totalPages={totalPages}
          />
        </div>
      </div>
    </PageBackground>
  );
}
