import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTA } from "@/components/shared/CTA";
import { InsightCard } from "@/components/shared/InsightCard";
import { getAllInsights } from "@/lib/insights";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Insights",
  description:
    "Perspectives on organizational transformation, digital HR and client management from Idexa.",
  path: "/insights",
});

export default function InsightsPage() {
  const insights = getAllInsights();

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Perspectives on Transformation."
        description="Editorial perspectives on organizational transformation, leadership, digital HR and management practice — informed by research and applied consulting experience."
      />

      <section
        className="border-b border-border py-5 sm:py-6"
        aria-labelledby="insights-index"
      >
        <Container>
          <SectionHeading
            id="insights-index"
            number="01"
            eyebrow="Articles"
            title="Latest Insights"
            className="mb-4"
          />
          <div className="border-t border-border">
            {insights.map((insight, index) => (
              <InsightCard key={insight.slug} insight={insight} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
