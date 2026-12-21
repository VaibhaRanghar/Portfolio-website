"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  Clock,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { BlogPost } from "@/types";

export interface BlogListItem extends BlogPost {
  formattedDate: string;
}

interface BlogListClientProps {
  posts: BlogListItem[];
  tags: { tag: string; count: number }[];
}

export default function BlogListClient({ posts, tags }: BlogListClientProps) {
  const searchParams = useSearchParams();
  const initialTag = searchParams.get("tag");

  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(initialTag);

  useEffect(() => {
    setSelectedTag(searchParams.get("tag"));
  }, [searchParams]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag =
        !selectedTag ||
        post.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase());
      if (!matchesTag) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, query, selectedTag]);

  const isFiltered = Boolean(query.trim() || selectedTag);
  const featuredPost = !isFiltered ? filteredPosts[0] : null;
  const remainingPosts = !isFiltered ? filteredPosts.slice(1) : filteredPosts;

  const resetFilters = () => {
    setQuery("");
    setSelectedTag(null);
  };

  return (
    <div className="space-y-8">
      {/* Search & Tag Filters */}
      <div className="glass-effect rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles by title, topic, or keyword..."
            aria-label="Search blog articles"
            className="w-full rounded-xl border border-white/10 bg-zinc-950/60 pl-10 pr-10 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                selectedTag === null
                  ? "bg-blue-500/20 text-blue-300 border border-blue-400/40"
                  : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.07]"
              }`}
            >
              All ({posts.length})
            </button>
            {tags.map(({ tag, count }) => {
              const active =
                selectedTag?.toLowerCase() === tag.toLowerCase();
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? null : tag)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all cursor-pointer ${
                    active
                      ? "bg-blue-500/20 text-blue-300 border border-blue-400/40"
                      : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.07]"
                  }`}
                >
                  #{tag}
                  <span className="ml-1.5 opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Filter status */}
      {isFiltered && (
        <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
          <span>
            Showing{" "}
            <strong className="text-zinc-200 font-medium">
              {filteredPosts.length}
            </strong>{" "}
            {filteredPosts.length === 1 ? "article" : "articles"}
            {selectedTag ? (
              <>
                {" "}
                in <span className="font-mono text-blue-300">#{selectedTag}</span>
              </>
            ) : null}
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="text-blue-400 hover:text-blue-300 font-medium transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Featured Latest Post */}
      {featuredPost && (
        <Link
          href={`/blogs/${featuredPost.id}`}
          className="group block relative rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/[0.09] via-white/[0.03] to-purple-500/[0.08] p-6 sm:p-8 transition-all duration-300 hover:border-blue-400/45 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-950/30"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-blue-300">
              <Sparkles className="w-3 h-3" />
              Latest Article
            </span>
            <div className="flex items-center gap-4 font-mono text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                {featuredPost.formattedDate}
              </span>
              {featuredPost.readingTime && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-zinc-500" />
                  {featuredPost.readingTime} min read
                </span>
              )}
            </div>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-blue-300 transition-colors mb-3">
            {featuredPost.title}
          </h2>

          <p className="text-base sm:text-[17px] text-zinc-300 leading-relaxed max-w-2xl mb-6">
            {featuredPost.excerpt}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
            <div className="flex flex-wrap gap-2">
              {featuredPost.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-zinc-300"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-300 group-hover:text-blue-200 transition-colors">
              Read article
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      )}

      {/* Remaining / Filtered Articles */}
      {remainingPosts.length > 0 && (
        <div className="grid grid-cols-1 gap-5">
          {remainingPosts.map((post) => (
            <Link
              href={`/blogs/${post.id}`}
              key={post.id}
              className="group block glass-effect rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:bg-white/[0.06] hover:border-blue-400/35 hover:-translate-y-0.5"
            >
              <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400 mb-3">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                  {post.formattedDate}
                </span>
                {post.readingTime && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-zinc-500" />
                    {post.readingTime} min read
                  </span>
                )}
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-100 group-hover:text-blue-300 transition-colors mb-2.5">
                {post.title}
              </h2>

              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-5 max-w-2xl">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-zinc-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 group-hover:text-blue-300 transition-colors">
                  Read article
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredPosts.length === 0 && (
        <div className="glass-effect rounded-2xl p-10 text-center">
          <p className="font-display text-xl font-semibold text-zinc-200 mb-2">
            No matching articles found
          </p>
          <p className="text-sm text-zinc-400 mb-5">
            Try a different search term or clear your active tag filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-5 py-2 text-sm font-medium text-white transition-colors cursor-pointer"
          >
            Show all articles
          </button>
        </div>
      )}
    </div>
  );
}
