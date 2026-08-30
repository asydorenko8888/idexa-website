import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { LegalList, LegalSection } from "@/components/shared/LegalSection";
import { company } from "@/data/company";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Terms of Use",
  description:
    "Terms of Use for the Idexa Inc. website — conditions governing access to and use of this site.",
  path: "/terms",
});

const lastUpdated = "August 29, 2026";

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        description={`These Terms of Use govern your access to and use of the ${company.legalName} website.`}
      />

      <section className="border-b border-border py-5 sm:py-6">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm text-foreground-subtle">
              Last updated: {lastUpdated}
            </p>

            <LegalSection title="Acceptance of Terms" className="mt-2 border-t-0 pt-0">
              <p>
                By accessing or using this website, you agree to these Terms of
                Use. If you do not agree, please do not use the website.
              </p>
            </LegalSection>

            <LegalSection title="Informational Purpose">
              <p>
                This website provides general information about {company.brandName}
                , its consulting services, methodology and related content. The
                information on this website is provided for informational
                purposes only and may be updated or changed at any time without
                notice.
              </p>
            </LegalSection>

            <LegalSection title="No Professional Relationship">
              <p>
                Use of this website, submission of a contact form or
                communication with Idexa through the website does not create a
                consulting, advisory, fiduciary or contractual relationship
                between you and Idexa. Any engagement for professional services
                requires a separate written agreement.
              </p>
            </LegalSection>

            <LegalSection title="Intellectual Property">
              <p>
                The website and its content — including text, graphics, logos,
                layout, methodology descriptions and other materials — are
                owned by or licensed to {company.legalName} and are protected
                by applicable intellectual property laws. You may not copy,
                reproduce, distribute, modify or create derivative works from
                website content without prior written permission, except as
                permitted by law.
              </p>
            </LegalSection>

            <LegalSection title="Permitted Use">
              <p>You may use this website for lawful purposes, including to:</p>
              <LegalList
                items={[
                  "Learn about Idexa and its services.",
                  "Submit legitimate inquiries through the contact form.",
                  "Access publicly available content for personal or internal business reference.",
                ]}
              />
            </LegalSection>

            <LegalSection title="Prohibited Use">
              <p>You agree not to:</p>
              <LegalList
                items={[
                  "Use the website in any way that violates applicable law or regulation.",
                  "Attempt to gain unauthorized access to the website, its systems or related networks.",
                  "Interfere with the proper operation or security of the website.",
                  "Transmit malware, spam or other harmful or disruptive content.",
                  "Misrepresent your identity or affiliation when contacting Idexa.",
                  "Use website content for commercial redistribution without authorization.",
                ]}
              />
            </LegalSection>

            <LegalSection title="Third-Party Links">
              <p>
                This website may include links to third-party websites or
                resources. Idexa does not control and is not responsible for the
                content, policies or practices of third-party sites. Access to
                third-party links is at your own risk.
              </p>
            </LegalSection>

            <LegalSection title="Disclaimers">
              <p>
                This website and its content are provided on an &ldquo;as
                is&rdquo; and &ldquo;as available&rdquo; basis. To the fullest
                extent permitted by law, Idexa disclaims all warranties, express
                or implied, including warranties of merchantability, fitness for
                a particular purpose and non-infringement.
              </p>
              <p>
                Idexa does not warrant that the website will be uninterrupted,
                error-free or free of harmful components, or that information on
                the website is complete, current or suitable for any particular
                purpose.
              </p>
            </LegalSection>

            <LegalSection title="Limitation of Liability">
              <p>
                To the fullest extent permitted by law, {company.legalName} and
                its officers, directors, employees and agents will not be liable
                for any indirect, incidental, special, consequential or punitive
                damages arising out of or related to your use of, or inability
                to use, this website, even if advised of the possibility of such
                damages.
              </p>
              <p>
                In jurisdictions that do not allow certain limitations of
                liability, our liability will be limited to the maximum extent
                permitted by law.
              </p>
            </LegalSection>

            <LegalSection title="Governing Law">
              <p>
                These Terms of Use are governed by the laws of the State of
                California, United States, without regard to conflict of law
                principles. Any dispute arising from these terms or use of the
                website shall be subject to the exclusive jurisdiction of the
                courts located in California, except where applicable law
                requires otherwise.
              </p>
            </LegalSection>

            <LegalSection title="Changes to These Terms">
              <p>
                We may revise these Terms of Use at any time by posting an
                updated version on this page. The &ldquo;Last updated&rdquo;
                date indicates when the terms were most recently revised.
                Continued use of the website after changes are posted constitutes
                acceptance of the updated terms.
              </p>
            </LegalSection>

            <LegalSection title="Contact Us">
              <p>
                If you have questions about these Terms of Use, contact:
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
