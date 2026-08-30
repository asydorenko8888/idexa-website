import type { EngagementStage, MethodologyLevel } from "@/types";

export const methodologyLevels: MethodologyLevel[] = [
  {
    number: "01",
    title: "Organizational Transformation",
    description:
      "Structure, processes, governance and change-management architecture.",
    focus: [
      "structure",
      "process",
      "governance",
      "change-management architecture",
    ],
  },
  {
    number: "02",
    title: "Digital & HR Transformation",
    description:
      "Technology adoption, workforce capability and adaptive organizational governance.",
    focus: [
      "technology adoption",
      "workforce digital competence",
      "HR transformation",
      "adaptive organizational governance",
    ],
  },
  {
    number: "03",
    title: "Cross-Cultural Professional Integration",
    description:
      "Building effective teams across cultural and institutional backgrounds.",
    focus: [
      "integrating professionals from differing cultural, institutional and professional backgrounds into cohesive teams",
    ],
  },
  {
    number: "04",
    title: "Strategic Partnership & B2B Excellence",
    description:
      "Corporate account management, CRM discipline and sustainable B2B partnerships.",
    focus: [
      "corporate account management",
      "CRM discipline",
      "SLA compliance",
      "cross-functional coordination",
      "long-term B2B partnerships",
    ],
  },
];

export const engagementStages: EngagementStage[] = [
  {
    number: "01",
    title: "Assess",
    description:
      "Structured evaluation of organizational, HR, digital and partnership functions.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "A tailored transformation roadmap with defined objectives, milestones and priorities.",
  },
  {
    number: "03",
    title: "Implement",
    description:
      "Hands-on implementation alongside leadership and staff.",
  },
  {
    number: "04",
    title: "Measure",
    description:
      "Evaluation of outcomes against defined efficiency and quality indicators.",
  },
];
