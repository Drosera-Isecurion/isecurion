"use client";
import React, { useRef, useState } from "react";
import backgroundimage from "../../../assets/insights/vaptservicesindia/backgroundimage.svg";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { useFormRedirect } from "../../../lib/formRedirect";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
import { cyberSecurityVaptServicesBangalore } from "../../../services/api/contact";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";

interface ContactFormData {
  email: string;
  companyname: string;
  phoneNumber: string;
  need: string;
  area: string;
  consent: boolean;
  turnstileToken: string;
}

const guideCovers = {
  items: [
    "VAPT methodologies across 6+ testing domains (web, mobile, API, network, cloud, OT)",
    "Multi-framework compliance mapping across 7 UAE regulatory regimes",
    "6-hour critical infrastructure incident reporting with technical readiness",
    "Breach notification procedures across PDPL, CBUAE, ADHICS, DESC, DIFC & ADGM",
    "NCEMA business continuity and resilience testing requirements",
    "Sector-specific CERT coordination and responsible disclosure protocols",
    "24/7 managed SOC operations with <15-minute critical incident SLA",
    "Digital forensics, ransomware negotiation and recovery services",
    "Implementation roadmaps with timelines and cost estimates",
  ],
};
const statsStrip = [
  {
    value: "500+",
    color: "text-[#0F66EA]",
    label: "VAPT Engagements Delivered",
  },
  {
    value: "7",
    color: "text-[#C8912A]",
    label: "UAE Regulatory Frameworks",
  },
  {
    value: "6 Hrs",
    color: "text-[#3B9E6A]",
    label: "Critical Infrastructure Deadline",
  },
  {
    value: "<15 Min",
    color: "text-[#E24B4A]",
    label: "Critical Incident SLA",
  },
];
const scanningTypes = [
  {
    label: "Web Application Scanning:",
    text: "Common vulnerabilities (OWASP Top 10) including SQL injection, cross-site scripting (XSS), insecure deserialization, broken authentication",
  },
  {
    label: "Network Scanning:",
    text: "Open ports, unpatched services, weak ciphers, insecure protocols",
  },
  {
    label: "System Configuration Auditing:",
    text: "Missing security patches, weak access controls, insecure default configurations",
  },
  {
    label: "Database Security Assessment:",
    text: "Weak credentials, insecure permissions, unencrypted sensitive data",
  },
  {
    label: "Cloud Infrastructure Scanning:",
    text: "AWS/Azure/GCP misconfigurations, insecure S3 buckets, overpermissioned IAM roles",
  },
  {
    label: "API Security Assessment:",
    text: "Exposed API keys, insecure authentication, broken authorization",
  },
];

const pentestMethodologies = {
  intro: "Penetration testing methodologies include:",
  items: [
    {
      label: "Black-Box Testing:",
      text: "Simulating external attacker with no prior knowledge (most realistic)",
    },
    {
      label: "White-Box Testing:",
      text: "Full access to source code, architecture, credentials (most thorough)",
    },
    {
      label: "Grey-Box Testing:",
      text: "Limited prior knowledge (mimics insider threat or social engineering compromise)",
    },
    {
      label: "Red Team Exercises:",
      text: "Full-scope APT-style simulation including social engineering, physical security, supply chain attacks",
    },
    {
      label: "Purple Team Testing:",
      text: "Collaborative red team + blue team exercise to validate detection and response capabilities",
    },
  ],
};
const vaptServiceTypes = [
  {
    title: "Web Application Testing",
    icon: "bi:globe",
    description:
      "OWASP Top 10 + OWASP Top 25 testing. Custom API security assessment. Session management, authentication, authorization testing. Business logic flaw identification. Testing for OWASP Top 10, injection attacks, XXE, CSRF, CORS misconfiguration.",
  },
  {
    title: "Mobile Application Testing",
    icon: "bi:phone",
    description:
      "iOS & Android testing per OWASP MASVS (Mobile Application Security Verification Standard). Local storage security, insecure data transmission, broken authentication, code injection, reverse engineering resistance, API security.",
  },
  {
    title: "Network Penetration Testing",
    icon: "bi:diagram-3",
    description:
      "Internal and external network testing. Lateral movement simulation. Privilege escalation. Firewall/IDS/IPS evasion testing. Wireless network assessment. Physical access security testing.",
  },
  {
    title: "API Security Testing",
    icon: "bi:diagram-2",
    description:
      "REST, GraphQL, and SOAP API security. Rate limiting, authentication, authorization. API key management. Input validation. Business logic flaws. Data exposure risks. OAuth/JWT vulnerability assessment.",
  },
  {
    title: "Cloud Security Assessment",
    icon: "bi:cloud",
    description:
      "AWS, Azure, GCP configuration review. IAM role analysis. Storage bucket access controls. Database security. Network segmentation. Data residency validation. Compliance with UAE data localization requirements.",
  },
  {
    title: "OT/ICS Security Testing",
    icon: "bi:gear",
    description:
      "Industrial control system (SCADA, PLC) assessment. Non-disruptive testing methodologies. Network segmentation review. Remote access assessment. Safety system validation. Critical infrastructure specific testing.",
  },
];
const uaeFrameworks = [
  {
    title: "UAE Information Assurance (IA)",
    icon: "bi:shield-fill-check",
    fields: [
      {
        label: "Scope:",
        text: "Federal entities, critical infrastructure, government contractors, entities processing classified information",
      },
      {
        label: "Administered by:",
        text: "UAE Cybersecurity Council (formerly NESA)",
      },
      {
        label: "Key Requirements:",
        text: "14-control baseline including asset management, access control, encryption, incident management, business continuity",
      },
      {
        label: "VAPT Requirement:",
        text: "Annual independent VAPT from approved vendors, with evidence of remediation",
      },
    ],
  },
  {
    title: "Dubai DESC ISR",
    icon: "bi:building",
    fields: [
      {
        label: "Scope:",
        text: "Dubai Government entities, semi-government, and all private-sector suppliers to Dubai",
      },
      {
        label: "Administered by:",
        text: "Dubai Electronic Security Center (DESC)",
      },
      {
        label: "Key Requirements:",
        text: "Information Security Requirements (ISR) baseline, mandatory for all government suppliers",
      },
      {
        label: "VAPT Requirement:",
        text: "Annual VAPT, with vendor pre-approval and Dubai government notification of findings",
      },
    ],
  },
  {
    title: "ADHICS (Healthcare - Abu Dhabi)",
    icon: "bi:shield-plus",
    fields: [
      {
        label: "Scope:",
        text: "All healthcare providers and payers operating in Abu Dhabi",
      },
      {
        label: "Administered by:",
        text: "Department of Health Abu Dhabi",
      },
      {
        label: "Key Requirements:",
        text: "End-to-end encryption for patient records, access controls, business continuity RTO of 2 hours",
      },
      {
        label: "VAPT Requirement:",
        text: "Annual VAPT, with audit readiness reporting to DoH",
      },
    ],
  },
  {
    title: "CBUAE (Central Bank)",
    icon: "bi:bank",
    fields: [
      {
        label: "Scope:",
        text: "Banks, financial companies, insurers, payment providers regulated by Central Bank",
      },
      {
        label: "Administered by:",
        text: "Central Bank of the UAE",
      },
      {
        label: "Key Requirements:",
        text: "Cyber-risk governance, third-party risk management, incident reporting within 24-48 hours",
      },
      {
        label: "VAPT Requirement:",
        text: "Annual independent VAPT, regulatory notification of critical findings",
      },
    ],
  },
  {
    title: "PDPL (Federal Privacy Law)",
    icon: "bi:file-earmark-lock",
    fields: [
      {
        label: "Scope:",
        text: "Any organization processing personal data of UAE residents",
      },
      {
        label: "Administered by:",
        text: "UAE Data Office (General Authority for Personal Data Protection)",
      },
      {
        label: "Key Requirements:",
        text: "Lawful data processing, technical safeguards, data subject rights, 72-hour breach notification",
      },
      {
        label: "Penalties:",
        text: "Up to AED 5 million per violation; 72-hour breach notification to Data Office + affected individuals",
      },
    ],
  },
  {
    title: "DIFC & ADGM (Free Zones)",
    icon: "bi:buildings",
    fields: [
      {
        label: "DIFC:",
        text: "GDPR-equivalent Data Protection Law + common-law regulatory framework",
      },
      {
        label: "ADGM:",
        text: "FSRA Cyber Risk Management Framework (mandatory Jan 2026 for regulated firms)",
      },
      {
        label: "Key Requirements:",
        text: "Independent jurisdiction, separate compliance regime from onshore UAE",
      },
      {
        label: "VAPT Requirement:",
        text: "DIFC: Annual VAPT; ADGM: Cyber risk control evidence per FSRA framework",
      },
    ],
  },
];

const frameworkMatrixColumns = [
  { key: "framework", label: "Framework" },
  { key: "appliesTo", label: "Applies to" },
  { key: "reporting", label: "Incident Reporting Timeline" },
  { key: "vapt", label: "VAPT Requirement" },
  { key: "penalty", label: "Primary Penalty" },
];

const frameworkMatrixRows = [
  {
    framework: "UAE IA",
    appliesTo: "Federal entities, critical infrastructure",
    reporting: "6 hours (critical infrastructure)",
    vapt: "Annual VAPT required",
    penalty: "License suspension",
  },
  {
    framework: "DESC ISR",
    appliesTo: "Dubai govt + suppliers",
    reporting: "24 hours",
    vapt: "Annual VAPT required",
    penalty: "Contract termination",
  },
  {
    framework: "ADHICS",
    appliesTo: "Healthcare providers (Abu Dhabi)",
    reporting: "Immediate",
    vapt: "Annual VAPT required",
    penalty: "AED 3M + license suspension",
  },
  {
    framework: "CBUAE",
    appliesTo: "Banks, financial firms",
    reporting: "24-48 hours",
    vapt: "Annual VAPT required",
    penalty: "Enforcement action + fines",
  },
  {
    framework: "PDPL",
    appliesTo: "Any org processing UAE resident data",
    reporting: "72 hours",
    vapt: "Not mandatory but recommended",
    penalty: "AED 5M per violation",
  },
  {
    framework: "DIFC",
    appliesTo: "DIFC-registered entities",
    reporting: "72 hours",
    vapt: "Annual VAPT recommended",
    penalty: "DFSA enforcement",
  },
  {
    framework: "ADGM FSRA",
    appliesTo: "FSRA-regulated firms",
    reporting: "Variable",
    vapt: "Cyber control evidence",
    penalty: "FSRA enforcement",
  },
];

const reportingTimeline = {
  heading:
    "Understanding the 6-Hour Critical Infrastructure Reporting Timeline",
  intro:
    "Effective January 1, 2025, critical infrastructure operators must report confirmed security incidents to the UAE Cybersecurity Council within 6 hours of initial discovery. This timeline applies to:",
  items: [
    "Energy generation, distribution, and water treatment operators",
    "Telecommunications and internet service providers",
    "Banks, financial exchanges, and payment processors",
    "Hospitals, healthcare payers, and health information systems",
    "Government entities and public administration systems",
    "Ports, airports, and transportation infrastructure",
  ],
};

const incidentReporting = [
  {
    title: "Critical Infrastructure Incident",
    icon: "bi:shield-fill-exclamation",
    color: "text-[#EF4444]",
    fields: [
      { label: "Reporting Timeline:", text: "6 hours from discovery" },
      { label: "Recipient:", text: "UAE Cybersecurity Council + NCEMA" },
      {
        label: "What Triggers It:",
        text: "Any confirmed security incident (breach, malware, DDoS, unauthorized access, ransomware) affecting critical infrastructure",
      },
      {
        label: "Penalty for Late Report:",
        text: "AED 5+ million + license suspension + criminal investigation",
      },
      {
        label: "What Must Be Included:",
        text: "Incident summary, affected systems, impact assessment, initial containment steps, estimated recovery timeline",
      },
    ],
  },
  {
    title: "PDPL Personal Data Breach",
    icon: "bi:shield-fill-check",
    color: "text-[#FACC15]",
    fields: [
      { label: "Reporting Timeline:", text: "72 hours from discovery" },
      {
        label: "Recipient:",
        text: "UAE Data Office + affected individuals (where risk exists)",
      },
      {
        label: "What Triggers It:",
        text: "Any breach of UAE residents' personal data (names, email, IDs, health info, financial data)",
      },
      {
        label: "Penalty for Late Report:",
        text: "Up to AED 5 million + regulatory investigation",
      },
      {
        label: "What Must Be Included:",
        text: "Data affected, number of individuals, breach description, mitigation steps, and proof that affected individuals were notified",
      },
    ],
  },
  {
    title: "CBUAE Banking Incident",
    icon: "bi:bank",
    color: "text-[#D1D1D1]",
    fields: [
      { label: "Reporting Timeline:", text: "24-48 hours from discovery" },
      {
        label: "Recipient:",
        text: "Central Bank of the UAE + banking security team",
      },
      {
        label: "What Triggers It:",
        text: "Any incident affecting banking operations, customer data, transaction systems, or financial integrity",
      },
      {
        label: "Penalty for Non-Compliance:",
        text: "Immediate CBUAE enforcement action + supervisory response",
      },
      {
        label: "What Must Be Included:",
        text: "Detailed incident narrative, systems impacted, transaction impact assessment, customer notification plan",
      },
    ],
  },
  {
    title: "ADHICS Healthcare Incident",
    icon: "bi:heart-pulse",
    color: "text-[#EF4444]",
    fields: [
      { label: "Reporting Timeline:", text: "IMMEDIATE (within hours)" },
      { label: "Recipient:", text: "Department of Health Abu Dhabi" },
      {
        label: "What Triggers It:",
        text: "Any incident affecting patient data, hospital systems, or healthcare operations in Abu Dhabi",
      },
      {
        label: "Penalty for Non-Compliance:",
        text: "License suspension + AED 3 million + criminal investigation",
      },
      {
        label: "What Must Be Included:",
        text: "Patient impact assessment, system recovery status, alternative care protocols, regulatory notification timing",
      },
    ],
  },
  {
    title: "DESC ISR (Dubai Govt) Incident",
    icon: "bi:building",
    color: "text-[#22C55E]",
    fields: [
      { label: "Reporting Timeline:", text: "24 hours from discovery" },
      { label: "Recipient:", text: "Dubai Electronic Security Center" },
      {
        label: "What Triggers It:",
        text: "Any incident affecting Dubai Government systems or contractor infrastructure",
      },
      {
        label: "Penalty for Non-Compliance:",
        text: "Contract termination + debarment from future govt contracts",
      },
      {
        label: "What Must Be Included:",
        text: "Incident timeline, systems impacted, remediation plan, forensic investigation status",
      },
    ],
  },
  {
    title: "DIFC/ADGM Independent Incidents",
    icon: "bi:buildings",
    color: "text-[#22D3EE]",
    fields: [
      { label: "DIFC:", text: "72-hour breach notification (GDPR equivalent)" },
      {
        label: "ADGM FSRA:",
        text: "24-hour notification for financial incidents",
      },
      { label: "Recipients:", text: "DFSA or FSRA (respectively)" },
      {
        label: "Key Difference:",
        text: "Independent jurisdiction - notification goes to free zone authority, not UAE authorities",
      },
      { label: "Penalty:", text: "DFSA/FSRA enforcement action + fines" },
    ],
  },
];

const parallelReporting = {
  heading: "Parallel Reporting Obligations: The Real Complexity",
  intro:
    "A single incident often triggers simultaneous, not sequential, reporting obligations on different timelines. For example:",
  example: {
    title:
      "Example: Ransomware Attack on Abu Dhabi Hospital Processing Personal Data",
    items: [
      {
        label: "ADHICS Timeline (Immediate):",
        text: "Report to Department of Health Abu Dhabi within hours of discovery - patient care disruption is the priority",
      },
      {
        label: "PDPL Timeline (72 hours):",
        text: "Notify UAE Data Office of patient data breach and affected individuals within 72 hours",
      },
      {
        label: "Critical Infrastructure Timeline (6 hours):",
        text: "If hospital is NCEMA-classified, notify Cybersecurity Council within 6 hours",
      },
      {
        label: "Incident Response Timeline (Parallel):",
        text: "While notifying regulators, initiate forensics, contain malware, prepare ransom negotiation strategy",
      },
      {
        label: "Cyber Insurance Timeline (Immediate):",
        text: "Notify insurer to preserve coverage and activate incident response retainer",
      },
    ],
    summaryLabel: "Total Regulatory Notifications Required:",
    summary:
      "3-4 separate agencies on overlapping but distinct timelines. ISECURION's incident response programme builds in parallel notification workflows to ensure none of these deadlines are missed.",
  },
};
const parallelTitle =
  "Example: Ransomware Attack on Abu Dhabi Hospital Processing Personal Data";

const parallelItems = [
  {
    label: "ADHICS Timeline (Immediate):",
    text: "Report to Department of Health Abu Dhabi within hours of discovery - patient care disruption is the priority",
  },
  {
    label: "PDPL Timeline (72 hours):",
    text: "Notify UAE Data Office of patient data breach and affected individuals within 72 hours",
  },
  {
    label: "Critical Infrastructure Timeline (6 hours):",
    text: "If hospital is NCEMA-classified, notify Cybersecurity Council within 6 hours",
  },
  {
    label: "Incident Response Timeline (Parallel):",
    text: "While notifying regulators, initiate forensics, contain malware, prepare ransom negotiation strategy",
  },
  {
    label: "Cyber Insurance Timeline (Immediate):",
    text: "Notify insurer to preserve coverage and activate incident response retainer",
  },
];
const criticalInfraCriteria = [
  "You provide essential services to more than 10,000 individuals or other organizations in the UAE",
  "Your service disruption would cause cascading failures across other sectors (e.g., a payments processor affecting retail, healthcare, government)",
  "You're regulated by TDRA (telecom), CBUAE (banking), SEBI (capital markets), ADHICS (healthcare), or UAE IA (government)",
  "You operate SCADA/OT systems managing national resources (energy generation/distribution, water treatment, gas infrastructure)",
  "You're designated as a government supplier or critical contractor",
  "Your infrastructure supports essential services like airports, seaports, or major transportation networks",
];

const continuityColumns = [
  { key: "requirement", label: "Requirement" },
  { key: "description", label: "Description" },
  { key: "testing", label: "Testing Frequency" },
  { key: "targets", label: "RTO/RPO Targets" },
] as const;

const continuityRows = [
  {
    requirement: "Disaster Recovery Plan (DRP)",
    description:
      "Technical procedures to restore systems after complete failure. Covers data recovery, system rebuild, service restoration.",
    testing: "Semi-annual testing with NCEMA",
    targets: "RTO <4 hours for critical systems",
  },
  {
    requirement: "Business Continuity Plan (BCP)",
    description:
      "Business-level procedures to resume operations. Covers communication, customer notification, alternative processes.",
    testing: "Annual review, semi-annual tabletop exercise",
    targets: "RTO <8 hours for non-critical systems",
  },
  {
    requirement: "Backup & Redundancy",
    description:
      "Geographically diverse data backups, off-site storage, encryption, access controls. Annual integrity testing.",
    testing: "Quarterly integrity validation",
    targets: "RPO <24 hours for most data",
  },
  {
    requirement: "Incident Escalation Procedures",
    description:
      "Clear workflows for incident discovery → internal assessment → external notification (6-hour timeline)",
    testing: "Annual tabletop exercise",
    targets: "Detection to reporting <1 hour",
  },
  {
    requirement: "Third-Party Risk Management",
    description:
      "Supplier security assessments, contracts with continuity obligations, annual vendor testing",
    testing: "Annual vendor security reviews",
    targets: "Supplier RTO alignment",
  },
];

const criticalSectors = [
  {
    title: "Energy Sector",
    icon: "bi:lightning-charge",
    description:
      "Electricity generation, transmission, distribution. Water treatment and desalination. Gas distribution. District cooling. All designated NCEMA critical infrastructure. Annual VAPT, 4-hour RTO for generation systems, 6-hour incident reporting.",
  },
  {
    title: "Telecommunications",
    icon: "bi:telephone-fill",
    description:
      "Mobile operators, broadband providers, data centers. TDRA regulated. Critical infrastructure for systems affecting >50K subscribers. 6-hour incident reporting if affecting major services. International gateway protection critical.",
  },
  {
    title: "Banking & Finance",
    icon: "bi:safe",
    description:
      "Banks, insurers, payment processors, stock exchange. CBUAE regulated. Designated critical infrastructure for systemic impact. 24-48 hour incident reporting. Real-time transaction processing RTO <1 hour.",
  },
  {
    title: "Healthcare",
    icon: "bi:hospital",
    description:
      "Hospitals, large clinics, healthcare payers, health info exchanges. ADHICS regulated in Abu Dhabi. Critical infrastructure status for large facilities. Immediate incident reporting. 2-hour RTO for patient-facing systems.",
  },
  {
    title: "Government & Public Admin",
    icon: "bi:building",
    description:
      "Federal entities, emirate governments, courts, passport systems. UAE IA regulated. All national-level systems designated critical infrastructure. 6-hour incident reporting. Continuous monitoring required.",
  },
  {
    title: "Transport & Logistics",
    icon: "bi:airplane",
    description:
      "Airports, seaports, airlines, customs. Critical infrastructure for systems affecting international trade. Incidents affecting port operations escalated nationally. 6-hour reporting for major disruptions.",
  },
];

const incidentServices = [
  {
    title: "Emergency Response & Triage",
    icon: "bi:fire",
    color: "text-[#EF4444]",
    fields: [
      {
        label: "Response Time:",
        text: "On-call 24/7, <15 minutes to critical incident",
      },
      {
        label: "What We Do:",
        text: "Immediate incident assessment, containment decision, ransomware identification, data exfiltration risk assessment",
      },
      {
        label: "Deliverable:",
        text: "Initial incident summary within 4 hours, containment recommendation, estimated timeline to forensics handoff",
      },
    ],
  },
  {
    title: "Digital Forensics & Investigation (DFIR)",
    icon: "bi:search",
    color: "text-[#0D6EFD]",
    fields: [
      {
        label: "Scope:",
        text: "Chain-of-custody evidence preservation, forensic analysis, attack timeline reconstruction, root cause determination",
      },
      {
        label: "What We Deliver:",
        text: "Regulator-ready forensic report with evidence of attacker access timeline, compromise scope, data impact assessment",
      },
      {
        label: "Timeline:",
        text: "Initial findings within 48 hours, comprehensive report within 10 business days",
      },
    ],
  },
  {
    title: "Containment & Eradication",
    icon: "bi:shield-check",
    color: "text-[#22C55E]",
    fields: [
      {
        label: "Process:",
        text: "Isolation of compromised systems, malware removal, persistence mechanism elimination, clean-baseline restoration",
      },
      {
        label: "Coordination:",
        text: "Parallel with your IT operations to minimize downtime",
      },
      {
        label: "Validation:",
        text: "Post-remediation forensic verification to confirm attacker removal",
      },
    ],
  },
  {
    title: "Breach Notification & Regulatory Reporting",
    icon: "bi:file-earmark-text",
    color: "text-[#22D3EE]",
    fields: [
      {
        label: "What We Handle:",
        text: "Structured breach notifications to UAE Data Office (PDPL), sector regulators (CBUAE, ADHICS, DESC), affected individuals",
      },
      {
        label: "Compliance:",
        text: "Pre-drafted templates aligned to each framework's specific requirements",
      },
      {
        label: "Timing:",
        text: "We manage concurrent 6-hour, 24-hour, and 72-hour reporting obligations",
      },
    ],
  },
  {
    title: "Ransomware Negotiation & Recovery",
    icon: "bi:person-gear",
    color: "text-[#9CA3AF]",
    fields: [
      {
        label: "Intelligence-Driven Engagement:",
        text: "Controlled threat actor communication, decryption validation",
      },
      {
        label: "Parallel Recovery:",
        text: "Clean-room restoration to reduce ransom dependency",
      },
      {
        label: "Aligned to UAE Timeline:",
        text: "Recovery strategy prepared within 6-hour incident reporting window",
      },
    ],
  },
  {
    title: "Stakeholder Communication & Coordination",
    icon: "bi:people",
    color: "text-[#0D6EFD]",
    fields: [
      {
        label: "Internal:",
        text: "Executive briefing, board communication, employee notification",
      },
      {
        label: "External:",
        text: "Customer notification, regulatory liaison, law enforcement coordination, PR support",
      },
      {
        label: "Documentation:",
        text: "Incident timeline, lessons-learned documentation for future preparedness",
      },
    ],
  },
];

const socColumns = [
  { key: "level", label: "Service Level" },
  { key: "detection", label: "Detection Capability" },
  { key: "sla", label: "Response SLA" },
  { key: "idealFor", label: "Ideal For" },
] as const;

const socRows = [
  {
    level: "Tier 1: Alert Monitoring",
    detection: "24/7 SIEM alert triage, basic threat correlation",
    sla: "1-hour initial assessment",
    idealFor: "Large enterprises with in-house IR capability",
  },
  {
    level: "Tier 2: Managed Detection & Response (MDR)",
    detection:
      "AI-driven threat detection, behavioral analytics, automated response",
    sla: "<15 min critical, <1 hour high",
    idealFor: "Critical infrastructure, regulated financial firms",
  },
  {
    level: "Tier 3: Extended Detection & Response (XDR)",
    detection:
      "Full-stack visibility (network, endpoint, cloud, application), coordinated response",
    sla: "<10 min critical, <30 min high",
    idealFor: "Enterprise with complex, distributed infrastructure",
  },
];

const complianceAudits = [
  {
    title: "ISO 27001 Audit & Certification",
    icon: "bi:patch-check",
    fields: [
      {
        label: "Gap Assessment:",
        text: "27001 control mapping across your organization",
      },
      {
        label: "Implementation Support:",
        text: "Policy development, procedure documentation, control evidence gathering",
      },
      {
        label: "Certification Prep:",
        text: "Internal audit, non-conformance remediation, certification readiness",
      },
      {
        label: "Timeline:",
        text: "3-4 months typical for small/medium organization",
      },
    ],
  },
  {
    title: "SOC 2 Compliance",
    icon: "bi:award",
    fields: [
      {
        label: "Type I & II Support:",
        text: "Initial readiness, control evidence gathering, sustaining procedures",
      },
      {
        label: "Audit Coordination:",
        text: "Liaison with external auditor, evidence package organization",
      },
      {
        label: "Common Controls:",
        text: "Security, availability, processing integrity, confidentiality, privacy",
      },
      {
        label: "Timeline:",
        text: "Type II typically 6-12 months observation period",
      },
    ],
  },
  {
    title: "UAE Framework Audits",
    icon: "bi:shield-fill-check",
    fields: [
      {
        label: "Coverage:",
        text: "UAE IA, DESC ISR, ADHICS, CBUAE, PDPL, DIFC, ADGM",
      },
      {
        label: "Deliverable:",
        text: "Gap analysis, control mapping, remediation roadmap",
      },
      {
        label: "Regulator Ready:",
        text: "Audit evidence formatted for regulatory submission",
      },
      { label: "Timeline:", text: "2-4 weeks depending on scope" },
    ],
  },
  {
    title: "PDPL Data Protection Compliance",
    icon: "bi:file-earmark-lock",
    fields: [
      {
        label: "Data Mapping:",
        text: "Inventory of personal data collection, processing, storage",
      },
      {
        label: "Lawful Basis Assessment:",
        text: "Verify legal basis for all data processing",
      },
      {
        label: "Technical Safeguards:",
        text: "Encryption, access controls, data retention review",
      },
      {
        label: "DPA Support:",
        text: "Data Protection Impact Assessment (DPIA) facilitation",
      },
    ],
  },
  {
    title: "ISO 42001 (AI Management System)",
    icon: "bi:robot",
    fields: [
      {
        label: "Emerging Need:",
        text: "First comprehensive AI governance standard",
      },
      {
        label: "Assessment:",
        text: "AI system inventory, risk assessment, governance framework",
      },
      {
        label: "Controls:",
        text: "Bias detection, transparency, explainability, robustness testing",
      },
      {
        label: "Timeline:",
        text: "3-4 months for initial implementation",
      },
    ],
  },
  {
    title: "Sector-Specific Audit",
    icon: "bi:buildings",
    fields: [
      {
        label: "RBI IT Framework:",
        text: "India-regulated financial firms",
      },
      {
        label: "SEBI CSCRF:",
        text: "Securities industry cyber resilience",
      },
      {
        label: "UIDAI Aadhaar:",
        text: "Biometric data handling compliance",
      },
      {
        label: "Automotive ISO/SAE 21434:",
        text: "Connected vehicle security",
      },
    ],
  },
];

const emirateServices = [
  {
    title: "Dubai VAPT & Compliance Services",
    regulatory:
      "DESC ISR (Dubai Government), PDPL, DIFC/DMCC Free Zones, CBUAE (banking), emerging tech compliance",
    industry:
      "E-commerce, fintech, tourism, retail technology, digital transformation",
    servicesHeading: "Dubai-Specific Services:",
    services: [
      {
        label: "DESC ISR Compliance:",
        text: "Dubai Government entities and suppliers - mandatory for all government contracts",
      },
      {
        label: "E-commerce VAPT:",
        text: "Web application, mobile app, payment integration security - massive retail/marketplace base",
      },
      {
        label: "Free Zone Compliance:",
        text: "DMCC, JAFZA, Silicon Oasis entities - PDPL + local requirements",
      },
      {
        label: "Fintech Security:",
        text: "Payment processors, digital wallet providers, blockchain platforms",
      },
      {
        label: "DIFC Jurisdiction Support:",
        text: "DIFC-registered companies need separate GDPR-equivalent data protection compliance",
      },
      {
        label: "Tourism Tech:",
        text: "Booking platforms, hospitality management systems, guest data protection",
      },
    ],
    closing:
      "Dubai's massive presence as trade and tourism hub means many organizations operate in multiple jurisdictions simultaneously (onshore PDPL + DIFC + DMCC) requiring unified compliance evidence across overlapping frameworks.",
  },
  {
    title: "Abu Dhabi VAPT & Compliance Services",
    regulatory:
      "ADHICS (healthcare), CBUAE (banking), UAE IA (federal entities), NCEMA (critical infrastructure), ADGM free zone",
    industry:
      "Healthcare, energy, government, banking, critical infrastructure",
    servicesHeading: "Abu Dhabi-Specific Services:",
    services: [
      {
        label: "ADHICS Healthcare Compliance:",
        text: "All healthcare providers and payers require ADHICS alignment - mandatory encryption, patient data protection",
      },
      {
        label: "Critical Infrastructure VAPT:",
        text: "Abu Dhabi has high concentration of energy, water, and utilities - NCEMA-classified with 6-hour incident reporting",
      },
      {
        label: "Federal Entity Testing:",
        text: "Government agencies answer to UAE IA baseline - continuous monitoring requirement",
      },
      {
        label: "Banking & Finance:",
        text: "Central Bank headquarters in Abu Dhabi - CBUAE regulated with strict cyber governance",
      },
      {
        label: "ADGM Compliance:",
        text: "Abu Dhabi Global Market free zone - separate FSRA Cyber Risk Management Framework",
      },
      {
        label: "Business Continuity Testing:",
        text: "NCEMA-mandatory DRP/BCP testing for critical infrastructure operators",
      },
    ],
    closing:
      "Abu Dhabi's role as federal capital and critical infrastructure hub means most organizations face multiple high-stakes regulatory requirements - single-framework compliance is insufficient.",
  },
  {
    title: "Sharjah VAPT & Compliance Services",
    regulatory: "PDPL, UAE IA baseline, emerging emirate regulations",
    industry: "Manufacturing, logistics, education, SME digital transformation",
    servicesHeading: "Sharjah-Specific Services:",
    services: [
      {
        label: "Manufacturing IT/OT Security:",
        text: "Industrial control system assessment, factory network security, non-disruptive testing",
      },
      {
        label: "Free Zone VAPT:",
        text: "Shams, Hamriyah, SAIF Zone - PDPL baseline compliance",
      },
      {
        label: "Logistics & Port Security:",
        text: "Freight management, warehouse systems, supply-chain visibility platforms",
      },
      {
        label: "Education Sector:",
        text: "University and school systems - student data protection, educational platform security",
      },
      {
        label: "SME Security Assessment:",
        text: "Affordable VAPT for Sharjah's SME base entering digital transformation",
      },
      {
        label: "PDPL Compliance:",
        text: "Core data protection baseline across all organizations",
      },
    ],
    closing:
      "Sharjah's manufacturing base means OT security is high priority - we pair IT VAPT with industrial control system assessment to give manufacturing clients complete attack surface picture.",
  },
  {
    title: "Northern Emirates VAPT Services (Ajman, RAK, Fujairah, UAQ)",
    regulatory:
      "PDPL baseline, UAE IA where applicable, emerging infrastructure",
    industry: "Free zones, manufacturing, ports, tourism, SME sector",
    servicesHeading: "Northern Emirates Services:",
    services: [
      {
        label: "RAKEZ & Ajman Free Zone VAPT:",
        text: "Security testing for growing free-zone technology sector",
      },
      {
        label: "Port & Maritime Security:",
        text: "Fujairah bunkering operations, port terminal systems, international trade platforms",
      },
      {
        label: "Tourism & Hospitality:",
        text: "Booking platforms, resort management systems, guest data protection",
      },
      {
        label: "Industrial Manufacturing:",
        text: "Factory networks, process control systems, supply chain integration",
      },
      {
        label: "Startup & SME VAPT:",
        text: "Affordable security testing for early-stage businesses entering digital",
      },
      {
        label: "PDPL Baseline Compliance:",
        text: "Core data protection requirement across all organizations",
      },
    ],
    closing:
      "Northern Emirates offer emerging growth opportunities - many organizations are still establishing first-generation security programmes and benefit from foundational VAPT + ISO 27001 roadmaps.",
  },
  {
    title: "DIFC VAPT & Compliance",
    regulatory:
      "DIFC Data Protection Law (GDPR equivalent), independent common-law jurisdiction",
    industry:
      "Financial services, fintech, wealth management, international trading",
    servicesHeading: "DIFC-Specific Services:",
    services: [
      {
        label: "DIFC Data Protection Compliance:",
        text: "Separate from UAE PDPL - GDPR-style Data Protection Law applies",
      },
      {
        label: "Financial Services Application VAPT:",
        text: "Trading platforms, wealth management systems, settlement infrastructure",
      },
      {
        label: "DFSA Cyber Risk Readiness:",
        text: "Alignment with DFSA cyber-risk expectations for regulated firms",
      },
      {
        label: "Cross-Border Data Transfer Review:",
        text: "Assessment of data transfer mechanisms for international groups",
      },
      {
        label: "International Compliance Mapping:",
        text: "DIFC + home-country regulations (UK, US, Asia)",
      },
      {
        label: "SOC 2 & ISO 27001 Preparation:",
        text: "Shared control evidence for global financial institutions",
      },
    ],
    closing:
      "Many DIFC clients are already operating on SOC 2 or GDPR globally - we build DIFC-specific evidence on top of existing compliance infrastructure, reducing redundant assessment effort.",
  },
  {
    title: "ADGM VAPT & Compliance",
    regulatory: "FSRA Cyber Risk Management Framework (mandatory Jan 2026)",
    industry:
      "Digital assets, fintech, regulated financial services, blockchain",
    servicesHeading: "ADGM-Specific Services:",
    services: [
      {
        label: "FSRA Cyber Risk Framework Alignment:",
        text: "Control mapping, governance framework, supervisory reporting",
      },
      {
        label: "Digital Asset Platform VAPT:",
        text: "Crypto exchange, digital wallet, blockchain infrastructure security",
      },
      {
        label: "Fintech Platform Testing:",
        text: "Payments, remittance, regulated lending platforms",
      },
      {
        label: "Cloud-Native Security:",
        text: "Cloud-native architecture common among ADGM entrants",
      },
      {
        label: "Regulatory Reporting Support:",
        text: "Evidence packages for FSRA supervisory review",
      },
      {
        label: "ISO 27001 Foundation:",
        text: "Shared evidence base satisfying FSRA + international investor requirements",
      },
    ],
    closing:
      "Because FSRA Cyber Risk Management Framework is relatively new (mandatory Jan 2026), many ADGM-regulated firms are building first-generation security programmes - we work bottom-up from control gap to foundational ISMS implementation.",
  },
];

const roadmapPhases = [
  {
    title: "Phase 1: Assess (Months 0-1)",
    items: [
      {
        label: "Regulatory Classification:",
        text: "Determine which UAE frameworks apply to your organization",
      },
      {
        label: "VAPT Baseline:",
        text: "Initial penetration test to identify highest-risk vulnerabilities",
      },
      {
        label: "Compliance Gap Analysis:",
        text: "Audit against applicable frameworks, identify control deficiencies",
      },
      {
        label: "Incident Response Readiness:",
        text: "Evaluate current incident response capability, identify gaps to 6-hour reporting timeline",
      },
      {
        label: "Risk Prioritization:",
        text: "Rank remediation effort by regulatory urgency and business impact",
      },
    ],
  },
  {
    title: "Phase 2: Plan (Months 1-2)",
    items: [
      {
        label: "Incident Response Playbook:",
        text: "Document incident discovery, triage, escalation, notification procedures aligned to regulatory timelines",
      },
      {
        label: "ISMS Foundation:",
        text: "Develop ISO 27001 ISMS as unified evidence base satisfying 70%+ of UAE framework controls",
      },
      {
        label: "Vulnerability Management Program:",
        text: "Establish continuous scanning, patch management, remediation tracking",
      },
      {
        label: "Business Continuity Planning:",
        text: "DRP/BCP development for NCEMA-classified organizations, RTO/RPO definition",
      },
      {
        label: "Vendor Risk Framework:",
        text: "Supplier assessment, contractual security requirements, third-party audit procedures",
      },
    ],
  },
  {
    title: "Phase 3: Build (Months 2-6)",
    items: [
      {
        label: "Security Controls Implementation:",
        text: "Deploy access controls, encryption, monitoring, logging across infrastructure",
      },
      {
        label: "Managed SOC Deployment:",
        text: "Stand up 24/7 threat detection for 6-hour incident reporting readiness",
      },
      {
        label: "Incident Response Testing:",
        text: "Tabletop exercises, breach simulation, regulator notification dry-runs",
      },
      {
        label: "Data Protection Program:",
        text: "Data mapping, classification, handling procedures for PDPL compliance",
      },
      {
        label: "Security Awareness:",
        text: "Training program covering incident reporting, phishing, social engineering",
      },
    ],
  },
  {
    title: "Phase 4: Audit (Months 6-8)",
    items: [
      {
        label: "Internal Audit:",
        text: "Pre-compliance assessment against ISO 27001, UAE frameworks",
      },
      {
        label: "Penetration Testing:",
        text: "Full-scope VAPT to validate control effectiveness post-implementation",
      },
      {
        label: "Third-Party Audit:",
        text: "External auditor assessment for ISO 27001 certification, SOC 2 readiness",
      },
      {
        label: "Gap Remediation:",
        text: "Address audit findings before formal certification",
      },
      {
        label: "Regulatory Submission:",
        text: "Evidence package preparation for framework-specific audits (DESC ISR, ADHICS, etc.)",
      },
    ],
  },
  {
    title: "Phase 5: Sustain (Months 8+)",
    items: [
      {
        label: "Continuous Monitoring:",
        text: "Ongoing SIEM/SOAR, threat intelligence integration, vulnerability scanning",
      },
      {
        label: "Incident Response Readiness:",
        text: "Annual tabletop exercises, DFIR playbook updates, regulator liaison",
      },
      {
        label: "Compliance Monitoring:",
        text: "Quarterly compliance status dashboards, control evidence updates",
      },
      {
        label: "Business Continuity Testing:",
        text: "Semi-annual NCEMA-aligned DRP/BCP exercises, recovery time validation",
      },
      {
        label: "vCISO Advisory:",
        text: "Ongoing board reporting, security strategy alignment, emerging threat advisory",
      },
    ],
  },
];
const timelineColumns = [
  { key: "size", label: "Organization Size" },
  { key: "total", label: "Total Timeline" },
  { key: "vapt", label: "VAPT Duration" },
  { key: "audit", label: "Compliance Audit Duration" },
] as const;
const timelineRows = [
  {
    size: "SME (50-200 employees)",
    total: "4-6 months",
    vapt: "1-2 weeks",
    audit: "2-3 weeks",
  },
  {
    size: "Mid-Market (200-1000 emp)",
    total: "6-9 months",
    vapt: "2-3 weeks",
    audit: "3-4 weeks",
  },
  {
    size: "Enterprise (1000+ emp)",
    total: "9-12 months",
    vapt: "3-5 weeks",
    audit: "4-6 weeks",
  },
  {
    size: "Critical Infrastructure",
    total: "12+ months",
    vapt: "5-8 weeks",
    audit: "6-8 weeks",
  },
];

const faqs = [
  {
    question:
      "What is the difference between a vulnerability assessment and a penetration test?",
    answer:
      "<strong>Vulnerability Assessment:</strong> Automated tools scan for known flaws. You get a list of weaknesses with severity ratings and remediation guidance. Typically completed in 1-2 days and costs less. Good for baseline identification and compliance evidence.<br><br><strong>Penetration Testing:</strong> Security professionals simulate real-world attacks, demonstrating actual exploitability. Goes beyond known flaws to find business-logic vulnerabilities, chain multiple issues, test detection and response. Takes 1-3 weeks and costs more. Essential for high-risk systems and regulatory compliance (DESC ISR, ADHICS, CBUAE often require pen testing, not just assessment).<br><br><strong>Best Practice:</strong> Use vulnerability assessment for continuous baseline monitoring (quarterly), penetration testing for annual compliance and pre-deployment validation.",
  },
  {
    question:
      "My organization processes UAE resident personal data. What is PDPL and what are my obligations?",
    answer:
      "<strong>PDPL (Personal Data Protection Law):</strong> Federal privacy law (Decree Law No. 45/2021) applying to any organization processing personal data of UAE residents - including names, email, IDs, health info, financial data.<br><br><strong>Your Key Obligations:</strong><br>• Lawful processing basis (consent, contract, legal obligation)<br>• Technical safeguards (encryption at rest/in transit, access controls)<br>• Data subject rights (access, correction, deletion)<br>• 72-hour breach notification to UAE Data Office + affected individuals<br>• Data Protection Officer support for high-risk processing<br><br><strong>Penalties for Non-Compliance:</strong> Up to AED 5 million per violation. Recent enforcement shows PDPL authorities are actively investigating late breach notifications.<br><br><strong>ISECURION Support:</strong> PDPL compliance audit, data mapping, DPA support, breach notification preparation.",
  },
  {
    question:
      "What does the 6-hour critical infrastructure incident reporting deadline mean and do I need to comply?",
    answer:
      "<strong>6-Hour Reporting Timeline:</strong> Critical infrastructure operators must notify the UAE Cybersecurity Council of confirmed security incidents within 6 hours of discovery (not confirmation of severity).<br><br><strong>Who Must Comply:</strong><br>• Energy/utilities operators (EWEC, DPM, DEWA)<br>• Telecom providers (Etisalat, du)<br>• Banks and financial firms (CBUAE regulated)<br>• Hospitals and healthcare payers (ADHICS)<br>• Government entities (UAE IA)<br>• Major logistics/port operators<br><br><strong>Why This is Hard:</strong> You must have automated incident detection (minutes, not hours), 24/7 monitoring, pre-drafted notification templates, and pre-established escalation chains. Most organizations currently can't meet this timeline without infrastructure changes.<br><br><strong>Penalty for Late Report:</strong> AED 5+ million + license suspension + potential criminal investigation.<br><br><strong>ISECURION Solution:</strong> Managed SOC with &lt;15-minute critical incident SLA, incident response playbooks, tabletop exercises.",
  },
  {
    question:
      "Is my organization classified as critical infrastructure and if so, what are my NCEMA obligations?",
    answer:
      "<strong>You Are Likely Critical Infrastructure If:</strong><br>• You provide essential services to &gt;10,000 individuals/organizations<br>• Your service disruption cascades across other sectors<br>• You're regulated by TDRA, CBUAE, SEBI, ADHICS, or UAE IA<br>• You operate SCADA/OT systems managing national resources<br>• You're a designated government supplier/critical contractor<br><br><strong>NCEMA Business Continuity Obligations:</strong><br>• Disaster Recovery Plan (DRP) with semi-annual testing<br>• Business Continuity Plan (BCP) with annual tabletop exercises<br>• Geographically diverse data backups with encryption<br>• RTO &lt;4 hours for critical systems, &lt;8 hours for non-critical<br>• Third-party risk management and vendor continuity contracts<br><br><strong>How to Determine Your Classification:</strong> Contact ISECURION for a regulatory classification assessment (typically 2-3 hours) to determine if you're NCEMA-classified and what obligations apply.<br><br><strong>Cost of Non-Compliance:</strong> Beyond regulatory penalties, loss of government contracts, reputational damage, inability to operate.",
  },
  {
    question:
      "My organization operates under multiple UAE frameworks (e.g., PDPL + DESC ISR + ADHICS). How do I coordinate compliance?",
    answer:
      "<strong>The Multi-Framework Reality:</strong> Most UAE organizations sit under 2-4 overlapping frameworks simultaneously. A single incident can trigger DIFFERENT reporting obligations on DIFFERENT TIMELINES.<br><br><strong>Example: Healthcare Provider in Abu Dhabi</strong><br>• ADHICS (immediate) - patient care disruption<br>• PDPL (72 hours) - personal data breach notification<br>• UAE IA (6 hours) - if NCEMA-classified critical infrastructure<br>• Business continuity (ongoing) - NCEMA resilience requirements<br><br><strong>Best Practice Approach:</strong><br>1. Build ISO 27001 ISMS as shared foundation (satisfies 70%+ of each framework)<br>2. Layer UAE-specific controls (data residency, asset registers, incident reporting timelines)<br>3. Create unified compliance dashboard tracking evidence against all frameworks<br>4. Develop incident response procedures addressing concurrent reporting obligations<br><br><strong>ISECURION Multi-Framework Service:</strong> We audit across all applicable frameworks simultaneously, create unified evidence mapping, and prepare compliance packages addressing overlaps efficiently - reducing duplicate audit effort.",
  },
  {
    question:
      "What cyber insurance coverage should we carry given UAE incident reporting obligations?",
    answer:
      "<strong>Essential Coverage for UAE Organizations:</strong><br>• <strong>Incident Response &amp; Forensics:</strong> Covers DFIR costs, often includes retainer for rapid deployment<br>• <strong>Breach Notification:</strong> Covers costs of notifying affected individuals, regulatory defense<br>• <strong>Ransomware Negotiation &amp; Recovery:</strong> Covers threat actor engagement, decryption validation, clean-room recovery<br>• <strong>Business Interruption:</strong> Covers lost revenue during incident recovery<br>• <strong>Cyber Extortion/Negotiation:</strong> Covers negotiation services, threat actor engagement<br>• <strong>Regulatory Fines &amp; Penalties:</strong> Limited coverage available depending on policy<br><br><strong>UAE-Specific Consideration:</strong> Many cyber insurers offer <strong>pre-approved incident response providers</strong> - if ISECURION is pre-approved by your insurer, claims processing is faster and you may get better rates.<br><br><strong>Alignment:</strong> Discuss your incident response procedures with your insurer to ensure coverage alignment and policy compliance.",
  },
  {
    question:
      "How should I structure my incident response team to meet UAE timelines?",
    answer:
      "<strong>Challenge:</strong> UAE 6-hour and 72-hour timelines demand 24/7 coverage - most organizations can't maintain full in-house IR teams.<br><br><strong>Common Approaches:</strong><br>• <strong>Full In-House:</strong> 24/7 SOC + dedicated IR team. Expensive, complex to staff<br>• <strong>Managed SOC + On-Call IR:</strong> MSSP handles 24/7 monitoring, internal on-call IR lead. Most practical approach for most organizations<br>• <strong>Hybrid:</strong> In-house day-time team + MSSP night coverage + external IR retainer. Balanced approach<br>• <strong>Incident Retainer:</strong> No dedicated team; external IR firm on retainer for emergencies. Only viable if low-risk profile<br><br><strong>Recommended for Critical Infrastructure:</strong> Managed SOC (24/7 detection) + on-call CISO/IR lead + vCISO advisory. This structure allows rapid escalation while minimizing in-house overhead.<br><br><strong>ISECURION Offering:</strong> Managed SOC (&lt;15-minute SLA) + vCISO retainer + incident response retainer - covers 24/7 detection, leadership coordination, and emergency response all through single partner.",
  },
  {
    question:
      "How long does a VAPT engagement typically take and what is involved?",
    answer:
      "<strong>Timeline Depends on Scope:</strong><br>• Single web application: 5-7 business days<br>• Mobile app (iOS + Android): 3-5 business days<br>• Mid-size enterprise (network + apps): 2-3 weeks<br>• Large multi-system (IA/ISR compliance): 4-6 weeks<br>• Full red team (APT simulation): 3-4 weeks<br><br><strong>What's Included:</strong><br>• Scoping &amp; reconnaissance<br>• Vulnerability discovery (automated + manual)<br>• Exploitation &amp; business impact assessment<br>• Detailed technical findings report<br>• Executive summary with risk rankings<br>• Remediation guidance with timelines<br>• Retesting of remediated vulnerabilities (typically 1-2 weeks post-remediation)<br><br><strong>ISECURION Advantage:</strong> We provide regulator-ready reporting formatted for UAE frameworks (UAE IA, DESC ISR, ADHICS, etc.) and coordinate follow-up retesting to verify remediation effectiveness.",
  },
  {
    question:
      "Can ISO 27001 certification alone satisfy my UAE regulatory requirements?",
    answer:
      "<strong>Short Answer: No, but it's a strong foundation.</strong><br><br><strong>What ISO 27001 Covers:</strong> 114 security controls covering access management, encryption, asset management, incident response, business continuity - roughly 70-80% of what's needed for UAE IA, DESC ISR, ADHICS.<br><br><strong>What It Doesn't Cover:</strong><br>• UAE-specific data residency requirements<br>• 6-hour incident reporting workflows<br>• PDPL breach notification procedures<br>• NCEMA business continuity testing<br>• Critical infrastructure specific obligations<br>• Sector-specific requirements (CBUAE, ADHICS nuances)<br><br><strong>Best Strategy:</strong> Pursue ISO 27001 certification as ISMS foundation, then add UAE-specific evidence layers for data residency, asset registers, incident reporting timelines, and sector-specific controls.<br><br><strong>Timeline:</strong> ISO 27001 certification typically takes 3-4 months depending on organization size. Additional UAE-specific compliance audit typically adds another 2 weeks.",
  },
  {
    question:
      "What penalties apply for cybersecurity non-compliance in the UAE and how severe are regulators getting?",
    answer:
      "<strong>Penalty Ranges by Framework:</strong><br>• <strong>General Cybersecurity Non-Compliance:</strong> AED 100,000 to AED 3,000,000<br>• <strong>PDPL Violations:</strong> Up to AED 5,000,000 per violation (recent enforcement shows active investigation)<br>• <strong>Critical Infrastructure Late Incident Report:</strong> AED 5+ million + license suspension + criminal investigation<br>• <strong>ADHICS Non-Compliance:</strong> License suspension + AED 3 million + criminal investigation<br>• <strong>CBUAE Violations:</strong> Supervisory enforcement action, reduced regulatory tolerance<br><br><strong>Enforcement Reality 2025-2026:</strong> UAE regulators have shifted from guidance to enforcement. Recent cases show:<br>• PDPL authority actively investigating late breach notifications<br>• NCEMA conducting critical infrastructure audits<br>• Banking sector expects enhanced monitoring post-CBUAE review<br>• Healthcare (ADHICS) enforcement becoming more stringent<br><br><strong>Beyond Financial Penalties:</strong> Reputational damage, loss of government contracts, inability to serve regulated sectors, potential personal liability for board members/C-suite in serious cases.<br><br><strong>Bottom Line:</strong> Compliance is no longer optional - it's a competitive necessity and risk mitigation imperative.",
  },
  {
    question: "Do you provide VAPT services across all seven emirates?",
    answer:
      "<strong>Yes - Full Emirates Coverage:</strong> ISECURION delivers VAPT and compliance services across Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain, plus DIFC and ADGM.<br><br><strong>Engagement Model:</strong><br>• <strong>Remote Testing:</strong> Web apps, APIs, cloud infrastructure - conducted remotely<br>• <strong>Onsite Testing:</strong> Network, wireless, OT systems, physical security - requires local presence<br>• <strong>Hybrid Approach:</strong> Combination of remote + onsite typically required for comprehensive enterprise assessment<br><br><strong>Local Expertise:</strong> Each emirate has distinct regulatory emphasis (Dubai: DESC ISR + DIFC, Abu Dhabi: ADHICS + CBUAE, etc.) - we tailor scope and reporting to emirate-specific expectations.<br><br><strong>Timeline:</strong> For pan-UAE engagements, plan 4-8 weeks for multi-emirate coverage including travel and coordination.",
  },
  {
    question:
      "Why should we choose ISECURION as our UAE cybersecurity partner versus other vendors?",
    answer:
      "<strong>ISECURION Differentiators:</strong><br>• <strong>Deep UAE Expertise:</strong> 500+ completed VAPT/compliance engagements, hands-on familiarity with all 7 UAE frameworks<br>• <strong>Multi-Framework Integration:</strong> We audit against overlapping frameworks simultaneously, creating unified compliance evidence<br>• <strong>Incident Response Capability:</strong> In-house DFIR, managed SOC, breach notification - not just outsourcing to third parties<br>• <strong>Regulatory Liaison:</strong> Direct experience with DESC ISR, ADHICS, CBUAE, PDPL, NCEMA authorities<br>• <strong>Pan-GCC Delivery:</strong> Established presence across UAE, Saudi Arabia, Bahrain, Kuwait<br>• <strong>Regulator-Ready Reporting:</strong> Audit evidence formatted for regulatory submission, not generic templates<br>• <strong>Retesting &amp; Remediation Support:</strong> Free retesting after remediation, ongoing advisory to build security maturity<br><br><strong>What We're NOT:</strong> We're not a compliance checkbox vendor - we focus on genuine risk reduction alongside regulatory alignment. Our goal is helping you build lasting security, not just passing audits.",
  },
];

function VaptCybersecurityComplianceUae() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const { success, failure } = useFormRedirect();
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ mode: "onChange" });

  const submit = async (data: ContactFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }
    setLoading(true);
    try {
      const response = await cyberSecurityVaptServicesBangalore({
        ...data,
        turnstileToken,
      });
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
    <div className="bg-[#060D1B]">
      {/* hero section  */}
      <section
        className="py-16 bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundimage.src})` }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 ">
          <InsightBreadcrumb currentPage="UAE VAPT, Compliance & Incident Response" />
          <div className="flex flex-col lg:flex-row items-start gap-10 sm:gap-15 mt-5">
            {/* left side  */}
            <div className="w-full flex-1 space-y-4">
              <h1 className="text-[#FFFFFF]">
                From Prevention to Response: Complete Security Maturity for UAE
                Organizations
              </h1>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION delivers the complete cybersecurity value chain - from
                vulnerability assessment and penetration testing through
                compliance audits and managed security operations, to rapid
                incident response and coordinated breach notification aligned to
                UAE's escalating 2026 regulatory requirements.
              </p>
              <div className="mt-8">
                <h3 className="text-base sm:text-lg font-bold text-[#FFFFFF]">
                  What This Comprehensive Guide Covers:
                </h3>
                <ul className="flex flex-col gap-2 mt-2">
                  {guideCovers.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-normal leading-relaxed text-[#D1D1D1] sm:text-base"
                    >
                      <Icon
                        icon="bi:check-circle-fill"
                        className="mt-1 h-4 w-4 shrink-0 text-[#A3D44A]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {/* right side  */}
            <div className="w-full flex-1 px-4 sm:px-8 py-6 rounded-3xl bg-[#202123]">
              <h3 className="text-base md:text-lg font-semibold text-[#FFFFFF]">
                Get a Free VAPT Consultation
              </h3>
              <p className="text-sm sm:text-base font-medium mt-3 text-[#D9D9D9]">
                Talk to our Bangalore security team. Response within 1 business
                day.
              </p>
              <div className="mt-4">
                <form
                  action=""
                  className="space-y-4"
                  onSubmit={handleSubmit(submit)}
                >
                  <div className="flex flex-col md:flex-row gap-3">
                    <div className="flex flex-col gap-1.5 w-full">
                      <label htmlFor="email" className="text-sm text-[#FEFEFE]">
                        Work Email <span className="text-[#E42F23]">*</span>
                      </label>

                      <input
                        id="email"
                        type="email"
                        placeholder="youremail@gmail.com"
                        {...register("email", {
                          required: "Work email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email address",
                          },
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border ${
                          errors.email ? "border-red-500" : "border-[#262D3D]"
                        }`}
                      />

                      {errors.email && (
                        <p className="text-xs font-normal text-red-500">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col gap-1.5 w-full">
                      <label htmlFor="" className="text-sm text-[#FEFEFE]">
                        Company Name <span className="text-[#E42F23]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Company name"
                        {...register("companyname", {
                          required: "Company name is required",
                          pattern: {
                            value: /^[a-zA-Z0-9\s&.,'-]+$/,
                            message: "Please enter a valid company name",
                          },
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D] ${errors.companyname ? "border border-red-500" : ""}`}
                      />
                      {errors.companyname && (
                        <p className="text-xs font-normal text-red-500">
                          {errors.companyname.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row  gap-3">
                    <div className="flex flex-col gap-1.5 w-full">
                      <label htmlFor="" className="text-sm text-[#FEFEFE]">
                        Phone / WhatsApp number{" "}
                        <span className="text-[#E42F23]">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="+91..."
                        {...register("phoneNumber", {
                          required: "Phone Number is required",
                          pattern: {
                            value: /^[0-9]+$/,
                            message: "Only numbers are allowed",
                          },
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D] ${errors.phoneNumber ? "border border-red-500" : ""}`}
                      />
                      {errors.phoneNumber && (
                        <p className="text-xs font-normal text-red-500">
                          {errors.phoneNumber.message}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col gap-1.5 w-full">
                      <label htmlFor="scope" className="text-sm text-[#FEFEFE]">
                        Select your primary need{" "}
                        <span className="text-[#E42F23]">*</span>
                      </label>

                      <select
                        id="scope"
                        name="scope"
                        {...register("need", {
                          required: "Please select your need",
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none bg-[#0A0303] border border-[#262D3D] text-[#D1D1D1] ${errors.need ? "border border-red-500" : ""}`}
                        defaultValue=""
                      >
                        <option value="">Select your need </option>
                        <option>VAPT (Web / Mobile / API / Network)</option>
                        <option>Web Application Penetration Testing</option>
                        <option>Mobile App Penetration Testing</option>
                        <option>Network Penetration Testing</option>
                        <option>API Security Testing</option>
                        <option>Cloud Security Assessment</option>
                        <option>Red Team Assessment</option>
                        <option>IoT Security Testing</option>
                        <option>DevSecOps Services</option>
                        <option>SOC 2 Compliance</option>
                        <option>ISO 27001 Audit</option>
                        <option>DPDP Act Compliance</option>
                        <option>RBI / SEBI / UIDAI Audit</option>
                        <option>PCI DSS Compliance</option>
                        <option>Managed SOC Services</option>
                        <option>Incident Response Services</option>
                        <option>vCISO Services</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 w-full">
                    <label
                      htmlFor="location"
                      className="text-sm text-[#FEFEFE]"
                    >
                      Your Kolkata area / office location{" "}
                      <span className="text-[#E42F23]">*</span>
                    </label>

                    <select
                      id="location"
                      {...register("area", {
                        required: "Please select your Kolkata area",
                      })}
                      defaultValue=""
                      className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none bg-[#0A0303] border text-[#D1D1D1] ${
                        errors.area ? "border-red-500" : "border-[#262D3D]"
                      }`}
                    >
                      <option value="">
                        Your Kolkata area / office location
                      </option>
                      <option>Sector V / Salt Lake</option>
                      <option>Dalhousie / BBD Bagh</option>
                      <option>Rajarhat / New Town</option>
                      <option>Park Street / Camac Street</option>
                      <option>Esplanade / Chowringhee</option>
                      <option>EM Bypass / Kasba</option>
                      <option>Howrah</option>
                      <option>Other Kolkata location</option>
                    </select>

                    {errors.area && (
                      <p className="text-xs text-red-500">
                        {errors.area.message}
                      </p>
                    )}
                  </div>
                  <div className="w-full min-w-0 overflow-hidden">
                    <div className="w-full max-w-full overflow-hidden">
                      <Turnstile
                        ref={turnstileRef}
                        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                        onSuccess={(token) => setTurnstileToken(token)}
                        onExpire={() => setTurnstileToken("")}
                        onError={() => setTurnstileToken("")}
                      />
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <input
                      id="consent"
                      type="checkbox"
                      {...register("consent", {
                        required:
                          "Please accept the Terms of Use and Privacy Policy",
                      })}
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4] ${
                        errors.consent
                          ? "outline outline-1 outline-[#EF5555]"
                          : ""
                      }`}
                    />
                    <div>
                      <label
                        htmlFor="consent"
                        className="text-[10px] leading-[10px] text-[#AEB7C7] sm:text-[11px] 2xl:text-[12px]"
                      >
                        By clicking submit below, you agree to our Terms of Use
                        and Privacy Policy. Additionally, you consent to allow
                        ISECURION Technology & Consulting Pvt. Ltd. to store and
                        process the personal information submitted above to
                        provide you the content requested.
                      </label>
                      {errors.consent && (
                        <p className="mt-1 text-[11px] text-[#EF5555]">
                          {errors.consent.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={`mt-8 flex px-10 py-4 w-full items-center justify-center rounded-[7px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    {loading ? "Submitting..." : "Get Free VAPT Consultation"}{" "}
                    {""}
                    <span className="ml-1.5 text-[18px] leading-none">
                      <Icon icon="mdi:arrow-right" />
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* stats  */}
      <section className="py-2 border-t border-b border-[#13304F] bg-[#08152899] mt-4">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {statsStrip.map((stat, index) => (
              <AnimatedCard delay={index * 0.15} key={stat.value}>
                <p className={`text-3xl font-medium sm:text-4xl ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="mt-2 max-w-[200px] text-xs font-normal leading-relaxed text-[#B1B2B4] sm:text-sm">
                  {stat.label}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Understanding VAPT: Vulnerability Assessment & Penetration Testing Services in the UAE  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4 ">
            <h2 className="max-w-3xl text-[#FEFEFE]">
              Understanding VAPT: Vulnerability Assessment & Penetration Testing
              Services in the UAE
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              VAPT (Vulnerability Assessment and Penetration Testing) combines
              automated scanning with manual security testing to identify
              real-world exploitable weaknesses before attackers do. In the UAE
              regulatory environment, VAPT has become mandatory for
              organizations subject to UAE IA, DESC ISR, ADHICS, CBUAE, PDPL,
              DIFC, and ADGM frameworks - and is frequently a prerequisite for
              government contracts, financial-sector licenses, and critical
              infrastructure designation.
            </p>
          </div>
        </div>
      </section>
      {/* What is a Vulnerability Assessment?  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">
              What is a Vulnerability Assessment?
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              A vulnerability assessment uses automated tools to comprehensively
              scan systems, applications, networks and infrastructure for known
              security flaws. It produces an inventory of weaknesses with
              severity ratings (critical, high, medium, low) and remediation
              guidance. Vulnerability assessments typically cover:
            </p>
          </div>
          <div>
            <ul className="flex flex-col mt-5">
              {scanningTypes.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 border-b border-[#D1D1D124] py-3 text-sm font-normal leading-relaxed text-[#D1D1D1] last:border-b-0 sm:text-base"
                >
                  <Icon
                    icon="bi:check-circle-fill"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#3FA66B]"
                  />
                  <span>
                    <strong className="font-semibold text-white">
                      {item.label}
                    </strong>{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 rounded-[10px] p-5 bg-[#081B2A] border-l-4 border-[#0FEADB]">
            <p className="text-sm sm:text-base font-normal text-[#D1D1D1]">
              <span className="flex items-center gap-3 font-semibold text-[#0FEADB]">
                <Icon
                  icon="ant-design:bulb-filled"
                  className="text-[#0FEADB]"
                />
                Why Automated Scanning Alone Isn't Enough
              </span>
              Automated vulnerability scanners are effective at finding known
              vulnerabilities, but they miss context-dependent flaws, business
              logic flaws, and the compound impact of multiple low-severity
              issues chained together. This is where penetration testing comes
              in - security professionals manually test the application against
              sophisticated attack scenarios that scanners can't detect.
            </p>
          </div>
        </div>
      </section>
      {/* What is Penetration Testing?  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">What is Penetration Testing?</h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Penetration testing (pen testing) involves professional ethical
              hackers simulating real-world attacks against your systems with
              your explicit permission. Unlike vulnerability assessment which
              identifies flaws, penetration testing demonstrates actual
              exploitability - showing exactly what an attacker could accomplish
              if they successfully exploited a weakness.
            </p>
          </div>
          <div className="mt-10">
            <p className="mb-2 text-sm font-normal text-[#D1D1D1] sm:text-base">
              {pentestMethodologies.intro}
            </p>

            <ul className="flex flex-col">
              {pentestMethodologies.items.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 border-b border-[#D1D1D124] py-3 text-sm font-normal leading-relaxed text-[#D1D1D1] last:border-b-0 sm:text-base"
                >
                  <Icon
                    icon="bi:check-circle-fill"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#3FA66B]"
                  />
                  <span>
                    <strong className="font-semibold text-white">
                      {item.label}
                    </strong>{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {/* VAPT Service Types Available Through ISECURION  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-2xl text-[#FEFEFE]">
              VAPT Service Types Available Through ISECURION
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              ISECURION delivers specialized penetration testing across multiple
              technology domains:
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {vaptServiceTypes.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-xl border-t-4 border-t-[#0B5ED7] bg-[#0E1623] p-6"
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <Icon
                    icon={item.icon}
                    className="h-4 w-4 shrink-0 text-[#006AFF]"
                  />
                  <h3 className="text-base font-semibold text-[#006AFF] sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* UAE Cybersecurity Regulatory Frameworks Explained  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-4">
          <h2 className="text-[#FEFEFE]">
            UAE Cybersecurity Regulatory Frameworks Explained
          </h2>
          <p className="sectionDescription text-[#D1D1D1]">
            UAE organizations typically operate under 2-4 overlapping regulatory
            frameworks simultaneously. Understanding which frameworks apply to
            your business is critical for scoping compliant security testing and
            compliance audits. Most organizations benefit from building a
            unified ISO 27001-based ISMS as the shared control foundation, then
            layering UAE-specific evidence for data residency, asset registers,
            breach reporting, and critical infrastructure obligations.
          </p>
        </div>
      </section>
      {/* The 7 Primary UAE Cybersecurity & Data Protection Frameworks  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <h2 className="max-w-2xl text-[#FEFEFE]">
            The 7 Primary UAE Cybersecurity &amp; Data Protection Frameworks
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {uaeFrameworks.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-xl border-t-4 border-t-[#006AFF] bg-[#0E1623] p-6"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <Icon
                    icon={item.icon}
                    className="h-4 w-4 shrink-0 text-[#006AFF]"
                  />
                  <h3 className="text-base font-semibold text-[#006AFF] sm:text-lg">
                    {item.title}
                  </h3>
                </div>

                <div className="flex flex-col gap-4">
                  {item.fields.map((field) => (
                    <p
                      key={field.label}
                      className="text-sm font-normal leading-relaxed text-[#D1D1D1]"
                    >
                      <strong className="font-semibold text-[#D1D1D1]">
                        {field.label}
                      </strong>{" "}
                      {field.text}
                    </p>
                  ))}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Framework Comparison Matrix  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">Framework Comparison Matrix</h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Use this table to understand which frameworks apply to your
              organization and key compliance obligations:
            </p>
          </div>

          {/* Desktop / tablet: table */}
          <div className="mt-10 hidden overflow-hidden rounded-xl md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr>
                  {frameworkMatrixColumns.map((col) => (
                    <th
                      key={col.key}
                      className="bg-gradient-to-r from-[#0052CC] to-[#00BFA5] px-4 py-4 font-semibold text-white"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {frameworkMatrixRows.map((row) => (
                  <tr
                    key={row.framework}
                    className="border-b border-[#D1D1D124] align-top"
                  >
                    <td className="px-4 py-4 font-semibold text-white">
                      {row.framework}
                    </td>
                    <td className="px-4 py-4 text-[#D1D1D1]">
                      {row.appliesTo}
                    </td>
                    <td className="px-4 py-4 text-[#D1D1D1]">
                      {row.reporting}
                    </td>
                    <td className="px-4 py-4 text-[#D1D1D1]">{row.vapt}</td>
                    <td className="px-4 py-4 text-[#D1D1D1]">{row.penalty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: cards */}
          <div className="mt-10 flex flex-col gap-4 md:hidden">
            {frameworkMatrixRows.map((row, index) => (
              <AnimatedCard
                key={row.framework}
                delay={index * 0.15}
                className="overflow-hidden rounded-lg border border-[#D1D1D124] bg-[#060D1B]"
              >
                <h3 className="bg-gradient-to-r from-[#0D6EFD] to-[#0FB5C2] px-4 py-3 text-sm font-semibold text-white">
                  {row.framework}
                </h3>
                <dl className="divide-y divide-[#D1D1D124]">
                  {frameworkMatrixColumns.slice(1).map((col) => (
                    <div key={col.key} className="px-4 py-3">
                      <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#0FEADB]">
                        {col.label}
                      </dt>
                      <dd className="text-sm text-[#D1D1D1]">{row[col.key]}</dd>
                    </div>
                  ))}
                </dl>
              </AnimatedCard>
            ))}
          </div>

          <div className="mt-8 p-5 flex items-center gap-4 rounded-[10px] bg-[#FBBF2412] border-l-4 border-[#C8912A]">
            <span>
              <Icon
                icon="bi:exclamation-triangle-fill"
                className="text-[#FBBF24]"
              />
            </span>
            <p className="text-sm sm:text-base font-normal text-[#D1D1D1]">
              <span className="font-semibold">Multi-Framework Reality:</span> A
              healthcare provider operating in Abu Dhabi likely answers to
              ADHICS (healthcare regulation), PDPL (personal data), UAE IA
              (critical infrastructure), NCEMA (business continuity), and
              possibly DIFC if they process international patient data. A single
              incident may trigger simultaneous reporting obligations on
              DIFFERENT TIMELINES - immediate ADHICS notification, parallel PDPL
              72-hour notification, and 6-hour UAE IA reporting if the facility
              is critical infrastructure. ISECURION's incident response planning
              accounts for this complexity from day one.
            </p>
          </div>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-3xl text-[#FEFEFE]">
              UAE Mandatory Incident Reporting Timelines: The 6-Hour Critical
              Infrastructure Deadline
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              The UAE Cybersecurity Council has implemented a mandatory incident
              reporting regime where critical infrastructure operators must
              notify authorities of confirmed security incidents within just 6
              hours of discovery - a timeline that many organizations cannot
              currently meet. Understanding which incidents trigger which
              reporting obligations, and preparing in advance, is now
              business-critical.
            </p>
          </div>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-3xl text-[#FEFEFE]">
              {reportingTimeline.heading}
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              {reportingTimeline.intro}
            </p>
          </div>

          <ul className="mt-8 flex flex-col">
            {reportingTimeline.items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 border-b border-[#D1D1D124] py-3 text-sm font-normal text-[#D1D1D1] last:border-b-0 sm:text-base"
              >
                <Icon
                  icon="bi:check-circle-fill"
                  className="h-5 w-5 shrink-0 text-[#3FA66B]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="sectionDescription mt-10 text-[#D1D1D1]">
            The 6-hour timeline is{" "}
            <strong className="font-semibold text-white">
              from initial discovery
            </strong>
            , not from confirmation of severity - meaning you must have
            automated threat detection systems capable of identifying incidents
            within minutes, not hours.
          </p>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <h2 className="max-w-2xl text-[#FEFEFE]">
            Complete Incident Reporting Timeline Reference
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {incidentReporting.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-xl border-l-2 border-[#FFFFFF] bg-[#0E1623] p-6"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <Icon
                    icon={item.icon}
                    className={`h-4 w-4 shrink-0 ${item.color}`}
                  />
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-white sm:text-sm">
                    {item.title}
                  </h3>
                </div>

                <div className="flex flex-col gap-2.5">
                  {item.fields.map((field) => (
                    <p
                      key={field.label}
                      className="text-xs font-normal leading-relaxed text-[#D1D1D1] sm:text-sm"
                    >
                      <strong className="font-semibold text-white">
                        {field.label}
                      </strong>{" "}
                      {field.text}
                    </p>
                  ))}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className=" text-[#FEFEFE]">
              Parallel Reporting Obligations: The Real Complexity
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              A single incident often triggers simultaneous, not sequential,
              reporting obligations on different timelines. For example:
            </p>
          </div>

          <AnimatedCard className="mt-10 rounded-xl border-l-4 border-l-[#0B5ED7] bg-[#090B21] p-5 sm:p-6">
            <h3 className="mb-4 text-base font-semibold text-white sm:text-lg">
              {parallelTitle}
            </h3>

            <ul className="flex flex-col">
              {parallelItems.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 border-b border-[#D1D1D124] py-3 text-sm font-normal leading-relaxed text-[#D1D1D1] last:border-b-0"
                >
                  <Icon
                    icon="bi:check-circle-fill"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#3FA66B]"
                  />
                  <span>
                    <strong className="font-semibold text-white">
                      {item.label}
                    </strong>{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-sm font-normal leading-relaxed text-[#D1D1D1]">
              <strong className="font-semibold text-white">
                Total Regulatory Notifications Required:
              </strong>{" "}
              3-4 separate agencies on overlapping but distinct timelines.
              ISECURION's incident response programme builds in parallel
              notification workflows to ensure none of these deadlines are
              missed.
            </p>
          </AnimatedCard>
        </div>
      </section>
      {/* Critical Infrastructure Designation & NCEMA Business Continuity Obligations  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-4">
          <h2 className="max-w-4xl text-[#FEFEFE]">
            Critical Infrastructure Designation & NCEMA Business Continuity
            Obligations
          </h2>
          <p className="sectionDescription text-[#D1D1D1]">
            The National Crisis and Emergency Management Authority (NCEMA)
            classifies certain organizations as "critical infrastructure" -
            entities whose failure would directly threaten UAE national
            security, public safety, or economic stability. Critical
            infrastructure operators face mandatory incident reporting, business
            continuity testing, resilience planning, and continuous security
            monitoring requirements distinct from general cybersecurity
            compliance.
          </p>
        </div>
      </section>
      {/* What Makes an Organization "Critical Infrastructure"?  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-2xl text-[#FEFEFE]">
                What Makes an Organization &quot;Critical Infrastructure&quot;?
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                You are classified as critical infrastructure if any of the
                following apply:
              </p>
            </div>
          </Animation>

          <Animation>
            <ul className="mt-8 flex flex-col">
              {criticalInfraCriteria.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-[#D1D1D124] py-3 text-sm font-normal leading-relaxed text-[#D1D1D1] last:border-b-0 sm:text-base"
                >
                  <Icon
                    icon="bi:check-circle-fill"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#3FA66B]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Animation>
        </div>
      </section>
      {/* NCEMA Business Continuity Requirements for Critical Infrastructure  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                NCEMA Business Continuity Requirements for Critical
                Infrastructure
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                If you are classified as critical infrastructure, you must
                implement and maintain:
              </p>
            </div>
          </Animation>

          {/* Desktop / tablet: table */}
          <Animation>
            <div className="mt-10 hidden overflow-hidden rounded-xl md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr>
                    {continuityColumns.map((col) => (
                      <th
                        key={col.key}
                        className="bg-gradient-to-r from-[#0D6EFD] to-[#0FB5A8] px-4 py-4 font-semibold text-white"
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {continuityRows.map((row) => (
                    <tr
                      key={row.requirement}
                      className="border-b border-[#D1D1D124] align-middle"
                    >
                      <td className="px-4 py-4 font-semibold text-white">
                        {row.requirement}
                      </td>
                      <td className="px-4 py-4 leading-relaxed text-[#D1D1D1]">
                        {row.description}
                      </td>
                      <td className="px-4 py-4 leading-relaxed text-[#D1D1D1]">
                        {row.testing}
                      </td>
                      <td className="px-4 py-4 leading-relaxed text-[#D1D1D1]">
                        {row.targets}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Animation>

          {/* Mobile: cards */}
          <div className="mt-10 flex flex-col gap-4 md:hidden">
            {continuityRows.map((row, index) => (
              <AnimatedCard
                key={row.requirement}
                delay={index * 0.15}
                className="overflow-hidden rounded-lg border border-[#D1D1D124] bg-[#060D1B]"
              >
                <h3 className="bg-gradient-to-r from-[#0D6EFD] to-[#0FB5A8] px-4 py-3 text-sm font-semibold text-white">
                  {row.requirement}
                </h3>
                <dl className="divide-y divide-[#D1D1D124]">
                  {continuityColumns.slice(1).map((col) => (
                    <div key={col.key} className="px-4 py-3">
                      <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#0FEADB]">
                        {col.label}
                      </dt>
                      <dd className="text-sm text-[#D1D1D1]">{row[col.key]}</dd>
                    </div>
                  ))}
                </dl>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Critical Infrastructure Designation Across Sectors  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Critical Infrastructure Designation Across Sectors
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Here are the sectors most frequently designated as critical
                infrastructure in the UAE:
              </p>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {criticalSectors.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-xl border-t-4 border-t-[#0B5ED7] bg-[#0A1020] p-6"
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <Icon
                    icon={item.icon}
                    className="h-4 w-4 shrink-0 text-[#0D6EFD]"
                  />
                  <h3 className="text-base font-semibold text-[#0D6EFD] sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Emergency Incident Response & Breach Notification Services  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-2xl text-[#FEFEFE]">
                Emergency Incident Response &amp; Breach Notification Services
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                When a security incident occurs, your organization needs rapid,
                coordinated response combining technical containment, forensic
                investigation, regulatory notification, and business continuity
                activation. ISECURION provides 24/7 emergency incident response
                with &lt;15-minute critical incident SLA, DFIR expertise, and
                integrated breach notification support aligned to UAE&apos;s
                6-hour and 72-hour regulatory timelines.
              </p>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {incidentServices.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-xl border-t-4 border-t-[#0B5ED7] bg-[#0A1020] p-6"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <Icon
                    icon={item.icon}
                    className={`h-4 w-4 shrink-0 ${item.color}`}
                  />
                  <h3 className="text-base font-semibold text-[#0D6EFD] sm:text-lg">
                    {item.title}
                  </h3>
                </div>

                <div className="flex flex-col gap-2">
                  {item.fields.map((field) => (
                    <p
                      key={field.label}
                      className="text-xs font-normal leading-relaxed text-[#D1D1D1] sm:text-sm"
                    >
                      <strong className="font-semibold text-white">
                        {field.label}
                      </strong>{" "}
                      {field.text}
                    </p>
                  ))}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-2xl text-[#FEFEFE]">
                Managed SOC Services: 24/7 Threat Detection &amp; Response
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Beyond emergency response, ISECURION offers managed Security
                Operations Center (SOC) services providing continuous
                monitoring, automated threat detection, and rapid incident
                escalation to meet UAE&apos;s 6-hour critical infrastructure
                reporting timeline.
              </p>
            </div>
          </Animation>

          {/* Desktop / tablet: table */}
          <div className="mt-10 hidden overflow-hidden rounded-xl md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr>
                  {socColumns.map((col) => (
                    <th
                      key={col.key}
                      className="bg-gradient-to-r from-[#0D6EFD] to-[#0FB5A8] px-4 py-4 font-semibold text-white"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {socRows.map((row) => (
                  <tr
                    key={row.level}
                    className="border-b border-[#D1D1D124] align-middle"
                  >
                    <td className="px-4 py-4 font-semibold text-white">
                      {row.level}
                    </td>
                    <td className="px-4 py-4 leading-relaxed text-[#D1D1D1]">
                      {row.detection}
                    </td>
                    <td className="px-4 py-4 leading-relaxed text-[#D1D1D1]">
                      {row.sla}
                    </td>
                    <td className="px-4 py-4 leading-relaxed text-[#D1D1D1]">
                      {row.idealFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: cards */}
          <div className="mt-10 flex flex-col gap-4 md:hidden">
            {socRows.map((row, index) => (
              <AnimatedCard
                key={row.level}
                delay={index * 0.15}
                className="overflow-hidden rounded-lg border border-[#D1D1D124] bg-[#060D1B]"
              >
                <h3 className="bg-gradient-to-r from-[#0D6EFD] to-[#0FB5A8] px-4 py-3 text-sm font-semibold text-white">
                  {row.level}
                </h3>
                <dl className="divide-y divide-[#D1D1D124]">
                  {socColumns.slice(1).map((col) => (
                    <div key={col.key} className="px-4 py-3">
                      <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#0FEADB]">
                        {col.label}
                      </dt>
                      <dd className="text-sm text-[#D1D1D1]">{row[col.key]}</dd>
                    </div>
                  ))}
                </dl>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-2xl text-[#FEFEFE]">
              Compliance Audit &amp; Certification Services
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Compliance audits assess your organization&apos;s alignment
              against specific regulatory frameworks, identify control gaps, and
              provide remediation guidance. ISECURION conducts compliance audits
              against all major UAE frameworks plus international standards (ISO
              27001, SOC 2, DPDP Act) with evidence mapping across overlapping
              requirements to reduce duplicate audit effort.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {complianceAudits.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-xl border-t-4 border-t-[#0B5ED7] bg-[#0A1020] p-6"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <Icon
                    icon={item.icon}
                    className="h-4 w-4 shrink-0 text-[#0D6EFD]"
                  />
                  <h3 className="text-base font-semibold text-[#0D6EFD] sm:text-lg">
                    {item.title}
                  </h3>
                </div>

                <div className="flex flex-col gap-2">
                  {item.fields.map((field) => (
                    <p
                      key={field.label}
                      className="text-xs font-normal leading-relaxed text-[#D1D1D1] sm:text-sm"
                    >
                      <strong className="font-semibold text-white">
                        {field.label}
                      </strong>{" "}
                      {field.text}
                    </p>
                  ))}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Emirate-Wise VAPT & Compliance Services Across All Seven Emirates */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-2xl text-[#FEFEFE]">
              Emirate-Wise VAPT &amp; Compliance Services Across All Seven
              Emirates
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              ISECURION delivers comprehensive VAPT and compliance services
              across Dubai, Abu Dhabi, Sharjah, and the Northern Emirates
              (Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain), plus the
              independent DIFC and ADGM jurisdictions. Each emirate has distinct
              regulatory emphasis and industry composition - we tailor our
              approach accordingly.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-6">
            {emirateServices.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-xl border-l-4 border-l-[#0B5ED7] bg-[#0E1523] p-6 sm:p-8"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <Icon
                    icon="bi:geo-alt-fill"
                    className="h-4 w-4 shrink-0 text-[#0D6EFD]"
                  />
                  <h3 className="text-base font-semibold text-[#0D6EFD] sm:text-lg">
                    {item.title}
                  </h3>
                </div>

                <p className="mb-2 text-xs font-normal leading-relaxed text-[#D1D1D1] sm:text-sm">
                  <strong className="font-semibold text-white">
                    Regulatory Focus:
                  </strong>{" "}
                  {item.regulatory}
                </p>
                <p className="mb-5 text-xs font-normal leading-relaxed text-[#D1D1D1] sm:text-sm">
                  <strong className="font-semibold text-white">
                    Industry Focus:
                  </strong>{" "}
                  {item.industry}
                </p>

                <h4 className="mb-2 text-sm font-semibold text-white sm:text-base">
                  {item.servicesHeading}
                </h4>

                <ul className="flex flex-col">
                  {item.services.map((service) => (
                    <li
                      key={service.label}
                      className="flex items-start gap-3 border-b border-[#D1D1D124] py-2.5 text-xs font-normal leading-relaxed text-[#D1D1D1] last:border-b-0 sm:text-sm"
                    >
                      <Icon
                        icon="bi:check-circle-fill"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#3FA66B]"
                      />
                      <span>
                        <strong className="font-semibold text-white">
                          {service.label}
                        </strong>{" "}
                        {service.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-xs font-normal leading-relaxed text-[#D1D1D1] sm:text-sm">
                  {item.closing}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Roadmap: Building Security Maturity Across Prevention, Detection  Response  */}

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Implementation Roadmap: Building Security Maturity Across
                Prevention, Detection &amp; Response
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Moving from reactive incident response to proactive security
                maturity requires a phased implementation approach. Here&apos;s
                how ISECURION typically structures security transformation for
                UAE organizations:
              </p>
            </div>
          </Animation>

          <div className="mt-10 flex flex-col gap-8">
            {roadmapPhases.map((phase) => (
              <Animation key={phase.title}>
                <h3 className="mb-2 text-base font-semibold text-white sm:text-lg">
                  {phase.title}
                </h3>

                <ul className="flex flex-col">
                  {phase.items.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-start gap-3 border-b border-[#D1D1D124] py-2.5 text-xs font-normal leading-relaxed text-[#D1D1D1] last:border-b-0 sm:text-sm"
                    >
                      <Icon
                        icon="bi:check-circle-fill"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#3FA66B]"
                      />
                      <span>
                        <strong className="font-semibold tex-[#D1D1D1]">
                          {item.label}
                        </strong>{" "}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </Animation>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <h2 className="text-[#FEFEFE]">Typical Implementation Timeline</h2>

          {/* Desktop / tablet: table */}
          <div className="mt-10 hidden overflow-hidden rounded-xl md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr>
                  {timelineColumns.map((col) => (
                    <th
                      key={col.key}
                      className="bg-gradient-to-r from-[#0D6EFD] to-[#0FB5A8] px-4 py-4 font-semibold text-white"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timelineRows.map((row) => (
                  <tr
                    key={row.size}
                    className="border-b border-[#D1D1D124] align-middle"
                  >
                    <td className="px-4 py-4 text-[#D1D1D1]">{row.size}</td>
                    <td className="px-4 py-4 text-[#D1D1D1]">{row.total}</td>
                    <td className="px-4 py-4 text-[#D1D1D1]">{row.vapt}</td>
                    <td className="px-4 py-4 text-[#D1D1D1]">{row.audit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: cards */}
          <div className="mt-10 flex flex-col gap-4 md:hidden">
            {timelineRows.map((row, index) => (
              <AnimatedCard
                key={row.size}
                delay={index * 0.15}
                className="overflow-hidden rounded-lg border border-[#D1D1D124] bg-[#060D1B]"
              >
                <h3 className="bg-gradient-to-r from-[#0D6EFD] to-[#0FB5A8] px-4 py-3 text-sm font-semibold text-white">
                  {row.size}
                </h3>
                <dl className="divide-y divide-[#D1D1D124]">
                  {timelineColumns.slice(1).map((col) => (
                    <div key={col.key} className="px-4 py-3">
                      <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#0FEADB]">
                        {col.label}
                      </dt>
                      <dd className="text-sm text-[#D1D1D1]">{row[col.key]}</dd>
                    </div>
                  ))}
                </dl>
              </AnimatedCard>
            ))}
          </div>
          <div className="mt-8 rounded-[10px] p-5 bg-[#081B2A] border-l-4 border-[#0FEADB]">
            <p className="text-sm sm:text-base font-normal text-[#D1D1D1]">
              <span className="text-base sm:text-lg font-semibold text-[#0FEADB]">
                2026 Deadline Reality: Accelerated Implementation Required
              </span>{" "}
              <br />
              Organizations that haven't yet implemented 6-hour incident
              reporting readiness, NCEMA business continuity, or multi-framework
              compliance should plan for accelerated Phase 1-2 (rapid baseline
              assessment + playbook development) starting immediately. The
              typical 8-12 month timeline is ideal for mature organizations -
              newer ones may need 3-4 month fast-track with higher resource
              investment. Contact ISECURION for a tailored proposal and cost
              estimate specific to your organization's size and scope.
            </p>
          </div>
        </div>
      </section>
      <FAQSection
        variant="insight"
        // eyebrow="FAQ'S"
        title="Frequently Asked Questions: VAPT, Compliance & Incident Response in the UAE"
        faqs={faqs}
      />
      <InsightCTA
        heading="Is Your UAE Organization Ready for 2026's Cybersecurity Enforcement?"
        paragraph="From 6-hour incident reporting to multi-framework compliance - ISECURION helps you meet every regulatory requirement while genuinely reducing cyber risk."
        buttons={[
          {
            href: "/company/contact",
            content: (
              <>
                Get Your Free Security Assessment
                <Icon icon="ep:right" width={20} aria-hidden="true" />
              </>
            ),
          },
        ]}
      />
    </div>
  );
}

export default VaptCybersecurityComplianceUae;
