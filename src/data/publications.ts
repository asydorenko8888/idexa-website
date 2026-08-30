import type { Publication } from "@/types";

export const publications: Publication[] = [
  {
    id: "internauka-2024",
    year: 2024,
    title:
      "Organizational Change Management in Transitional Economies: Administrative Leadership Strategies for Sustainable Institutional Transformation",
    venue: "Internauka",
    doi: "10.25313/2520-2057-2024-4",
    url: "https://www.inter-nauka.com/issues/2024/4/12039",
    status: "published",
  },
  {
    id: "science-online-2025",
    year: 2025,
    title:
      "Digital Transformation of Human Resource Management in Organizations: Strategies for Artificial Intelligence Integration and Talent Development Challenges in Transitional Economies",
    venue: "Science Online",
    doi: "10.25313/2524-2695-2025-10-06-38",
    url: "https://nauka-online.com/ru/publications/economy/2025/10/06-38/",
    status: "published",
  },
  {
    id: "ssrn-2026",
    year: 2026,
    title: "Where Organizational Change Actually Lives",
    venue: "SSRN",
    pages: "15 pages",
    abstractId: "7314383",
    url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7314383",
    status: "available",
  },
  {
    id: "ejems-2026",
    year: 2026,
    title:
      "Strategic Client Relationship Management in the B2B Telecommunications Sector: A Framework for Sustainable Corporate Partnerships",
    venue: "European Journal of Economics and Management Sciences",
    doi: "10.29013/EJEMS-26-2-40-43",
    url: "https://doi.org/10.29013/EJEMS-26-2-40-43",
    status: "published",
  },
  {
    id: "ijbm-2026",
    year: 2026,
    title:
      "Administrative Leadership and Organizational Change in Transitional Economies",
    venue: "International Journal of Business and Management",
    volume: "21",
    issue: "4",
    status: "in_press",
  },
];

/** Featured subset for homepage research section */
export const featuredPublications = publications.filter((p) =>
  ["internauka-2024", "science-online-2025", "ejems-2026"].includes(p.id),
);
