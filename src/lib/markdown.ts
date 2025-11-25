// lib/markdown.ts
import { marked } from "marked";

export function markdownToHtml(markdown: string): string | Promise<string> {
  // Optional: sanitize later if accepting user input (not needed now)
  marked.use({
    breaks: true,
    gfm: true,
  });
  return marked.parse(markdown);
}
