export type CaseStudyEntry = {
  id: string;
  number: string;
  title: string;
  location?: string;
  summary: string;
};

export const caseStudyEntries: CaseStudyEntry[] = [
  {
    id: "healthcare-woodland-hills",
    number: "01",
    title: "Healthcare consulting client",
    location: "Woodland Hills, California",
    summary: "Management consulting engagement.",
  },
  {
    id: "home-comfort-retailer",
    number: "02",
    title: "Home-comfort retailer",
    location: "Reseda, California",
    summary: "Management consulting engagement.",
  },
  {
    id: "us-ongoing",
    number: "03",
    title: "Ongoing management optimization",
    location: "U.S. client",
    summary: "Ongoing management optimization.",
  },
];
