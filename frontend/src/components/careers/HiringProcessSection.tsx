"use client";

import { Icon } from "@iconify/react";

const steps = [
  {
    icon: "uix-solid:resume",
    title: "01. Application & Resume Screening",
    description:
      "Our HR team reviews applications and evaluates resumes based on qualifications, relevant experience, technical skills, and alignment with the job requirements.",
  },
  {
    icon: "uix-solid:interview",
    title: "02. Initial HR Discussion (Pre-Interview)",
    description:
      "Shortlisted candidates are invited for an initial discussion with our HR team to understand their background, career aspirations, communication skills, availability, & expectations.",
  },
  {
    icon: "uix-solid:interview",
    title: "03. Technical / Functional Interview",
    description:
      "Candidates participate in an assessment with the relevant technical or functional team. This round evaluates their domain knowledge, practical skills, problem-solving abilities, and suitability for the role.",
  },
  {
    icon: "uix-solid:interview-checklist",
    title: "04. Final Interview & Evaluation",
    description:
      "Shortlisted candidates meet with the hiring manager or senior leadership for a final discussion covering role expectations, team fit, professional goals, and overall alignment with ISECURION's values.",
  },
  {
    icon: "uix-solid:entrance-exam",
    title: "05. Selection & Onboarding",
    description:
      "Selected candidates receive an offer following the necessary documentation and verification process. Once accepted, our HR team guides them through onboarding & helps them begin their journey with ISECURION.",
  },
];

export default function HiringProcessSection() {
  return (
    <section className="w-full bg-[#060D1B] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 sm:px-10 lg:grid-cols-2 lg:gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,620px)] xl:gap-16">
        {/* left content */}
        <div className="lg:sticky lg:top-28 lg:self-start lg:pt-1">
          <p className="sectionheading text-xs font-semibold tracking-[0.04em] text-[#0FEADB] sm:text-sm">
            OUR HIRING PROCESS
          </p>
          <h2 className="mt-3 text-[#FFFFFF] sm:mt-4">
            Your Journey to
            <br className="hidden sm:block" /> Joining ISECURION
          </h2>
          <p className="mt-5 max-w-[470px] text-[15px] leading-[26px] text-[#D9D9D9] sm:mt-6 sm:text-base sm:leading-[30px]">
            At ISECURION, we believe in building a team of passionate, skilled,
            and driven professionals. Our hiring process is designed to
            identify the right talent, understand individual capabilities, and
            ensure a mutually rewarding fit.
          </p>
        </div>

        {/* steps */}
        <ol className="divide-y divide-white/10">
          {steps.map((step) => (
            <li
              key={step.title}
              className="flex gap-4 py-7 first:pt-0 last:pb-0 sm:gap-5 sm:py-8"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0B1322] shadow-[0_6px_20px_rgba(255,255,255,0.12)] sm:h-11 sm:w-11">
                <Icon icon={step.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold leading-[24px] text-white sm:text-lg">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-[24px] text-[#D1D1D1] sm:text-[15px] sm:leading-[26px] lg:max-w-[450px]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
