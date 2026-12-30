const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface Job {
  slug: string;
  title: string;
  summary: string;
  team: string;
  department: string;
  location: string;
  workMode: string;
  employmentType: string;
  experienceLevel: string;
  postedAt: string;
  description: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
}

interface CareerDoc {
  slug: string;
  title: string;
  jobdescription?: string;
  department?: string;
  location?: string;
  workMode?: string;
  employmentType?: string;
  experience?: string;
  createdAt?: string;
  aboutRole?: string;
  responsibilities?: { item: string }[];
  requirements?: { item: string }[];
  niceToHave?: { item: string }[];
}

const WORK_MODE_LABELS: Record<string, string> = {
  onsite: "On-site",
  remote: "Remote",
  hybrid: "Hybrid",
};

const EMPLOYMENT_TYPE_LABELS: Record<string, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  contract: "Contract",
  internship: "Internship",
};

const items = (list?: { item: string }[]) =>
  (list ?? []).map((entry) => entry.item).filter(Boolean);

// CMS text is typed by hand: "Bengaluru " and "Bengaluru" must be the same value
const clean = (value?: string) => (value ?? "").trim().replace(/\s+/g, " ");

function toJob(doc: CareerDoc): Job {
  const description = doc.jobdescription ?? "";
  const department = clean(doc.department);

  return {
    slug: doc.slug,
    title: clean(doc.title),
    summary: description,
    team: department,
    department,
    location: clean(doc.location),
    workMode: WORK_MODE_LABELS[doc.workMode ?? ""] ?? doc.workMode ?? "",
    employmentType:
      EMPLOYMENT_TYPE_LABELS[doc.employmentType ?? ""] ??
      doc.employmentType ??
      "",
    experienceLevel: doc.experience ?? "",
    postedAt: doc.createdAt ?? "",
    description,
    about: doc.aboutRole ?? "",
    responsibilities: items(doc.responsibilities),
    requirements: items(doc.requirements),
    niceToHave: items(doc.niceToHave),
  };
}

export const getJobs = async () => {
  try {
    const response = await fetch(`${API_URL}/api/careers/get-all`, {
      method: "GET",
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to fetch job openings.",
        data: [] as Job[],
      };
    }

    return {
      status: response.status,
      message: result.message || "Job openings fetched successfully.",
      data: ((result.data || []) as CareerDoc[]).map(toJob),
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
      data: [] as Job[],
    };
  }
};

export interface JobApplicationPayload {
  fullname: string;
  email: string;
  phonenumber: string;
  experience: string;
  currentCtc: string;
  expectedCtc: string;
  noticePeriod: string;
  address: string;
  consent: boolean;
  turnstileToken: string;
  file: File;
}

// apply for job
export const applyForJob = async (
  slug: string,
  payload: JobApplicationPayload,
): Promise<{ status: number; success: boolean; message: string }> => {
  const formData = new FormData();
  formData.append("fullname", payload.fullname.trim());
  formData.append("email", payload.email.trim());
  formData.append("phonenumber", payload.phonenumber.trim());
  formData.append("experience", payload.experience.trim());
  formData.append("currentCtc", payload.currentCtc.trim());
  formData.append("expectedCtc", payload.expectedCtc.trim());
  formData.append("noticePeriod", payload.noticePeriod.trim());
  formData.append("address", payload.address.trim());
  formData.append("consent", String(payload.consent));
  formData.append("turnstileToken", payload.turnstileToken);
  formData.append("file", payload.file);

  try {
    const response = await fetch(
      `${API_URL}/api/careers/slug/${encodeURIComponent(slug)}/apply`,
      { method: "POST", body: formData },
    );

    const result = await response.json().catch(() => ({}));

    return {
      status: response.status,
      success: response.ok && result.success !== false,
      message:
        result.message ||
        (response.ok
          ? "Your application has been submitted successfully."
          : "Failed to submit application."),
    };
  } catch (error: unknown) {
    return {
      status: 500,
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to submit application.",
    };
  }
};

// this is for fetch particular job details
export const getJobBySlug = async (slug: string): Promise<Job | null> => {
  try {
    const response = await fetch(
      `${API_URL}/api/careers/slug/${encodeURIComponent(slug)}`,
      { method: "GET", cache: "no-store" },
    );

    if (!response.ok) return null;

    const result = await response.json();
    return result.data ? toJob(result.data as CareerDoc) : null;
  } catch {
    return null;
  }
};
