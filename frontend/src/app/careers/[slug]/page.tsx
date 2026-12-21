import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@iconify/react";
import dots from "../../../assets/services/Dots.png";
import JobApplicationForm from "../../../components/careers/JobApplicationForm";
import { getAllJobs, getJobBySlug } from "../../../lib/careers/jobs";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const jobs = await getAllJobs();
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) return { title: "Role not found | Careers at ISECURION" };

  return {
    title: `${job.title} | Careers at ISECURION`,
    description: job.description,
    alternates: { canonical: `/careers/${job.slug}` },
  };
}

function DetailList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-sm leading-[22px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]"
        >
          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0FEADB]" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const tags = [job.location, job.workMode, job.employmentType];
  const details = [
    { label: "Team", value: job.team },
    { label: "Location", value: job.location },
    { label: "Work setup", value: job.workMode },
    { label: "Employment type", value: job.employmentType },
    { label: "Experience level", value: job.experienceLevel },
  ];
  const sections = [
    { title: "Responsibilities", items: job.responsibilities },
    { title: "Requirements", items: job.requirements },
    { title: "Nice to have", items: job.niceToHave },
  ].filter((s) => s.items.length > 0);

  return (
    <div className="bg-[#060D1B]">
      {/* hero */}
      <section className="relative isolate w-full overflow-hidden border-b border-white/10 py-10 sm:py-12 lg:py-14">
        <div className="pointer-events-none absolute inset-0 -z-20 bg-linear-to-r from-[#080F20] to-[#102844]" />
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-100"
          style={{
            backgroundImage: `url(${dots.src})`,
            backgroundRepeat: "repeat",
            backgroundSize: "1280px auto",
            backgroundPosition: "center top",
          }}
        />

        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <Link
            href="/careers#open-roles"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0FEADB] transition-colors hover:text-white sm:text-sm"
          >
            <Icon icon="mdi:arrow-left" className="h-4 w-4" />
            Back to open roles
          </Link>

          <p className="sectionheading mt-8 text-xs font-semibold tracking-[0.14em] text-[#0FEADB] sm:mt-10 sm:text-sm">
            CAREERS AT ISECURION
          </p>

          <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
            <div>
              <h1 className="text-white">{job.title}</h1>
              <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-[#0F1A2E]/80 px-3 py-1.5 text-xs text-[#D9D9D9]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#apply"
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-[#3B6FC4]/60 bg-gradient-to-b from-[#3A6CC0] to-[#244C91] px-6 py-3 text-sm font-medium text-white shadow-[0_8px_30px_rgba(41,85,157,0.45)] transition-all duration-300 hover:-translate-y-0.5 md:self-auto sm:text-base"
            >
              Apply for this role
              <Icon icon="mdi:arrow-down" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* details */}
      <section className="w-full py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-16">
            {/* left: description */}
            <div className="min-w-0 lg:max-w-[820px]">
              <p className="sectionheading text-sm font-semibold tracking-[0.14em] text-[#0FEADB] sm:text-base">
                THE OPPORTUNITY
              </p>
              <h2 className="mt-4 text-2xl! leading-[34px]! text-white sm:text-[28px]! sm:leading-[38px]!">
                Job description
              </h2>
              <p className="mt-4 text-sm leading-[22px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                {job.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-6">
                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  About the role
                </h3>
                <p className="mt-3 text-sm leading-[22px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                  {job.about}
                </p>
              </div>

              {sections.map((section) => (
                <div
                  key={section.title}
                  className="mt-6 border-t border-white/10 pt-6"
                >
                  <h3 className="text-lg font-semibold text-white sm:text-xl">
                    {section.title}
                  </h3>
                  <DetailList items={section.items} />
                </div>
              ))}
            </div>

            {/* right: job details card */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-xl border border-[#233850] bg-[#0414361A] p-6">
                <p className="sectionheading text-xs font-semibold tracking-[0.14em] text-[#0FEADB]">
                  AT A GLANCE
                </p>
                <h3 className="mt-2 border-b border-white/10 pb-4 text-xl font-semibold text-white">
                  Job details
                </h3>
                <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
                  {details.map((d) => (
                    <div key={d.label}>
                      <dt className="text-xs text-[#9AA3B2]">{d.label}</dt>
                      <dd className="mt-1 text-sm font-semibold text-white">
                        {d.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>

          {/* application form */}
          <div className="mt-14 sm:mt-16">
            <JobApplicationForm jobTitle={job.title} jobSlug={job.slug} />
          </div>
        </div>
      </section>
    </div>
  );
}
