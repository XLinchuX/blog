import { cn } from "@/lib/utils";

interface PageBackgroundProps {
  bgImage: string;
  className?: string;
  children: React.ReactNode;
}

export default function PageBackground({
  bgImage,
  className,
  children,
}: PageBackgroundProps) {
  return (
    <div
      className={cn("page-bg flex-1", className)}
      style={{ backgroundImage: `url('/images/bg/${bgImage}')` }}
    >
      <div className="min-h-full">{children}</div>
    </div>
  );
}
