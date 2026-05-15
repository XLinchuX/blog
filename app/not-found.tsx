import Link from "next/link";
import PageBackground from "@/components/ui/PageBackground";

export default function NotFound() {
  return (
    <PageBackground bgImage="posts.jpg" className="py-20">
      <div className="text-center surface max-w-md mx-4 sm:mx-auto">
        <h1 className="text-6xl font-bold text-gray-700">404</h1>
        <p className="mt-4 text-lg text-gray-400">页面不存在</p>
        <Link
          href="/"
          className="mt-8 inline-block px-6 py-2 rounded-lg bg-white text-gray-950 hover:bg-gray-200 transition-colors"
        >
          回到首页
        </Link>
      </div>
    </PageBackground>
  );
}
