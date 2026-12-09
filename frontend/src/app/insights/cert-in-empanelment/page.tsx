"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";
// No CERT-In specific endpoint exists yet; this one accepts the same fields.
import { certInEmpanelment } from "../../../services/api/contact";

interface QuoteFormData {
  email: string;
  companyname: string;
  assementtype: string;
  consent: boolean;
  turnstileToken: string;
}

const assessmentOptions = [
  "Web Application VAPT",
  "Mobile Application VAPT",
  "Network / Infrastructure VAPT",
  "API Security Testing",
  "Cloud & Container Security Assessment",
  "Source Code Review",
  "RBI / SEBI / IRDAI Compliance Audit",
  "Digital Forensics & Incident Response",
  "Red Team Assessment",
];

const youWillLearn = [
  "What CERT-In Empanelment actually means",
  "How it benefits your organization",
  "What services only CERT-In Empanelled companies can offer",
  "Why working with ISECURION gives you a strategic advantage",
  "How to verify an empanelled company",
];

type AccentCard = { title: string; text: string; icon?: string };

const certInRole: AccentCard[] = [
  {
    icon: "mdi:access-point",
    title: "Incident Response Services",
    text: "CERT-In acts as the national coordinator for cyber incidents, issuing guidance and coordinating with affected entities to limit impact and restore services.",
  },
  {
    icon: "mdi:chart-line",
    title: "Threat Intelligence",
    text: "Through continuous monitoring and vulnerability advisories, CERT-In helps organisations respond earlier to emerging threats.",
  },
  {
    icon: "mdi:notebook-outline",
    title: "Guidelines & Best Practices",
    text: "CERT-In provides operational guidance, baselines and best practices that are widely used by government and enterprise teams.",
  },
  {
    icon: "mdi:badge-account-outline",
    title: "Empanelment of Auditors",
    text: "To ensure audits are conducted to an expected standard, CERT-In maintains an empanelled list of auditors qualified to perform regulator-accepted assessments.",
  },
];

const empanelmentMeaning: AccentCard[] = [
  {
    title: "Meaning of Empanelment",
    text: "Being empanelled means a firm is on an official, vetted roster and authorised to perform specific audit services that are accepted by government and regulators.",
  },
  {
    title: "Purpose of Empanelment",
    text: "It ensures only capable, ethical, and technically proficient firms perform audits for government departments, PSUs and other regulated entities.",
  },
  {
    title: "Typical services under Empanelment",
    text: "VAPT, network & application audits, code review, cloud & container assessments, incident response, and compliance audits (ISO/SOC/RBI/SEBI).",
  },
  {
    title: "Regulator Acceptance",
    text: "Empanelled auditors produce reports in formats and with evidence handling that help regulators accept findings without substantial rework.",
  },
];

const whyImportant: AccentCard[] = [
  {
    icon: "mdi:shield-check-outline",
    title: "Regulatory Compliance",
    text: "Regulators such as RBI, SEBI and IRDAI often require or strongly prefer audits conducted by CERT-In empanelled auditors for formal compliance submissions.",
  },
  {
    icon: "mdi:medal-outline",
    title: "Trust & Credibility",
    text: "Empanelment acts as a government-backed trust signal that the firm adheres to recognised methodologies and ethical practices.",
  },
  {
    icon: "mdi:book-open-page-variant-outline",
    title: "Legal Recognition",
    text: "Evidence and reports from empanelled auditors are structured for legal and regulatory scrutiny - important during investigations or compliance reviews.",
  },
  {
    icon: "mdi:cog-outline",
    title: "Quality Assurance",
    text: "Empanelled firms are periodically reviewed to ensure ongoing compliance with CERT-In's standards and processes.",
  },
  {
    icon: "mdi:alert-outline",
    title: "Incident Response Authority",
    text: "In regulated incidents, empanelled auditors can produce forensic reports accepted by national authorities and regulators.",
  },
];

type IconCard = { icon: string; title: string; text: string; href?: string };

const businessHelp: IconCard[] = [
  {
    icon: "mdi:bug-outline",
    title: "Vulnerability Assessment & Penetration Testing (VAPT)",
    href: "/services/vulnerability-assessment-penetration-testing",
    text: "These engagements combine automated scanning and manual exploitation to identify exploitable vulnerabilities. Reports include reproducible evidence, CVSS scoring, business-impact mapping and remediation steps tailored for engineering teams.",
  },
  {
    icon: "mdi:file-code-outline",
    title: "Source Code Review & Secure SDLC advice",
    href: "/services/secure-code-review",
    text: "Code review identifies logic flaws and insecure patterns. Empanelled auditors provide guidance to integrate security into build pipelines and reduce reintroduction of defects.",
  },
  {
    icon: "mdi:cloud-outline",
    title: "Cloud & Container Security",
    href: "/services/cloud-security-assessment",
    text: "Assessments of IAM, storage controls, VPC/network ACLs, container runtime security, and CI/CD hygiene. For modern infra, these checks prevent common misconfiguration-based breaches.",
  },
  {
    icon: "mdi:notebook-check-outline",
    title: "GRC Mapping",
    href: "/services/iso-27001",
    text: "Auditors map controls to ISO 27001, SOC 2, PCI-DSS, RBI controls, etc., provide gap analysis, and deliver remediation roadmaps for rapid regulator submissions.",
  },
  {
    icon: "mdi:tools",
    title: "Digital Forensics & Incident Response",
    href: "/services/managed-security-services",
    text: "On a breach, empanelled auditors can perform forensic evidence collection with chain-of-custody, reconstruct timelines, and prepare regulator-defensible reports.",
  },
];

const isecurionTrust: AccentCard[] = [
  {
    title: "Our Journey & Leadership",
    text: "Founded by ethical hackers and security leaders, ISECURION has partnered with BFSI, healthcare, e-commerce and government clients to secure critical services and advise leaders on governance and risk.",
  },
  {
    title: "Certifications & Expertise",
    text: "Our professionals hold CEH, OSCP, CISSP, CISA, ISO 27001 LA, CRISC, and cloud security certifications. We combine this with hands-on forensics and red team experience.",
  },
  {
    title: "Comprehensive Service Coverage",
    text: "ISECURION delivers VAPT, cloud assessments, source code review, red teaming, forensics, incident response and GRC consulting - with regulator-ready reporting templates.",
  },
  {
    title: "Trusted Partner",
    text: "Our audit reports are accepted by government bodies and regulators, helping clients achieve compliance faster and with less administrative overhead.",
  },
];

const strategicAdvantages: IconCard[] = [
  {
    icon: "mdi:file-document-check-outline",
    title: "Government-Approved Recognition",
    text: "Audit reports from ISECURION are crafted in templates and evidence formats that regulators accept, reducing back-and-forth and rework.",
  },
  {
    icon: "mdi:check-decagram",
    title: "Comprehensive Compliance Coverage",
    text: "Methodologies map to ISO, SOC 2, PCI-DSS, RBI and domain-specific frameworks so you can meet both domestic and international expectations.",
  },
  {
    icon: "mdi:speedometer",
    title: "Faster Regulator Approval",
    text: "Empanelled reports accelerate compliance reviews and reduce administrative delays during audits and inspections.",
  },
  {
    icon: "mdi:account-group-outline",
    title: "Depth of Expertise",
    text: "ISECURION combines tactical offensive testing with enterprise governance so findings are practical and prioritized for your business context.",
  },
  {
    icon: "mdi:arrow-collapse-vertical",
    title: "Scalability",
    text: "From startups to large government projects, we tailor scope, delivery and remediation assistance to scale with organisational needs.",
  },
];

const mandateRows = [
  [
    "Banking & NBFC",
    "RBI Cybersecurity Framework",
    "VAPT & infrastructure audits for internet banking and critical systems; regulator-ready reports.",
  ],
  [
    "Insurance",
    "IRDAI Information Security Guidelines",
    "Annual testing and compliance evidence for policy & claims platforms.",
  ],
  [
    "Exchanges & Brokers",
    "SEBI Circulars",
    "Critical platform testing and network security validation.",
  ],
  [
    "Government Portals / Smart Cities",
    "MeitY & NIC Guidelines",
    "Pre-go-live audits and ongoing assurance for e-governance projects.",
  ],
  [
    "Healthcare",
    "National Digital Health Mission (NDHM)",
    "Patient data protection assessments and regulatory mapping.",
  ],
];

const myths = [
  {
    myth: "Any cybersecurity company can perform government audits",
    reality:
      "Only CERT-In empanelled companies are authorised to perform audits in many government and regulated contexts. Non-empanelled firms can help with internal testing, but their reports may not be accepted for compliance submissions.",
  },
  {
    myth: "Empanelment is just a formality",
    reality:
      "Empanelment includes scrutiny of methodology, capability, personnel, and evidence handling. CERT-In evaluates these aspects to ensure firms can deliver regulator-defensible work.",
  },
  {
    myth: "CERT-In empanelment is permanent",
    reality:
      "Empanelment is time-bound and requires renewal. CERT-In periodically reassesses empanelled firms to confirm continued compliance with standards.",
  },
  {
    myth: "Empanelled companies are only for government clients",
    reality:
      "Private organisations benefit from the credibility and higher quality assurance empanelment provides. It reduces procurement friction and offers stronger assurance to customers and partners.",
  },
];

const comparisonRows = [
  [
    "Regulator recognition",
    "Reports accepted by many regulators",
    "May require additional validation",
  ],
  [
    "Evidence handling",
    "Chain-of-custody & secure storage",
    "Varies by provider; may not follow regulator formats",
  ],
  [
    "Post-incident acceptance",
    "Accepted for investigations by authorities",
    "May be contested in formal reviews",
  ],
  [
    "Suitability for government projects",
    "Typically required",
    "Not suitable for formal compliance submissions",
  ],
];

const beyondCompliance: AccentCard[] = [
  {
    title: "Security Maturity Roadmap",
    text: "We assess current maturity, prioritise fixes, and define a realistic roadmap aligned to business objectives.",
  },
  {
    title: "Employee Awareness & Training",
    text: 'Phishing simulations and role-based training reduce human risk and strengthen your "human firewall".',
  },
  {
    title: "Continuous Monitoring",
    text: "Managed scanning, triage and dark web monitoring detect threats early and reduce time-to-remediate.",
  },
  {
    title: "Incident Readiness Planning",
    text: "Playbooks, tabletop exercises and forensic workflows prepare teams to contain and recover quickly from incidents.",
  },
];

const verifySteps = [
  [
    "Check the CERT-In website",
    "Visit the website and look up the list of empanelled auditors, confirm the company name, empanelment number and validity period.",
  ],
  [
    "Request the empanelment certificate",
    "Ask the vendor for a copy of their certificate and verify that the scope matches the service you require (e.g., VAPT, forensics).",
  ],
  [
    "Review sample, redacted reports",
    "Examine the structure and evidence quality - ensure findings are reproducible and remediation guidance is actionable.",
  ],
  [
    "Ask for sector references",
    "Prefer auditors with experience in your industry - BFSI, healthcare, telecom and government projects have unique expectations.",
  ],
];

const faqs = [
  {
    question: "What is CERT-In Empanelment?",
    answer: (
      <>
        CERT-In Empanelment is a formal recognition by the Government of India’s
        Computer Emergency Response Team (CERT-In) that a cybersecurity firm
        meets technical, procedural, and ethical standards to perform
        regulator-accepted audits and assessments.
      </>
    ),
  },
  {
    question: "Who needs a CERT-In empanelled audit?",
    answer: (
      <>
        Government departments, PSUs, and regulated sectors (banks, insurance,
        telecom, exchanges, and smart city projects) require CERT-In empanelled
        auditors. Private organisations seeking regulatory readiness or client
        trust also choose empanelled auditors such as{" "}
        <a className="inline-link" href="/contact-us.html">
          ISECURION
        </a>
        .
      </>
    ),
  },
  {
    question:
      "Are reports from empanelled auditors accepted by RBI, SEBI, and IRDAI?",
    answer: (
      <>
        Yes. Reports from empanelled auditors are structured to align with
        compliance frameworks such as RBI’s Cyber Security Framework, SEBI
        circulars, and IRDAI guidelines - ensuring faster acceptance and
        minimal rework.
      </>
    ),
  },
  {
    question: "Can non-empanelled firms perform VAPT?",
    answer: (
      <>
        Non-empanelled firms can perform internal{" "}
        <a
          className="inline-link"
          href="../services/vulnerability-assessment-penetration-testing"
        >
          Vulnerability Assessment and Penetration Testing (VAPT)
        </a>
        , but for formal regulatory submissions, CERT-In empanelled auditors
        like ISECURION are required.
      </>
    ),
  },
  {
    question: "How long does a CERT-In recognised audit take?",
    answer: (
      <>
        A focused web VAPT might take 1-2 weeks, while full infrastructure and
        compliance audits (like{" "}
        <a
          className="inline-link"
          href="/services/iso-27001"
        >
          ISO 27001
        </a>{" "}
        or{" "}
        <a
          className="inline-link"
          href="/services/soc-2-compliance"
        >
          SOC 2 Compliance
        </a>
        ) can take 3-6 weeks, depending on scope and complexity.
      </>
    ),
  },
  {
    question: "Will the audit disrupt production environments?",
    answer: (
      <>
        ISECURION follows controlled testing methodologies to ensure minimal
        disruption. Intrusive tests are performed in staging or during
        maintenance windows after approvals.
      </>
    ),
  },
  {
    question: "Do empanelled auditors help with remediation?",
    answer: (
      <>
        Yes. ISECURION provides detailed remediation support and re-validation
        after issues are fixed-ensuring end-to-end compliance readiness.
      </>
    ),
  },
  {
    question: "Can CERT-In empanelled auditors perform Red Team Assessments?",
    answer: (
      <>
        Many empanelled auditors, including ISECURION, are equipped to perform
        advanced{" "}
        <a
          className="inline-link"
          href="/services/red-team-assessment"
        >
          Red Team Assessments
        </a>{" "}
        simulating sophisticated attack scenarios.
      </>
    ),
  },
  {
    question: "How do I verify an auditor’s empanelment?",
    answer: (
      <>
        Visit CERT-In’s official empanelled auditors list and confirm company
        details, empanelment ID, and validity period.
      </>
    ),
  },
  {
    question: "Is CERT-In empanelment permanent?",
    answer: (
      <>
        No. Empanelment is time-bound and requires periodic renewal, ensuring
        firms maintain quality and compliance with CERT-In standards.
      </>
    ),
  },
  {
    question: "Does empanelment cover cloud and container security?",
    answer: (
      <>
        Yes. ISECURION performs{" "}
        <a
          className="inline-link"
          href="/services/cloud-security-assessment"
        >
          Cloud Security Assessments
        </a>{" "}
        covering AWS, Azure, and Kubernetes environments as part of CERT-In
        aligned methodologies.
      </>
    ),
  },
  {
    question: "What is post-audit validation?",
    answer: (
      <>
        Post-audit validation (re-testing) confirms that identified
        vulnerabilities have been resolved. A final validation report is
        issued, ready for regulatory submission.
      </>
    ),
  },
  {
    question: "How much does a CERT-In recognised audit cost?",
    answer: (
      <>
        Costs depend on asset volume, application complexity, and compliance
        requirements. Contact{" "}
        <a className="inline-link" href="/company/contact">
          ISECURION
        </a>{" "}
        for a custom quote.
      </>
    ),
  },
  {
    question:
      "Does ISECURION provide SOC 2 or ISO 27001 readiness services?",
    answer: (
      <>
        Yes. Explore our{" "}
        <a
          className="inline-link"
          href="/services/soc-2-compliance"
        >
          SOC 2 Audit
        </a>{" "}
        and{" "}
        <a
          className="inline-link"
          href="/services/iso-27001"
        >
          ISO 27001 Audit
        </a>{" "}
        services to strengthen your information security management systems.
      </>
    ),
  },
  {
    question: "How can I engage ISECURION for a CERT-In audit?",
    answer: (
      <>
        Fill out the quote form in the header or visit our{" "}
        <a className="inline-link" href="/company/contact">
          Contact Us
        </a>{" "}
        page. Our team will arrange a scoping discussion and send a tailored
        proposal.
      </>
    ),
  },
];

const sectionClass = "mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8";
const h2Class =
  "max-w-[920px] text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]";
const leadClass =
  "mt-4 text-[13px] leading-[1.8] text-[#C2C9D6] sm:text-[16px] sm:leading-[31px] 2xl:text-[18px]";
const fieldClass =
  "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#0C0507] px-3.5 text-[14px] text-white outline-none placeholder:text-[#C2C2C2] focus:border-[#527FC5]";
const labelClass = "mb-2 block text-[14px] text-white sm:text-[16px]";

function AccentGrid({ cards }: { cards: AccentCard[] }) {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <article key={c.title} className="rounded-[6px] bg-[#0E1522] py-6 pr-6">
          <h3 className="flex items-center justify-between gap-3 border-l-2 border-[#19D3D3] pl-6 text-[16px] font-medium text-white sm:text-[18px]">
            {c.title}
            {c.icon && (
              <Icon
                icon={c.icon}
                aria-hidden="true"
                className="shrink-0 text-[28px] text-[#19D3D3]"
              />
            )}
          </h3>
          <p className="mt-5 pl-6 text-[13px] leading-[1.75] text-[#C2C9D6] sm:text-[15px]">
            {c.text}
          </p>
        </article>
      ))}
    </div>
  );
}

function IconCardGrid({ cards }: { cards: IconCard[] }) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
      {cards.map((c, i) => (
        <article
          key={c.title}
          className={`rounded-[16px] border border-[#1C2638] bg-gradient-to-b from-[#0E1424] to-[#080D18] p-6 sm:p-8 ${
            i < 2 ? "lg:col-span-3" : "lg:col-span-2"
          }`}
        >
          <span className="flex size-[52px] items-center justify-center rounded-[10px] bg-gradient-to-br from-[#7C5CFF] to-[#2F7BFF] shadow-[0_6px_20px_rgba(90,90,255,0.35)]">
            <Icon
              icon={c.icon}
              aria-hidden="true"
              className="text-[26px] text-white"
            />
          </span>
          <h3 className="mt-5 text-[16px] font-semibold text-white sm:text-[20px]">
            {c.href ? (
              <Link
                href={c.href}
                className="underline underline-offset-4 hover:text-[#6EA2FF]"
              >
                {c.title}
              </Link>
            ) : (
              c.title
            )}
          </h3>
          <p className="mt-3 text-[13px] leading-[1.8] text-[#9AA6BD] sm:text-[16px]">
            {c.text}
          </p>
        </article>
      ))}
    </div>
  );
}

function LightTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <>
      <div className="mt-8 space-y-3 lg:hidden">
        {rows.map((row) => (
          <article key={row[0]} className="rounded-md bg-[#262C3B] p-4">
            <h3 className="text-[14px] font-semibold text-white">{row[0]}</h3>
            <dl className="mt-3 space-y-2">
              {row.slice(1).map((cell, i) => (
                <div key={headers[i + 1]}>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A9C2FF]">
                    {headers[i + 1]}
                  </dt>
                  <dd className="mt-0.5 text-[12px] leading-[1.6] text-[#D1D6E0]">
                    {cell}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <div className="hidden overflow-hidden rounded-[6px] lg:block">
        <table className="w-full border-collapse bg-[#262C3B] text-left">
          <thead className="bg-[#E8EEFF] text-[#0B0B12]">
            <tr>
              {headers.map((h) => (
                <th key={h} className="px-5 py-5 text-[17px] font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="align-top">
                {row.map((cell, i) => (
                  <td
                    key={i}
                    className="border-x border-[#3A4152] px-5 py-4 text-[17px] leading-[1.75] text-[#D1D6E0] first:border-l-0 last:border-r-0"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Page() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const { success, failure } = useFormRedirect();
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteFormData>({ mode: "onChange" });

  const submit = async (data: QuoteFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }
    setLoading(true);
    try {
      const response = await certInEmpanelment({ ...data, turnstileToken });
      if (response.status === 200) {
        success();
        reset();
        setTurnstileToken("");
        turnstileRef.current?.reset();
      } else {
        failure();
      }
    } catch {
      failure();
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#070D1A] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1E45] via-[#0A1630] to-[#070D1A]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(#3B5BA8_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <InsightBreadcrumb currentPage="What Is CERT-In Empanelment" />
          <div className="mt-10 grid gap-10 lg:grid-cols-[0.75fr_1fr] lg:gap-12">
            <div>
              <h1 className="text-[28px] font-semibold leading-[1.4] text-white sm:text-[42px]">
                What Is CERT-In Empanelment and Why Choosing a CERT-In
                Empanelled Company Like ISECURION Matters
              </h1>
              <p className="mt-6 text-[14px] leading-[1.9] text-[#C1CBDA] sm:text-[18px]">
                Cybersecurity is no longer an optional investment - it&apos;s a
                regulatory requirement and a business necessity. As India
                accelerates its digital transformation journey, government
                agencies, enterprises, and even startups are increasingly under
                the scanner for how well they protect their systems, customer
                data, and critical infrastructure.
              </p>
              <p className="mt-5 text-[14px] leading-[1.9] text-[#C1CBDA] sm:text-[18px]">
                But when organizations want to get their security posture
                assessed, they face a fundamental question: &ldquo;Who is
                authorized to perform a security audit that regulators and
                clients will actually recognize?&rdquo; The answer lies in
                CERT-In Empanelment. CERT-In (Computer Emergency Response Team -
                India), under MeitY, maintains the list of trusted auditors and
                defines standards for how audits should be performed and
                reported.
              </p>
            </div>

            <div
              id="quote-form"
              className="h-fit scroll-mt-24 rounded-[20px] bg-[#202124] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-9"
            >
              <h2 className="text-[18px] font-semibold text-white sm:text-[22px]">
                Request a CERT-In Audit Quote
              </h2>
              <p className="mt-2 text-[13px] text-[#C9CED8] sm:text-[18px]">
                Get a customised, regulator-ready compliance &amp; security
                audit plan.
              </p>
              <form
                className="mt-8 space-y-6"
                onSubmit={handleSubmit(submit)}
                noValidate
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ci-email" className={labelClass}>
                      Work Email <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="ci-email"
                      type="email"
                      placeholder="youremail@company.com"
                      autoComplete="email"
                      {...register("email", {
                        required: "Work email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        },
                      })}
                      className={`${fieldClass} ${errors.email ? "border-[#EF5555]" : ""}`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="ci-company" className={labelClass}>
                      Company Name <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="ci-company"
                      type="text"
                      placeholder="Company name"
                      autoComplete="organization"
                      {...register("companyname", {
                        required: "Company name is required",
                        validate: (value) =>
                          value.trim() !== "" || "Company name is required",
                        pattern: {
                          value: /^[a-zA-Z0-9\s&.,'-]*$/,
                          message: "Please enter a valid company name",
                        },
                      })}
                      className={`${fieldClass} ${
                        errors.companyname
                          ? "!border-[#EF5555] focus:!border-[#EF5555]"
                          : ""
                      }`}
                    />
                    {errors.companyname && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.companyname.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="ci-type" className={labelClass}>
                    Select Assessment Type{" "}
                    <span className="text-[#EF5555]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="ci-type"
                      defaultValue=""
                      {...register("assementtype", {
                        required: "Assessment type is required",
                      })}
                      className={`${fieldClass} appearance-none pr-10 ${errors.assementtype ? "border-[#EF5555]" : ""}`}
                    >
                      <option value="">Select Assessment Type</option>
                      {assessmentOptions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    <Icon
                      icon="mdi:chevron-down"
                      width={20}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
                    />
                  </div>
                  {errors.assementtype && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.assementtype.message}
                    </p>
                  )}
                </div>

                <Turnstile
                  ref={turnstileRef}
                  siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                  onSuccess={(token) => setTurnstileToken(token)}
                  onExpire={() => setTurnstileToken("")}
                  onError={() => setTurnstileToken("")}
                />

                <div>
                  <div className="flex items-start gap-3">
                    <input
                      id="ci-consent"
                      type="checkbox"
                      {...register("consent", {
                        required:
                          "Please accept the Terms of Use and Privacy Policy",
                      })}
                      className="mt-1 size-4 shrink-0 accent-[#4D78C4]"
                    />
                    <label
                      htmlFor="ci-consent"
                      className="text-[11px] leading-[1.7] text-[#C9CED8] sm:text-[12px]"
                    >
                      By clicking submit below, you agree to our Terms of Use
                      and Privacy Policy. Additionally, you consent to allow
                      ISECURION Technology &amp; Consulting Pvt. Ltd. to store
                      and process the personal information submitted above to
                      provide you the content requested.
                    </label>
                  </div>
                  {errors.consent && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.consent.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white transition hover:brightness-110 disabled:opacity-70 sm:text-[18px]"
                >
                  {loading ? "Submitting..." : "Get Quote →"}
                </button>
              </form>
            </div>
          </div>

          <h2 className="mt-14 text-[16px] font-bold text-white sm:text-[20px]">
            In this comprehensive guide, you&apos;ll learn:
          </h2>
          <ul className="mt-5 space-y-3">
            {youWillLearn.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-[13px] text-[#B9C3D6] sm:text-[17px]"
              >
                <Icon
                  icon="mdi:check-circle"
                  aria-hidden="true"
                  className="shrink-0 text-[20px] text-[#8DBA47]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* UNDERSTANDING CERT-IN */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Understanding CERT-In : India&apos;s National Cybersecurity Backbone
        </h2>
        <p className={leadClass}>
          Before diving into empanelment specifics, it helps to understand
          CERT-In&apos;s role at a national level. CERT-In (Computer Emergency
          Response Team - India) was formed under the Information Technology
          Act, 2000, and strengthened to coordinate incident response, publish
          advisories and set expectations for cybersecurity across public and
          private sectors.
        </p>
        <AccentGrid cards={certInRole} />
        <p className={`${leadClass} mt-10`}>
          CERT-In&apos;s role ensures that when critical incidents happen -
          whether in finance, healthcare, or government services - there is a
          trusted national capability to coordinate responses, investigate
          incidents and publish lessons learned that improve national
          resilience.
        </p>
      </section>

      {/* WHAT IS EMPANELMENT */}
      <section className={sectionClass}>
        <h2 className={h2Class}>What Is CERT-In Empanelment?</h2>
        <p className={leadClass}>
          CERT-In Empanelment is the government&apos;s formal recognition of a
          cybersecurity firm&apos;s competence, process maturity, and ability to
          produce regulator-acceptable audit reports. Empanelled firms are
          trusted to handle sensitive evidence, follow documented methodologies,
          and deliver outputs that regulators - like RBI, SEBI and MeitY -
          accept for compliance purposes.
        </p>
        <AccentGrid cards={empanelmentMeaning} />
        <p className={`${leadClass} mt-10`}>
          Only firms with valid, current empanelment should be engaged for
          regulated projects where compliance evidence is required. For private
          internal exercises, other competent providers can be used, but they
          may not meet regulator expectations for formal submissions.
        </p>
      </section>

      {/* WHY IMPORTANT */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Why CERT-In Empanelment Is Important for Organisations
        </h2>
        <p className={leadClass}>
          You might ask: what real difference does empanelment make to an
          organisation? The answer spans legal recognition, credibility with
          stakeholders, practical audit quality, and incident response
          authority.
        </p>
        <AccentGrid cards={whyImportant} />
        <p className={`${leadClass} mt-10`}>
          For any organisation handling sensitive information or operating in
          regulated sectors, empanelment of the auditor should be part of the
          procurement checklist.
        </p>
      </section>

      {/* HOW COMPANIES HELP */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          How CERT-In Empanelled Companies Help Businesses
        </h2>
        <p className={leadClass}>
          Empanelled firms do more than test - they partner with organisations
          to reduce risk, meet compliance expectations, and embed security into
          operations. Below we expand the key service areas and practical
          outcomes you can expect from an empanelled audit engagement.
        </p>
        <IconCardGrid cards={businessHelp} />
        <p className={`${leadClass} mt-10`}>
          All of these services are delivered with attention to evidence
          handling, reproducibility and regulator-focused reporting - the key
          differentiator of empanelled auditors compared with ad-hoc testing
          providers.
        </p>
      </section>

      {/* ISECURION TRUST */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          ISECURION : A CERT-In Empanelled Cybersecurity Company You Can Trust
        </h2>
        <p className={leadClass}>
          ISECURION is among India&apos;s respected cybersecurity and compliance
          consultancies - proudly recognised as a CERT-In Empanelled Information
          Security Auditing Organisation. Our team combines offensive security
          skills with governance expertise to deliver practical, regulator-ready
          outcomes.
        </p>
        <AccentGrid cards={isecurionTrust} />
      </section>

      {/* STRATEGIC ADVANTAGES */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          The Strategic Advantages of Working With ISECURION
        </h2>
        <p className={leadClass}>
          Working with ISECURION delivers measurable advantages that go beyond a
          single audit. Below are strategic gains you can expect.
        </p>
        <IconCardGrid cards={strategicAdvantages} />
      </section>

      {/* MANDATES */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Compliance &amp; Regulatory Mandates Supported by CERT-In Empanelled
          Companies
        </h2>
        <p className={leadClass}>
          If your organisation operates in any of these sectors, working with an
          empanelled company like ISECURION is often mandatory or strongly
          recommended.
        </p>
        <div className="mt-10 lg:rounded-[10px] lg:border lg:border-[#2A3040] lg:p-6">
          <LightTable
            headers={[
              "Sector",
              "Regulatory Requirement",
              "Role of CERT-In Empanelled Auditor",
            ]}
            rows={mandateRows}
          />
        </div>
        <p className={`${leadClass} mt-10`}>
          This mapping is illustrative; exact regulatory obligations may vary by
          project and jurisdiction - contact{" "}
          <strong className="font-semibold text-white">ISECURION</strong> for a
          tailored compliance assessment.
        </p>
      </section>

      {/* MYTHS */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Common Myths About CERT-In Empanelment - Debunked
        </h2>
        <p className={leadClass}>
          There are several misconceptions about what empanelment means. We
          explain each myth and the reality to help procurement and security
          teams make informed choices.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {myths.map((m) => (
            <article key={m.myth} className="rounded-[8px] bg-[#0E1522] p-6">
              <p className="text-[17px] font-semibold text-[#E24B4A] sm:text-[19px]">
                Myth:
              </p>
              <h3 className="mt-2 text-[14px] font-semibold text-white sm:text-[16px]">
                {m.myth}
              </h3>
              <p className="mt-3 text-[13px] leading-[1.8] text-[#C2C9D6] sm:text-[15px]">
                <strong className="font-semibold text-[#E4E9F1]">
                  Reality:
                </strong>{" "}
                {m.reality}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-14">
          <LightTable
            headers={[
              "Question",
              "Empanelled Auditor",
              "Non-Empanelled Provider",
            ]}
            rows={comparisonRows}
          />
        </div>
      </section>

      {/* BEYOND COMPLIANCE */}
      <section className={sectionClass}>
        <h2 className={h2Class}>How ISECURION Helps You Beyond Compliance</h2>
        <p className={leadClass}>
          ISECURION&apos;s mission goes beyond &quot;checking boxes&quot;. We
          help organisations build security capability and resilience through
          remediation support, roadmaps, training and managed services.
        </p>
        <AccentGrid cards={beyondCompliance} />
        <p className={`${leadClass} mt-10`}>
          These services close the loop from audit to remediation to continuous
          assurance, moving organisations from point-in-time compliance to
          ongoing security maturity.
        </p>
      </section>

      {/* VERIFY */}
      <section className={sectionClass}>
        <h2 className={h2Class}>How to Verify a CERT-In Empanelled Company</h2>
        <p className={leadClass}>
          Before engaging a cybersecurity firm, verify empirical proof of
          empanelment and scope to ensure the audit will meet regulatory or
          project needs.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {verifySteps.map(([title, text]) => (
            <article
              key={title}
              className="rounded-[16px] border border-[#1C2638] bg-[#070C17] p-6 pb-10 sm:p-8 sm:pb-12"
            >
              <h3 className="text-[16px] font-semibold text-white sm:text-[20px]">
                {title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.75] text-[#9AA6BD] sm:text-[16px]">
                {text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <FAQSection
        variant="insight"
        title="Frequently Asked Questions: CERT-In Empanelment"
        faqs={faqs}
      />

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center rounded-[10px] bg-[#1A1F2B] px-6 py-12 text-center sm:py-14">
          <h2 className="text-[22px] font-medium text-white sm:text-[34px]">
            Partner with ISECURION - a CERT-In Empanelled Auditor
          </h2>
          <p className="mt-5 max-w-[900px] text-[13px] leading-[1.8] text-[#C9CED8] sm:text-[18px]">
            Protect your systems, streamline regulator submissions, and build
            stakeholder trust with a government-recognised cybersecurity
            partner.
          </p>
          <Link
            href="/company/contact"
            className="mt-8 rounded-[6px] bg-white px-7 py-3 text-[14px] font-medium text-[#1C2A4A] transition hover:bg-[#E6EEFF] sm:text-[16px]"
          >
            Request Your CERT-In Audit Quote →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Page;
