import type { Metadata } from "next";
import PageBackground from "@/components/ui/PageBackground";

export const metadata: Metadata = {
  title: "关于",
};

export default function AboutPage() {
  return (
    <PageBackground bgImage="about.jpg" className="py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="surface">
          <h1 className="text-3xl font-bold mb-6">关于我</h1>
          <div className="prose prose-invert max-w-none text-gray-300 space-y-4 leading-relaxed">
            <p>你好！我是一名 Web 开发者，热爱技术和写作。</p>
            <p>
              这个博客是我分享技术文章、项目经验和学习笔记的地方。主要内容涵盖：
            </p>
            <ul className="space-y-1">
              <li>React 和 Next.js 开发</li>
              <li>TypeScript 技巧和最佳实践</li>
              <li>前端性能优化</li>
              <li>开发工具和工作流</li>
            </ul>
            <p>
              如果你对某篇文章有疑问或建议，欢迎在评论区留言交流。
            </p>
          </div>
        </div>
      </div>
    </PageBackground>
  );
}
