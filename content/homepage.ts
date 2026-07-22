export const pillars = [
  {
    number: "01",
    title: "Education",
    description:
      "Research methods, technical foundations, workshops, competition preparation, and structured onboarding.",
  },
  {
    number: "02",
    title: "Internals",
    description:
      "Project teams, models, papers, repositories, documentation, and reproducible research execution.",
  },
  {
    number: "03",
    title: "Externals",
    description:
      "Events, recruitment, partnerships, university outreach, public communication, and collaboration.",
  },
] as const;

export const priorities = [
  "Establish reproducible project workflows",
  "Build technical onboarding resources",
  "Advance Project Alpha analysis and documentation",
  "Develop clear collaboration pathways",
] as const;

export const researchAreas = [
  "Mathematics",
  "Statistics",
  "Computer science",
  "Machine learning",
  "Economics",
  "Econometrics",
  "Quantitative finance",
  "Data science",
  "Operations research",
  "Applied research",
] as const;

export const educationSteps = [
  { number: "01", title: "Learn", copy: "Understand the research workflow." },
  { number: "02", title: "Build", copy: "Develop technical foundations." },
  { number: "03", title: "Contribute", copy: "Join collaborative project work." },
  { number: "04", title: "Publish", copy: "Document and present the evidence." },
] as const;

export const collaborationAudiences = [
  {
    title: "Faculty",
    copy: "Discuss project guidance, methodological support, or research collaboration.",
  },
  {
    title: "Student organizations",
    copy: "Develop workshops, research exchanges, or interdisciplinary programming.",
  },
  {
    title: "Universities",
    copy: "Connect student research communities across institutions.",
  },
  {
    title: "Industry",
    copy: "Explore technically grounded events, challenges, or responsible project support.",
  },
] as const;

