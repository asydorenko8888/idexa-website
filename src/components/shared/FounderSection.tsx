import Image from "next/image";
import { founder } from "@/data/company";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function isConfiguredExternalUrl(url: string) {
  return url.startsWith("http://") || url.startsWith("https://");
}

type FounderSectionProps = {
  className?: string;
  showSectionLabel?: boolean;
  sectionNumber?: string;
};

export function FounderSection({
  className,
  showSectionLabel = true,
  sectionNumber = "07",
}: FounderSectionProps) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:gap-8", className)}>
      <div className="lg:col-span-4">
        <div className="relative aspect-[3/4] w-full max-w-[16rem] overflow-hidden border border-border bg-background-muted">
          <Image
            src="/viktoriya-sydoruk.jpg"
            alt={`Portrait of ${founder.name}, ${founder.title}`}
            fill
            className="object-cover object-[center_15%] sm:object-[center_18%]"
            sizes="256px"
          />
        </div>
      </div>

      <div className="lg:col-span-8">
        {showSectionLabel ? (
          <div className="flex items-center gap-3">
            <span className="section-number">{sectionNumber}</span>
            <span className="h-px w-7 bg-border-strong" aria-hidden />
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">
              Leadership
            </p>
          </div>
        ) : null}
        <h2
          id="leadership-heading"
          className={cn(
            "font-serif text-[1.4rem] sm:text-[1.6rem] lg:text-[1.75rem]",
            showSectionLabel ? "mt-2.5" : "mt-0",
          )}
        >
          {founder.name}
        </h2>
        <p className="mt-1 text-base text-foreground-muted">{founder.title}</p>

        <ul className="mt-4 space-y-0 border-t border-border">
          {founder.profile.map((point) => (
            <li
              key={point}
              className="flex gap-3 border-b border-border py-2 text-[0.9375rem] leading-snug text-foreground-muted"
            >
              <span
                className="mt-2 h-px w-3.5 shrink-0 bg-border-strong"
                aria-hidden
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {(isConfiguredExternalUrl(founder.linkedIn) ||
          isConfiguredExternalUrl(founder.googleScholar)) && (
          <div className="mt-5 flex flex-wrap gap-3">
            {isConfiguredExternalUrl(founder.linkedIn) ? (
              <Button href={founder.linkedIn} variant="secondary" external>
                LinkedIn
              </Button>
            ) : null}
            {isConfiguredExternalUrl(founder.googleScholar) ? (
              <Button href={founder.googleScholar} variant="secondary" external>
                Google Scholar
              </Button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
