// lib/blog-data.ts
import { BlogPost } from "@/types";
import blogsData from "@/content/blog.json";

// Type-safe data source
const BLOGS: BlogPost[] = blogsData;

export function getAllPosts(): BlogPost[] {
  return BLOGS.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  console.log(BLOGS);
  console.log("Slug = ", slug);
  return BLOGS.find((post) => post.id === slug);
}

// For static generation
export function getAllPostSlugs(): string[] {
  return BLOGS.map((post) => post.id);
}
