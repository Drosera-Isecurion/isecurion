"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

const VULNYTICS_URL = "https://vulnytics.isecurion.com/";
const VAPT_URL = "/services/vulnerability-assessment-penetration-testing";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const ptaasFeatures = [
  {
    title: "On-Demand Testing",
    description:
      "Identify vulnerabilities through on-demand manual pentests and scheduled assessments, ensuring risks are discovered before attackers exploit them.",
  },
  {
    title: "Real-time Reporting",
    description:
      "Get actionable findings delivered to developers instantly for faster remediation.",
  },
  {
    title: "Scalability",
    description:
      "Test web, API, mobile, and cloud environments at scale without vendor overhead.",
  },
  {
    title: "Compliance Ready",
    description:
      "Simplify VAPT certification and audit evidence collection with structured reports.",
  },
];

const benefits = [
  {
    title: "On-Demand & Scheduled Pentesting",
    description:
      "Conduct penetration tests when needed or at defined intervals to strengthen security between compliance audits.",
  },
  {
    title: "Faster Remediation",
    description:
      "Actionable PoCs and prioritized findings help developers patch vulnerabilities quickly.",
  },
  {
    title: "VAPT Certification Ready",
    description:
      "Generate audit-ready evidence for compliance and vendor assurance.",
  },
  {
    title: "Scalable & Cost-Effective",
    description:
      "Scale penetration testing without proportional vendor overhead.",
  },
];

const vulnyticsFeatures = [
  {
    title: "Centralized Dashboard",
    description:
      "Track vulnerabilities with evidence and PoCs in one unified interface.",
  },
  {
    title: "CI/CD & DevSecOps Integration",
    description:
      "Shift-left security by embedding PTaaS directly into development pipelines.",
  },
  {
    title: "Automated Retesting",
    description:
      "Verify fixes automatically after remediation, ensuring vulnerabilities are closed.",
  },
  {
    title: "Compliance Mapping",
    description:
      "Support VAPT certification and audits by mapping findings to compliance frameworks.",
  },
];

const approaches = [
  {
    icon: "mdi:magnify",
    color: "#E5484D",
    title: "Vulnerability Assessment",
    description:
      "Automated scans that identify known weaknesses, misconfigurations, and missing patches - provides broad coverage and continuous monitoring for proactive risk management.",
  },
  {
    icon: "mdi:alert-octagon-outline",
    color: "#3D9F6B",
    title: "Penetration Testing",
    description:
      "Manual and automated testing that attempts to exploit vulnerabilities to demonstrate real-world impact - provides depth and actionable risk validation for security assurance.",
  },
];

const methodology = [
  {
    title: "Scope & Onboarding",
    description:
      "Define assets, threats, and compliance targets (VAPT certification scope).",
  },
  {
    title: "Continuous Scans",
    description:
      "Automated vulnerability assessment across systems and applications for continuous risk monitoring.",
  },
  {
    title: "Manual Pentesting",
    description:
      "Certified testers perform exploitation and create proofs-of-concept for actionable findings.",
  },
  {
    title: "Remediation & Retest",
    description:
      "Developer-friendly reports with automated retests to validate fixes efficiently.",
  },
  {
    title: "Compliance & Reporting",
    description:
      "Generate audit-ready evidence supporting VAPT certification and regulatory compliance.",
  },
  {
    title: "Continuous Improvement",
    description:
      "Use metrics and insights to reduce risk, strengthen controls, and enhance security posture.",
  },
];

const deliverables = [
  {
    title: "Audit-ready VAPT Reports",
    description:
      "Includes proofs-of-concept (PoCs) and detailed remediation steps.",
  },
  {
    title: "Centralized Vulnerability Dashboard",
    description:
      "Track vulnerabilities, assign tasks, and verify fixes all in one place.",
  },
  {
    title: "Compliance Evidence",
    description:
      "Supports VAPT certification and regulatory audit requirements.",
  },
  {
    title: "Developer-friendly Findings",
    description:
      "Actionable guidance for developers to remediate vulnerabilities efficiently.",
  },
];

const checklist = [
  {
    title: "Define Assets & VAPT Scope",
    description:
      "Identify critical systems, applications, and compliance boundaries.",
  },
  {
    title: "Enable CI/CD Integrations",
    description: "Integrate security testing directly into your DevOps pipeline.",
  },
  {
    title: "Run Continuous Vulnerability Assessment",
    description: "Detect risks in real time and maintain a secure posture.",
  },
  {
    title: "Schedule Manual Pentests",
    description: "Focus on high-risk systems for deeper exploitation testing.",
  },
  {
    title: "Document Evidence for VAPT Certification",
    description:
      "Maintain compliance-ready reports for audits and certification.",
  },
];

const faqs = [
  {
    question: "What is Pentest as a Service (PTaaS)?",
    answer:
      "Pentest as a Service (PTaaS) is a delivery model for penetration testing that combines continuous automated scanning with on-demand manual pentests, all managed through a central platform. Instead of a one-off test and a static PDF report, you get ongoing testing, real-time findings, collaboration with testers and automated retesting of fixes.",
  },
  {
    question: "How does PTaaS help with VAPT certification?",
    answer:
      "PTaaS keeps every finding, proof-of-concept, remediation action and retest result in one place. That gives auditors a clear, timestamped trail showing that vulnerabilities were identified, fixed and verified, which is exactly the evidence needed to issue or renew a VAPT certificate.",
  },
  {
    question:
      "What is the difference between a vulnerability assessment and penetration testing?",
    answer:
      "A vulnerability assessment uses automated scans to find known weaknesses, misconfigurations and missing patches across a broad set of assets. Penetration testing goes further: certified testers try to exploit those weaknesses to prove real-world impact. Together they form VAPT, which gives you both breadth and depth.",
  },
  {
    question: "Is PTaaS safe for sensitive systems?",
    answer:
      "Yes. Every engagement starts with an agreed scope, rules of engagement and testing windows. Testers use controlled, non-destructive techniques on production systems, and high-risk tests can be run against staging environments. Access to findings on the platform is protected with role-based access control.",
  },
  {
    question: "How often should penetration testing be performed?",
    answer:
      "At a minimum, once a year and after every significant change such as a major release, new infrastructure or a new integration. Many regulators and frameworks expect this baseline. With PTaaS, continuous scanning runs between manual pentests so new risks are caught as soon as they appear.",
  },
  {
    question: "Is PTaaS cost-effective for SMEs?",
    answer:
      "Yes. PTaaS replaces large one-off engagements with a predictable subscription, lets you scale testing up or down as your environment changes, and cuts the cost of retesting and report preparation. SMEs get enterprise-grade testing and compliance evidence without building an in-house security team.",
  },
  {
    question: "How does Vulnytics accelerate remediation?",
    answer:
      "Vulnytics delivers findings to developers in real time with evidence, PoCs and clear fix guidance, integrates with CI/CD and ticketing workflows, and automatically retests once a fix is pushed. Teams no longer wait weeks for a final report, so vulnerabilities are closed much faster.",
  },
  {
    question: "How does PTaaS support VAPT certification?",
    answer:
      "PTaaS maps findings to compliance frameworks, tracks remediation status and produces audit-ready reports on demand. Because testing is continuous, your security posture stays documented year-round rather than only at audit time, making VAPT certification and renewals straightforward.",
  },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 ${className}`}
    >
      {children}
    </section>
  );
}

function SectionTitle({
  children,
  className = "max-w-[1000px]",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <h2 className={`text-white ${className}`}>{children}</h2>;
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 max-w-[1170px] text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[17px]">
      {children}
    </p>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-white">{children}</strong>;
}

function BlueLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-[#2F7BF6] transition-colors hover:text-[#5B97FF] hover:underline"
    >
      {children}
    </Link>
  );
}

/** Bordered card with bold title and muted description. */
function OutlineCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="h-full rounded-2xl border border-[#1C2537] px-7 py-7 transition-colors duration-300 hover:border-[#2B3954] sm:pb-12">
      <h3 className="text-[17px] font-bold text-white sm:text-[19px]">
        {title}
      </h3>
      <p className="mt-2.5 text-[14px] leading-[1.7] text-[#8C97B5] sm:text-[16px]">
        {description}
      </p>
    </div>
  );
}

function OutlineGrid({ items }: { items: { title: string; description: string }[] }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
      {items.map((item) => (
        <OutlineCard key={item.title} {...item} />
      ))}
    </div>
  );
}

/** Card with a short teal bar on the left edge of the title. */
function AccentCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="h-full rounded-lg bg-[#0E1422] px-6 py-6 transition-colors duration-300 hover:bg-[#121A2C] sm:pb-14">
      <div className="relative">
        <span className="absolute -left-6 top-0.5 h-5 w-[2px] bg-[#19D3D3]" />
        <h3 className="text-[16px] font-medium leading-snug text-white sm:text-[17px]">
          {title}
        </h3>
      </div>
      <p className="mt-4 text-[13px] leading-[1.75] text-[#B6BDCB] sm:text-[14px]">
        {description}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060D1B] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#14171D_0%,#171B22_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(#4A5160_1px,transparent_1px)] [background-size:14px_14px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(#C1C7D3_1px,transparent_1px),linear-gradient(90deg,#C1C7D3_1px,transparent_1px)] [background-position:center] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-20">
          <div className="flex justify-center">
            <InsightBreadcrumb currentPage="Pentest as a Service (PTaaS) & VAPT Certification" />
          </div>
          <h1 className="mx-auto mt-8 max-w-[1040px] text-center text-[26px] font-medium leading-[1.4] text-white sm:text-[36px] lg:text-[42px]">
            Pentest as a Service (PTaaS) &amp; VAPT Certification
            <br className="hidden lg:block" /> Modern Pentest Management
            Platforms
          </h1>
          <p className="mx-auto mt-5 max-w-[1000px] text-center text-[14px] leading-[1.75] text-[#C1C7D3] sm:text-[18px]">
            How PTaaS, pentest management platforms and Vulnerability Assessment
            + Penetration Testing (VAPT) certification help organisations stay
            secure.
            <br />
            Featuring <Strong>Vulnytics.</Strong>
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <Section className="mt-14 sm:mt-20">
        <SectionTitle>Introduction</SectionTitle>
        <Lead>
          <Strong>Pentest as a Service (PTaaS)</Strong> is the modern approach
          to <Strong>penetration testing</Strong> and{" "}
          <Strong>vulnerability assessment.</Strong> Organizations are moving
          from one-off pen tests to continuous testing via a{" "}
          <BlueLink href={VULNYTICS_URL}>pentest management platform.</BlueLink>{" "}
          Platforms like <Strong>Vulnytics</Strong> combine automation, manual
          testing and developer collaboration to deliver actionable results and
          faster remediation - a must for achieving reliable{" "}
          <Strong>VAPT certification.</Strong>
        </Lead>
      </Section>

      {/* WHAT IS PTAAS */}
      <Section>
        <SectionTitle>What is PTaaS (Pentest as a Service)?</SectionTitle>
        <Lead>
          <Strong>PTaaS</Strong> (Pentest as a Service) is a modern model for
          penetration testing that combines continuous scanning, on-demand
          manual pentests, centralized vulnerability tracking, and automated
          retesting. A robust <Strong>pentest management platform</Strong>{" "}
          provides dashboards, integrations, role-based access, and compliance
          evidence for audits and{" "}
          <BlueLink href={VAPT_URL}>VAPT certification.</BlueLink>
        </Lead>
        <OutlineGrid items={ptaasFeatures} />
      </Section>

      {/* BENEFITS */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[900px]">
          Benefits of a Pentest Management Platform &amp; PTaaS
        </SectionTitle>
        <OutlineGrid items={benefits} />
      </Section>

      {/* VULNYTICS */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[820px]">
          Vulnytics : Pentest as a Service Platform &amp; Pentest Management
          Platform
        </SectionTitle>
        <Lead>
          <Strong>Vulnytics</Strong> is a modern{" "}
          <BlueLink href={VULNYTICS_URL}>
            <span className="font-semibold">pentest as a service platform</span>
          </BlueLink>{" "}
          and <Strong>pentest management platform</Strong> that unifies
          automated vulnerability assessment, manual penetration testing, and
          remediation workflows. Vulnytics accelerates PTaaS adoption by
          offering:
        </Lead>
        <OutlineGrid items={vulnyticsFeatures} />
      </Section>

      {/* VA vs PT */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[960px]">
          Penetration Testing vs Vulnerability Assessment: Choosing the Right
          Approach
        </SectionTitle>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {approaches.map((a) => (
            <div
              key={a.title}
              className="flex h-full gap-4 rounded-2xl border border-[#1C2537] bg-[#0D1320] px-6 py-6 transition-colors duration-300 hover:border-[#2B3954] sm:pb-10"
            >
              <span
                className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: a.color }}
              >
                <Icon icon={a.icon} width={24} />
              </span>
              <div className="pt-3">
                <h3 className="text-[15px] font-semibold text-white">
                  {a.title}
                </h3>
                <p className="mt-4 max-w-[470px] text-[13px] leading-[1.75] text-[#C1C7D3] sm:text-[15px]">
                  {a.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-[1160px] text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
          <Strong>Combined:</Strong> both form{" "}
          <Strong>VAPT (Vulnerability Assessment &amp; Penetration Testing)</Strong>
          , the gold standard for security assurance, required for most
          compliance programs and essential for achieving VAPT certification.
        </p>
      </Section>

      {/* METHODOLOGY */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[920px]">
          Methodology - How PTaaS &amp; Pentest Platforms Execute
        </SectionTitle>

        <ol className="relative mt-16">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[17px] top-0 w-px bg-[#3A4356] md:left-1/2"
          />
          {methodology.map((step, i) => {
            const right = i % 2 === 1;
            const phase = String(i + 1).padStart(2, "0");
            return (
              <li
                key={step.title}
                className="relative grid pb-12 pl-14 last:pb-0 md:grid-cols-2 md:gap-16 md:pl-0"
              >
                <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center border border-[#19D3D3]/60 bg-[#060D1B] text-[11px] text-[#19D3D3] md:left-1/2 md:-translate-x-1/2">
                  {phase}
                </span>
                <div
                  className={
                    right ? "md:col-start-2" : "md:col-start-1 md:text-right"
                  }
                >
                  <p className="text-[14px] tracking-[0.18em] text-[#19D3D3]">
                    Phase {phase}
                  </p>
                  <h3 className="mt-2 text-[20px] font-medium text-white sm:text-[24px]">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-3 max-w-[520px] text-[13px] leading-[1.8] text-[#C1C7D3] sm:text-[16px] ${
                      right ? "" : "md:ml-auto"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* DELIVERABLES */}
      <Section className="mt-10">
        <SectionTitle>Deliverables - What You Will Receive</SectionTitle>
        <OutlineGrid items={deliverables} />
      </Section>

      {/* FAQ */}
      <FAQSection
        variant="insight"
        title={
          <>
            Frequently Asked Questions: PTaaS, Penetration Testing &amp; VAPT
            Certification
          </>
        }
        faqs={faqs}
      />

      {/* CHECKLIST */}
      <Section className="mt-10">
        <SectionTitle>Quick PTaaS Checklist</SectionTitle>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {checklist.map((c) => (
            <AccentCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="mt-16 rounded-t-[40px] bg-[#111827]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="max-w-[760px] text-[24px] font-semibold leading-[1.35] text-white sm:text-[42px]">
            Need VAPT Certification or PTaaS Onboarding?
          </h2>
          <p className="mt-5 max-w-[1080px] text-[14px] leading-[1.8] text-[#C9CED8] sm:text-[18px]">
            ISECURION provides PTaaS, pentest management, and VAPT certification
            support for organizations of all sizes. Accelerate your security
            journey with expert guidance and audit-ready processes.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/company/contact"
              className="inline-flex items-center gap-2 rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-6 py-3 text-[14px] font-medium text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[15px]"
            >
              Contact ISECURION
              <Icon icon="mdi:arrow-right" width={16} />
            </Link>
            <Link
              href={VULNYTICS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md border border-[#3A4356] px-6 py-3 text-[14px] font-medium text-white transition hover:border-[#5B6680] hover:bg-white/5 sm:text-[15px]"
            >
              Explore Features
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Page;
