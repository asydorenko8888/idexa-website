import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CTA } from "@/components/shared/CTA";
import { PublicationIndexEntry } from "@/components/shared/PublicationIndexEntry";
import { publications } from "@/data/publications";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Research & Publications",
  description:
    "Research and publications in organizational transformation, digital HR, leadership and B2B strategy informing Idexa's MSOL methodology.",
  path: "/research",
});

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research & Publications"
        title="Research-Driven. Practice-Tested."
        description="Idexa integrates applied management experience with research in organizational transformation, digital HR, leadership and B2B strategy."
      />

      {/* Publication index */}
      <section
        className="border-b border-border py-5 sm:py-6"
        aria-labelledby="publications-index"
      >
        <Container>
          <SectionHeading
            id="publications-index"
            number="01"
            eyebrow="Publications"
            title="Selected Research & Publications"
            className="mb-4"
          />
          <div className="border-t border-border">
            {publications.map((publication, index) => (
              <PublicationIndexEntry
                key={publication.id}
                publication={publication}
                index={index}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* MSOL connection */}
      <section
        className="border-b border-border bg-background-elevated py-5 sm:py-6"
        aria-labelledby="msol-research"
      >
        <Container>
          <div className="grid items-start gap-4 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <SectionHeading
                id="msol-research"
                number="02"
                eyebrow="MSOL"
                title="Research and the MSOL Framework"
              />
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:border-l lg:border-border lg:pl-8">
              <p className="text-base leading-snug text-foreground-muted sm:text-[1.0625rem] sm:leading-relaxed">
                Research informs the development and application of the MSOL
                framework across organizational transformation, digital HR,
                cross-cultural integration and B2B strategy.
              </p>
              <div className="mt-5">
                <Button href="/methodology" variant="link">
                  Explore the MSOL Methodology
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
