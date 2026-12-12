import { renderMarkdown } from "@/content/markdown";

export function MarkdownCopy({ source, className }: { source: string; className?: string }) {
  return (
    <div
      className={`narrative-copy ${className ?? ""}`}
      dangerouslySetInnerHTML={{ __html: renderMarkdown(source) }}
    />
  );
}
