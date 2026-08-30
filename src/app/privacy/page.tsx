import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { LegalList, LegalSection } from "@/components/shared/LegalSection";
import { company } from "@/data/company";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Idexa Inc. — how we collect, use and protect information submitted through this website.",
  path: "/privacy",
});

const lastUpdated = "August 29, 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`This Privacy Policy describes how ${company.legalName} collects, uses and protects information when you visit this website or contact us.`}
      />

      <section className="border-b border-border py-5 sm:py-6">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm text-foreground-subtle">
              Last updated: {lastUpdated}
            </p>

            <LegalSection title="Overview" className="mt-2 border-t-0 pt-0">
              <p>
                {company.legalName} (&ldquo;Idexa,&rdquo; &ldquo;we,&rdquo;
                &ldquo;us&rdquo; or &ldquo;our&rdquo;) operates this website
                from {company.location}. This Privacy Policy applies to
                information collected through the website and related contact
                channels.
              </p>
            </LegalSection>

            <LegalSection title="Information We Collect">
              <p>We may collect the following types of information:</p>
              <LegalList
                items={[
                  "Contact form information — such as your name, email address, company or organization, subject line and message when you submit an inquiry.",
                  "Technical information — such as browser type, device type, operating system, IP address, referring pages and general usage data collected through standard server logs or analytics tools.",
                  "Communications — information you provide when you email us directly or otherwise contact Idexa.",
                ]}
              />
            </LegalSection>

            <LegalSection title="How We Use Information">
              <p>We may use collected information to:</p>
              <LegalList
                items={[
                  "Respond to inquiries and communicate with you about our services.",
                  "Operate, maintain and improve this website.",
                  "Understand how visitors use the website and monitor performance.",
                  "Protect the security and integrity of the website.",
                  "Comply with applicable legal obligations.",
                ]}
              />
              <p>
                We do not sell personal information collected through this
                website.
              </p>
            </LegalSection>

            <LegalSection title="Service Providers">
              <p>
                We may use third-party service providers to help operate this
                website, process contact form submissions, host content or
                provide analytics. These providers may process information on
                our behalf and are expected to handle information in accordance
                with applicable privacy requirements and contractual safeguards.
              </p>
            </LegalSection>

            <LegalSection title="Cookies and Analytics">
              <p>
                This website may use cookies or similar technologies to support
                basic functionality, remember preferences or understand how the
                site is used. Analytics tools may collect aggregated or
                de-identified usage information.
              </p>
              <p>
                You can adjust browser settings to limit or disable cookies.
                Some website features may not function properly if cookies are
                disabled.
              </p>
            </LegalSection>

            <LegalSection title="Data Security">
              <p>
                We take reasonable administrative, technical and organizational
                measures designed to protect information against unauthorized
                access, loss, misuse or alteration. No method of transmission
                over the internet or electronic storage is completely secure.
              </p>
            </LegalSection>

            <LegalSection title="Data Retention">
              <p>
                We retain information for as long as reasonably necessary to
                respond to inquiries, maintain business records, comply with
                legal obligations and support the purposes described in this
                policy. Retention periods may vary depending on the type of
                information and how it is used.
              </p>
            </LegalSection>

            <LegalSection title="Your Privacy Rights">
              <p>
                Depending on your location, you may have rights regarding your
                personal information, including rights to request access,
                correction or deletion of certain information, or to opt out of
                particular uses where applicable law provides such rights.
              </p>
              <p>
                California residents may have additional rights under applicable
                state privacy laws. To exercise privacy rights or submit a
                request, contact us using the information below.
              </p>
            </LegalSection>

            <LegalSection title="Third-Party Links">
              <p>
                This website may contain links to third-party websites or
                publications. Idexa is not responsible for the privacy
                practices or content of third-party sites. We encourage you to
                review the privacy policies of any third-party sites you visit.
              </p>
            </LegalSection>

            <LegalSection title="Policy Updates">
              <p>
                We may update this Privacy Policy from time to time. The
                &ldquo;Last updated&rdquo; date at the top of this page
                indicates when the policy was most recently revised. Continued
                use of the website after changes are posted constitutes
                acceptance of the updated policy.
              </p>
            </LegalSection>

            <LegalSection title="Contact Us">
              <p>
                If you have questions about this Privacy Policy or our privacy
                practices, contact:
              </p>
              <p>
                {company.legalName}
                <br />
                {company.location}
                <br />
                <a
                  href={`mailto:${company.email}`}
                  className="text-accent underline-offset-4 hover:underline"
                >
                  {company.email}
                </a>
              </p>
            </LegalSection>
          </div>
        </Container>
      </section>
    </>
  );
}
