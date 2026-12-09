"use client";
import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";
// Same submission handler the SEBI CSCRF service page uses.
import { submitCscrfQuote } from "../../../services/api/contact";

interface QuoteFormData {
  email: string;
  companyname: string;
  phone: string;
  entitytype: string;
  city: string;
  consent: boolean;
  turnstileToken: string;
}

const entityOptions = [
  "Stock Exchange",
  "Clearing Corporation",
  "Depository",
  "Stock Broker",
  "Asset Management Company (AMC)",
  "Portfolio Manager",
  "Alternative Investment Fund (AIF)",
  "Investment Adviser",
  "Registrar and Transfer Agent (RTA)",
  "KYC Registration Agency (KRA)",
  "Fintech / WealthTech Platform",
  "Other",
];

const cities = [
  "Mumbai",
  "Bengaluru",
  "Delhi NCR",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Ahmedabad",
  "Kolkata",
];

const guideCovers = [
  "What SEBI CSCRF is and why it is non-negotiable for all registered entities",
  "Why only CERT-In empanelled auditors are accepted by SEBI",
  "A complete 10-point checklist for evaluating audit firms",
  "Detailed SEBI CSCRF compliance checklist across all five pillars",
  "Common - and costly - mistakes organisations make when selecting auditors",
  "How ISECURION delivers end-to-end CSCRF audit readiness across India",
];

const stats = [
  ["100%", "SEBI Report Acceptance Rate", "text-[#1F6BFF]"],
  ["CERT-In", "Formally Empanelled by CERT-In / MeitY", "text-[#C8912A]"],
  ["48 hrs", "Proposal Turnaround Time", "text-[#3B9E6A]"],
  [
    "All India",
    "Mumbai · Bengaluru · Delhi · Hyderabad & More",
    "text-[#E24B4A]",
  ],
];

const pillarChips = [
  ["mdi:magnify", "Identify"],
  ["mdi:shield", "Protect"],
  ["mdi:fingerprint", "Detect"],
  ["mdi:lightning-bolt", "Respond"],
  ["mdi:sync", "Recover"],
];

const Strong = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-white">{children}</strong>
);

const cscrfCards: { title: string; text: ReactNode }[] = [
  {
    title: "Who Does SEBI CSCRF Apply To?",
    text: (
      <>
        CSCRF applies to <Strong>all SEBI-registered entities</Strong> - stock
        brokers, AMCs, depositories, portfolio managers, AIFs, RTAs, and
        regulated fintech platforms. There are no exemptions based on entity
        size, age, or revenue.
      </>
    ),
  },
  {
    title: "Annual Mandatory Audit Requirement",
    text: (
      <>
        SEBI mandates an annual cybersecurity audit conducted{" "}
        <Strong>exclusively by a CERT-In empanelled auditor</Strong>. No other
        auditor category is accepted for formal SEBI compliance submissions,
        regardless of other credentials held.
      </>
    ),
  },
  {
    title: "Consequences of CSCRF Non-Compliance",
    text: (
      <>
        Financial penalties · Trading restrictions · Operational restrictions ·
        Heightened SEBI inspections · Mandatory corrective action orders · In
        serious cases: <Strong>suspension of SEBI registration.</Strong>
      </>
    ),
  },
  {
    title: "Why Urgency Matters in 2026",
    text: (
      <>
        With digital trading volumes at record highs and cyber incidents
        targeting financial infrastructure globally, SEBI has{" "}
        <Strong>significantly increased enforcement</Strong> of cybersecurity
        compliance across all regulated entities.
      </>
    ),
  },
];

const whyCertInCards: { title: string; text: ReactNode }[] = [
  {
    title: "Mandatory Regulatory Acceptance",
    text: "SEBI's circulars explicitly state that cybersecurity audit reports must come from CERT-In empanelled firms. Reports from non-empanelled providers are rejected regardless of the provider's other qualifications or market reputation.",
  },
  {
    title: "Government-Backed Recognition",
    text: (
      <>
        CERT-In empanelment confirms a firm&apos;s technical capability, ethical
        standards, methodology maturity, evidence handling practices - all
        assessed and <Strong>periodically renewed</Strong> by CERT-In / MeitY.
      </>
    ),
  },
  {
    title: "Standardised Audit Methodology",
    text: "Empanelled firms follow structured, consistent methodologies aligned with national and international standards, ensuring reproducibility of findings and comparability across the regulated ecosystem.",
  },
  {
    title: "Legally & Regulatorily Defensible",
    text: (
      <>
        Audit reports, evidence packs, and risk registers from CERT-In
        empanelled auditors are structured to be{" "}
        <Strong>legally defensible</Strong> during SEBI inspections,
        investigations, and enforcement proceedings.
      </>
    ),
  },
];

const entities = [
  {
    icon: "mdi:chart-line",
    title: "Stock Brokers & Trading Platforms",
    text: "High exposure to real-time transaction vulnerabilities, API security risks, algorithmic trading integrity, order management system (OMS) security, and FIX protocol audit requirements.",
  },
  {
    icon: "mdi:office-building",
    title: "Asset Management Companies (AMCs)",
    text: "Sensitive investor data, NAV computation systems, portfolio management platforms, and fund operations. CSCRF audit scope includes data protection, access controls, and third-party vendor risk.",
  },
  {
    icon: "mdi:safe-square",
    title: "Depositories & Clearing Corporations",
    text: "Critical financial market infrastructure with systemic implications. CSCRF audit scope covers the full five-pillar framework with emphasis on detect, respond, and recover capabilities.",
  },
  {
    icon: "mdi:briefcase",
    title: "Portfolio Managers & AIFs",
    text: "Rapidly growing sector with increasing institutional participation. Tightening SEBI compliance scrutiny across fund documentation, investor data handling, and platform security.",
  },
  {
    icon: "mdi:cellphone",
    title: "Fintech & WealthTech Platforms",
    text: "Complex API-driven architectures, cloud dependencies, and large retail customer bases. Third-party vendor risk, cloud security, and mobile application security are critical CSCRF audit scope areas.",
  },
  {
    icon: "mdi:card-account-details",
    title: "Registrar & Transfer Agents (RTAs)",
    text: "Custodians of investor records for millions of shareholders. Data integrity, access control, incident response, and log management are key CSCRF audit focus areas for RTAs.",
  },
];

type ChecklistItem = {
  title: string;
  intro: ReactNode;
  bullets?: ReactNode[];
  labelled?: [string, string][];
  redFlag?: ReactNode;
};

const checklist: ChecklistItem[] = [
  {
    title: "Verify Active CERT-In Empanelment Status",
    intro: (
      <>
        Empanelment is time-bound and must be{" "}
        <Strong>active at the time of engagement</Strong>. Expired empanelment
        means the firm is not authorised to produce SEBI-accepted audit reports.
      </>
    ),
    bullets: [
      <>
        Cross-check the firm&apos;s name on the official CERT-In empanelled
        auditors list at <Strong>cert-in.org.in</Strong>
      </>,
      "Confirm the empanelment number and current validity period are active",
      "Verify the empanelment scope covers both VAPT and compliance audits",
      "Request a copy of the current empanelment certificate directly from the firm",
    ],
    redFlag:
      'Firms claiming to be "partnered with" or "associated with" a CERT-In empanelled auditor. Only direct empanelment is accepted by SEBI.',
  },
  {
    title: "Assess SEBI CSCRF Domain Expertise",
    intro:
      "CSCRF has capital-markets-specific requirements that generic IT auditors frequently miss - including trading infrastructure, market data systems, settlement workflows, and SEBI-specific control expectations.",
    bullets: [
      "Ask how many SEBI-regulated entities (stock brokers, AMCs, fintech platforms) the firm has audited in the last two years",
      "Request sanitised case studies or reference letters from similar entity types",
      "Confirm familiarity with trading system architectures, FIX protocol, order management systems (OMS), and API-driven platforms",
      "Verify the audit team includes professionals with capital markets IT domain knowledge - not just generic security backgrounds",
    ],
    redFlag:
      "Auditors who cannot articulate SEBI-specific control requirements or propose the same generic scope regardless of entity type.",
  },
  {
    title: "Confirm In-House VAPT Capability",
    intro:
      "VAPT is mandatory under SEBI CSCRF. When VAPT is outsourced to sub-contractors, you risk misaligned reporting, delayed timelines, and critical gaps between test findings and audit conclusions.",
    bullets: [
      "Confirm VAPT is performed by the auditor's own certified engineers - not subcontracted",
      "Verify VAPT findings are directly integrated into the CSCRF audit report",
      "Ask about coverage: network VAPT, web application testing, mobile app testing, API security, and cloud infrastructure",
      "Confirm tools and methodologies align with OWASP, PTES, and CERT-In guidelines",
    ],
    redFlag:
      "Firms that outsource VAPT to separate vendors - this creates evidence handling gaps and accountability issues during SEBI submissions.",
  },
  {
    title: "Evaluate Audit Methodology and Process Structure",
    intro:
      "A credible CSCRF auditor follows a documented, structured engagement process mapped to all five CSCRF pillars. If they cannot explain their methodology clearly, that is a significant concern.",
    labelled: [
      [
        "Phase 1:",
        "Gap Assessment - pre-audit identification of gaps against CSCRF requirements across all five pillars",
      ],
      [
        "Phase 2:",
        "Documentation Review - policies, procedures, governance frameworks, board approvals",
      ],
      [
        "Phase 3:",
        "VAPT Execution - technical testing of infrastructure, applications, and APIs",
      ],
      [
        "Phase 4:",
        "Control Validation - testing implemented security controls (MFA, SIEM, PAM, DLP, BCP/DR)",
      ],
      [
        "Phase 5:",
        "Report Preparation - SEBI-ready audit report with risk register and remediation roadmap",
      ],
    ],
    redFlag:
      "Auditors who jump directly to testing without a gap assessment, or cannot articulate how their methodology maps to the five CSCRF pillars.",
  },
  {
    title: "Confirm the Full Deliverables Package",
    intro:
      "A SEBI CSCRF audit must produce a comprehensive set of deliverables. Incomplete deliverables will fail SEBI regulatory review - a compliance certificate alone is not sufficient.",
    labelled: [
      [
        "CSCRF Audit Report",
        "- structured against all five framework pillars with evidence references",
      ],
      [
        "Risk Register",
        "- documented risks with likelihood, impact ratings, and ownership assignments",
      ],
      [
        "Gap Analysis Report",
        "- current state vs required state across all CSCRF controls",
      ],
      [
        "Remediation Roadmap",
        "- prioritised action plan with timelines and responsible owners",
      ],
      [
        "Evidence Pack",
        "- artefacts, screenshots, configurations, and test outputs for SEBI submission",
      ],
      [
        "VAPT Report",
        "- separate technical report with full vulnerability details and CVSS scores",
      ],
    ],
    redFlag:
      'Auditors offering only a "compliance certificate" without detailed supporting documentation. SEBI inspectors review the full evidence pack.',
  },
  {
    title: "Verify Auditor Independence and No Conflict of Interest",
    intro:
      "Regulatory audits require strict independence. An auditor who implemented your security controls cannot objectively assess them - this is a fundamental conflict SEBI does not accept.",
    bullets: [
      "Confirm the auditor has no financial interest in your organisation",
      "Ensure the firm did not implement the security controls being assessed",
      "Verify there are no commercial relationships that could compromise objectivity",
      "Confirm the lead auditor has no personal conflicts with key personnel at your organisation",
    ],
    redFlag: (
      <>
        Vendors offering to both implement your CSCRF security controls{" "}
        <em>and</em> audit the same implementation - this is a direct conflict
        of interest.
      </>
    ),
  },
  {
    title: "Assess Experience Across Sectors and Technology Stacks",
    intro:
      "CSCRF audits require experience across a specific intersection of capital markets sectors and technology stacks. General BFSI experience alone is not sufficient.",
    bullets: [
      "Capital markets and BFSI sector audit experience across multiple entity types (brokers, AMCs, fintech)",
      "Cloud security assessment (AWS, Azure, GCP, private cloud) relevant to cloud-hosted fintech platforms",
      "API and microservices security testing for fintech and algorithmic trading platforms",
      "SaaS and third-party vendor risk assessment for integrated platforms",
      "Cross-framework experience: ISO 27001, SOC 2, PCI-DSS, RBI Cybersecurity Framework for cross-compliance mapping",
    ],
  },
  {
    title: "Confirm Realistic Audit Timeline and SLA Commitments",
    intro:
      "SEBI compliance timelines are fixed. Your auditor must commit to binding milestones - not vague estimates that slip closer to submission deadlines.",
    bullets: [
      <>
        Typical timeline: <Strong>3-4 weeks</Strong> for mid-sized entities;{" "}
        <Strong>6-8 weeks</Strong> for large or complex organisations
      </>,
      "Ensure a signed statement of work with phase-wise milestone dates",
      "Confirm dedicated project management and a single point of contact",
      "Ask about capacity - ensure the firm is not overextended across too many simultaneous CSCRF engagements",
    ],
    redFlag:
      "Auditors who cannot commit to milestone dates, or who propose completing a full CSCRF audit in under two weeks - this signals an incomplete scope.",
  },
  {
    title: "Evaluate Post-Audit Remediation and Re-Validation Support",
    intro:
      "The audit report is only the beginning. After findings are remediated, a re-validation exercise confirms closure and produces the final clean compliance report for SEBI submission.",
    bullets: [
      "Confirm the firm provides technical remediation guidance - not just a list of findings",
      "Ask about re-validation testing after remediation is complete",
      "Enquire about continuous compliance monitoring support between annual audits",
      "Check if the firm can assist with SEBI communication and response during regulatory inspections",
    ],
  },
  {
    title: "Consider Geographic Presence and On-Site Support Capability",
    intro:
      "Certain audit phases - physical security reviews, on-site infrastructure assessments, sensitive control validations - benefit from local qualified presence.",
    bullets: [
      "Confirm the auditor has qualified engineers available in or near your primary operating city",
      <>
        Key markets:{" "}
        <Strong>
          Mumbai, Bengaluru, Delhi NCR, Hyderabad, Chennai, Pune, Ahmedabad,
          Kolkata
        </Strong>
      </>,
      "For multi-location entities, confirm coverage across all in-scope sites",
      "Ask about travel policies and any additional costs for on-site visits",
    ],
  },
];

const pillarTable: {
  pillar: string;
  color: string;
  rows: [string, ReactNode][];
}[] = [
  {
    pillar: "1. Identify",
    color: "text-[#1F6BFF]",
    rows: [
      [
        "Governance & Policy Framework",
        "Board-approved cybersecurity policy; documented risk management framework; CISO appointment; clear roles and responsibilities; regular policy reviews and board sign-off.",
      ],
      [
        "IT Asset Management",
        "Complete inventory of hardware, software, and data assets; asset classification by criticality; third-party and cloud asset inventory; decommissioned asset tracking.",
      ],
      [
        "Risk Assessment",
        "Annual risk assessments aligned to CSCRF; documented risk register with ratings; risk treatment plans; board-level risk reporting and review cadence.",
      ],
    ],
  },
  {
    pillar: "2. Protect",
    color: "text-[#3B9E6A]",
    rows: [
      [
        "Access Control (MFA, PAM, RBAC)",
        "Multi-factor authentication (MFA) for all critical systems; privileged access management (PAM); role-based access control (RBAC); regular access reviews and recertification.",
      ],
      [
        "Data Protection & DLP",
        "Data classification policy; encryption at rest and in transit for sensitive data; data loss prevention (DLP) controls; secure data disposal procedures.",
      ],
      [
        "Vendor & Third-Party Risk",
        "Third-party security assessment processes; contractual security obligations for vendors; ongoing vendor monitoring; cloud service provider security reviews.",
      ],
    ],
  },
  {
    pillar: "3. Detect",
    color: "text-[#E08A1E]",
    rows: [
      [
        "SIEM & Security Monitoring",
        "SIEM deployment and configuration; 24×7 security operations monitoring; anomaly detection rules; integration of network, endpoint, and application logs.",
      ],
      [
        "Log Management (2-Year Retention)",
        <>
          Centralised log aggregation;{" "}
          <Strong>minimum 2-year log retention</Strong> mandated by SEBI;
          tamper-proof log storage; log access controls and regular log review
          procedures.
        </>,
      ],
      [
        "VAPT & Security Testing",
        "Annual VAPT covering network, applications, APIs, and mobile; red team exercises for critical entities; application security testing in SDLC; penetration test remediation tracking.",
      ],
    ],
  },
  {
    pillar: "4. Respond",
    color: "text-[#E24B4A]",
    rows: [
      [
        "Incident Response Plan (IRP)",
        "Documented and tested IRP; defined escalation matrix; designated incident response team; post-incident review and lessons-learned process with board reporting.",
      ],
      [
        "SEBI Breach Notification",
        "Defined process for notifying SEBI within mandated timelines; breach notification templates; regulatory liaison contacts; forensic evidence preservation with chain-of-custody.",
      ],
    ],
  },
  {
    pillar: "5. Recover",
    color: "text-[#7C5CFF]",
    rows: [
      [
        "BCP & Disaster Recovery (DR)",
        "Board-approved BCP and DRP; defined RTOs and RPOs for critical systems; regular backup testing; alternate site or cloud failover capability; dependencies mapped and tested.",
      ],
      [
        "Annual BCP/DR Drills",
        "Annual BCP/DR drills with documented results; tabletop exercises for incident scenarios; results reported to board; improvement actions tracked to closure.",
      ],
    ],
  },
];

const mistakes: [string, ReactNode][] = [
  [
    "Mistake 1: Choosing on Price Alone",
    "Lowest-cost auditors achieve savings through reduced scope, junior-only teams, and templated reports. Incomplete CSCRF audits fail regulatory review and require expensive re-engagement. The cost of a deficient audit vastly exceeds any saving on the initial engagement fee.",
  ],
  [
    "Mistake 2: Ignoring SEBI-Specific Experience",
    "CSCRF has capital markets-specific control requirements that differ significantly from generic IT security frameworks. Auditors without SEBI domain expertise produce findings that miss regulatory nuances - gaps that only surface during SEBI inspections.",
  ],
  [
    "Mistake 3: Separating VAPT from the Compliance Audit",
    "CSCRF requires VAPT and the compliance audit to be integrated. Disconnected VAPT and audit reports create gaps in the evidence pack that SEBI reviewers flag as incomplete submissions, triggering additional regulatory correspondence.",
  ],
  [
    "Mistake 4: Underestimating Documentation Requirements",
    "SEBI submissions require a comprehensive evidence pack alongside the audit report. Organisations that engage auditors with poor documentation practices frequently have submissions queried or rejected, triggering additional inspection cycles.",
  ],
  [
    "Mistake 5: Last-Minute Engagement",
    "Engaging an auditor weeks before the compliance deadline leaves no time for gap assessment, remediation, re-validation, and report finalisation. Rushed audits consistently produce incomplete findings and compressed evidence packs that fail detailed SEBI scrutiny.",
  ],
  [
    "Mistake 6: Not Planning for Remediation Time",
    <>
      The initial audit produces findings requiring remediation and
      re-validation before a clean compliance report can be issued. Factor in{" "}
      <Strong>4-6 additional weeks</Strong> for remediation and re-validation in
      your annual SEBI CSCRF compliance calendar.
    </>,
  ],
];

const comparison: [string, string, string, boolean][] = [
  [
    "SEBI Report Acceptance",
    "Formally accepted by SEBI",
    "Not accepted for compliance submissions",
    true,
  ],
  [
    "Government Recognition",
    "Formally recognised by CERT-In / MeitY",
    "No government-backed validation",
    true,
  ],
  [
    "Evidence Handling Standards",
    "Chain-of-custody; regulator formats",
    "Varies; may not meet SEBI standards",
    false,
  ],
  [
    "Periodic Quality Review",
    "Reassessed periodically by CERT-In",
    "No independent quality oversight",
    true,
  ],
  [
    "Suitability for SEBI Inspections",
    "Reports defensible during SEBI inspections",
    "May be contested or disqualified",
    true,
  ],
  [
    "Post-Incident Forensic Reports",
    "Accepted by national authorities",
    "Acceptance not guaranteed; re-investigation may be required",
    false,
  ],
];

const whyIsecurion: { icon: string; title: string; text: ReactNode }[] = [
  {
    icon: "mdi:check-decagram",
    title: "CERT-In Empanelled",
    text: "Formally empanelled by CERT-In / MeitY, confirming our methodology, technical capability, and ethical standards for conducting regulator-accepted cybersecurity audits across India's financial sector.",
  },
  {
    icon: "mdi:bank",
    title: "Proven SEBI CSCRF Expertise",
    text: "Extensive audit experience across stock brokers, AMCs, fintech platforms, portfolio managers, and other SEBI-registered entities. We understand capital markets infrastructure - not just generic cybersecurity.",
  },
  {
    icon: "mdi:bug",
    title: "In-House VAPT - No Subcontracting",
    text: "All VAPT is conducted by ISECURION's own certified ethical hackers, fully integrated with the CSCRF audit. Certifications include OSCP, CEH, CISSP, CISA, ISO 27001 LA, and CRISC.",
  },
  {
    icon: "mdi:file-document-check",
    title: "Complete SEBI-Ready Deliverables",
    text: "Every engagement delivers: audit report, risk register, gap analysis, remediation roadmap, VAPT report, and a full evidence pack structured for SEBI submission with minimal rework required.",
  },
  {
    icon: "mdi:sync",
    title: "End-to-End Compliance Support",
    text: "Full lifecycle support - from initial gap assessment through VAPT, audit, remediation guidance, re-validation, post-submission SEBI correspondence support, and next-cycle planning.",
  },
  {
    icon: "mdi:map-marker",
    title: "Pan-India Coverage",
    text: (
      <>
        <Strong>
          Mumbai, Bengaluru, Delhi NCR, Hyderabad, Chennai, Pune, Ahmedabad, and
          Kolkata
        </Strong>{" "}
        Serving clients across with both on-site and remote engagement models to
        match your operational requirements.
      </>
    ),
  },
];

const processSteps = [
  [
    "Initial Consultation & CSCRF Scoping",
    "Understanding your entity type, systems in scope, current security posture, and SEBI compliance deadlines. Proposal and statement of work issued within 48 hours of initial discussion.",
  ],
  [
    "Gap Assessment Against All Five CSCRF Pillars",
    "Pre-audit review of your current posture against CSCRF's Identify, Protect, Detect, Respond, and Recover pillars. Identifies priority remediation areas before the formal audit commences.",
  ],
  [
    "Documentation & Governance Review",
    "Review of policies, procedures, risk frameworks, board approvals, vendor contracts, access control records, and incident response plans against CSCRF requirements.",
  ],
  [
    "In-House VAPT Execution",
    "Technical testing of network infrastructure, web and mobile applications, APIs, cloud environments, and trading system components (OMS, FIX protocol, algorithmic trading systems) by certified ethical hackers.",
  ],
  [
    "Security Control Validation",
    "Testing of implemented controls - MFA, SIEM, PAM, DLP, BCP/DR - against the five CSCRF pillars. Control effectiveness testing, not just documentation review.",
  ],
  [
    "SEBI-Ready Report Preparation & Evidence Pack",
    "Structured CSCRF audit report, risk register, gap analysis, remediation roadmap, and full evidence pack prepared in SEBI-ready format for direct regulatory submission.",
  ],
  [
    "Remediation Support, Re-Validation & SEBI Submission",
    "Guidance on remediating identified findings, re-validation testing, and issuance of the final compliance report with closure evidence for SEBI submission. Ongoing support through regulatory inspection if required.",
  ],
];

const cityCards = [
  {
    icon: "mdi:office-building",
    title: "SEBI CSCRF Audit - Mumbai",
    text: "India's financial capital and SEBI headquarters proximity. Highest concentration of stock brokers, AMCs, depositories, and SEBI-regulated fintech entities requiring annual CSCRF audits by CERT-In empanelled firms.",
  },
  {
    icon: "mdi:chip",
    title: "SEBI CSCRF Audit - Bengaluru",
    text: "India's technology and fintech hub. WealthTech platforms, API-driven brokers, and SaaS-based capital markets entities require CSCRF audits covering cloud architectures, microservices security, and API VAPT.",
  },
  {
    icon: "mdi:map-marker-radius",
    title: "SEBI CSCRF Audit - Delhi NCR",
    text: "Large broker ecosystems, portfolio managers, and AMC offices with significant SEBI oversight in Delhi, Gurugram, and Noida. Active compliance calendars drive demand for empanelled audit partners.",
  },
  {
    icon: "mdi:lightning-bolt",
    title: "SEBI CSCRF Audit - Hyderabad & Chennai",
    text: "Fast-growing BFSI and IT services ecosystems with increasing SEBI-regulated entity presence. Strong demand for CSCRF-ready CERT-In empanelled audit partners with regional on-site capability.",
  },
  {
    icon: "mdi:rocket-launch",
    title: "SEBI CSCRF Audit - Pune & Ahmedabad",
    text: "Active fintech startup ecosystems and established brokerage communities requiring CSCRF audits as they scale operations and face increasing SEBI compliance obligations.",
  },
  {
    icon: "mdi:briefcase",
    title: "SEBI CSCRF Audit - Kolkata",
    text: "Regional trading hubs and established brokerage houses with SEBI compliance requirements. ISECURION supports entities here through both on-site and remote audit delivery models.",
  },
];

const faqs = [
  {
    question: "1. What is the SEBI CSCRF and who does it apply to?",
    answer: (
      <>
        The{" "}
        <strong>
          Cybersecurity and Cyber Resilience Framework (CSCRF)
        </strong>{" "}
        is SEBI's mandatory compliance framework applicable to all
        SEBI-registered entities including stock brokers, asset management
        companies (AMCs), depositories, portfolio managers, alternative
        investment funds (AIFs), registrar and transfer agents (RTAs), and
        regulated fintech and WealthTech platforms. There are{" "}
        <strong>no exemptions</strong> - all registered entities must comply
        with CSCRF requirements and undergo annual audits by CERT-In
        empanelled auditors.
      </>
    ),
  },
  {
    question:
      "2. Why must the SEBI CSCRF audit be conducted by a CERT-In empanelled firm?",
    answer: (
      <>
        SEBI's circulars explicitly require that cybersecurity audit reports
        submitted for regulatory compliance be produced by{" "}
        <strong>CERT-In empanelled auditors</strong>. CERT-In empanelment is the
        Government of India's formal recognition that a firm meets the
        technical standards, methodology requirements, and ethical standards
        necessary to produce legally and regulatorily defensible audit outputs.
        Reports from non-empanelled providers are not accepted for SEBI
        compliance submissions regardless of the provider's reputation or
        other credentials.
      </>
    ),
  },
  {
    question: "3. How often is the SEBI CSCRF audit required?",
    answer: (
      <>
        SEBI mandates an <strong>annual cybersecurity audit</strong> under
        CSCRF for all registered entities. Additionally, if a significant
        cybersecurity incident occurs, entities may be required to undergo an
        unscheduled audit or provide forensic evidence. Begin planning for your
        annual CSCRF audit at least{" "}
        <strong>3–4 months before your compliance deadline</strong> to allow
        adequate time for the audit process, remediation, re-validation, and
        final report preparation.
      </>
    ),
  },
  {
    question: "4. Is VAPT mandatory under SEBI CSCRF?",
    answer: (
      <>
        Yes.{" "}
        <strong>
          Vulnerability Assessment and Penetration Testing (VAPT) is mandatory
        </strong>{" "}
        under SEBI CSCRF. VAPT must cover the entity's network infrastructure,
        web applications, mobile applications, APIs, and trading system
        components as applicable. The VAPT findings must be integrated into
        the overall CSCRF audit report and remediation evidence provided as
        part of the compliance submission. ISECURION conducts all VAPT
        in-house, ensuring seamless integration with the CSCRF audit report -
        no subcontracting.
      </>
    ),
  },
  {
    question: "5. What are the penalties for SEBI CSCRF non-compliance?",
    answer: (
      <>
        Failure to meet CSCRF requirements or submit an acceptable audit report
        can result in: <strong>financial penalties</strong>, heightened
        supervisory scrutiny,{" "}
        <strong>trading and operational restrictions</strong>, mandatory
        corrective action orders, and in serious cases,{" "}
        <strong>suspension of SEBI registration</strong>. SEBI has progressively
        increased enforcement activity around cybersecurity compliance, making
        it essential that entities engage credible, experienced CERT-In
        empanelled auditors who produce complete, regulator-ready submissions.
      </>
    ),
  },
  {
    question:
      "6. How long does a SEBI CSCRF audit take from start to final report?",
    answer: (
      <>
        A typical CSCRF audit engagement for a mid-sized entity (e.g., a
        registered stock broker or AMC) takes approximately{" "}
        <strong>3–4 weeks</strong> from kickoff to draft report delivery. Large
        or complex entities - depositories, clearing corporations, or
        multi-product fintech platforms - may require{" "}
        <strong>6–8 weeks</strong>. Following the draft report, allow an
        additional <strong>3–6 weeks</strong> for remediation, re-validation,
        and issuance of the final compliance report. Plan your annual SEBI
        CSCRF compliance calendar accordingly - engage your auditor at least
        3-4 months before your submission deadline.
      </>
    ),
  },
  {
    question:
      "7. Do vendors and third-party service providers fall within the CSCRF audit scope?",
    answer: (
      <>
        Yes.{" "}
        <strong>
          Third-party and vendor risk management is an explicit requirement
        </strong>{" "}
        under the CSCRF Protect pillar. SEBI-regulated entities are expected to
        assess the cybersecurity posture of their critical vendors, maintain
        contractual security obligations, and demonstrate ongoing vendor
        monitoring. Cloud service providers, technology platform vendors, and
        data processing partners are commonly in scope. ISECURION includes
        vendor risk assessment as part of our standard CSCRF engagement scope.
      </>
    ),
  },
  {
    question: "8. What is the log retention requirement under SEBI CSCRF?",
    answer: (
      <>
        SEBI CSCRF requires a{" "}
        <strong>minimum of two years of log retention</strong> for all critical
        systems. Logs must be stored in a tamper-proof, centralised manner with
        access controls to prevent unauthorised modification or deletion. Log
        coverage should include network devices, servers, applications, user
        access events, and security monitoring systems. During a CSCRF audit,
        auditors verify both the existence of logs and the adequacy of the log
        management infrastructure, including SIEM deployment and 24×7
        monitoring capability.
      </>
    ),
  },
  {
    question:
      "9. Are fintech startups and new SEBI-registered entities exempt from CSCRF?",
    answer: (
      <>
        <strong>No.</strong> There are no exemptions based on entity size, age,
        stage of business, or revenue. All SEBI-registered entities - including
        recently registered fintech startups, new-age brokers, and first-time
        AMC licensees - are subject to CSCRF compliance requirements and must
        undergo annual audits by CERT-In empanelled firms. Newer entities often
        benefit most from an early <strong>CSCRF gap assessment</strong> to
        understand their compliance posture and prioritise investments before
        their first formal audit cycle.
      </>
    ),
  },
  {
    question:
      "10. How can I verify that an audit firm is genuinely CERT-In empanelled?",
    answer: (
      <>
        To verify a firm's CERT-In empanelment status: (1) Visit the official
        CERT-In website (<strong>cert-in.org.in</strong>) and navigate to the
        empanelled auditors list. (2) Search for the firm's legal registered
        name and confirm the empanelment number is listed. (3) Check the
        validity period - empanelment is time-bound and must be{" "}
        <em>active</em> at the time of engagement. (4) Request a copy of the
        empanelment certificate directly from the firm and verify it matches
        the CERT-In listing. (5) Confirm the scope of empanelment covers the
        services you require.{" "}
        <strong>
          Beware of firms claiming to be "affiliated with" or "partnered with"
          an empanelled auditor - only direct empanelment is accepted by SEBI.
        </strong>
      </>
    ),
  },
  {
    question:
      "11. Does CSCRF require Business Continuity and Disaster Recovery testing?",
    answer: (
      <>
        Yes. The <strong>Recover pillar of CSCRF</strong> explicitly requires
        documented Business Continuity Plans (BCP) and Disaster Recovery Plans
        (DRP) with defined Recovery Time Objectives (RTOs) and Recovery Point
        Objectives (RPOs) for critical systems. Annual BCP/DR drills must be
        conducted and results documented, with improvement actions tracked to
        closure. Auditors review both the documentation quality and evidence
        of actual drill execution - not just the existence of plans. ISECURION
        assesses BCP/DR maturity as a core component of all CSCRF engagements.
      </>
    ),
  },
  {
    question:
      "12. Will the CSCRF audit disrupt our trading or operational systems?",
    answer: (
      <>
        ISECURION follows strictly controlled testing methodologies designed to{" "}
        <strong>minimise operational disruption</strong>. The majority of a
        CSCRF audit - documentation review, governance assessment, log
        analysis, non-intrusive scanning - is conducted without any impact on
        live systems. For intrusive penetration testing, tests are scheduled
        during approved maintenance windows or conducted in staging
        environments after formal approval. All testing activities are
        coordinated with your IT and security teams before execution to ensure
        zero unexpected disruptions to trading or operational services.
      </>
    ),
  },
  {
    question:
      "13. What is the SEBI breach notification requirement under CSCRF?",
    answer: (
      <>
        SEBI requires regulated entities to notify SEBI of cybersecurity
        incidents within defined timelines. Entities must have a documented
        breach notification process, designated regulatory liaison contacts,
        and incident response plans that include specific steps for SEBI
        communication. Forensic evidence must be preserved with chain-of-custody
        to support regulatory investigations. ISECURION assists clients with
        incident response planning and forensic readiness as part of post-audit
        support.
      </>
    ),
  },
  {
    question:
      "14. Can ISECURION help with SEBI CSCRF and ISO 27001 or SOC 2 compliance simultaneously?",
    answer: (
      <>
        Yes. ISECURION specialises in{" "}
        <strong>cross-framework compliance mapping</strong>, allowing
        SEBI-regulated entities to simultaneously address CSCRF,{" "}
        <a
          className="inline-link"
          href="https://isecurion.com/services/iso-27001"
        >
          ISO 27001
        </a>
        ,{" "}
        <a
          className="inline-link"
          href="https://isecurion.com/services/soc-2-compliance"
        >
          SOC 2
        </a>
        , and the RBI Cybersecurity Framework in a unified, efficient
        engagement. Many controls overlap across these frameworks. By mapping
        findings once and reporting against multiple frameworks, we
        significantly reduce duplication of effort and total cost of compliance
        - particularly valuable for fintech entities demonstrating compliance
        to SEBI, enterprise clients, and international partners simultaneously.
      </>
    ),
  },
  {
    question: "15. How do I engage ISECURION for a SEBI CSCRF audit?",
    answer: (
      <>
        Engage ISECURION through three channels: (1) Complete the quote request
        form on this page - our team responds within one business day. (2) Visit
        our{" "}
        <a
          className="inline-link"
          href="https://isecurion.com/company/contact"
        >
          Contact Us page
        </a>{" "}
        with your entity type and compliance requirements. (3) Email{" "}
        <a className="inline-link" href="mailto:info@isecurion.com">
          info@isecurion.com
        </a>{" "}
        with your organisation name, entity type, and audit timeline. We will
        arrange a no-obligation scoping discussion and provide a customised
        proposal covering audit scope, timeline, deliverables, and pricing{" "}
        <strong>within 48 hours</strong>.
      </>
    ),
  },
];

const sectionClass = "mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8";
const h2Class =
  "max-w-[960px] text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]";
const leadClass =
  "mt-4 text-[13px] leading-[1.8] text-[#C2C9D6] sm:text-[16px] sm:leading-[31px] 2xl:text-[18px]";
const fieldClass =
  "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#0C0507] px-3.5 text-[14px] text-white outline-none placeholder:text-[#C2C2C2] focus:border-[#527FC5]";
const labelClass = "mb-2 block text-[14px] text-white sm:text-[16px]";

function EyebrowGrid({
  cards,
}: {
  cards: { title: string; text: ReactNode }[];
}) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-y-9">
      {cards.map((c) => (
        <article
          key={c.title}
          className="rounded-[6px] border border-[#1A2230] bg-[#0F1521] p-6 sm:p-7 sm:pb-10"
        >
          <h3 className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#19D3C5] sm:text-[15px]">
            <span
              aria-hidden="true"
              className="h-px w-9 shrink-0 bg-[#19D3C5]"
            />
            {c.title}
          </h3>
          <p className="mt-7 text-[13px] font-medium leading-[1.9] text-[#C2C9D6] sm:text-[17px] sm:leading-[33px]">
            {c.text}
          </p>
        </article>
      ))}
    </div>
  );
}

function IconCards({
  cards,
  boxed = true,
}: {
  cards: { icon: string; title: string; text: ReactNode }[];
  boxed?: boolean;
}) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <article
          key={c.title}
          className={`flex flex-col items-center px-6 py-8 text-center ${
            boxed
              ? "rounded-[12px] border border-[#1C2638] bg-[#070C17]"
              : "rounded-[8px] bg-[#0A0E1C]"
          }`}
        >
          <Icon
            icon={c.icon}
            aria-hidden="true"
            className="text-[36px] text-[#1F6BFF]"
          />
          <h3 className="mt-4 text-[19px] font-medium leading-[1.3] text-white sm:text-[24px]">
            {c.title}
          </h3>
          <p className="mt-4 text-[13px] leading-[1.9] text-[#C2C9D6] sm:text-[15px]">
            {c.text}
          </p>
        </article>
      ))}
    </div>
  );
}

function Timeline({ steps }: { steps: string[][] }) {
  return (
    <ol className="relative mt-14">
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-[17px] top-0 w-px bg-[#2A3445] md:left-1/2"
      />
      {steps.map(([title, text], i) => {
        const num = String(i + 1).padStart(2, "0");
        const left = i % 2 === 0;
        return (
          <li
            key={title}
            className="relative grid grid-cols-[36px_1fr] gap-5 pb-12 md:grid-cols-[1fr_36px_1fr] md:gap-10"
          >
            <div
              className={`${left ? "md:col-start-1 md:text-right" : "md:col-start-3"} col-start-2 row-start-1`}
            >
              <p className="text-[13px] tracking-[0.12em] text-[#19D3B4] sm:text-[15px]">
                Phase {num}
              </p>
              <h3 className="mt-2 text-[18px] font-medium text-white sm:text-[22px]">
                {title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.75] text-[#B9C1CF] sm:text-[15px]">
                {text}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="relative col-start-1 row-start-1 flex size-9 items-center justify-center border border-[#1F8F72] bg-[#071712] text-[11px] text-[#19D3B4] md:col-start-2"
            >
              {num}
            </span>
          </li>
        );
      })}
    </ol>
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
      const response = await submitCscrfQuote({ ...data, turnstileToken });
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

  const selectField = (
    id: string,
    name: "entitytype" | "city",
    label: string,
    placeholder: string,
    options: string[],
    required?: string,
  ) => (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label} {required && <span className="text-[#EF5555]">*</span>}
      </label>
      <div className="relative">
        <select
          id={id}
          defaultValue=""
          {...register(name, required ? { required } : {})}
          className={`${fieldClass} appearance-none pr-10 ${errors[name] ? "border-[#EF5555]" : ""}`}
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
    <main className="min-h-screen overflow-hidden bg-[#070D1A] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#17244A] via-[#3A2E58] to-[#03050D]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#7A8AB8_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
          <InsightBreadcrumb currentPage="SEBI CSCRF Audit - CERT-In Empanelled Firm Checklist" />
          <div className="mt-12 grid gap-10 lg:grid-cols-[0.75fr_1fr] lg:gap-14">
            <div>
              <h1 className="text-[28px] font-semibold leading-[1.4] text-white sm:text-[42px]">
                SEBI CSCRF Compliance Requires the Right CERT-In Empanelled
                Audit Partner
              </h1>
              <p className="mt-6 text-[14px] leading-[1.9] text-[#C1CBDA] sm:text-[18px]">
                India&apos;s capital markets ecosystem - stock brokers, AMCs,
                depositories, portfolio managers, AIFs, RTAs and fintech
                platforms - processes trillions of rupees daily. With this scale
                comes heightened regulatory scrutiny. The Securities and
                Exchange Board of India (SEBI) has made the Cybersecurity and
                Cyber Resilience Framework (CSCRF) a mandatory annual compliance
                requirement for all registered entities.
              </p>
              <p className="mt-5 text-[14px] leading-[1.9] text-[#C1CBDA] sm:text-[18px]">
                One of the most critical mandates under CSCRF is that the
                cybersecurity audit must be conducted exclusively by a{" "}
                <Strong>CERT-In empanelled auditor</Strong>. Choosing the wrong
                partner leads to regulatory non-acceptance, audit failures,
                penalties, and reputational damage. This guide gives you
                everything you need to make the right choice - fast.
              </p>
              <h2 className="mt-8 text-[16px] font-bold text-white sm:text-[20px]">
                What This Comprehensive Guide Covers:
              </h2>
              <ul className="mt-5 space-y-4">
                {guideCovers.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[13px] leading-[1.7] text-[#D0D6E2] sm:text-[17px]"
                  >
                    <Icon
                      icon="mdi:check-circle"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[20px] text-[#8DBA47]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center gap-2.5">
                <span className="text-[14px] font-semibold text-white">
                  Serving entities in:
                </span>
                {[...cities, "All India"].map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-[#E6EEFF] px-3.5 py-1.5 text-[13px] font-medium text-[#1C3A7A]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div
              id="quote-form"
              className="h-fit scroll-mt-24 rounded-[20px] bg-[#202124] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-9"
            >
              <h2 className="text-[18px] font-semibold text-white sm:text-[22px]">
                Get a Free SEBI CSCRF Audit Quote
              </h2>
              <p className="mt-2 text-[13px] text-[#C9CED8] sm:text-[18px]">
                Response within 1 business day. No obligation.
              </p>
              <form
                className="mt-8 space-y-6"
                onSubmit={handleSubmit(submit)}
                noValidate
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cs-email" className={labelClass}>
                      Work Email <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="cs-email"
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
                    <label htmlFor="cs-company" className={labelClass}>
                      Company Name <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="cs-company"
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
                  <div>
                    <label htmlFor="cs-phone" className={labelClass}>
                      Phone / WhatsApp number{" "}
                      <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="cs-phone"
                      type="tel"
                      placeholder="+91...."
                      autoComplete="tel"
                      {...register("phone", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^\+?[0-9\s()-]{7,}$/,
                          message: "Enter a valid phone number",
                        },
                      })}
                      className={`${fieldClass} ${errors.phone ? "border-[#EF5555]" : ""}`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                  {selectField(
                    "cs-entity",
                    "entitytype",
                    "Select your entity type",
                    "Select your entity type",
                    entityOptions,
                    "Please select your entity type",
                  )}
                </div>

                {selectField(
                  "cs-city",
                  "city",
                  "Select your city",
                  "Select your city",
                  [...cities, "Other"],
                )}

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
                      id="cs-consent"
                      type="checkbox"
                      {...register("consent", {
                        required:
                          "Please accept the Terms of Use and Privacy Policy",
                      })}
                      className="mt-1 size-4 shrink-0 accent-[#4D78C4]"
                    />
                    <label
                      htmlFor="cs-consent"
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
                  {loading ? "Submitting..." : "Get Free CSCRF Consultation →"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mt-16 border-y border-white/10 bg-[#091222]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-4 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map(([value, label, color]) => (
            <div key={value} className="px-3 sm:px-6">
              <p className={`text-[24px] font-medium sm:text-[42px] ${color}`}>
                {value}
              </p>
              <p className="mt-1 text-[11px] leading-[1.6] text-[#B1B2B4] sm:text-[13px]">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT IS CSCRF */}
      <section className={`${sectionClass} sm:pt-24`}>
        <h2 className={h2Class}>
          What Is SEBI CSCRF and Why It Is Non-Negotiable for All Registered
          Entities
        </h2>
        <p className={leadClass}>
          The Cybersecurity and Cyber Resilience Framework (CSCRF) is
          SEBI&apos;s mandatory compliance framework for all registered entities
          operating within India&apos;s capital markets ecosystem. It is not
          optional - non-compliance can result in penalties, operational
          restrictions, and board-level escalations. The framework is built
          around five internationally recognised pillars that ensure full
          lifecycle cybersecurity management for stock brokers, AMCs,
          depositories, portfolio managers, AIFs, RTAs, fintech and WealthTech
          platforms.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {pillarChips.map(([icon, label]) => (
            <li
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0B4DB8] px-4 py-2 text-[13px] font-medium text-white sm:text-[14px]"
            >
              <Icon icon={icon} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <EyebrowGrid cards={cscrfCards} />
        </div>
        <p className={`${leadClass} mt-10`}>
          CSCRF compliance directly impacts business continuity, investor trust,
          third-party relationships, and operational resilience. The quality of
          your CERT-In empanelled audit partner determines the quality - and
          regulatory acceptance - of your compliance outcome.
        </p>
      </section>

      {/* WHY CERT-IN */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Why Only CERT-In Empanelled Auditors Are Accepted by SEBI
        </h2>
        <p className={leadClass}>
          CERT-In (Indian Computer Emergency Response Team) operates under MeitY
          as India&apos;s national cybersecurity authority. It maintains a
          rigorously vetted list of empanelled auditors authorised to conduct
          security assessments for regulated environments. SEBI accepts audit
          reports only from firms on this CERT-In list - no exceptions.
        </p>
        <EyebrowGrid cards={whyCertInCards} />
      </section>

      {/* ENTITIES */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          SEBI CSCRF Applies to These Entities - Does Your Category Require an
          Audit?
        </h2>
        <p className={leadClass}>
          CSCRF covers the full spectrum of SEBI-registered entities. Each
          sector has unique threat exposure and infrastructure characteristics
          requiring specialised audit expertise - not a generic cybersecurity
          review.
        </p>
        <IconCards cards={entities} boxed={false} />
      </section>

      {/* 10-POINT CHECKLIST */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          The Complete 10-Point Checklist for Choosing a CERT-In Empanelled SEBI
          CSCRF Auditor
        </h2>
        <p className={leadClass}>
          Not all CERT-In empanelled firms are equal in capital markets
          expertise. Use this checklist to rigorously evaluate audit partners
          before engagement. Each point covers what to look for, what to ask,
          and which red flags to avoid.
        </p>
        <ol className="mt-12 space-y-7">
          {checklist.map((item, i) => (
            <li
              key={item.title}
              className="rounded-[16px] border-l-[5px] border-[#1F6BFF] bg-[#0F1521] p-6 sm:p-10"
            >
              <h3 className="flex items-center gap-3 text-[18px] font-semibold text-white sm:text-[26px]">
                <span
                  aria-hidden="true"
                  className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#1F6BFF] text-[13px] font-medium"
                >
                  {i + 1}
                </span>
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.8] text-[#C9CED8] sm:text-[19px]">
                {item.intro}
              </p>
              {item.bullets && (
                <ul className="mt-5 list-disc space-y-2 pl-6 text-[13px] leading-[1.75] text-[#C9CED8] sm:text-[18px]">
                  {item.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              )}
              {item.labelled && (
                <ul className="mt-5 space-y-2 text-[13px] leading-[1.75] text-[#C9CED8] sm:text-[18px]">
                  {item.labelled.map(([label, text]) => (
                    <li key={label}>
                      <strong className="font-semibold text-[#E4E9F1]">
                        {label}
                      </strong>{" "}
                      {text}
                    </li>
                  ))}
                </ul>
              )}
              {item.redFlag && (
                <p className="mt-6 text-[13px] leading-[1.75] text-[#DC3545] sm:text-[18px]">
                  <Icon
                    icon="mdi:alert"
                    aria-hidden="true"
                    className="mr-1 inline -translate-y-0.5"
                  />
                  <strong className="font-semibold">Red Flag:</strong>{" "}
                  {item.redFlag}
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* PILLAR TABLE */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          SEBI CSCRF Compliance Checklist - All Five Pillars
        </h2>
        <p className={leadClass}>
          Key control expectations under each CSCRF pillar. Use this to assess
          your current compliance posture and track remediation progress during
          the audit cycle.
        </p>
        {/* Mobile */}
        <div className="mt-10 space-y-5 lg:hidden">
          {pillarTable.map((p) => (
            <article
              key={p.pillar}
              className="rounded-md border border-[#2A3040] bg-[#0A0D1E] p-4"
            >
              <h3 className={`text-[16px] font-semibold ${p.color}`}>
                {p.pillar}
              </h3>
              <dl className="mt-3 space-y-4">
                {p.rows.map(([area, req]) => (
                  <div key={area}>
                    <dt className="text-[13px] font-semibold text-white">
                      {area}
                    </dt>
                    <dd className="mt-1 text-[12px] leading-[1.7] text-[#C2C9D6]">
                      {req}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        {/* Desktop */}
        <div className="mt-10 hidden overflow-hidden rounded-t-[8px] lg:block">
          <table className="w-full border-collapse bg-[#0A0D1E] text-center">
            <thead className="bg-[#3D9F6B] text-white">
              <tr>
                {[
                  "CSCRF Pillar",
                  "Control Area",
                  "Key Requirements & Audit Focus",
                ].map((h, i) => (
                  <th
                    key={h}
                    className={`border border-[#C9CED8]/60 px-4 py-5 text-[16px] font-semibold ${
                      ["w-[17%]", "w-[29%]", "w-[54%]"][i]
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pillarTable.flatMap((p) =>
                p.rows.map(([area, req], j) => (
                  <tr key={area}>
                    {j === 0 && (
                      <th
                        rowSpan={p.rows.length}
                        className={`border border-[#C9CED8]/60 px-4 text-[16px] font-semibold ${p.color}`}
                      >
                        {p.pillar}
                      </th>
                    )}
                    <td className="border-x border-[#C9CED8]/60 px-4 py-5 text-[16px] text-[#D1D6E0]">
                      {area}
                    </td>
                    <td className="border-x border-[#C9CED8]/60 px-5 py-5 text-[16px] leading-[1.75] text-[#D1D6E0]">
                      {req}
                    </td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* MISTAKES */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Common Mistakes When Selecting a CSCRF Auditor - Avoid These to
          Prevent Audit Failure
        </h2>
        <p className={leadClass}>
          These are the most frequently observed mistakes that lead to CSCRF
          audit failures, regulatory non-acceptance, and costly re-engagements
          across India&apos;s capital markets ecosystem.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {mistakes.map(([title, text]) => (
            <article
              key={title}
              className="rounded-[10px] border border-[#3A404D] bg-[#0A0E15] px-6 py-8 text-center sm:px-10"
            >
              <h3 className="text-[17px] font-semibold text-[#E24B4A] sm:text-[20px]">
                {title}
              </h3>
              <p className="mt-4 text-[13px] leading-[1.9] text-[#C9CED8] sm:text-[16px]">
                {text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* COMPARISON */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          CERT-In Empanelled vs Non-Empanelled Auditor - Why There Is No Choice
        </h2>
        <p className={leadClass}>
          This comparison highlights why CERT-In empanelment is a non-negotiable
          requirement - not a preference - for SEBI CSCRF compliance audits.
        </p>
        <div className="mt-10 overflow-x-auto rounded-[8px]">
          <table className="w-full min-w-[720px] border-collapse bg-[#1B2440] text-left">
            <thead className="bg-[#C990EE] text-[#0B0B12]">
              <tr>
                <th className="border-r border-[#9C9C9C] px-5 py-5 text-[15px] font-semibold sm:text-[17px]">
                  Evaluation Criterion
                </th>
                <th className="border-r border-[#9C9C9C] px-5 py-5 text-center text-[15px] font-semibold sm:text-[17px]">
                  CERT-In Empanelled Auditor ✅
                </th>
                <th className="px-5 py-5 text-center text-[15px] font-semibold sm:text-[17px]">
                  Non-Empanelled Provider ❌
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([criterion, yes, no, flagged]) => (
                <tr key={criterion}>
                  <th className="border-r border-[#3A4152] px-5 py-4 text-[14px] font-medium text-[#E4E9F1] sm:text-[17px]">
                    {criterion}
                  </th>
                  <td className="border-r border-[#3A4152] px-5 py-4 text-center text-[14px] text-[#2FB36B] sm:text-[17px]">
                    <Icon
                      icon="mdi:check-circle"
                      aria-hidden="true"
                      className="mr-1.5 inline -translate-y-0.5"
                    />
                    {yes}
                  </td>
                  <td
                    className={`px-5 py-4 text-center text-[14px] sm:text-[17px] ${
                      flagged ? "text-[#E24B4A]" : "text-[#D1D6E0]"
                    }`}
                  >
                    {flagged && (
                      <Icon
                        icon="mdi:close-circle"
                        aria-hidden="true"
                        className="mr-1.5 inline -translate-y-0.5"
                      />
                    )}
                    {no}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* WHY ISECURION */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Why ISECURION Is a Preferred CERT-In Empanelled Partner for SEBI CSCRF
          Audits Across India
        </h2>
        <p className={leadClass}>
          ISECURION is a{" "}
          <Strong>
            CERT-In Empanelled Information Security Auditing Organisation
          </Strong>{" "}
          with deep specialisation in SEBI-regulated entities. Our combination
          of capital markets domain expertise, in-house VAPT capability, and
          end-to-end compliance support makes us a trusted partner for stock
          brokers, AMCs, depositories, fintech platforms, and other
          SEBI-registered entities across Mumbai, Bengaluru, Delhi NCR,
          Hyderabad, Chennai, Pune, Ahmedabad, and Kolkata.
        </p>
        <IconCards cards={whyIsecurion} />
      </section>

      {/* PROCESS */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          ISECURION&apos;s 7-Step SEBI CSCRF Audit Engagement Process
        </h2>
        <p className={leadClass}>
          Our structured engagement model ensures no gaps between audit phases
          and delivers a complete, SEBI-ready compliance package within agreed
          timelines.
        </p>
        <Timeline steps={processSteps} />
      </section>

      {/* CITIES */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          SEBI CSCRF Audit Services - CERT-In Empanelled Firm Across India
        </h2>
        <p className={leadClass}>
          SEBI-regulated entities in India&apos;s major financial and technology
          cities face the highest audit volumes and most active SEBI regulatory
          scrutiny. ISECURION delivers CERT-In empanelled CSCRF audits with
          qualified support across all key cities.
        </p>
        <IconCards cards={cityCards} />
      </section>

      <FAQSection
        variant="insight"
        title="Frequently Asked Questions - SEBI CSCRF Audit & CERT-In Empanelled Firms"
        faqs={faqs}
      />

      {/* CTA */}
      <section className="rounded-t-[40px] bg-[black]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="max-w-[960px] text-[24px] font-semibold leading-[1.35] text-white sm:text-[42px]">
            Plan Your SEBI CSCRF Audit with ISECURION - India&apos;s Trusted
            CERT-In Empanelled Partner
          </h2>
          <p className="mt-4 text-[13px] leading-[1.8] text-[#C9CED8] sm:text-[18px]">
            Serving SEBI-regulated entities across Mumbai, Bengaluru, Delhi NCR,
            Hyderabad, Chennai, Pune, Ahmedabad &amp; Kolkata. Free gap
            assessment. SEBI-ready deliverables. Proposal in 48 hours.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/company/contact"
              className="rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-7 py-3.5 text-center text-[14px] font-medium text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[16px]"
            >
              Get Free CSCRF Gap Assessment
            </Link>
            <Link
              href="/company/contact"
              className="rounded-md border border-[#3A4152] px-5 py-3.5 text-center text-[14px] font-medium text-white transition hover:bg-white/5 sm:text-[16px]"
            >
              Speak to a CERT-In Expert
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Page;
