"use client";

import { useEffect, useState } from "react";
import type { TocHeading } from "@/lib/markdown";

export default function TableOfContents({
  headings,
}: {
  headings: TocHeading[];
}) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.1 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <aside className="hidden lg:block sticky top-28 self-start">
      <div className="glass-effect rounded-2xl p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-3.5">
          On this page
        </p>
        <nav aria-label="Table of contents">
          <ul className="space-y-2 border-l border-white/10">
            {headings.map((heading) => {
              const isActive = activeId === heading.id;
              return (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    className={`block border-l-2 -ml-px py-1 text-xs leading-snug transition-colors ${
                      heading.level === 3 ? "pl-5" : "pl-3.5"
                    } ${
                      isActive
                        ? "border-blue-400 text-blue-300 font-medium"
                        : "border-transparent text-zinc-400 hover:text-zinc-200 hover:border-white/25"
                    }`}
                  >
                    {heading.text}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
