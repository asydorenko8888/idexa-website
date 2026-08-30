import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTA } from "@/components/shared/CTA";
import { EngagementProcess } from "@/components/shared/EngagementProcess";
import { engagementStages } from "@/data/methodology";
import { engagementIncludes, services } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Services",
  description:
    "Idexa provides organizational transformation consulting across four service areas — organizational design, digital and HR transformation, cross-cultural integration and B2B partnership optimization.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Consulting Services"
        title="Organizational Transformation & Management Consulting"
        description="Idexa translates the MSOL methodology into structured advisory and implementation services — from diagnostic assessment through transformation roadmap, implementation and measurement."
      />

      {/* Service areas */}
      <section className="border-b border-border py-5 sm:py-6" aria-labelledby="service-areas">
        <Container>
          <SectionHeading
            id="service-areas"
            number="01"
            eyebrow="Service Areas"
            title="Four Areas of Consulting Practice"
            description="Each service area corresponds to a level of the MSOL framework and can be engaged independently or as part of a system-wide transformation program."
            className="mb-5"
          />
          <div className="border border-border">
            {services.map((service, index) => (
              <article
                key={service.number}
                className={`px-4 py-5 sm:px-5 sm:py-6 ${
                  index > 0 ? "border-t border-border" : ""
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="section-number">{service.number}</span>
                  <span className="h-px flex-1 bg-border-strong" aria-hidden />
                </div>
                <h3 className="mt-3 font-serif text-xl leading-snug sm:text-[1.35rem]">
                  {service.title}
                </h3>
                <p className="mt-2.5 max-w-3xl text-[0.975rem] leading-snug text-foreground-muted sm:text-base">
                  {service.description}
                </p>
                {service.focus.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-border pt-3">
                    {service.focus.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-foreground-muted before:mr-2 before:text-foreground-subtle before:content-['—']"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Engagement includes */}
      <section
        className="border-b border-border bg-background-elevated py-5 sm:py-6"
        aria-labelledby="engagement-includes"
      >
        <Container>
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <SectionHeading
                id="engagement-includes"
                number="02"
                eyebrow="Engagements"
                title="What Each Engagement May Include"
              />
            </div>
            <div className="lg:col-span-8">
              <ul className="grid gap-0 border border-border sm:grid-cols-2">
                {engagementIncludes.map((item, index) => (
                  <li
                    key={item}
                    className={`flex items-center gap-3 px-4 py-3.5 text-[0.975rem] text-foreground-muted ${
                      index > 0 ? "border-t border-border sm:border-t-0" : ""
                    } ${index >= 2 ? "sm:border-t sm:border-border" : ""} ${
                      index % 2 === 1 ? "sm:border-l sm:border-border" : ""
                    }`}
                  >
                    <span
                      className="h-px w-3 shrink-0 bg-border-strong"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Engagement model */}
      <section
        className="border-b border-border bg-ink py-5 sm:py-6"
        aria-labelledby="engagement-model"
      >
        <Container>
          <SectionHeading
            id="engagement-model"
            number="03"
            eyebrow="Engagement Model"
            title="Assess → Design → Implement → Measure"
            description="A disciplined engagement cycle applied across organizational, HR, digital and partnership functions."
            tone="ink"
            className="mb-4"
          />
          <EngagementProcess stages={engagementStages} tone="ink" />
        </Container>
      </section>

      <CTA />
    </>
  );
}
