import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTA } from "@/components/shared/CTA";
import { ContactForm } from "@/components/contact/ContactForm";
import { company } from "@/data/company";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Contact Idexa to discuss your organization’s challenges, priorities and opportunities for transformation.",
  path: "/contact",
});

const contactDetails = [
  { label: "Company", value: company.legalName },
  { label: "Location", value: company.location },
  {
    label: "Email",
    value: (
      <a
        href={`mailto:${company.email}`}
        className="text-accent underline-offset-4 hover:underline"
      >
        {company.email}
      </a>
    ),
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a Conversation."
        description="Discuss your organization’s challenges, priorities and opportunities for transformation with Idexa."
      />

      <section
        className="border-b border-border py-4 sm:py-5"
        aria-labelledby="contact-section"
      >
        <Container>
          <SectionHeading
            id="contact-section"
            number="01"
            eyebrow="Get in Touch"
            title="Contact Idexa"
          />

          <dl className="mt-3 grid border-t border-border lg:grid-cols-3">
            {contactDetails.map((item, index) => (
              <div
                key={item.label}
                className={`py-3 ${
                  index < contactDetails.length - 1
                    ? "border-b border-border lg:border-b-0"
                    : ""
                } lg:border-r lg:border-border lg:px-5 lg:first:pl-0 lg:last:border-r-0`}
              >
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-foreground-subtle">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[0.9375rem] leading-snug text-foreground-muted">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground-muted">
            Management consulting focused on organizational transformation,
            implementation and measurable performance improvement.
          </p>

          <div className="mt-5 border-t border-border pt-5 sm:mt-6 sm:pt-6">
            <ContactForm />
          </div>
        </Container>
      </section>

      <CTA href="#contact-form" />
    </>
  );
}
