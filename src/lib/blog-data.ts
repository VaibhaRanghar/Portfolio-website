import { BlogPost } from "@/types";
import blogsData from "@/content/blog.json";

const rawBlogs: BlogPost[] = blogsData;

function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

const BLOGS: BlogPost[] = rawBlogs.map((post) => ({
  ...post,
  readingTime: post.readingTime ?? estimateReadingTime(post.content),
}));

export function getAllPosts(): BlogPost[] {
  return [...BLOGS].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOGS.find((post) => post.id === slug);
}

export function getAllPostSlugs(): string[] {
  return BLOGS.map((post) => post.id);
}

export function getAdjacentPosts(id: string): {
  prev: BlogPost | null;
  next: BlogPost | null;
} {
  const sorted = getAllPosts();
  const index = sorted.findIndex((post) => post.id === id);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: index < sorted.length - 1 ? sorted[index + 1] : null,
    next: index > 0 ? sorted[index - 1] : null,
  };
}

export function getAllTags(posts: BlogPost[]): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function formatBlogDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}
