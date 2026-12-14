"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

const VULNYTICS_URL = "https://vulnytics.isecurion.com/";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const trustCriteria = [
  {
    title: "Security",
    description: "Protects against unauthorized access and breaches.",
  },
  {
    title: "Availability",
    description: "Ensures your systems remain operational and reliable.",
  },
  {
    title: "Processing Integrity",
    description: "Guarantees accurate and authorized processing of data.",
  },
  {
    title: "Confidentiality",
    description: "Ensures sensitive information is protected at all times.",
  },
  {
    title: "Privacy",
    description: "Complies with privacy regulations and protects personal data.",
  },
];

type ChecklistStep = {
  title: string;
  description: string;
  related?: { label: string; href: string };
  wide?: boolean;
};

const checklist: ChecklistStep[] = [
  {
    title: "Define the Audit Scope",
    description:
      "Identify systems, applications, and processes in scope. Choose between SOC 2 Type I or Type II.",
    related: {
      label: "Compliance Audit Services",
      href: "/services/soc-2-compliance",
    },
  },
  {
    title: "SOC 2 Readiness Assessment",
    description:
      "Perform a gap analysis to compare existing controls with SOC 2 requirements.",
  },
  {
    title: "Control Implementation & Remediation",
    description:
      "Implement security controls and update policies for incident response and vendor risk management.",
    related: {
      label: "VAPT – Vulnerability Assessment & Penetration Testing",
      href: "/services/vulnerability-assessment-penetration-testing",
    },
  },
  {
    title: "Security Awareness Training",
    description:
      "Train employees on SOC 2 security policies and incident response scenarios.",
    related: {
      label: "Cloud Security Assessment",
      href: "/services/cloud-security-assessment",
    },
  },
  {
    title: "Documentation & Evidence Collection",
    description:
      "Prepare security policies, change logs, access control reports, and incident reports for audit.",
  },
  {
    title: "Internal Testing",
    description:
      "Simulate the audit with internal audits and penetration tests to ensure controls work as intended.",
  },
  {
    title: "The External SOC 2 Audit",
    description:
      "Coordinate with your CPA firm for the official audit, prepare evidence, and address any compliance gaps.",
    wide: true,
  },
];

const vulnyticsFit = [
  {
    title: "Continuous Monitoring",
    description:
      "Monitor systems 24/7 to detect vulnerabilities before they become risks.",
  },
  {
    title: "Actionable Tracking",
    description:
      "Track remediation progress through intuitive, compliance-focused dashboards.",
  },
  {
    title: "SOC 2-Ready Reports",
    description:
      "Generate auditor-friendly reports aligned with SOC 2 requirements.",
  },
  {
    title: "Prioritized Remediation",
    description:
      "Focus on fixes by severity and compliance impact to reduce audit risk.",
  },
];

const howWeHelp = [
  {
    title: "End-to-End Guidance",
    description: "From gap analysis to audit support, we handle every step.",
  },
  {
    title: "Deep Technical Expertise",
    description:
      "Certified professionals experienced in SOC 2 Compliance, ISO 27001, GDPR, and PCI DSS audits.",
  },
  {
    title: "Strong Security Foundation",
    description:
      "We help build a long-term security culture with audits and Vulnytics monitoring.",
  },
  {
    title: "Faster Time-to-Compliance",
    description:
      "Our streamlined methodology reduces time from planning to certification.",
  },
];

const faqs = [
    {
        question: "What is SOC 2 compliance?",
        answer: (
            <>
                SOC 2 compliance is a framework that ensures service providers
                securely manage customer data based on five Trust Service
                Criteria: Security, Availability, Processing Integrity,
                Confidentiality, and Privacy.
            </>
        ),
    },
    {
        question: "Who needs SOC 2 certification?",
        answer: (
            <>
                SOC 2 certification is essential for SaaS providers, cloud
                service companies, and any business handling sensitive
                customer data.
            </>
        ),
    },
    {
        question: "What are the five Trust Service Criteria?",
        answer: (
            <>
                The five Trust Service Criteria are Security, Availability,
                Processing Integrity, Confidentiality, and Privacy — each
                representing a key pillar of SOC 2 compliance.
            </>
        ),
    },
    {
        question: "How long does it take to get SOC 2 certified?",
        answer: (
            <>
                The SOC 2 certification process typically takes 3–12 months
                depending on the organization's readiness, systems, and scope.
            </>
        ),
    },
    {
        question: "What is the difference between SOC 2 Type I and Type II?",
        answer: (
            <>
                Type I reports evaluate the design of controls at a specific
                point in time, while Type II reports assess the operating
                effectiveness of those controls over a period of time.
            </>
        ),
    },
    {
        question: "Is SOC 2 mandatory for all businesses?",
        answer: (
            <>
                SOC 2 is not legally mandatory, but many enterprise clients
                require it before engaging with vendors who handle sensitive
                information.
            </>
        ),
    },
    {
        question: "How much does SOC 2 certification cost?",
        answer: (
            <>
                Costs vary depending on scope and readiness but generally
                range from $20,000 to $100,000, including audit and preparation
                expenses.
            </>
        ),
    },
    {
        question: "Can Vulnytics help with SOC 2 readiness?",
        answer: (
            <>
                Yes, Vulnytics provides continuous vulnerability scanning,
                remediation tracking, and SOC 2-ready reporting to streamline
                your audit process.
            </>
        ),
    },
    {
        question: "How often should SOC 2 audits be performed?",
        answer: (
            <>
                SOC 2 audits are typically performed annually to ensure
                ongoing compliance and trustworthiness.
            </>
        ),
    },
    {
        question: "What happens if we fail a SOC 2 audit?",
        answer: (
            <>
                Failing an audit means your report will reflect deficiencies,
                which can impact client trust. You can address issues and
                undergo a re-audit to regain compliance.
            </>
        ),
    },
];

/* Outlined squares scattered over the hero, as in the design. */
const heroSquares = [
  "left-[1%] top-[18%]",
  "left-[15%] top-[30%]",
  "left-[22%] top-[58%]",
  "left-[29%] top-[18%]",
  "left-[36%] top-[30%]",
  "left-[36%] top-[58%]",
  "left-[43%] top-[18%]",
  "left-[57%] top-[58%]",
  "left-[64%] top-[18%]",
  "left-[79%] top-[58%]",
  "left-[93%] top-[30%]",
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

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-white">{children}</strong>;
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
    <div className="h-full rounded-lg bg-[#0E1422] px-6 py-6 transition-colors duration-300 sm:pb-14">
      <div className="relative">
        <span className="absolute -left-6 top-0.5 h-5 w-[2px] bg-[#19D3D3]" />
        <h3 className="text-[16px] font-medium leading-snug text-white sm:text-[18px]">
          {title}
        </h3>
      </div>
      <p className="mt-4 text-[13px] leading-[1.75] text-[#B6BDCB] sm:text-[15px]">
        {description}
      </p>
    </div>
  );
}

function AccentGrid({
  items,
}: {
  items: { title: string; description: string }[];
}) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <AccentCard key={item.title} {...item} />
      ))}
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
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_20%,#102049_0%,#0B1328_45%,#070D1C_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#3A4A6E_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(180deg,black_70%,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block"
        >
          {heroSquares.map((pos) => (
            <span
              key={pos}
              className={`absolute h-20 w-20 border border-[#2A3A8C]/60 ${pos}`}
            />
          ))}
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-20">
          <div className="flex justify-center">
            <InsightBreadcrumb currentPage="SOC 2 Compliance Audit Services" />
          </div>
          <h1 className="mx-auto mt-8 max-w-[1040px] text-center text-[26px] font-medium leading-[1.4] text-white sm:text-[36px] lg:text-[42px]">
            SOC 2 Compliance Audit – Complete Guide,
            <br className="hidden lg:block" /> Checklist &amp; ISECURION&apos;s
            Expert Support
          </h1>
          <p className="mx-auto mt-4 max-w-[900px] text-center text-[14px] leading-[1.75] text-[#C1C7D3] sm:text-[18px]">
            Your step-by-step roadmap to achieving and maintaining SOC 2
            compliance with confidence.
          </p>
        </div>
      </section>

      {/* INTRODUCTION + TRUST SERVICES CRITERIA */}
      <Section className="mt-6 sm:mt-10">
        <div className="max-w-[1160px] space-y-7 text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[17px]">
          <p>
            In today&apos;s digital world, <Strong>trust is currency.</Strong>{" "}
            If your business handles customer data - whether you&apos;re a SaaS
            company, IT service provider, or cloud-based platform - you&apos;re
            expected to protect that data with the highest security standards.
          </p>
          <p>
            One of the best ways to demonstrate this commitment is by achieving{" "}
            <Strong>SOC 2 Compliance.</Strong> More than just a certificate,
            SOC 2 is a powerful trust signal for your clients, proving that your
            organization takes data security, availability, and privacy
            seriously.
          </p>
          <p>
            At{" "}
            <Link
              href="/"
              className="font-semibold text-[#2F7BF6] transition-colors hover:text-[#5B97FF]"
            >
              ISECURION,
            </Link>{" "}
            we&apos;ve helped organizations across industries prepare for,
            pass, and maintain SOC 2 compliance through a proven, step-by-step
            process - and with the help of our{" "}
            <Link
              href={VULNYTICS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2F7BF6] transition-colors hover:text-[#5B97FF] hover:underline"
            >
              Vulnytics vulnerability management platform
            </Link>
            , we ensure your compliance stays strong long after the audit is
            complete.
          </p>
        </div>
        <AccentGrid items={trustCriteria} />
      </Section>

      {/* CHECKLIST */}
      <Section className="mt-10">
        <h2 className="max-w-[820px] text-white">
          SOC 2 Compliance Checklist - Steps to Certification
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
          {checklist.map((step) => (
            <div
              key={step.title}
              className={`flex h-full flex-col rounded-2xl border border-[#1C2537] px-7 py-7 transition-colors duration-300  ${
                step.wide ? "md:col-span-2" : "sm:pb-12"
              }`}
            >
              <h3 className="text-[17px] font-bold text-white sm:text-[19px]">
                {step.title}
              </h3>
              <p
                className={`mt-2.5 text-[14px] leading-[1.7] text-[#8C97B5] sm:text-[16px] ${
                  step.wide ? "max-w-[520px]" : ""
                }`}
              >
                {step.description}
              </p>
              {step.related && (
                <Link
                  href={step.related.href}
                  className="mt-6 text-[14px] leading-[1.7] text-[#2F7BF6] transition-colors hover:text-[#5B97FF] hover:underline sm:text-[16px]"
                >
                  <span aria-hidden="true">📌</span> Related Service:{" "}
                  {step.related.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* WHERE VULNYTICS FITS */}
      <Section className="mt-10">
        <h2 className="max-w-[760px] text-white">
          Where Vulnytics Fits In - Continuous Compliance Made Easy
        </h2>
        <p className="mt-5 max-w-[920px] text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
          Vulnytics is our vulnerability management and penetration testing
          platform designed to keep your business audit-ready all year.
        </p>
        <AccentGrid items={vulnyticsFit} />
      </Section>

      {/* HOW ISECURION HELPS */}
      <Section className="mt-10">
        <h2 className="max-w-[780px] text-white">
          How ISECURION Helps You Succeed in SOC 2 Compliance
        </h2>
        <AccentGrid items={howWeHelp} />
      </Section>

      {/* FAQ */}
      <div className="pb-10">
        <FAQSection
          variant="insight"
          title={
            <>
              Frequently Asked Questions:
              <br className="hidden sm:block" /> SOC&nbsp;2 Compliance
            </>
          }
          faqs={faqs}
        />
      </div>
    </main>
  );
}

export default Page;
