import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import {
  formatBlogDate,
  getAllPosts,
  getAllTags,
} from "@/lib/blog-data";
import BlogListClient, {
  type BlogListItem,
} from "@/components/blog/blog-list-client";

export const metadata: Metadata = {
  title: "Blog — Vaibhav Ranghar",
  description:
    "Engineering notes, performance deep dives, and practical lessons on Next.js, React, TypeScript, and modern web development.",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    type: "website",
    url: "/blogs",
    title: "Blog — Vaibhav Ranghar",
    description:
      "Engineering notes, performance deep dives, and practical lessons on Next.js, React, TypeScript, and modern web development.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Vaibhav Ranghar",
    description:
      "Engineering notes, performance deep dives, and practical lessons on Next.js, React, TypeScript, and modern web development.",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags(posts);

  const listItems: BlogListItem[] = posts.map((post) => ({
    ...post,
    formattedDate: formatBlogDate(post.date),
  }));

  return (
    <section className="max-w-4xl mx-auto px-5 sm:px-6 pt-6 pb-24">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-zinc-100 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to portfolio
        </Link>
      </div>

      <header className="mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-xs uppercase tracking-[0.2em] text-blue-300 mb-4">
          <BookOpen className="w-3.5 h-3.5" />
          Writing &amp; Notes
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gradient mb-4">
          Blog
        </h1>

        <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
          Practical write-ups on debugging real-world performance bottlenecks,
          Next.js architecture, and lessons learned while shipping web apps.
        </p>
      </header>

      <BlogListClient posts={listItems} tags={tags} />
    </section>
  );
}
