import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CTA } from "@/components/shared/CTA";
import { FounderSection } from "@/components/shared/FounderSection";
import { PersonJsonLd } from "@/components/seo/JsonLd";
import { company } from "@/data/company";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About",
  description:
    "Idexa is a California management consulting firm focused on organizational transformation. Founder-led advisory and implementation using the MSOL methodology.",
  path: "/about",
});

const firmApproach = [
  "Structured diagnostic assessment of organizational, HR, digital and partnership functions",
  "Transformation roadmap development with defined objectives, milestones and priorities",
  "Hands-on implementation alongside leadership and staff",
  "Measurement against defined efficiency and quality indicators",
  "Application of the Methodology of System-Wide Organizational Leadership (MSOL)",
];

export default function AboutPage() {
  return (
    <>
      <PersonJsonLd />
      <PageHero
        eyebrow="About Idexa"
        title="Structured Transformation. Measurable Results."
        description={`${company.brandName} is a California-based management consulting firm specializing in organizational transformation — helping organizations strengthen structure, governance, management and performance through disciplined advisory and implementation.`}
      />

      {/* The Firm */}
      <section
        className="border-b border-border py-5 sm:py-6"
        aria-labelledby="about-company"
      >
        <Container>
          <div className="grid items-start gap-4 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <SectionHeading
                id="about-company"
                number="01"
                eyebrow="The Firm"
                title="How Idexa Works"
              />
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:border-l lg:border-border lg:pl-8">
              <p className="text-base leading-snug text-foreground-muted sm:text-[1.0625rem] sm:leading-relaxed">
                Each engagement applies a structured approach to organizational
                transformation:
              </p>
              <ul className="mt-4 space-y-0 border-t border-border">
                {firmApproach.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-border py-2.5 text-[0.9375rem] leading-snug text-foreground-muted"
                  >
                    <span
                      className="mt-2 h-px w-3.5 shrink-0 bg-border-strong"
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-foreground-subtle">
                {company.location}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Founder */}
      <section
        className="border-b border-border bg-background-elevated py-5 sm:py-6"
        aria-labelledby="leadership-heading"
      >
        <Container>
          <FounderSection showSectionLabel sectionNumber="02" />
        </Container>
      </section>

      {/* Research & Practice */}
      <section
        className="border-b border-border py-5 sm:py-6"
        aria-labelledby="research-practice"
      >
        <Container>
          <div className="grid items-start gap-4 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <SectionHeading
                id="research-practice"
                number="03"
                eyebrow="Research & Practice"
                title="Connecting Management Practice with Research"
              />
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:border-l lg:border-border lg:pl-8">
              <p className="text-base leading-snug text-foreground-muted sm:text-[1.0625rem] sm:leading-relaxed">
                Idexa&apos;s approach combines applied management experience
                with ongoing research in organizational transformation, digital
                HR, leadership and B2B strategy. This work informs the continued
                development and application of the MSOL methodology.
              </p>
              <div className="mt-5">
                <Button href="/research" variant="link">
                  Explore Research & Publications
                  <span aria-hidden>→</span>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
