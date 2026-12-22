// Static job data for the careers pages.
// TODO: replace getAllJobs / getJobBySlug with API calls when the backend is ready,
// e.g. fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/careers/get-all`).

export interface Job {
  slug: string;
  title: string;
  /** Short text shown in the open roles list */
  summary: string;
  team: string;
  department: string;
  location: string;
  workMode: string;
  employmentType: string;
  experienceLevel: string;
  description: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
}

export const jobs: Job[] = [
  {
    slug: "red-team-operator-fresher",
    title: "Red Team Operator (Fresher)",
    summary:
      "The role involves joining an offensive security team to simulate real-world cyberattacks and identify vulnerabilities in systems before malicious actors exploit them....",
    team: "Security Consultant",
    department: "Red Teaming",
    location: "Pune, India",
    workMode: "On-site",
    employmentType: "Full-time",
    experienceLevel: "Entry level (Fresher)",
    description:
      "The role involves joining an offensive security team to simulate real-world cyberattacks and identify vulnerabilities in systems before malicious actors exploit them.",
    about:
      "Start your cybersecurity career alongside experienced consultants. You'll support authorised security assessments, learn how the team documents findings, and help clients understand what to fix and why.",
    responsibilities: [
      "Support the planning and documentation of authorised security assessments.",
      "Keep clear records of observations and evidence for the consulting team.",
      "Help turn findings into practical recommendations that clients can act on.",
    ],
    requirements: [
      "Foundational knowledge of networks, operating systems, and web security.",
      "Comfort working with Linux and explaining technical concepts clearly.",
      "Care with confidential information and respect for agreed assessment scope.",
    ],
    niceToHave: [
      "Cybersecurity coursework, practice labs, or projects you can talk through.",
      "Basic Python or Bash skills for routine tasks.",
    ],
  },
];

export async function getAllJobs(): Promise<Job[]> {
  return jobs;
}

export async function getJobBySlug(slug: string): Promise<Job | undefined> {
  return jobs.find((job) => job.slug === slug);
}
