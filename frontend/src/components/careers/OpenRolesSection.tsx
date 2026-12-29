"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { Animation } from "../ui/Animation";
import { getJobs, type Job } from "../../services/api/careers";

// "All" + each distinct non-empty value, in the order jobs are listed
const JOBS_PER_PAGE = 3;

// desktop column template shared by the table heading and every row:
// role · years of exp · location · model · type · posted date · arrow
const ROLE_GRID_COLS =
  "md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)_auto]";
// with the certifications column (between location and model):
// "md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_auto]";

// page numbers to show, with "…" where a run of pages is skipped
const pageItems = (current: number, total: number): (number | "…")[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const items: (number | "…")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) items.push("…");
  for (let p = start; p <= end; p++) items.push(p);
  if (end < total - 1) items.push("…");
  items.push(total);
  return items;
};

// "28 Dec 2026"; "-" when the date is missing or unreadable
const formatPostedDate = (iso: string) => {
  const date = new Date(iso);
  if (!iso || Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const sameValue = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

// one button per value, ignoring case ("Bengaluru" and "bengaluru" are one option)
const filterOptions = (values: string[]) => [
  "All",
  ...values.filter(
    (value, index) =>
      value && values.findIndex((other) => sameValue(other, value)) === index,
  ),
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
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [department, setDepartment] = useState("All");
  const [location, setLocation] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  // changing any filter starts the list again from the first page
  const changeDepartment = (value: string) => {
    setDepartment(value);
    setPage(1);
  };
  const changeLocation = (value: string) => {
    setLocation(value);
    setPage(1);
  };
  const changeQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  useEffect(() => {
    let active = true;
    void getJobs().then((response) => {
      if (!active) return;
      if (response.status === 200) {
        setJobs(response.data);
      } else {
        setError(true);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const departments = useMemo(
    () => filterOptions(jobs.map((job) => job.department)),
    [jobs],
  );
  const locationFilters = useMemo(
    () => filterOptions(jobs.map((job) => job.location)),
    [jobs],
  );

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesDept =
        department === "All" || sameValue(job.department, department);
      const matchesLoc =
        location === "All" || sameValue(job.location, location);
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q);
      return matchesDept && matchesLoc && matchesQuery;
    });
  }, [jobs, department, location, query]);

  // pagination is client-side: all jobs are already loaded, we just slice them
  const totalPages = Math.max(
    1,
    Math.ceil(filteredJobs.length / JOBS_PER_PAGE),
  );
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * JOBS_PER_PAGE;
  const visibleJobs = filteredJobs.slice(pageStart, pageStart + JOBS_PER_PAGE);

  const goToPage = (next: number) => {
    setPage(Math.min(Math.max(next, 1), totalPages));
    document
      .getElementById("open-roles")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  let emptyMessage = "No open roles match your filters right now.";
  if (error) {
    emptyMessage =
      "We couldn't load open roles right now. Please try again later.";
  } else if (jobs.length === 0) {
    emptyMessage = "There are no open roles right now. Please check back soon.";
  }

  return (
    <section
      id="open-roles"
      className="w-full scroll-mt-24 bg-[#060D1B] pt-14 sm:pt-20 lg:pt-24"
    >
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
              onChange={(e) => changeQuery(e.target.value)}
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
            onChange={changeDepartment}
          />
          <FilterRow
            label="Location"
            options={locationFilters}
            value={location}
            onChange={changeLocation}
          />
        </div>
      </div>

      {/* job list */}
      <div className="mt-12 sm:mt-16">
        {loading ? (
          <div className="border-t border-white/10 py-14 text-center text-[15px] text-[#9AA3B2]">
            Loading open roles…
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="border-t border-white/10 py-14 text-center text-[15px] text-[#9AA3B2]">
            {emptyMessage}
          </div>
        ) : (
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <div className="overflow-hidden rounded-xl bg-[#EAF1FE]">
              {/* column headings (desktop only; rows stack on mobile) */}
              <div
                className={`hidden items-center gap-x-6 bg-[#29559D] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FFFFFF] md:grid ${ROLE_GRID_COLS}`}
              >
                <span>Role</span>
                <span>Years of exp</span>
                <span>Location</span>
                {/* <span>Certifications</span> */}
                <span>Model</span>
                <span>Type</span>
                <span>Posted Date</span>
                <span className="w-9" aria-hidden="true" />
              </div>

              {visibleJobs.map((job, index) => (
                <div
                  key={job.slug}
                  className={index > 0 ? "border-t border-[#C5D3E8]" : ""}
                >
                  <div
                    className={`group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 px-5 py-5 transition-colors duration-200 hover:bg-[#DFE9FB] md:gap-x-6 md:px-6 ${ROLE_GRID_COLS}`}
                  >
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-semibold leading-snug text-[#111827]">
                        <Link
                          href={`/careers/${job.slug}`}
                          className="transition-colors hover:text-[#29559D]"
                        >
                          {job.title}
                        </Link>
                      </h3>
                      {/* {job.department && (
                        <p className="mt-1 text-sm font-semibold text-[#787891]">
                          {job.department}
                        </p>
                      )} */}
                    </div>

                    <div className="col-start-1 flex flex-wrap items-center gap-x-4 gap-y-2 md:contents">
                      <p className="text-sm font-medium text-[#111827]">
                        {job.experienceLevel || "-"}
                      </p>
                      <p className="flex items-center gap-1.5 text-sm font-medium text-[#111827]">
                        <Icon
                          icon="mdi:map-marker-outline"
                          className="h-4 w-4 shrink-0"
                        />
                        {job.location || "-"}
                      </p>
                      {/* certifications column — uncomment here, the heading
                          above and the wider ROLE_GRID_COLS once jobs carry
                          a `certifications` field
                      <p className="text-sm font-medium text-[#111827]">
                        {job.certifications || "-"}
                      </p>
                      */}
                      <p>
                        <span className="inline-block rounded bg-white px-2 py-1 text-[11px] font-semibold text-[#29559D]">
                          {job.workMode || "-"}
                        </span>
                      </p>
                      <p className="text-sm text-[#6B7280] transition-colors duration-200 group-hover:text-[#16A34A]">
                        {job.employmentType || "-"}
                      </p>
                      <p className="text-sm font-medium text-[#111827]">
                        <span className="md:hidden">Posted </span>
                        <time dateTime={job.postedAt || undefined}>
                          {formatPostedDate(job.postedAt)}
                        </time>
                      </p>
                    </div>

                    <Link
                      href={`/careers/${job.slug}`}
                      aria-label={`View ${job.title}`}
                      className="col-start-2 row-span-2 row-start-1 flex h-9 w-9 items-center justify-center self-center rounded-md bg-[#16202B] text-white transition-colors duration-200 hover:bg-[#29559D] md:col-start-auto md:row-span-1 md:row-start-auto"
                    >
                      <Icon icon="mdi:chevron-right" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* pagination */}
      {!loading && totalPages > 1 && (
        <nav
          aria-label="Open roles pages"
          className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-8 sm:flex-row sm:justify-between sm:px-10 sm:py-10"
        >
          <p className="text-xs text-[#9AA3B2] sm:text-[13px]">
            Show {pageStart + 1}–{pageStart + visibleJobs.length} of{" "}
            {filteredJobs.length} roles
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-[#0B1322] text-[#D9D9D9] transition-colors duration-200 hover:border-white/35 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/15 disabled:hover:text-[#D9D9D9]"
            >
              <Icon icon="mdi:chevron-left" className="h-4 w-4" />
            </button>
            {pageItems(currentPage, totalPages).map((item, i) =>
              item === "…" ? (
                <span
                  key={`gap-${i}`}
                  className="px-1 text-xs text-[#5E6675] sm:text-[13px]"
                >
                  …
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  onClick={() => goToPage(item)}
                  aria-label={`Page ${item}`}
                  aria-current={item === currentPage ? "page" : undefined}
                  className={`h-9 min-w-9 cursor-pointer rounded-md border px-2 text-xs font-medium transition-colors duration-200 sm:text-[13px] ${
                    item === currentPage
                      ? "border-[#0FEADB]/60 bg-[#0FEADB]/10 text-white"
                      : "border-white/15 bg-[#0B1322] text-[#D9D9D9] hover:border-white/35 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ),
            )}
            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-[#0B1322] text-[#D9D9D9] transition-colors duration-200 hover:border-white/35 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/15 disabled:hover:text-[#D9D9D9]"
            >
              <Icon icon="mdi:chevron-right" className="h-4 w-4" />
            </button>
          </div>
        </nav>
      )}
    </section>
  );
}
