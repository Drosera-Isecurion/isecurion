"use client";
import { useRef, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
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
        <div className="mt-8 rounded-[10px] border border-[#163042] border-l-4 border-l-[#0FEADB] bg-[#081B2A] px-5 py-6">
            <h3 className="flex items-center gap-2 text-[15px] font-semibold text-[#0FEADB] sm:text-[18px]">
                <Icon icon={icon} aria-hidden="true" />
                {title}
            </h3>
            <p className="mt-3 text-[12px] leading-[1.8] text-[#D1D1D1] sm:text-[14px] 2xl:text-[15px]">
                {children}
            </p>
        </div>
    );
}

const fieldClassName =
    "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-2.5 text-[13px] font-normal text-white outline-none placeholder:text-[#D1D1D1] focus:border-[#527FC5]";
const labelClass =
    "mb-1.5 block text-[12px] text-[#E1E4EA] sm:text-[13px] 2xl:text-[15px]";

const sectionClass = "mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-20 lg:px-8";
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

const guideCovers = [
    "The Data Protection Act 2017 - scope, principles, and who must register as controller or processor",
    "DPO Regulations 2026 in full: designation, independence, resourcing, and the 1 January 2027 deadline",
    "Personal data breach notification timelines and the penalties for getting them wrong",
    "Cross-border data transfer rules for Global Business Companies and outsourcing operations",
    "VAPT and security assessments that demonstrate the technical safeguards the Act requires",
    "Data Protection Impact Assessments and voluntary certification support",
    "Sector-specific guidance for financial services, healthcare, hospitality, and BPO/ICT",
    "A phased roadmap to get compliant before the moratorium ends",
];

const needOptions = [
    "DPO Training & Certification",
    "Data Protection Office Registration",
    "Compliance Audit (DPA 2017)",
    "VAPT / Security Assessment",
    "Personal Data Breach Response Planning",
    "Ongoing Advisory & Support",
    "Other",
];

const locationOptions = [
    "Port Louis",
    "Ebene",
    "Grand Baie",
    "Quatre Bornes",
    "Curepipe",
    "Other Mauritius Region",
];

const stats = [
    ["1 Jan 2027", "DPO Regulations 2026 Compliance Deadline"],
    ["72 Hrs", "Personal Data Breach Notification Window"],
    ["3 Years", "Controller/Processor Registration Validity"],
    ["14 Days", "Window to Notify DPO Appointment to the Office"],
];

const coreobligations = [
    {
        icon: "iconoven:checklist-board-sharp",
        title: "Registration of Controllers & Processors",
        text: "Every controller (and, where applicable, processor)must register with the Data Protection Office beforeprocessing personal data. Registration is valid forthree years and must be renewed before expiry, with fees set under the Data Protection (Fees) Regulations 2020.",
    },
    {
        icon: "bi:shield-check",
        title: "Lawful Processing & Consent",
        text: "Processing must have a legal basis - consent, contract, legal obligation, vital interest, public interest, or legitimate interest - and organizations must be able to demonstrate which basis applies to each processing activity.",
    },
    {
        icon: "icon-park-solid:people-speak",
        title: "Rights of Data Subjects",
        text: "Individuals have rights of access, rectification, erasure, restriction of processing, and the right to object to decisions based solely on automated processing, including profiling, that significantly affect them.",
    },
    {
        icon: "bi:globe",
        title: "Cross-Border Data Transfer Restrictions",
        text: "Personal data may only be transferred outside Mauritius to countries the Commissioner recognizes as providing adequate protection, or under approved safeguards such as binding contractual clauses - a key consideration for GBCs and outsourcing arrangements.",
    },
    {
        icon: "bi:cloud",
        title: "Data Protection Impact Assessment",
        text: "High-risk processing activities require a documented DPIA before processing begins, along with prior authorization or consultation with the Commissioner in specified cases.",
    },
    {
        icon: "andrsrxn:lock",
        title: "Security of Processing",
        text: "Controllers must adopt policies and implement appropriate technical and organizational security measures, and be able to demonstrate accountability for how personal data is actually protected in practice.",
    },
];

const serviceTypes = [
    {
        icon: "bi:globe",
        title: "Web Application Testing",
        text: "OWASP Top 10 and Top 25 testing, authentication and session management review, business logic flaw identification for client portals and booking platforms.",
    },
    {
        icon: "carbon:mobile-landscape",
        title: "Mobile Application Testing",
        text: "iOS and Android testing per OWASP MASVS, local storage security, insecure data transmission, and reverse engineering resistance.",
    },
    {
        icon: "carbon:load-balancer-network",
        title: "Network Penetration Testing",
        text: "Internal and external network testing, lateral movement simulation, privilege escalation, and firewall/IDS/IPS evasion testing.",
    },
    {
        icon: "bi:cloud",
        title: "Cloud Security Assessment",
        text: "AWS, Azure and GCP configuration review, IAM role analysis, and storage access control review - especially relevant where data is hosted outside Mauritius.",
    },
    {
        icon: "coolicons:network",
        title: "API Security Testing",
        text: "REST, GraphQL and SOAP API testing, rate limiting, authentication, authorization, and OAuth/JWT vulnerability assessment.",
    },
    {
        icon: "icon-park-solid:people-speak",
        title: "Social Engineering & Phishing Simulation",
        text: "Controlled phishing campaigns and awareness testing, feeding directly into the security-awareness component of a DPA 2017-aligned program.",
    },
];

const frameworks = [
    {
        icon: "bi:file-lock",
        title: "In-House Designation Only",
        rows: [
            [
                "Effective:",
                "1 January 2027",
            ],
            [
                "What Changes: ",
                "Regulation 3(1) requires the DPO to be designated from among anorganization's own staff members, reversing the earlier position under 2023 guidelines that allowed the role to be held by someone entirely outside the organization",
            ],
            [
                "Practical Impact: ",
                "Organizations currently relying on an outsourced or purely external DPO need to identify and train a qualified internal staff member before the deadline",
            ],
        ],
    },
    {
        icon: "bi:clock-history",
        title: "Notification & Publication Duties",
        rows: [
            [
                "Timeline: ",
                "Notify the Data Protection Office within 14 days of designating a DPO",
            ],
            [
                "Publication: ",
                "The DPO's contact details must be published on the organization's website and at its premises",
            ],
            [
                "Penalty for Breach: ",
                "A fine of up to MUR 100,000 and imprisonment for up to five years",
            ],
        ],
    },
    {
        icon: "bi:shield-fill-check",
        title: "Independence & Reporting Line",
        rows: [
            [
                "Requirement: ",
                "The DPO must have a direct reporting line to the organization's highest level of management",
            ],
            ["Structural Protection: ", "The DPO cannot be placed in a position where instructions on how to carry out the role compromise their independence"],
            [
                "Why It Matters: ",
                "This is what separates a genuine compliance function from a title added to an unrelated job description",
            ],
        ],
    },
    {
        icon: "fa-solid:graduation-cap",
        title: "Resourcing, Training & Support",
        rows: [
            [
                "Requirement: ",
                "Senior-management support, adequate resources, and ongoing training appropriate to the role",
            ],
            [
                "Scope of Duties: ",
                "Advising on DPA 2017 obligations, monitoring compliance, coordinating breach response, and acting as the point of contact for the Data Protection Office and data subjects",
            ],
            [
                "ISECURION Role:",
                " Structured DPO training and certification for the staff member who will hold the role",
            ],
        ],
    },
];

const support = [
    {
        icon: "bi:clipboard-check",
        title: "DPA 2017 Compliance Audit",
        rows: [
            [
                "Coverage: ",
                "Registration status, lawful basis mapping, data subject rights processes, cross-border transfer review",
            ],
            [
                "Deliverable: ",
                "Gap analysis and prioritized remediation roadmap",
            ],
            [
                "Timeline: ",
                "2-4 weeks depending on scope",
            ],
        ],
    },
    {
        icon: "famicons:id-card",
        title: "DPO Training & Certification",
        rows: [
            [
                "Coverage: ",
                "DPA 2017 obligations, DPO Regulations 2026 duties, breach-response coordination, DPIA methodology",
            ],
            [
                "Deliverable: ",
                "A certified, internally designated DPO ready for the 1 January 2027 deadline",
            ],
            [
                "Format: ",
                "Structured training with ongoing refresher support",
            ],
        ],
    },
    {
        icon: "bi:building-fill-check",
        title: "Data Protection Office Registration",
        rows: [
            [
                "Coverage: ",
                "Controller/processor registration filing, renewal tracking ahead of the 3-year expiry",
            ],
            [
                "Deliverable: ",
                "Completed registration and a documented renewal calendar",
            ],
            [
                "Timeline: ",
                "1-2 weeks",
            ],
        ],
    },
    {
        icon: "bi:clipboard-data",
        title: "Data Protection Impact Assessment",
        rows: [
            [
                "Coverage: ",
                "Risk assessment for high-risk processing activities, prior authorization/consultation support where required",
            ],
            [
                "Deliverable: ",
                "Documented DPIA satisfying Data Protection Office expectations",
            ],
            [
                "Timeline: ",
                "2-3 weeks depending on complexity",
            ],
        ],
    },
    {
        icon: "iconoir:verified-badge",
        title: "ISO 27001 Certification Support",
        rows: [
            [
                "Coverage: ",
                "Gap assessment against ISO 27001 controls, internal audit, certification readiness",
            ],
            [
                "Deliverable: ",
                "Certification-ready evidence package, often reused as DPA 2017 security evidence",
            ],
            [
                "Timeline: ",
                "3-4 months typical",
            ],
        ],
    },
    {
        icon: "bi:file-earmark-text",
        title: "Breach Response Plan Development",
        rows: [
            [
                "Coverage: ",
                "72-hour notification workflow, pre-drafted Commissioner and data-subject notification templates",
            ],
            [
                "Deliverable: ",
                "Tested incident response and notification playbook",
            ],
            [
                "Validation: ",
                "Tabletop exercise with the DPO and executive team",
            ],
        ],
    },
];


const matrixRows = [
    [
        "Controller/Processor Registration",
        "DPA 2017, Section 30; Section 16(2)",
        "Before processing begins; renew every 3 years",
        "Fine up to MUR 200,000 + up to 5 years imprisonment",
    ],
    [
        "DPO Designation (In-House)",
        "DPO Regulations 2026, Reg. 3(1)",
        "By 1 January 2027 (6-month moratorium)",
        "Fine up to MUR 100,000 + up to 5 years imprisonment",
    ],
    [
        "DPO Notification to the Office",
        "DPO Regulations 2026",
        "Within 14 days of designation",
        "Fine up to MUR 100,000 + up to 5 years imprisonment",
    ],
    [
        "Personal Data Breach Notification",
        "DPA 2017, Breach Notification provisions",
        "Without undue delay, within 72 hours where feasible",
        "Enforcement action; case-dependent penalties",
    ],
    [
        "Failure to Comply with Enforcement Notice",
        "DPA 2017",
        "By deadline set in the notice",
        "Fine up to MUR 50,000 + up to 2 years imprisonment",
    ],
    [
        "Failure to Attend Hearing / Produce Documents",
        "DPA 2017",
        "As required by the Commissioner",
        "Fine up to MUR 50,000 + up to 2 years imprisonment",
    ],
];

const engagementScope = [
    [
        "Sole Trader / Micro-Business",
        "Project-based DPO training + registration",
        "As needed",
        "Baseline DPA 2017 compliance",
    ],
    [
        "SME / E-Commerce",
        "DPO training + light advisory retainer",
        "Annual",
        "Registration renewal, breach readiness",
    ],
    [
        "Mid-Market / Hospitality Group",
        "DPO training + ongoing retainer",
        "Annual + ad hoc",
        "DPIA, vendor risk, payment security",
    ],
    [
        "GBC / Financial Services / BPO",
        "Dedicated retainer + certification support",
        "Continuous / quarterly",
        "Cross-border transfer, FSC alignment, ISO 27001/SOC 2",
    ],
];

const reportingCards = [
    {
        icon: "bi:building",
        iconColor: "text-[#F0384A]",
        title: "NOTIFYING THE DATA PROTECTION COMMISSIONER",
        rows: [
            [
                "Timeline: ",
                "Without undue delay and, where feasible, no later than 72 hours after becoming aware of the breach",
            ],
            [
                "What Must Be Included: ",
                "The nature of the breach, categories and approximate number of affected data subjects, and the measures taken or proposed to address it",
            ],
            [
                "Who Is Responsible: ",
                "The data controller, even where a processor was the source of the incident",
            ],
        ],
    },
    {
        icon: "at-icons:people",
        iconColor: "text-[#FFC107]",
        title: "NOTIFYING AFFECTED DATA SUBJECTS",
        rows: [
            ["Trigger: ", "Required where the breach is likely to result in a high risk to the rights and freedoms of affected individuals"],
            ["Timeline: ", "As soon as possible, generally after the Commissioner has been notified"],
            [
                "Exceptions: ",
                "May not be required where appropriate protective measures (e.g. encryption) were already applied, or where notification would involve disproportionate effort and a public communication achieves the same result",
            ],
        ],
    },
    {
        icon: "subway:round-arrow-1",
        iconColor: "text-[#0DCAF0]",
        title: "PROCESSOR-TO-CONTROLLER NOTIFICATION",
        rows: [
            [
                "Timeline:",
                "Without any undue delay once the processor becomes aware of a breach",
            ],
            ["What This Means Practically: ", "Vendor and outsourcing contracts need explicit breach-notification clauses, since the controller's 72-hour clock to the Commissioner starts running regardless of how quickly a processor reports upstream"],
        ],
    },
    {
        icon: "bi:file-earmark-lock",
        iconColor: "text-[#198754]",
        title: "DOCUMENTATION & ACCOUNTABILITY",
        rows: [
            [
                "Requirement: ",
                "Controllers and processors must document compliance measures, processing operations, risk assessments, and actions taken to address risks, and make records available to the Data Protection Office on request",
            ],
            [
                "Oversight: ",
                "The Office carries out periodical audits of controllers and processors to verify compliance",
            ],
        ],
    },
];

const parallelExample = [
    [
        "Discovery:",
        " Security monitoring flags unauthorized access to a mailbox containing client onboarding documents and personal data",
    ],
    [
        "Internal Escalation (Hours 0-24):",
        " Incident response team contains the account, and the DPO leads the impact assessment - this is exactly the coordination role the DPO Regulations 2026 formalize",
    ],
    [
        "Commissioner Notification (Within 72 Hours):",
        " Controller notifies the Data Protection Office with the nature, scope, and remediation status of the incident",
    ],
    [
        "Data Subject Notification (If High Risk):",
        " Affected clients notified where the exposed data creates a meaningful risk of harm",
    ],
    [
        "Cross-Border Consideration:",
        " If the GBC's underlying beneficial owners or group entities sit outside Mauritius, notification obligations under other jurisdictions' laws may run in parallel",
    ],
];

const sectorData = [
    {
        icon: "bi:bank",
        title: "Global Business Companies & Financial Services",
        regulatoryFocus:
            "DPA 2017, DPO Regulations 2026, FSC licensing conditions, cross-border transfer restrictions for group structures",
        industryFocus:
            "Management companies, GBC administrators, fund administrators, wealth management, insurtech",
        serviceHeading: "Financial Services-Specific Services:",
        services: [
            [
                "Controller/Processor Determination: ",
                "Clarifying which entity in a GBC structure holds decision-making power over processing, and who processes on their behalf",
            ],
            [
                "In-House DPO Training: ",
                "Preparing the staff member who will hold the DPO role once outsourced arrangements are no longer sufficient",
            ],
            [
                "Cross-Border Transfer Review: ",
                "Mapping data flows to group entities, custodians, and administrators outside Mauritius against the adequacy and safeguards requirements",
            ],
            [
                "FSC-Aligned Security Controls: ",
                "VAPT and control evidence supporting both DPA 2017 and Financial Services Commission expectations",
            ],
            [
                "Client Due Diligence Data Handling: ",
                "Security review of KYC/CDD data storage and access controls",
            ],
        ],
    },
    {
        icon: "healthicons:health",
        title: "Healthcare & Health Tech",
        regulatoryFocus:
            "DPA 2017 special category data provisions, DPO Regulations 2026, breach notification for sensitive health data",
        industryFocus:
            "Private clinics, diagnostic centers, telehealth platforms, medical tourism operators",
        serviceHeading: "Healthcare-Specific Services:",
        services: [
            [
                "Sensitive Data Risk Assessment: ",
                "DPIA support for processing health data, which carries elevated risk classification under the Act",
            ],
            [
                "Access Control Review: ",
                "Technical safeguards around patient records and diagnostic systems",
            ],
            [
                "Breach Notification Readiness: ",
                "72-hour workflow design specific to health data incidents",
            ],
            [
                "DPO Training for Clinical Environments: ",
                "Practical training that accounts for clinical workflows, not just office-based data handling",
            ],
        ],
    },
    {
        icon: "bi:building",
        title: "Hospitality, Tourism & Real Estate",
        regulatoryFocus:
            "DPA 2017 obligations around guest and buyer personal data, cross-border booking platform data flows",
        industryFocus:
            "Hotels and resorts, property developers, IRS/RES real estate schemes, travel agencies",
        serviceHeading: "Hospitality & Real Estate-Specific Services:",
        services: [
            [
                "Guest Data Inventory: ",
                "Mapping personal data collected through booking platforms, loyalty programs, and payment processing",
            ],
            [
                "Third-Party Booking Platform Review: ",
                "Assessing data-sharing arrangements with international OTAs and payment providers",
            ],
            [
                "Buyer Data Protection for Real Estate Schemes: ",
                "Registration and DPO support for developers handling foreign buyer personal and financial data",
            ],
            [
                "PCI-Aligned Payment Security: ",
                "VAPT covering payment processing systems handling guest and buyer card data",
            ],
        ],
    },
    {
        icon: "bi:headset",
        title: "BPO, ICT & Outsourcing",
        regulatoryFocus:
            "DPA 2017 processor obligations, cross-border transfer where client data originates outside Mauritius, contractual security clauses",
        industryFocus:
            "Call centers, shared services centers, software development outsourcing, IT-enabled services",
        serviceHeading: "BPO & ICT-Specific Services:",
        services: [
            [
                "Processor Registration Support: ",
                "Registration where the organization acts as a data processor on behalf of overseas clients",
            ],
            [
                "Client Security Questionnaire Support: ",
                "Evidence packages for enterprise clients' vendor security due diligence",
            ],
            [
                "Contractual Security Clause Review: ",
                "Ensuring outsourcing contracts reflect processor-to-controller breach notification duties",
            ],
            [
                "ISO 27001/SOC 2 Readiness: ",
                "Certification support that satisfies both local compliance and international client expectations",
            ],
        ],
    },
    {
        icon: "bi:shop",
        title: "SMEs, E-Commerce & Public Sector Bodies",
        regulatoryFocus:
            "DPA 2017 baseline obligations with no small-business exemption; e-commerce payment and customer data handling",
        industryFocus:
            "Retail and e-commerce platforms, professional services firms, public bodies, sole traders",
        serviceHeading: "SME & Public Sector-Specific Services:",
        services: [
            [
                "Right-Sized DPO Readiness: ",
                "Practical, proportionate DPO training for organizations without a dedicated compliance function",
            ],
            [
                "Registration & Renewal Management: ",
                "Ensuring the 3-year registration cycle doesn't lapse unnoticed",
            ],
            [
                "Customer Data Security Review: ",
                "VAPT and access control review for e-commerce checkout and customer account systems",
            ],
            [
                "Public Body Compliance Support: ",
                "DPA 2017 alignment for government-linked entities and statutory bodies",
            ],
        ],
    },
];

const roadmapData = [
    {
        phase: "Phase 1: Assess & Classify (Weeks 1-3)",
        items: [
            [
                "Registration Status Check: ",
                "Confirm whether your organization is registered as a controller or processor, and when the current registration expires",
            ],
            [
                "Processing Activity Inventory: ",
                "Map what personal data is collected, why, where it's stored, and who it's shared with, including any cross-border flows",
            ],
            [
                "Current DPO Position Review: ",
                "Assess whether an existing DPO arrangement (internal or outsourced) will satisfy the 2027 in-house requirement",
            ],
            [
                "Gap Analysis: ",
                "Score current practices against DPA 2017 and DPO Regulations 2026 requirements",
            ],
        ],
    },
    {
        phase: "Phase 2: Designate & Register (Weeks 3-8)",
        items: [
            [
                "Internal DPO Selection: ",
                "Identify a suitable staff member with the standing, independence, and capacity to hold the role",
            ],
            [
                "DPO Training & Certification: ",
                "Structured training covering DPA 2017 obligations, breach coordination, DPIA methodology, and the specific duties under the 2026 Regulations",
            ],
            [
                "Data Protection Office Notification: ",
                "File the DPO designation within the required window and publish contact details on the website and premises",
            ],
            [
                "Registration/Renewal Filing: ",
                "Complete or renew controller/processor registration where needed",
            ],
        ],
    },
    {
        phase: "Phase 3: Build the Program (Months 2-4)",
        items: [
            [
                "Breach Response Plan: ",
                "A tested 72-hour notification workflow with pre-drafted Commissioner and data-subject templates",
            ],
            [
                "DPIA Process: ",
                "A repeatable methodology for assessing high-risk processing activities before they launch",
            ],
            [
                "Vendor & Processor Contracts: ",
                "Security and breach-notification clauses reviewed across third-party arrangements",
            ],
            [
                "Policy Framework: ",
                "Written data protection policies covering lawful basis, retention, and data subject rights handling",
            ],
        ],
    },
    {
        phase: "Phase 4: Validate & Certify (Months 4-6)",
        items: [
            [
                "VAPT Validation: ",
                "Technical testing of systems handling personal data to evidence the Act's security-of-processing requirement",
            ],
            [
                "Compliance Audit: ",
                "Full DPA 2017 and DPO Regulations 2026 audit ahead of the 1 January 2027 deadline",
            ],
            [
                "Tabletop Exercise: ",
                "Breach-response dry run with the DPO and executive team participating",
            ],
            [
                "Optional Certification: ",
                "ISO 27001 or SOC 2 readiness where international clients require it",
            ],
        ],
    },
    {
        phase: "Phase 5: Sustain (Ongoing)",
        items: [
            [
                "Registration Renewal Tracking: ",
                "Calendar-based tracking ahead of the 3-year registration cycle",
            ],
            [
                "DPO Refresher Training: ",
                "Ongoing upskilling as the Data Protection Office issues further guidance",
            ],
            [
                "Annual Reassessment: ",
                "Refreshed processing inventory and DPIA reviews as the business evolves",
            ],
            [
                "Advisory Retainer: ",
                "Standing support for the DPO on complex processing decisions and incident response",
            ],
        ],
    },
];

const faqs = [
    {
        question:
            "What is the Data Protection Act 2017 and who does it apply to in Mauritius?",
        answer:
            "The Data Protection Act 2017 (DPA 2017) is Mauritius' primary data protection law, in force since 15 January 2018, replacing the Data Protection Act 2004. Alignment: The Act incorporates principles from the EU's GDPR and the Council of Europe's Convention 108+, and is administered by the Data Protection Office, headed by the Data Protection Commissioner. Who It Applies To: Every data controller established in Mauritius, including Global Business Companies licensed under the Financial Services Act, plus entities that use equipment located in Mauritius to process personal data - even if based elsewhere. Practical Reach: This extends well beyond banks and telecoms to e-commerce platforms, hospitality groups, healthcare providers, BPO/ICT companies, and professional services firms.",
    },
    {
        question:
            "What are the DPO Regulations 2026 and when do they take effect?",
        answer:
            "What They Are: The Data Protection (Designation, Tasks and Position of Data Protection Officers) Regulations 2026 (Government Notice No. 117 of 2026), made under section 55 of the DPA 2017 on 17 June 2026. Effective Date: 1 January 2027, with a six-month moratorium granted for organizations to adjust. What Changes: The previously high-level, single-clause DPO obligation becomes a detailed, enforceable framework covering designation, independence, resourcing, and reporting lines. Scope: No general exemption for small businesses, micro-enterprises, or low-volume processing - the rules apply to any entity determining the purposes and means of processing personal data.",
    },
    {
        question:
            "Can we still use an external or outsourced DPO after 1 January 2027?",
        answer:
            "No. Regulation 3(1) requires the DPO to be designated from among the organization's own staff members from 1 January 2027. What This Reverses: Earlier 2023 guidelines permitted the role to be held by someone entirely outside the organization - that option ends with the new Regulations. What To Do Now: Organizations currently relying on an outsourced DPO need to identify and train a suitable internal staff member before the deadline. Where External Support Still Fits: Advisors can continue to deliver DPO training, upskilling, audits, and ongoing compliance advisory - just not hold the statutory DPO title itself.",
    },
    {
        question:
            "Do we need to register with the Data Protection Office, and how long does registration last?",
        answer:
            "Yes. Under section 30 of the DPA 2017, every data controller (and, where applicable, processor) established in Mauritius must register with the Data Protection Office before processing personal data. Validity: Registration is valid for three years under section 16(2) of the Act, and must be renewed before expiry. Fees: Set out in the Data Protection (Fees) Regulations 2020, covering registration, renewal, and certified copies of register entries. Penalty for Lapsing: Processing personal data without valid registration is an offence punishable by a fine of up to MUR 200,000 and imprisonment for up to five years.",
    },
    {
        question:
            "What happens if we suffer a personal data breach in Mauritius?",
        answer:
            "Commissioner Notification: Without undue delay and, where feasible, no later than 72 hours after becoming aware of the breach. Data Subject Notification: Required where the breach is likely to result in a high risk to affected individuals' rights and freedoms. Processor Obligations: A processor that becomes aware of a breach must notify the controller without undue delay. What to Include: Nature of the breach, categories and approximate number of affected data subjects, and measures taken or proposed to address it.",
    },
    {
        question:
            "What are the penalties for non-compliance under the DPA 2017 and DPO Regulations 2026?",
        answer:
            "Processing Without Registration: Fine of up to MUR 200,000 and imprisonment of up to five years. Non-Compliance with Enforcement Notice / False Information: Fine of up to MUR 50,000 and imprisonment of up to two years. Breach of DPO Notification/Publication Duties: Fine of up to MUR 100,000 and imprisonment of up to five years under the new DPO Regulations 2026. Beyond Fines: Criminal liability and reputational damage carry weight well beyond the monetary penalty, particularly for regulated entities and Global Business Companies.",
    },
    {
        question:
            "Does the DPA 2017 restrict transferring personal data outside Mauritius?",
        answer:
            "Yes. Cross-border transfers are restricted to countries the Commissioner recognizes as providing adequate protection, or to transfers made subject to approved safeguards such as binding contractual clauses. Who This Affects Most: Global Business Companies and outsourcing operations that route data processing, storage, or support functions through group entities or vendors outside Mauritius. Practical Step: Map every cross-border data flow - including cloud hosting and SaaS tools - before assuming a transfer is compliant by default.",
    },
    {
        question:
            "What does a DPO actually do under Mauritius law?",
        answer:
            "Core Duties: Advising the organization on DPA 2017 obligations, monitoring compliance, coordinating personal data breach response and notification, and acting as the contact point for the Data Protection Office and data subjects. DPIA Support: Supporting data protection impact assessments for high-risk processing activities. Structural Requirements Under the 2026 Regulations: Independence, a direct reporting line to the highest level of management, adequate resourcing, and ongoing training. What It's Not: A title added to an unrelated job description with no real authority or capacity to act.",
    },
    {
        question:
            "Our organization is a Global Business Company (GBC). Does the DPA 2017 still apply to us?",
        answer:
            "Yes. GBCs licensed under the Financial Services Act are generally treated as data controllers where decision-making power over processing rests with their board, and must register accordingly. Processor Determination: GBCs also need to determine who acts as processor where a management company or administrator processes data on their behalf. DPO Decision: Now shaped directly by the DPO Regulations 2026's in-house staff requirement - an outsourced administrator can no longer simply hold the DPO title for the GBC.",
    },
    {
        question:
            "Is there a small business exemption from the DPO requirement in Mauritius?",
        answer:
            "No. The DPO Regulations 2026 contain no general de minimis exemption for small businesses, micro-enterprises, or low-volume processing. Who Is Covered: Any entity that determines the purposes and means of processing personal data, including sole traders and very small organizations. Practical Implication: The appointment and training obligations reach far beyond large regulated institutions - right down to single-owner businesses handling customer data.",
    },
    {
        question:
            "How does ISECURION help organizations in Mauritius prepare for 1 January 2027?",
        answer:
            "Data Protection Office Registration: Filing and renewal tracking for controllers and processors. DPO Training & Certification: Structured training for the internal staff member who will hold the DPO role from 1 January 2027. Compliance Audits: Full assessment against the DPA 2017 and DPO Regulations 2026. VAPT & Security Assessments: Technical evidence demonstrating the safeguards the Act requires. Ongoing Advisory & Support: Standing support so the DPO function remains resourced and independent rather than becoming a compliance formality.",
    },
    {
        question:
            "Why choose ISECURION as a data protection and cybersecurity partner in Mauritius?",
        answer:
            "Combined Compliance + Technical Depth: DPO training and DPA 2017 compliance work backed by hands-on VAPT and security assessment capability across 500+ engagements globally. Regulatory Fluency: Working familiarity with the DPA 2017, DPO Regulations 2026, FSC licensing conditions, and cross-border transfer requirements. Practical, Right-Sized Programs: Engagement scope that fits sole traders and SMEs as readily as GBCs and financial institutions. Global Delivery Experience: Established presence across Mauritius, India, UAE, Qatar, the wider GCC, and the United States. What We're NOT: Not a compliance checkbox vendor - our goal is a genuinely functioning DPO program, not just a certificate on the wall.",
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
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AEB8D0]">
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

function page() {

    const [turnstileToken, setTurnstileToken] = useState("");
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
    return (
        <main className="min-h-screen overflow-hidden bg-[#050B16] text-white">
            {/* HERO */}
            <section className="relative bg-gradient-to-b from-[#071120] via-[#0A2A33] to-[#030712]">
                <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-9 sm:px-6 sm:py-12 lg:grid-cols-[1.2fr_1.4fr] lg:gap-10 lg:px-8 lg:py-14">
                    <div className="col-span-full">
                        <InsightBreadcrumb currentPage="Data Protection & DPO Compliance Mauritius" />
                    </div>
                    <div className="flex flex-col">
                        <h1 className="font-semibold leading-[1.3] text-white lg:max-w-[440px]">
                            The Compliance Gap Isn't the Law. It's Having Someone Own It.
                        </h1>
                        <p className="mt-5 text-[13px] leading-[1.8] text-[#C1CBDA] sm:text-[15px] 2xl:text-[18px] lg:max-w-[460px]">
                            Most organizations in Mauritius don't fall short of the DPA 2017 because their intentions are wrong -
                            they fall short because no one internally is accountable for registration renewals, breach-response readiness,
                            and now, a properly designated and trained in-house DPO. ISECURION's Data Protection Compliance model exists to
                            close that gap: registration support, DPO training and certification, and a security program built to satisfy an
                            actual Data Protection Office audit, not just a checklist.
                        </p>
                        <h2 className="mt-10 text-[15px] font-bold text-white sm:text-[18px] 2xl:text-[20px]">
                            What This Comprehensive Guide Covers:
                        </h2>
                        <ul className="mt-4 space-y-4">
                            {guideCovers.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-3 text-[14px] leading-[1.7] text-[#D7DCE5] sm:text-[16px]"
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
                            Get Your Free DPO Readiness Assessment
                        </h2>
                        <p className="mt-1 text-[12px] leading-5 text-[#BCC4D1] sm:text-[15px] 2xl:text-[17px]">
                            Prepare for the 2027 compliance deadline.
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
                                        id="email"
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
                                        id="company"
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
                                    <label htmlFor="phone" className={labelClass}>
                                        Phone / WhatsApp <span className="text-[#EF5555]">*</span>
                                    </label>
                                    <input
                                        id="phone"
                                        type="tel"
                                        placeholder="+965..."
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
                                    <label htmlFor="footprint" className={labelClass}>
                                        Primary AI Footprint <span className="text-[#EF5555]">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="footprint"
                                            defaultValue=""
                                            {...register("need", {
                                                required: "Please select your primary AI footprint",
                                            })}
                                            className={`${fieldClassName} appearance-none pr-10 ${errors.need ? "border-[#EF5555]" : ""}`}
                                        >
                                            <option value="">Primary Need *</option>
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
                                            <option value="">Location *</option>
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
                                        id="consent"
                                        type="checkbox"
                                        {...register("consent", {
                                            required:
                                                "Please accept the Terms of Use and Privacy Policy",
                                        })}
                                        className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
                                    />
                                    <label
                                        htmlFor="consent"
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
                                {loading ? "Submitting..." : "Get Your Free Scoping Call →"}
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <div className="bg-[#060D1B]">
                {/* STATS */}
                <section className="border-y border-white/5 bg-[#091222]">
                    <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-5 sm:px-6 lg:grid-cols-4 lg:px-10">
                        {stats.map(([value, label], index) => (
                            <div
                                key={label}
                                className={`px-3 py-2 sm:px-5 ${index > 1 ? "border-t border-white/10 lg:border-t-0" : ""}`}
                            >
                                <p
                                    className={`text-[24px] font-medium sm:text-[30px] 2xl:text-[42px] ${[
                                        "text-[#0F66EA]",
                                        "text-[#C8912A]",
                                        "text-[#3B9E6A]",
                                        "text-[#E24B4A]",
                                    ][index]
                                        }`}
                                >
                                    {value}
                                </p>
                                <p className="mt-1 text-[12px] leading-[1.5] text-[#B1B2B4] sm:text-[13px] lg:max-w-[220px]">
                                    {label}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:pb-4 lg:px-8">
                    <h2 className={h2Class}>
                        The Data Protection Act 2017 Explained
                    </h2>
                    <p className={leadClass}>
                        The Data Protection Act 2017 (Act No. 20 of 2017) came into force on 15 January 2018, replacing the Data Protection
                        Act 2004 and modernizing Mauritius' data protection framework to align with international standards, incorporating
                        principles from the EU's General Data Protection Regulation 2016/679 (GDPR) and the Council of Europe's Convention 108+.
                        The Act is administered by the Data Protection Office, headed by the Data Protection Commissioner, who is appointed by the
                        President on the advice of the Prime Minister and exercises independent supervisory functions, including registration
                        of data controllers and processors, investigation of complaints, conducting audits, issuing enforcement notices,
                        and imposing penalties.
                    </p>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:pb-10 lg:px-8">
                    <h2 className={h2Class}>
                        Who the Act Applies To
                    </h2>
                    <p className={leadClass}>
                        The DPA 2017 applies to every data controller established in Mauritius - a person or public body who alone, or
                        jointly with others, determines the purposes and means of processing personal data and holds decision-making power
                        over that processing. It also applies to entities that use equipment located in Mauritius to process personal data,
                        even if the organization itself is based elsewhere. This reaches well beyond banks and telecoms: Global Business Companies
                        licensed under the Financial Services Act, e-commerce platforms, hospitality
                        groups, healthcare providers, BPO and ICT companies, and professional services firms are all commonly caught by the definition.
                    </p>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:pb-10 lg:px-8">
                    <h2 className={h2Class}>
                        Core Obligations Under the Act
                    </h2>
                    <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                        {coreobligations.map((t) => (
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
                    <Callout
                        icon="bi:lightbulb-fill"
                        title="A Registration Isn't a One-Time Filing"
                    >
                        Many organizations register once with the Data Protection Office and assume the obligation is discharged permanently.
                        Registration is valid for three years under section 16(2) of the Act, and failing to renew it is treated the same as
                        never registering at all - an offence punishable by a fine of up to MUR 200,000 and imprisonment for up to five years.
                        Tracking renewal dates is one of the most common gaps ISECURION finds during compliance audits in Mauritius.
                    </Callout>
                </section>

                <section className={sectionClass}>
                    <h2 className="max-w-[820px] text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]" >
                        DPO Regulations 2026: What Changes by 1 January 2027
                    </h2>
                    <p className={leadClass}>
                        The Data Protection (Designation, Tasks and Position of Data Protection Officers) Regulations 2026, made under
                        section 55 of the DPA 2017 and approved by Cabinet in mid-June 2026, close the gap between the Act's high-level
                        DPO obligation and day-to-day reality. Where the previous framework rested on a single statutory clause supported by
                        non-binding 2023 guidelines, the new Regulations set out precisely how a DPO must be appointed, qualified, resourced,
                        and protected - and they apply
                        to every controller of personal data, with no general exemption for small businesses, micro-enterprises, or low-volume processing.
                    </p>
                    <h3 className={`${h3Class} mt-14`}>
                        What the Regulations Actually Require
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
                    <h2 className="max-w-[820px] text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]">DPA 2017 & DPO Regulations 2026 - Key Obligations at a Glance</h2>
                    <p className={leadClass}>
                        Use this table to understand the core compliance clocks and obligations your organization is now working against:
                    </p>
                    <DataTable
                        headers={[
                            "Obligation",
                            "Governing Provision",
                            "Timeline",
                            "Penalty for Non-Compliance",
                        ]}
                        rows={matrixRows}
                        widths={["w-[19%]", "w-[21%]", "w-[22%]", "w-[21%]"]}
                    />
                    <div className="mt-12 flex items-start gap-3 rounded-[10px] border-l-4 border-[#E0A526] bg-[#1A1C22] px-5 py-6 text-[12px] leading-[1.8] text-[#D1D1D1] sm:text-[14px] 2xl:text-[15px]">
                        <Icon
                            icon="bi:exclamation-triangle-fill"
                            aria-hidden="true"
                            className="mt-1 shrink-0 text-[18px] text-[#F5B82E]"
                        />
                        <p>
                            <strong className="font-semibold text-white">
                                No De Minimis Exemption:
                            </strong>
                            Unlike some comparable frameworks, the DPO Regulations 2026 apply to any entity that determines
                            the purposes and means of processing personal data - including sole traders and very small organizations. There is no
                            revenue threshold, headcount threshold, or processing-volume threshold that exempts a business from appointing a DPO.
                            Organizations that treat the DPO role as a compliance formality risk criminal liability, not just an administrative fine.
                            ISECURION's DPO readiness programs are
                            scoped to fit organizations of every size across Mauritius, from single-entity SMEs to multi-jurisdiction Global Business Companies.
                        </p>
                    </div>
                </section>

                <section className={sectionClass}>
                    <h2 className="max-w-[820px] text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]">
                        Personal Data Breach Notification & Penalties
                    </h2>
                    <p className={leadClass}>
                        A personal data breach in Mauritius triggers obligations on a tight clock, and getting the sequence wrong compounds an
                        already difficult situation with regulatory exposure. Understanding exactly
                        who must be notified, when, and under what conditions is one of the most operationally important parts of DPA 2017 compliance.
                    </p>
                    <div className="mt-10 grid gap-7 md:grid-cols-2">
                        {reportingCards.map((c) => (
                            <article
                                key={c.title}
                                className="rounded-[12px] border-l-4 border-[#1F6BFF] bg-[#0A1020] p-5 sm:p-7"
                            >
                                <h4 className="flex items-start gap-2 text-[15px] font-bold uppercase leading-[1.3] text-[#E4E9F1] md:text-lg lg:text-[21px]">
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
                        Enforcement Powers of the Data Protection Commissioner
                    </h2>
                    <p className={leadClass}>
                        The Commissioner is empowered to investigate complaints, determine whether a breach of the DPA 2017 has occurred, issue enforcement notices requiring remedial action by a set deadline, and refer matters to the Police for prosecution where warranted.
                    </p>
                    <div className="mt-10 rounded-[12px] border-l-4 border-[#1F6BFF] bg-gradient-to-r from-[#121A2A] to-[#161C27] p-5 sm:p-9">
                        <h3 className="text-[15px] font-bold text-white sm:text-[21px]">
                            Example: A Phishing-Driven Data Breach at a Mauritius-Based GBC Administrator
                        </h3>
                        <CheckList items={parallelExample} />
                        <p className="mt-6 text-[12px] leading-[1.8] text-[#D1D1D1] sm:text-[15px] 2xl:text-[17px]">
                            <strong className="font-semibold text-white">
                                Why Preparation Matters:
                            </strong>{" "}
                            Every one of these steps is far faster and less error-prone when the DPO role, the breach-response plan, and the notification
                            templates already exist - rather than being improvised for the first time during a live incident.
                        </p>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:pb-10 lg:px-8">
                    <h2 className={h2Class}>
                        VAPT & Security Assessment Services in Mauritius
                    </h2>
                    <p className={leadClass}>
                        Vulnerability Assessment and Penetration Testing (VAPT) is the technical backbone of DPA 2017's "security of processing"
                        requirement - it is one thing to write a security policy, and another to demonstrate to the Data Protection Office, an auditor,
                        or a client that your systems actually withstand a realistic attack. ISECURION delivers VAPT and broader
                        security assessments to organizations across Mauritius, supporting the technical evidence base your DPO and compliance program need.
                    </p>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:pb-10 lg:px-8">
                    <h2 className={h2Class}>
                        VAPT Service Types Available Through ISECURION
                    </h2>
                    <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                        {serviceTypes.map((t) => (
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
                    <h2 className="max-w-[820px] text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]" >
                        Compliance Audits, DPIA & Certification Support
                    </h2>
                    <p className={leadClass}>
                        Compliance audits assess your organization's alignment against the DPA 2017 and the DPO Regulations 2026, identify control gaps,
                        and provide a clear remediation path - work that ISECURION's
                        Mauritius engagements typically structure around the DPO function itself, so the person accountable for compliance owns the resulting roadmap.
                    </p>

                    <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3" >
                        {support.map((f) => (
                            <article key={f.title} className={blueCardClass}>
                                <h3 className={blueTitleClass}>
                                    <Icon
                                        icon={f.icon}
                                        aria-hidden="true"
                                        className="mt-1 shrink-0 text-[15px] md:text-lg lg:text-[20px]"
                                    />
                                    {f.title}
                                </h3>
                                <LabelRows rows={f.rows} />
                            </article>
                        ))}
                    </div>
                </section>

                <section className={sectionClass}>
                    <h2 className={h2Class}>
                        Industries We Support Across Mauritius
                    </h2>

                    <p className={leadClass}>
                        ISECURION provides tailored data protection, cybersecurity, and
                        compliance support across diverse industries in Mauritius,
                        addressing sector-specific regulatory obligations and operational
                        security requirements.
                    </p>

                    <div className="mt-10 space-y-5">
                        {sectorData.map((sector, index) => (
                            <div
                                key={index}
                                className="rounded-[12px] border-l-4 border-[#006AFF] bg-[#0E1623] p-5 sm:p-6 lg:p-7"
                            >
                                <div className="mb-3 flex items-center gap-2">
                                    <Icon
                                        icon={sector.icon}
                                        className="shrink-0 text-[18px] text-[#006AFF] sm:text-[21px]"
                                    />
                                    <h3 className="text-[22px] font-bold leading-snug text-[#006AFF] sm:text-[26px]">
                                        {sector.title}
                                    </h3>
                                </div>

                                <p className="mb-2 text-[13px] leading-[1.8] text-[#D1D5DB] sm:text-[15px]">
                                    <strong className="text-white">Regulatory Focus:</strong>{" "}
                                    {sector.regulatoryFocus}
                                </p>

                                <p className="mb-3 text-[13px] leading-[1.8] text-[#D1D5DB] sm:text-[15px]">
                                    <strong className="text-white">Industry Focus:</strong>{" "}
                                    {sector.industryFocus}
                                </p>

                                <h4 className="mb-2 text-[14px] font-bold text-[#006AFF] sm:text-lg">
                                    {sector.serviceHeading}
                                </h4>

                                <div className="space-y-0">
                                    {sector.services.map(([label, description], serviceIndex) => (
                                        <div
                                            key={serviceIndex}
                                            className={`flex items-start gap-2 py-2 ${serviceIndex !== sector.services.length - 1
                                                ? "border-b border-[#252D3A]"
                                                : ""
                                                }`}
                                        >
                                            <Icon
                                                icon="mdi:check-circle"
                                                className="mt-[2px] shrink-0 text-[13px] text-[#42B88A] sm:text-[15px]"
                                            />

                                            <p className="text-[13px] leading-[1.7] text-[#FFFFFF] sm:text-[15px]">
                                                <strong className="font-semibold text-white">
                                                    {label}
                                                </strong>
                                                {description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className={sectionClass}>
                    <h2 className={h2Class}>
                        Compliance Roadmap: From Registration Check to a Fully Operational DPO by 1 January 2027
                    </h2>

                    <p className={leadClass}>
                        Moving from an unclear compliance position to a fully operational,
                        audit-ready DPO function requires a phased approach. Here's how
                        ISECURION typically structures a Mauritius data protection engagement:
                    </p>

                    <div className="mt-8 space-y-7 sm:mt-10 sm:space-y-8">
                        {roadmapData.map((phase, index) => (
                            <div key={index}>
                                {/* Phase Heading */}
                                <h3 className="mb-3 text-[20px] font-bold leading-snug text-white sm:text-[22px]">
                                    {phase.phase}
                                </h3>

                                {/* Phase Checklist */}
                                <div className="space-y-0">
                                    {phase.items.map(([label, description], itemIndex) => (
                                        <div
                                            key={itemIndex}
                                            className={`flex items-start gap-2.5 py-2 ${itemIndex !== phase.items.length - 1
                                                    ? "border-b border-[#1C2635]"
                                                    : ""
                                                }`}
                                        >
                                            <Icon
                                                icon="mdi:check-circle"
                                                className="mt-[4px] shrink-0 text-[13px] text-[#42B88A] sm:text-[15px]"
                                            />

                                            <p className="text-[14px] leading-[1.7] text-[#D1D5DB] sm:text-[16px]">
                                                <strong className="font-semibold text-white">
                                                    {label}
                                                </strong>
                                                {description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-20 lg:px-8 text-[mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-20 lg:px-8]">
                    <h2 className=" text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]">
                        Typical Engagement Scope by Organization Size
                    </h2>
                    
                    <DataTable
                        headers={[
                            "Obligation",
                            "Governing Provision",
                            "Timeline",
                            "Penalty for Non-Compliance",
                        ]}
                        rows={engagementScope}
                        widths={["w-[19%]", "w-[21%]", "w-[22%]", "w-[21%]"]}
                    />
                    <div className="mt-12 items-start gap-3 rounded-[10px] border-l-4 border-[#0FEADB] bg-[#0E1623] px-5 py-6 text-[12px] leading-[1.8] text-[#D1D1D1] sm:text-[14px] 2xl:text-[15px]">
                        <h2 className="text-[#0FEADB] text-lg sm:text-[20px]">
                            The Moratorium Is a Runway, Not a Deadline to Wait For
                        </h2>
                        <p>
                           The six-month moratorium after the DPO Regulations 2026 came into force exists to give organizations time to adjust - 
                           not to delay starting. Identifying and training the right internal staff member, restructuring reporting lines, and building a genuinely 
                           independent DPO function all take longer than most organizations expect. 
                           Contact ISECURION for a tailored proposal specific to your organization's size, sector, and current registration status in Mauritius. 
                        </p>
                    </div>
                </section>

                <FAQSection
                        variant="insight"
                        // eyebrow="FAQ'S"
                        title="Frequently Asked Questions: Data Protection & DPO Compliance in Mauritius"
                        faqs={faqs}
                      />
                
                      <InsightCTA
                        heading="Get Your DPO Function Ready Before 1 January 2027"
                        paragraph="From Data Protection Office registration to DPO training, DPIA support, and VAPT - ISECURION helps organizations across Mauritius meet the DPA 2017 and DPO Regulations 2026 while genuinely reducing data risk."
                        buttons={[
                          {
                            href: "/company/contact",
                            content: "Get Your Free DPO Readiness Assessment",
                          },
                        ]}
                      />


            </div>
        </main>
    )
}

export default page