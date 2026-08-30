import { company } from "@/data/company";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { MsolDiagram } from "@/components/home/MsolDiagram";

export function Hero() {
  return (
    <section
      className="relative border-b border-border"
      aria-labelledby="hero-heading"
    >
      <Container className="relative py-8 sm:py-9 lg:py-10">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-6 xl:gap-8">
          <div className="lg:col-span-6 xl:col-span-7">
            <div className="reveal flex items-center gap-4">
              <span className="section-number">01</span>
              <span className="h-px w-8 bg-border-strong" aria-hidden />
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">
                {company.positioning}
              </p>
            </div>

            <h1
              id="hero-heading"
              className="reveal reveal-delay-1 mt-3.5 max-w-xl font-serif text-[1.9rem] leading-[1.15] tracking-[-0.025em] text-balance sm:text-[2.35rem] sm:leading-[1.12] lg:text-[2.65rem] lg:leading-[1.1]"
            >
              Transforming Organizations.
              <br />
              Building Sustainable Performance.
            </h1>

            <p className="reveal reveal-delay-2 mt-3.5 max-w-lg text-[0.975rem] text-foreground-muted sm:text-base">
              Idexa delivers structured organizational transformation through
              research-driven methodology and hands-on implementation.
            </p>

            <div className="reveal reveal-delay-3 mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button href="/methodology">Explore the MSOL Methodology</Button>
              <Button href="/contact" variant="secondary">
                Book a Consultation
              </Button>
            </div>

            <p className="reveal reveal-delay-3 mt-5 border-t border-border pt-3.5 text-sm text-foreground-subtle">
              {company.location}
            </p>
          </div>

          <div className="reveal reveal-delay-2 lg:col-span-6 xl:col-span-5">
            <MsolDiagram />
          </div>
        </div>
      </Container>
    </section>
  );
}
