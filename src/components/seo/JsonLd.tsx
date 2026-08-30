import { company, founder } from "@/data/company";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    name: company.legalName,
    alternateName: company.brandName,
    url: company.url,
    email: company.email,
    description: company.description,
    serviceType: "Management Consulting",
    address: {
      "@type": "PostalAddress",
      addressRegion: "CA",
      addressCountry: "US",
    },
    founder: {
      "@type": "Person",
      name: founder.name,
      jobTitle: founder.title,
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    knowsAbout: [
      "Management consulting",
      "Organizational transformation",
      "Change management",
      "Digital transformation",
      "HR transformation",
      "B2B strategy",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebSiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: company.brandName,
    alternateName: company.legalName,
    url: company.url,
    description: company.description,
    publisher: {
      "@type": "Organization",
      name: company.legalName,
      url: company.url,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.title,
    worksFor: {
      "@type": "Organization",
      name: company.legalName,
    },
    description: founder.profile.join(". "),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
