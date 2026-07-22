export type ExternalLinks = {
  github: string | null;
  instagram: string | null;
  linkedin: string | null;
  discord: string | null;
  publicCalendar: string | null;
  membershipForm: string | null;
  email: string | null;
  newsletter: string | null;
};

export type Project = {
  title: string;
  slug: string;
  status: string;
  summary: string;
  description: string;
  researchQuestion: string;
  objective: string;
  category: string[];
  lead: string | null;
  contributors: string[];
  methods: string[];
  data: string | null;
  timeline: string | null;
  milestones: string[];
  repository: string | null;
  report: string | null;
  presentation: string | null;
  notebook: string | null;
  results: string;
  limitations: string[];
  nextSteps: string[];
  skills: string[];
  featured: boolean;
  dateCreated: string | null;
  dateUpdated: string | null;
};

export type Event = {
  title: string;
  slug: string;
  description: string;
  eventType: string;
  startDate: string | null;
  endDate: string | null;
  startTime: string | null;
  endTime: string | null;
  location: string | null;
  onlineLink: string | null;
  registrationLink: string | null;
  calendarLink: string | null;
  organizer: string | null;
  capacity: number | null;
  status: string;
  featured: boolean;
  provisional: boolean;
};

