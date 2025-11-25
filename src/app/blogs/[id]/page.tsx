// app/blogs/[slug]/page.tsx
import { getPostBySlug, getAllPostSlugs } from "@/lib/blog-data";
// import { markdownToHtml } from "@/lib/markdown";
import { notFound } from "next/navigation";

// Pre-render all posts at build time
export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function PostPage({ params }: { params: { id: string } }) {
  const post = getPostBySlug(params.id);
  if (!post) notFound();

  // const contentHtml = await markdownToHtml(post.content);

  return (
    <article className="max-w-3xl mx-auto p-6  prose prose-blue text-gray-300">
      <h1 className="text-3xl font-bold mb-2 ">{post.title}</h1>
      <div className="flex justify-between items-center mb-6 text-gray-500">
        <time>{post.date}</time>
        <span>{post.readingTime} min read</span>
      </div>
      {/* <div
        className="prose max-w-none "
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      /> */}
      <div className="prose max-w-none ">
        <pre className="max-w-6xl overflow-x-auto whitespace-pre-wrap">
          {post.content}
        </pre>
      </div>
    </article>
  );
}
