import Link from "next/link";
import type { CaseStudy } from "@/types";
import { cn } from "@/lib/utils";

type CaseStudyCardProps = {
  study: CaseStudy;
  href?: string;
  className?: string;
  index?: number;
};

export function CaseStudyCard({
  study,
  href = "/case-studies",
  className,
  index,
}: CaseStudyCardProps) {
  const number = index !== undefined ? String(index + 1).padStart(2, "0") : null;

  return (
    <article
      className={cn(
        "group flex flex-col border-t border-border pt-3.5 first:border-t-0 first:pt-0 sm:border-t-0 sm:border-l sm:border-border sm:pt-0 sm:pl-4 sm:first:border-l-0 sm:first:pl-0",
        className,
      )}
    >
      <div className="flex items-center gap-2.5">
        {number ? <span className="section-number">{number}</span> : null}
        {number ? (
          <span className="h-px w-5 bg-border-strong" aria-hidden />
        ) : null}
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-foreground-subtle">
          Engagement
        </p>
      </div>
      <h3 className="mt-2 font-serif text-lg sm:text-[1.15rem]">
        <Link
          href={href}
          className="transition-colors group-hover:text-accent"
        >
          {study.title}
        </Link>
      </h3>
      {study.location ? (
        <p className="mt-1 text-sm text-foreground-subtle">{study.location}</p>
      ) : null}
      <p className="mt-2 text-[0.9375rem] leading-snug text-foreground-muted">
        {study.summary}
      </p>
    </article>
  );
}
