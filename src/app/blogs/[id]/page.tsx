import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import {
  formatBlogDate,
  getAdjacentPosts,
  getAllPostSlugs,
  getPostBySlug,
} from "@/lib/blog-data";
import { renderMarkdown } from "@/lib/markdown";
import ReadingProgress from "@/components/blog/reading-progress";
import CopyLinkButton from "@/components/blog/copy-link-button";
import TableOfContents from "@/components/blog/table-of-contents";

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = getPostBySlug(id);

  if (!post) {
    return {
      title: "Article Not Found — Vaibhav Ranghar",
    };
  }

  return {
    title: `${post.title} — Vaibhav Ranghar`,
    description: post.excerpt,
    authors: [{ name: "Vaibhav Ranghar" }],
    alternates: {
      canonical: `/blogs/${post.id}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blogs/${post.id}`,
      type: "article",
      publishedTime: post.date,
      authors: ["Vaibhav Ranghar"],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = getPostBySlug(id);

  if (!post) {
    notFound();
  }

  const [{ html, headings }, { prev, next }] = await Promise.all([
    renderMarkdown(post.content),
    Promise.resolve(getAdjacentPosts(post.id)),
  ]);

  const formattedDate = formatBlogDate(post.date);
  const hasToc = headings.length >= 2;
  const siteUrl = "https://vaibhav-ranghar-portfolio.vercel.app";

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: "Vaibhav Ranghar",
      url: siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: "Vaibhav Ranghar",
      url: siteUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blogs/${post.id}`,
    },
    keywords: post.tags.join(", "),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blogs`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteUrl}/blogs/${post.id}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ReadingProgress />

      <div
        className={`mx-auto px-5 sm:px-6 pt-6 pb-24 ${
          hasToc ? "max-w-6xl" : "max-w-3xl"
        }`}
      >
        {/* Top back link */}
        <div className="mb-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white hover:bg-white/[0.07] hover:border-white/20 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All articles
          </Link>
        </div>

        {/* Article Header */}
        <header className={`mb-10 ${hasToc ? "max-w-3xl" : ""}`}>
          <div className="flex flex-wrap gap-2 mb-5">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blogs?tag=${encodeURIComponent(tag)}`}
                className="font-mono text-xs rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1 text-blue-300 hover:bg-blue-500/20 hover:border-blue-400/45 transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-white mb-4">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed mb-6">
              {post.excerpt}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-zinc-400">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/logo.png"
                  alt="Vaibhav Ranghar"
                  width={28}
                  height={28}
                  className="h-7 w-7 rounded-full object-cover ring-1 ring-white/15"
                />
                <span className="font-medium text-zinc-200">
                  Vaibhav Ranghar
                </span>
              </div>

              <span className="text-zinc-600" aria-hidden="true">
                •
              </span>

              <time
                dateTime={post.date}
                className="inline-flex items-center gap-1.5 font-mono text-xs"
              >
                <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                {formattedDate}
              </time>

              {post.readingTime && (
                <>
                  <span className="text-zinc-600" aria-hidden="true">
                    •
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                    <Clock className="w-3.5 h-3.5 text-zinc-500" />
                    {post.readingTime} min read
                  </span>
                </>
              )}
            </div>

            <CopyLinkButton />
          </div>
        </header>

        {/* Article Body + Optional TOC */}
        <div
          className={
            hasToc
              ? "lg:grid lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-10 items-start"
              : ""
          }
        >
          <article className="min-w-0">
            <div className="rounded-2xl border border-white/[0.08] bg-zinc-950/45 backdrop-blur-sm p-6 sm:p-10 shadow-xl shadow-black/20">
              <div
                className="blog-prose max-w-[68ch]"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>

            {/* Author / Connect Footer */}
            <div className="mt-10 glass-effect rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-400 mb-1.5">
                  Written by
                </p>
                <h2 className="font-display text-lg font-bold text-white mb-1">
                  Vaibhav Ranghar
                </h2>
                <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
                  Full-Stack Developer focused on React, Next.js, and shipping
                  fast, reliable user interfaces.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/#contact"
                  className="rounded-full bg-blue-600 hover:bg-blue-500 px-5 py-2 text-sm font-medium text-white transition-colors"
                >
                  {"Let's"} connect
                </Link>
                <Link
                  href="/blogs"
                  className="rounded-full border border-white/15 hover:bg-white/10 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors"
                >
                  More posts
                </Link>
              </div>
            </div>

            {/* Prev / Next Navigation */}
            {(prev || next) && (
              <nav
                aria-label="Adjacent articles"
                className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {prev ? (
                  <Link
                    href={`/blogs/${prev.id}`}
                    className="group glass-effect rounded-2xl p-5 hover:bg-white/[0.06] hover:border-blue-400/30 transition-all"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2">
                      <ArrowLeft className="w-3 h-3" />
                      Previous
                    </span>
                    <p className="font-display text-base font-semibold text-zinc-100 group-hover:text-blue-300 transition-colors line-clamp-2">
                      {prev.title}
                    </p>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {next ? (
                  <Link
                    href={`/blogs/${next.id}`}
                    className="group glass-effect rounded-2xl p-5 text-left sm:text-right hover:bg-white/[0.06] hover:border-blue-400/30 transition-all"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2">
                      Next
                      <ArrowRight className="w-3 h-3" />
                    </span>
                    <p className="font-display text-base font-semibold text-zinc-100 group-hover:text-blue-300 transition-colors line-clamp-2">
                      {next.title}
                    </p>
                  </Link>
                ) : null}
              </nav>
            )}
          </article>

          {hasToc && <TableOfContents headings={headings} />}
        </div>
      </div>
    </>
  );
}
