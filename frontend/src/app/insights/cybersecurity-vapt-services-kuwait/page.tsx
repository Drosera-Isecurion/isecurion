"use client";
import { useRef, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import InsightCTA from "../../../components/ui/InsightCTA";
import { contactForm, kuwaitVaptServices } from "../../../services/api/contact";
import FAQSection from "../../../components/sections/FAQSection";

interface KuwaitFormData {
  email: string;
  companyname: string;
  phonenumber: string;
  need: string;
  location: string;
  consent: boolean;
}

const needOptions = [
  "VAPT / Penetration Testing",
  "CITRA DPPR Compliance",
  "CBK CORF Compliance",
  "Cloud Computing Framework Compliance",
  "National Cybersecurity Framework Readiness",
  "ISO 27001 / SOC 2",
  "Managed SOC",
  "Incident Response / DFIR",
  "Other",
];

const locationOptions = [
  "Kuwait City",
  "Hawalli",
  "Ahmadi",
  "Farwaniya",
  "Jahra",
  "Mubarak Al-Kabeer",
  "Outside Kuwait",
];

const guideCovers = [
  "VAPT methodologies across 6+ testing domains (web, mobile, API, network, cloud, OT)",
  "Multi-framework compliance mapping across CITRA DPPR, the Cloud Computing Framework, and CBK's CORF",
  "CITRA's 24-hour and Cloud Framework's 72-hour breach notification requirements",
  "Kuwait's National Cybersecurity Framework and NCSC oversight for government and CNI entities",
  "CBK's baseline self-assessment, Statement of Applicability and independent audit expectations",
  "24/7 managed SOC operations with <15-minute critical incident SLA",
  "Digital forensics, ransomware negotiation and recovery services",
  "Implementation roadmaps with timelines and cost estimates",
];

const stats = [
  ["500+", "Completed VAPT Engagements"],
  ["4", "Core Kuwait Regulatory Frameworks"],
  ["24 Hrs", "CITRA DPPR Breach Notification"],
  ["<15 Min", "Critical Incident SLA"],
];

const vaCoverage = [
  [
    "Web Application Scanning:",
    "Common vulnerabilities (OWASP Top 10) including SQL injection, cross-site scripting (XSS), insecure deserialization, broken authentication",
  ],
  [
    "Network Scanning:",
    "Open ports, unpatched services, weak ciphers, insecure protocols",
  ],
  [
    "System Configuration Auditing:",
    "Missing security patches, weak access controls, insecure default configurations",
  ],
  [
    "Database Security Assessment:",
    "Weak credentials, insecure permissions, unencrypted sensitive data",
  ],
  [
    "Cloud Infrastructure Scanning:",
    "AWS/Azure/GCP misconfigurations, insecure storage buckets, overpermissioned IAM roles, data residency validation for Kuwait-hosted Tier 3/4 data",
  ],
  [
    "API Security Assessment:",
    "Exposed API keys, insecure authentication, broken authorization",
  ],
];

const ptMethods = [
  [
    "Black-Box Testing:",
    "Simulating external attacker with no prior knowledge (most realistic)",
  ],
  [
    "White-Box Testing:",
    "Full access to source code, architecture, credentials (most thorough)",
  ],
  [
    "Grey-Box Testing:",
    "Limited prior knowledge (mimics insider threat or social engineering compromise)",
  ],
  [
    "Red Team Exercises:",
    "Full-scope APT-style simulation including social engineering, physical security, supply chain attacks",
  ],
  [
    "Purple Team Testing:",
    "Collaborative red team + blue team exercise to validate detection and response capabilities",
  ],
];

const vaptTypes = [
  {
    icon: "bi:globe",
    title: "Web Application Testing",
    text: "OWASP Top 10 + OWASP Top 25 testing. Custom API security assessment. Session management, authentication, authorization testing. Business logic flaw identification.",
  },
  {
    icon: "bi:tablet-landscape",
    title: "Mobile Application Testing",
    text: "iOS & Android testing per OWASP MASVS (Mobile Application Security Verification Standard). Local storage security, insecure data transmission, broken authentication, reverse engineering resistance.",
  },
  {
    icon: "bi:diagram-3",
    title: "Network Penetration Testing",
    text: "Internal and external network testing. Lateral movement simulation. Privilege escalation. Firewall/IDS/IPS evasion testing. Wireless network assessment. Physical access security testing.",
  },
  {
    icon: "bi:diagram-2",
    title: "API Security Testing",
    text: "REST, GraphQL, and SOAP API security. Rate limiting, authentication, authorization. API key management. Input validation. Business logic flaws. OAuth/JWT vulnerability assessment.",
  },
  {
    icon: "bi:cloud",
    title: "Cloud Security Assessment",
    text: "AWS, Azure, GCP configuration review. IAM role analysis. Storage bucket access controls. Compliance mapping to CITRA's Cloud Computing Regulatory Framework tier and residency rules.",
  },
  {
    icon: "bi:gear",
    title: "OT/ICS Security Testing",
    text: "Industrial control system (SCADA, PLC) assessment for oil, gas and utilities. Non-disruptive testing methodologies. Network segmentation review. Remote access assessment. Safety system validation.",
  },
];

const frameworks = [
  {
    icon: "bi:file-lock",
    title: "CITRA Data Privacy Protection Regulation (DPPR)",
    rows: [
      [
        "Scope",
        "CITRA-licensed telecommunications and IT service providers collecting, processing or storing personal data",
      ],
      [
        "Administered by",
        "Communication and Information Technology Regulatory Authority (CITRA)",
      ],
      [
        "Key Requirements",
        "Explicit informed consent, transparency in English and Arabic, data minimization, cross-border transfer restrictions, retention limitation post-contract",
      ],
      [
        "Penalties",
        "Regulatory action tied to licensing conditions; 24-hour breach notification to CITRA is a strict, actively-monitored obligation",
      ],
    ],
  },
  {
    icon: "bi:cloud-fill",
    title: "CITRA Cloud Computing Regulatory Framework",
    rows: [
      [
        "Scope",
        "Cloud service providers (CSPs) and data centers operating in Kuwait",
      ],
      [
        "Administered by",
        "CITRA (originally Resolution No. 112 of 2021, since updated)",
      ],
      [
        "Key Requirements",
        "Mandatory encryption for Tier 2+ data, data residency for Tier 3/4 data within Kuwait, documented SLAs with data ownership and exit-strategy clauses",
      ],
      [
        "Breach Notification",
        "CSPs must report breaches to CITRA within 72 hours",
      ],
    ],
  },
  {
    icon: "bi:shield-fill-check",
    title: "Kuwait National Cybersecurity Framework",
    rows: [
      [
        "Scope",
        "Government entities and critical national infrastructure operators",
      ],
      ["Administered by", "CITRA and the National Cybersecurity Center (NCSC)"],
      [
        "Key Requirements",
        "Mandatory baseline controls spanning governance and technical domains, electronic data classification into sensitive, restricted and public categories",
      ],
      [
        "Strategic Context",
        "Supports the National Cybersecurity Strategy 2023-2027, aligned with the New Kuwait 2035 development vision",
      ],
    ],
  },
  {
    icon: "bi:bank",
    title: "CBK Cyber and Operational Resilience Framework (CORF)",
    rows: [
      [
        "Scope",
        "Banks, financial institutions and payment service providers regulated by the Central Bank of Kuwait",
      ],
      [
        "Administered by",
        "Central Bank of Kuwait (CBK), issued 3 December 2025, updating the January 2020 CSF",
      ],
      [
        "Key Requirements",
        "Board-level cybersecurity governance and expertise, structured risk management aligned to ISO 27001/NIST CSF/PCI DSS, baseline self-assessment and Statement of Applicability, independent audits",
      ],
      [
        "Focus Areas",
        "Cyber resilience, operational resilience, and third-party/vendor risk management for critical IT environments",
      ],
    ],
  },
];

const matrixRows = [
  [
    "CITRA DPPR",
    "CITRA-licensed telecom/IT service providers",
    "24 hours (breach)",
    "Recommended for technical safeguards",
    "CITRA",
  ],
  [
    "CITRA Cloud Framework",
    "Cloud service providers, data centers",
    "72 hours (CSP breach)",
    "Recommended, tier-dependent",
    "CITRA",
  ],
  [
    "National Cybersecurity Framework",
    "Government, critical national infrastructure",
    "Per NCSC-defined procedures",
    "Expected for mature compliance evidence",
    "CITRA / NCSC",
  ],
  [
    "CBK CORF",
    "Banks, financial institutions",
    "Per institution's documented incident process",
    "Independent audits and testing required",
    "Central Bank of Kuwait",
  ],
];

const reportingCards = [
  {
    icon: "bi:file-lock-fill",
    iconColor: "text-[#F0384A]",
    title: "CITRA DPPR Personal Data Breach",
    rows: [
      [
        "Reporting Timeline",
        "24 hours from occurrence - one of the strictest windows in the GCC",
      ],
      [
        "Recipient",
        "Communication and Information Technology Regulatory Authority (CITRA)",
      ],
      [
        "What Triggers It",
        "Any data breach affecting personal data collected, processed or stored by a CITRA-licensed telecom or IT service provider",
      ],
      [
        "Consequence of Non-Compliance",
        "Regulatory action tied to licensing conditions and cooperation obligations",
      ],
      [
        "What Must Be Included",
        "Breach details, specific protocols followed to minimize consequences, and notification to affected individuals with remediation steps",
      ],
    ],
  },
  {
    icon: "bi:cloud-fill",
    iconColor: "text-[#F5C518]",
    title: "Cloud Service Provider Breach",
    rows: [
      ["Reporting Timeline", "72 hours from discovery"],
      ["Recipient", "CITRA, under the Cloud Computing Regulatory Framework"],
      [
        "What Triggers It",
        "Security incidents affecting cloud-hosted data, particularly Tier 2+ classified information",
      ],
      [
        "Related Obligation",
        "Tier 3 and Tier 4 data must reside within Kuwait, limiting cross-border exposure in the first place",
      ],
      [
        "What Must Be Included",
        "Incident scope, affected tier classifications, containment measures taken",
      ],
    ],
  },
  {
    icon: "bi:bank",
    iconColor: "text-[#2F7BFF]",
    title: "CBK-Regulated Entity Incident",
    rows: [
      [
        "Reporting Timeline",
        "Per each institution's documented incident management process under CORF, informed by board-approved governance procedures",
      ],
      ["Recipient", "Central Bank of Kuwait"],
      [
        "What Triggers It",
        "Cyber incidents affecting banking operations, customer data, or critical IT environments as defined in the institution's Statement of Applicability",
      ],
      ["Consequence of Non-Compliance", "CBK supervisory enforcement action"],
      [
        "What Must Be Included",
        "Incident classification, business interruption assessment, remediation and recovery status aligned to operational resilience expectations",
      ],
    ],
  },
  {
    icon: "bi:shield-fill-check",
    iconColor: "text-[#2DB87A]",
    title: "National Cybersecurity Framework Incident",
    rows: [
      [
        "Reporting Timeline",
        "Per NCSC-defined incident escalation procedures for government and CNI entities",
      ],
      [
        "Recipient",
        "National Cybersecurity Center (NCSC), for entities outside CITRA's direct licensing scope",
      ],
      [
        "What Triggers It",
        "Incidents affecting government systems or critical national infrastructure, classified per sensitive/restricted/public data categories",
      ],
      [
        "Direction of Travel",
        "Increasing formalization under the National Cybersecurity Strategy 2023-2027",
      ],
      [
        "What Must Be Included",
        "Impact assessment aligned to data classification, containment status, coordination with sector-relevant bodies",
      ],
    ],
  },
  {
    icon: "bi:people",
    iconColor: "text-[#9AA6B8]",
    title: "Multi-Framework Organizations",
    rows: [
      [
        "Reality",
        "Telecom-licensed banks, fintechs and IT-service-provider subsidiaries of larger groups often owe simultaneous notifications on different timelines",
      ],
      [
        "Example",
        "A CITRA-licensed telecom operator using a Kuwait-based cloud provider that experiences a breach may need to notify CITRA within 24 hours for the DPPR obligation while the cloud provider separately notifies CITRA within 72 hours under the Cloud Framework",
      ],
      [
        "Best Practice",
        "Pre-drafted, framework-specific notification templates and a single incident response playbook that maps every applicable deadline",
      ],
    ],
  },
  {
    icon: "bi:diagram-3",
    iconColor: "text-[#21C6E8]",
    title: "Data Classification-Driven Response",
    rows: [
      [
        "Framework",
        "The NCSC's data classification model (sensitive, restricted, public) shapes both prevention controls and incident response priority",
      ],
      [
        "Practical Impact",
        "Organizations should map their data inventory against this classification before an incident occurs, so response teams know immediately which notification obligations are triggered",
      ],
      [
        "Common Approach",
        "Combine data classification exercises with incident response playbook development in the same compliance workstream",
      ],
    ],
  },
];

const parallelExample = [
  [
    "CBK Timeline (Per CORF):",
    "Escalate to Central Bank of Kuwait following the institution's board-approved incident response procedures given the impact on banking operations",
  ],
  [
    "CITRA DPPR Timeline (24 hours):",
    "If the bank holds a relevant CITRA license, notify CITRA of the personal data breach within 24 hours",
  ],
  [
    "Cloud Provider Timeline (72 hours):",
    "The cloud service provider hosting the affected data separately notifies CITRA within 72 hours under the Cloud Computing Framework",
  ],
  [
    "Incident Response Timeline (Parallel):",
    "While notifying regulators, initiate forensics, contain malware, prepare ransomware negotiation strategy",
  ],
  [
    "Cyber Insurance Timeline (Immediate):",
    "Notify insurer to preserve coverage and activate incident response retainer",
  ],
];

const cniScope = [
  "You are a government entity, ministry, or government-affiliated body",
  "You operate in oil and gas production, refining or petrochemicals - a sector of outsized national importance given Kuwait's economy",
  "You are a bank, insurer, or payment service provider regulated by the Central Bank of Kuwait",
  "You are a telecommunications operator or internet service provider licensed by CITRA",
  "You operate a data center or cloud service classified under the Cloud Computing Framework's higher tiers",
  "You process personal data at scale as a CITRA-licensed service provider",
  "You operate healthcare systems, utilities, or transport infrastructure with national-scale impact",
];

const ncfRows = [
  [
    "Governance & Compliance Monitoring",
    "Organizational accountability and oversight",
    "Documented cybersecurity programme, defined roles and responsibilities, compliance monitoring",
  ],
  [
    "Technical Controls",
    "Baseline security controls across systems",
    "Access control, encryption, monitoring and logging, incident detection capability",
  ],
  [
    "Data Classification",
    "Electronic data categorization",
    "Classification into sensitive, restricted and public categories, driving handling and protection requirements",
  ],
  [
    "Incident Management",
    "Detection, response and NCSC coordination",
    "Documented response procedures, coordination with NCSC for entities outside CITRA's direct licensing scope",
  ],
];

const sectors = [
  {
    icon: "bi:lightning",
    title: "Oil & Gas / Energy",
    text: "Production, refining and petrochemical operations centered around Ahmadi and the Kuwait Oil Company / Kuwait National Petroleum Company ecosystem. High concentration of OT/ICS environments requiring specialized SCADA security testing.",
  },
  {
    icon: "bi:cash-coin",
    title: "Banking & Finance",
    text: "Banks, insurers, payment processors. CBK-regulated with mandatory CORF compliance including board-level governance, baseline self-assessment and independent audits. Explicitly designated as critical national infrastructure.",
  },
  {
    icon: "bi:telephone-fill",
    title: "Telecommunications",
    text: "Mobile operators, ISPs, and IT service providers licensed under CITRA Law No. 37 of 2014. Subject to DPPR breach notification and, where relevant, Cloud Computing Framework obligations.",
  },
  {
    icon: "bi:building",
    title: "Government & Public Administration",
    text: "Ministries and government-affiliated bodies under CAIT's digital transformation initiatives and the Cloud First Policy, with National Cybersecurity Framework compliance mandatory.",
  },
  {
    icon: "bi:hospital",
    title: "Healthcare",
    text: "Hospitals and healthcare providers processing sensitive patient data, increasingly in scope for NCSC baseline expectations given the sensitivity of health information under Kuwait's data classification model.",
  },
  {
    icon: "bi:cloud",
    title: "Cloud & Data Center Operators",
    text: "CITRA-licensed cloud service providers subject to the Cloud Computing Regulatory Framework's tier-based encryption, residency and breach notification requirements, particularly relevant as Kuwait accelerates cloud adoption under CAIT's Cloud First Policy.",
  },
];

const irServices = [
  {
    icon: "bi:fire",
    iconColor: "text-[#F0384A]",
    title: "Emergency Response & Triage",
    rows: [
      ["Response Time", "On-call 24/7, <15 minutes to critical incident"],
      [
        "What We Do",
        "Immediate incident assessment, containment decision, ransomware identification, data exfiltration risk assessment",
      ],
      [
        "Deliverable",
        "Initial incident summary within 4 hours, containment recommendation, estimated timeline to forensics handoff",
      ],
    ],
  },
  {
    icon: "bi:search",
    iconColor: "text-[#2F7BFF]",
    title: "Digital Forensics & Investigation (DFIR)",
    rows: [
      [
        "Scope",
        "Chain-of-custody evidence preservation, forensic analysis, attack timeline reconstruction, root cause determination",
      ],
      [
        "What We Deliver",
        "Regulator-ready forensic report with evidence of attacker access timeline, compromise scope, data impact assessment",
      ],
      [
        "Timeline",
        "Initial findings within 48 hours, comprehensive report within 10 business days",
      ],
    ],
  },
  {
    icon: "bi:shield-check",
    iconColor: "text-[#2DB87A]",
    title: "Containment & Eradication",
    rows: [
      [
        "Process",
        "Isolation of compromised systems, malware removal, persistence mechanism elimination, clean-baseline restoration",
      ],
      ["Coordination", "Parallel with your IT operations to minimize downtime"],
      [
        "Validation",
        "Post-remediation forensic verification to confirm attacker removal",
      ],
    ],
  },
  {
    icon: "bi:file-earmark-text",
    iconColor: "text-[#21C6E8]",
    title: "Breach Notification & Regulatory Reporting",
    rows: [
      [
        "What We Handle",
        "Structured breach notifications to CITRA (DPPR and Cloud Framework) and CBK as applicable",
      ],
      [
        "Compliance",
        "Pre-drafted templates aligned to each framework's specific requirements, including the tight 24-hour CITRA window",
      ],
      [
        "Timing",
        "We manage concurrent 24-hour and 72-hour reporting obligations",
      ],
    ],
  },
  {
    icon: "bi:person-check",
    iconColor: "text-[#9AA6B8]",
    title: "Ransomware Negotiation & Recovery",
    rows: [
      [
        "Intelligence-Driven Engagement",
        "Controlled threat actor communication, decryption validation",
      ],
      [
        "Parallel Recovery",
        "Clean-room restoration to reduce ransom dependency",
      ],
      [
        "Aligned to Kuwait Timelines",
        "Recovery strategy prepared within applicable regulatory reporting windows",
      ],
    ],
  },
  {
    icon: "bi:people",
    iconColor: "text-[#2F7BFF]",
    title: "Stakeholder Communication & Coordination",
    rows: [
      [
        "Internal",
        "Executive briefing, board communication, employee notification",
      ],
      [
        "External",
        "Customer notification, regulatory liaison, law enforcement coordination, PR support",
      ],
      [
        "Documentation",
        "Incident timeline, lessons-learned documentation for future preparedness",
      ],
    ],
  },
];

const socRows = [
  [
    "Tier 1: Alert Monitoring",
    "24/7 SIEM alert triage, basic threat correlation",
    "1-hour initial assessment",
    "Large enterprises with in-house IR capability",
  ],
  [
    "Tier 2: Managed Detection & Response (MDR)",
    "AI-driven threat detection, behavioral analytics, automated response",
    "<15 min critical, <1 hour high",
    "CITRA licensees, CBK-regulated banks and fintechs",
  ],
  [
    "Tier 3: Extended Detection & Response (XDR)",
    "Full-stack visibility (network, endpoint, cloud, application), coordinated response",
    "<10 min critical, <30 min high",
    "Enterprise with complex, distributed infrastructure",
  ],
];

const auditServices = [
  {
    icon: "bi:patch-check",
    title: "ISO 27001 Audit & Certification",
    rows: [
      ["Gap Assessment", "27001 control mapping across your organization"],
      [
        "Implementation Support",
        "Policy development, procedure documentation, control evidence gathering",
      ],
      [
        "Certification Prep",
        "Internal audit, non-conformance remediation, certification readiness",
      ],
      ["Timeline", "3-4 months typical for small/medium organization"],
    ],
  },
  {
    icon: "bi:award",
    title: "SOC 2 Compliance",
    rows: [
      [
        "Type I & II Support",
        "Initial readiness, control evidence gathering, sustaining procedures",
      ],
      [
        "Audit Coordination",
        "Liaison with external auditor, evidence package organization",
      ],
      [
        "Common Controls",
        "Security, availability, processing integrity, confidentiality, privacy",
      ],
      ["Timeline", "Type II typically 6-12 months observation period"],
    ],
  },
  {
    icon: "bi:file-lock",
    title: "CITRA DPPR Compliance",
    rows: [
      [
        "Coverage",
        "Consent mechanisms, data mapping, cross-border transfer review, retention policy alignment",
      ],
      [
        "Deliverable",
        "Gap analysis, remediation roadmap, 24-hour breach notification workflow",
      ],
      [
        "Regulator Ready",
        "Documentation formatted for CITRA inspection and audit cooperation",
      ],
      ["Timeline", "2-4 weeks depending on scope"],
    ],
  },
  {
    icon: "bi:bank",
    title: "CBK CORF Compliance",
    rows: [
      [
        "Coverage",
        "Governance, risk management, third-party risk, operational resilience gap analysis",
      ],
      [
        "Deliverable",
        "Baseline self-assessment support, Statement of Applicability (SoA) drafting, independent audit preparation",
      ],
      [
        "Testing",
        "Independent penetration testing aligned to CORF assurance expectations",
      ],
      ["Timeline", "4-8 weeks depending on institution size"],
    ],
  },
  {
    icon: "bi:cloud-fill",
    title: "Cloud Computing Framework Compliance",
    rows: [
      [
        "Coverage",
        "Data tier classification, encryption validation, residency assessment for Tier 3/4 data",
      ],
      [
        "Deliverable",
        "SLA and exit-strategy documentation review, technical/operational documentation package",
      ],
      [
        "Relevance",
        "Essential for cloud service providers and data centers operating in Kuwait",
      ],
      ["Timeline", "2-4 weeks depending on scope"],
    ],
  },
  {
    icon: "bi:shield-fill-check",
    title: "National Cybersecurity Framework Readiness",
    rows: [
      [
        "Coverage",
        "Governance and technical control gap analysis for government and CNI entities",
      ],
      [
        "Deliverable",
        "Data classification support (sensitive/restricted/public), NCSC-aligned incident procedures",
      ],
      [
        "Regulator Ready",
        "Evidence formatted for CITRA/NCSC compliance monitoring",
      ],
      ["Timeline", "3-6 weeks depending on scope"],
    ],
  },
];

const regions = [
  {
    name: "Kuwait City",
    regulatory:
      "CITRA DPPR (telecom and IT service providers), CBK CORF (banking headquarters), National Cybersecurity Framework (government entities)",
    industry:
      "Government, banking and finance, telecommunications, professional services, real estate",
    services: [
      [
        "CBK CORF Compliance:",
        "Central Bank of Kuwait headquartered in Kuwait City - dense concentration of CBK-regulated banks and financial institutions",
      ],
      [
        "Government Entity Compliance:",
        "National Cybersecurity Framework alignment for ministries and government-affiliated bodies",
      ],
      [
        "Telecom & IT Service Provider VAPT:",
        "CITRA-licensed operators requiring DPPR-aligned technical safeguards and 24-hour breach readiness",
      ],
      [
        "Professional Services Security:",
        "Law firms, consultancies and financial advisory firms handling sensitive client data",
      ],
      [
        "Real Estate & PropTech Security:",
        "Property management platforms, smart building systems, tenant data protection",
      ],
      [
        "Cloud & Data Center Compliance:",
        "Cloud Computing Framework alignment for providers serving the capital's dense enterprise base",
      ],
    ],
    note: "As Kuwait's capital and financial hub, Kuwait City hosts the highest concentration of CBK-regulated institutions and CITRA-licensed service providers, meaning many organizations navigate two or more overlapping frameworks simultaneously.",
  },
  {
    name: "Ahmadi",
    regulatory:
      "National Cybersecurity Framework (critical energy infrastructure), sector-specific OT/ICS expectations",
    industry:
      "Oil and gas production, refining, petrochemicals, energy infrastructure",
    services: [
      [
        "Oil & Gas OT/ICS Security:",
        "Industrial control system assessment for Kuwait's core oil production and refining infrastructure",
      ],
      [
        "SCADA & ICS Testing:",
        "Non-disruptive security testing methodologies for critical energy production systems",
      ],
      [
        "Critical National Infrastructure Compliance:",
        "National Cybersecurity Framework alignment given the sector's outsized national economic importance",
      ],
      [
        "Industrial Manufacturing Security:",
        "Factory networks, process control systems, supply chain integration for petrochemical operations",
      ],
      [
        "Network Segmentation Review:",
        "IT/OT boundary security for converged industrial and enterprise networks",
      ],
      [
        "Business Continuity Testing:",
        "Disaster recovery validation for nationally significant energy infrastructure",
      ],
    ],
    note: "Given Ahmadi's role as the heart of Kuwait's energy sector, organizations here benefit from OT/ICS-focused security testing alongside standard IT VAPT to cover the full industrial attack surface.",
  },
  {
    name: "Hawalli",
    regulatory:
      "CITRA DPPR baseline, National Cybersecurity Framework where applicable",
    industry:
      "Retail, hospitality, healthcare, education, SME digital services",
    services: [
      [
        "Retail & E-commerce VAPT:",
        "Web application, mobile app, payment integration security for Kuwait's dense retail sector",
      ],
      [
        "Healthcare Sector Security:",
        "Clinic and hospital systems, patient data protection aligned to Kuwait's data classification model",
      ],
      [
        "Education Sector Security:",
        "School and university systems, student data protection",
      ],
      [
        "Hospitality Tech:",
        "Booking platforms, guest management systems, payment security",
      ],
      [
        "SME Security Assessment:",
        "Affordable VAPT for Hawalli's dense concentration of small and medium enterprises",
      ],
      [
        "CITRA DPPR Baseline Compliance:",
        "Core data protection requirement for CITRA-licensed service providers",
      ],
    ],
    note: "",
  },
  {
    name: "Farwaniya, Jahra & Mubarak Al-Kabeer",
    heading: "Farwaniya, Jahra & Mubarak Al-Kabeer VAPT Services",
    servicesLabel: "Other Governorates Services:",
    regulatory:
      "CITRA DPPR baseline, National Cybersecurity Framework for relevant government and infrastructure entities",
    industry:
      "Logistics, manufacturing, growing residential and commercial development, SME sector",
    services: [
      [
        "Logistics & Supply Chain Security:",
        "Freight and warehouse management systems, supply-chain visibility platforms",
      ],
      [
        "Industrial Manufacturing:",
        "Factory networks, process control systems for manufacturing operations across Farwaniya and Jahra",
      ],
      [
        "Growing Residential & Commercial Development:",
        "Smart building and property management system security as these governorates expand",
      ],
      [
        "Startup & SME VAPT:",
        "Affordable security testing for early-stage businesses entering digital transformation",
      ],
      [
        "CITRA DPPR Baseline Compliance:",
        "Core data protection requirement across all organizations",
      ],
      [
        "Government Facility Compliance:",
        "National Cybersecurity Framework alignment for government offices across these governorates",
      ],
    ],
    note: "Kuwait's outer governorates offer emerging growth opportunities as digital transformation extends beyond the capital - many organizations here benefit from foundational VAPT and ISO 27001 roadmaps as a starting point.",
  },
];

const roadmapPhases = [
  {
    title: "Phase 1: Assess (Months 0-1)",
    items: [
      [
        "Regulatory Classification:",
        "Determine which Kuwait frameworks apply to your organization (CITRA DPPR, Cloud Framework, National Cybersecurity Framework, CBK CORF)",
      ],
      [
        "VAPT Baseline:",
        "Initial penetration test to identify highest-risk vulnerabilities",
      ],
      [
        "Compliance Gap Analysis:",
        "Audit against applicable frameworks, identify control deficiencies",
      ],
      [
        "Data Classification Exercise:",
        "Map data inventory against sensitive/restricted/public categories to drive both prevention and response priorities",
      ],
      [
        "Risk Prioritization:",
        "Rank remediation effort by regulatory urgency and business impact",
      ],
    ],
  },
  {
    title: "Phase 2: Plan (Months 1-2)",
    items: [
      [
        "Incident Response Playbook:",
        "Document incident discovery, triage, escalation, notification procedures aligned to the 24-hour CITRA and CBK CORF timelines",
      ],
      [
        "ISMS Foundation:",
        "Develop ISO 27001-aligned ISMS as unified evidence base, since CBK's framework and Kuwait's National Cybersecurity Framework both reference ISO 27001 and NIST CSF",
      ],
      [
        "Vulnerability Management Program:",
        "Establish continuous scanning, patch management, remediation tracking",
      ],
      [
        "Consent & Data Governance:",
        "DPPR-aligned consent flows, retention policy design, cross-border transfer assessment",
      ],
      [
        "Vendor Risk Framework:",
        "Supplier assessment, contractual security requirements, cloud provider tier-classification alignment",
      ],
    ],
  },
  {
    title: "Phase 3: Build (Months 2-6)",
    items: [
      [
        "Security Controls Implementation:",
        "Deploy access controls, encryption, monitoring, logging across infrastructure",
      ],
      [
        "Managed SOC Deployment:",
        "Stand up 24/7 threat detection for rapid 24-hour regulatory reporting readiness",
      ],
      [
        "Incident Response Testing:",
        "Tabletop exercises, breach simulation, regulator notification dry-runs",
      ],
      [
        "Data Protection Program:",
        "Consent mechanism deployment, data mapping, handling procedures for DPPR compliance",
      ],
      [
        "Security Awareness:",
        "Training program covering incident reporting, phishing, social engineering",
      ],
    ],
  },
  {
    title: "Phase 4: Audit (Months 6-8)",
    items: [
      [
        "Internal Audit:",
        "Pre-compliance assessment against ISO 27001, applicable Kuwait framework control sets",
      ],
      [
        "Penetration Testing:",
        "Full-scope VAPT to validate control effectiveness post-implementation",
      ],
      [
        "Third-Party Audit:",
        "External auditor assessment for ISO 27001 certification, SOC 2 readiness, or CBK's independent audit requirement",
      ],
      [
        "Gap Remediation:",
        "Address audit findings before formal certification or regulatory submission",
      ],
      [
        "Regulatory Submission:",
        "Evidence package preparation for framework-specific audits (CITRA, CBK, etc.)",
      ],
    ],
  },
  {
    title: "Phase 5: Sustain (Months 8+)",
    items: [
      [
        "Continuous Monitoring:",
        "Ongoing SIEM/SOAR, threat intelligence integration, vulnerability scanning",
      ],
      [
        "Incident Response Readiness:",
        "Annual tabletop exercises, DFIR playbook updates, regulator liaison",
      ],
      [
        "Compliance Monitoring:",
        "Quarterly compliance status dashboards, control evidence updates",
      ],
      [
        "Baseline Self-Assessment Cycle:",
        "Ongoing CORF self-assessment and Statement of Applicability maintenance for CBK-regulated entities",
      ],
      [
        "vCISO Advisory:",
        "Ongoing board reporting, security strategy alignment, emerging threat advisory",
      ],
    ],
  },
];

const timelineRows = [
  ["SME (50-200 employees)", "4-6 months", "1-2 weeks", "2-3 weeks"],
  ["Mid-Market (200-1000 emp)", "6-9 months", "2-3 weeks", "3-4 weeks"],
  ["Enterprise (1000+ emp)", "9-12 months", "3-5 weeks", "4-6 weeks"],
  ["Banks / CNI Operators", "12+ months", "5-8 weeks", "6-8 weeks"],
];

const faqs = [
  {
    question: "What is the difference between a vulnerability assessment and a penetration test?",
    answer:
      "Vulnerability Assessment: Automated tools scan for known flaws. You get a list of weaknesses with severity ratings and remediation guidance. Typically completed in 1-2 days and costs less. Good for baseline identification and compliance evidence. Penetration Testing: Security professionals simulate real-world attacks, demonstrating actual exploitability. Goes beyond known flaws to find business-logic vulnerabilities, chain multiple issues, test detection and response. Takes 1-3 weeks and costs more. Essential for high-risk systems and regulatory assurance (CBK's CORF expects independent audits and testing, not just automated scanning). Best Practice: Use vulnerability assessment for continuous baseline monitoring (quarterly), penetration testing for annual compliance and pre-deployment validation.",
  },
  {
    question: "My organization is a CITRA licensee. What is the DPPR and what are my obligations?",
    answer:
      "DPPR (Data Privacy Protection Regulation): Issued under CITRA Decision No. 26 of 2024, replacing Regulation No. 42 of 2021, governing how CITRA-licensed telecommunications and IT service providers handle personal data. Your Key Obligations: Explicit, informed consent before collecting or processing personal data, communicated clearly in both English and Arabic; data minimization and purpose limitation; appropriate technical and organizational security safeguards; restrictions on cross-border transfers to jurisdictions without adequate data protection; deletion of personal data once the original collection purpose is fulfilled, such as after contract termination; notification to CITRA of any data breach within 24 hours of occurrence. Enforcement: CITRA enforces compliance through licensing conditions and can require cooperation with inspections and audits. ISECURION Support: DPPR compliance audit, consent flow design, breach notification workflow, cross-border transfer risk assessment.",
  },
  {
    question: "What is Kuwait's National Cybersecurity Framework and who enforces it?",
    answer:
      "National Cybersecurity Framework: Established jointly by CITRA and the National Cybersecurity Center (NCSC), it sets mandatory cybersecurity requirements for government entities and organizations operating critical national infrastructure. Key Elements: Governance and compliance monitoring requirements; baseline technical controls across systems; electronic data classification into sensitive, restricted and public categories; incident management procedures coordinated with the NCSC for entities outside CITRA's direct licensing scope. Strategic Context: The framework supports Kuwait's National Cybersecurity Strategy 2023-2027, which itself aligns with the broader New Kuwait 2035 development vision emphasizing digital transformation, cloud adoption and 5G rollout. ISECURION Support: Gap assessment against National Cybersecurity Framework expectations, data classification support, and NCSC-aligned incident procedure development.",
  },
  {
    question: "My bank or fintech is regulated by the Central Bank of Kuwait. What does the CORF require?",
    answer:
      "CBK Cyber and Operational Resilience Framework (CORF): Issued 3 December 2025, updating the earlier January 2020 Cybersecurity Framework, and mandatory for all CBK-regulated banks and financial institutions. Key Requirements: Board-level cybersecurity governance with demonstrated expertise and continuous learning; structured risk management aligned to ISO 27001, NIST CSF and PCI DSS; baseline self-assessment against the framework's requirements; documented Statement of Applicability (SoA); independent audits to validate control effectiveness; third-party and vendor risk management, given increasing reliance on cloud infrastructure and SaaS providers; cyber crisis management and incident recovery planning. Why It Matters: CORF explicitly strengthens cyber resilience, operational resilience and third-party risk management to prevent business-interrupting threats to critical IT environments. ISECURION Support: CORF gap assessment, baseline self-assessment support, SoA drafting, and independent penetration testing aligned to CBK's assurance expectations.",
  },
  {
    question: "I operate a cloud service or data center in Kuwait. What does the Cloud Computing Regulatory Framework require?",
    answer:
      "CITRA Cloud Computing Regulatory Framework: Launched via Resolution No. 112 in 2021 and periodically updated, governing cloud service providers and data centers operating in Kuwait. Key Requirements: Mandatory encryption for Tier 2 and above classified data; data residency: Tier 3 and Tier 4 data cannot be stored outside Kuwait; breach notification to CITRA within 72 hours; documented Service Level Agreements with uptime guarantees; clear data ownership clauses ensuring subscribers retain control; defined exit strategies for data migration upon contract termination; submission of technical and operational documentation to CITRA. Relevance: As Kuwait accelerates cloud adoption under CAIT's Cloud First Policy, this framework is increasingly central to compliance for any organization hosting sensitive data in the cloud. ISECURION Support: Cloud tier classification assessment, encryption validation, residency compliance review, SLA and exit-strategy documentation support.",
  },
  {
    question: "My organization operates under multiple Kuwait frameworks. How do I coordinate compliance?",
    answer:
      "The Multi-Framework Reality: Many regulated Kuwait organizations sit under more than one instrument simultaneously. A digital bank offering telecom-adjacent services, for example, may answer to CBK's CORF for its core financial operations and CITRA's DPPR if it holds a relevant license, while its cloud provider separately answers to the Cloud Computing Framework. Best Practice Approach: Build an ISO 27001-aligned ISMS as shared foundation (CBK's framework and the National Cybersecurity Framework both reference ISO 27001 and NIST CSF); layer Kuwait-specific controls (24-hour vs. 72-hour breach notification, data residency, baseline self-assessment) on top; create a unified compliance dashboard tracking evidence against all applicable frameworks; develop incident response procedures addressing concurrent reporting obligations across different authorities. ISECURION Multi-Framework Service: We audit across all applicable frameworks simultaneously, create unified evidence mapping, and prepare compliance packages addressing overlaps efficiently - reducing duplicate audit effort.",
  },
  {
    question: "How should I structure my incident response team to meet Kuwait's regulatory timelines?",
    answer:
      "Challenge: CITRA's 24-hour DPPR breach notification window is one of the tightest in the GCC, and the Cloud Computing Framework's 72-hour clock and CBK's incident expectations add further complexity - most organizations can't maintain full in-house 24/7 IR teams. Common Approaches: Full In-House: 24/7 SOC + dedicated IR team. Expensive, complex to staff; Managed SOC + On-Call IR: MSSP handles 24/7 monitoring, internal on-call IR lead. Most practical approach given the 24-hour CITRA window; Hybrid: in-house day-time team + MSSP night coverage + external IR retainer. Balanced approach; Incident Retainer: no dedicated team; external IR firm on retainer for emergencies. Only viable if low-risk profile. Recommended for Banks & CITRA Licensees: Managed SOC (24/7 detection) + on-call CISO/IR lead + vCISO advisory. This structure allows rapid escalation while minimizing in-house overhead. ISECURION Offering: Managed SOC (<15-minute SLA) + vCISO retainer + incident response retainer - covers 24/7 detection, leadership coordination, and emergency response all through a single partner.",
  },
  {
    question: "How long does a VAPT engagement typically take and what is involved?",
    answer:
      "Timeline Depends on Scope: Single web application: 5-7 business days; mobile app (iOS + Android): 3-5 business days; mid-size enterprise (network + apps): 2-3 weeks; CBK CORF-scope engagement: 4-6 weeks; full red team (APT simulation): 3-4 weeks. What's Included: Scoping and reconnaissance; vulnerability discovery (automated + manual); exploitation and business impact assessment; detailed technical findings report; executive summary with risk rankings; remediation guidance with timelines; retesting of remediated vulnerabilities (typically 1-2 weeks post-remediation). ISECURION Advantage: We provide regulator-ready reporting formatted for Kuwait frameworks (CITRA, CBK) and coordinate follow-up retesting to verify remediation effectiveness.",
  },
  {
    question: "Can ISO 27001 certification alone satisfy my Kuwait regulatory requirements?",
    answer:
      "Short Answer: No, but it's a strong and explicitly-referenced foundation. What ISO 27001 Covers: Both the CBK's cybersecurity framework and Kuwait's National Cybersecurity Framework are explicitly aligned with ISO 27001, NIST CSF and PCI DSS, giving certified organizations a meaningful head start. What It Doesn't Cover: CITRA's specific 24-hour DPPR breach notification mechanics; the Cloud Computing Framework's tier-based data residency rules; CBK's specific baseline self-assessment and Statement of Applicability process under CORF; Kuwait's national data classification model (sensitive/restricted/public). Best Strategy: Pursue ISO 27001 certification as ISMS foundation, then add Kuwait-specific evidence layers for breach notification timing, data residency, and sector-specific requirements. Timeline: ISO 27001 certification typically takes 3-4 months depending on organization size. Additional Kuwait-specific compliance work typically adds another 2-4 weeks.",
  },
  {
    question: "What penalties apply for cybersecurity and data protection non-compliance in Kuwait?",
    answer:
      "Enforcement Mechanisms by Framework: CITRA DPPR: Compliance enforced through licensing conditions - CITRA can require cooperation with inspections and audits, with regulatory action available against non-compliant licensees, particularly around the 24-hour breach notification requirement; CBK CORF: Supervisory enforcement action against regulated banks and financial institutions found non-compliant with governance, risk management or audit requirements; Cloud Computing Framework: Regulatory action against cloud service providers failing to meet encryption, residency or breach notification requirements. Enforcement Transparency: Public visibility into specific administrative fines and case-level enforcement outcomes in Kuwait remains more limited than in some neighboring GCC jurisdictions, though this doesn't diminish the practical compliance risk. Beyond Formal Penalties: Reputational damage, loss of licensing standing, contractual and business relationship risk, and increased regulatory scrutiny for organizations found repeatedly non-compliant. Bottom Line: With CBK's new CORF and CITRA's active DPPR enforcement, proactive compliance is a competitive necessity and risk mitigation imperative even where public enforcement case data is limited.",
  },
  {
    question: "Do you provide VAPT services across Kuwait City and the rest of Kuwait?",
    answer:
      "Yes - Full Kuwait Coverage: ISECURION delivers VAPT and compliance services across Kuwait City, Hawalli, Ahmadi, Farwaniya, Jahra and Mubarak Al-Kabeer. Engagement Model: Remote Testing: web apps, APIs, cloud infrastructure - conducted remotely; Onsite Testing: network, wireless, OT systems, physical security - requires local presence; Hybrid Approach: combination of remote + onsite typically required for comprehensive enterprise assessment. Local Expertise: Each region has distinct regulatory emphasis (Kuwait City: CBK/CITRA/government, Ahmadi: oil and gas OT security, Hawalli: retail/SME) - we tailor scope and reporting to local expectations. Timeline: For pan-Kuwait engagements, plan 3-6 weeks for multi-site coverage including travel and coordination.",
  },
  {
    question: "Why should we choose ISECURION as our Kuwait cybersecurity partner versus other vendors?",
    answer:
      "ISECURION Differentiators: Deep Kuwait Expertise: 500+ completed VAPT/compliance engagements, hands-on familiarity with CITRA's DPPR and Cloud Computing Framework, Kuwait's National Cybersecurity Framework, and CBK's CORF; Multi-Framework Integration: we audit against overlapping frameworks simultaneously, creating unified compliance evidence; Incident Response Capability: in-house DFIR, managed SOC, breach notification - not just outsourcing to third parties; Regulatory Familiarity: working knowledge of CITRA, CBK and NCSC expectations and evolving enforcement patterns; Pan-GCC Delivery: established presence across Kuwait, UAE, Qatar, Saudi Arabia and the wider GCC; Regulator-Ready Reporting: audit evidence formatted for regulatory submission, not generic templates; Retesting & Remediation Support: free retesting after remediation, ongoing advisory to build security maturity. What We're NOT: We're not a compliance checkbox vendor - we focus on genuine risk reduction alongside regulatory alignment. Our goal is helping you build lasting security, not just passing audits.",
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
    <div className="mt-8 rounded-[10px] border border-[#163042] border-l-4 border-l-[#19D6DE] bg-[#0A1A27] px-5 py-6">
      <h3 className="flex items-center gap-2 text-[15px] font-semibold text-[#19D6DE] sm:text-[18px]">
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
  const { success, failure } = useFormRedirect();
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<KuwaitFormData>({ mode: "onChange" });

  const submit = async (data: KuwaitFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }

    setLoading(true);
    try {
      const response = await kuwaitVaptServices({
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
    <main className="min-h-screen overflow-hidden bg-[#050B16] text-white">
      {/* HERO */}
      <section className="relative bg-gradient-to-b from-[#071120] via-[#0A2A33] to-[#030712]">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-9 sm:px-6 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10 lg:px-8 lg:py-14">
          <div className="col-span-full">
            <InsightBreadcrumb currentPage="Kuwait VAPT, Compliance & Incident Response" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-semibold leading-[1.3] text-white ">
              From Prevention to Response: Complete Security Maturity for Kuwait
              Organizations
            </h1>
            <p className="mt-5 text-[13px] leading-[1.8] text-[#C1CBDA] sm:text-[15px] 2xl:text-[18px]">
              ISECURION delivers the complete cybersecurity value chain - from
              vulnerability assessment and penetration testing through
              compliance audits and managed security operations, to rapid
              incident response and coordinated breach notification aligned to
              CITRA, CBK and National Cybersecurity Framework requirements.
            </p>
            <h2 className="mt-10 text-[15px] font-bold text-white sm:text-[18px] 2xl:text-[20px]">
              What This Comprehensive Guide Covers:
            </h2>
            <ul className="mt-4 space-y-4">
              {guideCovers.map((item) => (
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
            id="assessment-form"
            className="h-fit rounded-xl border border-white/5 bg-[#202124] p-4 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-7"
          >
            <h2 className="text-[16px] font-semibold text-white sm:text-[18px] 2xl:text-[22px]">
              Get Your Free Security Assessment
            </h2>
            <p className="mt-1 text-[12px] leading-5 text-[#BCC4D1] sm:text-[15px] 2xl:text-[17px]">
              Get a tailored VAPT and compliance roadmap for Kuwait.
            </p>

            <form
              className="mt-6 space-y-5"
              onSubmit={handleSubmit(submit)}
              noValidate
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="kw-email" className={labelClass}>
                    Work Email <span className="text-[#EF5555]">*</span>
                  </label>
                  <input
                    id="kw-email"
                    type="email"
                    placeholder="youremail@gmail.com"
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
                  <label htmlFor="kw-company" className={labelClass}>
                    Company Name <span className="text-[#EF5555]">*</span>
                  </label>
                  <input
                    id="kw-company"
                    type="text"
                    placeholder="Company name"
                    autoComplete="organization"
                    {...register("companyname", {
                      required: "Company name is required",
                      pattern: {
                        value: /^[a-zA-Z0-9\s&.,'-]+$/,
                        message: "Please enter a valid company name",
                      },
                    })}
                    className={`${fieldClassName} ${errors.companyname ? "border-[#EF5555]" : ""}`}
                  />
                  {errors.companyname && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.companyname.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="kw-phone" className={labelClass}>
                    Phone / WhatsApp <span className="text-[#EF5555]">*</span>
                  </label>
                  <input
                    id="kw-phone"
                    type="tel"
                    placeholder="+91..."
                    autoComplete="tel"
                    {...register("phonenumber", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^\+?[0-9\s-]{7,}$/,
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

                <div>
                  <label htmlFor="kw-need" className={labelClass}>
                    Primary Need <span className="text-[#EF5555]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="kw-need"
                      defaultValue=""
                      {...register("need", {
                        required: "Please select your primary need",
                      })}
                      className={`${fieldClassName} appearance-none pr-10 ${errors.need ? "border-[#EF5555]" : ""}`}
                    >
                      <option value="">Select Need </option>
                      {needOptions.map((o) => (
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
                  {errors.need && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.need.message}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="kw-location" className={labelClass}>
                    Location <span className="text-[#EF5555]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="kw-location"
                      defaultValue=""
                      {...register("location", {
                        required: "Please select your location",
                      })}
                      className={`${fieldClassName} appearance-none pr-10 ${errors.location ? "border-[#EF5555]" : ""}`}
                    >
                      <option value="">Select location</option>
                      {locationOptions.map((o) => (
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
                  {errors.location && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.location.message}
                    </p>
                  )}
                </div>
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
                    id="kw-consent"
                    type="checkbox"
                    {...register("consent", {
                      required:
                        "Please accept the Terms of Use and Privacy Policy",
                    })}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
                  />
                  <label
                    htmlFor="kw-consent"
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
                {loading ? "Submitting..." : "Get Your Free Assessment →"}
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
                  className={`text-[24px] font-medium sm:text-[30px] 2xl:text-[42px] ${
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

        {/* UNDERSTANDING VAPT */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Understanding VAPT: Vulnerability Assessment & Penetration Testing
            Services in Kuwait
          </h2>
          <p className={leadClass}>
            VAPT (Vulnerability Assessment and Penetration Testing) combines
            automated scanning with manual security testing to identify
            real-world exploitable weaknesses before attackers do. In
            Kuwait&apos;s regulatory environment, VAPT supports CITRA&apos;s
            technical safeguard expectations under the DPPR, forms part of the
            CBK&apos;s Cyber and Operational Resilience Framework assurance
            activities for banks, and is increasingly expected as evidence of a
            mature security posture under Kuwait&apos;s National Cybersecurity
            Framework.
          </p>
        </section>

        {/* WHAT IS VA */}
        <section className={sectionClass}>
          <h2 className={h2Class}>What is a Vulnerability Assessment?</h2>
          <p className={leadClass}>
            A vulnerability assessment uses automated tools to comprehensively
            scan systems, applications, networks and infrastructure for known
            security flaws. It produces an inventory of weaknesses with severity
            ratings (critical, high, medium, low) and remediation guidance.
            Vulnerability assessments typically cover:
          </p>
          <CheckList items={vaCoverage} />
          <Callout
            icon="bi:lightbulb-fill"
            title="Why Automated Scanning Alone Isn't Enough"
          >
            Automated vulnerability scanners are effective at finding known
            vulnerabilities, but they miss context-dependent flaws, business
            logic flaws, and the compound impact of multiple low-severity issues
            chained together. This is where penetration testing comes in -
            security professionals manually test the application against
            sophisticated attack scenarios that scanners can&apos;t detect.
          </Callout>
        </section>

        {/* WHAT IS PT */}
        <section className={sectionClass}>
          <h2 className={h2Class}>What is Penetration Testing?</h2>
          <p className={leadClass}>
            Penetration testing (pen testing) involves professional ethical
            hackers simulating real-world attacks against your systems with your
            explicit permission. Unlike vulnerability assessment which
            identifies flaws, penetration testing demonstrates actual
            exploitability - showing exactly what an attacker could accomplish
            if they successfully exploited a weakness.
          </p>
          <p className={`${leadClass} mt-5`}>
            Penetration testing methodologies include:
          </p>
          <CheckList items={ptMethods} />
        </section>

        {/* VAPT TYPES */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            VAPT Service Types Available Through ISECURION
          </h2>
          <p className={leadClass}>
            ISECURION delivers specialized penetration testing across multiple
            technology domains:
          </p>
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {vaptTypes.map((t) => (
              <article key={t.title} className={blueCardClass}>
                <h3 className={blueTitleClass}>
                  <Icon
                    icon={t.icon}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[20px]"
                  />
                  {t.title}
                </h3>
                <p className="mt-4 text-[12px] leading-[1.85] text-[#C2C9D6] sm:text-[15px]">
                  {t.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* FRAMEWORKS */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Kuwait Cybersecurity & Data Protection Regulatory Frameworks
            Explained
          </h2>
          <p className={leadClass}>
            Kuwait organizations - particularly CITRA licensees, banks, and
            government entities - often operate under two or more overlapping
            regulatory instruments simultaneously. Understanding which
            frameworks apply to your business is critical for scoping compliant
            security testing and compliance audits. Because CBK&apos;s
            cybersecurity framework and Kuwait&apos;s National Cybersecurity
            Framework both draw substantially from ISO 27001, NIST CSF and PCI
            DSS, most organizations benefit from building a unified ISMS as the
            shared control foundation, then layering Kuwait-specific evidence on
            top.
          </p>
          <h3 className={`${h3Class} mt-14`}>
            The Primary Kuwait Cybersecurity & Data Protection Frameworks
          </h3>
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {frameworks.map((f) => (
              <article key={f.title} className={blueCardClass}>
                <h3 className={blueTitleClass}>
                  <Icon
                    icon={f.icon}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[20px]"
                  />
                  {f.title}
                </h3>
                <LabelRows rows={f.rows} />
              </article>
            ))}
          </div>
        </section>

        {/* MATRIX */}
        <section className={sectionClass}>
          <h2 className={h2Class}>Framework Comparison Matrix</h2>
          <p className={leadClass}>
            Use this table to understand which frameworks apply to your
            organization and key compliance obligations:
          </p>
          <DataTable
            headers={[
              "Framework",
              "Applies to",
              "Breach/Incident Reporting",
              "VAPT Requirement",
              "Administering Body",
            ]}
            rows={matrixRows}
            widths={["w-[19%]", "w-[21%]", "w-[22%]", "w-[21%]", "w-[17%]"]}
          />
          <div className="mt-12 flex items-start gap-3 rounded-[10px] border-l-4 border-[#E0A526] bg-[#1A1C22] px-5 py-6 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[14px] 2xl:text-[15px]">
            <Icon
              icon="bi:exclamation-triangle-fill"
              aria-hidden="true"
              className="mt-1 shrink-0 text-[18px] text-[#F5B82E]"
            />
            <p>
              <strong className="font-semibold text-white">
                Multi-Framework Reality
              </strong>
              : A digital bank in Kuwait City offering mobile and internet
              banking services answers to CBK&apos;s CORF for its core financial
              operations, and may also fall under CITRA&apos;s DPPR if it is
              separately licensed for telecom or app-distribution-related
              services, or uses a Kuwait-based cloud provider subject to the
              Cloud Computing Framework&apos;s residency rules. A single
              incident touching customer data could require coordinated
              notification to both CBK and CITRA on different but overlapping
              timelines. ISECURION&apos;s incident response planning accounts
              for this complexity from day one.
            </p>
          </div>
        </section>

        {/* REPORTING TIMELINES */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Kuwait Incident & Breach Reporting Timelines
          </h2>
          <p className={leadClass}>
            Understanding which incidents trigger which reporting obligations -
            and to which authority - is essential for Kuwait organizations
            operating under multiple frameworks. CITRA&apos;s DPPR sets one of
            the strictest breach notification windows in the region at 24 hours,
            while the Cloud Computing Framework and CBK&apos;s CORF each carry
            their own distinct expectations.
          </p>
          <h3 className={`${h3Class} mt-14`}>
            Complete Incident & Breach Reporting Reference
          </h3>
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {reportingCards.map((c) => (
              <article
                key={c.title}
                className="rounded-[12px] border-l-4 border-[#1F6BFF] bg-[#0A1020] p-5 sm:p-7"
              >
                <h4 className="flex items-start gap-2 text-[15px] font-bold uppercase leading-[1.3] text-[#E4E9F1] sm:text-[21px]">
                  <Icon
                    icon={c.icon}
                    aria-hidden="true"
                    className={`mt-1 shrink-0 text-[20px] ${c.iconColor}`}
                  />
                  {c.title}
                </h4>
                <LabelRows rows={c.rows} />
              </article>
            ))}
          </div>
        </section>

        {/* PARALLEL OBLIGATIONS */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Parallel Reporting Obligations: The Real Complexity
          </h2>
          <p className={leadClass}>
            A single incident often triggers{" "}
            <strong className="font-semibold text-white">
              simultaneous, not sequential, reporting obligations
            </strong>{" "}
            across different regulators. For example:
          </p>
          <div className="mt-10 rounded-[12px] border-l-4 border-[#1F6BFF] bg-gradient-to-r from-[#121A2A] to-[#161C27] p-5 sm:p-9">
            <h3 className="text-[15px] font-bold text-white sm:text-[21px]">
              Example: Ransomware Attack on a Kuwait City Digital Bank Using a
              Local Cloud Provider
            </h3>
            <CheckList items={parallelExample} />
            <p className="mt-6 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[15px] 2xl:text-[17px]">
              <strong className="font-semibold text-white">
                Total Regulatory Notifications Required:
              </strong>{" "}
              Potentially 2-3 separate authorities/obligations across a 24-72
              hour window. ISECURION&apos;s incident response programme builds
              in parallel notification workflows to ensure none of these
              deadlines are missed.
            </p>
          </div>
        </section>

        {/* CRITICAL INFRASTRUCTURE */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Critical Infrastructure & Sector Obligations in Kuwait
          </h2>
          <p className={leadClass}>
            Kuwait&apos;s National Cybersecurity Framework, jointly overseen by
            CITRA and the National Cybersecurity Center (NCSC), sets mandatory
            baseline requirements for government entities and organizations
            operating critical national infrastructure. The Central Bank of
            Kuwait&apos;s regulatory research explicitly identifies the banking
            sector as part of Kuwait&apos;s critical national infrastructure,
            reflecting the systemic importance of financial services alongside
            energy, telecom and utilities.
          </p>

          <h3 className={`${h3Class} mt-14`}>
            Who Falls Within Scope of Kuwait&apos;s Critical Infrastructure
            Expectations?
          </h3>
          <p className={leadClass}>
            Organizations are most likely to face heightened NCSC or CITRA
            scrutiny if any of the following apply:
          </p>
          <CheckList items={cniScope} />

          <h3 className={`${h3Class} mt-14`}>
            Kuwait National Cybersecurity Framework Structure
          </h3>
          <p className={leadClass}>
            Kuwait&apos;s National Cybersecurity Framework, developed jointly by
            CITRA and the NCSC, provides mandatory cybersecurity requirements
            organized around governance and technical control domains:
          </p>
          <DataTable
            headers={["Area", "Focus", "Representative Requirements"]}
            rows={ncfRows}
            widths={["w-[23%]", "w-[25%]", "w-[52%]"]}
          />

          <h3 className={`${h3Class} mt-16`}>Critical Sectors Across Kuwait</h3>
          <p className={leadClass}>
            Here are the sectors most frequently subject to heightened
            cybersecurity expectations in Kuwait:
          </p>
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {sectors.map((s) => (
              <article
                key={s.title}
                className={`${blueCardClass} bg-[#070C1C]`}
              >
                <h4 className={blueTitleClass}>
                  <Icon
                    icon={s.icon}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[20px]"
                  />
                  {s.title}
                </h4>
                <p className="mt-4 text-[12px] leading-[1.85] text-[#C2C9D6] sm:text-[15px]">
                  {s.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* INCIDENT RESPONSE */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Emergency Incident Response & Breach Notification Services
          </h2>
          <p className={leadClass}>
            When a security incident occurs, your organization needs rapid,
            coordinated response combining technical containment, forensic
            investigation, regulatory notification, and business continuity
            activation. ISECURION provides 24/7 emergency incident response with
            &lt;15-minute critical incident SLA, DFIR expertise, and integrated
            breach notification support aligned to Kuwait&apos;s CITRA and CBK
            regulatory timelines.
          </p>
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {irServices.map((s) => (
              <article
                key={s.title}
                className={blueCardClass.replace(
                  "bg-[#0E1522]",
                  "bg-transparent",
                )}
              >
                <h3 className={blueTitleClass}>
                  <Icon
                    icon={s.icon}
                    aria-hidden="true"
                    className={`mt-1 shrink-0 text-[20px] ${s.iconColor}`}
                  />
                  {s.title}
                </h3>
                <LabelRows rows={s.rows} />
              </article>
            ))}
          </div>
        </section>

        {/* MANAGED SOC */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Managed SOC Services: 24/7 Threat Detection & Response
          </h2>
          <p className={leadClass}>
            Beyond emergency response, ISECURION offers managed Security
            Operations Center (SOC) services providing continuous monitoring,
            automated threat detection, and rapid incident escalation to meet
            Kuwait&apos;s tight 24-hour CITRA and CBK reporting expectations.
          </p>
          <Callout
            icon="bi:clock-history"
            title="Why Managed SOC Matters for Kuwait's 24-Hour Reporting Window"
          >
            CITRA&apos;s 24-hour DPPR breach notification requirement is one of
            the tightest in the region - without 24/7 monitoring, a licensee may
            not even discover an incident until well into that window has
            already elapsed. ISECURION&apos;s managed SOC uses AI-driven threat
            detection, behavioral analytics, and automated alerting to identify
            incidents within minutes, not hours, giving your organization a
            realistic chance to meet Kuwait&apos;s regulatory timelines while
            containing damage.
          </Callout>
          <h3 className="mt-14 text-[16px] font-semibold text-white sm:text-[19px]">
            Managed SOC Service Levels
          </h3>
          <DataTable
            headers={[
              "Service Level",
              "Detection Capability",
              "Response SLA",
              "Ideal For",
            ]}
            rows={socRows}
            widths={["w-[22%]", "w-[33%]", "w-[17%]", "w-[28%]"]}
          />
        </section>

        {/* COMPLIANCE AUDIT */}
        <section className={sectionClass}>
          <h2 className={h2Class}>Compliance Audit & Certification Services</h2>
          <p className={leadClass}>
            Compliance audits assess your organization&apos;s alignment against
            specific regulatory frameworks, identify control gaps, and provide
            remediation guidance. ISECURION conducts compliance audits against
            Kuwait&apos;s major frameworks plus international standards (ISO
            27001, SOC 2) with evidence mapping across overlapping requirements
            to reduce duplicate audit effort.
          </p>
          <h3 className="mt-14 text-[16px] font-semibold text-white sm:text-[19px]">
            Compliance Audit Services Offered
          </h3>
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {auditServices.map((s) => (
              <article
                key={s.title}
                className={blueCardClass.replace(
                  "bg-[#0E1522]",
                  "bg-transparent",
                )}
              >
                <h4 className={blueTitleClass}>
                  <Icon
                    icon={s.icon}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[20px]"
                  />
                  {s.title}
                </h4>
                <LabelRows rows={s.rows} />
              </article>
            ))}
          </div>
        </section>

        {/* REGIONS */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Region-Wise VAPT & Compliance Services Across Kuwait
          </h2>
          <p className={leadClass}>
            ISECURION delivers comprehensive VAPT and compliance services across
            Kuwait City, Hawalli, Ahmadi, Farwaniya, Jahra and Mubarak
            Al-Kabeer. Each region has distinct regulatory emphasis and industry
            composition - we tailor our approach accordingly.
          </p>
          <div className="mt-10 space-y-9">
            {regions.map((r) => (
              <article
                key={r.name}
                className="rounded-[14px] border-l-[6px] border-[#1F6BFF] bg-[#0E1522] p-5 sm:p-12"
              >
                <h3 className="flex items-center gap-2 text-[19px] font-bold text-[#2F7BFF] sm:text-[32px]">
                  <Icon
                    icon="bi:geo-alt"
                    aria-hidden="true"
                    className="shrink-0 text-[26px]"
                  />
                  {r.heading ?? `${r.name} VAPT & Compliance Services`}
                </h3>
                <p className="mt-5 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[15px] 2xl:text-[17px]">
                  <strong className="font-semibold text-white">
                    Regulatory Focus:
                  </strong>{" "}
                  {r.regulatory}
                </p>
                <p className="mt-3 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[15px] 2xl:text-[17px]">
                  <strong className="font-semibold text-white">
                    Industry Focus:
                  </strong>{" "}
                  {r.industry}
                </p>
                <h4 className="mt-7 text-[15px] font-bold text-[#2F7BFF] sm:text-[19px]">
                  {r.servicesLabel ?? `${r.name}-Specific Services:`}
                </h4>
                <CheckList items={r.services} />
                {r.note && (
                  <p className="mt-6 text-[12px] leading-[1.9] text-[#C2C9D6] sm:text-[15px] 2xl:text-[17px]">
                    {r.note}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* IMPLEMENTATION ROADMAP */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Implementation Roadmap: Building Security Maturity Across
            Prevention, Detection & Response
          </h2>
          <p className={leadClass}>
            Moving from reactive incident response to proactive security
            maturity requires a phased implementation approach. Here&apos;s how
            ISECURION typically structures security transformation for Kuwait
            organizations:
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

          <h3 className="mt-16 text-[16px] font-semibold text-white sm:text-[19px]">
            Typical Implementation Timeline
          </h3>
          <DataTable
            headers={[
              "Organization Size",
              "Total Timeline",
              "VAPT Duration",
              "Compliance Audit Duration",
            ]}
            rows={timelineRows}
            widths={["w-[32%]", "w-[18%]", "w-[19%]", "w-[31%]"]}
          />
          <Callout
            icon="bi:calendar-check"
            title="2026 Reality: CORF and Active CITRA Enforcement Raise the Bar"
          >
            Organizations that haven&apos;t yet implemented 24-hour CITRA breach
            notification readiness, CBK&apos;s new CORF baseline self-assessment
            process, or National Cybersecurity Framework data classification
            should plan for accelerated Phase 1-2 (rapid baseline assessment +
            playbook development) starting immediately. The typical 8-12 month
            timeline is ideal for mature organizations - newer ones may need a
            3-4 month fast-track with higher resource investment. Contact
            ISECURION for a tailored proposal and cost estimate specific to your
            organization&apos;s size and scope.
          </Callout>
        </section>
      </div>

      <FAQSection
        variant="insight"
        // eyebrow="FAQ'S"
        title="Frequently Asked Questions: VAPT, Compliance & Incident Response in Kuwait"
        faqs={faqs}
      />

      <InsightCTA
        heading="Is Your Kuwait Organization Ready for 2026's Cybersecurity Enforcement?"
        paragraph="From CITRA's 24-hour breach notification window to CBK's new CORF requirements - ISECURION helps you meet every regulatory requirement while genuinely reducing cyber risk."
        buttons={[
          {
            href: "/company/contact",
            content: "Get Your Free Security Assessment",
          },
        ]}
      />
    </main>
  );
}

export default Page;
