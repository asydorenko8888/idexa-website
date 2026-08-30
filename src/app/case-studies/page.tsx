import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTA } from "@/components/shared/CTA";
import { caseStudyEntries } from "@/data/case-studies";
import { engagementStages } from "@/data/methodology";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Case Studies",
  description:
    "Selected anonymized engagements illustrating Idexa's consulting work across organizational, operational and management challenges.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected Engagements"
        title="Transformation in Practice."
        description="Selected examples of Idexa's consulting work across organizational, operational and management challenges."
      />

      {/* Engagements */}
      <section
        className="border-b border-border py-5 sm:py-6"
        aria-labelledby="engagements-list"
      >
        <Container>
          <SectionHeading
            id="engagements-list"
            number="01"
            eyebrow="Engagements"
            title="Selected Engagements"
            className="mb-5"
          />
          <div className="border border-border">
            {caseStudyEntries.map((entry, index) => (
              <article
                key={entry.id}
                className={`px-4 py-5 sm:px-5 sm:py-6 ${
                  index > 0 ? "border-t border-border" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="section-number">{entry.number}</span>
                  <span className="h-px flex-1 bg-border-strong" aria-hidden />
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-foreground-subtle">
                    Selected Engagement
                  </p>
                </div>
                <h3 className="mt-3 font-serif text-xl leading-snug sm:text-[1.35rem]">
                  {entry.title}
                </h3>
                {entry.location ? (
                  <p className="mt-1.5 text-sm text-foreground-subtle">
                    {entry.location}
                  </p>
                ) : null}
                <p className="mt-3 max-w-3xl text-[0.975rem] leading-snug text-foreground-muted sm:text-base">
                  {entry.summary}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-foreground-subtle">
            Client identities and confidential engagement details are withheld.
            Selected engagements are presented in anonymized form.
          </p>
        </Container>
      </section>

      {/* Engagement framework reference */}
      <section
        className="border-b border-border bg-background-elevated py-5 sm:py-6"
        aria-labelledby="engagement-framework"
      >
        <Container>
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <SectionHeading
                id="engagement-framework"
                number="02"
                eyebrow="Engagement Model"
                title="A Structured Consulting Framework"
                description="Idexa engagements may follow a disciplined cycle of assessment, design, implementation and measurement."
              />
            </div>
            <div className="lg:col-span-8">
              <ol className="border border-border">
                {engagementStages.map((stage, index) => (
                  <li
                    key={stage.number}
                    className={`flex items-baseline gap-4 px-4 py-3 sm:px-5 sm:py-3.5 ${
                      index > 0 ? "border-t border-border" : ""
                    }`}
                  >
                    <span className="section-number shrink-0">
                      {stage.number}
                    </span>
                    <h3 className="shrink-0 font-serif text-lg sm:text-xl">
                      {stage.title}
                    </h3>
                    <span
                      className="hidden h-px flex-1 bg-border sm:block"
                      aria-hidden
                    />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
