"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

const CONTACT_URL = "/company/contact";

type Item = { title: string; description: ReactNode };

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const whyMatters: Item[] = [
  {
    title: "Safeguard Customer Data",
    description:
      "Protect customer data, financial assets and avoid data breaches.",
  },
  {
    title: "Avoid Heavy Penalties",
    description: (
      <>
        Non-compliance risks penalties up to{" "}
        <strong className="font-semibold text-white">₹1 crore</strong> and
        legal action.
      </>
    ),
  },
  {
    title: "Business Continuity",
    description:
      "Ensure resilience, backups, and recovery to keep operations running.",
  },
];

const scopeOfWork: Item[] = [
  {
    title: "IT Asset Inventory & Network Security",
    description:
      "Centralized asset inventory, network segmentation, firewall and VPN review.",
  },
  {
    title: "Endpoint & Mobile Security",
    description:
      "Antivirus/EDR, device controls and secure mobile policies.",
  },
  {
    title: "Patch & Vulnerability Management",
    description:
      "Programmatic patching, vulnerability scans and annual VAPT verification.",
  },
  {
    title: "Governance, Policies & Access Controls",
    description:
      "Password policies, MFA, role-based access and oversight mechanisms.",
  },
  {
    title: "Data Protection, Backup & Recovery",
    description:
      "Encrypted backups, BCP/DR drills and recovery testing.",
  },
  {
    title: "Third-Party & Vendor Risk Management",
    description:
      "Vendor assessments, contracts review and third-party controls.",
  },
];

const reviews: Item[] = [
  {
    title: "Firewall, VPN & Wi-Fi Configs",
    description:
      "Review rules, segmentation and secure Wi-Fi best practices.",
  },
  {
    title: "Patch Management",
    description:
      "Policy checks, update cycles and missing critical patches.",
  },
  {
    title: "Logs & Retention",
    description:
      "Log retention verification (180-day minimum) and monitoring health.",
  },
  {
    title: "Employee Awareness",
    description:
      "Training records, phishing readiness and awareness program checks.",
  },
  {
    title: "Incident Response",
    description:
      "IRP review, tabletop exercises and CERT-In 6-hour reporting readiness.",
  },
  {
    title: "Vulnerability Audits",
    description:
      "Annual VAPT, remediation verification and risk scoring.",
  },
];

const controls: Item[] = [
  { title: "1. Effective Asset Management", description: "Centralized IT asset inventory." },
  { title: "2. Network & Email Security", description: "Firewalls, VPNs, SPF/DKIM/DMARC." },
  { title: "3. Endpoint & Mobile Security", description: "Licensed antivirus and mobile protection." },
  { title: "4. Secure Configurations", description: "OS, server & application hardening." },
  { title: "5. Patch Management", description: "Timely OS, application & firmware updates." },
  { title: "6. Incident Management", description: "IRPs & breach reporting." },
  { title: "7. Logging & Monitoring", description: "Retaining and monitoring logs for 180 days." },
  { title: "8. Awareness & Training", description: "Bi-annual cybersecurity training." },
  { title: "9. Third Party Risk Management", description: "Vendor security checks." },
  { title: "10. Data Protection, Backup & Recovery", description: "Encrypted backups, BCP/DR drills." },
  { title: "11. Governance & Compliance", description: "Security policy, oversight & adherence." },
  { title: "12. Robust Password Policy", description: "Strong password controls and MFA." },
  { title: "13. Access Control & Identity Mgmt", description: "Role-based access & least privilege." },
  { title: "14. Physical Security", description: "Controlled access to critical infrastructure." },
  { title: "15. Vulnerability Audits & Assessments", description: "Annual VAPT with remediation." },
];

const methodology = [
  {
    title: "Pre-Audit Gap Analysis",
    description: "Compare current posture against the 15 CERT-In controls.",
  },
  {
    title: "Audit & Validation",
    description:
      "Detailed technical & policy assessment by empanelled auditors.",
  },
  {
    title: "Remediation Guidance",
    description: "Step-by-step fixes, remediation plans and validation.",
  },
  {
    title: "Final Certification",
    description:
      "Official audit report & certification for CERT-In submission.",
  },
];

const deliverables: Item[] = [
  {
    title: "Comprehensive Audit Report",
    description: "Detailed findings, severity and remediation actions.",
  },
  {
    title: "Remediation Support",
    description:
      "Guided fixes and verification assistance before submission.",
  },
  {
    title: "CERT-In Certification",
    description:
      "Signed certificate by authorized auditors for compliance.",
  },
  {
    title: "Future Advisory",
    description:
      "Ongoing roadmap for regulatory changes and improvements.",
  },
  {
    title: "Policy & Procedure Templates",
    description:
      "Ready-to-use templates to meet audit evidence requirements.",
  },
  {
    title: "Training Records",
    description:
      "Employee training plans and evidence of awareness sessions.",
  },
];

const whyChoose: Item[] = [
  {
    title: "CERT-In Empanelled Experts",
    description: "Authorized auditors experienced with MSME needs.",
  },
  {
    title: "End-to-End Compliance",
    description: "From gap analysis to certification and advisory.",
  },
  {
    title: "Trusted by Banks & Startups",
    description: "Experience across financial and technology sectors.",
  },
  {
    title: "Beyond Compliance",
    description: "Focus on real-world resilience, not just checklists.",
  },
];

const needs: Item[] = [
  {
    title: "Inventory & Documentation",
    description:
      "Full IT asset inventory, policies, network diagrams, firewall configs and system logs.",
  },
  {
    title: "People & Processes",
    description:
      "Employee training records, incident handling processes and a single point of contact.",
  },
];

const faqs = [
  {
    question: "Who must undergo the CERT-In cybersecurity audit?",
    answer:
      "MSMEs and other organizations that handle digital data or operate IT systems are expected to have their cybersecurity controls audited by a CERT-In empanelled auditor. Businesses in regulated sectors, those working with government or large enterprise clients, and companies handling customer or financial data should treat it as a priority.",
  },
  {
    question: "What are the penalties for non-compliance?",
    answer:
      "Failing to comply with CERT-In directions issued under Section 70B of the IT Act, 2000 can lead to penalties and legal action, along with indirect costs such as loss of government and enterprise contracts and reputational damage. Speak to ISECURION for guidance on the obligations that apply to your business.",
  },
  {
    question: "How often must MSMEs undergo the audit?",
    answer:
      "The audit should be carried out at least once a year, and again after major changes to your IT environment such as new systems, cloud migrations or significant security incidents.",
  },
  {
    question: "How can ISECURION help?",
    answer:
      "As a CERT-In empanelled auditor, ISECURION runs a pre-audit gap analysis against the 15 CERT-In controls, performs the technical and policy audit, guides remediation, and issues the final audit report and certification. We also provide policy templates, training support and ongoing advisory.",
  },
  {
    question: "Is a CERT-In audit the same as VAPT?",
    answer:
      "No. VAPT is one part of the audit. A CERT-In cybersecurity audit also reviews governance, policies, asset management, access control, logging, backups, incident response, training and third-party risk across all 15 controls.",
  },
  {
    question: "What evidence is required for the audit?",
    answer:
      "Typically an IT asset inventory, security policies, network diagrams, firewall and VPN configurations, system logs covering 180 days, patch records, backup and DR test results, incident response plans, vendor agreements and employee training records.",
  },
  {
    question: "How long does the audit take?",
    answer:
      "For most MSMEs, the audit takes two to six weeks depending on the size of the IT environment, how ready the documentation is, and how much remediation is needed before final certification.",
  },
  {
    question: "Will ISECURION help with CERT-In submission?",
    answer:
      "Yes. We prepare the official audit report and certification in the required format and support you through the submission process and any follow-up queries.",
  },
  {
    question: "Do startups fall under this audit?",
    answer:
      "Yes. Startups that process customer data, run digital platforms or serve enterprise and government clients should complete a CERT-In audit. Getting audited early also builds investor and customer trust.",
  },
  {
    question: "What are the first steps to start?",
    answer:
      "Contact ISECURION for a pre-audit gap analysis. We review your current posture against the 15 CERT-In controls, share a prioritised remediation plan and agree on a timeline for the full audit.",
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

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-white">{children}</strong>;
}

/** Card with a short teal bar on the left edge of the title. */
function AccentCard({
  title,
  description,
  compact = false,
}: Item & { compact?: boolean }) {
  return (
    <div
      className={`h-full rounded-lg bg-[#0E1422] px-6 py-6 transition-colors duration-300 hover:bg-[#121A2C] ${
        compact ? "" : "sm:pb-14"
      }`}
    >
      <div className="relative">
        <span className="absolute -left-6 top-0.5 h-5 w-[2px] bg-[#19D3D3]" />
        <h3 className="text-[16px] font-medium leading-snug text-white sm:text-[18px]">
          {title}
        </h3>
      </div>
      <p className="mt-4 max-w-[330px] text-[13px] leading-[1.75] text-[#B6BDCB] sm:text-[15px]">
        {description}
      </p>
    </div>
  );
}

function AccentGrid({
  items,
  compact = false,
}: {
  items: Item[];
  compact?: boolean;
}) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <AccentCard key={item.title} {...item} compact={compact} />
      ))}
    </div>
  );
}

/** Two-column bordered cards with bold title. */
function OutlineGrid({ items }: { items: Item[] }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
      {items.map((item) => (
        <div
          key={item.title}
          className="h-full rounded-2xl border border-[#1C2537] px-7 py-7 transition-colors duration-300 hover:border-[#2B3954] sm:pb-14"
        >
          <h3 className="text-[17px] font-bold text-white sm:text-[19px]">
            {item.title}
          </h3>
          <p className="mt-2.5 text-[14px] leading-[1.7] text-[#8C97B5] sm:text-[16px]">
            {item.description}
          </p>
        </div>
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
            <InsightBreadcrumb currentPage="CERT-In Cybersecurity Audit for MSMEs in India" />
          </div>
          <h1 className="mx-auto mt-8 max-w-[900px] text-center text-[26px] font-medium leading-[1.4] text-white sm:text-[36px] lg:text-[42px]">
            CERT-In Cybersecurity Audit for MSMEs in India - Mandatory
            Compliance &amp; ₹1&nbsp;Crore Penalty Explained
          </h1>
          <p className="mx-auto mt-5 max-w-[1080px] text-center text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
            The CERT-In Cybersecurity Audit is now a mandatory compliance
            requirement for MSMEs in India. As per Section 70B of the IT Act,
            2000, every MSME must undergo an annual cybersecurity audit by a
            CERT-In empanelled auditor.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href={CONTACT_URL}
              className="rounded-md bg-white px-6 py-3 text-[14px] font-medium text-[#1C2333] shadow-[0_6px_20px_rgba(255,255,255,0.08)] transition hover:bg-[#E6EAF2] sm:text-[15px]"
            >
              Schedule CERT-In Audit
            </Link>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <Section className="mt-14 sm:mt-20">
        <h2 className="text-white">Overview</h2>
        <div className="mt-5 max-w-[1160px] space-y-7 text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[17px]">
          <p>
            <Strong>The CERT-In Cybersecurity Audit</Strong> is now a{" "}
            <Strong>mandatory compliance requirement for MSMEs in India.</Strong>{" "}
            As per <Strong>Section 70B of the IT Act, 2000,</Strong> every{" "}
            <Strong>Micro, Small, and Medium Enterprise (MSME)</Strong> must
            undergo an{" "}
            <Strong>
              annual cybersecurity audit by a CERT-In empanelled auditor.
            </Strong>
          </p>
          <p>
            This regulation aims to protect businesses from rising cyber
            threats. But failure to comply can result in{" "}
            <Strong>penalties up to ₹1 crore,</Strong> imprisonment, loss of
            government contracts, and severe <Strong>reputational damage.</Strong>{" "}
            That&apos;s where <Strong>ISECURION</Strong> comes in - as one of
            India&apos;s trusted <Strong>cybersecurity companies,</Strong> we
            specialize in guiding MSMEs through CERT-In audits, vulnerability
            assessments, penetration testing, compliance consulting, and
            remediation support.
          </p>
        </div>
      </Section>

      {/* WHY IT MATTERS */}
      <Section className="mt-10">
        <h2 className="max-w-[1100px] text-white">
          Why CERT-In Cybersecurity Audit Matters for MSMEs
        </h2>
        <AccentGrid items={whyMatters} />
      </Section>

      {/* SCOPE OF WORK */}
      <Section className="mt-10">
        <h2 className="text-white">Scope of Work</h2>
        <OutlineGrid items={scopeOfWork} />
      </Section>

      {/* WHAT WE REVIEW */}
      <Section className="mt-10">
        <h2 className="max-w-[1000px] text-white">
          What ISECURION Reviews in Your CERT-In Audit
        </h2>
        <AccentGrid items={reviews} />
      </Section>

      {/* 15 CONTROLS */}
      <Section className="mt-10">
        <h2 className="max-w-[1000px] text-white">
          Scope of the 15 CERT-In Cybersecurity Controls
        </h2>
        <AccentGrid items={controls} compact />
      </Section>

      {/* METHODOLOGY */}
      <Section className="mt-10">
        <h2 className="max-w-[1000px] text-white">
          ISECURION&apos;s 4-Phase CERT-In Audit Methodology
        </h2>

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
        <h2 className="text-white">Deliverables - What You Will Receive</h2>
        <AccentGrid items={deliverables} />
      </Section>

      {/* WHY CHOOSE */}
      <Section className="mt-10">
        <h2 className="max-w-[1100px] text-white">
          Why Choose ISECURION - Trusted Security Experts
        </h2>
        <AccentGrid items={whyChoose} />
      </Section>

      {/* WHAT WE NEED */}
      <Section className="mt-10">
        <h2 className="text-white">What ISECURION Needs from You</h2>
        <OutlineGrid items={needs} />
      </Section>

      {/* FAQ */}
      <FAQSection
        variant="insight"
        title={<>Frequently Asked Questions: CERT-In MSME Cybersecurity Audit</>}
        faqs={faqs}
      />

      {/* CTA */}
      <section className="mt-16 rounded-t-[40px] bg-[#111827]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="max-w-[920px] text-[24px] font-semibold leading-[1.35] text-white sm:text-[42px]">
            Don&apos;t risk a ₹1&nbsp;crore penalty - Get Compliant Now
          </h2>
          <p className="mt-5 max-w-[1080px] text-[14px] leading-[1.8] text-[#C9CED8] sm:text-[18px]">
            Contact ISECURION for a quick pre-audit gap analysis and end-to-end
            CERT-In audit support.
          </p>
          <Link
            href={CONTACT_URL}
            className="mt-10 inline-flex items-center gap-2 rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-8 py-3.5 text-[14px] font-medium text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[15px]"
          >
            Contact ISECURION
            <Icon icon="mdi:arrow-right" width={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Page;
