const API_URL = process.env.NEXT_PUBLIC_API_URL;

/** Job shape used by the careers pages (open roles list + job detail page). */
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

/** Raw career document as returned by the backend (Payload "careers" collection). */
interface CareerDoc {
  slug: string;
  title: string;
  jobdescription?: string;
  department?: string;
  location?: string;
  workMode?: string;
  employmentType?: string;
  experience?: string;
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

function toJob(doc: CareerDoc): Job {
  const description = doc.jobdescription ?? "";
  const department = doc.department ?? "";

  return {
    slug: doc.slug,
    title: doc.title,
    summary: description,
    team: department,
    department,
    location: doc.location ?? "",
    workMode: WORK_MODE_LABELS[doc.workMode ?? ""] ?? doc.workMode ?? "",
    employmentType:
      EMPLOYMENT_TYPE_LABELS[doc.employmentType ?? ""] ?? doc.employmentType ?? "",
    experienceLevel: doc.experience ?? "",
    description,
    about: doc.aboutRole ?? "",
    responsibilities: items(doc.responsibilities),
    requirements: items(doc.requirements),
    niceToHave: items(doc.niceToHave),
  };
}

/** All published job openings. */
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
      message: error instanceof Error ? error.message : "Internal server error.",
      data: [] as Job[],
    };
  }
};

/** Field names the backend apply endpoint reads (careers.controller.ts → applyForCareer). */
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

/** Submit an application for one job opening (multipart/form-data). */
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
    // no Content-Type header: the browser sets the multipart boundary itself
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
        error instanceof Error ? error.message : "Failed to submit application.",
    };
  }
};

/** One published job opening, or null if it doesn't exist / isn't published. */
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
