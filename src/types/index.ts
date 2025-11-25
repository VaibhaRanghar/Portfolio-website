// types/index.ts
export interface BlogPost {
  id: string; 
  title: string;
  date: string; // ISO format: "2024-06-15"
  excerpt: string;
  content: string; // Full post in Markdown (or HTML later)
  tags: string[];
  readingTime?: number; // optional, auto-calculated later
}
