"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Icon } from "@iconify/react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { applyForJob } from "../../services/api/careers";

/** Field names match what the backend apply endpoint reads. */
type FormValues = {
  fullname: string;
  email: string;
  phonenumber: string;
  experience: string;
  currentCtc: string;
  expectedCtc: string;
  address: string;
  noticePeriod: string;
  consent: boolean;
  resume: FileList;
};

// keep these in sync with backend/src/controller/careers.controller.ts
const NAME_PATTERN = /^\p{L}[\p{L} .'-]*$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9\s-]{10,15}$/;
const EXPERIENCE_PATTERN = /^\d{1,2}(\.\d{1,2})?$/;
const CTC_PATTERN = /^\d[\d,]{0,14}$/;
const NO_HTML = (value: string) =>
  !/<[^>]*>/.test(value ?? "") || "Invalid input";

const MAX_RESUME_SIZE = 5 * 1024 * 1024;
const RESUME_EXTENSIONS = /\.(pdf|docx?)$/i;
const RESUME_ACCEPT =
  ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const inputClass =
  "w-full rounded-md border border-transparent bg-[#060D1B] px-3.5 py-3 text-sm text-[#D1D1D1] placeholder:text-[#9AA3B2] transition-colors focus:border-[#0F66EA] focus:outline-none";
const labelClass = "mb-2 block text-[13px] font-semibold text-white";
const errorClass = "mt-1.5 text-xs text-[#F87171]";

export default function JobApplicationForm({
  jobTitle,
  jobSlug,
}: {
  jobTitle: string;
  jobSlug: string;
}) {
  const [fileName, setFileName] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef<TurnstileInstance>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ mode: "onChange" });

  const onSubmit = async (data: FormValues) => {
    const file = data.resume?.[0];
    if (!file) return; // already blocked by validation

    if (!turnstileToken) {
      toast.error("Please complete the CAPTCHA verification.");
      return;
    }

    const result = await applyForJob(jobSlug, {
      fullname: data.fullname,
      email: data.email,
      phonenumber: data.phonenumber,
      experience: data.experience,
      currentCtc: data.currentCtc ?? "",
      expectedCtc: data.expectedCtc,
      noticePeriod: data.noticePeriod,
      address: data.address ?? "",
      consent: data.consent,
      turnstileToken,
      file,
    });

    // a Turnstile token can be used only once, so always get a fresh one
    setTurnstileToken("");
    turnstileRef.current?.reset();

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    reset();
    setFileName("");
  };

  return (
    <section
      id="apply"
      className="scroll-mt-24 rounded-2xl bg-[#0F172B] p-6 sm:p-8 lg:px-7 lg:py-9 xl:px-8"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[250px_minmax(0,1fr)]">
        {/* left intro */}
        <div>
          <p className="sectionheading text-xs font-semibold tracking-[0.14em] text-[#0FEADB]">
            APPLICATION
          </p>
          <h2 className="mt-2 text-2xl! leading-[34px]! text-white sm:text-[28px]! sm:leading-[38px]!">
            Apply for this role
          </h2>
          <p className="mt-3 text-sm leading-[22px] text-[#C9CED6]">
            Tell us about yourself and attach your resume to apply for the{" "}
            {jobTitle} role.
          </p>
        </div>

        {/* form */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <p className="mb-4 text-xs text-[#D9D9D9]">* Required fields</p>

          <div className="grid grid-cols-1 gap-x-3.5 gap-y-5 sm:grid-cols-2 sm:gap-y-6">
            {/* full name */}
            <div>
              <label htmlFor="fullname" className={labelClass}>
                Full name *
              </label>
              <input
                id="fullname"
                autoComplete="name"
                maxLength={100}
                placeholder="Enter your full name"
                className={inputClass}
                {...register("fullname", {
                  required: "Full name is required",
                  setValueAs: (v: string) => v?.trim(),
                  maxLength: { value: 100, message: "Max 100 characters" },
                  pattern: {
                    value: NAME_PATTERN,
                    message: "Use letters, spaces, . ' and - only",
                  },
                })}
              />
              {errors.fullname && (
                <p className={errorClass}>{errors.fullname.message}</p>
              )}
            </div>

            {/* email */}
            <div>
              <label htmlFor="email" className={labelClass}>
                Email address *
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="yourname@example.com"
                className={inputClass}
                {...register("email", {
                  required: "Email address is required",
                  setValueAs: (v: string) => v?.trim(),
                  maxLength: { value: 254, message: "Email is too long" },
                  pattern: {
                    value: EMAIL_PATTERN,
                    message: "Enter a valid email address",
                  },
                })}
              />
              {errors.email && (
                <p className={errorClass}>{errors.email.message}</p>
              )}
            </div>

            {/* phone */}
            <div>
              <label htmlFor="phonenumber" className={labelClass}>
                Phone Number *
              </label>
              <input
                id="phonenumber"
                type="tel"
                autoComplete="tel"
                maxLength={15}
                placeholder="+91"
                className={inputClass}
                {...register("phonenumber", {
                  required: "Phone number is required",
                  setValueAs: (v: string) => v?.trim(),
                  pattern: {
                    value: PHONE_PATTERN,
                    message:
                      "Enter 10–15 digits (spaces, - and a leading + allowed)",
                  },
                })}
              />
              {errors.phonenumber && (
                <p className={errorClass}>{errors.phonenumber.message}</p>
              )}
            </div>

            {/* experience */}
            <div>
              <label htmlFor="experience" className={labelClass}>
                Years of experience *
              </label>
              <input
                id="experience"
                inputMode="decimal"
                maxLength={5}
                placeholder="e.g. 0 for fresher, 2, or 3.5"
                className={inputClass}
                {...register("experience", {
                  required: "Years of experience is required",
                  setValueAs: (v: string) => v?.trim(),
                  pattern: {
                    value: EXPERIENCE_PATTERN,
                    message: "Enter a number, e.g. 0, 2 or 3.5",
                  },
                })}
              />
              {errors.experience && (
                <p className={errorClass}>{errors.experience.message}</p>
              )}
            </div>

            {/* current salary */}
            <div>
              <label htmlFor="currentCtc" className={labelClass}>
                Current salary (optional)
              </label>
              <input
                id="currentCtc"
                inputMode="numeric"
                maxLength={15}
                placeholder="Enter annual CTC in ₹"
                className={inputClass}
                {...register("currentCtc", {
                  setValueAs: (v: string) => v?.trim() ?? "",
                  validate: (v) =>
                    !v || CTC_PATTERN.test(v) || "Enter numbers only",
                })}
              />
              {errors.currentCtc ? (
                <p className={errorClass}>{errors.currentCtc.message}</p>
              ) : (
                <p className="mt-2 text-[11px] text-[#9AA3B2]">
                  Leave blank if not applicable.
                </p>
              )}
            </div>

            {/* expected salary */}
            <div>
              <label htmlFor="expectedCtc" className={labelClass}>
                Expected salary *
              </label>
              <input
                id="expectedCtc"
                inputMode="numeric"
                maxLength={15}
                placeholder="Enter annual CTC in ₹"
                className={inputClass}
                {...register("expectedCtc", {
                  required: "Expected salary is required",
                  setValueAs: (v: string) => v?.trim(),
                  pattern: {
                    value: CTC_PATTERN,
                    message: "Enter numbers only",
                  },
                })}
              />
              {errors.expectedCtc && (
                <p className={errorClass}>{errors.expectedCtc.message}</p>
              )}
            </div>

            {/* address */}
            <div>
              <label htmlFor="address" className={labelClass}>
                Current Address
              </label>
              <input
                id="address"
                autoComplete="street-address"
                maxLength={300}
                placeholder="Enter your current address"
                className={inputClass}
                {...register("address", {
                  setValueAs: (v: string) => v?.trim() ?? "",
                  maxLength: { value: 300, message: "Max 300 characters" },
                  validate: NO_HTML,
                })}
              />
              {errors.address && (
                <p className={errorClass}>{errors.address.message}</p>
              )}
            </div>

            {/* notice period */}
            <div>
              <label htmlFor="noticePeriod" className={labelClass}>
                Notice period *
              </label>
              <input
                id="noticePeriod"
                maxLength={50}
                placeholder="e.g. Immediate, 15 or 30 days"
                className={inputClass}
                {...register("noticePeriod", {
                  required: "Notice period is required",
                  setValueAs: (v: string) => v?.trim(),
                  maxLength: { value: 50, message: "Max 50 characters" },
                  validate: NO_HTML,
                })}
              />
              {errors.noticePeriod && (
                <p className={errorClass}>{errors.noticePeriod.message}</p>
              )}
            </div>

            {/* resume */}
            <div className="sm:col-span-2">
              <span className={labelClass}>Resume *</span>
              <div className="flex flex-wrap items-center gap-3 rounded-md border border-dashed border-white/20 bg-[#060D1B] px-3 py-3 sm:gap-4">
                <label
                  htmlFor="resume"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-white/10 bg-[#0E1729] px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:border-[#0F66EA]"
                >
                  <Icon icon="mdi:arrow-up" className="h-4 w-4" />
                  Choose file
                </label>
                <span className="min-w-0 flex-1 truncate text-xs text-[#9AA3B2]">
                  {fileName || "PDF, DOC or DOCX, up to 5 MB"}
                </span>
              </div>
              <input
                id="resume"
                type="file"
                accept={RESUME_ACCEPT}
                className="sr-only"
                {...register("resume", {
                  validate: (files) => {
                    const file = files?.[0];
                    if (!file) return "Resume is required";
                    if (!RESUME_EXTENSIONS.test(file.name))
                      return "Only PDF, DOC or DOCX files are allowed";
                    if (file.size === 0) return "The selected file is empty";
                    if (file.size > MAX_RESUME_SIZE)
                      return "File must be 5 MB or smaller";
                    return true;
                  },
                  onChange: (e) => setFileName(e.target.files?.[0]?.name ?? ""),
                })}
              />
              {errors.resume && (
                <p className={errorClass}>{errors.resume.message}</p>
              )}
            </div>
          </div>

          {/* captcha */}
          <div className="mt-6 max-w-[300px] overflow-hidden">
            <Turnstile
              ref={turnstileRef}
              siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
              onSuccess={(token) => setTurnstileToken(token)}
              onExpire={() => setTurnstileToken("")}
              onError={() => setTurnstileToken("")}
            />
          </div>

          {/* consent */}
          <label className="mt-5 flex cursor-pointer gap-3">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#0F66EA]"
              {...register("consent", {
                required: "Please accept the Terms of Use and Privacy Policy",
              })}
            />
            <span className="text-[11px] font-medium leading-[18px] text-[#D1D1D1]">
              By submitting this application, you agree to our Terms of Use and
              Privacy Policy, and consent to ISECURION Technology & Consulting
              Pvt. Ltd. storing and processing the personal information and
              resume submitted above for recruitment purposes.
            </span>
          </label>
          {errors.consent && (
            <p className={errorClass}>{errors.consent.message}</p>
          )}

          <div className="mt-7 border-t border-white/10 pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#3B6FC4]/60 bg-gradient-to-b from-[#3A6CC0] to-[#244C91] px-5 py-3 text-[15px] font-medium text-white shadow-[0_8px_30px_rgba(41,85,157,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(41,85,157,0.6)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? "Submitting..." : "Submit Application"}
              <Icon icon="mdi:arrow-right" className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
