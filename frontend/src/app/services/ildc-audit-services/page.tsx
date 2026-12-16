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
    category: string;
}

const whoWeHelp = [
    {
        Icon: "boxicons:enterprise",
        heading: "Defence OEMs & Prime Contractors",
        description:
            "Strengthen cybersecurity across defence manufacturing, critical systems and contracted operations.",
    },
    {
        Icon: "boxicons:bank",
        heading: "DPSUs & Government Defence Units",
        description:
            "Address information security and risk management requirements across defence operations.",
    },
    {
        Icon: "eva:settings-2-outline",
        heading: "Private Defence Manufacturers",
        description:
            "Protect manufacturing infrastructure, sensitive information and defence production systems.",
    },
    {
        Icon: "charm:rocket",
        heading: "Defence MSMEs & Startups",
        description:
            "Build security capabilities and meet ILDC compliance expectations as defence suppliers.",
    },
    {
        Icon: "material-symbols:lab-profile-outline",
        heading: "R&D Labs & Design Houses",
        description:
            "Safeguard proprietary research, engineering data and sensitive defence designs.",
    },
    {
        Icon: "fe:sitemap",
        heading: "IT, OT & Software Vendors to Defence",
        description:
            "Secure digital platforms, industrial systems and technology services supporting defence operations.",
    },

];

const controlSecurity = [
    {
        heading: "Category A",
        description:
            "Organizations handling classified, mission-critical or highly sensitive defence information.",
    },
    {
        heading: "Category B",
        description:
            "Organizations handling sensitive but controlled defence data.",
    },
    {
        heading: "Category C",
        description:
            "Vendors with limited or indirect exposure to defence information.",
    },
];

const methodology = [
    {
        phase: "Step 01",
        heading: "Scoping & Category Confirmation",
        description:
            "Define audit scope and confirm ILDC Category A, B, or C based on defence data sensitivity.",
    },
    {
        phase: "Step 02",
        heading: "Control Mapping to MoD ILDC",
        description:
            "Map organizational controls against MoD-mandated ILDC cybersecurity requirements.",
    },
    {
        phase: "Step 03",
        heading: "Policy, Process & Technical Assessment",
        description:
            "Assess governance policies, operational processes, and technical security controls.",
    },
    {
        phase: "Step 04",
        heading: "Evidence Collection & Validation",
        description:
            "Review and validate policies, configurations, logs, and operational evidence.",
    },
    {
        phase: "Step 05",
        heading: "Gap Analysis & Risk Prioritization",
        description:
            "Identify control gaps, assess risk impact, and prioritize remediation areas.",
    },
    {
        phase: "Step 06",
        heading: "Actionable Remediation Recommendations",
        description:
            "Provide practical, defence-ready remediation guidance aligned with ILDC expectations.",
    },
    {
        phase: "Step 07",
        heading: "Final Audit Reporting & Management Briefing",
        description:
            "Deliver final audit report with executive briefing for leadership and compliance stakeholders.",
    },
];

const projectDeliverables = [
    {
        heading: "ILDC Audit Report",
        description: "Category-specific audit report aligned with MoD ILDC controls.",
    },
    {
        heading: "Control Compliance Matrix",
        description:
            "Mapping of ILDC requirements to implemented controls.",
    },
    {
        heading: "Risk Register & Gap Analysis",
        description:
            "Detailed gap identification with risk severity assessment.",
    },
    {
        heading: "Evidence Validation Summary",
        description:
            "Validated audit evidence reviewed during assessment.",
    },
    {
        heading: "Prioritized Remediation Roadmap",
        description:
            "Action-oriented remediation plan with priorities.",
    },
    {
        heading: "Executive Summary for Leadership",
        description: "High-level compliance and risk overview for management.",
    },
    {
        heading: "Audit Clarification Support",
        description: "Support during MoD reviews, inspections, or audit clarifications.",
    }
];

const faqs = [
    {
        question: "What is an ILDC audit?",
        answer:
            "An ILDC audit evaluates an organization’s cybersecurity posture against Ministry of Defence (MoD) mandated ILDC requirements to ensure protection of sensitive and classified defence information.",
    },
    {
        question: "Who needs an ILDC audit?",
        answer:
            "Organizations involved in defence manufacturing, engineering, software development, R&D, and those supporting defence programs and supply chains are required to undergo ILDC audits.",
    },
    {
        question: "What are ILDC Categories A, B, and C?",
        answer:
            "ILDC Categories A, B, and C define the level of defence data sensitivity handled by an organization and the corresponding cybersecurity controls required.",
    },
    {
        question: "Is ILDC compliance mandatory?",
        answer:
            "Yes. ILDC compliance is mandatory for most defence vendors, contractors, and organizations handling defence-related information.",
    },
    {
        question: "Can one organization fall under multiple ILDC categories?",
        answer:
            "Yes. An organization may fall under multiple ILDC categories depending on the type and sensitivity of defence data handled across projects.",
    },
    {
        question: "How long does an ILDC audit take?",
        answer:
            "An ILDC audit typically takes between 2 to 6 weeks, depending on organization size, audit scope, and ILDC category.",
    },
    {
        question: "Do you help with pre-audit readiness?",
        answer:
            "Yes. ISECURION provides ILDC readiness assessments to help organizations prepare before formal audits.",
    },
    {
        question: "Is incident response mandatory under ILDC?",
        answer:
            "Yes. Incident detection, response, escalation, and reporting are mandatory requirements under ILDC.",
    },
    {
        question: "Does ILDC align with ISO 27001?",
        answer:
            "ISO 27001 supports ILDC compliance by strengthening information security controls, but it does not replace ILDC requirements.",
    },
    {
        question: "Will audits disrupt operations?",
        answer:
            "No. Audits are planned carefully to minimize disruption to business and defence operations.",
    },
    {
        question: "Do you assess third-party vendors?",
        answer:
            "Yes. Third-party and supply chain security assessments are a core part of ILDC audits.",
    },
    {
        question: "Can you assist during MoD reviews?",
        answer:
            "Yes. We provide audit clarification and support during MoD reviews and authority inspections.",
    },
    {
        question: "Is technical testing included?",
        answer:
            "Technical testing is included where applicable, based on ILDC category and audit scope.",
    },
    {
        question: "Do you provide remediation support?",
        answer:
            "Yes. We provide prioritized, practical remediation guidance to help achieve and sustain ILDC compliance.",
    },
    {
        question: "Why choose ISECURION for ILDC audits?",
        answer:
            "ISECURION combines defence-aware expertise, compliance-driven audits, and strong technical cybersecurity capabilities to deliver trusted, MoD-aligned ILDC audit services.",
    },
];

const coverage = [
    {
        icon: "fluent-emoji-high-contrast:balance-scale",
        title: "Cybersecurity Governance & Risk Management",
        items: [
            "Information security governance structure",
            "Defence-specific cybersecurity policies & procedures",
            "Asset identification, ownership & classification",
            "Risk assessment aligned with ILDC category",
            "Management oversight & accountability",
        ],
    },
    {
        icon: "iconmind:security-champion-outline-bold",
        title: "Identity, Access & Privileged Account Management",
        items: [
            "User access provisioning & de-provisioning",
            "Role-based access aligned to defence data sensitivity",
            "Privileged account control & monitoring",
            "Strong authentication mechanisms",
            "Periodic access review & validation",
        ],
    },
    {
        icon: "fe:sitemap",
        title: "Network & Infrastructure Security",
        items: [
            "Secure network architecture review",
            "Segmentation of defence & non-defence networks",
            "Firewall, IDS/IPS & secure gateway controls",
            "Remote access & VPN security",
            "Network monitoring & logging",
        ],
    },
    {
        icon: "icon-park-outline:preschool",
        title: "Endpoint & Server Security",
        items: [
            "Secure configuration & system hardening",
            "Patch & vulnerability management",
            "Anti-malware & EDR deployment",
            "Secure handling of removable media",
            "Server access control & monitoring",
        ],
    },
    {
        icon: "boxicons:code-alt",
        title: "Application & Software Security",
        items: [
            "Source code protection & repository access",
            "Secure Software Development Lifecycle (SSDLC)",
            "Application vulnerability assessment",
            "Secure deployment & change management",
            "Secure deployment & change management",
        ],
    },
    {
        icon: "coolicons:database-lock-corner-round",
        title: "Data Protection & Cryptographic Controls",
        items: [
            "Defence data classification & handling",
            "Secure backup & recovery mechanisms",
            "Encryption at rest and in transit",
            "Data retention & secure disposal",
            "Protection of sensitive & classified data",
        ],
    },
    {
        icon: "bi:lightning-charge",
        title: "Incident Response, Logging & Monitoring",
        items: [
            "Centralized logging & SIEM monitoring",
            "Alignment with MoD & CERT-In directives",
            "Incident detection & response procedures",
            "Escalation & reporting mechanisms",
            "Forensic readiness",
        ],
    },
    {
        icon: "icon-park-outline:power-supply-one",
        title: "Third-Party & Supply Chain Security",
        items: [
            "Vendor & subcontractor risk assessment",
            "Secure data sharing agreements",
            "Monitoring of defence supply chain partners",
            "Third-party access control",
        ],
    },
    {
        icon: "boxicons:check-shield",
        title: "Physical & Environmental Security",
        items: [
            "Secure facilities & restricted access zones",
            "Visitor management & surveillance",
            "Physical protection of defence assets",
            "Environmental safeguards",
        ],
    },
];

const reasons = [
    {
        icon: "boxicons:check-shield",
        title: "MoD Regulatory Expertise",
        body: "Strong understanding of Ministry of Defence cybersecurity guidelines and ILDC compliance expectations.",
    },
    {
        icon: "boxicons:factory",
        title: "Defence Audit Experience",
        body: "Experienced auditors with knowledge of defence and critical infrastructure environments.",
    },
    {
        icon: "flowbite:tools-outline",
        title: "Practical Audit Approach",
        body: "Implementation-focused recommendations aligned with operational requirements.",
    },
    {
        icon: "heroicons-outline:support",
        title: "End-to-End Audit Support",
        body: "Comprehensive assistance across compliance readiness, audit execution and remediation.",
    },
    {
        icon: "akar-icons:people-group",
        title: "Trusted Defence Partner",
        body: "Reliable cybersecurity support for sensitive and classified defence engagements.",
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
    return (
        <div className="bg-[#060D1B]">
            {/* hero section  */}
            <section className="relative  w-full py-14 overflow-hidden bg-[#000000]">
                <div className="absolute left-30  w-[500px] h-[650px] rounded-full blur-[180px] bg-[#0FEADB3D]"></div>
                <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-10">
                    {/* left  */}
                    <div className="flex-1 space-y-4 text-center lg:text-left flex flex-col items-center lg:items-start">
                        <p
                            className="text-sm sm:text-base font-semibold text-[#0FEADB] opacity-0 animate-hero-reveal uppercase"
                            style={{ animationDelay: "150ms" }}
                        >
                            MoD • ILDC • Defence Cybersecurity
                        </p>
                        <h1
                            className="text-[#FFFFFF] opacity-0 animate-hero-reveal lg:max-w-[490px]"
                            style={{ animationDelay: "300ms" }}
                        >
                            ILDC Audit Services for Defence Sector in India
                        </h1>
                        <p
                            className="text-base sm:text-lg font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] opacity-0 animate-hero-reveal max-w-[540px]"
                            style={{ animationDelay: "450ms" }}
                        >
                            ISECURION delivers Ministry of Defence (MoD) compliant ILDC cybersecurity audits for Category A, B & C defence contractors.
                        </p>
                        <p
                            className="text-base sm:text-lg font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] opacity-0 animate-hero-reveal max-w-[540px]"
                            style={{ animationDelay: "450ms" }}
                        >
                            Our defence-grade audits help organizations protect sensitive information, prevent cyber espionage and demonstrate compliance during MoD reviews and empanelment.
                        </p>
                        <Link href="/company/contact">
                            <button
                                className="mt-6 text-base font-medium flex items-center gap-2 px-4 py-3 mx-auto lg:mx-0 rounded-[10px] cursor-pointer text-[#31435C] bg-[#FFFFFF] opacity-0 animate-hero-reveal"
                                style={{ animationDelay: "600ms" }}
                            >
                                Request ILDC Audit {" "}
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
                                Request ILDC Audit Consultation
                            </h3>
                            <p className="text-sm sm:text-base font-medium text-[#D9D9D9]">
                                Choose your ILDC category and request an audit consultation.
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
                                    ILDC Category <span className="text-[#E24B4A]">*</span>
                                </label>
                                <select
                                    name=""
                                    id=""
                                    className="text-sm font-normal px-3 py-3 py-3 w-full   rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D]"
                                    {...register("category", {
                                        required: "Category is required",
                                    })}
                                >
                                    <option value="">Select ILDC Category</option>
                                    <option value="ILDC Category A ">ILDC Category A </option>
                                    <option value="ILDC Category B">ILDC Category B</option>
                                    <option value="ILDC Category C">ILDC Category C</option>
                                    <option value="Not Sure / Need Guidance">Not Sure / Need Guidance</option>

                                </select>
                                {errors.category && (
                                    <p className="text-sm font-normal text-red-500">
                                        {errors.category.message}
                                    </p>
                                )}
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
                                Request ILDC Consultation {" "}
                                <span>
                                    <Icon icon="akar-icons:arrow-right" />
                                </span>
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <section className="relative border-t border-white/5 bg-[#060D1B] pt-16 text-white sm:pt-18 lg:py-20">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    <Animation>
                        <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
                            {/* LEFT COLUMN: OVERVIEW */}
                            <div className="min-w-0">
                                <p className="text-center text-[14px] font-semibold uppercase leading-[18px] tracking-[0.2px] text-[#0FEADB] sm:text-base lg:text-left">
                                    What is ILDC AUDIT?
                                </p>

                                <WordReveal
                                    text="Supporting India's Defence Ecosystem Across Every Sector."
                                    className="mx-auto mt-4 lg:max-w-[660px] text-center text-[28px] font-medium leading-[1.3] tracking-[-0.02em] text-white sm:text-[34px] lg:text-left lg:mx-0 lg:text-[36px] xl:text-[40px]"
                                ></WordReveal>

                                <div className="mx-auto mt-[22px] lg:max-w-[575px] space-y-5 text-center text-[15px] font-normal leading-[1.72] text-[#D1D1D1] sm:text-[16px] lg:text-left lg:mx-0 lg:text-[16px] xl:text-[17px]">
                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "700ms" }}
                                        >
                                            The Indigenous, Licensed & Defence Contractors (ILDC) framework issued by the Ministry of Defence defines mandatory cybersecurity,
                                            information security and risk management controls for organizations involved in defence manufacturing, R&D, engineering,
                                            software development and service delivery.
                                        </p>
                                    </Animation>

                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "800ms" }}
                                        >
                                            ISECURION combines cybersecurity expertise, regulatory alignment and defence-aware
                                            risk assessment to help organizations achieve and sustain ILDC compliance.
                                        </p>
                                    </Animation>
                                </div>
                            </div>
                        </div>
                    </Animation>
                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    {/* heading  */}
                    <Animation>
                        <div className="space-y-4 text-center lg:text-left">
                            <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading">
                                WHO WE HELP
                            </p>
                            <h2 className="text-[#FFFFFF] lg:max-w-[700px]">
                                Supporting Organisations Across India's Defence Ecosystem.
                            </h2>
                            <p className="sectionDescription text-[#D1D1D1] lg:max-w-4xl ">
                                Our ILDC cybersecurity audit services support defence organisations, manufacturers and technology partners in meeting Ministry of Defence security and compliance requirements.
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

            <section className="relative w-full py-14 lg:py-20 ">
                <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
                    <div className="space-y-4">
                        <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading text-center lg:text-left">
                            ILDC COMPLIANCE CATEGORIES
                        </p>
                        <h2 className="text-[#FFFFFF] lg:max-w-[780px] text-center lg:text-left">
                            Understanding ILDC Category A, B & C Requirements.
                        </h2>
                        <p className="sectionDescription text-[#D1D1D1] lg:max-w-[890px] text-center lg:text-left">
                            Explore the three ILDC categories based on the sensitivity of defence information handled and the level of organisational exposure.
                        </p>
                    </div>
                    <div className="mt-10 lg:mt-18">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
                            {controlSecurity.map((item, index) => (
                                <AnimatedCard
                                    key={index}
                                    delay={index * 0.15}
                                    className="space-y-2"
                                >
                                    <div className="w-[58px] h-[11px] rounded-xl bg-linear-to-l from-[#0FEADB] to-[#6D758F]"></div>
                                    <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                                        {item.heading}
                                    </h3>
                                    <p className="text-sm sm:text-base font-normal text-[#D1D1D1] lg:max-w-[330px]">
                                        {item.description}
                                    </p>
                                </AnimatedCard>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-[16px] lg:pb-[48px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[20px]">
                    <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading uppercase text-center lg:text-left">
                        Scope of Work
                    </p>

                    <h2 className="mt-4 lg:max-w-[640px] text-white text-center lg:text-left">
                        ILDC Audit Coverage - Category A, B &amp; C
                    </h2>

                    <p className="mt-4 lg:max-w-[740px] text-[#D1D1D1] sectionDescription text-center lg:text-left">
                        Comprehensive, defence-grade cybersecurity audit aligned with Ministry
                        of Defence (MoD) ILDC requirements for organizations handling defence
                        information.
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                        {coverage.map((c) => (
                            <article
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

                                <ul className="mt-6 list-disc space-y-[9px] pl-[18px] marker:text-[#D1D1D1]">
                                    {c.items.map((item, i) => (
                                        <li
                                            key={i}
                                            className="text-[13px] leading-[1.55] text-[#D1D1D1] sm:text-[14px]"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <Animation>
                        <div className="max-w-4xl mx-auto text-center space-y-4">
                            <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading text-center lg:text-left">
                                OUR METHODOLOGY
                            </p>
                            <h2 className="text-[#FFFFFF] text-center lg:text-left">
                                Defence-Aligned ILDC Audit Approach
                            </h2>
                            <p className="sectionDescription text-[#D1D1D1] text-center lg:text-left">
                                ISECURION follows a structured, defence-aware methodology aligned with Ministry of Defence (MoD) ILDC requirements.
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

            <section className="w-full py-14 lg:py-25 ">
                <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-10">
                    <div className="flex-1 space-y-4 ">
                        <div className="space-y-4 text-center lg:text-left sticky lg:top-24">
                            <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading text-center lg:text-left">
                                DELIVERABLES
                            </p>
                            <h2 className="text-[#FFFFFF] lg:max-w-[460px] text-center lg:text-left">
                                Comprehensive ILDC Audit Outputs
                            </h2>
                            <p className="sectionDescription text-[#D1D1D1] text-center lg:text-left">
                                A clear overview of the audit reports, compliance documentation, risk findings and remediation guidance delivered throughout the ILDC audit engagement.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 px-5 border-l border-[#B1B1B114]">
                        <div className="space-y-8">
                            {projectDeliverables.map((item, index) => (
                                <AnimatedCard key={index} className="flex items-start gap-5">
                                    <div>
                                        <p className="mt-1 text-sm sm:text-basem font-semibold text-[#0FEADB]">
                                            {String(index + 1).padStart(2, "0")}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                                            {item.heading}
                                        </h3>
                                        <p className="text-sm sm:text-base font-normal max-w-md text-[#D1D1D1]">
                                            {item.description}
                                        </p>
                                    </div>
                                </AnimatedCard>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-[56px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[25px]">
                    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
                        {/* ---------------- LEFT ---------------- */}
                        <div className="min-w-0 lg:sticky lg:top-24">
                            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#0FEADB] sm:text-base text-center lg:text-left">
                                Trusted Partner
                            </p>
                            <h2 className="mb-5 lg:max-w-[380px] text-white text-center lg:text-left">
                                Why ISECURION for ILDC Audits
                            </h2>
                            <p className="lg:max-w-[440px] text-[15px] leading-[1.9] text-[#D1D1D1] sm:text-[16px] text-center lg:text-left">
                                Our defence-focused expertise, practical audit approach and
                                end-to-end support help organisations achieve ILDC compliance with
                                confidence.
                            </p>
                        </div>

                        {/* ---------------- RIGHT ---------------- */}
                        <ul className="min-w-0 divide-y divide-[#2b303b] lg:max-w-[500px] lg:justify-self-end">
                            {reasons.map((r) => (
                                <li
                                    key={r.title}
                                    className="flex items-start gap-4 py-6 first:pt-0 last:pb-0 sm:gap-6 sm:py-8"
                                >
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#1bd9c7] to-[#16817f] shadow-[0_6px_18px_rgba(27,217,199,0.18)] sm:h-[52px] sm:w-[52px]">
                                        <Icon
                                            icon={r.icon}
                                            className="h-[22px] w-[22px] text-white"
                                            aria-hidden
                                        />
                                    </span>
                                    <div className="min-w-0">
                                        <h3 className="mb-1.5 text-base font-medium leading-snug text-white sm:text-[18px]">
                                            {r.title}
                                        </h3>
                                        <p className="text-[14px] leading-[1.6] text-[#D1D1D1] sm:text-[15px]">
                                            {r.body}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <FAQSection
                title={
                    <>
                        Frequently Asked Questions -
                        <br className="hidden sm:block" />
                        ILDC Audit Services
                    </>
                }
                description="Common questions about ILDC audits, MoD requirements, and defence-sector compliance."
                faqs={faqs}
            />

            <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
                <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">

                    <div className="relative overflow-hidden rounded-t-[42px] pt-10">

                        <div className="relative z-10 space-y-5">
                            <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                                Ready for ILDC Compliance?
                            </h3>

                            <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                                Partner with ISECURION for defence-grade, MoD-aligned ILDC cybersecurity audits.
                            </p>

                            <div className="flex flex-col gap-4 py-3 sm:flex-row">
                                <Link href="/company/contact" >
                                    <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                                        Schedule ILDC Audit
                                        <span><Icon icon="ep:right" width={20} /> </span>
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