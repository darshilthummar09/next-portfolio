import type { IClientProject } from "@/interfaces";

// This repository is public. Do not name a client here, in comments or in commit
// messages, until they have agreed in writing. Once they have, update `title` and
// `client` and set `publicUrl`; the slug can stay the same.
const clientProjects: IClientProject[] = [
  {
    slug: "iot-asset-management-platform",
    title: "IoT Asset Management Platform – Australian Client",
    client: "Australian commercial equipment manufacturer (name withheld)",
    employer: "Codewinglet Pvt. Ltd.",
    role: "Software Development Engineer II",
    engagement: "Team project",
    summary:
      "A web platform for monitoring connected commercial equipment, with usage analytics, maintenance tracking and operational reporting. As part of the Codewinglet team, I moved legacy PHP modules to React.js and worked on access control, API integration and data exports.",
    overview:
      "The platform gives operators one place to monitor IoT-connected equipment, see how it is used, track maintenance and produce operational reports. I worked on it as part of the Codewinglet team, across the React.js migration, API integration, access control and data exports.",
    responsibilities: [
      "Migrated legacy PHP CodeIgniter modules to React.js.",
      "Developed reusable UI components and responsive interfaces.",
      "Integrated REST APIs and improved application performance.",
      "Implemented role-based access control and refresh-token authentication.",
      "Improved the reliability of large data exports through background processing.",
    ],
    challenges: [
      {
        title: "Moving legacy modules to React",
        problem:
          "A migration has to carry existing behaviour across to a different rendering model, not just redraw the screens.",
        contribution:
          "I migrated PHP CodeIgniter modules to React.js. I also developed reusable, responsive UI components and integrated REST APIs.",
      },
      {
        title: "Controlling access and sessions",
        problem:
          "People with different responsibilities need different permissions, and short-lived access tokens should not mean constant sign-ins.",
        contribution:
          "I implemented role-based access control, and refresh-token authentication to renew sessions.",
      },
      {
        title: "Making large exports dependable",
        problem:
          "A large export can take longer than a single web request should stay open, which makes it prone to failing partway.",
        contribution:
          "I improved export reliability by moving the work into background processing.",
      },
    ],
    tags: ["React.js", "JavaScript", "PHP CodeIgniter", "REST APIs", "AWS", "Git"],
  },
];

export const getClientProject = (slug: string) =>
  clientProjects.find((project) => project.slug === slug);

export default clientProjects;
