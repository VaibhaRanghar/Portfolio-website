import { Marked, type Tokens } from "marked";

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function renderMarkdown(markdown: string): Promise<{
  html: string;
  headings: TocHeading[];
}> {
  const headings: TocHeading[] = [];
  const usedIds = new Map<string, number>();

  const instance = new Marked({
    breaks: true,
    gfm: true,
  });

  instance.use({
    renderer: {
      heading({ tokens, depth, text }: Tokens.Heading) {
        const rendered = this.parser.parseInline(tokens);
        const cleanText = text.replace(/[*_`~]/g, "").trim();
        const baseId = slugify(cleanText) || `section-${headings.length + 1}`;
        const count = usedIds.get(baseId) ?? 0;
        usedIds.set(baseId, count + 1);
        const id = count === 0 ? baseId : `${baseId}-${count}`;

        if (depth >= 2 && depth <= 3) {
          headings.push({ id, text: cleanText, level: depth });
        }

        return `<h${depth} id="${escapeHtmlAttr(id)}">${rendered}</h${depth}>\n`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens);
        const safeHref = escapeHtmlAttr(href || "#");
        const isExternal = /^https?:\/\//i.test(href || "");
        const titleAttr = title ? ` title="${escapeHtmlAttr(title)}"` : "";
        const externalAttrs = isExternal
          ? ` target="_blank" rel="noopener noreferrer"`
          : "";
        return `<a href="${safeHref}"${titleAttr}${externalAttrs}>${text}</a>`;
      },
    },
  });

  const html = await instance.parse(markdown);
  return { html, headings };
}

export async function markdownToHtml(markdown: string): Promise<string> {
  const { html } = await renderMarkdown(markdown);
  return html;
}
