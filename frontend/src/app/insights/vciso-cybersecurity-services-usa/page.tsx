"use client";
import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import InsightCTA from "../../../components/ui/InsightCTA";
import { vcisoServices } from "../../../services/api/contact";

interface VcisoFormData {
  email: string;
  companyname: string;
  phonenumber: string;
  location: string;
  need: string;
  consent: boolean;
}

const VCISO_SERVICE = "/services/vciso";
const VAPT_SERVICE = "/services/vulnerability-assessment-penetration-testing";
const SOC2_SERVICE = "/services/soc-2-compliance";
const ISO_SERVICE = "/services/iso-27001";
const IR_SERVICE = "/services/managed-security-services";
const SOC_SERVICE = "/services/managed-security-services";
const CONTACT_PAGE = "/company/contact";

const inlineLinkClass =
  "font-medium text-[#2F7BFF] underline-offset-2 hover:text-[#6EA2FF] hover:underline";

const needOptions = [
  "SOC 2 Readiness & Maintenance",
  "HIPAA Compliance",
  "NYDFS Part 500 / Named CISO",
  "FTC Safeguards Qualified Individual",
  "CMMC / NIST SP 800-171",
  "SEC Cybersecurity Governance",
  "Board & Executive Reporting",
  "Incident Response Leadership",
  "Vendor & Third-Party Risk",
  "Other",
];

const locationOptions = [
  "United States",
  "Canada",
  "United Kingdom",
  "India",
  "United Arab Emirates",
  "Other",
];

const engagementCovers = [
  "Security strategy, roadmap and budget tied to regulatory deadlines and business risk",
  "Named CISO or Qualified Individual support for NYDFS Part 500 and FTC Safeguards",
  "SOC 2, HIPAA, NIST CSF 2.0, CMMC and state privacy readiness under one control set",
  "Board and executive reporting, including SEC cybersecurity governance support",
  "Vendor and third-party risk programs, plus customer security questionnaire support",
  "Incident response leadership and multi-regulator notification planning",
  "Penetration test oversight backed by our CREST accredited testing team",
];

const stats = [
  ["500+", "VAPT & Compliance Engagements Completed Globally"],
  ["CREST", "Accredited Company for Penetration Testing"],
  ["1-2 Wks", "Typical vCISO Onboarding Time"],
  ["$250K - $400K+", "Typical Full-Time US CISO Total Compensation"],
];

const whyChoose = [
  [
    "Cost Efficiency:",
    "Executive-level expertise at a fraction of full-time CISO compensation, which includes salary, bonus, equity and benefits",
  ],
  [
    "Speed:",
    "No 3-6 month executive hiring cycle. ISECURION typically onboards a vCISO within 1-2 weeks",
  ],
  [
    "Regulatory Breadth:",
    "Exposure across SEC, NYDFS, FTC Safeguards, HIPAA, CMMC and state privacy laws, rather than the narrower experience of a single in-house hire",
  ],
  [
    "Board & Investor Credibility:",
    "Independent, external validation of your security program carries weight with boards, auditors, acquirers and cyber insurers",
  ],
  [
    "Scalability:",
    "Engagement scope flexes up during audits, funding rounds, M&A due diligence or incidents, and scales down in steady-state periods",
  ],
  [
    "Objectivity:",
    "An external vCISO can deliver unpopular risk assessments without internal political pressure",
  ],
  [
    "Sales Enablement:",
    "Faster, more credible answers to enterprise security questionnaires and a clear path to SOC 2, so security stops stalling deals",
  ],
];

const deliverables: { icon: string; title: string; text: ReactNode }[] = [
  {
    icon: "bi:diagram-3",
    title: "Security Strategy & Roadmap",
    text: "A risk-based, multi-quarter roadmap aligned to business goals and budget, with remediation sequenced by regulatory deadline and business risk.",
  },
  {
    icon: "bi:easel",
    title: "Board & Executive Reporting",
    text: "Quarterly or monthly board-ready cyber risk reporting that translates technical posture into business risk, supporting SEC 10-K governance disclosures where applicable.",
  },
  {
    icon: "bi:clipboard-check",
    title: "Risk & Compliance Leadership",
    text: "Ongoing risk assessment, control gap tracking and audit oversight across the frameworks you are subject to: SOC 2, HIPAA, NYDFS, FTC Safeguards, CMMC and state privacy laws.",
  },
  {
    icon: "bi:people-fill",
    title: "Vendor & Third-Party Risk",
    text: "Vendor security assessments, contract security-clause review and ongoing third-party monitoring, an increasing examination focus under NYDFS and similar frameworks.",
  },
  {
    icon: "bi:life-preserver",
    title: "Incident Response Leadership",
    text: (
      <>
        Incident response plan development and testing, tabletop exercises, live
        incident command and coordination of notification deadlines across
        applicable regulators. See our{" "}
        <Link href={IR_SERVICE} className={inlineLinkClass}>
          incident response services
        </Link>
        .
      </>
    ),
  },
  {
    icon: "bi:patch-check-fill",
    title: "CREST Accredited Testing Oversight",
    text: (
      <>
        Penetration tests required by NYDFS, FTC Safeguards, SOC 2 auditors and
        insurers, scoped and overseen by your vCISO and performed by
        ISECURION&apos;s CREST accredited{" "}
        <Link href={VAPT_SERVICE} className={inlineLinkClass}>
          penetration testing
        </Link>{" "}
        team.
      </>
    ),
  },
];

const whoNeeds = [
  {
    icon: "bi:cloud-fill",
    title: "SaaS & Technology",
    trigger: "Enterprise buyers demand SOC 2 and long security questionnaires.",
    focus:
      "SOC 2 readiness and maintenance, trust documentation, cloud security architecture, sub-processor risk, right-sized security for your growth stage.",
  },
  {
    icon: "bi:cash-coin",
    title: "Fintech & Financial Services",
    trigger:
      "NYDFS, FTC Safeguards or investor due diligence with no named security leader.",
    focus:
      "Named CISO or Qualified Individual support, PCI DSS, examination-ready documentation, multi-state privacy mapping.",
  },
  {
    icon: "bi:heart-pulse",
    title: "Healthcare & Health Tech",
    trigger:
      "HIPAA risk analysis gaps, BAAs and payer or partner security reviews.",
    focus:
      "HIPAA Security Rule leadership, BAA security review, ePHI access governance, breach notification readiness.",
  },
  {
    icon: "bi:shield-fill",
    title: "Defense & Government Contractors",
    trigger:
      "CMMC requirements arriving in contracts and subcontract flow-downs.",
    focus:
      "CMMC readiness against NIST SP 800-171, System Security Plan development, C3PAO preparation, CUI handling.",
  },
  {
    icon: "bi:briefcase-fill",
    title: "Private Equity Portfolio Companies",
    trigger:
      "Inconsistent security across portfolio companies, acquisitions and exits.",
    focus:
      "Pre-acquisition security diligence, portfolio-wide baselines, first-100-days uplift, exit readiness.",
  },
  {
    icon: "bi:graph-up-arrow",
    title: "Public Companies & IPO-Bound",
    trigger:
      "SEC cybersecurity governance disclosures and the 4-business-day 8-K clock.",
    focus:
      "Incident escalation and materiality workflow, board oversight documentation, disclosure-ready playbooks.",
  },
];

const regulatoryRows = [
  [
    "SEC cybersecurity disclosure rules",
    "Public companies (SEC registrants)",
    "Form 8-K Item 1.05 within 4 business days after determining an incident is material; annual 10-K disclosure of risk management, strategy and governance",
    "Builds the escalation and materiality-assessment workflow, documents board oversight and management's role, prepares disclosure-ready playbooks",
  ],
  [
    "NYDFS 23 NYCRR Part 500",
    "Banks, insurers, mortgage lenders, money transmitters and other DFS-licensed entities",
    "72 hours after determining a cybersecurity incident occurred; 24 hours for ransomware or extortion payments; annual compliance notice due April 15",
    "Serves as the named CISO or supports an internal CISO with examination-ready documentation, risk assessments and board reporting",
  ],
  [
    "FTC Safeguards Rule (GLBA)",
    "Non-bank financial institutions such as mortgage brokers, auto dealers offering financing, tax preparers and financial advisors",
    "As soon as possible, no later than 30 days after discovery, for events involving unencrypted information of 500+ consumers",
    "Commonly serves as the outsourced Qualified Individual and owns the written risk assessment and incident response plan",
  ],
  [
    "HIPAA Security & Breach Notification Rules",
    "Covered entities and their business associates",
    "Without unreasonable delay and no later than 60 days after discovery; added HHS and media requirements for larger breaches",
    "Leads the risk analysis, safeguards for ePHI, BAA security review and breach workflow",
  ],
  [
    "State privacy and breach laws (CCPA/CPRA and others)",
    "Organizations handling residents' personal data in each state",
    "Varies by state; many require notice to residents and, in some states, the Attorney General",
    "Builds a single data inventory and control baseline, then layers state-specific rights and notification rules on top",
  ],
  [
    "CMMC 2.0 / DFARS",
    "Defense contractors and subcontractors handling FCI or CUI",
    "DFARS cyber incident reporting to DoD, generally within 72 hours",
    "Leads NIST SP 800-171 gap assessment, System Security Plan and C3PAO preparation",
  ],
];

const comparisonRows = [
  [
    "vCISO (fractional)",
    "Startups through mid-market and regulated companies that need executive security ownership",
    "Retainer sized to scope, a fraction of a full-time CISO",
    "Typically 1-2 weeks with ISECURION",
    "Part-time presence, so day-to-day execution needs an internal owner or implementation support",
  ],
  [
    "Full-time CISO",
    "Large or complex organizations with a dedicated security budget and team",
    "Typically $250,000-$400,000+ in total US compensation",
    "3-6 months to hire",
    "High fixed cost and key-person dependency",
  ],
  [
    "MSSP / MDR only",
    "24/7 monitoring and response capacity",
    "Subscription based on endpoints or data volume",
    "Weeks",
    "Provides detection, not governance, strategy or compliance ownership",
  ],
  [
    "GRC platform + auditor",
    "Automating evidence collection for an audit",
    "Platform subscription plus audit fees",
    "Weeks",
    "Automates paperwork but does not supply strategy, risk judgment or executive accountability",
  ],
];

const roadmapPhases = [
  {
    title: "Phase 1: Onboard & Assess (Weeks 1-4)",
    items: [
      [
        "Regulatory Classification:",
        "Determine which US frameworks apply to you (SEC, NYDFS, FTC Safeguards, HIPAA, state privacy laws, CMMC)",
      ],
      [
        "Current-State Assessment:",
        "Control gap analysis, policy and documentation review, and a review of existing penetration test results",
      ],
      [
        "Stakeholder Mapping:",
        "Align the board, executive team, legal and existing IT and security staff",
      ],
      [
        "Risk Prioritization:",
        "Rank remediation by regulatory urgency and business impact",
      ],
    ],
  },
  {
    title: "Phase 2: Build the Program (Months 1-3)",
    items: [
      [
        "Security Strategy & Roadmap:",
        "Board-approved multi-quarter roadmap tied to budget",
      ],
      [
        "Policy & Governance Framework:",
        "Written security policies mapped to applicable frameworks",
      ],
      [
        "Incident Response Plan:",
        "Playbook covering every applicable notification deadline",
      ],
      [
        "Vendor Risk Program:",
        "Third-party assessment process and contract security-clause standards",
      ],
    ],
  },
  {
    title: "Phase 3: Operationalize (Months 3-6)",
    items: [
      [
        "Control Implementation:",
        "MFA, encryption, access controls, logging and monitoring",
      ],
      [
        "Tabletop Exercises:",
        "Incident and regulatory-notification dry runs with executive participation",
      ],
      [
        "Security Awareness Training:",
        "Organization-wide training and phishing simulation",
      ],
      [
        "Monitoring Coverage:",
        "24/7 detection through a managed SOC where regulation or customer contracts require it",
      ],
    ],
  },
  {
    title: "Phase 4: Validate & Certify (Months 6-9)",
    items: [
      [
        "Penetration Testing:",
        "Full-scope testing by ISECURION's CREST accredited team to validate control effectiveness",
      ],
      [
        "Audit Readiness:",
        "SOC 2, ISO 27001 or framework-specific readiness and auditor coordination",
      ],
      [
        "Board Reporting Cadence:",
        "Regular quarterly board cyber risk reporting established",
      ],
      [
        "Regulatory Filings Support:",
        "NYDFS annual compliance notice, HIPAA risk analysis documentation or equivalent, as applicable",
      ],
    ],
  },
  {
    title: "Phase 5: Sustain (Ongoing)",
    items: [
      [
        "Continuous Governance:",
        "Monthly or quarterly leadership cadence with risk register and metrics",
      ],
      [
        "Annual Reassessment:",
        "Risk assessment refresh, retesting and framework updates",
      ],
      [
        "Executive Advisory:",
        "Ongoing guidance as the business, threat landscape and regulations evolve",
      ],
      [
        "Incident Readiness:",
        "Standing readiness for surge support during active incidents",
      ],
    ],
  },
];

const pricingRows = [
  [
    "Early-stage startup",
    "Project-based or light retainer",
    "SOC 2 Type I readiness, security questionnaires",
  ],
  [
    "Growth-stage SMB",
    "Monthly retainer, part-time",
    "SOC 2 Type II, state privacy laws, vendor risk",
  ],
  [
    "Mid-market regulated entity",
    "Ongoing retainer, higher weekly hours",
    "NYDFS, FTC Safeguards, HIPAA, board reporting",
  ],
  [
    "Public company or defense contractor",
    "Dedicated retainer plus surge support",
    "SEC governance disclosure, CMMC, sector frameworks",
  ],
];

const costDrivers = [
  [
    "Regulatory exposure:",
    "Number of frameworks you must satisfy and whether a named CISO or Qualified Individual is required",
  ],
  [
    "Company size and complexity:",
    "Headcount, systems, data sensitivity and cloud footprint",
  ],
  [
    "Hours of leadership per month:",
    "From a light advisory cadence to near-full-time involvement",
  ],
  [
    "Add-on projects:",
    "Penetration testing, audits, tabletop exercises and incident support",
  ],
  [
    "Timing events:",
    "Audits, funding rounds, M&A due diligence or active incidents",
  ],
];

const whyIsecurion = [
  {
    icon: "bi:patch-check-fill",
    title: "CREST Accredited Penetration Testing",
    text: "ISECURION is a CREST accredited company for penetration testing. Your vCISO can scope and oversee the testing that NYDFS, FTC Safeguards, SOC 2 auditors and cyber insurers expect, under one engagement.",
  },
  {
    icon: "bi:geo-alt-fill",
    title: "US Office in Illinois",
    text: "A US office in Schaumburg, Illinois, remote-first delivery and scheduling across Eastern, Central, Mountain and Pacific time zones, with on-site workshops and tabletop exercises where needed.",
  },
  {
    icon: "bi:layers-fill",
    title: "Multi-Framework Fluency",
    text: "Working familiarity with SEC, NYDFS, FTC Safeguards, HIPAA, CMMC, SOC 2, ISO 27001 and state privacy requirements, mapped once instead of run as parallel programs.",
  },
  {
    icon: "bi:tools",
    title: "Technical Depth Behind the Advice",
    text: "500+ VAPT and compliance engagements completed globally, so strategy is backed by hands-on technical validation, not generic checklists.",
  },
  {
    icon: "bi:people-fill",
    title: "A Team, Not a Single Consultant",
    text: "A bench of certified security professionals behind every vCISO, which lowers key-person risk and covers cloud, GRC, application security and incident response.",
  },
  {
    icon: "bi:easel",
    title: "Board-Ready Reporting",
    text: "Cyber risk translated into business language for boards, investors, acquirers and insurers, with a clear cadence you can rely on.",
  },
];

const relatedServices = [
  ["vCISO services", VCISO_SERVICE],
  ["VAPT & penetration testing", VAPT_SERVICE],
  ["SOC 2", SOC2_SERVICE],
  ["ISO 27001", ISO_SERVICE],
  ["Incident response", IR_SERVICE],
  ["Managed SOC", SOC_SERVICE],
];

const faqs = [
  {
    question: "What is a vCISO and how is it different from a full-time CISO?",
    answer:
      "A vCISO (virtual, fractional or outsourced CISO) is an experienced security executive who leads your cybersecurity strategy, governance, risk and compliance on a retainer or project basis. A full-time CISO is a permanent employee, typically costing $250,000-$400,000+ in total US compensation and taking 3-6 months to hire. A vCISO delivers the same accountability and executive-level judgment at a fraction of the cost, and can usually start within 1-2 weeks.",
  },
  {
    question: "How much do vCISO services cost in the USA?",
    answer:
      "vCISO pricing depends on scope rather than a flat rate. Most engagements are a monthly retainer with a defined level of advisory time, supplemented by project-based work for audits, certifications or incidents. Cost is driven by your regulatory exposure, company size and complexity, the hours of leadership needed each month, add-on projects and timing events such as audits or funding rounds. Contact ISECURION for a proposal tailored to your organization.",
  },
  {
    question: "Which US companies need a vCISO?",
    answer:
      "vCISOs are especially common at SaaS and technology companies facing SOC 2 demands, fintech and financial services firms under NYDFS or the FTC Safeguards Rule, healthcare and health tech organizations handling ePHI, defense contractors preparing for CMMC, private equity portfolio companies, and public or IPO-bound companies subject to SEC cybersecurity disclosure rules. Companies between CISO hires, preparing for a funding round or recovering from an incident also benefit.",
  },
  {
    question:
      "Can a vCISO act as the named CISO for NYDFS Part 500 or the Qualified Individual under the FTC Safeguards Rule?",
    answer:
      "Yes. NYDFS Part 500 allows a covered entity to designate a CISO employed by a third-party service provider, provided senior personnel at the entity retain oversight. The FTC Safeguards Rule likewise allows the Qualified Individual to be an outside provider, with the institution retaining responsibility and supervising the provider. An ISECURION vCISO can fill or support either role, including examination-ready documentation and board reporting.",
  },
  {
    question:
      "How does a vCISO help public companies with the SEC cybersecurity disclosure rules?",
    answer:
      "A vCISO builds the incident escalation and materiality-assessment workflow that supports a Form 8-K Item 1.05 filing within 4 business days of determining an incident is material, documents board oversight and management's role for the annual 10-K disclosure, and prepares disclosure-ready playbooks so legal, finance and security can act together under time pressure.",
  },
  {
    question: "Can a vCISO help with HIPAA compliance?",
    answer:
      "Yes. A vCISO leads the HIPAA Security Rule risk analysis, defines administrative, physical and technical safeguards for ePHI, reviews the security terms of business associate agreements, governs access to ePHI and prepares a breach notification workflow that meets the 60-day outer limit and the additional HHS and media requirements for larger breaches.",
  },
  {
    question:
      "Can a vCISO help us get SOC 2 and answer customer security questionnaires?",
    answer:
      "Yes, this is one of the most common reasons US SaaS companies engage a vCISO. The vCISO scopes SOC 2, builds the policies and controls, coordinates readiness and the auditor, and maintains the program afterwards. They also own trust documentation and answer enterprise security questionnaires, so security reviews stop stalling deals.",
  },
  {
    question: "How quickly can a vCISO engagement start, and how does it work?",
    answer:
      "ISECURION typically onboards a vCISO within 1-2 weeks. The first 4 weeks cover regulatory classification, a current-state assessment, stakeholder mapping and risk prioritization. The program is then built over months 1-3, operationalized over months 3-6 and validated through testing and audit readiness over months 6-9, followed by ongoing governance on a monthly or quarterly cadence.",
  },
  {
    question:
      "ISECURION's corporate office is in India. How do you serve US clients?",
    answer:
      "ISECURION has a US office at 1014 N Plum Grove Road, Schaumburg, Illinois. Delivery is remote-first, with meetings scheduled across Eastern, Central, Mountain and Pacific time zones, and on-site workshops and tabletop exercises where needed. Behind each vCISO is a bench of certified professionals covering cloud, GRC, application security and incident response.",
  },
  {
    question:
      "What does CREST accreditation mean for ISECURION's penetration testing?",
    answer:
      "CREST is an international accreditation body for technical security services. As a CREST accredited company for penetration testing, ISECURION follows independently assessed methodologies, quality controls and tester standards. For vCISO clients, that means the penetration tests expected by NYDFS, the FTC Safeguards Rule, SOC 2 auditors and cyber insurers can be scoped, overseen and delivered under one engagement.",
  },
];

const sectionClass = "mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8";
const h2Class =
  "max-w-[1000px] text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]";
const h3Class =
  "text-[17px] font-medium text-white sm:text-[22px] 2xl:text-[24px]";
const leadClass =
  "mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]";
const blueCardClass =
  "rounded-[14px] border-t-[5px] border-[#1F6BFF] bg-[#0E1522] p-5 sm:p-7";
const blueTitleClass =
  "flex items-start gap-2 text-[16px] font-bold leading-[1.3] text-[#2F7BFF] sm:text-[21px]";
const tableHeadClass =
  "bg-gradient-to-r from-[#0B5BD3] via-[#0A8FC0] to-[#00B5A5] text-white";
const fieldClassName =
  "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-2.5 text-[13px] font-normal text-white outline-none placeholder:text-[#D1D1D1] focus:border-[#527FC5]";
const labelClass =
  "mb-1.5 block text-[12px] text-[#E1E4EA] sm:text-[13px] 2xl:text-[15px]";

function CheckIcon() {
  return (
    <span
      aria-hidden="true"
      className="mt-[2px] flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#3B9E6A] text-white"
    >
      <Icon icon="mdi:check" width={14} />
    </span>
  );
}

function CheckList({ items }: { items: string[][] | string[] }) {
  return (
    <ul className="mt-6 divide-y divide-[#1E2A38]">
      {items.map((item) => {
        const [lead, rest] = Array.isArray(item) ? item : [null, item];
        return (
          <li
            key={Array.isArray(item) ? item[0] : item}
            className="flex items-start gap-3 py-3 text-[12px] leading-[1.6] text-[#C2C9D6] sm:text-[14px] 2xl:text-[15px]"
          >
            <CheckIcon />
            <p>
              {lead && (
                <strong className="font-semibold text-white">{lead} </strong>
              )}
              {rest}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

function LabelRows({ rows }: { rows: string[][] }) {
  return (
    <div className="mt-4 space-y-1.5">
      {rows.map(([label, text]) => (
        <p
          key={label}
          className="text-[12px] leading-[1.75] text-[#C2C9D6] sm:text-[14px] 2xl:text-[15px]"
        >
          <strong className="font-semibold text-[#E4E9F1]">{label}:</strong>{" "}
          {text}
        </p>
      ))}
    </div>
  );
}

function DataTable({
  headers,
  rows,
  widths,
}: {
  headers: string[];
  rows: string[][];
  widths?: string[];
}) {
  return (
    <>
      <div className="mt-8 space-y-3 lg:hidden">
        {rows.map((row) => (
          <article
            key={row[0]}
            className="rounded-md border border-[#172333] bg-[#0A111E] p-4"
          >
            <h4 className="text-[14px] font-semibold leading-[1.4] text-white">
              {row[0]}
            </h4>
            <div className="mt-3 space-y-3">
              {row.slice(1).map((cell, i) => (
                <div key={headers[i + 1]}>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AEB8D0]">
                    {headers[i + 1]}
                  </p>
                  <p className="mt-1 text-[12px] leading-[1.6] text-[#C2C9D6]">
                    {cell}
                  </p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 hidden overflow-x-auto rounded-t-[10px] lg:block">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead className={tableHeadClass}>
            <tr>
              {headers.map((h, i) => (
                <th
                  key={h}
                  className={`px-4 py-5 text-[15px] font-semibold 2xl:text-[17px] ${widths?.[i] ?? ""}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row[0]}
                className="border-b border-[#1E2A38] align-middle"
              >
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th
                      key={i}
                      className="px-4 py-4 text-[15px] font-semibold leading-[1.7] text-white 2xl:text-[17px]"
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={i}
                      className="px-4 py-4 text-[15px] leading-[1.7] text-[#C2C9D6] 2xl:text-[17px]"
                    >
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Callout({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-8 rounded-[10px] border border-[#163042] border-l-4 border-l-[#1F6BFF] bg-[#0A1A27] px-5 py-6">
      <h3 className="flex items-center gap-2 text-[15px] font-semibold text-[#2F7BFF] sm:text-[18px]">
        <Icon icon={icon} aria-hidden="true" />
        {title}
      </h3>
      <p className="mt-3 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[14px] 2xl:text-[15px]">
        {children}
      </p>
    </div>
  );
}

function Page() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VcisoFormData>({ mode: "onChange" });

  const submit = async (data: VcisoFormData) => {
    setLoading(true);
    try {
      const response = await vcisoServices({
        ...data,
        turnstileToken,
      });
      if (response.status === 200) {
        toast.success(response.message);
        reset();
        setTurnstileToken("");
        turnstileRef.current?.reset();
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const selectField = (
    id: string,
    name: "location" | "need",
    label: string,
    placeholder: string,
    options: string[],
    message: string,
    wide = false,
  ) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className={labelClass}>
        {label} <span className="text-[#EF5555]">*</span>
      </label>
      <div className="relative">
        <select
          id={id}
          defaultValue=""
          {...register(name, { required: message })}
          className={`${fieldClassName} appearance-none pr-10 ${errors[name] ? "border-[#EF5555]" : ""}`}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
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
      {errors[name] && (
        <p className="mt-1 text-[11px] text-[#EF5555]">
          {errors[name]?.message}
        </p>
      )}
    </div>
  );

  return (
    <main className="min-h-screen overflow-hidden bg-[#050B16] text-white">
      {/* HERO */}
      <section className="relative bg-gradient-to-b from-[#071120] via-[#0A2A33] to-[#030712]">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-9 sm:px-6 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10 lg:px-8 lg:py-14">
          <div className="col-span-full">
            <InsightBreadcrumb currentPage="vCISO Services USA" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-[28px] font-semibold leading-[1.3] text-white sm:text-[36px] 2xl:text-[42px]">
              The US Compliance Bottleneck Isn&apos;t Security. It&apos;s
              Leadership.
            </h1>
            <p className="mt-5 text-[13px] leading-[1.8] text-[#C1CBDA] sm:text-[15px] 2xl:text-[18px]">
              Most US mid-market companies don&apos;t struggle because their
              tools are weak. They struggle because nobody owns the job of
              turning SOC 2 evidence, a HIPAA risk analysis, NIST CSF 2.0
              control mapping and state privacy obligations into one coherent
              program that a board, an auditor and a customer will trust. That
              accountability gap is exactly what{" "}
              <Link href={VCISO_SERVICE} className={inlineLinkClass}>
                ISECURION&apos;s vCISO services
              </Link>{" "}
              close: one accountable security executive, one control framework,
              mapped once against every US regime you are actually subject to.
            </p>
            <h2 className="mt-10 text-[15px] font-bold text-white sm:text-[18px] 2xl:text-[20px]">
              What a US vCISO Engagement Covers:
            </h2>
            <ul className="mt-4 space-y-4">
              {engagementCovers.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[12px] leading-[1.7] text-[#D7DCE5] sm:text-[15px]"
                >
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#8DBA47] text-[9px] font-bold text-[#0B1005]">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            id="consultation-form"
            className="h-fit rounded-xl border border-white/5 bg-[#202124] p-4 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-7"
          >
            <h2 className="text-[16px] font-semibold text-white sm:text-[18px] 2xl:text-[22px]">
              Get Your Free vCISO Consultation
            </h2>
            <p className="mt-1 text-[12px] leading-5 text-[#BCC4D1] sm:text-[15px] 2xl:text-[17px]">
              Get a tailored US regulatory compliance and vCISO roadmap.
            </p>

            <form
              className="mt-6 space-y-5"
              onSubmit={handleSubmit(submit)}
              noValidate
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="vc-email" className={labelClass}>
                    Work Email <span className="text-[#EF5555]">*</span>
                  </label>
                  <input
                    id="vc-email"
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
                    className={`${fieldClassName} ${errors.email ? "border-[#EF5555]" : ""}`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="vc-company" className={labelClass}>
                    Company Name <span className="text-red-400 ">*</span>
                  </label>

                  <input
                    id="vc-company"
                    type="text"
                    placeholder="Company name"
                    autoComplete="organization"
                    {...register("companyname", {
                      required: "Company name is required",
                      pattern: {
                        value: /^[a-zA-Z0-9\s&.,'-]*$/,
                        message: "Please enter a valid company name",
                      },
                    })}
                    className={`${fieldClassName} ${
                      errors.companyname ? "border-[#EF5555]" : ""
                    }`}
                  />

                  {errors.companyname && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.companyname.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="vc-phone" className={labelClass}>
                    Phone / WhatsApp <span className="text-[#EF5555]">*</span>
                  </label>
                  <input
                    id="vc-phone"
                    type="tel"
                    placeholder="+1..."
                    autoComplete="tel"
                    {...register("phonenumber", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^\+?[0-9\s()-]{7,}$/,
                        message: "Enter a valid phone number",
                      },
                    })}
                    className={`${fieldClassName} ${errors.phonenumber ? "border-[#EF5555]" : ""}`}
                  />
                  {errors.phonenumber && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.phonenumber.message}
                    </p>
                  )}
                </div>

                {selectField(
                  "vc-location",
                  "location",
                  "Location",
                  "Country",
                  locationOptions,
                  "Please select your country",
                )}

                {selectField(
                  "vc-need",
                  "need",
                  "What do you need a vCISO for?",
                  "Select an option",
                  needOptions,
                  "Please select what you need a vCISO for",
                  true,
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
                <div className="flex items-start gap-2">
                  <input
                    id="vc-consent"
                    type="checkbox"
                    {...register("consent", {
                      required:
                        "Please accept the Terms of Use and Privacy Policy",
                    })}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
                  />
                  <label
                    htmlFor="vc-consent"
                    className="text-[10px] leading-[1.6] text-[#AEB7C7] sm:text-[11px] 2xl:text-[12px]"
                  >
                    By clicking submit below, you agree to our Terms of Use and
                    Privacy Policy. Additionally, you consent to allow ISECURION
                    Technology & Consulting Pvt. Ltd. to store and process the
                    personal information submitted above to provide you the
                    content requested.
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
                className="flex h-14 w-full items-center justify-center rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 disabled:opacity-70 sm:text-[17px]"
              >
                {loading ? "Submitting..." : "Get Your Free Consultation →"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <div className="bg-[#060D1B]">
        {/* STATS */}
        <section className="border-y border-white/5 bg-[#091222]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-5 sm:px-6 lg:grid-cols-4 lg:px-8">
            {stats.map(([value, label], index) => (
              <div
                key={label}
                className={`px-3 py-2 sm:px-5 ${index > 1 ? "border-t border-white/10 lg:border-t-0" : ""}`}
              >
                <p
                  className={`text-[22px] font-medium sm:text-[30px] 2xl:text-[42px] ${
                    [
                      "text-[#0F66EA]",
                      "text-[#C8912A]",
                      "text-[#3B9E6A]",
                      "text-[#E24B4A]",
                    ][index]
                  }`}
                >
                  {value}
                </p>
                <p className="mt-1 text-[11px] leading-[1.5] text-[#B1B2B4] sm:text-[12px]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* WHAT IS A VCISO */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            What is a vCISO? Virtual, Fractional & Outsourced CISO Explained
          </h2>
          <p className={leadClass}>
            <strong className="font-semibold text-white">
              A virtual CISO (vCISO)
            </strong>
            , also called a{" "}
            <strong className="font-semibold text-white">
              fractional CISO, part-time CISO, outsourced CISO or CISO as a
              service,
            </strong>{" "}
            is an experienced security executive who leads your cybersecurity
            strategy, governance, risk and compliance on a retainer or project
            basis instead of as a full-time employee. The vCISO works alongside
            your executives, legal, engineering and IT teams, and answers to
            your CEO and board.
          </p>
          <p className={`${leadClass} mt-5`}>
            US companies rarely lack security tools. They lack someone
            accountable for turning &ldquo;we have a firewall and an EDR
            agent&rdquo; into &ldquo;we can prove to an auditor, a regulator and
            a board that our program meets SOC 2, HIPAA and NIST CSF 2.0
            expectations.&rdquo; A vCISO closes that gap without the
            $250,000-$400,000+ total-compensation commitment of a full-time
            hire.
          </p>
          <p className={`${leadClass} mt-5`}>
            ISECURION&apos;s{" "}
            <Link href={VCISO_SERVICE} className={inlineLinkClass}>
              vCISO practice
            </Link>{" "}
            combines executive-level advisory with hands-on delivery, so
            recommendations become implemented controls rather than a report on
            a shelf. For US clients, that means a team that understands the SEC,
            NYDFS, FTC, HHS and state-law landscape, backed by a US office in
            Schaumburg, Illinois.
          </p>
        </section>

        {/* WHY VCISO */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Why US Organizations Choose vCISO Services
          </h2>
          <CheckList items={whyChoose} />
        </section>

        {/* DELIVERABLES */}
        <section className={sectionClass}>
          <h2 className={h2Class}>Core vCISO Deliverables</h2>
          <p className={leadClass}>
            ISECURION&apos;s US vCISO engagements are scoped to your size,
            sector and regulatory footprint, and typically include these core
            service areas:
          </p>
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((d) => (
              <article key={d.title} className={blueCardClass}>
                <h3 className={blueTitleClass}>
                  <Icon
                    icon={d.icon}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[20px]"
                  />
                  {d.title}
                </h3>
                <p className="mt-4 text-[12px] leading-[1.85] text-[#C2C9D6] sm:text-[15px]">
                  {d.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* WHO NEEDS */}
        <section className={sectionClass}>
          <h2 className={h2Class}>Who Needs a vCISO in the USA</h2>
          <p className={leadClass}>
            vCISO engagements are especially common in these situations. If you
            recognize yours, you are likely past the point where an IT lead plus
            a few tools is enough.
          </p>
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {whoNeeds.map((w) => (
              <article
                key={w.title}
                className={`${blueCardClass} bg-[#070C1C]`}
              >
                <h3 className={blueTitleClass}>
                  <Icon
                    icon={w.icon}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[20px]"
                  />
                  {w.title}
                </h3>
                <LabelRows
                  rows={[
                    ["Trigger", w.trigger],
                    ["vCISO focus", w.focus],
                  ]}
                />
              </article>
            ))}
          </div>
          <Callout
            icon="bi:lightning-charge-fill"
            title="Other Common Triggers"
          >
            Organizations that are between CISO hires, preparing for a funding
            round or acquisition, renewing cyber insurance under tougher
            underwriting, or recovering from an incident and needing to mature
            quickly under regulator or insurer scrutiny. Law firms and
            professional services firms handling client confidential data
            increasingly bring in a vCISO for the same reasons.
          </Callout>
        </section>

        {/* US REGULATORY COMPLEXITY */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            How a vCISO Handles US Regulatory Complexity
          </h2>
          <p className={leadClass}>
            The United States has no single national cybersecurity law.
            Companies answer to a patchwork of federal sector rules (SEC,
            GLBA/FTC Safeguards, HIPAA), state regulations (NYDFS Part 500,
            state privacy and breach laws) and contractual or defense frameworks
            (CMMC). Most US organizations sit under two or more of these at
            once.
          </p>
          <p className={`${leadClass} mt-5`}>
            A vCISO&apos;s core value is building one unified control set,
            typically anchored in NIST CSF 2.0, SOC 2 or ISO 27001, and then
            mapping each framework&apos;s specific obligations on top, instead
            of running parallel compliance programs. The table below shows the
            main regimes, their reporting clocks and where a vCISO fits.
          </p>
          <DataTable
            headers={[
              "Framework",
              "Applies to",
              "Reporting clock",
              "How a vCISO helps",
            ]}
            rows={regulatoryRows}
            widths={["w-[19%]", "w-[24%]", "w-[29%]", "w-[28%]"]}
          />

          <div className="mt-12 rounded-[12px] border-l-4 border-[#1F6BFF] bg-gradient-to-r from-[#121A2A] to-[#161C27] p-5 sm:p-9">
            <h3 className="flex items-start gap-2 text-[15px] font-bold text-white sm:text-[21px]">
              <Icon
                icon="bi:diagram-3"
                aria-hidden="true"
                className="mt-1 shrink-0 text-[#2F7BFF]"
              />
              Why This Needs Leadership, Not Just Tools
            </h3>
            <p className="mt-4 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[15px] 2xl:text-[17px]">
              A single incident can start several clocks at once. A ransomware
              attack on a public fintech serving customers nationwide could
              trigger an SEC materiality decision, a NYDFS notice, a state-law
              consumer notification workflow, a cyber insurance notice and a
              forensic investigation, all in parallel.
            </p>
            <p className="mt-4 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[15px] 2xl:text-[17px]">
              A vCISO builds a single response playbook that maps every deadline
              that applies to you before anything goes wrong, so no
              regulator&apos;s clock is discovered for the first time during a
              live incident. Learn more about{" "}
              <Link href={IR_SERVICE} className={inlineLinkClass}>
                incident response and DFIR
              </Link>
              .
            </p>
          </div>

          <Callout
            icon="bi:patch-check"
            title="SOC 2 and ISO 27001 Are Foundations, Not Finish Lines"
          >
            <Link href={SOC2_SERVICE} className={inlineLinkClass}>
              SOC 2
            </Link>{" "}
            and{" "}
            <Link href={ISO_SERVICE} className={inlineLinkClass}>
              ISO 27001
            </Link>{" "}
            cover much of the technical and organizational control baseline
            expected under NYDFS, FTC Safeguards and HIPAA, but not the
            US-specific mechanics: SEC materiality workflow, NYDFS named-CISO
            and notification rules, the GLBA Qualified Individual, state privacy
            rights or CMMC&apos;s NIST SP 800-171 controls. A vCISO builds the
            shared foundation first, then layers the sector and state
            requirements on top.
          </Callout>
        </section>

        {/* COMPARISON */}
        <section className={sectionClass}>
          <h2 className={h2Class}>vCISO vs Full-Time CISO vs Other Options</h2>
          <p className={leadClass}>
            Companies often compare a vCISO with a full-time hire, a managed
            security provider or a compliance automation platform. They solve
            different problems:
          </p>
          <DataTable
            headers={[
              "Option",
              "Best for",
              "Cost profile",
              "Time to start",
              "Main limitation",
            ]}
            rows={comparisonRows}
            widths={["w-[16%]", "w-[24%]", "w-[20%]", "w-[15%]", "w-[25%]"]}
          />
        </section>

        {/* ROADMAP */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            vCISO Engagement Roadmap: From Onboarding to Steady-State Governance
          </h2>
          <p className={leadClass}>
            Moving from no formal security leadership to a mature, board-ready
            program takes a phased approach. This is how ISECURION typically
            structures a vCISO engagement for US organizations:
          </p>
          <div className="mt-10 space-y-10">
            {roadmapPhases.map((p) => (
              <div key={p.title}>
                <h3 className="text-[17px] font-bold text-white sm:text-[24px]">
                  {p.title}
                </h3>
                <div className="-mt-3">
                  <CheckList items={p.items} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section className={sectionClass}>
          <h2 className={h2Class}>vCISO Pricing & Engagement Models</h2>
          <p className={leadClass}>
            vCISO pricing in the USA depends on scope rather than a flat rate.
            Most engagements are a monthly retainer with a defined level of
            advisory time, supplemented by project-based work for audits,
            certifications or incidents. Costs are typically a fraction of a
            full-time CISO, whose total compensation commonly runs
            $250,000-$400,000 or more in the US.
          </p>
          <DataTable
            headers={[
              "Organization stage",
              "Typical engagement",
              "Compliance focus",
            ]}
            rows={pricingRows}
            widths={["w-[29%]", "w-[29%]", "w-[42%]"]}
          />
        </section>

        {/* COST DRIVERS */}
        <section className={sectionClass}>
          <h2 className={h2Class}>What Drives vCISO Cost</h2>
          <CheckList items={costDrivers} />
          <Callout icon="bi:calendar-check" title="Engage Before You Need To">
            Organizations that wait for an incident, funding round or regulatory
            examination to bring in security leadership usually pay more and
            move slower than those who engage proactively. The highest-value
            vCISO work happens before anything goes wrong.{" "}
            <Link href={CONTACT_PAGE} className={inlineLinkClass}>
              Contact ISECURION
            </Link>{" "}
            for a proposal tailored to your size, sector and regulatory
            footprint.
          </Callout>
        </section>

        {/* WHY ISECURION */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Why US Companies Choose ISECURION for
            <br className="hidden sm:block" /> vCISO Services
          </h2>
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {whyIsecurion.map((w) => (
              <article key={w.title} className={blueCardClass}>
                <h3 className={blueTitleClass}>
                  <Icon
                    icon={w.icon}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[20px]"
                  />
                  {w.title}
                </h3>
                <p className="mt-4 text-[12px] leading-[1.85] text-[#C2C9D6] sm:text-[15px]">
                  {w.text}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[15px] 2xl:text-[17px]">
            <strong className="font-semibold text-white">
              What we are not:
            </strong>{" "}
            a compliance checkbox vendor. The goal is genuine risk reduction
            alongside regulatory alignment, and building lasting security
            leadership rather than just passing an audit.
          </p>
          <p className="mt-4 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[14px]">
            Related services:{" "}
            {relatedServices.map(([label, href], i) => (
              <span key={label}>
                {i > 0 && <span className="px-1 text-[#6B7280]">|</span>}
                <Link
                  href={href}
                  className="font-semibold text-[#2F7BFF] hover:text-[#6EA2FF]"
                >
                  {label}
                </Link>
              </span>
            ))}
          </p>

          <div className="mt-10 grid gap-7 md:grid-cols-2">
            <address className="rounded-[12px] border-l-[6px] border-[#19C2A0] bg-[#0E1522] p-5 not-italic sm:p-7">
              <h3 className="flex items-center gap-2 text-[17px] font-bold text-[#2F7BFF] sm:text-[21px]">
                <Icon
                  icon="bi:geo-alt-fill"
                  aria-hidden="true"
                  className="shrink-0"
                />
                ISECURION USA Office
              </h3>
              <p className="mt-4 text-[12px] leading-[1.9] text-[#C2C9D6] sm:text-[15px]">
                1014 N Plum Grove Road
                <br />
                Schaumburg, IL 60173
                <br />
                United States of America
              </p>
              <a
                href="mailto:info@isecurion.com"
                className="mt-3 inline-flex items-center gap-2 text-[12px] font-semibold text-[#2F7BFF] hover:text-[#6EA2FF] sm:text-[15px]"
              >
                <Icon
                  icon="bi:envelope-fill"
                  aria-hidden="true"
                  className="text-[#C2C9D6]"
                />
                info@isecurion.com
              </a>
            </address>
            <address className="rounded-[12px] border-l-[6px] border-[#19C2A0] bg-[#0E1522] p-5 not-italic sm:p-7">
              <h3 className="flex items-center gap-2 text-[17px] font-bold text-[#2F7BFF] sm:text-[21px]">
                <Icon
                  icon="bi:building"
                  aria-hidden="true"
                  className="shrink-0"
                />
                Corporate Office, Bengaluru
              </h3>
              <p className="mt-4 text-[12px] leading-[1.9] text-[#C2C9D6] sm:text-[15px]">
                ISECURION Technology & Consulting Pvt. Ltd.
                <br />
                37, Judicial Layout 2nd Phase, Kanakapura Main Rd,
                <br />
                Thalaghattaapura, Bengaluru - 560109, Karnataka, India
              </p>
              <a
                href="tel:+918861201570"
                className="mt-3 inline-flex items-center gap-2 text-[12px] text-[#C2C9D6] hover:text-white sm:text-[15px]"
              >
                <Icon icon="bi:telephone-fill" aria-hidden="true" />
                +91 88612 01570
              </a>
            </address>
          </div>
        </section>

        {/* FAQ */}
        <section className={`${sectionClass} pb-16 sm:pb-24`}>
          <h2 className={h2Class}>
            Frequently Asked Questions:
            <br />
            Virtual CISO Services in the USA
          </h2>
          <div className="mt-10 space-y-[22px]">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-[6px] border border-[#17252E] bg-[#070D1A]"
              >
                <summary className="flex min-h-[76px] cursor-pointer list-none items-stretch justify-between marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 flex-1 items-center px-4 py-3 text-[13px] font-medium text-[#E4E9F1] sm:px-6 sm:text-[17px] 2xl:text-[18px]">
                    {faq.question}
                  </span>
                  <span className="flex w-12 shrink-0 items-center justify-center bg-[#191F2A] text-[#D8DBE1] sm:w-[88px]">
                    <span className="text-[28px] font-light transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="border-t border-[#17252E] px-4 py-4 text-[13px] leading-[1.7] text-[#AAB5C5] sm:px-6 sm:text-[14px] 2xl:text-[16px]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <InsightCTA
        heading="Ready for Executive-Level Security Leadership, Without the Full-Time Cost?"
        paragraph="From SOC 2 and HIPAA to NYDFS, FTC Safeguards, SEC disclosure and CMMC readiness, ISECURION's vCISO services give US companies one accountable security leader and one unified program."
        buttons={[
          {
            href: "#consultation-form",
            content: "Get Your Free vCISO Consultation",
          },
        ]}
      />
    </main>
  );
}

export default Page;
