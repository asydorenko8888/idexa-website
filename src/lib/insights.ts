import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { InsightCategory, InsightMeta } from "@/types";

const insightsDirectory = path.join(process.cwd(), "src/content/insights");

export type Insight = InsightMeta & {
  content: string;
};

const insightCategories: InsightCategory[] = [
  "Organizational Transformation",
  "Leadership",
  "Digital Transformation",
  "HR",
  "Cross-Cultural Management",
  "B2B Strategy",
];

function isInsightCategory(value: unknown): value is InsightCategory {
  return (
    typeof value === "string" &&
    insightCategories.includes(value as InsightCategory)
  );
}

function parseInsightFile(filename: string): Insight | null {
  const slug = filename.replace(/\.(md|mdx)$/, "");
  const filePath = path.join(insightsDirectory, filename);
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);

  if (!data.title || !data.description || !data.category || !data.date) {
    return null;
  }

  if (!isInsightCategory(data.category)) {
    return null;
  }

  return {
    slug,
    title: String(data.title),
    description: String(data.description),
    category: data.category,
    date: String(data.date),
    draft: Boolean(data.draft),
    sample: Boolean(data.sample),
    readingTime: data.readingTime ? String(data.readingTime) : undefined,
    content,
  };
}

function getInsightFilenames(): string[] {
  if (!fs.existsSync(insightsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(insightsDirectory)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"));
}

function toInsightMeta(insight: Insight): InsightMeta {
  return {
    slug: insight.slug,
    title: insight.title,
    description: insight.description,
    category: insight.category,
    date: insight.date,
    draft: insight.draft,
    sample: insight.sample,
    readingTime: insight.readingTime,
  };
}

export function getAllInsights(includeDrafts = false): InsightMeta[] {
  return getInsightFilenames()
    .map((filename) => parseInsightFile(filename))
    .filter((insight): insight is Insight => insight !== null)
    .filter((insight) => includeDrafts || !insight.draft)
    .map(toInsightMeta)
    .sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
}

export function getInsightBySlug(
  slug: string,
  includeDrafts = false,
): Insight | null {
  const filename = getInsightFilenames().find(
    (file) => file.replace(/\.(md|mdx)$/, "") === slug,
  );

  if (!filename) {
    return null;
  }

  const insight = parseInsightFile(filename);

  if (!insight || (!includeDrafts && insight.draft)) {
    return null;
  }

  return insight;
}

export function getInsightSlugs(includeDrafts = false): string[] {
  return getAllInsights(includeDrafts).map((insight) => insight.slug);
}

export function formatInsightDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
