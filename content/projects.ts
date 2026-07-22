import type { Project } from "./types";

export const projects: Project[] = [
  {
    title: "Project Alpha",
    slug: "project-alpha",
    status: "Data analysis underway",
    summary: "Signal extraction and short-horizon market forecasting.",
    description:
      "QRS's first major collaborative research project is establishing a transparent, reproducible workflow for testing a focused forecasting question.",
    researchQuestion:
      "Can historical quantitative information help forecast market gain or loss approximately five trading days ahead using a simple multivariate regression framework?",
    objective:
      "Evaluate the research question with clear assumptions, reproducible analysis, honest limitations, and no claims before testing is complete.",
    category: ["Internals", "Quantitative finance", "Applied research"],
    lead: null,
    contributors: [],
    methods: [
      "Signal extraction",
      "Multivariate regression",
      "Validation planning",
    ],
    data: null,
    timeline: null,
    milestones: [
      "Define the research protocol",
      "Prepare and document the data",
      "Test the baseline model",
      "Report results and limitations",
    ],
    repository: null,
    report: null,
    presentation: null,
    notebook: null,
    results: "Results pending",
    limitations: ["Final limitations will be documented after testing."],
    nextSteps: [
      "Complete data preparation",
      "Run baseline testing",
      "Publish the methodology and limitations",
    ],
    skills: ["Statistics", "Python", "Research documentation"],
    featured: true,
    dateCreated: null,
    dateUpdated: null,
  },
];

export const featuredProject = projects.find((project) => project.featured)!;

