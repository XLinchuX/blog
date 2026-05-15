import Link from "next/link";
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

export default function SearchResults({
  results,
  query,
}: {
  results: FuseResult<SearchItem>[];
  query: string;
}) {
  if (query.length < 2) return null;

  if (results.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        没有找到相关文章
      </p>
    );
  }

  return (
    <div className="divide-y divide-gray-800">
      {results.map(({ item }) => (
        <Link
          key={item.slug}
          href={`/posts/${item.slug}`}
          className="block py-4 hover:bg-gray-800/50 -mx-4 px-4 rounded-lg transition-colors"
        >
          <h3 className="font-medium text-gray-100">{item.title}</h3>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">
            {item.excerpt}
          </p>
          <div className="flex gap-1.5 mt-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-xs rounded-full bg-gray-800 text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </Link>
      ))}
    </div>
  );
}
