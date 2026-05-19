import { getPaginatedPosts } from "@/lib/posts";
import HomePageClient from "./HomePageClient";

export default async function HomePage() {
  const { posts, totalPages } = await getPaginatedPosts(1);
  return <HomePageClient posts={posts} totalPages={totalPages} />;
}
