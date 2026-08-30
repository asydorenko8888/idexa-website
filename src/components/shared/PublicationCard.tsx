import type { Publication } from "@/types";
import { cn } from "@/lib/utils";

type PublicationCardProps = {
  publication: Publication;
  className?: string;
  tone?: "default" | "ink";
};

export function PublicationCard({
  publication,
  className,
  tone = "default",
}: PublicationCardProps) {
  const isInk = tone === "ink";

  return (
    <article
      className={cn(
        "border-t px-3.5 py-3 first:border-t-0 first:pt-0 sm:px-4 sm:py-3.5",
        isInk ? "border-ink-border" : "border-border",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <time
          dateTime={String(publication.year)}
          className={cn(
            "font-sans text-sm tracking-wide",
            isInk ? "text-ink-muted" : "text-foreground-subtle",
          )}
        >
          {publication.year}
        </time>
        <p
          className={cn(
            "text-sm",
            isInk ? "text-ink-muted/90" : "text-foreground-muted",
          )}
        >
          {publication.venue}
        </p>
      </div>
      <h3
        className={cn(
          "mt-1.5 max-w-3xl font-serif text-[0.975rem] leading-snug sm:text-base",
          isInk ? "text-ink-foreground" : "text-foreground",
        )}
      >
        {publication.title}
      </h3>
      {publication.doi ? (
        <p
          className={cn(
            "mt-1.5 text-xs",
            isInk ? "text-ink-muted/70" : "text-foreground-subtle",
          )}
        >
          DOI: {publication.doi}
        </p>
      ) : null}
      {publication.volume ? (
        <p
          className={cn(
            "mt-1 text-xs",
            isInk ? "text-ink-muted/70" : "text-foreground-subtle",
          )}
        >
          {publication.volume}
        </p>
      ) : null}
    </article>
  );
}
