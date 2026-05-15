import Link from "next/link";
import { cn } from "@/lib/utils";

export default function TagBadge({
  tag,
  className,
}: {
  tag: string;
  className?: string;
}) {
  return (
    <Link
      href={`/posts/tag/${encodeURIComponent(tag.toLowerCase())}`}
      className={cn(
        "inline-block px-2 py-0.5 text-xs rounded-full",
        "bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors",
        className
      )}
    >
      {tag}
    </Link>
  );
}
