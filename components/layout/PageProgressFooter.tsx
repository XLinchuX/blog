"use client";

interface Props {
  progress: number; // 0–1
}

export default function PageProgressFooter({ progress }: Props) {
  const year = new Date().getFullYear();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      {/* Progress line */}
      <div className="h-[3px] w-full bg-gray-900">
        <div
          className="h-full transition-[width] duration-150 ease-out"
          style={{
            width: `${Math.min(100, Math.max(0, progress * 100))}%`,
            background: "linear-gradient(to right, #60a5fa, #a78bfa)",
          }}
        />
      </div>

      {/* Footer bar */}
      <div className="bg-gray-950/95 backdrop-blur border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-xs text-gray-500">
          <span>&copy; {year} Linchu&apos;s Blog</span>
          <div className="flex gap-4">
            <a
              href="/rss.xml"
              className="hover:text-gray-300 transition-colors"
            >
              RSS
            </a>
            <a
              href="/sitemap.xml"
              className="hover:text-gray-300 transition-colors"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
