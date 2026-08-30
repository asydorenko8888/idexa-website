import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  number?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function PageHero({
  number,
  eyebrow,
  title,
  description,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn("border-b border-border bg-background-elevated", className)}
      aria-labelledby="page-hero-heading"
    >
      <Container className="py-8 sm:py-9 lg:py-10">
        <div className="max-w-3xl">
          {(number || eyebrow) && (
            <div className="mb-2 flex items-center gap-3">
              {number ? <span className="section-number">{number}</span> : null}
              {number ? (
                <span className="h-px w-7 bg-border-strong" aria-hidden />
              ) : null}
              {eyebrow ? (
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">
                  {eyebrow}
                </p>
              ) : null}
            </div>
          )}
          <h1
            id="page-hero-heading"
            className="font-serif text-[1.9rem] leading-[1.15] tracking-[-0.025em] text-balance sm:text-[2.35rem] sm:leading-[1.12] lg:text-[2.65rem] lg:leading-[1.1]"
          >
            {title}
          </h1>
          {description ? (
            <p className="mt-3.5 max-w-2xl text-[0.975rem] text-foreground-muted sm:text-base">
              {description}
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
