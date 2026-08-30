import type { MetadataRoute } from "next";
import { company } from "@/data/company";
import { getAllInsights } from "@/lib/insights";

const routes = [
  "/",
  "/methodology",
  "/services",
  "/case-studies",
  "/research",
  "/about",
  "/insights",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const insightRoutes = getAllInsights()
    .filter((insight) => !insight.sample)
    .map((insight) => `/insights/${insight.slug}`);

  return [...routes, ...insightRoutes].map((path) => ({
    url: `${company.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
