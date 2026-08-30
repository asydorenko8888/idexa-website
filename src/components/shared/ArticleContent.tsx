import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

type ArticleContentProps = {
  content: string;
  className?: string;
};

export function ArticleContent({ content, className }: ArticleContentProps) {
  return (
    <div
      className={cn(
        "article-content max-w-3xl text-[0.975rem] leading-relaxed text-foreground-muted sm:text-base",
        className,
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h2 className="mt-8 font-serif text-xl leading-snug text-foreground first:mt-0 sm:text-[1.35rem]">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-6 font-serif text-lg leading-snug text-foreground sm:text-xl">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mt-4 leading-relaxed first:mt-0">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="mt-4 space-y-0 border-t border-border">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="mt-4 list-decimal space-y-2 pl-5">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="flex gap-3 border-b border-border py-2.5 leading-snug">
              <span
                className="mt-2 h-px w-3.5 shrink-0 bg-border-strong"
                aria-hidden
              />
              <span>{children}</span>
            </li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="mt-4 border-l-2 border-border-strong pl-4 text-foreground-muted italic">
              {children}
            </blockquote>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-accent underline-offset-4 hover:underline"
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {children}
            </a>
          ),
          strong: ({ children }) => (
            <strong className="font-medium text-foreground">{children}</strong>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
