import { formatDate } from "@/lib/utils";
import TagBadge from "./TagBadge";

interface PostMetaProps {
  date: string;
  readingTime: number;
  tags: string[];
  className?: string;
}

export default function PostMeta({
  date,
  readingTime,
  tags,
  className,
}: PostMetaProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
        <time dateTime={date}>{formatDate(date)}</time>
        <span>·</span>
        <span>{readingTime} 分钟阅读</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <TagBadge key={tag} tag={tag} />
        ))}
      </div>
    </div>
  );
}
