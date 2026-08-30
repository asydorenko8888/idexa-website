export const company = {
  legalName: "Idexa Inc.",
  brandName: "Idexa",
  location: "California, United States",
  locationShort: "California, USA",
  email: "info@idexainc.com",
  positioning: "Organizational Transformation & Management Consulting",
  methodologyName: "Methodology of System-Wide Organizational Leadership",
  methodologyAbbr: "MSOL",
  description:
    "Idexa is a California management consulting firm focused on organizational transformation. The firm provides advisory and implementation services using the proprietary Methodology of System-Wide Organizational Leadership (MSOL).",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.idexainc.com",
} as const;

export const founder = {
  name: "Viktoriya Sydoruk",
  title: "Founder & CEO",
  linkedIn: "",
  googleScholar: "",
  profile: [
    "12+ years of experience in business administration and organizational management",
    "Corporate experience including Vodafone Ukraine",
    "Two master’s degrees: Administrative Management and Design",
    "Professional and academic work in organizational transformation, management, digital HR and B2B strategy",
    "Leader of Ukraine award, 2023",
    "Achievement of the Year award, 2023",
    "Jury member, Ukrainian Business Award, 2025",
  ],
} as const;

export const mediaMentions = [
  "California Business Journal",
  "Dziennik Publiczny",
] as const;
