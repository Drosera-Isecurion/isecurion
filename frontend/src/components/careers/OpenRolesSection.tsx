"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { AnimatedCard, Animation } from "../ui/Animation";

type Job = {
  title: string;
  description: string;
  role: string;
  department: string;
  location: string;
  workMode: string;
  employment: string;
  applyHref: string;
};

const departments = [
  "All",
  "VAPT",
  "Product & Technology",
  "Red Teaming",
  "AI Security",
  "Compliance Practice",
  "SOC",
  "Sales",
];

const locationFilters = ["All", "Bangalore", "Mumbai", "Delhi / Kolkata / Mumbai"];

// TODO: replace with real openings
const jobs: Job[] = [
  {
    title: "Red Team Operator (Fresher)",
    description:
      "The role involves joining an offensive security team to simulate real-world cyberattacks and identify vulnerabilities in systems before malicious actors exploit them....",
    role: "Security Consultant",
    department: "Red Teaming",
    location: "Pune, India",
    workMode: "Onsite",
    employment: "Full Time",
    applyHref: "",
  },
  {
    title: "Red Team Operator (Fresher)",
    description:
      "The role involves joining an offensive security team to simulate real-world cyberattacks and identify vulnerabilities in systems before malicious actors exploit them....",
    role: "Security Consultant",
    department: "Red Teaming",
    location: "Pune, India",
    workMode: "Onsite",
    employment: "Full Time",
    applyHref: "",
  },
  {
    title: "Red Team Operator (Fresher)",
    description:
      "The role involves joining an offensive security team to simulate real-world cyberattacks and identify vulnerabilities in systems before malicious actors exploit them....",
    role: "Security Consultant",
    department: "Red Teaming",
    location: "Pune, India",
    workMode: "Onsite",
    employment: "Full Time",
    applyHref: "",
  },
];

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
      <span className="rounded-md bg-[#29559D] px-3 py-2 text-xs font-medium text-white sm:px-4 sm:py-2.5 sm:text-[13px]">
        {label}
      </span>
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            aria-pressed={active}
            className={`cursor-pointer rounded-md border px-3 py-2 text-xs font-medium transition-colors duration-200 sm:px-4 sm:py-2.5 sm:text-[13px] ${
              active
                ? "border-[#0FEADB]/60 bg-[#0FEADB]/10 text-white"
                : "border-white/15 bg-[#0B1322] text-[#D9D9D9] hover:border-white/35 hover:text-white"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export default function OpenRolesSection() {
  const [department, setDepartment] = useState("All");
  const [location, setLocation] = useState("All");
  const [query, setQuery] = useState("");

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesDept = department === "All" || job.department === department;
      const matchesLoc =
        location === "All" ||
        location
          .split("/")
          .map((c) => c.trim().toLowerCase())
          .some((city) => job.location.toLowerCase().includes(city));
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q);
      return matchesDept && matchesLoc && matchesQuery;
    });
  }, [department, location, query]);

  return (
    <section id="open-roles" className="w-full scroll-mt-24 bg-[#060D1B] pt-14 sm:pt-20 lg:pt-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Animation>
          <div>
            <p className="sectionheading text-sm font-semibold tracking-[0.08em] text-[#0FEADB] sm:text-base">
              JOIN US
            </p>
            <h2 className="mt-2 text-[#FFFFFF] sm:mt-3">Open roles</h2>
          </div>
          </Animation>
          <label className="flex w-full items-center gap-2 rounded-lg border border-[#292F3B] bg-[#0F66EA29] py-1.5 pl-4 pr-1.5 md:w-[300px] lg:w-[340px]">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title or location"
              className="w-full bg-transparent text-sm text-white placeholder:text-[#9AA3B2] focus:outline-none"
            />
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F66EA29] text-white">
              <Icon icon="codex:search" className="h-4 w-4" />
            </span>
          </label>
        </div>

        {/* filters */}
        <div className="mt-8 space-y-3 sm:mt-10 sm:space-y-4">
          <FilterRow
            label="All departments"
            options={departments}
            value={department}
            onChange={setDepartment}
          />
          <FilterRow
            label="Location"
            options={locationFilters}
            value={location}
            onChange={setLocation}
          />
        </div>
      </div>

      {/* job list */}
      <div className="mt-12 sm:mt-16">
        {filteredJobs.length === 0 ? (
          <div className="border-t border-white/10 py-14 text-center text-[15px] text-[#9AA3B2]">
            No open roles match your filters right now.
          </div>
        ) : (
          filteredJobs.map((job, i) => (
            <AnimatedCard
              key={`${job.title}-${i}`}
              className="border-t border-white/10 last:border-b"
            >
              <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-6 py-8 sm:px-10 md:grid-cols-[minmax(0,1fr)_auto_auto] md:gap-10 md:py-10 lg:items-center lg:gap-12 xl:grid-cols-[minmax(0,560px)_1fr_auto] xl:gap-16">
                <div>
                  <h3 className="text-base font-semibold text-white sm:text-lg">
                    {job.title}
                  </h3>
                  <p className="mt-3 max-w-[470px] text-sm leading-[24px] text-[#C9CED6] sm:text-[15px] sm:leading-[26px]">
                    {job.description}
                  </p>
                </div>

                <div className="flex items-end justify-between gap-6 md:contents">
                  <div className="lg:self-start lg:pt-0.5">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#C9CED6] sm:text-sm ">
                      {job.role}
                    </p>
                    <p className="mt-2.5 text-[15px] font-medium text-white sm:text-base">
                      {job.location}
                    </p>
                    <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#5E6675]">
                      {job.workMode} · {job.employment}
                    </p>
                  </div>

                  <Link
                    href={job.applyHref}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold tracking-[0.12em] text-[#0FEADB] transition-colors hover:text-white md:self-center md:justify-self-end sm:text-[13px]"
                  >
                    APPLY
                    <Icon icon="mdi:arrow-top-right" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </AnimatedCard>
          ))
        )}
      </div>
    </section>
  );
}
