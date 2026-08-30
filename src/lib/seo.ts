import type { Metadata } from "next";
import { company } from "@/data/company";

const siteName = company.brandName;

export function createMetadata({
  title,
  description,
  path = "/",
  noIndex = false,
}: {
  title?: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const pageTitle = title ? `${title} | ${siteName}` : `${siteName} | ${company.positioning}`;
  const url = `${company.url}${path === "/" ? "" : path}`;

  return {
    metadataBase: new URL(company.url),
    title: pageTitle,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}
