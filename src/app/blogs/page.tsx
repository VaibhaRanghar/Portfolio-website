// app/blogs/page.tsx
import { getAllPosts } from "@/lib/blog-data";
import Link from "next/link";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Blog</h1>
      <div className="space-y-6">
        {posts.map((post) => (
          <Link
            href={`/blogs/${post.id}`}
            key={post.id}
            className="block group"
          >
            <h2 className="text-xl font-semibold text-blue-400 group-hover:underline">
              {post.title}
            </h2>
            <p className="mt-2 text-gray-700">{post.excerpt}</p>
            <div className="flex gap-2 mt-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs border-gray-600 bg-gray-800 text-white px-2 py-1 rounded"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
