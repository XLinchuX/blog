import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 mt-16 bg-gray-950/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Linchu&apos;s Blog</p>
          <div className="flex gap-4">
            <Link
              href="/rss.xml"
              className="hover:text-gray-300 transition-colors"
            >
              RSS
            </Link>
            <Link
              href="/sitemap.xml"
              className="hover:text-gray-300 transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
