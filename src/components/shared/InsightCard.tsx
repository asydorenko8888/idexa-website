import Link from "next/link";
import type { InsightMeta } from "@/types";
import { formatInsightDate } from "@/lib/insights";
import { cn } from "@/lib/utils";

type InsightCardProps = {
  insight: InsightMeta;
  index: number;
  className?: string;
};

export function InsightCard({ insight, index, className }: InsightCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      className={cn(
        "border-t border-border py-5 first:border-t-0 first:pt-0 sm:py-6",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="section-number">{number}</span>
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-foreground-subtle">
          {insight.category}
        </p>
        <time
          dateTime={insight.date}
          className="font-sans text-sm tracking-wide text-foreground-subtle"
        >
          {formatInsightDate(insight.date)}
        </time>
        {insight.sample ? (
          <span className="text-xs uppercase tracking-[0.12em] text-foreground-subtle">
            Sample
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 max-w-4xl font-serif text-lg leading-snug sm:text-[1.2rem]">
        <Link
          href={`/insights/${insight.slug}`}
          className="transition-colors hover:text-accent"
        >
          {insight.title}
        </Link>
      </h3>

      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-foreground-muted">
        {insight.description}
      </p>

      <p className="mt-3">
        <Link
          href={`/insights/${insight.slug}`}
          className="text-sm font-medium tracking-wide text-accent underline-offset-4 hover:underline"
        >
          Read article
          <span aria-hidden> →</span>
        </Link>
      </p>
    </article>
  );
}
