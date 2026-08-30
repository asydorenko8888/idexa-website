import { methodologyLevels } from "@/data/methodology";

export const engagementIncludes = [
  "Diagnostic assessment",
  "Transformation roadmap",
  "Implementation",
  "Measurement",
] as const;

export const services = methodologyLevels.map((level) => ({
  number: level.number,
  title: level.title,
  description: level.description,
  focus: level.focus ?? [],
}));
