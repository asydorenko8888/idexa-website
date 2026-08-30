import type { Publication } from "@/types";
import { cn } from "@/lib/utils";

type PublicationIndexEntryProps = {
  publication: Publication;
  index: number;
  className?: string;
};

function formatStatus(status: Publication["status"]) {
  if (status === "in_press") return "In press";
  return null;
}

export function PublicationIndexEntry({
  publication,
  index,
  className,
}: PublicationIndexEntryProps) {
  const number = String(index + 1).padStart(2, "0");
  const statusLabel = formatStatus(publication.status);

  return (
    <article
      className={cn(
        "border-t border-border py-5 first:border-t-0 first:pt-0 sm:py-6",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="section-number">{number}</span>
        <time
          dateTime={String(publication.year)}
          className="font-sans text-sm tracking-wide text-foreground-subtle"
        >
          {publication.year}
        </time>
        {statusLabel ? (
          <span className="text-xs uppercase tracking-[0.12em] text-foreground-subtle">
            {statusLabel}
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 max-w-4xl break-words font-serif text-lg leading-snug sm:text-[1.2rem]">
        {publication.url ? (
          <a
            href={publication.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            {publication.title}
          </a>
        ) : (
          publication.title
        )}
      </h3>

      <p className="mt-2 text-sm text-foreground-muted">{publication.venue}</p>

      <dl className="mt-3 space-y-1 text-xs text-foreground-subtle">
        {publication.doi ? (
          <div className="flex flex-wrap gap-x-2">
            <dt className="sr-only">DOI</dt>
            <dd>DOI: {publication.doi}</dd>
          </div>
        ) : null}
        {publication.volume ? (
          <div className="flex flex-wrap gap-x-2">
            <dt className="sr-only">Volume</dt>
            <dd>Vol. {publication.volume}</dd>
          </div>
        ) : null}
        {publication.issue ? (
          <div className="flex flex-wrap gap-x-2">
            <dt className="sr-only">Issue</dt>
            <dd>Issue {publication.issue}</dd>
          </div>
        ) : null}
        {publication.pages ? (
          <div className="flex flex-wrap gap-x-2">
            <dt className="sr-only">Pages</dt>
            <dd>{publication.pages}</dd>
          </div>
        ) : null}
        {publication.abstractId ? (
          <div className="flex flex-wrap gap-x-2">
            <dt className="sr-only">SSRN Abstract ID</dt>
            <dd>SSRN Abstract ID: {publication.abstractId}</dd>
          </div>
        ) : null}
      </dl>

      {publication.url ? (
        <p className="mt-3">
          <a
            href={publication.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium tracking-wide text-accent underline-offset-4 hover:underline"
          >
            View publication
            <span aria-hidden> →</span>
          </a>
        </p>
      ) : null}
    </article>
  );
}
