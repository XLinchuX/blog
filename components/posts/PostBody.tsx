export default function PostBody({ html }: { html: string }) {
  return (
    <div
      className="prose prose-invert prose-lg max-w-none
        prose-headings:scroll-mt-20
        prose-a:text-accent-400 prose-a:no-underline hover:prose-a:text-accent-500
        prose-pre:bg-gray-950 prose-pre:border prose-pre:border-gray-800
        prose-code:bg-gray-800 prose-code:rounded prose-code:px-1.5 prose-code:py-0.5
        prose-img:rounded-xl
        prose-blockquote:border-l-accent-500 prose-blockquote:text-gray-400"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
