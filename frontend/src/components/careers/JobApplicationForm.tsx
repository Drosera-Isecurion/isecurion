"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Icon } from "@iconify/react";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  experience: string;
  currentSalary: string;
  expectedSalary: string;
  address: string;
  noticePeriod: string;
  resume: FileList;
};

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
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    // TODO: send to backend, e.g. POST multipart/form-data to /api/careers/apply
    const formData = new FormData();
    formData.append("jobSlug", jobSlug);
    formData.append("fullName", data.fullName);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("experience", data.experience);
    formData.append("currentSalary", data.currentSalary);
    formData.append("expectedSalary", data.expectedSalary);
    formData.append("address", data.address);
    formData.append("noticePeriod", data.noticePeriod);
    if (data.resume?.[0]) formData.append("resume", data.resume[0]);

    toast.success("Application submitted. Our HR team will get in touch.");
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
              <label htmlFor="fullName" className={labelClass}>
                Full name *
              </label>
              <input
                id="fullName"
                autoComplete="name"
                placeholder="Enter your full name"
                className={inputClass}
                {...register("fullName", { required: "Full name is required" })}
              />
              {errors.fullName && (
                <p className={errorClass}>{errors.fullName.message}</p>
              )}
            </div>

            {/* email */}
            <div>
              <label htmlFor="email" className={labelClass}>
                Gmail address *
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="yourname@gmail.com"
                className={inputClass}
                {...register("email", {
                  required: "Email address is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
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
              <label htmlFor="phone" className={labelClass}>
                Phone Number *
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91"
                className={inputClass}
                {...register("phone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^\+?[\d\s-]{10,15}$/,
                    message: "Enter a valid phone number",
                  },
                })}
              />
              {errors.phone && (
                <p className={errorClass}>{errors.phone.message}</p>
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
                placeholder="e.g. 0 for fresher, 2, or 3.5"
                className={inputClass}
                {...register("experience", {
                  required: "Years of experience is required",
                  pattern: {
                    value: /^\d{1,2}(\.\d{1,2})?$/,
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
              <label htmlFor="currentSalary" className={labelClass}>
                Current salary (optional)
              </label>
              <input
                id="currentSalary"
                inputMode="numeric"
                placeholder="Enter annual CTC in ₹"
                className={inputClass}
                {...register("currentSalary", {
                  pattern: {
                    value: /^[\d,]*$/,
                    message: "Enter numbers only",
                  },
                })}
              />
              {errors.currentSalary ? (
                <p className={errorClass}>{errors.currentSalary.message}</p>
              ) : (
                <p className="mt-2 text-[11px] text-[#9AA3B2]">
                  Leave blank if not applicable.
                </p>
              )}
            </div>

            {/* expected salary */}
            <div>
              <label htmlFor="expectedSalary" className={labelClass}>
                Expected salary *
              </label>
              <input
                id="expectedSalary"
                inputMode="numeric"
                placeholder="Enter annual CTC in ₹"
                className={inputClass}
                {...register("expectedSalary", {
                  required: "Expected salary is required",
                  pattern: {
                    value: /^[\d,]+$/,
                    message: "Enter numbers only",
                  },
                })}
              />
              {errors.expectedSalary && (
                <p className={errorClass}>{errors.expectedSalary.message}</p>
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
                placeholder="Enter your current address"
                className={inputClass}
                {...register("address")}
              />
            </div>

            {/* notice period */}
            <div>
              <label htmlFor="noticePeriod" className={labelClass}>
                Notice period *
              </label>
              <input
                id="noticePeriod"
                placeholder="e.g. Immediate, 15 or 30 days"
                className={inputClass}
                {...register("noticePeriod", {
                  required: "Notice period is required",
                })}
              />
              {errors.noticePeriod && (
                <p className={errorClass}>{errors.noticePeriod.message}</p>
              )}
            </div>

            {/* resume */}
            <div className="sm:col-span-2">
              <span className={labelClass}>Resume</span>
              <div className="flex flex-wrap items-center gap-3 rounded-md border border-dashed border-white/20 bg-[#060D1B] px-3 py-3 sm:gap-4">
                <label
                  htmlFor="resume"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-white/10 bg-[#0E1729] px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:border-[#0F66EA]"
                >
                  <Icon icon="mdi:arrow-up" className="h-4 w-4" />
                  Choose file
                </label>
                <span className="min-w-0 flex-1 truncate text-xs text-[#9AA3B2]">
                  {fileName || "PDF or DOCX"}
                </span>
              </div>
              <input
                id="resume"
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="sr-only"
                {...register("resume", {
                  validate: (files) => {
                    const file = files?.[0];
                    if (!file) return true;
                    if (!/\.(pdf|docx)$/i.test(file.name))
                      return "Only PDF or DOCX files are allowed";
                    if (file.size > 5 * 1024 * 1024)
                      return "File must be 5 MB or smaller";
                    return true;
                  },
                  onChange: (e) =>
                    setFileName(e.target.files?.[0]?.name ?? ""),
                })}
              />
              {errors.resume && (
                <p className={errorClass}>{errors.resume.message}</p>
              )}
            </div>
          </div>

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
