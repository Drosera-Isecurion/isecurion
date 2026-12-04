"use client";
import React, { useRef, useState } from "react";
import { Icon } from "@iconify/react";
import InsightCTA from "../../../components/ui/InsightCTA";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import {
  masTrmComplianceServicesSingapore,
  penetrationTestingVaptServicesAustralia,
} from "../../../services/api/contact";
import Link from "next/link";
import WordReveal, {
    Animation,
    AnimatedCard,
    LeftAnimation,
    GradientIcon,
    RightAnimation,
} from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import { desc } from "framer-motion/m";
import { services } from "../../../lib/seo/services";

interface ContactFormData {
    email: string;
    companyname?: string;
    phonenumber: string;
    need: string;
    institutiontype: string;
    turnstileToken: string;
    consent: boolean;
}

const reasons = [
    "MAS TRM gap assessment and remediation roadmap",
    "Cyber Hygiene Notice readiness review",
    "Penetration testing and adversarial attack simulation",
    "Cloud, API and third-party technology risk review",
    "Incident response readiness and tabletop exercises",
    "Evidence packs for internal audit and supervisory reviews",
];

const serviceAreas = [
    "Banks",
    "Insurers",
    "Capital markets",
    "Payment institutions",
    "Fintech",
    "Technology providers to FIs",
];

const needs = [
    "MAS TRM gap assessment",
    "Cyber Hygiene Notice readiness",
    "Penetration testing / VAPT",
    "Incident response readiness",
    "Third-party / cloud risk review",
    "vCISO / ongoing advisory",
    "Not sure yet",
];

const institutionTypes = [
    "Bank",
    "Insurer",
    "Capital markets / asset manager",
    "Payment institution / digital payment token",
    "Fintech / other MAS-regulated firm",
    "Technology provider to a financial institution",
];

// Small background dots in the hero
const heroDots = [
    { left: "1.2%", top: 22, size: 3 },
    { left: "3.5%", top: 68, size: 3 },
    { left: "10.7%", top: 2, size: 3 },
    { left: "13.2%", top: 6, size: 3 },
    { left: "17%", top: 82, size: 3 },
    { left: "24%", top: 15, size: 3 },
    { left: "34.6%", top: 114, size: 3 },
    { left: "41%", top: 140, size: 3 },
    { left: "46.3%", top: 105, size: 3 },
    { left: "47%", top: 13, size: 3 },
];

const STATS = [
    {
        value: "6 ",
        label: "Cyber Hygiene Notice Requirements",
        color: "text-[#0F66EA]",
    },
    {
        value: "1 Hr",
        label: "Typical MAS Incident Notification Window",
        color: "text-[#C8912A]",
    },
    {
        value: "14 Days",
        label: "Typical Root Cause and Impact Report",
        color: "text-[#3B9E6A]",
    },
    {
        value: "6",
        label: "Step Assessment, Scoping to Evidence Pack",
        color: "text-[#E24B4A]",
    },
];

const industriesWeServe = [
    {
        heading: "Banks and insurers",
        description:
            "Direct expectations on governance, resilience, cyber operations and third-party risk, tested through supervision.",
    },
    {
        heading: "SaaS and technology vendors",
        description:
            "Suppliers to financial institutions, who face due diligence, security questionnaires and contract clauses driven by MAS expectations.",
    },
    {
        heading: "Capital markets firms",
        description:
            "Brokers, fund managers and intermediaries with trading, client data and platform risk to evidence.",
    },
    {
        heading: "Payment institutions & DPT providers",
        description:
            "Always-on payment platforms where availability limits, incident reporting and customer data protection are tightly watched.",
    },
    {
        heading: "Fintechs and licensed startups",
        description:
            "Fast release cycles and cloud-native stacks that need security built into delivery and proof of it for MAS.",
    },
    {
        heading: "Foreign groups with a Singapore entity",
        description:
            "Agent platforms and MCP marketplaces where security evidence supports funding and enterprise sales.",
    },
];

const commonAttacks = [
    {
        title: "Governance and oversight",
        body: "Board and senior management oversee technology risk, include people who understand it, and appoint accountable CIO and CISO roles.",
        desc: "Evidence: board papers, risk appetite, role charters.",
        gradient: "from-[#7C5CFF] to-[#2F7BFF]",
        icon: "bi-people-fill",
    },
    {
        title: "Risk management framework",
        body: "A documented process to identify, assess, treat and monitor technology risk, backed by an asset inventory and risk register.",
        desc: "Evidence: risk register, system inventory, treatment decisions.",
        gradient: "from-[#2F7BFF] to-[#22D3EE]",
        icon: "bi-clipboard-data",
    },
    {
        title: "Secure development and change",
        body: "Security built into delivery, including secure coding, testing before release, controlled change and rapid development practices.",
        desc: "Evidence: SDLC standards, test results, change records.",
        gradient: "from-[#7CB342] to-[#A4C75F]",
        icon: "bi-code-slash",
    },
    {
        title: "Cyber security assessment and testing",
        body: "Vulnerability assessment, penetration testing and exercises that simulate real attackers against critical functions.",
        desc: "Evidence: test reports, retest results, closure tracking.",
        gradient: "from-[#FBBF24] to-[#F472B6]",
        icon: "bi-bug-fill",
    },
    {
        title: "Access control and cryptography",
        body: "Controlled privileged access, strong authentication, and sound key and encryption management for sensitive data.",
        desc: "Evidence: access reviews, MFA coverage, key lifecycle records.",
        gradient: "from-[#F472B6] to-[#7C5CFF]",
        icon: "bi-key-fill",
    },
    {
        title: "Operations and resilience",
        body: "High availability for critical systems, tested recovery and capacity planning so customers are not left without service.",
        desc: "Evidence: recovery test results, availability metrics.",
        gradient: "from-[#7C5CFF] to-[#2F7BFF]",
        icon: "bi-hdd-network",
    },
    {
        title: "Incident management",
        body: "Defined severity models, escalation paths and tested response plans, with timely reporting to MAS for relevant incidents.",
        desc: "Evidence: response plans, exercise reports, incident register.",
        gradient: "from-[#2F7BFF] to-[#22D3EE]",
        icon: "bi-exclamation-octagon",
    },
    {
        title: "Third parties, cloud and APIs",
        body: "Technology risk assessed for every material third party, not only outsourcing, with oversight of cloud and API exposure.",
        desc: "Evidence: due diligence files, contract clauses, monitoring.",
        gradient: "from-[#7CB342] to-[#A4C75F]",
        icon: "bi-diagram-3",
    },
];

const cyberHygieneRequirements = [
    {
        id: 1,
        title: "Secure configuration of IT systems",
        description:
            "Written security standards for systems, applied and checked.",
    },
    {
        id: 2,
        title: "Prompt security updates",
        description:
            "Fixes for known weaknesses applied promptly under a defined process.",
    },
    {
        id: 3,
        title: "Network perimeter controls",
        description:
            "Security devices that restrict unauthorised network traffic.",
    },
    {
        id: 4,
        title: "Malware protection",
        description:
            "Measures that reduce the risk of malware infection.",
    },
    {
        id: 5,
        title: "Privileged account security",
        description:
            "Privileged accounts protected from unauthorised access.",
    },
    {
        id: 6,
        title: "Stronger authentication",
        description:
            "Stronger authentication on critical systems and systems that access customer information.",
    },
];


const ROWS = [
    {
        topic: "Incident notification",
        expectation: "Notify MAS as soon as possible and not later than one hour after discovering a relevant incident",
        prepare:
            "Severity model, named decision-maker, tested escalation path",
    },
    {
        topic: "Root cause and impact report",
        expectation: "Within 14 days of discovery, unless MAS allows longer",
        prepare:
            "Investigation process, evidence preservation, report template",
    },
    {
        topic: "Critical system availability",
        expectation: "High availability, with limits on unscheduled downtime and a recovery time objective of a few hours",
        prepare:
            "Defined critical systems, recovery tests, documented results",
    },
    {
        topic: "Customer information",
        expectation: "IT controls that protect customer information from unauthorised access or disclosure",
        prepare:
            "Data inventory, access controls, encryption, monitoring",
    },
    {
        topic: "Cyber hygiene",
        expectation: "Six baseline requirements, including MFA and prompt updates",
        prepare:
            "Standards, coverage metrics, patch and access evidence",
    },
];


const rows = [
    {
        topic: "Regular cyber security assessment",
        expectation: "Human-led penetration testing and vulnerability assessment",
        prepare:
            "Reports, retest results, closure log",
    },
    {
        topic: "Realistic attack scenarios",
        expectation: "Realistic attack scenarios",
        prepare:
            "Attack narrative, detection gap list",
    },
    {
        topic: "Tested incident response",
        expectation: "Playbook review and tabletop exercises",
        prepare:
            "Exercise report, updated plan",
    },
    {
        topic: "Third-party technology risk",
        expectation: "Vendor, cloud and API risk reviews",
        prepare:
            "Risk ratings, due diligence file",
    },
    {
        topic: "Board and management oversight",
        expectation: "vCISO reporting and risk dashboards",
        prepare:
            "Board packs, tracked actions",
    },
    {
        topic: "Baseline cyber hygiene",
        expectation: "Requirement-by-requirement readiness review",
        prepare:
            "Coverage metrics, configuration samples",
    },
];

const trmservices = [
    {
        title: "MAS TRM gap assessment",
        body: "We assess your environment against the Guidelines and relevant notices, rate each gap by risk and give you a prioritised remediation roadmap.",
        desc: "Output: gap report, heat map, roadmap.",
        gradient: "from-[#7C5CFF] to-[#2F7BFF]",
        icon: "bi-clipboard-check",
    },
    {
        title: "Cyber Hygiene readiness review",
        body: "A focused check of the six Cyber Hygiene requirements using real configuration, access and patching evidence.",
        desc: "Output: requirement-by-requirement findings.",
        gradient: "from-[#2F7BFF] to-[#22D3EE]",
        icon: "bi-shield-check",
    },
    {
        title: "Penetration testing and VAPT",
        body: "CREST-accredited, human-led testing of web, API, mobile, cloud and infrastructure, with retesting to prove fixes.",
        desc: "Output: technical report, retest evidence.",
        gradient: "from-[#7CB342] to-[#A4C75F]",
        icon: "bi-bug-fill",
    },

    {
        title: "Adversarial attack simulation",
        body: "Scenario-based exercises that mimic real attacker techniques against your critical business functions to test detection and response.",
        desc: "Output: attack narrative, detection gaps.",
        gradient: "from-[#FBBF24] to-[#F472B6]",
        icon: "bi-bullseye",
    },
    {
        title: "Incident response readiness",
        body: "Playbook review, escalation design and tabletop exercises that rehearse the MAS notification and reporting clocks.",
        desc: "Output: tested plan, exercise report.",
        gradient: "from-[#F472B6] to-[#7C5CFF]",
        icon: "bi-life-preserver",
    },
    {
        title: "Third-party and cloud risk review",
        body: "Technology risk assessment of vendors, outsourced services, cloud configuration and API exposure.",
        desc: "Output: vendor risk ratings, cloud findings.",
        gradient: "from-[#7C5CFF] to-[#2F7BFF]",
        icon: "bi-diagram-3",
    },
    {
        title: "vCISO and ongoing advisory",
        body: "Senior security leadership on call for board reporting, regulator engagement and tracking remediation to closure.",
        desc: "Output: board packs, tracked actions.",
        gradient: "from-[#2F7BFF] to-[#22D3EE]",
        icon: "bi-person-badge-fill",
    },
    {
        title: "Audit-ready evidence pack",
        body: "Evidence organised against each expectation so internal audit, external auditors and supervisors can review it quickly.",
        desc: "Output: indexed evidence library.",
        gradient: "from-[#7CB342] to-[#A4C75F]",
        icon: "bi-folder-check",
    },
];

const methodologySteps = [
    {
        number: "01",
        step: "Phase 01",
        title: "Scope and licence mapping",
        description:
            "We confirm your licence type, applicable notices, critical systems and the entities and third parties in scope.",
        side: "left",
    },
    {
        number: "02",
        step: "Phase 02",
        title: "Evidence collection",
        description:
            "We gather policies, configurations, access lists, test reports and incident records, and interview owners of each control.",
        side: "right",
    },
    {
        number: "03",
        step: "Phase 03",
        title: "Control testing",
        description:
            "We verify that controls work in practice, using technical checks and, where in scope, penetration testing of critical systems.",
        side: "left",
    },
    {
        number: "04",
        step: "Phase 04",
        title: "Gap analysis and risk rating",
        description:
            "Each expectation is rated against the evidence, and gaps are ranked by business risk and regulatory exposure.",
        side: "right",
    },
    {
        number: "05",
        step: "Phase 05",
        title: "Remediation roadmap and support",
        description:
            "You receive a sequenced plan with owners and effort estimates, and our team helps your engineers close the highest-risk gaps.",
        side: "left",
    },
    {
        number: "06",
        step: "Phase 06",
        title: "Retest and evidence pack",
        description:
            "We retest fixes and compile an indexed evidence pack for internal audit, external auditors and supervisory reviews.",
        side: "right",
    },
];

const gccChecklist = [
    {
        category: "Governance and risk",
        points: [
            "Board and senior management receive regular technology & cyber risk reporting",
            "Accountable CIO and CISO roles are defined and resourced",
            "A current system inventory and technology risk register exist",
        ],
    },
    {
        category: "Security and testing",
        points: [
            "Each of the six cyber hygiene requirements can be evidenced",
            "Critical systems have recent penetration test reports and closed findings",
            "Privileged access and multi-factor authentication coverage are measured",
        ],
    },
    {
        category: "Resilience and incidents",
        points: [
            "Critical systems are defined, with recovery times tested and documented",
            "Your team can decide & notify MAS within the required window, & has rehearsed it",
            "Third parties and cloud services are risk-assessed and monitored",
        ],
    },
];

const Isecservices = [
    {
        title: "Vulnerability Assessment & Penetration Testing",
        description: "Full VAPT service overview and approach",
        icon: "bi-bug-fill",
        gradient: "from-[#7955F5] to-[#2F7BFF]",
    },
    {
        title: "Penetration Testing in Singapore",
        description: "Types of testing, methodology and Singapore frameworks",
        icon: "bi-geo-alt-fill",
        gradient: "from-[#2F7BFF] to-[#22D3EE]",
    },
    {
        title: "Incident Response & DFIR",
        description: "Contain, investigate and recover from incidents",
        icon: "bi-life-preserver",
        gradient: "from-[#7CB342] to-[#A4C75F]",
    },
    {
        title: "Managed Security Services (MSSP)",
        description: "24/7 monitoring and response",
        icon: "bi-activity",
        gradient: "from-[#FBBF24] to-[#F472B6]",
    },

    {
        title: "vCISO Services",
        description: "Security leadership and board reporting on demand",
        icon: "bi-person-badge-fill",
        gradient: "from-[#F472B6] to-[#7C5CFF]",
    },
    {
        title: "SOC 2 Compliance",
        description: "Readiness and audit support ",
        icon: "bi-award-fill",
        gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    },
    {
        title: "ISO 27001 Consulting",
        description: "Implementation, gap assessment and certification support",
        icon: "bi-patch-check-fill",
        gradient: "from-[#2F7BFF] to-[#22D3EE]",
    },

    {
        title: "Phishing Simulation",
        description: "Test how your people respond to real attacks",
        icon: "bi-envelope-exclamation-fill",
        gradient: "from-[#7CB342] to-[#A4C75F]",
    },

];

const faqs = [
    {
        question: "What is MAS TRM?",
        answer:
            "MAS TRM refers to the Monetary Authority of Singapore's Technology Risk Management Guidelines, which set out expectations for how financial institutions govern and manage technology and cyber risk. MAS issued a revised version on 18 January 2021. Alongside the Guidelines, MAS issues legally binding notices, including a Cyber Hygiene Notice and notices on technology risk management and incident reporting, and their numbering and exact wording differ by licence type.",
    },
    {
        question: "Are the MAS TRM Guidelines mandatory?",
        answer:
            "The Guidelines themselves are issued as guidance, but MAS expects financial institutions to implement them in proportion to their size and risk, and supervisors test whether you have done so. Separate MAS notices are legally binding and turn some key requirements into obligations. Confirm with your compliance team which notices apply to your licence.",
    },
    {
        question: "Who needs to follow MAS TRM?",
        answer:
            "The Guidelines apply to financial institutions regulated by MAS, such as banks, insurers, capital markets firms and payment institutions. Technology providers to those firms are not regulated by the Guidelines directly, but are usually held to them through contracts, due diligence and third-party risk assessments.",
    },
    {
        question: "What does the MAS Cyber Hygiene Notice require?",
        answer:
            "It sets six baseline requirements: secure configuration of IT systems, prompt security updates, security devices that restrict unauthorised network traffic, malware protection, securing privileged accounts, and stronger authentication for critical systems and systems that access customer information. Our gap assessment tests each of the six against evidence.",
    },
    {
        question: "How quickly must a relevant incident be reported to MAS?",
        answer:
            "MAS notices commonly require notification as soon as possible and not later than one hour after discovering a relevant incident, followed by a root cause and impact report within 14 days unless MAS allows longer. A relevant incident is generally a system malfunction or IT security incident with severe and widespread impact. Check the notice that applies to your licence type.",
    },
    {
        question: "Does MAS require penetration testing?",
        answer:
            "The Guidelines expect regular assessment of cyber defences, including vulnerability assessment, penetration testing and exercises that simulate real attacker techniques against critical functions, with findings tracked to closure. The right scope and frequency depend on your risk profile. Our team helps you set a defensible testing programme and produces the reports your technology risk function can track.",
    },
    {
        question: "Is there a MAS TRM certification?",
        answer:
            "No. MAS TRM is a supervisory framework, not a certificate you can buy. What you can have is an independent gap assessment, remediation tracking and an evidence pack that shows how you meet each expectation. Frameworks such as ISO 27001 and SOC 2 overlap with MAS TRM and can be mapped to it, but they do not replace it.",
    },
    {
        question: "Can ISECURION deliver penetration testing for Singapore financial institutions?",
        answer:
            "ISECURION is CREST accredited for penetration testing and works from Bengaluru, India. Because Singapore licenses penetration testing providers and CREST accreditation is not a licence, we check and document the licensing and eligibility position before proposing work for a Singapore institution. Put the same question to every provider.",
    },

];

const containerClassName = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

const fieldClassName =
    "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#0D0506] px-2.5 text-[13px] font-normal text-white outline-none placeholder:text-[#D1D1D1] focus:border-[#527FC5]";

const getFieldClassName = (hasError: boolean) =>
    `${fieldClassName} ${hasError ? "!border-red-500" : ""}`;

const labelClassName =
    "mb-1.5 block text-[12px] text-[#E1E4EA] sm:text-[13px] 2xl:text-[15px]";

const GRID2 =
    "md:grid md:grid-cols-[115px_minmax(0,1fr)_190px] md:gap-x-5 lg:grid-cols-[165px_minmax(0,1fr)_295px] lg:gap-x-10";

const GRID =
    "md:grid md:grid-cols-[115px_minmax(0,1fr)_190px] md:gap-x-5 lg:grid-cols-[250px_minmax(0,1fr)_365px] lg:gap-x-10";


function MobileLabel({ children }: { children: string }) {
    return (
        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[white] md:hidden">
            {children}
        </span>
    );
}

function SelectArrow() {
    return (
        <Icon
            icon="mdi:chevron-down"
            width={20}
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
        />
    );
}
function CheckIcon() {
    return (
        <span className="mt-[2.5px] flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full bg-[#A4C75F]">
            <svg viewBox="0 0 12 12" className="h-[10.5px] w-[10.5px]" fill="none">
                <path
                    d="M2.5 6.2l2.2 2.2 4.8-4.8"
                    stroke="#0f0c0c"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </span>
    );
}

function Page() {
    const [turnstileToken, setTurnstileToken] = useState("");
    const [loading, setLoading] = useState(false);
    const turnstileRef = useRef<TurnstileInstance>(null);

    const {
        handleSubmit,
        reset,
        register,
        formState: { errors },
    } = useForm<ContactFormData>({ mode: "onChange" });

    // this is the api calling
    const submit = async (data: ContactFormData) => {
        if (!turnstileToken) {
            toast.error("Please complete CAPTCHA verification.");
            return;
        }

        setLoading(true);
        try {
            const response = await penetrationTestingVaptServicesAustralia({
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
            const err = error as { response?: { data?: { message?: string } } };
            toast.error(
                err.response?.data?.message ||
                "Something went wrong. Please try again.",
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="overflow-x-hidden bg-[#0C031C]">
            {/* ================= SECTION 1 : HERO + FORM ================= */}
            <section className="relative isolate overflow-hidden bg-[#12052A]">
                {/* Base gradient */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10"
                    style={{
                        background:
                            "radial-gradient(ellipse 75% 70% at 8% 100%, #230D48 0%, rgba(35,13,72,0) 70%), linear-gradient(180deg, #11042A 0%, #15062F 55%, #1A0838 100%)",
                    }}
                />

                {/* Grid lines */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10"
                    style={{
                        backgroundImage:
                            "linear-gradient(to right, rgba(128,112,200,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(128,112,200,0.16) 1px, transparent 1px)",
                        backgroundSize: "102px 102px",
                        backgroundPosition: "12px 67px",
                        maskImage:
                            "radial-gradient(ellipse 85% 95% at 75% 15%, #000 30%, transparent 100%)",
                        WebkitMaskImage:
                            "radial-gradient(ellipse 85% 95% at 75% 15%, #000 30%, transparent 100%)",
                    }}
                />

                {/* Dots */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                    {heroDots.map((dot) => (
                        <span
                            key={`${dot.left}-${dot.top}`}
                            className="absolute rounded-full bg-[#8F86B8]/70"
                            style={{
                                left: dot.left,
                                top: dot.top,
                                width: dot.size,
                                height: dot.size,
                            }}
                        />
                    ))}
                </div>

                <div
                    className={`${containerClassName} grid grid-cols-1 gap-8 py-9 sm:py-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12 lg:py-14`}
                >
                    <div className="col-span-full min-w-0">
                        <InsightBreadcrumb currentPage="MAS TRM Compliance Services Singapore" />
                    </div>

                    {/* Left content */}
                    <div className="min-w-0">
                        <h1 className="font-bold leading-[1.4] text-white lg:max-w-[450px]">
                            MAS TRM Compliance Services in Singapore
                        </h1>
                        <p className="mt-4 text-[13px] leading-[1.8] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px]">
                            Gap assessments, CREST-accredited penetration testing and audit-ready evidence mapped to the MAS Technology Risk Management Guidelines and Cyber Hygiene requirements.
                        </p>

                        <p className="mt-4 leading-[1.6] text-white lg:max-w-[308px] text-base sm:text-lg">
                            Turn MAS Technology Risk Expectations into Evidence
                        </p>
                        <p className="mt-3 text-[13px] leading-[1.8] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px]">
                            ISECURION helps banks, insurers, capital markets firms, payment institutions and fintechs in Singapore understand where they stand against MAS technology risk expectations, fix the gaps that matter and prove it with evidence your board, auditors and supervisors can review.
                        </p>
                        <p className="mt-3 text-[13px] leading-[1.8] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px]">
                            We combine a structured gap assessment with hands-on penetration testing, incident response readiness and remediation tracking. As a CREST-accredited company for penetration testing and a CERT-In empanelled auditing organisation, we test the controls rather than only review the policies.
                        </p>
                    </div>

                    {/* Form */}
                    <div
                        id="quote-form"
                        className="h-fit min-w-0 scroll-mt-24 rounded-2xl border border-white/5 bg-[#212224] p-3.5 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-6"
                    >
                        <h2 className="sm:text-[20px] text-[22px] font-semibold text-white ">
                            Request a MAS TRM Proposal
                        </h2>
                        <p className="mt-2 text-[12px] leading-5 text-[#BCC4D1] sm:text-[13px] 2xl:text-[15px]">
                            Tell us what you need and when. We reply within one working day.
                        </p>

                        <form className="mt-6 space-y-4" noValidate onSubmit={handleSubmit(submit)}>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-5">
                                {/* Work Email */}
                                <div className="min-w-0">
                                    <label htmlFor="work-email" className={labelClassName}>
                                        Work Email <span className="text-[#EF5555]">*</span>
                                    </label>
                                    <input
                                        id="work-email"
                                        type="email"
                                        placeholder="youremail@gmail.com"
                                        autoComplete="email"
                                        className={getFieldClassName(!!errors.email)}
                                        {...register("email", {
                                            required: "Work email is required",
                                            pattern: {
                                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                message: "Please enter a valid email address",
                                            },
                                        })}
                                    />
                                    {errors.email && (
                                        <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                                    )}
                                </div>

                                {/* Company Name */}
                                <div className="min-w-0">
                                    <label htmlFor="company-name" className={labelClassName}>
                                        Company Name <span className="text-[#EF5555]">*</span>
                                    </label>
                                    <input
                                        id="company-name"
                                        type="text"
                                        placeholder="Company name"
                                        autoComplete="organization"
                                        className={getFieldClassName(!!errors.companyname)}
                                        {...register("companyname", {
                                            required: "Company name is required",
                                            pattern: {
                                                value: /^[a-zA-Z0-9\s&.,'-]+$/,
                                                message: "Please enter a valid company name",
                                            },
                                        })}
                                    />
                                    {errors.companyname && (
                                        <p className="mt-1 text-xs text-red-500">{errors.companyname.message}</p>
                                    )}
                                </div>

                                {/* Phone / WhatsApp number */}
                                <div className="min-w-0">
                                    <label htmlFor="phone-number" className={labelClassName}>
                                        Phone / WhatsApp number <span className="text-[#EF5555]">*</span>
                                    </label>
                                    <input
                                        id="phone-number"
                                        type="tel"
                                        placeholder="+91..."
                                        autoComplete="tel"
                                        className={getFieldClassName(!!errors.phonenumber)}
                                        {...register("phonenumber", {
                                            required: "Phone number is required",
                                            pattern: {
                                                value: /^[0-9]+$/,
                                                message: "Only numbers are allowed",
                                            },
                                            minLength: {
                                                value: 7,
                                                message: "Enter a valid phone number",
                                            },
                                        })}
                                    />
                                    {errors.phonenumber && (
                                        <p className="mt-1 text-xs text-red-500">{errors.phonenumber.message}</p>
                                    )}
                                </div>


                                <div className="min-w-0">
                                    <label htmlFor="institution-type" className={labelClassName}>
                                        Type of institution <span className="text-[#EF5555]">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="institution-type"
                                            defaultValue=""
                                            className={`${getFieldClassName(!!errors.institutiontype)} appearance-none pr-10`}
                                            {...register("institutiontype", {
                                                required: "Please select type of institution",
                                            })}
                                        >
                                            <option value="" disabled>
                                                Type of institution
                                            </option>
                                            {institutionTypes.map((item) => (
                                                <option key={item} value={item}>
                                                    {item}
                                                </option>
                                            ))}
                                        </select>
                                        <SelectArrow />
                                    </div>
                                    {errors.institutiontype && (
                                        <p className="mt-1 text-xs text-red-500">{errors.institutiontype.message}</p>
                                    )}
                                </div>

                                <div className="min-w-0 sm:col-span-2">
                                    <label htmlFor="type-test" className={labelClassName}>
                                        What do you need? *<span className="text-[#EF5555]">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="type-test"
                                            defaultValue=""
                                            className={`${getFieldClassName(!!errors.need)} appearance-none pr-10`}
                                            {...register("need", {
                                                required: "Please select the type of need",
                                            })}
                                        >
                                            <option value="">What do you need?</option>
                                            {needs.map((item) => (
                                                <option key={item} value={item}>
                                                    {item}
                                                </option>
                                            ))}
                                        </select>
                                        <SelectArrow />
                                    </div>
                                    {errors.need && (
                                        <p className="mt-1 text-xs text-red-500">{errors.need.message}</p>
                                    )}
                                </div>
                            </div>

                            {/* Cloudflare Turnstile */}
                            <div className="flex items-center gap-3">
                                <Turnstile
                                    ref={turnstileRef}
                                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                                    onSuccess={(token) => setTurnstileToken(token)}
                                    onExpire={() => setTurnstileToken("")}
                                    onError={() => setTurnstileToken("")}
                                />
                            </div>

                            {/* Consent */}
                            <div className="flex items-start gap-2 pt-1">
                                <input
                                    id="consent"
                                    type="checkbox"
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
                                    {...register("consent", {
                                        required: "Please accept the Terms of Use and Privacy Policy",
                                    })}
                                />
                                <div className="min-w-0">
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
                                    {errors.consent && (
                                        <p className="mt-1 text-xs text-red-500">{errors.consent.message}</p>
                                    )}
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="!mt-6 flex h-12 w-full items-center justify-center rounded-md border border-[#4D78C4] bg-gradient-to-b from-[#3263B1] to-[#1F4178] text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 sm:h-14 sm:text-[15px] 2xl:text-[18px]"
                            >
                                {loading ? (
                                    <>
                                        <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        Request a Scoping Call <span className="ml-1.5">→</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* ================= SECTION 2 : FULL WIDTH ================= */}
            <section
                className="relative overflow-hidden"
                style={{
                    background:
                        "radial-gradient(ellipse 70% 90% at 10% 0%, #251048 0%, rgba(37,16,72,0) 70%), #0C031C",
                }}
            >
                <div className={`${containerClassName} py-10 sm:py-12 lg:py-16`}>
                    <h3 className="text-[14px] font-bold text-white sm:text-[17px] 2xl:text-[20px]">
                        What we help with:
                    </h3>
                    <ul className="mt-5 space-y-3">
                        {reasons.map((reason) => (
                            <li
                                key={reason}
                                className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[#9AA6CB] lg:text-base"
                            >
                                <CheckIcon />
                                <span>{reason}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8 rounded-md border-l-3 border-[#0FEADB] bg-[#081B2A] px-4 py-5 text-[12px] leading-[1.7] text-[#D1D1D1] sm:text-[14px] 2xl:text-base lg:max-w-6xl">
                        <span className="font-semibold text-white">
                            Preparing for an MAS inspection or a board review?
                        </span>{" "}
                        Tell us your licence type and systems in scope. We will propose a scope and a plan you can act on.
                    </div>


                    <div
                        className="flex flex-row mt-6 text-center lg:text-left animate-hero-reveal gap-3"
                        style={{ animationDelay: "780ms" }}
                    >
                        <Link href="/company/contact">
                            <button
                                type="button"
                                className="inline-flex h-[45px] items-center justify-center rounded-lg bg-white px-5 text-[13px] font-semibold text-[#31435C] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f3f3f3] cursor-pointer"
                            >
                                Request a scoping call {""}
                                <span className="ml-1.5 text-[17px] leading-none text-[#31435C]">
                                    <Icon icon="mdi:arrow-right"></Icon>
                                </span>
                            </button>
                        </Link>

                        {/* <button className="text-[15px] font-medium  py-3 px-4 rounded-lg  cursor-pointer  text-[#FFFFFF] border border-[#FFFFFF29]">
                            See our MAS TRM services
                        </button> */}
          </div>

                    <div className="mt-8 flex flex-wrap items-center gap-2.5">
                        <span className="mr-1 text-[#9AA6CB] sm:text-[13px] 2xl:text-[14px]">
                            Serving :
                        </span>
                        {serviceAreas.map((area) => (
                            <span
                                key={area}
                                className="rounded-full border border-[#96A5FF57] bg-[#7C5CFF24] px-4 py-1.5 text-[10px] leading-4 text-[#D4DCEC] sm:text-[11px] 2xl:text-[12px]"
                            >
                                {area}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`w-full bg-[#060D1B] py-12 sm:py-16 lg:py-[63px]`}>
                <div className="w-full border-y border-[#13304F] bg-[#091222]">
                    <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-8 lg:px-6 lg:py-[28px]">
                        <dl className="grid grid-cols-1 gap-x-6 gap-y-8 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-x-14">
                            {STATS.map((s) => (
                                <div key={s.value} className="min-w-0 lg:pl-0">
                                    <dt
                                        className={`${s.color} mb-2 text-[38px] font-medium leading-[1.1] sm:text-[40px] xl:text-[42px]`}
                                    >
                                        {s.value}
                                    </dt>
                                    <dd className="max-w-[220px] text-[12px] sm:text-[13px] font-light leading-[1.6] text-[#B1B2B4]">
                                        {s.label}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            <section className="bg-[#060D1B]">
                <div className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
                    <h2 className="max-w-[716px] sm:leading-[57px] tracking-[-0.02em] text-white ">
                        What Is MAS TRM, and Why Does It Matter?
                    </h2>
                    <div className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
                        <p>
                            MAS TRM is shorthand for the Monetary Authority of Singapore's Technology Risk Management Guidelines.
                            They describe how a financial institution should govern, build, run and protect its technology,
                            and how its board and senior management should oversee technology and cyber risk.
                            MAS issued a revised version on 18 January 2021 to reflect cloud, APIs, rapid software delivery
                            and a harsher threat landscape.
                        </p>
                        <p>
                            The Guidelines sit alongside legally binding MAS notices.
                            These include the Cyber Hygiene Notice, which sets six baseline security requirements,
                            and notices on technology risk management that cover system availability, protection of customer information and incident reporting.
                            Notice numbers and exact wording differ by licence type, so the first step is always to confirm which ones apply to you.
                        </p>
                        <p>In practice, MAS expects more than a policy folder. Supervisors look for evidence that
                            controls exist, that they are tested, and that issues found are tracked to closure.
                            That is where most institutions struggle, and where an independent assessment and testing programme helps most.
                        </p>
                    </div>
                    <div className="mt-8 flex items-start gap-3 rounded-md border-l-3 border-[#0FEADB] bg-[#22D3EE12] px-5 py-4 text-[12px] leading-[1.7] text-[#D7DCE5] sm:text-[14px] 2xl:text-[16px]">
                        <p>
                            <strong className="font-semibold text-white">
                                No certificate, only evidence.
                            </strong>{" "}
                            MAS TRM is a supervisory framework, not a certification.
                            What you can build is a clear, independent record of how you meet each expectation. That is what we deliver.
                        </p>
                    </div>
                </div>
            </section>

            <section className="relative w-full py-14 overflow-hidden bg-[#060D1B]">
                <Animation>
                    <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
                        <div className="max-w-6xl space-y-4 text-center lg:text-left">
                            <h2 className="text-[#FFFFFF] max-w-[700px]">
                                Who Needs to Care About MAS TRM?
                            </h2>
                            <Animation>
                                <p className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] ">
                                    The Guidelines are written for MAS-regulated financial institutions, but their effect reaches much further along the supply chain.
                                </p>
                            </Animation>
                        </div>
                        <div className="mt-10 lg:mt-12">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {industriesWeServe.map((item, index) => (
                                    <AnimatedCard
                                        delay={index * 0.15}
                                        key={index}
                                        className="relative flex flex-col justify-between p-5 space-y-4 rounded-lg bg-[#66666614] border border-[#0B15301F]"
                                    >
                                        <div className="absolute left-0 w-[2.5px] h-[25px] rounded-tr-2xl rounded-br-2xl bg-[#0FEADB]"></div>
                                        <div className="flex items-center justify-between gap-8">
                                            <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                                                {item.heading}
                                            </h3>
                                        </div>
                                        <p className="text-[15px] font-normal leading-[24px] text-[#D1D1D1] max-w-[310px]">
                                            {item.description}
                                        </p>
                                    </AnimatedCard>
                                ))}
                            </div>
                        </div>
                    </div>
                </Animation>
            </section>

            <section className="w-full bg-[#060D1B] py-14 sm:py-16 lg:py-[72px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[31px]">

                    <h2 className="mb-6 lg:max-w-[670px] text-[30px] font-normal leading-[1.4] text-white ">
                        What the MAS TRM Guidelines Cover
                    </h2>

                    <p className="mb-12 lg:max-w-[1030px] text-[15px] sm:text-lg leading-[1.7] text-[#D1D1D1] sm:text-[16px] lg:mb-[62px]">
                        The Guidelines span the full technology lifecycle. These are the areas supervisors and auditors most often ask financial institutions to evidence.
                    </p>

                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-[20px]">
                        {commonAttacks.map((c) => (
                            <article
                                key={c.title}
                                className="rounded-[20px] border border-[#96A5FF29] bg-[#060D1B] p-6 sm:px-7 sm:py-9"
                            >
                                <span
                                    className={`mb-6 flex h-[49px] w-[49px] items-center justify-center rounded-[11px] bg-gradient-to-br ${c.gradient}`}
                                >
                                    <Icon
                                        icon={c.icon}
                                        className="h-[22px] w-[22px] text-white"
                                        aria-hidden
                                    />
                                </span>
                                <h3 className="mb-3 text-[17px] sm:text-lg font-medium leading-snug text-white">
                                    {c.title}
                                </h3>
                                <p className="lg:max-w-[225px] text-[14px] sm:text-[15px] leading-[1.75] text-[#9AA6CB] ">
                                    {c.body}
                                </p>
                                <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.75] text-[#7F8BB5]">
                                    {c.desc}
                                </p>
                            </article>
                        ))}
                    </div>
                    <div>
                        <Animation>
                            <p className="mt-14 text-center text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] lg:max-w-5xl mx-auto lg:max-w-6xl">
                                The Guidelines also address newer technology such as virtualisation and connected devices, and expect cyber threat intelligence and
                                regular scenario exercises. Read the current MAS text for the full detail, and talk to us about how it maps to your environment.
                            </p>
                        </Animation>
                    </div>
                </div>
            </section>

            <section className="relative w-full overflow-hidden bg-[#060D1B]">
                <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">

                    {/* Section Heading */}
                    <div className="max-w-6xl">
                        <h2 className="font-medium leading-[1.4] text-white ">
                            The Six Cyber Hygiene
                            <br className="hidden sm:block" /> Requirements
                        </h2>

                        <p className="mt-5 text-[14px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] lg:text-base lg:max-w-5xl">
                            The MAS Cyber Hygiene Notice makes baseline security measures
                            legally binding for relevant financial institutions. It is a good
                            place to start, because gaps here are easy for an assessor to find.
                        </p>
                    </div>

                    {/* Requirements Grid */}
                    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-[18px]">

                        {cyberHygieneRequirements.map((item) => (
                            <div
                                key={item.id}
                                className="flex min-h-[140px] flex-col rounded-[16px] border border-[#96A5FF29] bg-gradient-to-br from-[#111A29] to-[#0A1220] p-5 transition-all duration-300  hover:bg-[#111C2B] sm:min-h-[150px] sm:p-7"
                            >
                                {/* Requirement Number */}
                                <span className="text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.5px] text-[#22D3EE]">
                                    Requirement {item.id}
                                </span>

                                {/* Requirement Title */}
                                <h3 className="mt-2 text-[15px] font-semibold leading-[1.4] text-white sm:text-lg">
                                    {item.title}
                                </h3>

                                {/* Requirement Description */}
                                <p className="mt-3 text-[14px] leading-[1.7] text-[#9AA6CB] sm:text-[15px] max-w-[320px]">
                                    {item.description}
                                </p>
                            </div>
                        ))}

                    </div>

                    {/* Bottom Highlighted Information */}
                    <div className="mt-9 rounded-xl border-l-[3px] border-[#0FEADB] bg-[#22D3EE12] px-4 py-6 sm:px-5 sm:py-6 lg:mt-10 lg:px-6">
                        <p className="text-[13px] leading-[1.8] text-[#C5D0DD] sm:text-[15px]">
                            <span className="font-semibold text-white">
                                How we test these.
                            </span>{" "}
                            We do not stop at reading a policy. We check configuration, sample
                            privileged and MFA coverage, review patching evidence and test
                            whether perimeter and malware controls hold under a real attack.
                        </p>
                    </div>

                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-[40px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">
                    <h2 className="mb-5 max-w-[590px] font-normal leading-[1.45] text-white ">
                        Reporting and Availability Expectations to Plan Around
                    </h2>

                    <p className="mb-9 max-w-[1090px] text-sm sm:text-base leading-[1.7] text-[#D1D1D1] lg:mb-[36px]">
                        Several MAS notices set clocks and limits that your processes must be able to meet.
                        The figures below are typical. Confirm the exact notice and wording for your licence
                        type with your compliance team and legal advisers.
                    </p>

                    {/* table */}
                    <div
                        role="table"
                        aria-label="Regulatory context for MCP and AI agents"
                        className="overflow-hidden rounded-[18px] border border-[#96A5FF29] bg-[#070b19]"
                    >
                        {/* header (desktop) */}
                        <div
                            role="row"
                            className={`${GRID2} hidden border-b border-[#96A5FF57] bg-[#7C5CFF29] px-[16px] py-[16px] text-sm sm:text-base font-semibold text-white md:grid`}
                        >
                            <div role="columnheader">Topic</div>
                            <div role="columnheader">Typical expectation</div>
                            <div role="columnheader">What to prepare</div>
                        </div>

                        {ROWS.map((r) => (
                            <div
                                key={r.topic}
                                role="row"
                                className={`${GRID2} space-y-4 border-b border-[#171d30] px-5 sm:px-10 py-5 last:border-b-0 md:space-y-0 md:px-[16px] md:py-[18px]`}
                            >
                                <div role="cell">
                                    <MobileLabel>Topic</MobileLabel>
                                    <span className="text-sm sm:text-base font-semibold leading-[1.6] text-white">
                                        {r.topic}
                                    </span>
                                </div>
                                <div role="cell">
                                    <MobileLabel>Typical expectation</MobileLabel>
                                    <span className="text-sm sm:text-base leading-[1.6] text-[#9AA6CB]">
                                        {r.expectation}
                                    </span>
                                </div>
                                <div role="cell">
                                    <MobileLabel>What to prepare</MobileLabel>
                                    <span className="text-sm sm:text-base leading-[1.6] text-[#9AA6CB]">
                                        {r.prepare}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* note */}
                    <div className="mt-10 px-4 py-5 flex items-start gap-4 rounded-xl bg-[#FBBF2412] border-l-4 border-[#C8912A]">
                        <span>
                            <Icon
                                icon="bi:exclamation-triangle-fill"
                                className="text-2xl text-[#FBBF24]"
                            />
                        </span>
                        <p className="text-sm sm:text-base font-medium  leading-[25px] text-[#D1D1D1]">
                            <span className="font-semibold text-[#FFFFFF]">
                                One incident, more than one regulator.
                            </span>{" "}
                            Personal data loss may also require a PDPC notification under the PDPA,
                            and card data may involve your acquirer. Plan for all of them in a single
                            response plan. See also our guide to penetration testing in Singapore.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-14 sm:py-16 lg:py-[72px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[31px]">

                    <h2 className="mb-6 max-w-[670px] font-normal leading-[1.4] text-white ">
                        Our MAS TRM Services
                    </h2>

                    <p className="mb-12 lg:max-w-[1030px] text-[15px] sm:text-lg leading-[1.7] text-[#D1D1D1] sm:text-[16px] lg:mb-[62px]">
                        Choose a single service, or combine them into a programme that takes you from first assessment to audit-ready evidence.
                    </p>

                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-[20px]">
                        {trmservices.map((c) => (
                            <article
                                key={c.title}
                                className="rounded-[20px] border border-[#96A5FF29] bg-[#060D1B] p-6 sm:px-7 sm:py-9"
                            >
                                <span
                                    className={`mb-6 flex h-[49px] w-[49px] items-center justify-center rounded-[11px] bg-gradient-to-br ${c.gradient}`}
                                >
                                    <Icon
                                        icon={c.icon}
                                        className="h-[22px] w-[22px] text-white"
                                        aria-hidden
                                    />
                                </span>
                                <h3 className="mb-3 text-[17px] sm:text-lg font-medium leading-snug text-white">
                                    {c.title}
                                </h3>
                                <p className="lg:max-w-[225px] text-[14px] sm:text-[15px] leading-[1.75] text-[#9AA6CB] ">
                                    {c.body}
                                </p>
                                <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.75] text-[#7F8BB5]">
                                    {c.desc}
                                </p>
                            </article>
                        ))}
                    </div>
                     {/* Not sure where to start?  */}
                      <div className="mt-20 flex flex-col items-center  py-6 px-5 space-y-4 rounded-2xl bg-[#000000]">
                        <h3 className="text-lg font-semibold text-[#FFFFFF]">
                          Need testing for MAS TRM first?
                        </h3>
                        <p className="text-[15px] font-normal text-center text-[#D1D1D1]">
                          See how our human-led VAPT programme supports the cyber assessment expectations in the Guidelines.
                        </p>
                        <Link href="/services/vulnerability-assessment-penetration-testing">
                        <button className="flex items-center px-4 py-2.5 rounded-[10px] bg-[#FFFFFF] cursor-pointer">
                          Explore VAPT Services{" "}
                          <span>
                            <Icon icon="akar-icons:arrow-right" />
                          </span>
                        </button>
                        </Link>
                      </div>
                </div>
                
            </section>

           

            <section className="relative w-full overflow-hidden bg-[#060D1B] py-14 sm:py-16 lg:pt-10 lg:pb-20">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    {/* Heading */}
                    <div className="max-w-5xl space-y-4 text-center lg:text-left">
                        <h2 className="text-[#FFFFFF] max-w-[700px]">
                            How a MAS TRM Assessment Runs
                        </h2>
                        <p
                            className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] opacity-0 animate-hero-reveal"
                            style={{ animationDelay: "650ms" }}
                        >
                            A clear sequence keeps the work fast and the outputs usable. Each step produces something your team can act on.
                        </p>
                    </div>

                    {/* Timeline */}
                    <div className="relative mx-auto mt-10 max-w-5xl sm:mt-12 lg:mt-20">
                        {/* Center line on tablet/desktop; left-side line on mobile */}
                        <div className="absolute bottom-5 left-[14px] top-1 w-px bg-gradient-to-b from-[#0FEADB] to-[#263028] sm:left-1/2 sm:-translate-x-1/2" />

                        <div className="relative space-y-8 sm:space-y-8 lg:space-y-9">
                            {methodologySteps.map((item, index) => (
                                <AnimatedCard
                                    delay={index * 0.15}
                                    key={item.number}
                                    className="relative grid min-w-0 grid-cols-[30px_minmax(0,1fr)] gap-x-3 sm:grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)] sm:gap-x-0"
                                >
                                    {/* Left content */}

                                    <div
                                        className={`col-start-2 min-w-0 w-full sm:col-start-1 sm:row-start-1 ${item.side === "left"
                                            ? "sm:pr-7 sm:text-right lg:pr-8"
                                            : "hidden sm:invisible sm:block sm:pl-7 lg:pl-8"
                                            }`}
                                    >
                                        {item.side === "left" && (
                                            <>
                                                <p className="text-sm tracking-[0.12em] text-[#0FEADB] sm:text-[14px]">
                                                    {item.step}
                                                </p>
                                                <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-3 sm:mt-5 w-full max-w-[500px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                                                    {item.description}
                                                </p>
                                            </>
                                        )}
                                    </div>

                                    {/* Number marker */}
                                    <div className="absolute left-0 top-0 z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center border border-[#0FEADB]/60 bg-[#0A0D0B] text-[9px] font-normal text-[#0FEADB] sm:relative sm:col-start-2 sm:row-start-1 sm:mx-auto sm:h-[36px] sm:w-[36px]">
                                        {item.number}
                                    </div>

                                    {/* Right content */}

                                    <div
                                        className={`min-w-0 w-full sm:col-start-3 sm:row-start-1 ${item.side === "right"
                                            ? "col-start-2 sm:pl-5 sm:text-left lg:pl-4"
                                            : "hidden sm:invisible sm:block sm:pr-5 lg:pr-0"
                                            }`}
                                    >
                                        {item.side === "right" && (
                                            <>
                                                <p className="text-sm tracking-[0.12em] text-[#0FEADB] sm:text-[14px]">
                                                    {item.step}
                                                </p>
                                                <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-3 sm:mt-5 w-full max-w-[450px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                                                    {item.description}
                                                </p>
                                            </>
                                        )}
                                    </div>
                                </AnimatedCard>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-[40px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">
                    <h2 className="mb-5 max-w-[540px] leading-[1.45] text-white ">
                        From MAS Expectation to ISECURION Service
                    </h2>

                    <p className="mb-9 max-w-[1090px] text-sm sm:text-base leading-[1.7] text-[#D1D1D1] lg:mb-[36px]">
                        A quick view of how typical expectations map to the work we do and the evidence you end up holding.
                    </p>

                    {/* table */}
                    <div
                        role="table"
                        aria-label="Regulatory context for MCP and AI agents"
                        className="overflow-hidden rounded-[18px] border border-[#96A5FF29] bg-[#070b19]"
                    >
                        {/* header (desktop) */}
                        <div
                            role="row"
                            className={`${GRID} hidden border-b border-[#96A5FF57] bg-[#7C5CFF29] px-[20px] py-[16px] text-sm sm:text-base font-semibold text-white md:grid`}
                        >
                            <div role="columnheader">MAS expectation</div>
                            <div role="columnheader">How we help</div>
                            <div role="columnheader">Evidence you keep</div>
                        </div>

                        {rows.map((r) => (
                            <div
                                key={r.topic}
                                role="row"
                                className={`${GRID} space-y-4 border-b border-[#171d30] px-5 sm:px-10 py-5 last:border-b-0 md:space-y-0 md:px-[20px] md:py-[18px]`}
                            >
                                <div role="cell">
                                    <MobileLabel>MAS expectation</MobileLabel>
                                    <span className="text-sm sm:text-base font-semibold leading-[1.6] text-white">
                                        {r.topic}
                                    </span>
                                </div>
                                <div role="cell">
                                    <MobileLabel>How we help</MobileLabel>
                                    <span className="text-sm sm:text-base leading-[1.6] text-[#9AA6CB]">
                                        {r.expectation}
                                    </span>
                                </div>
                                <div role="cell">
                                    <MobileLabel>Evidence you keep</MobileLabel>
                                    <span className="text-sm sm:text-base leading-[1.6] text-[#9AA6CB] ">
                                        {r.prepare}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* note */}
                    <div className="mt-10 px-4 py-5 flex items-start gap-4 rounded-xl bg-[#22D3EE12] border-l-4 border-[#0FEADB]">
                        <p className="text-sm sm:text-base font-medium  leading-[25px] text-[#D1D1D1]">
                            <span className="font-semibold text-[#FFFFFF]">
                                Already working on other frameworks?
                            </span>{" "}
                            ISO 27001 and SOC 2 controls overlap with many MAS expectations,
                            so we map and reuse evidence instead of starting again. See {' '}
                            <Link href="/services/iso-27001" className="text-[#0F66EA] hover:underline">ISO 27001</Link> consulting and <Link href="/services/soc-2-compliance" className="text-[#0F66EA] hover:underline">SOC 2 compliance</Link>.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-[64px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">
                    {/* SECTION HEADER */}
                    <div className="mb-9 sm:mb-10 lg:mb-[44px]">
                        <h2 className="mb-4 leading-[1.35] text-white ">
                            MAS TRM Readiness Checklist
                        </h2>

                        <p className="text-[14px] leading-[1.7] text-[#D1D1D1] sm:text-[16px]">
                            Use this as a quick self-check before an inspection, a board review or a client audit.
                        </p>
                    </div>

                    {/* CHECKLIST CARDS */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                        {gccChecklist.map((item) => (
                            <article
                                key={item.category}
                                className="flex h-full flex-col rounded-[10px] border border-[#18242F] bg-[#0E1623] px-5 py-7 sm:px-6 sm:py-8 lg:min-h-[266px] lg:px-[26px] lg:py-[35px]"
                            >
                                {/* CATEGORY HEADING */}
                                <div className="mb-6 flex items-center gap-3">
                                    <span className="h-px w-[33px] shrink-0 bg-[#0FEADB]" />

                                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0FEADB] sm:text-[13px]">
                                        {item.category}
                                    </h3>
                                </div>

                                {/* CHECKLIST */}
                                <ul className="space-y-4">
                                    {item.points.map((point) => (
                                        <li key={point} className="flex items-start gap-2.5">
                                            <Icon
                                                icon="mdi:check-circle"
                                                className="mt-[3px] h-[15px] w-[15px] shrink-0 text-[#A4C96B]"
                                                aria-hidden
                                            />

                                            <span className="text-[13px] leading-[1.65] text-[#D1D1D1] sm:text-[14px]">
                                                {point}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                    <div className="mt-10 px-4 py-5 flex items-start gap-4 rounded-xl bg-[#FBBF2412] border-l-4 border-[#C8912A]">
                        <span>
                            <Icon
                                icon="bi:exclamation-triangle-fill"
                                className="text-2xl text-[#FBBF24]"
                            />
                        </span>
                        <p className="text-sm sm:text-base font-medium  leading-[25px] text-[#D1D1D1]">
                            <span className="font-semibold text-[#FFFFFF]">
                                Penetration testing for Singapore clients:
                            </span>{" "}
                            Singapore treats penetration testing as a licensable
                            cybersecurity service overseen by the Cyber Security Agency, and CREST accreditation is not a
                            substitute. Before we scope any Singapore engagement,
                            we confirm in writing whether a licence or a licensed partner is needed for our delivery model.
                            Please ask every supplier the same question.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-14 sm:py-16 lg:py-[72px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[31px]">
                    {/* SECTION HEADER */}
                    <div className="mb-10 space-y-4 sm:mb-12 lg:mb-[46px]">
                        <h2 className="font-normal leading-[1.2] text-white ">
                            Related ISECURION Services
                        </h2>

                        <p className="text-[15px] leading-[1.7] text-[#D1D1D1] sm:text-base lg:text-[18px]">
                            MAS TRM work often sits alongside testing, monitoring, response and compliance programmes.
                        </p>
                    </div>

                    {/* SERVICES GRID */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[25px]">
                        {Isecservices.map((service) => (
                            <article
                                key={service.title}
                                className="flex lg:min-h-[250px] flex-col rounded-[20px] border border-[#96A5FF29] bg-[#FFFFFF04] p-6 transition-colors duration-300 sm:p-7 lg:min-h-[280px] lg:p-8"
                            >
                                {/* ICON */}
                                <span
                                    className={`mb-5 flex h-[40px] w-[40px] lg:h-[45px] lg:w-[45px] shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br ${service.gradient}`}
                                >
                                    <Icon
                                        icon={service.icon}
                                        className="h-[20px] w-[20px] lg:h-[22px] lg:w-[22px] text-white"
                                        aria-hidden
                                    />
                                </span>

                                {/* TITLE */}
                                <h3 className="mb-3 text-base sm:text-[18px] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[19px]">
                                    {service.title}
                                </h3>

                                {/* DESCRIPTION */}
                                <p className="text-sm sm:text-[15px] leading-[1.75] text-[#9AA6CB] sm:text-[16px]">
                                    {service.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            <FAQSection
                variant="insight"
                // eyebrow="FAQ'S"
                title="Frequently Asked Questions:  MAS TRM in Singapore"
                faqs={faqs}
            />

            <InsightCTA
                heading="Ready to Turn MAS Expectations into Evidence?"
                paragraph="CREST accredited for penetration testing. CERT-In empanelled. ISO 27001:2022 certified. Talk to us about a gap assessment, testing and an evidence pack built for MAS-regulated firms."
                buttons={[
                    {
                        href: "/company/contact",
                        content: (
                            <>
                                Request a Scoping Call
                                <Icon icon="ep:right" width={20} aria-hidden="true" />
                            </>
                        ),
                    },
                    {
                        href: "/services/vulnerability-assessment-penetration-testing",
                        content: "Explore VAPT services",
                        className:
                            "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
                    },
                ]}
            />
        </div>
    );
}

export default Page;