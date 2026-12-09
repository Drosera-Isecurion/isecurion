"use client";
import { useRef, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import InsightCTA from "../../../components/ui/InsightCTA";
import { saudiArabiaVaptServices } from "../../../services/api/contact";
import FAQSection from "../../../components/sections/FAQSection";

interface SaudiFormData {
  email: string;
  companyname: string;
  phonenumber: string;
  need: string;
  location: string;
  consent: boolean;
}

const needOptions = [
  "VAPT / Penetration Testing",
  "NCA ECC-2:2024 Compliance",
  "NCNICC-1:2025 Baseline Readiness",
  "SAMA CSF Compliance",
  "PDPL Data Protection Compliance",
  "ISO 27001 / SOC 2 / ISO 42001",
  "Managed SOC",
  "Incident Response / DFIR",
  "Other",
];

const locationOptions = [
  "Riyadh",
  "Jeddah",
  "Dammam / Khobar (Eastern Province)",
  "Mecca",
  "Medina",
  "NEOM / Vision 2030 Giga-Projects",
  "Other Saudi City",
  "Outside Saudi Arabia",
];

const guideCovers = [
  "VAPT methodologies across 6+ testing domains (web, mobile, API, network, cloud, OT)",
  "Multi-framework compliance mapping across NCA ECC-2:2024, NCNICC-1:2025, SAMA CSF and PDPL",
  "Cybersecurity Saudization requirements and how to plan around them",
  "Breach notification procedures across PDPL (SDAIA) and SAMA's 72-hour incident window",
  "Critical National Infrastructure designation and sector-specific obligations",
  "24/7 managed SOC operations with <15-minute critical incident SLA",
  "Digital forensics, ransomware negotiation and recovery services",
  "Implementation roadmaps with timelines and cost estimates",
];

const stats = [
  ["500+", "Completed VAPT Engagements"],
  ["3", "Core Saudi Regulatory Frameworks"],
  ["72 Hrs", "PDPL / SAMA Incident Notification"],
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
    "AWS/Azure/GCP misconfigurations, insecure storage buckets, overpermissioned IAM roles, data residency validation for data hosted in the Kingdom",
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
    text: "AWS, Azure, GCP configuration review. IAM role analysis. Storage bucket access controls. Compliance mapping to NCA's Cloud Cybersecurity Controls (CCC) and data residency expectations.",
  },
  {
    icon: "bi:gear",
    title: "OT/ICS Security Testing",
    text: "Industrial control system (SCADA, PLC) assessment for oil, gas and utilities. Non-disruptive testing methodologies. Network segmentation review. Remote access assessment. Safety system validation.",
  },
];

const frameworks = [
  {
    icon: "bi:shield-fill-check",
    title: "NCA Essential Cybersecurity Controls (ECC-2:2024)",
    rows: [
      [
        "Scope",
        "Government entities, Critical National Infrastructure operators, and - under NCNICC-1:2025 - baseline coverage of essentially all private-sector companies",
      ],
      ["Administered by", "National Cybersecurity Authority (NCA)"],
      [
        "Key Requirements",
        "4 domains, 28 subdomains, ~110 controls; cybersecurity Saudization mandate; data residency and cloud audit-rights expectations",
      ],
      [
        "VAPT Requirement",
        "Independent security testing and evidence of remediation expected as part of ECC compliance assessment",
      ],
    ],
  },
  {
    icon: "bi:diagram-3",
    title: "NCNICC-1:2025",
    rows: [
      [
        "Scope",
        "All private-sector companies operating in Saudi Arabia, regardless of CNI designation",
      ],
      ["Administered by", "National Cybersecurity Authority (NCA)"],
      [
        "Key Requirements",
        "SME-focused baseline cybersecurity controls, released January 2026 to extend NCA's mandatory reach beyond CNI operators",
      ],
      [
        "Impact",
        "Startups and SMEs that previously considered NCA frameworks optional now fall within scope of mandatory baseline requirements",
      ],
    ],
  },
  {
    icon: "bi:cash-coin",
    title: "SAMA Cyber Security Framework (CSF)",
    rows: [
      [
        "Scope",
        "Banks, insurers, finance companies, credit bureaus, payment service providers and fintechs",
      ],
      ["Administered by", "Saudi Central Bank (SAMA)"],
      [
        "Key Requirements",
        "4 domains (Leadership & Governance, Risk Management & Compliance, Operations & Technology, Third-Party Cyber Security); minimum Maturity Level 3 (Defined) mandatory; named CISO reporting to CEO/board",
      ],
      [
        "VAPT Requirement",
        "Annual independent penetration testing; quarterly vulnerability scans on critical systems, annual on all in-scope systems",
      ],
    ],
  },
  {
    icon: "bi:file-lock",
    title: "PDPL (Royal Decree No. M/19 of 2021)",
    rows: [
      [
        "Scope",
        "Any organization processing personal data of individuals in Saudi Arabia, including extraterritorial reach for organizations outside the Kingdom",
      ],
      [
        "Administered by",
        "Saudi Data & Artificial Intelligence Authority (SDAIA), supported by the National Data Management Office (NDMO)",
      ],
      [
        "Key Requirements",
        "Explicit consent as default lawful basis, data subject rights, controller registration on SDAIA's National Data Governance Platform, DPO appointment for large-scale/sensitive processing",
      ],
      [
        "Penalties",
        "Administrative fines up to SAR 5 million (doubling for repeat offenses); up to 2 years' imprisonment and SAR 3 million for unauthorized disclosure of sensitive data; 72-hour breach notification to SDAIA",
      ],
    ],
  },
];

const matrixRows = [
  [
    "NCA ECC-2:2024",
    "Government, CNI operators",
    "Per NCA Incident Reporting Portal",
    "Independent testing expected",
    "Contract restrictions, mandated remediation",
  ],
  [
    "NCNICC-1:2025",
    "All private-sector companies",
    "Baseline reporting expectations",
    "Baseline security testing",
    "Regulatory sanction (evolving enforcement)",
  ],
  [
    "SAMA CSF",
    "Banks, financial institutions",
    "72 hours (major incidents)",
    "Annual VAPT required",
    "Fines, onboarding restrictions",
  ],
  [
    "PDPL",
    "Any org processing personal data in KSA",
    "72 hours (SDAIA, no materiality threshold)",
    "Recommended for Article 22 safeguards",
    "Up to SAR 5M (admin) / SAR 3M + imprisonment (criminal)",
  ],
];

const reportingCards = [
  {
    icon: "bi:file-lock-fill",
    iconColor: "text-[#F5B82E]",
    title: "PDPL Personal Data Breach",
    rows: [
      [
        "Reporting Timeline",
        "72 hours from becoming aware, per Article 24 of the Implementing Regulations - no materiality threshold",
      ],
      [
        "Recipient",
        "SDAIA, via the National Data Governance Platform (dgp.sdaia.gov.sa)",
      ],
      [
        "What Triggers It",
        "Any breach that may harm personal data or data subjects' rights and interests, regardless of apparent size or impact",
      ],
      [
        "Penalty for Late/No Report",
        "Administrative fines up to SAR 5 million, doubling for repeat offenses",
      ],
      [
        "What Must Be Included",
        "Description of the incident, category and estimated number of affected individuals, assessment of potential consequences, containment and prevention measures",
      ],
    ],
  },
  {
    icon: "bi:bank",
    iconColor: "text-[#F0384A]",
    title: "SAMA Major Cyber Incident",
    rows: [
      [
        "Reporting Timeline",
        "72 hours for major incidents affecting financial services or customer data",
      ],
      ["Recipient", "Saudi Central Bank (SAMA)"],
      [
        "What Triggers It",
        "Cyber security incidents meeting SAMA's significance threshold, per the institution's documented Cyber Incident Response Plan (CIRP)",
      ],
      [
        "Penalty for Non-Compliance",
        "SAMA supervisory enforcement action, fines, and onboarding restrictions for regulated entities",
      ],
      [
        "What Must Be Included",
        "Incident summary, systems impacted, containment status, post-incident review findings once complete",
      ],
    ],
  },
  {
    icon: "bi:shield-fill-check",
    iconColor: "text-[#2DB87A]",
    title: "NCA ECC-Designated Entity Incident",
    rows: [
      [
        "Reporting Timeline",
        "Via the NCA's mandatory Incident Reporting Portal, per entity-specific NCA guidance",
      ],
      ["Recipient", "National Cybersecurity Authority"],
      [
        "What Triggers It",
        "Cybersecurity incidents affecting government entities, Critical National Infrastructure, or NCA-designated organizations",
      ],
      [
        "Consequence of Poor Handling",
        "Regulatory sanctions, restrictions from government contracts, escalated enforcement action",
      ],
      [
        "What Must Be Included",
        "Incident classification, impact assessment, containment status, remediation plan aligned to ECC domains",
      ],
    ],
  },
  {
    icon: "bi:cpu",
    iconColor: "text-[#2F7BFF]",
    title: "Critical National Infrastructure / OT Incident",
    rows: [
      [
        "Reporting Timeline",
        "Sector-dependent, coordinated through NCA and relevant sector regulator",
      ],
      [
        "Recipient",
        "NCA, plus sector-specific bodies (e.g., SAMA for financial infrastructure, CST for telecom)",
      ],
      [
        "What Triggers It",
        "Incidents affecting energy, water, telecom, healthcare, transport or banking infrastructure systems",
      ],
      [
        "Direction of Travel",
        "NCNICC-1:2025 signals tighter, more standardized reporting expectations extending well beyond formally designated CNI operators",
      ],
      [
        "What Must Be Included",
        "Impact assessment, containment status, coordination with sector regulator",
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
        "Banks, fintechs and government suppliers often owe simultaneous notifications on overlapping timelines",
      ],
      [
        "Example",
        "A SAMA-regulated bank with government-facing services may need parallel 72-hour SAMA and 72-hour PDPL notifications, plus internal NCA-aligned incident procedures, for the same incident",
      ],
      [
        "Best Practice",
        "Pre-drafted, framework-specific notification templates and a single incident response playbook that maps every applicable deadline",
      ],
    ],
  },
  {
    icon: "bi:person-badge",
    iconColor: "text-[#21C6E8]",
    title: "Cybersecurity Saudization Consideration",
    rows: [
      [
        "Requirement",
        "ECC-2:2024 mandates that cybersecurity roles be filled by qualified Saudi nationals",
      ],
      [
        "Impact on Incident Response",
        "Organizations building or expanding in-house SOC and incident response teams need to plan resourcing around this requirement",
      ],
      [
        "Common Approach",
        "Combine a Saudi-national-led internal function with an external managed SOC and incident response retainer to maintain 24/7 coverage while meeting Saudization expectations for core roles",
      ],
    ],
  },
];

const parallelExample = [
  [
    "SAMA Timeline (72 hours):",
    "Report the major incident to SAMA given the impact on banking operations and customer data",
  ],
  [
    "PDPL Timeline (72 hours):",
    "Notify SDAIA of the personal data breach and affected individuals within 72 hours, in parallel",
  ],
  [
    "NCA-Aligned Procedures (Parallel):",
    "If the bank's infrastructure is NCA-designated, trigger internal ECC-aligned escalation procedures",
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
  "You operate in energy generation, distribution, oil and gas, or petrochemicals",
  "You provide water treatment, desalination or utilities services",
  "You operate telecommunications infrastructure regulated by CST",
  "You are a bank, insurer, or financial market infrastructure operator regulated by SAMA",
  "You operate healthcare systems, hospitals or health information exchanges",
  "You provide transport, logistics, port or aviation infrastructure",
  "You are a government entity, ministry or government-affiliated body",
  "You are a government contractor or vendor processing or hosting government data",
  "You have been specifically designated by the NCA and notified of in-scope status",
];

const eccRows = [
  [
    "Cybersecurity Governance",
    "Strategy, policy, roles and responsibilities",
    "Executive accountability, documented cybersecurity programme, Saudization of key roles",
  ],
  [
    "Cybersecurity Defense",
    "Asset management, IAM, infrastructure protection",
    "Asset inventory (including cloud-hosted assets), MFA for privileged access, encryption at rest and in transit",
  ],
  [
    "Cybersecurity Resilience",
    "Business continuity, disaster recovery, incident management",
    "Documented and tested recovery plans with defined RPO/RTO, incident response and escalation procedures",
  ],
  [
    "Third-Party & Cloud Cybersecurity",
    "Vendor risk, cloud service agreements, data residency",
    "Cloud provider audit rights, sensitive data residency within the Kingdom, third-party risk assessments",
  ],
];

const sectors = [
  {
    icon: "bi:lightning",
    title: "Energy & Petrochemicals",
    text: "Oil and gas production, electricity generation and distribution, petrochemical processing. High concentration of OT/ICS environments requiring specialized SCADA security testing alongside standard ECC compliance.",
  },
  {
    icon: "bi:telephone-fill",
    title: "Telecommunications",
    text: "Mobile operators, broadband and data center providers. Regulated by CST (Communications, Space and Technology Commission) alongside NCA baseline expectations. Critical for national digital infrastructure.",
  },
  {
    icon: "bi:cash-coin",
    title: "Banking & Finance",
    text: "Banks, insurers, payment processors, financial market infrastructure. SAMA-regulated with mandatory Maturity Level 3 CSF compliance. Designated CNI for systemic economic impact.",
  },
  {
    icon: "bi:hospital",
    title: "Healthcare",
    text: "Hospitals, large clinics, health information systems. Increasingly in scope for NCA baseline controls given the sensitivity of patient data under PDPL alongside sector-specific expectations.",
  },
  {
    icon: "bi:building",
    title: "Government & Public Administration",
    text: "Ministries, authorities, government-affiliated bodies and their contractors/vendors. Full NCA ECC-2:2024 compliance mandatory, including cybersecurity Saudization for relevant roles.",
  },
  {
    icon: "bi:buildings",
    title: "Vision 2030 Giga-Projects",
    text: "NEOM, Red Sea, Qiddiya and other giga-project developments. Rapidly growing digital and smart-infrastructure footprint requiring security programmes built alongside construction, not retrofitted after launch.",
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
        "SDAIA (PDPL), SAMA (financial sector), and the NCA Incident Reporting Portal as applicable",
      ],
      [
        "Compliance",
        "Pre-drafted templates aligned to each framework's specific requirements",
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
        "Aligned to Saudi Timelines",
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
    "Banks, NCA-designated entities, CNI operators",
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
    icon: "bi:shield-fill-check",
    title: "NCA ECC-2:2024 Readiness",
    rows: [
      [
        "Coverage",
        "4-domain, 28-subdomain, ~110-control gap analysis and remediation",
      ],
      [
        "Deliverable",
        "ECC compliance roadmap, cloud audit-rights documentation, Saudization planning support",
      ],
      ["Regulator Ready", "Evidence formatted for NCA compliance assessment"],
      ["Timeline", "3-6 weeks depending on scope"],
    ],
  },
  {
    icon: "bi:bank",
    title: "SAMA CSF Compliance",
    rows: [
      [
        "Coverage",
        "Governance, risk management, operations & technology, third-party cyber security",
      ],
      [
        "Deliverable",
        "Maturity Level 3/4 gap analysis, remediation roadmap, annual self-assessment support",
      ],
      [
        "Testing",
        "Annual independent penetration testing, quarterly vulnerability scans",
      ],
      ["Timeline", "3-6 weeks depending on institution size"],
    ],
  },
  {
    icon: "bi:file-lock",
    title: "PDPL Data Protection Compliance",
    rows: [
      [
        "Data Mapping",
        "Inventory of personal data collection, processing, storage",
      ],
      [
        "Registration Support",
        "National Data Governance Platform registration where thresholds apply",
      ],
      [
        "Technical Safeguards",
        "Encryption, access controls, data retention review",
      ],
      [
        "DPIA Support",
        "Data Protection Impact Assessment facilitation and DPO appointment guidance",
      ],
    ],
  },
  {
    icon: "bi:robot",
    title: "ISO 42001 (AI Management System)",
    rows: [
      ["Emerging Need", "First comprehensive AI governance standard"],
      [
        "Assessment",
        "AI system inventory, risk assessment, governance framework",
      ],
      [
        "Controls",
        "Bias detection, transparency, explainability, robustness testing",
      ],
      [
        "Relevance",
        "Increasingly referenced by SDAIA and NCA guidance for organizations deploying AI systems",
      ],
    ],
  },
];

const regions = [
  {
    name: "Riyadh",
    regulatory:
      "NCA ECC-2:2024 (government entities and CNI), SAMA CSF (financial sector headquarters), PDPL, NCNICC-1:2025",
    industry:
      "Government, banking and finance, real estate, professional services, technology and startups",
    services: [
      [
        "NCA ECC Compliance:",
        "Government entities and their contractors/vendors - core requirement for public-sector engagement",
      ],
      [
        "Banking & Finance VAPT:",
        "SAMA headquartered in Riyadh - dense concentration of SAMA-regulated banks and fintechs",
      ],
      [
        "Government Contractor Readiness:",
        "Security testing and compliance evidence for organizations processing or hosting government data",
      ],
      [
        "Startup & SME NCNICC-1:2025 Readiness:",
        "Baseline cybersecurity compliance for Riyadh's growing startup ecosystem",
      ],
      [
        "Real Estate & PropTech Security:",
        "Property management platforms, smart building systems, tenant data protection",
      ],
      [
        "PDPL Compliance:",
        "Core data protection baseline for all Riyadh-based organizations processing personal data",
      ],
    ],
    note: "As Saudi Arabia's capital and seat of government, Riyadh hosts the highest concentration of NCA-designated government entities and SAMA-regulated financial institutions, meaning many organizations navigate two or three overlapping frameworks simultaneously.",
  },
  {
    name: "Jeddah",
    regulatory:
      "PDPL baseline, NCA ECC where applicable (port and logistics infrastructure), NCNICC-1:2025",
    industry:
      "Trade and logistics, retail, hospitality, healthcare, manufacturing",
    services: [
      [
        "Port & Logistics Security:",
        "Jeddah Islamic Port systems, freight management, supply-chain visibility platforms",
      ],
      [
        "Retail & E-commerce VAPT:",
        "Web application, mobile app, payment integration security for the Kingdom's commercial hub",
      ],
      [
        "Hospitality & Hajj/Umrah Tech:",
        "Booking platforms, visitor management systems, seasonal capacity handling for Mecca-bound traffic",
      ],
      [
        "Healthcare Sector Security:",
        "Hospital and clinic systems, patient data protection aligned to PDPL",
      ],
      [
        "Manufacturing IT/OT Security:",
        "Industrial control system assessment, factory network security",
      ],
      [
        "PDPL Compliance:",
        "Core data protection requirement across all organizations",
      ],
    ],
    note: "",
  },
  {
    name: "Dammam & Khobar",
    heading: "Dammam & Khobar (Eastern Province) VAPT Services",
    servicesLabel: "Eastern Province Services:",
    regulatory:
      "NCA ECC-2:2024 (heavy CNI concentration), PDPL, SAMA CSF for regional financial operations",
    industry: "Energy, oil and gas, petrochemicals, industrial manufacturing",
    services: [
      [
        "Energy & Petrochemical OT Security:",
        "Industrial control system assessment for the Kingdom's core oil, gas and petrochemical infrastructure",
      ],
      [
        "SCADA & ICS Testing:",
        "Non-disruptive security testing methodologies for critical energy production systems",
      ],
      [
        "Industrial Manufacturing Security:",
        "Factory networks, process control systems, supply chain integration",
      ],
      [
        "Port & Maritime Security:",
        "King Abdulaziz Port and related logistics infrastructure",
      ],
      [
        "NCA ECC Full-Scope Compliance:",
        "Given the density of CNI operators in the region, comprehensive ECC-2:2024 alignment is typically required, not just NCNICC-1:2025 baseline",
      ],
      [
        "PDPL Baseline Compliance:",
        "Core data protection requirement across all organizations",
      ],
    ],
    note: "Given the Eastern Province's role as the heart of Saudi Arabia's energy sector, organizations here benefit from OT/ICS-focused security testing alongside standard IT VAPT to cover the full industrial attack surface.",
  },
  {
    name: "NEOM & Vision 2030",
    heading: "NEOM & Vision 2030 Giga-Project VAPT & Compliance",
    servicesLabel: "Giga-Project Specific Services:",
    regulatory:
      "NCA ECC-2:2024, PDPL (data residency and cross-border transfer particularly relevant), cloud audit-rights expectations",
    industry:
      "Smart city infrastructure, tourism and hospitality, technology, renewable energy",
    services: [
      [
        "Smart City Infrastructure Security:",
        "IoT and connected-building security testing for greenfield smart-city developments",
      ],
      [
        "Security by Design:",
        "Building cybersecurity into infrastructure from the ground up rather than retrofitting after launch",
      ],
      [
        "Cloud & Data Residency Compliance:",
        "NCA-aligned cloud provider audit-rights validation and data residency architecture",
      ],
      [
        "Renewable Energy OT Security:",
        "Industrial control system assessment for solar, wind and green hydrogen infrastructure",
      ],
      [
        "Tourism & Hospitality Tech:",
        "Booking platforms, visitor management, guest data protection",
      ],
      [
        "International Investor Due Diligence:",
        "Security posture documentation supporting international partnerships and funding",
      ],
    ],
    note: "Because giga-projects like NEOM are built from a greenfield state, they offer a rare opportunity to embed NCA ECC and PDPL compliance directly into infrastructure architecture rather than retrofitting it onto legacy systems.",
  },
  {
    name: "Mecca & Medina",
    servicesLabel: "Mecca & Medina Services:",
    regulatory:
      "PDPL (high-volume visitor data processing), NCA baseline expectations for critical seasonal infrastructure",
    industry:
      "Hajj and Umrah services, hospitality, transportation, religious tourism technology",
    services: [
      [
        "Hajj & Umrah Platform Security:",
        "High-volume visitor registration, permit and crowd management system testing",
      ],
      [
        "Seasonal Capacity & Resilience Testing:",
        "Load and security testing for platforms managing peak pilgrimage season traffic",
      ],
      [
        "Hospitality Sector VAPT:",
        "Hotel and accommodation booking systems, guest data protection",
      ],
      [
        "Transportation & Logistics Security:",
        "Transit management systems supporting pilgrim movement",
      ],
      [
        "Cross-Border Visitor Data Compliance:",
        "PDPL considerations for international pilgrim data processing",
      ],
      [
        "PDPL Baseline Compliance:",
        "Core data protection requirement given the scale of personal data processed during peak seasons",
      ],
    ],
    note: "",
  },
];

const roadmapPhases = [
  {
    title: "Phase 1: Assess (Months 0-1)",
    items: [
      [
        "Regulatory Classification:",
        "Determine which Saudi frameworks apply to your organization (NCA ECC, NCNICC-1:2025, SAMA CSF, PDPL)",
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
        "Saudization Planning:",
        "Assess current cybersecurity staffing against ECC-2:2024's Saudi-national requirement for cybersecurity roles",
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
        "Document incident discovery, triage, escalation, notification procedures aligned to regulatory timelines",
      ],
      [
        "ISMS Foundation:",
        "Develop ISO 27001-aligned ISMS as unified evidence base, since NCA ECC and SAMA CSF both draw on ISO 27001 and NIST CSF",
      ],
      [
        "Vulnerability Management Program:",
        "Establish continuous scanning, patch management, remediation tracking",
      ],
      [
        "Data Governance:",
        "National Data Governance Platform registration assessment, data mapping for PDPL compliance",
      ],
      [
        "Vendor Risk Framework:",
        "Supplier assessment, contractual security requirements, cloud audit-rights clauses",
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
        "Stand up 24/7 threat detection for rapid regulatory reporting readiness",
      ],
      [
        "Incident Response Testing:",
        "Tabletop exercises, breach simulation, regulator notification dry-runs",
      ],
      [
        "Data Protection Program:",
        "Data mapping, classification, handling procedures for PDPL compliance",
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
        "Pre-compliance assessment against ISO 27001, NCA ECC control set",
      ],
      [
        "Penetration Testing:",
        "Full-scope VAPT to validate control effectiveness post-implementation",
      ],
      [
        "Third-Party Audit:",
        "External auditor assessment for ISO 27001 certification, SOC 2 readiness",
      ],
      [
        "Gap Remediation:",
        "Address audit findings before formal certification or NCA assessment",
      ],
      [
        "Regulatory Submission:",
        "Evidence package preparation for framework-specific audits (NCA, SAMA, etc.)",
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
        "Business Continuity Testing:",
        "Regular NCA-aligned DRP/BCP exercises, recovery time validation",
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
    question:
      "What is the difference between a vulnerability assessment and a penetration test?",
    answer: (
      <>
        <strong>Vulnerability Assessment:</strong> Automated tools scan for known flaws. You get a list of weaknesses with severity ratings and remediation guidance. Typically completed in 1-2 days and costs less. Good for baseline identification and compliance evidence.
        <br /><br />
        <strong>Penetration Testing:</strong> Security professionals simulate real-world attacks, demonstrating actual exploitability. Goes beyond known flaws to find business-logic vulnerabilities, chain multiple issues, test detection and response. Takes 1-3 weeks and costs more. Essential for high-risk systems and regulatory compliance (both NCA ECC and SAMA CSF expect independent penetration testing, not just automated assessment).
        <br /><br />
        <strong>Best Practice:</strong> Use vulnerability assessment for continuous baseline monitoring (quarterly for critical systems under SAMA CSF), penetration testing for annual compliance and pre-deployment validation.
      </>
    ),
  },
  {
    question:
      "My organization processes personal data in Saudi Arabia. What is PDPL and what are my obligations?",
    answer: (
      <>
        <strong>PDPL (Personal Data Protection Law):</strong> Royal Decree No. M/19 of 2021, fully enforced since 14 September 2024, applying to any organization processing personal data of individuals in Saudi Arabia - including extraterritorial reach for organizations outside the Kingdom.
        <br /><br />
        <strong>Your Key Obligations:</strong>
        <br />
        • Explicit, freely given opt-in consent as the default lawful basis
        <br />
        • Technical and organizational safeguards (encryption, anonymization, access logs, intrusion detection)
        <br />
        • Data subject rights (access, correction, deletion, portability, objection)
        <br />
        • Controller registration on SDAIA's National Data Governance Platform where thresholds apply
        <br />
        • DPO appointment for large-scale or sensitive-data processing
        <br />
        • 72-hour breach notification to SDAIA with no materiality threshold
        <br /><br />
        <strong>Penalties for Non-Compliance:</strong> Administrative fines up to SAR 5 million per violation, doubling for repeat offenses. Criminal penalties up to 2 years' imprisonment and SAR 3 million for unauthorized disclosure of sensitive data. SDAIA issued 48 enforcement decisions in a single recent review cycle.
        <br /><br />
        <strong>ISECURION Support:</strong> PDPL compliance audit, data mapping, DPIA support, breach notification preparation, NDGP registration guidance.
      </>
    ),
  },
  {
    question:
      "What is the NCA Essential Cybersecurity Controls (ECC) framework and does it apply to my organization?",
    answer: (
      <>
        <strong>NCA ECC:</strong> The Essential Cybersecurity Controls, issued by Saudi Arabia's National Cybersecurity Authority, is the Kingdom's baseline cybersecurity framework. The current version, ECC-2:2024, replaced the original 2018 version and is organized into 4 domains, 28 subdomains and approximately 110 controls.
        <br /><br />
        <strong>Who's In Scope:</strong>
        <br />
        • All government entities - ministries, authorities, agencies
        <br />
        • Critical National Infrastructure operators - energy, water, telecom, healthcare, transport, banking infrastructure
        <br />
        • Government contractors and vendors processing or hosting government data
        <br />
        • Following NCNICC-1:2025, effectively every private-sector company operating in the Kingdom at a baseline level
        <br /><br />
        <strong>What's New in ECC-2:2024:</strong> A cybersecurity Saudization mandate requiring cybersecurity roles to be filled by qualified Saudi nationals, plus data residency responsibility shifted to the National Data Management Office (NDMO).
        <br /><br />
        <strong>ISECURION Support:</strong> Gap assessment against the ECC-2:2024 control set, ISMS development, and remediation roadmap for compliance assessment readiness.
      </>
    ),
  },
  {
    question:
      "My bank or fintech operates under SAMA. What does the Cyber Security Framework require?",
    answer: (
      <>
        <strong>SAMA Cyber Security Framework (CSF):</strong> Applies to all SAMA-regulated entities - banks, insurance companies, financing companies, credit bureaus, payment service providers and fintechs.
        <br /><br />
        <strong>Key Requirements:</strong>
        <br />
        • Named CISO reporting directly to the CEO or an equivalent governing body
        <br />
        • Cybersecurity function organized around 4 domains: Leadership &amp; Governance, Risk Management &amp; Compliance, Operations &amp; Technology, Third-Party Cyber Security
        <br />
        • Minimum Maturity Level 3 (Defined) mandatory across all domains, with Level 4 roadmap for key subdomains
        <br />
        • Annual documented cyber risk assessment
        <br />
        • Documented and tested Cyber Incident Response Plan (CIRP) with a formal CSIRT
        <br />
        • Quarterly vulnerability scans on critical systems, annual on all in-scope systems
        <br />
        • Annual independent penetration testing by a qualified third party
        <br />
        • Notification to SAMA within 72 hours for major incidents
        <br /><br />
        <strong>Enforcement Reality:</strong> A Riyadh-based fintech was fined and barred from onboarding new users in 2023 after failing to demonstrate an effective incident response system.
        <br /><br />
        <strong>ISECURION Support:</strong> SAMA gap assessment, 24/7 managed SOC, annual VAPT, and incident response readiness aligned to SAMA's escalation expectations.
      </>
    ),
  },
  {
    question:
      "My organization operates under multiple Saudi frameworks (e.g., PDPL + NCA ECC + SAMA CSF). How do I coordinate compliance?",
    answer: (
      <>
        <strong>The Multi-Framework Reality:</strong> Most regulated Saudi organizations sit under two or more overlapping frameworks simultaneously. A single incident can trigger DIFFERENT reporting obligations to DIFFERENT regulators on similar but distinct timelines.
        <br /><br />
        <strong>Example: Bank in Riyadh</strong>
        <br />
        • SAMA CSF (72 hours) - major incident affecting financial services or customer data
        <br />
        • PDPL (72 hours) - personal data breach notification to SDAIA, in parallel
        <br />
        • NCA ECC (ongoing) - if the bank's infrastructure is NCA-designated, internal ECC-aligned escalation procedures
        <br /><br />
        <strong>Best Practice Approach:</strong>
        <br />
        1. Build an ISO 27001-aligned ISMS as shared foundation (NCA ECC and SAMA CSF both reference ISO 27001 and NIST CSF)
        <br />
        2. Layer Saudi-specific controls (data residency, Saudization, incident reporting timelines) on top
        <br />
        3. Create a unified compliance dashboard tracking evidence against all applicable frameworks
        <br />
        4. Develop incident response procedures addressing concurrent reporting obligations
        <br /><br />
        <strong>ISECURION Multi-Framework Service:</strong> We audit across all applicable frameworks simultaneously, create unified evidence mapping, and prepare compliance packages addressing overlaps efficiently - reducing duplicate audit effort.
      </>
    ),
  },
  {
    question:
      "What is NCNICC-1:2025 and how does it change compliance obligations for private companies?",
    answer: (
      <>
        <strong>NCNICC-1:2025:</strong> Released by the NCA in January 2026, this framework extends baseline mandatory cybersecurity controls to essentially every private-sector company operating in Saudi Arabia, regardless of whether they are formally designated as Critical National Infrastructure.
        <br /><br />
        <strong>What Changed:</strong> Previously, NCA ECC applied primarily to government entities and CNI operators. NCNICC-1:2025 represents a significant expansion of NCA's regulatory reach, targeting SMEs and startups that previously considered NCA frameworks entirely optional.
        <br /><br />
        <strong>Practical Impact:</strong> Organizations of any size operating in the Kingdom should now conduct a scope assessment to determine their baseline obligations under NCNICC-1:2025, rather than assuming NCA compliance is only relevant to large enterprises or government suppliers.
        <br /><br />
        <strong>ISECURION Support:</strong> NCNICC-1:2025 applicability assessment and baseline compliance roadmap for SMEs and startups newly in scope.
      </>
    ),
  },
  {
    question:
      "How should I structure my incident response team to meet Saudi Arabia's regulatory timelines?",
    answer: (
      <>
        <strong>Challenge:</strong> PDPL's 72-hour SDAIA notification and SAMA's 72-hour major-incident reporting both demand 24/7 detection capability - most organizations can't maintain full in-house IR teams around the clock, especially while meeting ECC-2:2024's cybersecurity Saudization requirements for core roles.
        <br /><br />
        <strong>Common Approaches:</strong>
        <br />
        • <strong>Full In-House:</strong> 24/7 SOC + dedicated IR team, led by Saudi nationals per Saudization requirements. Expensive, complex to staff
        <br />
        • <strong>Managed SOC + On-Call IR:</strong> MSSP handles 24/7 monitoring, internal Saudi-national-led IR lead. Most practical approach for most organizations
        <br />
        • <strong>Hybrid:</strong> In-house day-time team + MSSP night coverage + external IR retainer. Balanced approach that supports Saudization while maintaining round-the-clock coverage
        <br />
        • <strong>Incident Retainer:</strong> No dedicated team; external IR firm on retainer for emergencies. Only viable if low-risk profile
        <br /><br />
        <strong>Recommended for Banks &amp; CNI Operators:</strong> Managed SOC (24/7 detection) + Saudi-national on-call CISO/IR lead + vCISO advisory. This structure allows rapid escalation while minimizing in-house overhead and supporting Saudization compliance.
        <br /><br />
        <strong>ISECURION Offering:</strong> Managed SOC (&lt;15-minute SLA) + vCISO retainer + incident response retainer - covers 24/7 detection, leadership coordination, and emergency response all through single partner.
      </>
    ),
  },
  {
    question:
      "How long does a VAPT engagement typically take and what is involved?",
    answer: (
      <>
        <strong>Timeline Depends on Scope:</strong>
        <br />
        • Single web application: 5-7 business days
        <br />
        • Mobile app (iOS + Android): 3-5 business days
        <br />
        • Mid-size enterprise (network + apps): 2-3 weeks
        <br />
        • NCA/SAMA-scope engagement: 4-6 weeks
        <br />
        • Full red team (APT simulation): 3-4 weeks
        <br /><br />
        <strong>What's Included:</strong>
        <br />
        • Scoping &amp; reconnaissance
        <br />
        • Vulnerability discovery (automated + manual)
        <br />
        • Exploitation &amp; business impact assessment
        <br />
        • Detailed technical findings report
        <br />
        • Executive summary with risk rankings
        <br />
        • Remediation guidance with timelines
        <br />
        • Retesting of remediated vulnerabilities (typically 1-2 weeks post-remediation)
        <br /><br />
        <strong>ISECURION Advantage:</strong> We provide regulator-ready reporting formatted for Saudi frameworks (NCA ECC, SAMA CSF, PDPL) and coordinate follow-up retesting to verify remediation effectiveness.
      </>
    ),
  },
  {
    question:
      "Can ISO 27001 certification alone satisfy my Saudi regulatory requirements?",
    answer: (
      <>
        <strong>Short Answer: No, but it's a strong and explicitly-referenced foundation.</strong>
        <br /><br />
        <strong>What ISO 27001 Covers:</strong> Both NCA ECC and SAMA CSF explicitly reference ISO 27001, NIST CSF and related international standards in their development, so ISO 27001-certified organizations start from a substantial head start.
        <br /><br />
        <strong>What It Doesn't Cover:</strong>
        <br />
        • ECC-2:2024's specific cybersecurity Saudization requirement
        <br />
        • NCA's cloud audit-rights and data residency expectations specific to the Kingdom
        <br />
        • SAMA's specific maturity-level scoring methodology and quarterly vulnerability scan cadence
        <br />
        • PDPL's 72-hour breach notification, National Data Governance Platform registration, and cross-border transfer restrictions
        <br /><br />
        <strong>Best Strategy:</strong> Pursue ISO 27001 certification as ISMS foundation, then add Saudi-specific evidence layers for Saudization, data residency, and sector-specific incident reporting.
        <br /><br />
        <strong>Timeline:</strong> ISO 27001 certification typically takes 3-4 months depending on organization size. Additional Saudi-specific compliance work typically adds another 3-6 weeks.
      </>
    ),
  },
  {
    question:
      "What penalties apply for cybersecurity and data protection non-compliance in Saudi Arabia?",
    answer: (
      <>
        <strong>Penalty Ranges by Framework:</strong>
        <br />
        • <strong>PDPL Administrative Violations:</strong> Fines up to SAR 5,000,000 per violation, doubling for repeat offenses
        <br />
        • <strong>PDPL Criminal Violations:</strong> Up to 2 years' imprisonment and SAR 3,000,000 fine for unauthorized disclosure of sensitive personal data; up to 1 year imprisonment and SAR 1,000,000 for illegal cross-border transfers
        <br />
        • <strong>NCA ECC Non-Compliance:</strong> Regulatory sanctions, restrictions from government contracts, mandated remediation with escalating enforcement
        <br />
        • <strong>SAMA Non-Compliance:</strong> Supervisory fines and onboarding restrictions - a Riyadh fintech was barred from onboarding new users in 2023 for inadequate incident response
        <br /><br />
        <strong>Enforcement Reality 2025-2026:</strong> SDAIA issued 48 enforcement decisions against PDPL violators in a single recent review cycle, confirming active, ongoing enforcement rather than a dormant framework. NCA's NCNICC-1:2025 expansion signals broader enforcement reach ahead.
        <br /><br />
        <strong>Beyond Financial Penalties:</strong> Reputational damage, loss of government contracts, inability to serve regulated sectors, asset confiscation in serious cases.
        <br /><br />
        <strong>Bottom Line:</strong> Compliance is no longer optional or CNI-limited - NCNICC-1:2025 and active SDAIA enforcement make it a competitive necessity and risk mitigation imperative for organizations of every size.
      </>
    ),
  },
  {
    question:
      "Do you provide VAPT services across Riyadh, Jeddah and the rest of Saudi Arabia?",
    answer: (
      <>
        <strong>Yes - Full Saudi Arabia Coverage:</strong> ISECURION delivers VAPT and compliance services across Riyadh, Jeddah, Dammam, Khobar, Mecca, Medina, and Vision 2030 giga-project developments including NEOM.
        <br /><br />
        <strong>Engagement Model:</strong>
        <br />
        • <strong>Remote Testing:</strong> Web apps, APIs, cloud infrastructure - conducted remotely
        <br />
        • <strong>Onsite Testing:</strong> Network, wireless, OT systems, physical security - requires local presence
        <br />
        • <strong>Hybrid Approach:</strong> Combination of remote + onsite typically required for comprehensive enterprise assessment
        <br /><br />
        <strong>Local Expertise:</strong> Each region has distinct regulatory emphasis (Riyadh: NCA/SAMA/PDPL, Eastern Province: energy/petrochemical OT security, NEOM: greenfield smart-city compliance) - we tailor scope and reporting to local expectations.
        <br /><br />
        <strong>Timeline:</strong> For pan-Kingdom engagements, plan 4-8 weeks for multi-site coverage including travel and coordination.
      </>
    ),
  },
  {
    question:
      "Why should we choose ISECURION as our Saudi Arabia cybersecurity partner versus other vendors?",
    answer: (
      <>
        <strong>ISECURION Differentiators:</strong>
        <br />
        • <strong>Deep Saudi Arabia Expertise:</strong> 500+ completed VAPT/compliance engagements, hands-on familiarity with NCA ECC-2:2024, NCNICC-1:2025, SAMA CSF and PDPL requirements
        <br />
        • <strong>Multi-Framework Integration:</strong> We audit against overlapping frameworks simultaneously, creating unified compliance evidence
        <br />
        • <strong>Incident Response Capability:</strong> In-house DFIR, managed SOC, breach notification - not just outsourcing to third parties
        <br />
        • <strong>Regulatory Familiarity:</strong> Working knowledge of NCA, SAMA and SDAIA expectations and evolving enforcement patterns
        <br />
        • <strong>Pan-GCC Delivery:</strong> Established presence across Saudi Arabia, UAE, Qatar and the wider GCC
        <br />
        • <strong>Regulator-Ready Reporting:</strong> Audit evidence formatted for regulatory submission, not generic templates
        <br />
        • <strong>Retesting &amp; Remediation Support:</strong> Free retesting after remediation, ongoing advisory to build security maturity
        <br /><br />
        <strong>What We're NOT:</strong> We're not a compliance checkbox vendor - we focus on genuine risk reduction alongside regulatory alignment. Our goal is helping you build lasting security, not just passing audits.
      </>
    ),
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
  } = useForm<SaudiFormData>({ mode: "onChange" });

  const submit = async (data: SaudiFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }

    setLoading(true);
    try {
      const response = await saudiArabiaVaptServices({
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
            <InsightBreadcrumb currentPage="Saudi Arabia VAPT, Compliance & Incident Response" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-semibold leading-[1.3] text-white ">
              From Prevention to Response: Complete Security Maturity for Saudi
              Arabia Organizations
            </h1>
            <p className="mt-5 text-[13px] leading-[1.8] text-[#C1CBDA] sm:text-[15px] 2xl:text-[18px]">
              ISECURION delivers the complete cybersecurity value chain - from
              vulnerability assessment and penetration testing through
              compliance audits and managed security operations, to rapid
              incident response and coordinated breach notification aligned to
              NCA ECC, SAMA CSF and PDPL requirements.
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
              Get a tailored VAPT and compliance roadmap for Saudi Arabia.
            </p>

            <form
              className="mt-6 space-y-5"
              onSubmit={handleSubmit(submit)}
              noValidate
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="sa-email" className={labelClass}>
                    Work Email <span className="text-[#EF5555]">*</span>
                  </label>
                  <input
                    id="sa-email"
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
                  <label htmlFor="sa-company" className={labelClass}>
                    Company Name <span className="text-[#EF5555]">*</span>
                  </label>
                  <input
                    id="sa-company"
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
                  <label htmlFor="sa-phone" className={labelClass}>
                    Phone / WhatsApp <span className="text-[#EF5555]">*</span>
                  </label>
                  <input
                    id="sa-phone"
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
                  <label htmlFor="sa-need" className={labelClass}>
                    Primary Need <span className="text-[#EF5555]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="sa-need"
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
                  <label htmlFor="sa-location" className={labelClass}>
                    Location <span className="text-[#EF5555]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="sa-location"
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
                    id="sa-consent"
                    type="checkbox"
                    {...register("consent", {
                      required:
                        "Please accept the Terms of Use and Privacy Policy",
                    })}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
                  />
                  <label
                    htmlFor="sa-consent"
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
            Services in Saudi Arabia
          </h2>
          <p className={leadClass}>
            VAPT (Vulnerability Assessment and Penetration Testing) combines
            automated scanning with manual security testing to identify
            real-world exploitable weaknesses before attackers do. In Saudi
            Arabia&apos;s regulatory environment, VAPT is an explicit
            requirement under both the NCA Essential Cybersecurity Controls and
            the SAMA Cyber Security Framework, and is a common expectation for
            demonstrating PDPL&apos;s Article 22 technical safeguard obligations
            - making it a prerequisite for government contracts,
            financial-sector licensing, and Critical National Infrastructure
            engagements.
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
            Saudi Arabia Cybersecurity & Data Protection Regulatory Frameworks
            Explained
          </h2>
          <p className={leadClass}>
            Saudi Arabia organizations - particularly government suppliers,
            banks, and Critical National Infrastructure operators - often
            operate under two or more overlapping regulatory frameworks
            simultaneously. Understanding which frameworks apply to your
            business is critical for scoping compliant security testing and
            compliance audits. Because NCA ECC, SAMA CSF and, to a large extent,
            PDPL&apos;s technical safeguard expectations all draw substantially
            from ISO 27001 and NIST CSF, most organizations benefit from
            building a unified ISMS as the shared control foundation, then
            layering Saudi-specific evidence on top.
          </p>
          <h3 className={`${h3Class} mt-14`}>
            The Primary Saudi Arabia Cybersecurity & Data Protection Frameworks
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
              "Incident/Breach Reporting",
              "VAPT Requirement",
              "Primary Penalty",
            ]}
            rows={matrixRows}
            widths={["w-[14%]", "w-[19%]", "w-[21%]", "w-[20%]", "w-[26%]"]}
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
              : A bank operating in Riyadh answers to SAMA CSF (financial
              regulation), PDPL (personal customer data), and likely NCA ECC
              baseline expectations given its status as financial
              infrastructure. A single incident may trigger overlapping
              obligations - a 72-hour SAMA notification for the banking
              regulator, a parallel 72-hour PDPL notification to SDAIA for the
              personal data affected, and internal NCA-aligned incident
              procedures. ISECURION&apos;s incident response planning accounts
              for this complexity from day one.
            </p>
          </div>
        </section>

        {/* REPORTING TIMELINES */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Saudi Arabia Incident & Breach Reporting Timelines
          </h2>
          <p className={leadClass}>
            Understanding which incidents trigger which reporting obligations -
            and to which authority - is essential for Saudi organizations
            operating under multiple frameworks. Both PDPL and SAMA CSF converge
            on a 72-hour notification standard, though the triggering
            conditions, recipients and evidentiary requirements differ
            meaningfully between them.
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
              Example: Ransomware Attack on a Riyadh-Based Bank Processing
              Customer Data
            </h3>
            <CheckList items={parallelExample} />
            <p className="mt-6 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[15px] 2xl:text-[17px]">
              <strong className="font-semibold text-white">
                Total Regulatory Notifications Required:
              </strong>{" "}
              2-3 separate authorities on overlapping 72-hour timelines.
              ISECURION&apos;s incident response programme builds in parallel
              notification workflows to ensure none of these deadlines are
              missed.
            </p>
          </div>
        </section>

        {/* CRITICAL INFRASTRUCTURE */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Critical Infrastructure & Sector Obligations in Saudi Arabia
          </h2>
          <p className={leadClass}>
            Saudi Arabia&apos;s National Cybersecurity Authority designates
            certain organizations as operating Critical National Infrastructure
            (CNI) - entities whose disruption would directly threaten national
            security, public safety or economic stability. CNI operators face
            the full weight of NCA ECC-2:2024&apos;s ~110 controls, while
            NCNICC-1:2025 now extends baseline obligations to virtually every
            other private-sector organization in the Kingdom.
          </p>

          <h3 className={`${h3Class} mt-14`}>
            What Makes an Organization Critical National Infrastructure?
          </h3>
          <p className={leadClass}>
            Organizations are typically classified as CNI, or fall within
            NCA&apos;s expanded scope, if any of the following apply:
          </p>
          <CheckList items={cniScope} />

          <h3 className={`${h3Class} mt-14`}>
            NCA ECC-2:2024 Domain Structure
          </h3>
          <p className={leadClass}>
            If you are classified as in-scope for full ECC compliance, your
            cybersecurity program must address controls across the following
            domain structure:
          </p>
          <DataTable
            headers={["Domain", "Focus Area", "Representative Requirements"]}
            rows={eccRows}
            widths={["w-[23%]", "w-[25%]", "w-[52%]"]}
          />

          <h3 className={`${h3Class} mt-16`}>
            Critical National Infrastructure Across Sectors
          </h3>
          <p className={leadClass}>
            Here are the sectors most frequently designated as CNI, or brought
            into scope under NCNICC-1:2025, in Saudi Arabia:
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
            breach notification support aligned to Saudi Arabia&apos;s PDPL,
            SAMA and NCA regulatory timelines.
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
            Saudi Arabia&apos;s SAMA and PDPL reporting expectations.
          </p>
          <Callout
            icon="bi:clock-history"
            title="Why Managed SOC Matters for Saudi Arabia's Reporting Timelines"
          >
            Without 24/7 monitoring, a bank or CNI operator may not discover an
            incident until business hours - eroding the window available to meet
            SAMA&apos;s 72-hour major-incident reporting or PDPL&apos;s 72-hour
            SDAIA notification. ISECURION&apos;s managed SOC uses AI-driven
            threat detection, behavioral analytics, and automated alerting to
            identify incidents within minutes, not hours, giving your
            organization a fighting chance to meet regulatory timelines while
            containing damage - while working alongside your
            Saudization-compliant internal team structure.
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
            Saudi Arabia&apos;s major frameworks plus international standards
            (ISO 27001, SOC 2) with evidence mapping across overlapping
            requirements to reduce duplicate audit effort.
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
            Region-Wise VAPT & Compliance Services Across Saudi Arabia
          </h2>
          <p className={leadClass}>
            ISECURION delivers comprehensive VAPT and compliance services across
            Riyadh, Jeddah, Dammam, Khobar, Mecca, Medina and Saudi
            Arabia&apos;s Vision 2030 giga-project developments. Each region has
            distinct regulatory emphasis and industry composition - we tailor
            our approach accordingly.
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
            ISECURION typically structures security transformation for Saudi
            Arabia organizations:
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
            title="2026 Reality: NCNICC-1:2025 Means No Organization Is Out of Scope"
          >
            Organizations that haven&apos;t yet assessed their exposure under
            NCNICC-1:2025, implemented SAMA-aligned incident escalation, or
            built PDPL breach notification readiness should plan for accelerated
            Phase 1-2 (rapid baseline assessment + playbook development)
            starting immediately. The typical 8-12 month timeline is ideal for
            mature organizations - newer ones may need a 3-4 month fast-track
            with higher resource investment. Contact ISECURION for a tailored
            proposal and cost estimate specific to your organization&apos;s size
            and scope.
          </Callout>
        </section>
      </div>

      <FAQSection
        variant="insight"
        // eyebrow="FAQ'S"
        title="Frequently Asked Questions: VAPT, Compliance & Incident Response in Saudi Arabia"
        faqs={faqs}
      />

      <InsightCTA
        heading="Is Your Saudi Arabia Organization Ready for 2026's Cybersecurity Enforcement?"
        paragraph="From NCNICC-1:2025 baseline compliance to NCA ECC, SAMA CSF and PDPL requirements - ISECURION helps you meet every regulatory requirement while genuinely reducing cyber risk."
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
