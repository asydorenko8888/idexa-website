export type NavItem = {
  label: string;
  href: string;
};

export type MethodologyLevel = {
  number: string;
  title: string;
  description: string;
  focus?: string[];
};

export type EngagementStage = {
  number: string;
  title: string;
  description: string;
};

export type CaseStudy = {
  id: string;
  title: string;
  location?: string;
  summary: string;
  context?: string;
  challenge?: string;
  scope?: string;
  approach?: string;
};

export type Publication = {
  id: string;
  year: number;
  title: string;
  venue: string;
  doi?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  abstractId?: string;
  url?: string;
  status?: "published" | "available" | "in_press";
};

export type InsightCategory =
  | "Organizational Transformation"
  | "Leadership"
  | "Digital Transformation"
  | "Digital HR"
  | "HR"
  | "Client Management"
  | "Cross-Cultural Management"
  | "B2B Strategy";

export type InsightMeta = {
  slug: string;
  title: string;
  description: string;
  category: InsightCategory;
  date?: string;
  sourceUrl?: string;
  draft?: boolean;
  sample?: boolean;
  readingTime?: string;
};
