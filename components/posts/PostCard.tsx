import Link from "next/link";
import { PostSummary } from "@/types/post";
import PostMeta from "./PostMeta";

export default function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="group border border-gray-800 rounded-xl p-5 hover:border-gray-600 transition-colors bg-gray-900/50">
      <Link href={`/posts/${post.slug}`}>
        <h2 className="text-lg font-semibold group-hover:text-accent-400 transition-colors">
          {post.title}
        </h2>
      </Link>
      <p className="mt-2 text-gray-400 line-clamp-2 text-sm leading-relaxed">
        {post.excerpt}
      </p>
      <PostMeta
        date={post.date}
        readingTime={post.readingTime}
        tags={post.tags}
        className="mt-3"
      />
    </article>
  );
}
