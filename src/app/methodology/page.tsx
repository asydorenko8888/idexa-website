import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTA } from "@/components/shared/CTA";
import { MsolDiagram } from "@/components/home/MsolDiagram";
import { MethodologyLevelDetail } from "@/components/shared/MethodologyLevelDetail";
import { EngagementProcess } from "@/components/shared/EngagementProcess";
import { company } from "@/data/company";
import { engagementStages } from "@/data/methodology";
import { methodologyPageLevels } from "@/data/methodology-page";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Methodology",
  description: `${company.methodologyName} (MSOL) is Idexa’s four-level framework for organizational transformation — from structure and governance through digital HR, cross-cultural integration and B2B excellence.`,
  path: "/methodology",
});

export default function MethodologyPage() {
  return (
    <>
      <PageHero
        eyebrow="MSOL"
        title="Methodology of System-Wide Organizational Leadership"
        description="MSOL is Idexa’s proprietary framework for diagnosing organizational challenges, designing transformation roadmaps, implementing change and measuring results across four interconnected levels of organizational leadership."
      />

      {/* Framework visual */}
      <section className="border-b border-border py-5 sm:py-6" aria-labelledby="framework-visual">
        <Container>
          <SectionHeading
            id="framework-visual"
            number="01"
            eyebrow="Framework"
            title="A System-Wide Model for Organizational Leadership"
            description="Four interconnected levels form one integrated system — each level informs diagnosis, design, implementation and measurement across the organization."
            className="mb-5"
          />
          <MsolDiagram size="large" />
        </Container>
      </section>

      {/* Four levels — detailed */}
      <section
        className="border-b border-border bg-ink py-5 sm:py-6"
        aria-labelledby="msol-levels"
      >
        <Container>
          <SectionHeading
            id="msol-levels"
            number="02"
            eyebrow="Four Levels"
            title="Four Levels of Organizational Leadership"
            tone="ink"
            className="mb-4"
          />
          <div>
            {methodologyPageLevels.map((level) => (
              <MethodologyLevelDetail
                key={level.number}
                level={level}
                tone="ink"
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Engagement cycle */}
      <section
        className="border-b border-border bg-background-elevated py-5 sm:py-6"
        aria-labelledby="engagement-cycle"
      >
        <Container>
          <SectionHeading
            id="engagement-cycle"
            number="03"
            eyebrow="Engagement Model"
            title="From Diagnosis to Measurable Change"
            description="Each engagement follows a disciplined cycle — structured assessment, tailored design, hands-on implementation and evaluation against defined indicators."
            className="mb-4"
          />
          <EngagementProcess stages={engagementStages} />
        </Container>
      </section>

      {/* Research positioning */}
      <section className="border-b border-border py-5 sm:py-6" aria-labelledby="research-positioning">
        <Container>
          <div className="grid items-start gap-4 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <SectionHeading
                id="research-positioning"
                number="04"
                eyebrow="Foundation"
                title="Research-Driven. Practice-Tested."
              />
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:border-l lg:border-border lg:pl-8">
              <p className="text-base leading-snug text-foreground-muted sm:text-[1.0625rem] sm:leading-relaxed">
                The MSOL framework is supported by applied management experience
                and academic research in organizational transformation, digital
                HR and B2B strategy. Idexa integrates scholarly rigor with
                practical implementation across each engagement.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CTA
        title="Discuss Your Organization’s Transformation Priorities"
        description="Start with a focused conversation about how the MSOL methodology can support your organization’s diagnostic, design and implementation needs."
      />
    </>
  );
}
