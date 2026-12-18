"use client";
import { Icon } from "@iconify/react";
import Image from "next/image";
import WordReveal, {
    AnimatedCard,
    Animation,
    LeftAnimation,
    RightAnimation,
} from "../../../components/ui/Animation";
import iso27001 from "../../../assets/services/iso27001-background.png";
import yes from "../../../assets/services/yes.svg";

import FAQSection from "../../../components/sections/FAQSection";
import { useForm } from "react-hook-form";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useRef, useState } from "react";
import { iso27001api } from "../../../services/api/contact";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import Link from "next/link";

interface ContactFormData {
    email: string;
    companyname: string;
    phonenumber: string;
    situation: string;
}

const objectives = [
    {
        icon: "gravity-ui:list-timeline",
        title: "Risk Reduction",
        description:
            "Identify and minimise operational risks, model vulnerabilities and potential AI failures.",
    },
    {
        icon: "iconmind:compliance-outline-regular",
        title: "Regulatory Readiness",
        description:
            "Prepare for evolving AI regulations, compliance requirements and audit expectations.",
    },
    {
        icon: "humbleicons:sparks",
        title: "AI Transparency",
        description:
            "Promote explainable AI decisions through transparency, fairness and accountability.",
    },
    {
        icon: "boxicons:lock-keyhole",
        title: "Data & Model Protection",
        description:
            "Safeguard sensitive data, AI models and supply chains against security threats.",
    },
];

const risks = [
    "Prompt injection that triggers unauthorized tool calls",
    "Tool poisoning and malicious tool descriptions",
    "Over-privileged tools and missing authorization",
    "Token misuse, weak OAuth flows and session hijacking",
    "Command injection, SSRF and path traversal in tool code",
    "Cross-server shadowing and untrusted third-party MCP servers",
    "Sensitive data leakage through AI responses",
];

const engagementMilestones = [
    {
        number: "01",
        period: "0–15 min",
        description:
            "Do NOT power off. Do NOT pay. Powering off destroys forensic evidence. Call: +91 88612 01570",
    },
    {
        number: "02",
        period: "15–60 min",
        description: "Network isolate - keep powered on. Disconnect affected systems from network. Preserve ransom note and attacker communications.",
    },
    {
        number: "03",
        period: "Hour 1–2",
        description: "ISECURION remote triage begins. Identify ransomware strain, initial access vector, and scope. Start evidence preservation for CERT-In.",
    },
    {
        number: "04",
        period: "★ Week 3",
        description: "Prepare CERT-In & regulatory reports. ISECURION prepares the mandatory CERT-In incident report. BFSI entities: RBI CSITE notification prepared simultaneously.",
    },
    {
        number: "05",
        period: "⚠ Hour 6",
        description:
            "HARD DEADLINE - CERT-In report submitted. Failure to report before Hour 6 is a compliance violation independent of the attack itself.",
    },
    {
        number: "06",
        period: "Hour 6+",
        description:
            "Forensics, negotiation, recovery. Deep forensic investigation, negotiation assessment, backup recovery, and post-incident hardening.",
    },
];

const regulatoryCoverage = [
    {
        icon: "akar-icons:people-group",
        title: "All Sectors",
        description:
            "CERT-In incident report within 6 hours - mandatory, no exceptions.",
    },
    {
        icon: "lucide:route",
        title: "Banks & NBFCs (RBI)",
        description:
            "RBI CSITE cyber incident report within 6 hours in addition to CERT-In. Simultaneous filing required.",
    },
    {
        icon: "garden:line-graph-square-stroke-20",
        title: "SEBI Regulated Entities",
        description:
            "Exchange / depository notification if market infrastructure systems are affected.",
    },
    {
        icon: "icon-park-outline:heartbeat",
        title: "Insurers (IRDAI)",
        description:
            "IRDAI cyber incident report for insurance companies and intermediaries.",
    },
    {
        icon: "akar-icons:data",
        title: "Any Data Exfiltration (DPDP Act)",
        description:
            `Notify the Data Protection Board and affected individuals "without undue delay" - even if systems are recovered from backups.`,
    },
];

const whoWeHelp = [
    {
        Icon: "boxicons:enterprise",
        heading: "Enterprises & Large Corporates",
        description:
            "Organizations facing sophisticated ransomware attacks with complex infrastructure, multiple subsidiaries, and significant business continuity requirements.",
    },
    {
        Icon: "boxicons:bank",
        heading: "BFSI, FinTech & NBFCs",
        description:
            "Financial institutions with simultaneous CERT-In and RBI CSITE reporting obligations, customer data protection duties, and zero-tolerance for operational disruption.",
    },
    {
        Icon: "boxicons:hospital",
        heading: "Healthcare & Pharmaceutical",
        description:
            "Healthcare organizations managing ransomware incidents involving patient data, critical care systems, and DPDP Act obligations requiring immediate resolution.",
    },
    {
        Icon: "akar-icons:cloud-upload",
        heading: "IT, SaaS & Cloud Businesses",
        description:
            "Technology companies experiencing ransomware on cloud infrastructure or SaaS platforms with customer data obligations and contractual implications.",
    },
    {
        Icon: "boxicons:enterprise",
        heading: "Manufacturing & OT / ICS",
        description:
            "Industrial organizations facing operational technology ransomware, production line shutdown, and supply chain disruption requiring rapid crisis resolution.",
    },
    {
        Icon: "hugeicons:legal-01",
        heading: "Legal & Insurance Teams",
        description:
            "Legal counsel and cyber insurance providers requiring expert negotiation support for clients facing ransomware incidents and claim assessments.",
    },
    {
        Icon: "charm:rocket",
        heading: "SMBs & Fast-Growing Startups",
        description:
            "Small and medium businesses requiring expert guidance during ransomware crises where internal expertise is limited and every decision is critical.",
    },
    {
        Icon: "boxicons:enterprise",
        heading: "Government & Regulated Entities",
        description:
            "Public sector and regulated organizations requiring compliance-aligned ransomware response with transparent documentation and CERT-In / NCIIPC coordination.",
    },
    {
        Icon: "ic:outline-business-center",
        heading: "All Industries Under Attack",
        description:
            "Any organization experiencing encryption, double extortion, or data leak threats requiring immediate professional crisis management in India.",
    },

];

const cards = [
    {
        title: "Without Professional India Response",
        topBorder: "border-t-[#EF4444]",
        tile: "bg-[#eefcf6]",
        icon: "mdi:close-circle",
        iconCls: "text-[#EF4444]",
        items: [
            "Missed CERT-In 6-hour reporting - independent violation on top of the attack",
            "Missed RBI CSITE notification for BFSI entities",
            "Inflated and unrealistic ransom demands",
            "False or incomplete decryption tools paid for Escalation of data leak threats and pressure",
            "Loss of negotiation leverage and control",
            'DPDP Act breach notification failures',
            "Prolonged downtime and reputational damage",
        ],
    },
    {
        title: "With ISECURION India Response",
        topBorder: "border-t-[#10B981]",
        tile: "bg-[#eefcf6]",
        icon: "mdi:check-circle",
        iconCls: "text-[#10B981]",
        items: [
            "CERT-In report filed within 6-hour deadline - no regulatory penalty",
            "RBI, SEBI, and IRDAI notifications handled simultaneously",
            "Reduced ransom demands through strategic negotiation",
            "Validated decryption capabilities before any payment",
            "Extended recovery timelines and reduced pressure",
            "Legal and regulatory compliance throughout",
            "DPDP Act breach notifications managed if personal data exfiltrated",
            "Full recovery with post-incident hardening to prevent recurrence",
        ],
    },
];

const coverage = [
    {
        icon: "lucide:shield-check",
        title: "Immediate Containment & Triage",
        desc: "Remote triage within 1 hour. Identify encrypted systems, initial access vector, and lateral movement scope - without destroying forensic evidence critical for CERT-In reporting.",
    },
    {
        icon: "lucide:clipboard-check",
        title: "CERT-In 6-Hour Reporting",
        desc: "ISECURION prepares and submits the mandatory CERT-In incident report within your 6-hour window. For BFSI entities, we simultaneously handle RBI CSITE notification. No regulatory penalty from missed deadlines.",
    },
    {
        icon: "lucide:message-square",
        title: "Ransomware Negotiation",
        desc: "Professional, controlled engagement with threat actors using secure, anonymous channels. Strategic messaging to reduce demands, validate decryption, and extend timelines. Payment is never the first recommendation.",
    },
    {
        icon: "lucide:chart-no-axes-column-increasing",
        title: "Ransom Demand Assessment",
        desc: "Threat actor profiling, historical pattern analysis, and intelligence-driven assessment of negotiation feasibility and realistic outcomes based on India-active ransomware groups.",
    },
    {
        icon: "lucide:shield-check",
        title: "Decryption Validation",
        desc: "Request and technical verification of decryption samples to assess whether attackers have working decryption capabilities before any payment decisions are made.",
    },
    {
        icon: "lucide:database",
        title: "Double Extortion Response",
        desc: "Evaluation of data exfiltration claims, leak credibility assessment, DPDP Act impact analysis, and double extortion threat management for India-active groups like LockBit, BlackCat, & Cl0p.",
    },
    {
        icon: "lucide:search",
        title: "Digital Forensics & Root Cause",
        desc: "Full CERT-In empanelled DFIR investigation - identify initial access vector, lateral movement path, dwell time, and complete scope of data access and exfiltration.",
    },
    {
        icon: "lucide:handshake",
        title: "Multi-Team Coordination",
        desc: "Seamless coordination with DFIR teams, legal counsel, cyber insurance providers, executive leadership, and CERT-In throughout the crisis - one point of contact, no handoffs.",
    },
    {
        icon: "lucide:scale",
        title: "Legal & Compliance Support",
        desc: "Alignment with CERT-In, RBI, SEBI, IRDAI, and DPDP Act requirements, sanctions screening, and documentation for legal and insurance purposes throughout the engagement.",
    },
];

const methodology = [
    {
        phase: "Step 01",
        number: "01",
        heading: "Immediate Triage & Containment",
        description:
            "Remote engagement within 1 hour. Contain without destroying forensic evidence. Identify encryption scope and initial access vector.",
        side: "left",
    },
    {
        phase: "Step 02",
        number: "02",
        heading: "Threat Actor Profiling",
        description:
            "Identify ransomware group, behavioral patterns, decryption reliability, India activity history, and double extortion track record.",
        side: "right",
    },
    {
        phase: "Step 03",
        number: "03",
        heading: "CERT-In Reporting",
        description:
            "Prepare and submit CERT-In incident report within 6-hour deadline. RBI / SEBI / IRDAI notifications handled simultaneously per sector.",
        side: "left",
    },
    {
        phase: "Step 04",
        number: "04",
        heading: "Negotiation Strategy",
        description:
            "Define communication approach, request proof of decryption, assess data leak credibility, establish recovery timeline and leverage.",
        side: "right",
    },
    {
        phase: "Step 05",
        number: "05",
        heading: "Controlled Engagement",
        description:
            "Managed strategic dialogue via secure, anonymous channels with full documentation. Reduce demands, extend timelines, preserve leverage.",
        side: "left",
    },
    {
        phase: "Step 06",
        number: "06",
        heading: "Recovery & Hardening",
        description:
            "Root cause analysis, data recovery, decryptor validation, and VAPT of recovered environment to prevent re-infection.",
        side: "right",
    },
];

function page() {

    const [turnstileToken, setTurnstileToken] = useState("");
    const [loading, setLoading] = useState(false);
    const turnstileRef = useRef<TurnstileInstance>(null);
    const { success, failure } = useFormRedirect();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>();

    const submit = async (data) => {
        setLoading(true);
        try {
            if (!turnstileToken) {
                toast.error("Please complete CAPTCHA verification");
                return;
            }
            const response = await iso27001api({ ...data, turnstileToken });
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

    const whoNeedsIso27001 = [
        {
            Icon: "coolicons:file-search-round",
            heading: "Gap Assessment",
            description:
                "Assess current AI systems, maturity scoring and gap closure plan.",
        },
        {
            Icon: "ci:file-document",
            heading: "AI Risk Assessment",
            description:
                "Model & data risk analysis, bias & robustness evaluation, AIIA templates.",
        },
        {
            Icon: "iconmind:graphql-schema-outline-regular",
            heading: "AIMS Framework",
            description:
                "Policies, roles, processes, governance and accountability models.",
        },
        {
            Icon: "boxicons:check-shield",
            heading: "Security & Privacy Controls",
            description:
                "Data protection, access control, explainability and secure ML practices.",
        },
        {
            Icon: "eva:settings-2-outline",
            heading: "Implementation Support",
            description:
                "Operationalise controls, integrate into SDLC and CI/CD for models.",
        },
        {
            Icon: "iconmind:compliance-outline-regular",
            heading: "Audit & Certification",
            description:
                "Internal audits, readiness checks and external certification support.",
        },

    ];

    const projectDeliverables = [
        {
            number: "01",
            heading: "CERT-In Incident Report",
            description:
                "Prepared and submitted within the mandatory 6-hour window. Regulatory penalty eliminated from the first hour of engagement.",
        },
        {
            number: "02",
            heading: "Negotiation Activity Report",
            description:
                "Complete documentation of all negotiations, strategy decisions, attacker communications, and engagement timeline with executive summary.",
        },
        {
            number: "03",
            heading: "Decryption Proof Validation",
            description:
                "Technical assessment of decryption samples, validation methodology, and recommendations on attacker capability and payment decision risk.",
        },
        {
            number: "04",
            heading: "Risk Assessment & Advisory",
            description:
                "Payment options, data leak threats, recovery alternatives, and business impact considerations for leadership decision-making.",
        },
        {
            number: "05",
            heading: "Forensic Investigation Report",
            description:
                "Root cause analysis, attack timeline, initial access vector, lateral movement path, and full scope of data access and exfiltration.",
        },
        {
            number: "06",
            heading: "Legal & Insurance Pack",
            description:
                "Documentation formatted for cyber insurance claims, legal review, regulatory compliance evidence, and RBI / SEBI reporting where applicable.",
        },
        {
            number: "07",
            heading: "Threat Actor Intelligence",
            description:
                "Profile of ransomware group including tactics, India activity, historical decryptor reliability, and behavioral patterns for informed decisions.",
        },
        {
            number: "08",
            heading: "90-Day Hardening Roadmap",
            description:
                "Prioritized remediation plan to close every gap the attacker used - VAPT of recovered environment, backup review, MFA, EDR, and IR playbook update.",
        },
    ];

    const capabilities = [
        {
            icon: "lucide:lock",
            title: "Single Extortion",
            desc: "Classic ransomware involving file encryption - ransom reduction, decryption validation, CERT-In reporting, and recovery timeline management.",
        },
        {
            icon: "lucide:clipboard-check",
            title: "Double Extortion",
            desc: "Encryption + data theft. Assess exfiltration credibility, manage leak threat, negotiate data deletion, and coordinate DPDP Act breach notification.",
        },
        {
            icon: "lucide:database",
            title: "Data-Only Extortion",
            desc: "Stolen data without encryption. Assess leak credibility, evaluate DPDP Act and regulatory impact, and manage public disclosure risk.",
        },
        {
            icon: "lucide:users-round",
            title: "Triple Extortion",
            desc: "Attacks targeting the organization, its customers, and partners simultaneously - multi-stakeholder coordination and escalated crisis management.",
        },
        {
            icon: "lucide:network",
            title: "Supply Chain Ransomware",
            desc: "Attacks affecting multiple organizations through supply chain compromise, coordinating response across vendor and customer networks.",
        },
        {
            icon: "lucide:building-2",
            title: "Enterprise-Wide Incidents",
            desc: "Large-scale ransomware affecting multiple subsidiaries or geographic locations with complex stakeholder management and coordinated recovery.",
        },
        {
            icon: "lucide:refresh-cw",
            title: "Re-Encryption & Repeat Attacks",
            desc: "Specialized handling when attackers re-encrypt systems or launch follow-up attacks - enhanced validation and root cause forensics.",
        },
        {
            icon: "lucide:factory",
            title: "OT / ICS Ransomware",
            desc: "Manufacturing and critical infrastructure ransomware affecting operational technology - SCADA / ICS forensics alongside IT incident response.",
        },
        {
            icon: "lucide:handshake",
            title: "Preventive Retainer Services",
            desc: "Pre-incident retainer for faster response, pre-established CERT-In reporting protocols, and IR playbook readiness before an attack occurs.",
        },
    ];

    const whatYouReceive = [
        {
            heading: "CERT-In Empanelled",
            description:
                "Officially on the CERT-In empanelment list. Investigation reports accepted by regulators. Non-empanelled firms cannot meet this requirement.",
            Icon: "lucide:file-badge",
            bgColor: "#0F66EA",
        },
        {
            heading: "24/7 India Response",
            description:
                "Ransomware doesn't attack during business hours. Remote triage within 1 hour of engagement - on-site in Bengaluru and Kolkata.",
            Icon: "mdi:clock-plus-outline",
            bgColor: "#C8912A",
        },
        {
            heading: "India Regulatory Expertise",
            description:
                "We file CERT-In, RBI CSITE, SEBI, IRDAI, and DPDP Act notifications from Hour 1 - simultaneously. Most global firms don't know what RBI CSITE is.",
            Icon: "lucide:globe",
            bgColor: "#7D70F0",
        },
        {
            heading: "Experienced Negotiators",
            description:
                "Direct experience with India-active threat actor groups. Decryptor credibility assessment before any payment discussion. Payment is never the first option.",
            Icon: "lucide:handshake",
            bgColor: "#7D70F0",
        },
        {
            heading: "End-to-End - One Team",
            description:
                "Containment, forensics, negotiation, recovery, regulatory reporting, and hardening - one engagement, one team, one point of contact.",
            Icon: "lucide:users-round",
            bgColor: "#0F66EA",
        },
        {
            heading: "Strict Confidentiality",
            description:
                "All engagements handled with complete discretion, secure communication channels, and need-to-know access throughout.",
            Icon: "lucide:lock-keyhole",
            bgColor: "#C8912A",
        },
        {
            heading: "CERT-In Empanelled + ISO 27001",
            description:
                "Officially on the CERT-In empanelment list - investigation reports accepted by regulators. ISO 27001:2022 certified. Non-empanelled firms cannot meet CERT-In's incident reporting requirement.",
            Icon: "lucide:award",
            bgColor: "#7D70F0",
        },
        {
            heading: "Threat Intelligence",
            description:
                "Ransomware group databases, India-specific activity tracking, historical negotiation patterns, and decryptor reliability data inform every engagement.",
            Icon: "lucide:brain",
            bgColor: "#7D70F0",
        },
    ];

    const faqs = [
  {
    question:
      "What is the CERT-In 6-hour reporting obligation for ransomware in India?",
    answer:
      "Under CERT-In's April 2022 directions, all organizations in India must report ransomware attacks to CERT-In within 6 hours of detecting the incident. This applies regardless of sector or company size. Failure to report within 6 hours is itself a compliance violation - separate from any penalty related to the attack. ISECURION prepares and submits the CERT-In incident report as part of every ransomware engagement.",
  },
  {
    question: "When should an organization engage ransomware negotiators?",
    answer:
      "As soon as ransomware encryption, extortion, or data leak threats are identified. Early engagement preserves leverage, avoids costly mistakes, and allows CERT-In reporting to run in parallel with containment. In India, the 6-hour clock means you cannot afford to wait.",
  },
  {
    question: "Does ISECURION directly communicate with the attackers?",
    answer:
      "Yes. ISECURION acts as a controlled, anonymous intermediary, ensuring all communications are strategic, documented, and aligned with business and legal considerations. We assess threat actor credibility before initiating any dialogue.",
  },
  {
    question: "Can ransomware negotiation reduce the ransom amount?",
    answer:
      "In many cases, yes. Structured negotiation often results in reduced demands and extended timelines, helping organizations explore recovery options before any payment decision is made.",
  },
  {
    question: "Is paying the ransom mandatory during negotiations?",
    answer:
      "No. Negotiation does not mean payment. ISECURION provides risk-based advisory so leadership can decide whether payment is necessary or avoidable. We never recommend payment as a first resort.",
  },
  {
    question: "Does RBI require banks to report ransomware attacks?",
    answer:
      "Yes. Banks and NBFCs must report ransomware incidents to both CERT-In (within 6 hours) and RBI CSITE under RBI's IS Framework. If the attack affects market infrastructure for SEBI-regulated entities, SEBI notification may also be required. ISECURION handles all these simultaneously.",
  },
  {
    question:
      "How do you verify if attackers will actually provide decryption keys?",
    answer:
      "We request and technically validate proof-of-decryption samples to assess whether attackers have working decryption capabilities before any decision is made. We also profile the ransomware group's historical track record on decryption reliability.",
  },
  {
    question: "What is double extortion ransomware?",
    answer:
      "Double extortion involves attackers stealing your data before encrypting it, then threatening to publicly release the stolen data. For Indian organizations, data exfiltration immediately triggers DPDP Act breach notification obligations even if you restore from backups. Most active groups in India today - LockBit, BlackCat, Cl0p, Akira, RansomHub - use double extortion.",
  },
  {
    question: "Is ransomware negotiation legal in India?",
    answer:
      "Negotiation itself is legal. However, regulatory reporting obligations (CERT-In, RBI), sanctions screening, and financial compliance apply. Paying a sanctioned entity could have international implications. ISECURION's team reviews the specific situation before any negotiation or payment decision proceeds.",
  },
  {
    question: "How long does the ransomware negotiation process take?",
    answer:
      "Duration varies by ransomware group, attack complexity, and business impact. Some negotiations resolve in days; others take longer. Critically, CERT-In reporting happens in the first 6 hours regardless of negotiation status - negotiation runs in parallel, not instead of, regulatory obligations.",
  },
  {
    question: "Should I power off my servers when ransomware hits?",
    answer:
      "No. Powering off destroys volatile memory evidence - including decryption keys sometimes held in memory and attacker tooling. The correct first action is network isolation: disconnect from the network while keeping systems powered on. Then call ISECURION at +91 88612 01570 immediately.",
  },
  {
    question: "Can negotiation be done if backups are available?",
    answer:
      "Yes. Even with backups, negotiation may be necessary to address data leak threats from double extortion. Backup integrity must also be verified - many ransomware groups target backup systems first. ISECURION assesses backup viability as part of every engagement.",
  },
  {
    question: "Will ransomware negotiation impact cyber insurance claims?",
    answer:
      "Our approach is designed to align with cyber insurance requirements. We can coordinate with insurers to ensure documentation and processes remain compliant and claims are supported with complete, accurate evidence.",
  },
  {
    question: "How confidential is the ransomware negotiation process?",
    answer:
      "All engagements are handled with strict confidentiality, secure communication channels, and limited access on a need-to-know basis throughout.",
  },
  {
    question:
      "What is double extortion ransomware and how does it affect India organizations?",
    answer:
      "Double extortion involves attackers stealing your data before encrypting it, then threatening to publicly release it unless you pay. For Indian organizations, data exfiltration triggers DPDP Act breach notification obligations - even if you restore from backups. Most active groups in India today (LockBit, BlackCat, Cl0p, Akira, RansomHub) use double extortion. ISECURION manages both the encryption and the data leak threat simultaneously.",
  },
  {
    question:
      "What deliverables does ISECURION provide after a ransomware engagement?",
    answer:
      "Deliverables include: CERT-In incident report (submitted within the 6-hour window), forensic investigation report with root cause analysis, negotiation activity report, decryption proof validation results, legal and insurance documentation pack, and a 90-day post-incident hardening roadmap. For BFSI entities, RBI and SEBI incident reports are included.",
  },
];

    return (
        <div className="bg-[#060D1B]">
            {/* hero section  */}
            <section className="relative  w-full py-14 overflow-hidden bg-[#000000]">
                <div className="absolute left-30  w-[500px] h-[650px] rounded-full blur-[180px] bg-[#0FEADB3D]"></div>
                <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-10">
                    {/* left  */}
                    <div className="flex-1 space-y-4 text-center lg:text-left flex flex-col items-center lg:items-start">
                        <p
                            className="text-sm sm:text-base font-semibold text-[#0FEADB] opacity-0 animate-hero-reveal "
                            style={{ animationDelay: "150ms" }}
                        >
                            Ransomware Crisis Management
                        </p>
                        <h1
                            className="text-[#FFFFFF] opacity-0 animate-hero-reveal lg:max-w-[450px]"
                            style={{ animationDelay: "300ms" }}
                        >
                            Ransomware Response & Negotiation Services India
                        </h1>
                        <p
                            className="text-base sm:text-lg font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] opacity-0 animate-hero-reveal max-w-[540px]"
                            style={{ animationDelay: "450ms" }}
                        >
                            A ransomware attack in India starts a clock you cannot ignore - CERT-In mandatory 6-hour reporting.
                            ISECURION is a CERT-In empanelled cybersecurity firm providing 24/7 ransomware incident response,
                            ransom negotiation, forensic investigation, and full recovery - with all regulatory reporting handled from Hour 1.
                        </p>
                        <Link href="/company/contact">
                            <button
                                className="mt-6 text-base font-medium flex items-center gap-2 px-4 py-3 mx-auto lg:mx-0 rounded-[10px] cursor-pointer text-[#31435C] bg-[#FFFFFF] opacity-0 animate-hero-reveal"
                                style={{ animationDelay: "600ms" }}
                            >
                                Emergency Response {" "}
                                <span>
                                    <Icon icon="akar-icons:arrow-right" />
                                </span>
                            </button>
                        </Link>
                    </div>
                    {/* right  */}
                    <div className="flex-1 px-6 py-8 rounded-[23px] bg-[#202123]">
                        <div className="space-y-2">
                            <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
                                Request Emergency Ransomware Support
                            </h3>
                            <p className="text-sm sm:text-base font-medium text-[#D9D9D9]">
                                Share your details for immediate ransomware response support.
                            </p>
                        </div>
                        <form
                            action=""
                            className="mt-4 space-y-4"
                            onSubmit={handleSubmit(submit)}
                        >
                            {/* email+company name  */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="w-full flex flex-col gap-2">
                                    <label
                                        htmlFor=""
                                        className="text-sm font-normal  text-[#FEFEFE]"
                                    >
                                        Work Email <span className="text-[#E42F23]">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="youremail@gmail.com"
                                        className="text-sm font-normal px-3 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.12px] border-[#262D3D]"
                                        {...register("email", { required: "Email is required" })}
                                    />
                                    {errors.email && (
                                        <p className="text-sm font-normal text-red-500">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>
                                <div className="w-full flex flex-col gap-2">
                                    <label
                                        htmlFor=""
                                        className="text-sm font-normal  text-[#FEFEFE]"
                                    >
                                        Company Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Company name"
                                        className="text-sm font-normal px-3 py-3  rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.12px] border-[#262D3D]"
                                        {...register("companyname")}
                                    />
                                </div>
                            </div>


                            <div className="w-full flex flex-col gap-2">
                                <label
                                    htmlFor=""
                                    className="text-sm font-normal text-[#FEFEFE]"
                                >
                                    Select Your Situation
                                </label>
                                <select
                                    name=""
                                    id=""
                                    className="text-sm font-normal px-3 py-3 py-3 w-full   rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D]"
                                    {...register("situation",

                                    )}
                                >

                                    <option>Select Your Situation</option>
                                    <option>Active Ransomware Attack - systems encrypted NOW</option>
                                    <option>Double Extortion - data exfiltration threat</option>
                                    <option>Ransom Demand Received - need negotiation advice</option>
                                    <option>Attack Contained - need forensics &amp; recovery</option>
                                    <option>Need Decryption Validation</option>
                                    <option>Ransomware Readiness Assessment (pre-attack)</option>
                                    <option>Preventive Retainer Services</option>
                                </select>
                            </div>
                            {/* Captcha */}
                            <div className="mt-7">
                                <div className="flex items-center gap-3">
                                    <Turnstile
                                        ref={turnstileRef}
                                        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                                        onSuccess={(token) => setTurnstileToken(token)}
                                        onExpire={() => setTurnstileToken("")}
                                        onError={() => setTurnstileToken("")}
                                    />
                                </div>
                            </div>
                            {/* check box  */}
                            <div className="flex gap-3">
                                <input
                                    type="checkbox"
                                    className="rounded-[23px] border-[1.4px] border-[#D1D1D1]"
                                />{" "}
                                <p className="text-xs font-medium text-[#D1D1D1]">
                                    By clicking submit below, you agree to our Terms of Use and
                                    Privacy Policy. Additionally, you consent to allow ISECURION
                                    Technology & Consulting Pvt. Ltd. to store and process the
                                    personal information submitted above to provide you the
                                    content requested.
                                </p>
                            </div>
                            <button
                                type="submit"
                                className={`mt-6 w-full text-sm sm:text-base font-semibold flex items-center justify-center py-2.5 gap-2 rounded-[10px]  text-[#FFFFFF] border-2 border-[#00000000] bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                            >
                                Get Immediate Support {" "}
                                <span>
                                    <Icon icon="akar-icons:arrow-right" />
                                </span>
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-20 ">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[23px]">
                    {/* intro */}
                    <Animation>
                    <h2 className="mb-5 lg:max-w-[710px] text-white text-center lg:text-left">
                        Ransomware in India Is a Regulatory Crisis, Not Just a Technical One
                    </h2>
                    </Animation>

                    <Animation>
                    <p className="sectionDescription text-[#D1D1D1] text-center lg:text-left">
                        When ransomware hits an Indian organization, it immediately triggers obligations that go far beyond IT recovery.
                        CERT-In mandatory 6-hour reporting, RBI CSITE notifications, SEBI obligations, and DPDP Act breach duties can all
                        activate simultaneously - and missing any one of them creates an independent compliance violation on top of the attack.
                        ISECURION's ransomware response team is built specifically for India: CERT-In empanelled, with direct experience in BFSI,
                        healthcare, manufacturing, and government sector incidents where regulatory obligations stack within the same 6-hour window.
                    </p>
                    </Animation>

                    {/* two columns */}
                    <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-14 md:grid-cols-2 md:gap-12 lg:mt-[64px] lg:gap-[70px]">
                        <LeftAnimation>
                        <div className="min-w-0">
                            <h3 className="mb-5 text-[20px] font-normal text-[#0FEADB] sm:text-[22px] text-center sm:text-left">
                                India's Unique Regulatory Stack
                            </h3>
                            <div className="max-w-[450px] space-y-6 text-[15px] leading-[1.9] text-[#D1D1D1] sm:text-[17px] text-center sm:text-left">
                                <p>
                                    Most global ransomware firms don't know what RBI CSITE is - and that gap can cost you as much as the attack itself.
                                    CERT-In, RBI, SEBI CSCRF, IRDAI, and DPDP Act notifications can all activate simultaneously within the same 6-hour window.
                                </p>
                            </div>

                        </div>
                        </LeftAnimation>

                        <RightAnimation>
                        <div className="min-w-0">
                            <h3 className="mb-5 text-[20px] font-normal text-[#0FEADB] sm:text-[22px] text-center sm:text-left">
                                Why Professional Negotiation Matters
                            </h3>
                            <div className="max-w-[500px] space-y-6 text-[15px] leading-[1.9] text-[#D1D1D1] sm:text-[17px] text-center sm:text-left">
                                <p>
                                    Engaging threat actors without expertise leads to inflated demands, false decryption tools, loss of leverage, and legal risks.
                                    Professional negotiation controls the narrative, validates attacker claims, reduces financial impact, and buys critical recovery time.
                                </p>
                            </div>
                        </div>
                        </RightAnimation>
                    </div>

                    {/* compliance */}
                    <Animation>
                    <div className="mt-12 sm:mt-14 lg:mt-[72px]">
                        <h3 className="mb-6 text-[20px] font-normal text-[#0FEADB] sm:text-[22px] text-center sm:text-left">
                            CERT-In Empanelled - Not Optional
                        </h3>
                        <p className="max-w-[1120px] text-[15px] leading-[1.9] text-[#D1D1D1] sm:text-[17px] text-center sm:text-left">
                            CERT-In's directions require a CERT-In empanelled organization for incident investigation and forensics.
                            Non-empanelled firms cannot produce reports that satisfy regulatory requirements. ISECURION is on the official CERT-In empanelment list.
                        </p>
                    </div>
                    </Animation>
                </div>
            </section>

            <section className="relative w-full overflow-hidden bg-[#060D1B] py-10 sm:py-12">
                <div className="pointer-events-none absolute bottom-0 left-1/4 h-32 w-64 rounded-full bg-[#0E1623] blur-3xl" />

                <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    <p
                        className="text-sm sm:text-base font-semibold text-[#0FEADB] opacity-0 animate-hero-reveal uppercase text-center lg:text-left"
                        style={{ animationDelay: "150ms" }}
                    >
                        India Regulatory Context
                    </p>
                    <h2 className="mt-5 lg:max-w-[710px] text-white text-center lg:text-left">
                        The First 6 Hours of a Ransomware Attack in India
                    </h2>

                    <p className="mt-4 sectionDescription text-[#D1D1D1] text-center lg:text-left lg:max-w-[830px] text-center lg:text-left">
                        Most Indian organizations lose the regulatory window because they don't know what to do first.
                        ISECURION handles this from the moment we are engaged.
                    </p>
                    <div className="mt-6 sm:mt-14 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 md:gap-4 xl:gap-6">
                        {/* LEFT PANEL: ENGAGEMENT MILESTONES */}
                        <Animation>
                            <div className="h-full rounded-[9px] border border-[#FFFFFF0D] bg-[#0E1623] p-4 sm:p-5 lg:p-5 xl:p-[26px]">
                                {/* Eyebrow */}
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-8 shrink-0 bg-[#0FEADB]" />
                                    <p className="text-[13px] font-semibold uppercase tracking-[2px] text-[#0FEADB] sm:text-sm sm:tracking-[2.5px]">
                                        Hour-by-Hour India Response Playbook
                                    </p>
                                </div>

                                {/* Timeline */}
                                <div className="mt-7 grid grid-cols-[40px_minmax(0,1fr)] gap-x-3 sm:grid-cols-[44px_minmax(0,1fr)] sm:gap-x-4">
                                    {/* Number circles and vertical line */}
                                    <div className="relative flex flex-col items-center">
                                        <div className="absolute bottom-[35px] top-[35px] w-px bg-[#17416B]" />

                                        {engagementMilestones.map((item, index) => (
                                            <AnimatedCard
                                                delay={index * 0.18}
                                                key={item.number}
                                                className="relative z-10 flex min-h-[85px] w-full flex-1 items-start justify-center"
                                            >
                                                <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border border-[#5EB0EC] bg-[#050D1C] shadow-[inset_0_0_0_1px_#3B82F680,0_0_0_3px_#2E89E462] sm:h-[42px] sm:w-[42px]">
                                                    <span className="text-[12px] font-medium text-[#0FEADB]">
                                                        {item.number}
                                                    </span>
                                                </div>
                                            </AnimatedCard>
                                        ))}
                                    </div>

                                    {/* Period and milestone content */}
                                    <div className="flex min-w-0 flex-col">
                                        {engagementMilestones.map((item, index) => (
                                            <AnimatedCard
                                                delay={index * 0.1}
                                                key={item.number}
                                                className={`grid min-h-[85px] grid-cols-[68px_minmax(0,1fr)] gap-x-2 sm:grid-cols-[76px_minmax(0,1fr)] sm:gap-x-3 ${index !== engagementMilestones.length - 1
                                                    ? "border-b border-[#172338] pb-3"
                                                    : ""
                                                    }`}
                                            >
                                                <div className="pt-[30px]">
                                                    <p className="text-[12px] font-medium leading-5 text-[#0FEADB] sm:text-[13px]">
                                                        {item.period}
                                                    </p>
                                                </div>

                                                <div className="min-w-0 pt-4">
                                                    <p className="mt-1 max-w-none text-[12px] font-normal leading-[17px] text-[#D1D1D1] sm:text-[14px] sm:leading-6">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </AnimatedCard>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Animation>

                        {/* RIGHT PANEL: REGULATORY COVERAGE */}
                        <Animation>
                            <div className="h-full rounded-[9px] border border-[#FFFFFF0D] bg-[#101724] p-4 sm:p-5 lg:p-5 xl:p-[26px]">
                                {/* Eyebrow */}
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-8 shrink-0 bg-[#0FEADB]" />
                                    <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-[#0FEADB] sm:text-sm sm:tracking-[2px]">
                                        Reporting Obligations by Sector
                                    </p>
                                </div>

                                <p className="mt-3 max-w-[500px] text-[12px] font-normal leading-[22px] text-[#D1D1D1] sm:text-[14px] sm:leading-[26px]">
                                    ISECURION handles all of these simultaneously so your team can focus on recovery.
                                </p>

                                {/* Sector Cards */}
                                <div className="mt-6 flex flex-col gap-3.5">
                                    {regulatoryCoverage.map((item) => (
                                        <AnimatedCard
                                            key={item.title}
                                            className="grid grid-cols-[38px_minmax(0,1fr)] items-center gap-3 rounded-[6px] border border-[#FFFFFF05] bg-gradient-to-r from-[#19243A] via-[#152F59] to-[#101D32] p-3 sm:grid-cols-[42px_minmax(0,1fr)] sm:gap-3.5 sm:p-3.5 xl:grid-cols-[42px_minmax(0,1fr)_minmax(0,0.95fr)] xl:gap-3.5"
                                        >
                                            {/* Icon */}
                                            <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border-2 border-[#13304F] bg-[#050D1C] sm:h-[42px] sm:w-[42px]">
                                                <Icon
                                                    icon={item.icon}
                                                    className="text-[17px] text-[#0FEADB]"
                                                />
                                            </div>

                                            {/* Sector and Regulations */}
                                            <div className="min-w-0 self-center">
                                                <h3 className="text-[13px] sm:text-[14px] font-medium leading-[19px] text-white sm:text-[12px]">
                                                    {item.title}
                                                </h3>
                                            </div>

                                            {/* Sector Description */}
                                            <div className="col-span-2 min-w-0 border-t border-[#929BFF94] pt-2.5 xl:col-span-1 xl:border-l xl:border-t-0 xl:pl-3 xl:pt-0">
                                                <p className="text-[10px] sm:text-[12px] font-normal leading-[19px] text-[#9DB4CF]">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </AnimatedCard>
                                    ))}
                                </div>
                            </div>
                        </Animation>
                    </div>
                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    {/* heading  */}
                    <Animation>
                        <div className="space-y-4 text-center lg:text-left">
                            <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading uppercase">
                                Who We Help
                            </p>
                            <h2 className="text-[#FFFFFF] lg:max-w-[700px]">
                                Organizations Facing Ransomware & Extortion Threats
                            </h2>
                            <p className="sectionDescription text-[#D1D1D1] lg:max-w-4xl ">
                                ISECURION supports organizations across industries experiencing active ransomware incidents or extortion threats.
                            </p>
                        </div>
                    </Animation>
                    <div className="mt-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-6">
                            {whoWeHelp.map((item, index) => (
                                <AnimatedCard
                                    key={index}
                                    delay={index * 0.15}
                                    className="relative px-5 pt-4 pb-8 space-y-3 rounded-lg bg-[#66666614] border-[0.99px] border-[#0B15301F]"
                                >
                                    <div className="absolute left-0 w-[2px] h-[23px] rounded-tr-sm rounded-br-sm bg-[#0FEADB]"></div>
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                                            {item.heading}
                                        </h3>
                                        <span>
                                            <Icon
                                                icon={item.Icon}
                                                className="w-[25px] h-[25px] text-[#0FEADB]"
                                            />
                                        </span>
                                    </div>
                                    <p className="mt-6 text-[15px] font-normal text-[#D1D1D1] max-w-[300px]">
                                        {item.description}
                                    </p>
                                </AnimatedCard>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-24">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[26px]">
                    {/* heading */}
                    <div className="text-center">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#0FEADB] sm:text-base">
                            Business Critical
                        </p>
                        <h2 className="mb-5 text-white">
                            Why Ransomware Response Services Matter
                        </h2>
                        <p className="mx-auto mb-10 max-w-[820px] text-[15px] leading-[1.8] text-[#D1D1D1] sm:text-[17px] lg:mb-[60px] lg:text-base">
                            Professional, India-specific response prevents compounding the attack with compliance failures.
                        </p>
                    </div>

                    {/* cards */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-[20px]">
                        {cards.map((c, i) => (
                            <AnimatedCard delay={i * 0.15}
                                key={c.title}
                                className={`min-w-0 rounded-t-[18px] border-t-2 px-1 pt-5 sm:px-5 ${c.topBorder}`}
                            >
                                <div className="mb-5 flex items-center gap-3.5">
                                    <span
                                        className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[8px] ${c.tile}`}
                                    >
                                        <Icon
                                            icon={c.icon}
                                            className={`text-[22px] ${c.iconCls}`}
                                            aria-hidden
                                        />
                                    </span>
                                    <h3 className="text-[14px] font-bold leading-snug text-white sm:text-[15px]">
                                        {c.title}
                                    </h3>
                                </div>

                                <ul className="list-disc space-y-[9px] pl-[18px] marker:text-[#D1D1D1]">
                                    {c.items.map((item) => (
                                        <li
                                            key={item}
                                            className="text-[14px] leading-[1.6] text-[#D1D1D1] sm:text-[15px]"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-20 ">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[20px]">
                    <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading uppercase text-center lg:text-left">
                        Scope of Work
                    </p>

                    <h2 className="mt-4 lg:max-w-[640px] text-white text-center lg:text-left">
                        Comprehensive Ransomware Response Services
                    </h2>

                    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {coverage.map((c, i) => (
                            <AnimatedCard
                                delay={i * 0.15}
                                key={c.title}
                                className="rounded-[10px] border border-[#18242F] bg-[#0E1623] p-5 sm:p-6 lg:px-[15px] lg:py-[20px] xl:px-6 xl:py-8"
                            >
                                <div className="mb-4 flex items-start justify-between gap-4">
                                    <h3 className="min-w-0 text-[15px] font-medium leading-[1.55] text-white sm:text-[17px]">
                                        {c.title}
                                    </h3>
                                    <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[8px] bg-[#182331]">
                                        <Icon
                                            icon={c.icon}
                                            className="h-[20px] w-[20px] text-[#0FEADB]"
                                            aria-hidden
                                        />
                                    </span>
                                </div>

                                <div className="mt-6 text-[#D1D1D1]">
                                    <p className="sectionDescription text-[15px]">{c.desc}</p>

                                </div>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <Animation>
                        <div className="max-w-4xl mx-auto text-center space-y-4">
                            <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading uppercase">
                                Our Approach
                            </p>
                            <h2 className="text-[#FFFFFF]">
                                Structured, India-Compliant Response Approach
                            </h2>
                            <p className="sectionDescription text-[#D1D1D1]">
                                ISECURION follows a proven methodology designed to satisfy CERT-In requirements while protecting business interests.
                            </p>
                        </div>
                    </Animation>
                    <div className="relative mt-10">
                        {/* Timeline line */}
                        <div className="absolute top-0 bottom-0 left-[17px] w-[1px] bg-linear-to-b from-[#0FEADB] to-[#263028] sm:left-1/2 sm:-translate-x-1/2" />

                        <div className="relative flex flex-col gap-5">
                            {methodology.map((item, index) => {
                                const isLeft = index % 2 === 0;
                                const phase = String(index + 1).padStart(2, "0");

                                return (
                                    <AnimatedCard
                                        key={index}
                                        delay={index * 0.15}
                                        className="relative grid min-h-[135px] grid-cols-[36px_minmax(0,1fr)] gap-x-4 sm:grid-cols-2"
                                    >
                                        {/* Number */}
                                        <div className="absolute left-0 top-1 z-10 flex h-[36px] w-[36px] items-center justify-center ring-[0.5px] ring-[#C6FF3D7D] text-[11.52px] font-normal text-[#0FEADB] bg-[#0A0D0B] border border-[#0FEADB] sm:left-1/2 sm:-translate-x-1/2">
                                            {phase}
                                        </div>

                                        {/* Left card */}
                                        <div
                                            className={`col-start-2 flex flex-col ${isLeft
                                                ? "items-start pl-0 text-left sm:col-start-1 sm:items-end sm:pr-10 sm:text-right"
                                                : "hidden sm:col-start-1 sm:block sm:invisible"
                                                }`}
                                        >
                                            {isLeft && (
                                                <div className="space-y-3">
                                                    <p className="text-[15px] font-normal tracking-[2px] text-[#0FEADB]">
                                                        Step {phase}
                                                    </p>

                                                    <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                                                        {item.heading}
                                                    </h3>

                                                    <p className="text-sm sm:text-[15px] font-normal max-w-md leading-[25px] text-[#D1D1D1]">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            )}
                                        </div>

                                        {/* Right card */}
                                        <div
                                            className={`col-start-2 flex flex-col justify-start ${!isLeft
                                                ? "items-start pl-0 text-left sm:col-start-2 sm:pl-10"
                                                : "hidden sm:col-start-2 sm:block sm:invisible"
                                                }`}
                                        >
                                            {!isLeft && (
                                                <div className="space-y-3">
                                                    <p className="text-[15px] font-normal tracking-[2px] text-[#0FEADB]">
                                                        Step {phase}
                                                    </p>

                                                    <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                                                        {item.heading}
                                                    </h3>

                                                    <p className="text-sm sm:text-[15px] font-normal max-w-md leading-[25px] text-[#D1D1D1]">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </AnimatedCard>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full py-14 ">
                <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-10">
                    <div className="flex-1 space-y-4 ">
                        <div className="space-y-4 text-center lg:text-left sticky lg:top-24">
                            <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading uppercase">
                                What You Receive
                            </p>
                            <h2 className="text-[#FFFFFF]">
                                Clear Documentation & Advisory Outputs
                            </h2>
                            <p className="sectionDescription text-[#D1D1D1] lg:max-w-[450px]">
                                Comprehensive deliverables for executives, legal teams, insurers, and Indian regulatory requirements
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 px-5 border-l border-[#B1B1B114]">
                        <div className="space-y-6">
                            {projectDeliverables.map((item, index) => (
                                <AnimatedCard key={index} className="flex items-start gap-5">
                                    <div>
                                        <p className="text-sm sm:text-basem font-semibold text-[#0FEADB]">
                                            {String(index + 1).padStart(2, "0")}
                                        </p>
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-base sm:text-[17px] text-[#FFFFFF]">
                                            {item.heading}
                                        </h3>
                                        <p className="text-sm sm:text-[14px] lg:max-w-[490px] text-[#D1D1D1]">
                                            {item.description}
                                        </p>
                                    </div>
                                </AnimatedCard>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-20 ">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[20px]">
                    <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading uppercase text-center lg:text-left">
                        Service Capabilities
                    </p>

                    <h2 className="mt-4 lg:max-w-[640px] text-white text-center lg:text-left">
                        Specialized Ransomware Crisis Management
                    </h2>

                    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {capabilities.map((c, i) => (
                            <AnimatedCard
                                delay={i* 0.15}
                                key={c.title}
                                className="rounded-[10px] border border-[#18242F] bg-[#0E1623] p-5 sm:p-6 lg:px-[15px] lg:py-[20px] xl:px-6 xl:py-8"
                            >
                                <div className="mb-4 flex items-start justify-between gap-4">
                                    <h3 className="min-w-0 text-[15px] font-medium leading-[1.55] text-white sm:text-[17px]">
                                        {c.title}
                                    </h3>
                                    <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[8px] bg-[#182331]">
                                        <Icon
                                            icon={c.icon}
                                            className="h-[20px] w-[20px] text-[#0FEADB]"
                                            aria-hidden
                                        />
                                    </span>
                                </div>

                                <div className="mt-6 text-[#D1D1D1]">
                                    <p className="sectionDescription text-[15px]">{c.desc}</p>

                                </div>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full pt-4 pb-14  bg-[#060D1B]">
                <div className="max-w-7xl mx-auto px-6  overflow-hidden">
                    {/* heading  */}
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10">
                        <LeftAnimation>
                            <div className="w-full text-center lg:text-left space-y-4">
                                <p className="mt-4 sm:mt-0 text-sm sm:text-base font-semibold text-[#0FEADB] uppercase">
                                    Why ISECURION
                                </p>
                                <h2 className=" text-[#FEFEFE] lg:max-w-[528px]">
                                    Trusted Ransomware Response Partner for India
                                </h2>
                            </div>
                        </LeftAnimation>
                    </div>

                    <div className="mt-20">
                        <Animation>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {whatYouReceive.map((item, index) => (
                                    <div
                                        key={index}
                                        className="space-y-3 pl-5 border-l border-[#0F66EA29]"
                                    >
                                        <div
                                            className="w-[45px] h-[45px] flex items-center justify-center rounded-xl"
                                            style={{ backgroundColor: `${item.bgColor}` }}
                                        >
                                            <Icon
                                                icon={item.Icon}
                                                className="text-xl text-[#FFFFFF]"
                                            />
                                        </div>
                                        <h3 className="mt-3 text-[15px] font-medium text-[#F5F0E8]">
                                            {item.heading}
                                        </h3>
                                        <p className="text-[13px] font-normal leading-[22px] text-[#D1D1D1D6] max-w-full">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </Animation>
                    </div>
                </div>
            </section>
            <FAQSection
                title={
                    <>
                        Frequently Asked Questions -
                        <br className="hidden sm:block" />
                        Ransomware Response & Negotiation
                    </>
                }
                description=""
                faqs={faqs}
            />

            <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
                <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
                    <div className="relative overflow-hidden rounded-t-[42px] pt-10">
                        <div className="relative z-10 space-y-5">
                            <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                                Emergency Ransomware Response Support
                            </h3>

                            <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                                CERT-In empanelled. 24/7 India response. CERT-In 6-hour reporting handled from Hour 1. Call now or send an emergency request.
                            </p>

                            <div className="flex flex-col gap-4 py-3 sm:flex-row">
                                <Link href="/company/contact">
                                    <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                                        Request Emergency Response 
                                        <span>
                                            <Icon icon="ep:right" width={20} />{" "}
                                        </span>
                                    </button>
                                </Link>
                                <Link href="tel:+918861201570" target="_blank">
                                    <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg px-5 py-3 text-base font-medium text-white border border-[#FFFFFF29]  transition-all duration-200 ">
                                        <span>
                                            <Icon icon="andrsrxn:phone-incoming" width={20} />{" "}
                                        </span>
                                        Call India (Bangalore): +91- 8861201570
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default page