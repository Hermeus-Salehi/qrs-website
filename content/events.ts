import type { Event } from "./types";

export const events: Event[] = [
  {
    title: "QRS research orientation",
    slug: "qrs-research-orientation",
    description:
      "A planned introduction to QRS research workflows, contributor expectations, technical onboarding, and project participation.",
    eventType: "Member onboarding",
    startDate: null,
    endDate: null,
    startTime: null,
    endTime: null,
    location: null,
    onlineLink: null,
    registrationLink: null,
    calendarLink: null,
    organizer: null,
    capacity: null,
    status: "Programming in development",
    featured: true,
    provisional: true,
  },
];

export const featuredEvent = events.find((event) => event.featured)!;

