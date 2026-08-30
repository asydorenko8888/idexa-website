import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

type CTAProps = {
  title?: string;
  description?: string;
  buttonLabel?: string;
  href?: string;
  className?: string;
};

export function CTA({
  title = "Ready to Strengthen Your Organization?",
  description = "Start with a focused conversation about your organization’s challenges, priorities and opportunities for transformation.",
  buttonLabel = "Book a Consultation",
  href = "/contact",
  className,
}: CTAProps) {
  return (
    <section
      className={cn(
        "border-t border-border bg-accent text-background-elevated",
        className,
      )}
      aria-labelledby="cta-heading"
    >
      <Container className="py-6 sm:py-7">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <div className="mb-2 flex items-center gap-3">
              <span className="section-number section-number-ink">09</span>
              <span className="h-px w-7 bg-ink-border" aria-hidden />
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Next Step
              </p>
            </div>
            <h2
              id="cta-heading"
              className="font-serif text-[1.4rem] leading-snug text-balance text-background-elevated sm:text-[1.6rem] lg:text-[1.75rem]"
            >
              {title}
            </h2>
            <p className="mt-2 max-w-xl text-[0.975rem] leading-snug text-background-elevated/80 sm:text-base">
              {description}
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Button
              href={href}
              className="!bg-background-elevated !text-accent hover:!bg-background w-full sm:w-auto"
            >
              {buttonLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
