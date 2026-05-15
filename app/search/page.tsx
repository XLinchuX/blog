"use client";

import { useState, useEffect } from "react";
import PageBackground from "@/components/ui/PageBackground";
import SearchResults from "@/components/search/SearchResults";
import type FuseClass from "fuse.js";
import type { FuseResult } from "fuse.js";

interface SearchItem {
  title: string;
  slug: string;
  excerpt: string;
  tags: string[];
  category: string;
  date: string;
  plainText: string;
}

let fuseInstance: FuseClass<SearchItem> | null = null;

async function getFuse() {
  if (fuseInstance) return fuseInstance;
  const Fuse = (await import("fuse.js")).default;
  const res = await fetch("/search.json");
  const data: SearchItem[] = await res.json();
  fuseInstance = new Fuse(data, {
    keys: [
      { name: "title", weight: 3 },
      { name: "tags", weight: 2 },
      { name: "category", weight: 1.5 },
      { name: "excerpt", weight: 1 },
      { name: "plainText", weight: 0.5 },
    ],
    includeScore: true,
    threshold: 0.4,
    minMatchCharLength: 2,
  });
  return fuseInstance;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<FuseResult<SearchItem>[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const fuse = await getFuse();
        setResults(fuse.search(query).slice(0, 20));
      } catch {
        setResults([]);
      }
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <PageBackground bgImage="posts.jpg" className="py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="surface">
          <h1 className="text-3xl font-bold mb-8">搜索文章</h1>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="输入关键词搜索..."
            className="w-full px-4 py-3 border border-gray-700 rounded-xl bg-gray-900 text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-500 text-sm placeholder:text-gray-500"
            autoFocus
          />
          {loading && (
            <p className="text-gray-500 text-center py-4 text-sm">搜索中...</p>
          )}
          <div className="mt-4">
            <SearchResults results={results} query={query} />
          </div>
        </div>
      </div>
    </PageBackground>
  );
}
