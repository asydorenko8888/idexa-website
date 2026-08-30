import { Hero } from "@/components/home/Hero";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTA } from "@/components/shared/CTA";
import { MethodologyFramework } from "@/components/shared/MethodologyLevel";
import { EngagementProcess } from "@/components/shared/EngagementProcess";
import { CaseStudyCard } from "@/components/shared/CaseStudyCard";
import { PublicationCard } from "@/components/shared/PublicationCard";
import { FounderSection } from "@/components/shared/FounderSection";
import { MediaMentions } from "@/components/shared/MediaMentions";
import { PersonJsonLd } from "@/components/seo/JsonLd";
import { company } from "@/data/company";
import { engagements } from "@/data/engagements";
import {
  engagementStages,
  methodologyLevels,
} from "@/data/methodology";
import { featuredPublications } from "@/data/publications";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  description: company.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <PersonJsonLd />
      <Hero />

      {/* 02 — Approach */}
      <section
        className="border-b border-border py-5 sm:py-6"
        aria-labelledby="intro-heading"
      >
        <Container>
          <div className="grid items-start gap-4 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <div className="mb-2 flex items-center gap-3">
                <span className="section-number">02</span>
                <span className="h-px w-7 bg-border-strong" aria-hidden />
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">
                  Approach
                </p>
              </div>
              <h2
                id="intro-heading"
                className="font-serif text-[1.4rem] leading-snug text-balance sm:text-[1.6rem] lg:text-[1.75rem]"
              >
                A System-Wide Approach to Organizational Transformation
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:border-l lg:border-border lg:pl-8">
              <p className="text-base leading-snug text-foreground-muted sm:text-[1.0625rem] sm:leading-relaxed">
                The Methodology of System-Wide Organizational Leadership (MSOL)
                provides a structured approach to diagnosing organizational
                challenges, developing transformation roadmaps, implementing
                change and measuring results.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 03 — MSOL Framework */}
      <section
        className="border-b border-border bg-ink py-5 sm:py-6"
        aria-labelledby="msol-levels-heading"
      >
        <Container>
          <SectionHeading
            id="msol-levels-heading"
            number="03"
            eyebrow="MSOL Framework"
            title="Four Levels of Organizational Leadership"
            tone="ink"
            className="mb-3.5 lg:mb-4"
          />
          <MethodologyFramework levels={methodologyLevels} tone="ink" />
          <div className="mt-3">
            <Button
              href="/methodology"
              variant="link"
              className="!text-ink-foreground hover:!text-ink-foreground/80"
            >
              Explore the Methodology
              <span aria-hidden>→</span>
            </Button>
          </div>
        </Container>
      </section>

      {/* 04 — Engagement Model */}
      <section
        className="border-b border-border bg-background-elevated py-5 sm:py-6"
        aria-labelledby="engagement-heading"
      >
        <Container>
          <SectionHeading
            id="engagement-heading"
            number="04"
            eyebrow="Engagement Model"
            title="From Diagnosis to Measurable Change"
            description="Each engagement follows a disciplined cycle—from structured assessment through design, implementation and measurement."
            className="mb-3.5 lg:mb-4"
          />
          <EngagementProcess stages={engagementStages} />
        </Container>
      </section>

      {/* 05 — Selected Engagements */}
      <section
        className="border-b border-border py-5 sm:py-6"
        aria-labelledby="engagements-heading"
      >
        <Container>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="engagements-heading"
              number="05"
              eyebrow="Practice"
              title="Selected Engagements"
            />
            <Button href="/case-studies" variant="link" className="sm:mb-0.5">
              View Case Studies
              <span aria-hidden>→</span>
            </Button>
          </div>
          <div className="grid gap-0 border border-border p-3.5 sm:grid-cols-3 sm:p-4">
            {engagements.map((study, index) => (
              <CaseStudyCard key={study.id} study={study} index={index} />
            ))}
          </div>
        </Container>
      </section>

      {/* 06 — Research */}
      <section
        className="border-b border-border bg-ink py-5 sm:py-6"
        aria-labelledby="research-heading"
      >
        <Container>
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-8 lg:items-start">
            <div className="lg:col-span-4">
              <SectionHeading
                id="research-heading"
                number="06"
                eyebrow="Publications"
                title="Research-Driven. Practice-Tested."
                description="The MSOL framework is supported by applied management experience and academic research in organizational transformation, digital HR and B2B strategy."
                tone="ink"
              />
              <div className="mt-4">
                <Button
                  href="/research"
                  variant="link"
                  className="!text-ink-foreground hover:!text-ink-foreground/80"
                >
                  View Research & Publications
                  <span aria-hidden>→</span>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="border border-ink-border divide-y divide-ink-border">
                {featuredPublications.map((publication) => (
                  <PublicationCard
                    key={publication.id}
                    publication={publication}
                    tone="ink"
                    className="!border-t-0 first:!pt-0"
                  />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 07 — Founder */}
      <section
        className="border-b border-border bg-background-elevated py-5 sm:py-6"
        aria-labelledby="leadership-heading"
      >
        <Container>
          <FounderSection />
        </Container>
      </section>

      {/* 08 — Media */}
      <section
        className="border-b border-border py-5 sm:py-6"
        aria-labelledby="media-heading"
      >
        <Container>
          <MediaMentions id="media-heading" />
        </Container>
      </section>

      <CTA />
    </>
  );
}
