"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type { PostSummary } from "@/types/post";
import PostCard from "./PostCard";

interface Props {
  initialPosts: PostSummary[];
  initialPage: number;
  totalPages: number;
  filterKey?: string;
  filterValue?: string;
}

export default function InfinitePostList({
  initialPosts,
  initialPage,
  totalPages: initialTotal,
  filterKey,
  filterValue,
}: Props) {
  const [posts, setPosts] = useState<PostSummary[]>(initialPosts);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(initialTotal);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(initialPage >= initialTotal);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(async () => {
    if (loading || done) return;
    const nextPage = page + 1;
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(nextPage) });
      if (filterKey && filterValue) {
        params.set("filter", filterKey);
        params.set("value", filterValue);
      }
      const res = await fetch(`/api/posts?${params}`);
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      setPosts((prev) => [...prev, ...data.posts]);
      setPage(nextPage);
      setTotalPages(data.totalPages);
      if (nextPage >= data.totalPages) setDone(true);
    } catch {
      // retry on next scroll
    } finally {
      setLoading(false);
    }
  }, [loading, done, page, filterKey, filterValue]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore();
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {posts.map((post, i) => (
        <div
          key={post.slug}
          className="animate-fade-in-up"
          style={{
            animationDelay: `${(i % 6) * 80}ms`,
            animationFillMode: "both",
          }}
        >
          <PostCard post={post} />
        </div>
      ))}

      {!done && (
        <div
          ref={sentinelRef}
          className="col-span-full flex justify-center py-8"
        >
          <div className="w-6 h-6 border-2 border-gray-600 border-t-accent-400 rounded-full animate-spin" />
        </div>
      )}

      {done && posts.length > 0 && (
        <p className="col-span-full text-center text-gray-600 text-sm py-8">
          已加载全部文章
        </p>
      )}
    </div>
  );
}
