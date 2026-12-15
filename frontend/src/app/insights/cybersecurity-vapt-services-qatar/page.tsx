"use client";
import React, { ReactNode } from 'react'
import { useForm } from "react-hook-form";
import backgroundimage from "../../../assets/insights/vaptservicesindia/backgroundimage.svg";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { useRef, useState } from "react";
import { useFormRedirect } from "../../../lib/formRedirect";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
import { Icon } from "@iconify/react";
import { cyberSecurityVaptServicesBangalore } from "../../../services/api/contact";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import Link from "next/link";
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

const sectionClass = "mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8";
const h2Class =
    "max-w-[1000px] text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]";
const h3Class =
    "text-[17px] font-medium text-white sm:text-[22px] 2xl:text-[24px]";
const leadClass =
    "mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]";
const blueCardClass =
    "rounded-[14px] border-t-[5px] border-[#006AFF] bg-[#0E1522] p-5 sm:p-7";
const blueTitleClass =
    "flex items-start gap-2 text-[16px] font-bold leading-[1.3] text-[#006AFF] sm:text-[21px]";

const guideCovers = {
    items: [
        "VAPT methodologies across 6+ testing domains (web, mobile, API, network, cloud, OT)",
        "Multi-framework compliance mapping across NIA Policy, NISCF, QCB, PDPPL and QFC regulations",
        "QCB's rapid incident escalation requirements for banks and financial institutions",
        "Breach notification procedures across PDPPL and QFC Data Protection Regulations",
        "National Cyber Security Strategy 2024-2030 readiness for critical sectors",
        "Sector-specific coordination with NCSA, Q-CERT and NCGAA",
        "24/7 managed SOC operations with <15-minute critical incident SLA",
        "Digital forensics, ransomware negotiation and recovery services",
        "Implementation roadmaps with timelines and cost estimates",
    ],
};
const bangaloreLocations = [
    { name: "Talaghattapura (HQ)", isHQ: true },
    { name: "Whitefield" },
    { name: "Electronic City" },
    { name: "Koramangala" },
    { name: "Indiranagar" },
    { name: "Hebbal" },
    { name: "Outer Ring Road" },
    { name: "Manyata Tech Park" },
    { name: "BTM Layout" },
    { name: "MG Road" },
];

const statsStrip = [
    {
        value: "500+",
        color: "text-[#0F66EA]",
        label: "VAPT Engagements Delivered",
    },
    {
        value: "5+",
        color: "text-[#C8912A]",
        label: "Qatar Regulatory Frameworks",
    },
    {
        value: "72 Hrs",
        color: "text-[#3B9E6A]",
        label: "PDPPL / QFC Breach Notification",
    },
    {
        value: "<15 Min",
        color: "text-[#E24B4A]",
        label: "Critical Incident SLA",
    },
];

const vulnerabilityAssessmentItems = [
    {
        title: "Web Application Scanning:",
        description:
            "Common vulnerabilities (OWASP Top 10) including SQL injection, cross-site scripting (XSS), insecure deserialization, broken authentication",
    },
    {
        title: "Network Scanning:",
        description:
            "Open ports, unpatched services, weak ciphers, insecure protocols",
    },
    {
        title: "System Configuration Auditing:",
        description:
            "Missing security patches, weak access controls, insecure default configurations",
    },
    {
        title: "Database Security Assessment:",
        description:
            "Weak credentials, insecure permissions, unencrypted sensitive data",
    },
    {
        title: "Cloud Infrastructure Scanning:",
        description:
            "AWS/Azure/GCP misconfigurations, insecure S3 buckets, overpermissioned IAM roles",
    },
    {
        title: "API Security Assessment:",
        description:
            "Exposed API keys, insecure authentication, broken authorization",
    },
];

const penetrationTestingItems = [
    {
        title: "Black-Box Testing:",
        description:
            " Simulating external attacker with no prior knowledge (most realistic)",
    },
    {
        title: "White-Box Testing:",
        description:
            " Full access to source code, architecture, credentials (most thorough)",
    },
    {
        title: "Grey-Box Testing:",
        description:
            " Limited prior knowledge (mimics insider threat or social engineering compromise)",
    },
    {
        title: "Red Team Exercises:",
        description:
            " Full-scope APT-style simulation including social engineering, physical security, supply chain attacks",
    },
    {
        title: "Purple Team Testing:",
        description:
            " Collaborative red team + blue team exercise to validate detection and response capabilities",
    },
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
        text: "iOS & Android testing per OWASP MASVS (Mobile Application Security Verification Standard). Local storage security, insecure data transmission, broken authentication, code injection, reverse engineering resistance, API security.",
    },
    {
        icon: "bi:diagram-3",
        title: "Network Penetration Testing",
        text: "Internal and external network testing. Lateral movement simulation. Privilege escalation. Firewall/IDS/IPS evasion testing. Wireless network assessment. Physical access security testing.",
    },
    {
        icon: "bi:diagram-2",
        title: "API Security Testing",
        text: "REST, GraphQL, and SOAP API security. Rate limiting, authentication, authorization. API key management. Input validation. Business logic flaws. Data exposure risks. OAuth/JWT vulnerability assessment.",
    },
    {
        icon: "bi:cloud",
        title: "Cloud Security Assessment",
        text: "AWS, Azure, GCP configuration review. IAM role analysis. Storage bucket access controls. Database security. Network segmentation. Data residency validation. Compliance with UAE data localization requirements.",
    },
    {
        icon: "bi:gear",
        title: "OT/ICS Security Testing",
        text: "Industrial control system (SCADA, PLC) assessment. Non-disruptive testing methodologies. Network segmentation review. Remote access assessment. Safety system validation. Critical infrastructure specific testing.",
    },
];

const frameworks = [
    {
        icon: "bi:shield-fill-check",
        title: "National Information Assurance (NIA) Policy",
        rows: [
            [
                "Scope",
                "Government entities, their service providers, and organizations handling sensitive information systems",
            ],
            ["Administered by", "National Cyber Security Agency (NCSA), established by the Ministry of Communications and Information Technology (MCIT)"],
            [
                "Key Requirements",
                "Information classification methodology, 26-domain control set aligned with ISO 27001, Business Impact Assessment (BIA)-guided implementation",
            ],
            [
                "VAPT Requirement",
                "Independent VAPT to support NISCF-audited certification and ongoing evidence of remediation",
            ],
        ],
    },
    {
        icon: "bi:diagram-3",
        title: "NISCF Certification (NIA Certification)",
        rows: [
            [
                "Scope",
                "Organizations seeking formal certification of NIA Policy compliance, especially government suppliersn",
            ],
            ["Administered by", "National Cyber Governance and Assurance Affairs (NCGAA) division of NCSA"],
            [
                "Key Requirements",
                "Formal audit by an NCSA-accredited independent certification body, ISMS aligned to the NIA Policy control set",
            ],
            [
                "Benefit: ",
                "Independently validated security posture, market access to government and regulated-sector contracts",
            ],
        ],
    },
    {
        icon: "bi:cash-coin",
        title: "QCB Technology Risks Circular",
        rows: [
            [
                "Scope",
                "Commercial banks, Islamic banks, foreign bank branches, investment companies, insurers, exchange houses and payment service providers",
            ],
            ["Administered by", "Qatar Central Bank (QCB)"],
            [
                "Key Requirements",
                "Board-level cybersecurity governance, independent CISO, 24/7 SOC, rapid incident escalation, annual compliance assessment",
            ],
            [
                "VAPT Requirement",
                "Annual independent VAPT plus regular internal risk assessments and audits, reported to QCB",
            ],
        ],
    },
    {
        icon: "bi:file-lock",
        title: "PDPPL (Law No. 13 of 2016)",
        rows: [
            [
                "Scope",
                "Any organization processing personal data within Qatar (outside the QFC)",
            ],
            [
                "Administered by",
                "Any organization processing personal data within Qatar (outside the QFC)",
            ],
            [
                "Key Requirements",
                `Lawful data processing, appropriate technical and organizational safeguards, data subject rights, breach notification where "serious damage" may result`,
            ],
            [
                "Penalties",
                "QAR 1 million to QAR 5 million per violation; 72-hour breach notification per NDPO executive guidelines",
            ],
        ],
    },
    {
        icon: "bi:briefcase",
        title: "QFC Data Protection Regulations",
        rows: [
            [
                "Scope",
                "Entities registered within the Qatar Financial Centre (QFC) free zone",
            ],
            [
                "Administered by",
                "Qatar Financial Centre Regulatory Authority (QFCRA)",
            ],
            [
                "Key Requirements",
                `GDPR-equivalent data protection regime, separate from mainland PDPPL, independent jurisdiction`,
            ],
            [
                "Penalties",
                "Administrative fines up to QAR 7 million, plus regulatory censure, license suspension/revocation and director disqualification",
            ],
        ],
    },
    {
        icon: "andrsrxn:flag",
        title: "National Cyber Security Strategy 2024-2030",
        rows: [
            [
                "Scope",
                "National strategic direction across government, critical infrastructure and the private sector",
            ],
            [
                "Administered by",
                "National Cyber Security Agency (NCSA)",
            ],
            [
                "Key Requirements",
                `Shift from documentation-based compliance to demonstrated operational resilience, expanded NIA/NISCF expectations for critical operators`,
            ],
            [
                "Support:",
                "Q-CERT provides incident response and threat intelligence coordination across the ecosystem",
            ],
        ],
    },
];

const matrixRows = [
    [
        "NIA Policy / NISCF",
        "Government entities and service providers",
        "Per incident escalation procedures in ISMS",
        "Independent VAPT for certification",
        "Loss of certification / contract eligibility",
    ],
    [
        "QCB Technology Risks",
        "Banks, financial institutions",
        "Rapid escalation to QCB on detection",
        "Annual VAPT required",
        "Supervisory enforcement action",
    ],
    [
        "PDPPL",
        "Any org processing personal data (onshore)",
        "72 hours (NDPO guidelines)",
        "Not mandatory but recommended",
        "QAR 1M - QAR 5M per violation",
    ],
    [
        "QFC Data Protection Regs",
        "QFC-registered entities",
        "72 hours to QFCRA",
        "Recommended for regulated firms",
        "Up to QAR 7M + license action",
    ],
    [
        "National Cyber Security Strategy",
        "Critical infrastructure, national ecosystem",
        "Sector-dependent, via NCSA/Q-CERT",
        "Expected for critical operators",
        "Regulatory / sector-specific",
    ],
];

const tableHeadClass =
    "bg-gradient-to-r from-[#0B5BD3] via-[#0A8FC0] to-[#00B5A5] text-white";
const fieldClassName =
    "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-2.5 text-[13px] font-normal text-white outline-none placeholder:text-[#D1D1D1] focus:border-[#527FC5]";
const labelClass =
    "mb-1.5 block text-[12px] text-[#E1E4EA] sm:text-[13px] 2xl:text-[15px]";

const reportingCards = [
    {
        icon: "bi:bank",
        iconColor: "text-[#F0384A]",
        title: "QCB Banking & Financial Incident",
        rows: [
            [
                "Reporting Timeline",
                "Rapid escalation to QCB on detection of significant incidents",
            ],
            [
                "Recipient",
                "Qatar Central Bank",
            ],
            [
                "What Triggers It",
                "Any incident affecting banking operations, customer data, transaction systems, payment channels, or financial integrity",
            ],
            [
                "Penalty for Non-Compliance",
                "QCB supervisory enforcement action, regulatory penalties",
            ],
            [
                "What Must Be Included",
                "Incident summary, systems impacted, containment steps, customer/transaction impact assessment",
            ],
        ],
    },
    {
        icon: "bi:file-lock-fill",
        iconColor: "text-[#F5B82E]",
        title: "PDPPL Personal Data Breach",
        rows: [
            [
                "Reporting Timeline",
                "72 hours from becoming aware, per NDPO executive guidelines",
            ],
            [
                "Recipient",
                "National Cyber Governance and Assurance Affairs (NCGAA) / NDPO + affected individuals (where 'serious damage' may result)",
            ],
            [
                "What Triggers It",
                "Breach of personal data processed within Qatar (names, IDs, health info, financial data) outside the QFC",
            ],
            [
                "Penalty for Late/No Report",
                "QAR 1 million to QAR 5 million per violation",
            ],
            [
                "What Must Be Included",
                "Nature of the breach, data affected, number of individuals, mitigation measures taken",
            ],
        ],
    },
    {
        icon: "bi:briefcase-fill",
        iconColor: "text-[#21C6E8]",
        title: "QFC Data Protection Breach",
        rows: [
            [
                "Reporting Timeline",
                "72 hours from becoming aware",
            ],
            [
                "Recipient",
                "Qatar Financial Centre Regulatory Authority (QFCRA)",
            ],
            [
                "What Triggers It",
                "Any breach of personal data likely to result in risk to individuals' rights, for QFC-registered entities",
            ],
            [
                "Penalty for Non-Compliance",
                "Administrative fines up to QAR 7 million, regulatory censure, license suspension/revocation, director disqualification",
            ],
            [
                "What Must Be Included",
                "Breach nature, likely consequences, remediation measures, contact point for further information",
            ],
        ],
    },
    {
        icon: "bi:shield-fill-check",
        iconColor: "text-[#2DB87A]",
        title: "NIA / NISCF-Certified Entity Incident",
        rows: [
            [
                "Reporting Timeline",
                "Per the organization's NISCF-aligned incident escalation procedures",
            ],
            [
                "Recipient",
                "Internal ISMS escalation, with NCSA/NCGAA notification as required by certification terms",
            ],
            [
                "What Triggers It",
                "Any incident affecting NIA-classified information or government-facing systems",
            ],
            [
                "Consequence of Poor Handling",
                "Risk to NISCF certification standing and government contract eligibility",
            ],
            [
                "What Must Be Included",
                "Classification-aware impact assessment, containment status, remediation plan",
            ],
        ],
    },
    {
        icon: "bi:cpu",
        iconColor: "text-[#2F7BFF]",
        title: "Critical Infrastructure / OT Incident",
        rows: [
            [
                "Reporting Timeline",
                "Sector-dependent, guided by NCSA and the National Cyber Security Strategy 2024-2030",
            ],
            [
                "Recipient",
                "NCSA, with Q-CERT providing incident response and threat intelligence coordination",
            ],
            [
                "What Triggers It",
                "Incidents affecting energy, LNG, water, transport, telecom or other critical national systems",
            ],
            [
                "Direction of Travel",
                "Strategy 2024-2030 signals tighter, more standardized reporting expectations for critical operators through the decade",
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
                "Banks, fintechs and government suppliers often owe simultaneous notifications on different timelines",
            ],
            [
                "Example",
                "A QCB-regulated bank with NIA certification and mainland PDPPL exposure may need rapid QCB escalation, internal NISCF procedures, and parallel 72-hour PDPPL notification for the same incident",
            ],
            [
                "Best Practice",
                "Pre-drafted, framework-specific notification templates and a single incident response playbook that maps every applicable deadline",
            ],
        ],
    },
];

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
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#D1D1D1]">
                                        {headers[i + 1]}
                                    </p>
                                    <p className="mt-1 text-[12px] leading-[1.6] text-[#D1D1D1]">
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
                                            className="px-4 py-4 text-[15px] leading-[1.7] text-[#D1D1D1] 2xl:text-[17px]"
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

const parallelExample = [
    [
        "QCB Timeline (Rapid):",
        " Escalate to Qatar Central Bank promptly upon detection given the impact on banking operations",
    ],
    [
        "PDPL Timeline (72 hours):",
        " Notify NCGAA/NDPO of the personal data breach and affected individuals within 72 hours",
    ],
    [
        "NCA-Aligned Procedures (Parallel):",
        " If the bank is NIA-certified for government-facing services, trigger internal ISMS escalation procedures",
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
    "You operate in energy, LNG, oil and gas, water, or utilities infrastructure",
    "You are a bank, insurer, exchange, or payment service provider regulated by QCB",
    "You provide healthcare services processing large volumes of patient data",
    "You operate telecommunications, transport, port or logistics infrastructure",
    "You are a government entity or supplier handling NIA-classified information",
    "You operate SCADA/OT systems managing nationally significant assets",
];

const eccRows = [
    [
        "Operational Resilience",
        "Ability to withstand disruption and recover quickly, not just demonstrate policy documents",
        "Tabletop exercises, tested DR/BC plans, not just written procedures",
    ],
    [
        "Widened NIA/NISCF Scope",
        "Certification expectations extending from government entities toward critical infrastructure operators and supply chains",
        "Vendors and contractors should prepare for NIA-aligned due diligence",
    ],
    [
        "VAPT as Evidence",
        "Penetration testing validating whether controls work under realistic attack conditions",
        "Regular, independent VAPT becomes core evidence, not a one-off exercise",
    ],
    [
        "Sector Coordination",
        "NCSA and Q-CERT coordinate incident response and threat intelligence across sectors",
        "Organizations should establish clear escalation paths to Q-CERT where relevant",
    ],
    [
        "Third-Party Risk",
        "Supply chain and vendor security increasingly in scope for critical operators",
        "Vendor security assessments and contractual security requirements",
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
                "Structured breach notifications to NCGAA/NDPO (PDPPL), QFCRA (QFC), QCB, and affected individuals",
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
                "Aligned to Qatar Timelines",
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
        "Banks, QFC-regulated firms, NIA-certified entities",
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
        title: "NIA Policy / NISCF Readiness",
        rows: [
            [
                "Coverage",
                "Information classification methodology, 26-domain NIA control set, ISMS alignment",
            ],
            [
                "Deliverable",
                "Gap analysis, control mapping, NISCF certification roadmap",
            ],
            ["Certification Support", "Preparation for audit by an NCSA-accredited certification body"],
            ["Timeline", "2-4 months depending on scope and existing ISMS maturity"],
        ],
    },
    {
        icon: "bi:bank",
        title: "QCB Technology Risks Compliance",
        rows: [
            [
                "Coverage",
                "Governance, IT operations, enterprise security, business continuity, fraud prevention",
            ],
            [
                "Deliverable",
                "Gap analysis against the QCB circular, remediation roadmap, annual compliance reporting support",
            ],
            [
                "Regulator Ready",
                "Evidence formatted for QCB submission",
            ],
            ["Timeline", "3-6 weeks depending on institution size"],
        ],
    },
    {
        icon: "bi:file-lock",
        title: "PDPPL / QFC Data Protection Compliance",
        rows: [
            [
                "Data Mapping",
                "Inventory of personal data collection, processing, storage",
            ],
            [
                "Lawful Basis Assessment",
                "Verify legal basis for all data processing",
            ],
            [
                "Technical Safeguards",
                "Encryption, access controls, data retention review",
            ],
            [
                "DPIA Support",
                "Data Protection Impact Assessment facilitation for both PDPPL and QFC regimes",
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
        name: "Doha",
        regulatory:
            "NIA Policy / NISCF (government entities and suppliers), QCB (banking headquarters), PDPPL, QFC free zone",
        industry:
            "Government, banking and finance, real estate, hospitality, professional services, technology",
        servicesLabel: "Doha-Specific Services:",
        services: [
            [
                "NIA Policy / NISCF Compliance:",
                "Government entities and suppliers - increasingly expected for public-sector contracts",
            ],
            [
                "Banking & Finance VAPT:",
                "Qatar Central Bank headquartered in Doha - dense concentration of QCB-regulated institutions",
            ],
            [
                "QFC Jurisdiction Support:",
                "QFC-registered companies need separate GDPR-equivalent Data Protection Regulations compliance",
            ],
            [
                "Hospitality & Real Estate Tech:",
                "Booking platforms, property management systems, guest and tenant data protection",
            ],
            [
                "Professional Services Security:",
                "Law firms, consultancies and financial advisory firms handling sensitive client data",
            ],
            [
                "PDPPL Compliance:",
                "Core data protection baseline for all Doha-based organizations processing personal data",
            ],
        ],
        note: "As Qatar's capital and financial hub, Doha hosts the highest concentration of QCB-regulated institutions and NIA-certified government suppliers, meaning many organizations navigate two or three overlapping frameworks simultaneously.",
    },
    {
        name: "Al Rayyan",
        regulatory:
            "PDPPL baseline, NIA Policy where applicable, sector-specific requirements",
        industry:
            "Education, sports infrastructure, residential development, retail",
        servicesLabel: "Al Rayyan-Specific Services:",
        services: [
            [
                "Education Sector Security:",
                "University and school systems - student data protection, e-learning platform security",
            ],
            [
                "Sports & Events Infrastructure:",
                "Stadium and venue management systems, ticketing platform security",
            ],
            [
                "Retail & E-commerce VAPT:",
                "Web application, mobile app, payment integration security",
            ],
            [
                "Residential & Smart City Tech:",
                "Building management systems, IoT security for connected developments",
            ],
            [
                "SME Security Assessment:",
                "Affordable VAPT for Al Rayyan's growing SME base",
            ],
            [
                "PDPPL Compliance:",
                "Core data protection requirement across all organizations",
            ],
        ],
        note: "",
    },
    {
        name: "Lusail",
        regulatory:
            "PDPL, NIA Policy for government-linked developments, emerging smart-city regulations",
        industry:
            "Smart city infrastructure, real estate, entertainment, financial services expansion",
        servicesLabel: "Lusail-Specific Services:",
        services: [
            [
                "Smart City Infrastructure Security:",
                "IoT and connected-building security testing for Qatar's flagship smart city development",
            ],
            [
                "Financial Services Expansion:",
                "Testing for banks and fintechs establishing presence in Lusail's growing financial district",
            ],
            [
                "Entertainment & Leisure Platforms:",
                "Booking and venue management systems, payment security",
            ],
            [
                "Real Estate Tech:",
                "Property management platforms, resident data protection",
            ],
            [
                "Cloud-Native Application Testing:",
                "Modern architecture common among new Lusail-based enterprises",
            ],
            [
                "PDPPL Compliance:",
                "Core data protection baseline for new market entrants",
            ],
        ],
        note: "As one of the region's most ambitious smart-city developments, Lusail's IoT-dense infrastructure benefits from security testing that spans both traditional IT and connected-device attack surfaces.",
    },
    {
        name: "Al Wakrah & Al Khor",
        regulatory:
            "PDPPL baseline, NIA Policy where applicable, energy sector obligations near Al Khor's industrial zones",
        industry:
            "Energy and LNG, ports and logistics, fishing and maritime, tourism",
        servicesLabel: "Al Wakrah & Al Khor Services:",
        services: [
            [
                "Energy & LNG OT Security:",
                "Industrial control system assessment for facilities near Ras Laffan and Al Khor's energy infrastructure",
            ],
            [
                "Port & Maritime Security:",
                "Terminal systems, freight management, supply-chain visibility platforms",
            ],
            [
                "Tourism & Heritage Tech:",
                "Booking platforms and visitor management systems",
            ],
            [
                "Industrial Manufacturing:",
                "Factory networks, process control systems, supply chain integration",
            ],
            [
                "Startup & SME VAPT:",
                "Affordable security testing for early-stage businesses entering digital",
            ],
            [
                "PDPPL Baseline Compliance:",
                "Core data protection requirement across all organizations",
            ],
        ],
        note: "Given Qatar's global position in LNG production, organizations in and around Al Khor benefit from OT/ICS-focused security testing alongside standard IT VAPT to cover the full industrial attack surface.",
    },
    {
        name: "Qatar Financial Centre (QFC)",
        heading: "Qatar Financial Centre (QFC) VAPT & Compliance",
        regulatory:
            "QFC Data Protection Regulations (GDPR equivalent), independent common-law jurisdiction",
        industry:
            "Financial services, fintech, wealth management, international trading, reinsurance",
        servicesLabel: "QFC-Specific Services:",
        services: [
            [
                "QFC Data Protection Compliance:",
                "Separate from mainland PDPPL - GDPR-equivalent regime enforced by the QFCRA",
            ],
            [
                "Financial Services Application VAPT:",
                "Trading platforms, wealth management systems, settlement infrastructure",
            ],
            [
                "QFCRA Regulatory Readiness:",
                "Alignment with QFCRA cyber-risk and data protection expectations for regulated firms",
            ],
            [
                "Cross-Border Data Transfer Review:",
                "Assessment of data transfer mechanisms for international groups",
            ],
            [
                "International Compliance Mapping:",
                "QFC + home-country regulations (UK, US, Asia, EU)",
            ],
            [
                "SOC 2 & ISO 27001 Preparation:",
                "Shared control evidence for global financial institutions",
            ],
        ],
        note: "Many QFC clients are already operating on SOC 2 or GDPR globally - we build QFC-specific evidence on top of existing compliance infrastructure, reducing redundant assessment effort.",
    },


];

const roadmapPhases = [
    {
        title: "Phase 1: Assess (Months 0-1)",
        items: [
            [
                "Regulatory Classification:",
                "Determine which Qatar frameworks apply to your organization (NIA/NISCF, QCB, PDPPL, QFC)",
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
                "Incident Response Readiness:",
                "Evaluate current incident response capability against QCB, PDPPL and QFC timelines",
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
                "Develop ISO 27001 ISMS as unified evidence base, since NIA Policy and QCB Technology Risks are both aligned to ISO 27001",
            ],
            [
                "Vulnerability Management Program:",
                "Establish continuous scanning, patch management, remediation tracking",
            ],
            [
                "Information Classification:",
                "Apply the NIA Policy classification methodology to organizational data assets",
            ],
            [
                "Vendor Risk Framework:",
                "Supplier assessment, contractual security requirements, third-party audit procedures",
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
                "Data mapping, classification, handling procedures for PDPPL/QFC compliance",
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
                "Pre-compliance assessment against ISO 27001, NIA Policy control set",
            ],
            [
                "Penetration Testing:",
                "Full-scope VAPT to validate control effectiveness post-implementation",
            ],
            [
                "Third-Party Audit:",
                "External auditor assessment for ISO 27001 certification, SOC 2 readiness, NISCF certification",
            ],
            [
                "Gap Remediation:",
                "Address audit findings before formal certification",
            ],
            [
                "Regulatory Submission:",
                "Evidence package preparation for framework-specific audits (NISCF, QCB, etc.)",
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
                "Certification Maintenance:",
                "NISCF re-certification cycles, QCB annual compliance assessment support",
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
    ["Banks / Critical Infrastructure", "12+ months", "5-8 weeks", "6-8 weeks"],
];

const faqs = [
    {
        question:
            "What is the difference between a vulnerability assessment and a penetration test?",
        answer: (
            <>
                <strong>Vulnerability Assessment:</strong> Automated tools scan
                for known flaws. You get a list of weaknesses with severity
                ratings and remediation guidance. Typically completed in 1-2
                days and costs less. Good for baseline identification and
                compliance evidence.
                <br /><br />
                <strong>Penetration Testing:</strong> Security professionals
                simulate real-world attacks, demonstrating actual
                exploitability. Goes beyond known flaws to find business-logic
                vulnerabilities, chain multiple issues, test detection and
                response. Takes 1-3 weeks and costs more. Essential for
                high-risk systems and regulatory compliance (NIA/NISCF and
                QCB Technology Risks often expect penetration testing, not
                just assessment).
                <br /><br />
                <strong>Best Practice:</strong> Use vulnerability assessment
                for continuous baseline monitoring (quarterly), penetration
                testing for annual compliance and pre-deployment validation.
            </>
        ),
    },
    {
        question:
            "My organization processes personal data in Qatar. What is PDPPL and what are my obligations?",
        answer: (
            <>
                <strong>
                    PDPPL (Personal Data Privacy Protection Law):
                </strong>{" "}
                Qatar's Law No. 13 of 2016 - the first data privacy law in the
                Gulf - applying to personal data collected, processed or
                stored within Qatar (outside the QFC).
                <br /><br />
                <strong>Your Key Obligations:</strong>
                <br />
                • Lawful, transparent and fair processing
                <br />
                • Appropriate technical and organizational safeguards
                <br />
                • Data subject rights (access, correction, withdrawal of
                consent)
                <br />
                • Breach notification to NCGAA/NDPO and affected individuals
                within 72 hours (per NDPO executive guidelines) where the
                breach may cause serious damage
                <br />
                • Maintenance of a Personal Data Management System including
                DPIAs and Records of Processing Activities
                <br /><br />
                <strong>Penalties for Non-Compliance:</strong> QAR 1 million
                to QAR 5 million per violation, applied to both controllers
                and processors. PDPPL is a purely financial penalty regime
                with no imprisonment provisions.
                <br /><br />
                <strong>ISECURION Support:</strong> PDPPL compliance audit,
                data mapping, DPIA support, breach notification preparation.
            </>
        ),
    },
    {
        question:
            "What is the NIA Policy and do I need NISCF/NIA certification?",
        answer: (
            <>
                <strong>NIA Policy:</strong> The National Information
                Assurance Policy, endorsed by the National Cyber Security
                Agency (NCSA) and established by the Ministry of
                Communications and Information Technology (MCIT), sets a
                national information classification methodology and a
                26-domain control set aligned with ISO 27001.
                <br /><br />
                <strong>Who Typically Needs Certification:</strong>
                <br />
                • Government entities and their information assets
                <br />
                • Service providers and suppliers to government entities
                <br />
                • Organizations handling sensitive or classified information
                <br />
                • Increasingly, critical infrastructure operators under
                Strategy 2024-2030
                <br /><br />
                <strong>How Certification Works:</strong> NISCF (National
                Information Security Compliance Framework) governs the
                certification lifecycle. An NCSA-accredited independent
                certification body conducts a formal audit; passing
                organizations receive NIA certification, valid evidence
                of a compliant, independently-audited security posture.
                <br /><br />
                <strong>ISECURION Support:</strong> Gap assessment against
                the NIA control set, ISMS development, and
                certification-readiness VAPT and audit preparation.
            </>
        ),
    },
    {
        question:
            "My bank or fintech operates under QCB. What are the Technology Risks circular requirements?",
        answer: (
            <>
                <strong>QCB Technology Risks Circular:</strong> Applies to
                all banks and QCB-licensed institutions - commercial banks,
                Islamic banks, foreign bank branches, investment companies,
                insurers, exchange houses and payment service providers.
                <br /><br />
                <strong>Key Requirements:</strong>
                <br />
                • Board-level cybersecurity governance and an independent
                CISO
                <br />
                • 24/7 Security Operations Center (SOC) capability with
                SIEM, threat intelligence and forensic capability
                <br />
                • Multi-factor authentication for remote access,
                administrative access and high-risk transactions
                <br />
                • Annual independent VAPT and annual QCB compliance
                assessment
                <br />
                • Rapid incident escalation to QCB upon detection of
                significant incidents
                <br />
                • QCB pre-approval for cloud services and significant
                outsourcing arrangements
                <br /><br />
                <strong>Alignment:</strong> The circular aligns with ISO
                27001:2013 and the NIST Cybersecurity Framework, and is
                coordinated with the NCSA's national cybersecurity strategy.
                <br /><br />
                <strong>ISECURION Support:</strong> QCB gap assessment,
                24/7 managed SOC, annual VAPT, and incident response
                readiness aligned to QCB's escalation expectations.
            </>
        ),
    },
    {
        question:
            "My organization is registered in the Qatar Financial Centre (QFC). Does PDPPL still apply to me?",
        answer: (
            <>
                <strong>Short Answer: No - a separate regime applies.</strong>
                <br /><br />
                QFC-registered entities fall outside mainland PDPPL. Instead,
                they follow the QFC's own Data Protection Regulations,
                enforced by the QFC Regulatory Authority (QFCRA).
                <br /><br />
                <strong>Key Differences:</strong>
                <br />
                • QFC regulations closely mirror the EU GDPR
                <br />
                • Breach notification to the QFCRA within 72 hours of
                becoming aware
                <br />
                • Administrative fines up to QAR 7 million for serious
                violations - higher than the PDPPL's QAR 5 million ceiling
                <br />
                • Additional consequences: regulatory censure, license
                suspension/revocation, director disqualification
                <br /><br />
                <strong>Multi-Jurisdiction Reality:</strong> Groups operating
                both onshore and within the QFC need to track both regimes
                separately, since a single data flow may cross jurisdictions.
                <br /><br />
                <strong>ISECURION Support:</strong> Parallel PDPPL and QFC
                compliance mapping for groups operating across both
                jurisdictions.
            </>
        ),
    },
    {
        question:
            "What does Qatar's National Cyber Security Strategy 2024-2030 mean for my organization?",
        answer: (
            <>
                <strong>Strategic Direction:</strong> The Strategy 2024-2030
                builds on the NIA Policy, NISCF and sector frameworks like
                QCB Technology Risks, signaling a shift from
                documentation-based compliance to demonstrated operational
                cyber defensibility - particularly for critical infrastructure
                operators in energy, finance, healthcare, transport and
                telecom.
                <br /><br />
                <strong>What to Expect Through 2030:</strong>
                <br />
                • Widening NIA/NISCF certification expectations beyond
                government entities toward critical operators and their
                supply chains
                <br />
                • Greater emphasis on VAPT as evidence that controls work
                under realistic attack conditions, not just paper policies
                <br />
                • Tighter coordination between NCSA, Q-CERT and sector
                regulators on incident response
                <br />
                • Increased scrutiny of third-party and supply-chain risk
                <br /><br />
                <strong>Recommended Action:</strong> Organizations in
                critical sectors should treat VAPT, tested incident response
                plans, and NIA-aligned classification as ongoing operational
                necessities rather than one-time compliance exercises.
                <br /><br />
                <strong>ISECURION Support:</strong> Strategy-aligned
                readiness assessments, VAPT programs, and managed SOC
                services built for sustained operational resilience.
            </>
        ),
    },
    {
        question:
            "How should I structure my incident response team to meet Qatar's regulatory timelines?",
        answer: (
            <>
                <strong>Challenge:</strong> QCB's rapid escalation expectations
                and PDPPL/QFC's 72-hour notification windows both demand
                24/7 coverage - most organizations can't maintain full
                in-house IR teams around the clock.
                <br /><br />
                <strong>Common Approaches:</strong>
                <br />
                • <strong>Full In-House:</strong> 24/7 SOC + dedicated IR
                team. Expensive, complex to staff
                <br />
                • <strong>Managed SOC + On-Call IR:</strong> MSSP handles
                24/7 monitoring, internal on-call IR lead. Most practical
                approach for most organizations
                <br />
                • <strong>Hybrid:</strong> In-house day-time team + MSSP
                night coverage + external IR retainer. Balanced approach
                <br />
                • <strong>Incident Retainer:</strong> No dedicated team;
                external IR firm on retainer for emergencies. Only viable
                if low-risk profile
                <br /><br />
                <strong>Recommended for Banks & Critical Operators:</strong>{" "}
                Managed SOC (24/7 detection) + on-call CISO/IR lead + vCISO
                advisory. This structure allows rapid escalation while
                minimizing in-house overhead.
                <br /><br />
                <strong>ISECURION Offering:</strong> Managed SOC
                (&lt;15-minute SLA) + vCISO retainer + incident response
                retainer - covers 24/7 detection, leadership coordination,
                and emergency response all through a single partner.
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
                • Banking/NISCF-scope engagement: 4-6 weeks
                <br />
                • Full red team (APT simulation): 3-4 weeks
                <br /><br />
                <strong>What's Included:</strong>
                <br />
                • Scoping & reconnaissance
                <br />
                • Vulnerability discovery (automated + manual)
                <br />
                • Exploitation & business impact assessment
                <br />
                • Detailed technical findings report
                <br />
                • Executive summary with risk rankings
                <br />
                • Remediation guidance with timelines
                <br />
                • Retesting of remediated vulnerabilities (typically 1-2
                weeks post-remediation)
                <br /><br />
                <strong>ISECURION Advantage:</strong> We provide
                regulator-ready reporting formatted for Qatar frameworks
                (NIA/NISCF, QCB, PDPPL/QFC) and coordinate follow-up
                retesting to verify remediation effectiveness.
            </>
        ),
    },
    {
        question:
            "Can ISO 27001 certification alone satisfy my Qatar regulatory requirements?",
        answer: (
            <>
                <strong>
                    Short Answer: No, but it's a strong and explicitly-aligned
                    foundation.
                </strong>
                <br /><br />
                <strong>What ISO 27001 Covers:</strong> 114 security controls
                covering access management, encryption, asset management,
                incident response, business continuity. Both the NIA Policy
                and QCB Technology Risks circular are explicitly aligned with
                ISO 27001, giving certified organizations a meaningful head
                start.
                <br /><br />
                <strong>What It Doesn't Cover:</strong>
                <br />
                • Qatar-specific NIA information classification methodology
                <br />
                • NISCF certification procedures and NCSA-accredited audit
                requirements
                <br />
                • QCB's rapid incident escalation timelines and
                sector-specific banking controls
                <br />
                • PDPPL breach notification procedures and QFC Data
                Protection Regulations
                <br /><br />
                <strong>Best Strategy:</strong> Pursue ISO 27001 certification
                as ISMS foundation, then add Qatar-specific evidence layers
                for information classification, incident escalation, and
                sector-specific requirements.
                <br /><br />
                <strong>Timeline:</strong> ISO 27001 certification typically
                takes 3-4 months depending on organization size. Additional
                Qatar-specific compliance work typically adds another
                2-4 weeks.
            </>
        ),
    },
    {
        question:
            "What penalties apply for cybersecurity and data protection non-compliance in Qatar?",
        answer: (
            <>
                <strong>Penalty Ranges by Framework:</strong>
                <br />
                • <strong>PDPPL Violations:</strong> QAR 1,000,000 to
                QAR 5,000,000 per violation, applied to controllers and
                processors alike
                <br />
                • <strong>QFC Data Protection Violations:</strong>{" "}
                Administrative fines up to QAR 7,000,000 for serious
                violations, plus regulatory censure, license
                suspension/revocation and director disqualification
                <br />
                • <strong>QCB Non-Compliance:</strong> Supervisory
                enforcement action against banks and financial institutions
                <br />
                • <strong>NIA/NISCF Non-Compliance:</strong> Loss of
                certification standing, risking government contract
                eligibility
                <br /><br />
                <strong>Beyond Financial Penalties:</strong> Reputational
                damage, loss of government or QFC-regulated contracts,
                inability to serve regulated sectors, and potential
                director-level accountability under QFC rules.
                <br /><br />
                <strong>Bottom Line:</strong> With Qatar's National Cyber
                Security Strategy 2024-2030 driving tighter enforcement
                expectations, proactive compliance is a competitive necessity
                and risk mitigation imperative.
            </>
        ),
    },
    {
        question:
            "Do you provide VAPT services across Doha and the rest of Qatar?",
        answer: (
            <>
                <strong>Yes - Full Qatar Coverage:</strong> ISECURION
                delivers VAPT and compliance services across Doha, Al Rayyan,
                Lusail, Al Wakrah, Al Khor, Umm Salal and Al Daayen, plus the
                Qatar Financial Centre (QFC).
                <br /><br />
                <strong>Engagement Model:</strong>
                <br />
                • <strong>Remote Testing:</strong> Web apps, APIs, cloud
                infrastructure - conducted remotely
                <br />
                • <strong>Onsite Testing:</strong> Network, wireless, OT
                systems, physical security - requires local presence
                <br />
                • <strong>Hybrid Approach:</strong> Combination of remote +
                onsite typically required for comprehensive enterprise
                assessment
                <br /><br />
                <strong>Local Expertise:</strong> Each area has distinct
                regulatory emphasis (Doha: NIA/QCB/QFC, Al Khor: energy/LNG
                OT security, Lusail: smart-city IoT, etc.) - we tailor scope
                and reporting to local expectations.
                <br /><br />
                <strong>Timeline:</strong> For pan-Qatar engagements, plan
                3-6 weeks for multi-site coverage including travel and
                coordination.
            </>
        ),
    },
    {
        question:
            "Why should we choose ISECURION as our Qatar cybersecurity partner versus other vendors?",
        answer: (
            <>
                <strong>ISECURION Differentiators:</strong>
                <br />
                • <strong>Deep Qatar Expertise:</strong> 500+ completed
                VAPT/compliance engagements, hands-on familiarity with NIA
                Policy, NISCF, QCB and PDPPL/QFC requirements
                <br />
                • <strong>Multi-Framework Integration:</strong> We audit
                against overlapping frameworks simultaneously, creating
                unified compliance evidence
                <br />
                • <strong>Incident Response Capability:</strong> In-house
                DFIR, managed SOC, breach notification - not just outsourcing
                to third parties
                <br />
                • <strong>Regulatory Familiarity:</strong> Working knowledge
                of NCSA, NCGAA, QCB and QFCRA expectations
                <br />
                • <strong>Pan-GCC Delivery:</strong> Established presence
                across Qatar, UAE, Saudi Arabia, Bahrain, Kuwait
                <br />
                • <strong>Regulator-Ready Reporting:</strong> Audit evidence
                formatted for regulatory submission, not generic templates
                <br />
                • <strong>Retesting & Remediation Support:</strong> Free
                retesting after remediation, ongoing advisory to build
                security maturity
                <br /><br />
                <strong>What We're NOT:</strong> We're not a compliance
                checkbox vendor - we focus on genuine risk reduction
                alongside regulatory alignment. Our goal is helping you
                build lasting security, not just passing audits.
            </>
        ),
    },
];

function page() {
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
                    <div className="flex flex-col lg:flex-row items-start gap-10 sm:gap-15">
                        {/* left side  */}
                        <div className="w-full flex-1 space-y-4">
                            <InsightBreadcrumb currentPage="Qatar VAPT, Compliance & Incident Response" />
                            <h1 className="mt-4 text-[#FFFFFF]">
                                From Prevention to Response: Complete Security Maturity for Qatar Organizations
                            </h1>
                            <p className="mt-6 sectionDescription text-[#D1D1D1] lg:max-w-[450px]">
                                ISECURION delivers the complete cybersecurity value chain - from vulnerability
                                assessment and penetration testing through compliance
                                audits and managed security operations,
                                to rapid incident response and coordinated breach notification aligned to
                                Qatar's NIA Policy, NISCF, QCB and PDPPL/QFC requirements.
                            </p>
                            <div className="mt-8">
                                <h3 className="text-base sm:text-lg font-bold text-[#FFFFFF]">
                                    What This Comprehensive Guide Covers:
                                </h3>
                                <ul className="flex flex-col gap-4 mt-4">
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
                                Get Your Free Security Assessment
                            </h3>
                            <p className="text-sm sm:text-base font-medium mt-3 text-[#D9D9D9]">
                                Get a tailored Qatar compliance assessment within 24 hours.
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
                                                className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border ${errors.email ? "border-red-500" : "border-[#262D3D]"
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
                                                Primary Need{" "}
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
                                                <option value="">Select your primary need </option>
                                                <option>VAPT Assessment</option>
                                                <option>Compliance Audit</option>
                                                <option>Incident Response Planning</option>
                                                <option>NIA Policy / NISCF Readiness</option>
                                                <option>Managed SOC Services</option>
                                                <option>Breach Response Support</option>
                                                <option>Multi-Framework Alignment</option>
                                                <option>Other</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <label
                                            htmlFor="location"
                                            className="text-sm text-[#FEFEFE]"
                                        >
                                            Location{" "}
                                            <span className="text-[#E42F23]">*</span>
                                        </label>

                                        <select
                                            id="location"
                                            {...register("area", {
                                                required: "Please select your Bangalore area",
                                            })}
                                            defaultValue=""
                                            className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none bg-[#0A0303] border text-[#D1D1D1] ${errors.area ? "border-red-500" : "border-[#262D3D]"
                                                }`}
                                        >
                                            <option value="">
                                                Location
                                            </option>
                                            <option>Doha</option>
                                            <option>Al Rayyan</option>
                                            <option>Lusail</option>
                                            <option>Al Wakrah</option>
                                            <option>Al Khor</option>
                                            <option>Umm Salal</option>
                                            <option>Al Daayen</option>
                                            <option>Qatar Financial Centre (QFC)</option>
                                            <option>Pan-Qatar</option>
                                        </select>

                                        {errors.area && (
                                            <p className="text-xs text-red-500">
                                                {errors.area.message}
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
                                    <div className="flex items-start gap-2 pt-2">
                                        <input
                                            id="consent"
                                            type="checkbox"
                                            {...register("consent", {
                                                required:
                                                    "Please accept the Terms of Use and Privacy Policy",
                                            })}
                                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4] ${errors.consent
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
                                <p className="mt-2 text-xs font-normal leading-relaxed text-[#B1B2B4] sm:text-sm">
                                    {stat.label}
                                </p>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#050B18] py-12 sm:py-14 lg:py-[60px]">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

                    {/* INTRODUCTION */}
                    <div>
                        <h2 className="lg:max-w-[950px] text-white ">
                            Understanding VAPT: Vulnerability Assessment &amp;
                            Penetration Testing Services in Qatar
                        </h2>

                        <p className="sectionDescription mt-4 lg:max-w-[1100px] text-[#D1D1D1]">
                            VAPT (Vulnerability Assessment and Penetration Testing) combines
                            automated scanning with manual security testing to identify real-world
                            exploitable weaknesses before attackers do. In Qatar's regulatory
                            environment, VAPT has become an expected part of NIA Policy / NISCF
                            certification, QCB Technology Risks compliance, and general good-practice
                            data protection under PDPPL and the QFC Data Protection Regulations -
                            and is frequently a prerequisite for government contracts, banking
                            licenses, and critical infrastructure engagements.
                        </p>
                    </div>

                    {/* VULNERABILITY ASSESSMENT */}
                    <div className="mt-16 sm:mt-20 lg:mt-[84px]">

                        <h2 className="text-white">
                            What is a Vulnerability Assessment?
                        </h2>

                        <p className="mt-3 lg:max-w-[1100px] sectionDescription text-[#D1D1D1]">
                            A vulnerability assessment uses automated tools to comprehensively
                            scan systems, applications, networks and infrastructure for known
                            security flaws. It produces an inventory of weaknesses with severity
                            ratings (critical, high, medium, low) and remediation guidance.
                            Vulnerability assessments typically cover:
                        </p>

                        {/* ASSESSMENT LIST */}
                        <div className="mt-7">
                            {vulnerabilityAssessmentItems.map((item, index) => (
                                <div
                                    key={item.title}
                                    className={`flex items-start gap-2.5 py-[9px] sm:gap-3 ${index !== vulnerabilityAssessmentItems.length - 1
                                        ? "border-b border-[#FFFFFF12]"
                                        : ""
                                        }`}
                                >
                                    {/* GREEN CHECK ICON */}
                                    <Icon
                                        icon="mdi:check-circle"
                                        className="mt-[1.5px] h-[20px] w-[20px] shrink-0 text-[#3B9E6A] sm:h-[18px] sm:w-[18px]"
                                        aria-hidden
                                    />

                                    {/* TEXT */}
                                    <p className="min-w-0 text-[14px] leading-[1.65] text-[#D1D1D1] sm:text-[16px]">
                                        <span className="font-semibold text-white">
                                            {item.title}
                                        </span>{" "}
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-xl border-l-4 px-5 py-6 border-[#0FEADB] bg-[#081B2A] mt-8">
                            <p className="text-[#D1D1D1]">
                                <span className="flex items-center gap-2 mb-2 text-[#0FEADB] font-semibold">
                                    <Icon icon="ant-design:bulb-filled" />
                                    Why Automated Scanning Alone Isn't Enough
                                </span>{" "}
                                Automated vulnerability scanners are effective at finding known vulnerabilities,
                                but they miss context-dependent flaws, business logic flaws,
                                and the compound impact of multiple low-severity issues chained together.
                                This is where penetration testing comes in - security professionals manually test
                                the application against sophisticated attack scenarios
                                that scanners can't detect.
                            </p>
                        </div>

                    </div>

                </div>
            </section>

            <section className="w-full bg-[#050B18] py-12 sm:py-14 lg:py-[60px]">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

                    <div className="mt-16 sm:mt-20 lg:mt-[84px]">

                        <h2 className="text-white">
                            What is Penetration Testing?
                        </h2>

                        <p className="mt-3 lg:max-w-[1100px] sectionDescription text-[#D1D1D1]">
                            Penetration testing (pen testing) involves professional ethical hackers simulating real-world attacks
                            against your systems with your explicit permission.
                            Unlike vulnerability assessment which identifies flaws, penetration
                            testing demonstrates actual exploitability -
                            showing exactly what an attacker could accomplish if they successfully exploited a weakness. <br />

                        </p>
                        <p className="mt-6 lg:max-w-[1100px] sectionDescription text-[#D1D1D1]">
                            Penetration testing methodologies include:
                        </p>

                        {/* ASSESSMENT LIST */}
                        <div className="mt-7">
                            {penetrationTestingItems.map((item, index) => (
                                <div
                                    key={item.title}
                                    className={`flex items-start gap-2.5 py-[9px] sm:gap-3 ${index !== vulnerabilityAssessmentItems.length - 1
                                        ? "border-b border-[#FFFFFF12]"
                                        : ""
                                        }`}
                                >
                                    {/* GREEN CHECK ICON */}
                                    <Icon
                                        icon="mdi:check-circle"
                                        className="mt-[1.5px] h-[20px] w-[20px] shrink-0 text-[#3B9E6A] sm:h-[18px] sm:w-[18px]"
                                        aria-hidden
                                    />

                                    {/* TEXT */}
                                    <p className="min-w-0 text-[14px] leading-[1.65] text-[#D1D1D1] sm:text-[16px]">
                                        <span className="font-semibold text-white">
                                            {item.title}
                                        </span>{" "}
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                    </div>

                </div>
            </section>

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

            <section className={sectionClass}>
                <h2 className={h2Class}>
                    Qatar Cybersecurity & Data Protection Regulatory Frameworks Explained
                </h2>
                <p className={leadClass}>
                    Qatar organizations - particularly government suppliers, banks, and QFC-registered entities -
                    often operate under two or more overlapping regulatory frameworks simultaneously. Understanding which frameworks
                    apply to your business is critical for scoping compliant security testing and compliance audits. Most organizations
                    benefit from building a unified ISO 27001-based ISMS as the shared control foundation,
                    since both the NIA Policy and QCB Technology Risks circular are explicitly aligned with ISO 27001, then layering
                    Qatar-specific evidence for information classification, breach reporting and sector obligations.
                </p>
                <h2 className={`text-white mt-14`}>
                    The Primary Qatar Cybersecurity & Data Protection Frameworks
                </h2>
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
                        "Primary Penalty",
                    ]}
                    rows={matrixRows}
                    widths={["w-[19%]", "w-[21%]", "w-[23%]", "w-[21%]", "w-[26%]"]}
                />
                <div className="mt-12 flex items-start gap-3 rounded-[10px] border-l-4 border-[#E0A526] bg-[#1A1C22] px-5 py-6 text-[12px] leading-[1.8] text-[#D1D1D1] sm:text-[14px] 2xl:text-[15px]">
                    <Icon
                        icon="bi:exclamation-triangle-fill"
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-[18px] text-[#F5B82E]"
                    />
                    <p>
                        <strong className="font-semibold text-white">
                            Multi-Framework Reality
                        </strong>
                        : A bank operating in Doha answers to QCB Technology Risks (financial regulation), PDPPL (personal customer data),
                        and likely NIA Policy alignment if it serves government clients. A single incident may trigger overlapping obligations - rapid QCB escalation
                        for the banking regulator, parallel 72-hour PDPPL notification for the personal
                        data affected, and internal NISCF-aligned incident procedures if NIA-certified.
                        ISECURION's incident response planning accounts for this complexity from day one.
                    </p>
                </div>
            </section>

            <section className={sectionClass}>
                <h2 className={h2Class}>
                    Qatar Incident & Breach Reporting Timelines
                </h2>
                <p className={leadClass}>
                    Understanding which incidents trigger which reporting obligations - and to which authority - is essential for Qatar organizations operating under
                    multiple frameworks. Unlike some neighboring jurisdictions with a single unified critical-infrastructure clock, Qatar's reporting obligations are
                    largely sector- and framework-specific: QCB sets a rapid
                    escalation expectation for banks, while PDPPL and the QFC Data Protection Regulations both converge on a 72-hour notification standard for personal data breaches.
                </p>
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
                <h2 className="lg:max-w-[940px] text-white">
                    Parallel Reporting Obligations: The Real Complexity
                </h2>
                <p className={leadClass}>
                    A single incident often triggers simultaneous, not sequential, reporting obligations across different regulators. For example:
                </p>
                <div className="mt-10 rounded-[12px] border-l-4 border-[#006AFF] bg-gradient-to-r from-[#000000] to-[#090B21] p-5 sm:p-9">
                    <h3 className="text-[15px] font-bold text-white sm:text-[21px]">
                        Example: Ransomware Attack on a Doha-Based Bank Processing Customer Data
                    </h3>
                    <CheckList items={parallelExample} />
                    <p className="mt-6 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[15px] 2xl:text-[17px]">
                        <strong className="font-semibold text-white">
                            Total Regulatory Notifications Required:
                        </strong>{" "}
                        2-3 separate authorities on overlapping but distinct timelines. ISECURION's incident response programme builds in parallel notification workflows to ensure none of these deadlines are missed.
                    </p>
                </div>
            </section>

            {/* CRITICAL INFRASTRUCTURE */}
            <section className={sectionClass}>
                <h2 className={h2Class}>
                    National Cyber Security Strategy 2024-2030 & Critical Sector Obligations
                </h2>
                <p className={leadClass}>
                    Qatar's National Cyber Security Strategy 2024-2030, driven by the National Cyber Security Agency (NCSA), sets the strategic direction for the
                    country's cybersecurity ecosystem through the decade - building on the NIA Policy, NISCF and sector-specific frameworks like QCB Technology Risks.
                    The strategy's central theme is a shift from administrative,
                    paperwork-based compliance toward demonstrated operational cyber defensibility, particularly for organizations supporting critical national services.
                </p>

                <h3 className={`${h3Class} mt-14`}>
                    Who Falls Within Scope of Qatar's Critical Sector Expectations?
                </h3>
                <p className={leadClass}>
                    Organizations are most likely to face heightened scrutiny under the Strategy 2024-2030 if any of the following apply:
                </p>
                <CheckList items={cniScope} />

                <h2 className={`mt-14 text-white`}>
                    What the Strategy Signals for Organizations
                </h2>
                <p className={leadClass}>
                    Based on NCSA's public direction, organizations in scope should expect:
                </p>
                <DataTable
                    headers={["Expectation", "Description", "Practical Implication"]}
                    rows={eccRows}
                    widths={["w-[12%]", "w-[33%]", "w-[25%]"]}
                />

                <div className="rounded-xl border-l-4 px-5 py-6 border-[#0FEADB] bg-[#081B2A] mt-8">
                    <p className="text-[#D1D1D1]">
                        <span className="flex items-center gap-2 mb-2 text-[#0FEADB] font-semibold">
                            <Icon icon="ant-design:bulb-filled" />
                            Why VAPT Matters for Strategy 2024-2030 Readiness
                        </span>{" "}
                        Vulnerability Assessment and Penetration Testing directly supports Qatar's evolving cyber governance expectations by validating whether
                        security controls actually work under realistic attack conditions rather than just existing on paper. For critical infrastructure operators
                        in particular, VAPT helps identify gaps in network segmentation, privileged access controls, OT exposure, detection coverage,
                        and third-party risk before regulators or attackers find them first - turning compliance documentation into evidence-backed operational
                        assurance.
                    </p>
                </div>

                {/* <h3 className={`${h3Class} mt-16`}>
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
                </div> */}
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
                                "bg-[#0E1623]",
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
                    Beyond emergency response, ISECURION offers managed Security Operations Center (SOC)
                    services providing continuous monitoring, automated threat detection, and rapid incident escalation to
                    meet Qatar's QCB, PDPPL and QFC reporting expectations.
                </p>
                <p className="mt-8 text-white text-[24px] sm:text-[28px]">
                    Managed SOC Service Levels
                </p>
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
                <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {auditServices.map((s) => (
                        <article
                            key={s.title}
                            className={blueCardClass.replace(
                                "bg-[#0E1623]",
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
                    Region-Wise VAPT & Compliance Services Across Qatar
                </h2>
                <p className={leadClass}>
                    ISECURION delivers comprehensive VAPT and compliance services across Doha, Al Rayyan, Lusail, Al Wakrah,
                    Al Khor and the wider municipalities of Qatar,
                    plus the independent
                    Qatar Financial Centre (QFC) jurisdiction. Each area has distinct regulatory emphasis and industry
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
                    ISECURION typically structures security transformation for Qatar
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

                <h3 className="mt-16 text-[22px] font-semibold text-white sm:text-[24px]">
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
            </section>

            <FAQSection
                variant="insight"
                // eyebrow="FAQ'S"
                title="Frequently Asked Questions: VAPT, Compliance & Incident Response in Qatar"
                faqs={faqs}
            />

            <InsightCTA
                heading="Is Your Qatar Organization Ready for 2026's Cybersecurity Enforcement?"
                paragraph="From QCB's rapid incident escalation to NIA Policy certification and PDPPL/QFC breach notification - ISECURION helps you meet every regulatory requirement while genuinely reducing cyber risk."
                buttons={[
                    {
                        href: "/company/contact",
                        content: "Get Your Free Security Assessment",
                    },
                ]}
            />



        </div>
    )
}

export default page