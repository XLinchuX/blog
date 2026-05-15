import Link from "next/link";

interface PostPaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export default function PostPagination({
  currentPage,
  totalPages,
  basePath,
}: PostPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="flex items-center justify-center gap-1 mt-10">
      {currentPage > 1 && (
        <Link
          href={`${basePath}?page=${currentPage - 1}`}
          className="px-3 py-2 text-sm rounded-lg hover:bg-gray-800 text-gray-400 transition-colors"
        >
          上一页
        </Link>
      )}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={`${basePath}?page=${p}`}
          className={`px-3 py-2 text-sm rounded-lg transition-colors ${
            p === currentPage
              ? "bg-white text-gray-950 font-medium"
              : "text-gray-400 hover:bg-gray-800"
          }`}
        >
          {p}
        </Link>
      ))}
      {currentPage < totalPages && (
        <Link
          href={`${basePath}?page=${currentPage + 1}`}
          className="px-3 py-2 text-sm rounded-lg hover:bg-gray-800 text-gray-400 transition-colors"
        >
          下一页
        </Link>
      )}
    </nav>
  );
}
