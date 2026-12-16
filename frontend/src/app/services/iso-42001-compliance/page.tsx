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
    scope: string;
    industry: string;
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

const methodology = [
    {
        phase: "Step 01",
        heading: "Discovery & AI Mapping",
        description:
            "Understand AI systems, lifecycle stages, stakeholders, data flows and operational processes.",
    },
    {
        phase: "Step 02",
        heading: "Gap Assessment & Maturity Scoring",
        description:
            "Evaluate existing AI practices, identify control gaps and prioritise remediation based on risk.",
    },
    {
        phase: "Step 03",
        heading: "AIMS Design & Documentation",
        description:
            "Develop AI policies, procedures, AIIA templates, governance roles and accountability structures.",
    },
    {
        phase: "Step 04",
        heading: "Implementation & Validation",
        description:
            "Implement required controls, validate AI models and assess fairness, security and performance.",
    },
    {
        phase: "Step 05",
        heading: "Internal Audit & Certification",
        description:
            "Conduct internal audits, address non-conformities and prepare for external certification audits.",
    },
];

const projectDeliverables = [
    {
        heading: "Documentation Pack",
        description: "Policies, AIMS manual, SOPs, transparency & explainability guidelines.",
    },
    {
        heading: "Reports & Records",
        description:
            "Gap analysis, AI risk register, AIIA templates and audit records.",
    },
    {
        heading: "Implementation Support",
        description:
            "Expert workshops, staff training and governance implementation.",
    },
    {
        heading: "Validation & Testing",
        description:
            "Model robustness, fairness and bias testing with documented results.",
    },
    {
        heading: "Certification Support",
        description:
            "Audit evidence, corrective action plans and certification coordination.",
    },
    {
        heading: "Continuous Monitoring",
        description: "Periodic reviews, control monitoring and ongoing compliance checks.",
    },
];

const controlSecurity = [
    {
        heading: "AI Governance & Accountability",
        description:
            "Define roles, committees, AI officer and governance processes.",
    },
    {
        heading: "Data Quality & Protection",
        description:
            "Data standards, lineage, minimization and protection for model data.",
    },
    {
        heading: "Bias Detection & Fairness",
        description:
            "Bias monitoring, mitigation and fairness assessments.",
    },
    {
        heading: "AI System Security",
        description:
            "Hardening, access controls and secure deployment for inference systems.",
    },
    {
        heading: "Model Monitoring & Ops",
        description:
            "Performance, drift detection, explainability and observability.",
    },
    {
        heading: "Third-Party Governance",
        description:
            "AI supply chain checks and third-party model risk processes.",
    },
];

const faqs = [
    {
        question: "What is ISO 42001?",
        answer:
            "ISO 42001 is the global standard for AI Management Systems (AIMS) to ensure responsible, secure, ethical and transparent AI practices.",
    },
    {
        question: "Who needs ISO 42001 certification?",
        answer:
            "Any company developing, deploying, or using AI systems-especially in regulated sectors like finance, healthcare, or government-benefits from ISO 42001.",
    },
    {
        question: "How long does ISO 42001 certification take?",
        answer:
            "Typically 8 to 16 weeks depending on complexity and organisational readiness.",
    },
    {
        question: "What are key requirements?",
        answer:
            "AI governance, risk assessments, data quality, model robustness, explainability, privacy, security controls and continuous monitoring.",
    },
    {
        question: "Does ISO 42001 map to other frameworks?",
        answer:
            "Yes, it aligns with EU AI Act principles, NIST AI RMF, OECD AI principles and can be harmonised with DPDP and ISO 27001 controls.",
    },
    {
        question: "Can ISECURION help with model bias testing?",
        answer:
            "Yes. We perform bias evaluation, fairness checks and mitigation strategies as part of the AIMS implementation.",
    },
    {
        question: "Is ISO 42001 mandatory?",
        answer:
            "Not yet mandatory globally, but it is rapidly becoming a baseline expectation for enterprise customers and regulators.",
    },
    {
        question: "What deliverables are included?",
        answer:
            "Documentation pack, AI risk register, AIIA templates, audit evidence, training material and certification support.",
    },
    {
        question: "Will ISO 42001 improve AI security?",
        answer:
            "Absolutely. It enforces controls for robustness, access management, secure deployment and incident response for AI systems.",
    },
    {
        question: "How do we get started?",
        answer:
            "Contact ISECURION via our Contact page or request a readiness snapshot using the form above - we'll start with discovery and a gap assessment.",
    },
];

const securityDomains = [
  {
    title: "Security-led Approach",
    description:
      "Cert-In empanelled team combining cybersecurity & AI governance.",
    icon: "boxicons:check-shield",
    background: "bg-[#080D1B]",
  },
  {
    title: "End-to-end Delivery",
    description:
      "From gap assessment to certification support and continuous monitoring.",
    icon: "eva:settings-2-outline",
    background: "bg-[#08142D]",
  },
  {
    title: "Practical Templates",
    description:
      "AIMS templates, AIIA formats and audit-ready evidence structures.",
    icon: "cuida:document-text-outline",
    background: "bg-gradient-to-b from-[#0FEADB] to-[#000000]",
  },
  {
    title: "Training & Enablement",
    description:
      "Workshops, DPO/AI Officer enablement and management training.",
    icon: "akar-icons:people-group",
    background: "bg-gradient-to-b from-[#0FEADB] to-[#000000]",
  },
  {
    title: "Model Testing Support",
    description:
      "Bias testing, explainability checks and robustness evaluations.",
    icon: "coolicons:agent-round",
    background: "bg-[#071126]",
  },
  {
    title: "Regulatory Alignment",
    description:
      "Aligns with EU AI Act, NIST AI RMF, DPDP and global best practices.",
    icon: "akar-icons:globe",
    background: "bg-[#080D1B]",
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
                            className="text-sm sm:text-base font-semibold text-[#0FEADB] opacity-0 animate-hero-reveal "
                            style={{ animationDelay: "150ms" }}
                        >
                            ISO 42001 - AI Management System (AIMS)
                        </p>
                        <h1
                            className="text-[#FFFFFF] opacity-0 animate-hero-reveal lg:max-w-[490px]"
                            style={{ animationDelay: "300ms" }}
                        >
                            ISO 42001: AI Management System (AIMS) Compliance Services
                        </h1>
                        <p
                            className="text-base sm:text-lg font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] opacity-0 animate-hero-reveal max-w-[540px]"
                            style={{ animationDelay: "450ms" }}
                        >
                            Implement the world's first AI Management System standard. ISECURION helps you design, govern and certify AI systems with practical controls, risk assessments and certification support.
                        </p>
                        <Link href="/company/contact">
                            <button
                                className="mt-6 text-base font-medium flex items-center gap-2 px-4 py-3 mx-auto lg:mx-0 rounded-[10px] cursor-pointer text-[#31435C] bg-[#FFFFFF] opacity-0 animate-hero-reveal"
                                style={{ animationDelay: "600ms" }}
                            >
                                Book Free Consultation{" "}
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
                                Request an ISO 42001 Readiness Snapshot
                            </h3>
                            <p className="text-sm sm:text-base font-medium text-[#D9D9D9]">
                                Get a gap summary and recommended controls for your AI systems.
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
                                    Industry / Sector <span className="text-[#E24B4A]">*</span>
                                </label>
                                <select
                                    name=""
                                    id=""
                                    className="text-sm font-normal px-3 py-3 py-3 w-full   rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D]"
                                    {...register("industry", {
                                        required: "Industry is required",
                                    })}
                                >
                                    <option value="">Industry / Sector</option>
                                    <option value="SaaS / Technology">Technology & SaaS </option>
                                    <option value="FinTech / BFSI">FinTech / BFSI</option>
                                    <option value="Healthcare / HealthTech">
                                        Healthcare
                                    </option>
                                    <option value="Retail / E-commerce">Retail / E-commerce</option>
                                    <option value="Manufacturing">Manufacturing</option>
                                    <option value="Government / Public Sector">Government / Public Sector</option>
                                    <option value="Other">Other</option>
                                </select>
                                {errors.industry && (
                                    <p className="text-sm font-normal text-red-500">
                                        {errors.industry.message}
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
                                Get My Snapshot{" "}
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
                                    What is ISO 42001?
                                </p>

                                <WordReveal
                                    text="A Framework for Responsible AI Management."
                                    className="mx-auto mt-4 lg:max-w-[600px] text-center text-[28px] font-medium leading-[1.3] tracking-[-0.02em] text-white sm:text-[34px] lg:text-left lg:mx-0 lg:text-[36px] xl:text-[40px]"
                                ></WordReveal>

                                <div className="mx-auto mt-[22px] lg:max-w-[575px] space-y-5 text-center text-[15px] font-normal leading-[1.72] text-[#D1D1D1] sm:text-[16px] lg:text-left lg:mx-0 lg:text-[16px] xl:text-[17px]">
                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "700ms" }}
                                        >
                                            ISO 42001 is the international standard for Artificial Intelligence Management Systems (AIMS).
                                            It provides a structured framework to design, deploy,
                                            monitor and govern AI systems responsibly and ethically - covering transparency, fairness, accountability,
                                            privacy, security, data quality and risk management.
                                        </p>
                                    </Animation>

                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "800ms" }}
                                        >
                                            As AI adoption accelerates, ISO 42001 helps organisations reduce operational risks,
                                            comply with emerging AI regulations, build stakeholder trust, and implement safe,
                                            secure and reliable AI systems.
                                        </p>
                                    </Animation>
                                </div>
                            </div>

                            {/* RIGHT COLUMN: OBJECTIVES */}
                            <div className="min-w-0">
                                <p className="mb-7 text-center text-[14px] font-semibold uppercase leading-[18px] text-[#0FEADB] sm:text-base md:text-left">
                                    Why ISO 42001 Matters for Your Organisation
                                </p>

                                <div className="relative">
                                    {objectives.map((step, index) => (
                                        <AnimatedCard
                                            key={index}
                                            delay={index * 0.15}
                                            className="relative z-10 flex min-w-0 items-start gap-3 pb-7 last:pb-0 sm:gap-5"
                                        >
                                            {/* ICON BADGE */}
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#8D8D8D57] text-[#A0AEC0]">
                                                <Icon
                                                    icon={step.icon}
                                                    className="h-[22px] w-[22px] text-gray-300"
                                                />
                                            </div>

                                            {/* TEXT CONTENT */}
                                            <div className="min-w-0 ">
                                                <h3 className="text-[15px] font-medium leading-tight text-white sm:text-base">
                                                    {step.title}
                                                </h3>

                                                <p className="mt-3 lg:max-w-[360px] text-[13px] leading-relaxed text-[#D1D1D1] sm:text-[14px]">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </AnimatedCard>
                                    ))}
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
                                OUR ISO 42001 SERVICES
                            </p>
                            <h2 className="text-[#FFFFFF] lg:max-w-[700px]">
                                End-to-End ISO 42001 Implementation & Compliance.
                            </h2>
                            <p className="sectionDescription text-[#D1D1D1] lg:max-w-4xl ">
                                From AI risk assessment and governance framework development to security controls, implementation and certification readiness,
                                we help organisations establish responsible AI management systems.
                            </p>
                        </div>
                    </Animation>
                    <div className="mt-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-6">
                            {whoNeedsIso27001.map((item, index) => (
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

            {/* methodology  */}
            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <Animation>
                        <div className="max-w-4xl mx-auto text-center space-y-4">
                            <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading">
                                OUR METHODOLOGY
                            </p>
                            <h2 className="text-[#FFFFFF]">
                                A Structured Approach to ISO 42001 Certification.
                            </h2>
                            <p className="sectionDescription text-[#D1D1D1]">
                                From AI lifecycle mapping and gap assessment to control implementation and audit readiness,
                                our five-step process helps establish a responsible and compliant AI management system.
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
                            <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading">
                                DELIVERABLES
                            </p>
                            <h2 className="text-[#FFFFFF]">
                                What You Will Receive
                            </h2>
                            <p className="sectionDescription text-[#D1D1D1]">
                                A comprehensive, audit-ready ISO 42001 package including documentation, reports and implementation support.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 px-5 border-l border-[#B1B1B114]">
                        <div className="space-y-4">
                            {projectDeliverables.map((item, index) => (
                                <AnimatedCard key={index} className="flex items-start gap-5">
                                    <div>
                                        <p className="text-sm sm:text-basem font-semibold text-[#0FEADB]">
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

            
                  <section className="bg-[#060D1B] py-14 text-white sm:py-16 lg:py-20">
                    <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                      {/* Section Heading */}
                      <div className="mx-auto mb-10 max-w-6xl text-center sm:mb-12 lg:mb-14">
                        <p className="mb-2 text-sm font-semibold uppercase text-[#0FEADB] sm:text-base">
                          WHY ISECURION
                        </p>
            
                        <WordReveal
                          text="AI Governance Backed by Security Expertise."
                          className="font-medium leading-tight tracking-tight text-white lg:max-w-3xl mx-auto text-center"
                        ></WordReveal>
            
                        <p
                          className="mx-auto mt-4 lg:max-w-[900px] text-[14px] leading-5 text-[#D1D1D1] sm:text-[17px] sm:leading-[26px] animate-hero-reveal"
                          style={{ animationDelay: "700ms" }}
                        >
                          We combine cybersecurity expertise, practical AI governance frameworks and end-to-end 
                          implementation support to help organisations achieve responsible AI adoption and certification readiness.
                        </p>
                      </div>
            
                      {/* Security Domain Cards */}
                      <div className="grid grid-cols-1 gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
                        {securityDomains.map((domain, i) => (
                          <AnimatedCard
                            delay={i * 0.25}
                            key={domain.title}
                            className={`flex min-h-[220px] flex-col ${domain.background} p-5 transition-colors duration-300 sm:min-h-[230px] sm:p-6 lg:min-h-[234px] lg:px-[30px] lg:pb-14 lg:pt-12`}
                          >
                            <Icon
                              icon={domain.icon}
                              className="h-[32px] w-[32px] shrink-0 text-white"
                              aria-hidden="true"
                            />
            
                            <div className="pt-25">
                              <h3 className="text-base font-medium leading-7 text-white sm:text-lg">
                                {domain.title}
                              </h3>
            
                              <p className="mt-5 max-w-[300px] text-sm leading-[20px] text-[#D1D1D1] sm:text-base sm:leading-[25px]">
                                {domain.description}
                              </p>
                            </div>
                          </AnimatedCard>
                        ))}
                      </div>
                    </div>
                  </section>

            <section className="relative w-full py-14 lg:py-20 ">
                <div className="absolute inset-0 w-full">
                    <Image src={yes} alt="control" fill className="w-full object-cover" />
                </div>
                <div className="absolute inset-0 bg-linear-to-b from-[#181E29]/90 to-[#090B211C]"></div>
                <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
                    <div className="mx-auto text-center space-y-4">
                        <p className="text-sm sm:text-base font-semibold text-[#0FEADB] sectionheading">
                            THE ISECURION ADVANTAGE
                        </p>
                        <h2 className="text-[#FFFFFF] lg:max-w-[580px] mx-auto text-center">
                            A Smarter Approach to Responsible AI Governance.
                        </h2>
                        <p className="sectionDescription text-[#D1D1D1] lg:max-w-[890px] mx-auto text-center">
                            From security-led assessments and AI model testing to practical governance frameworks and regulatory alignment, we help organisations build secure, transparent and accountable AI systems.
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

            <FAQSection
                title={
                    <>
                        Frequently Asked Questions -
                        <br className="hidden sm:block" />
                        ISO 42001
                    </>
                }
                description="Answers to common questions about ISO 42001 certification, AI governance, implementation, audit requirements and ongoing compliance."
                faqs={faqs}
            />

            <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
                <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">

                    <div className="relative overflow-hidden rounded-t-[42px] pt-10">

                        <div className="relative z-10 space-y-5">
                            <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                                Get ISO 42001 Ready with ISECURION
                            </h3>

                            <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                                Book a free readiness discussion and receive an initial gap summary and remediation roadmap.
                            </p>

                            <div className="flex flex-col gap-4 py-3 sm:flex-row">
                                <Link href="/company/contact" >
                                    <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                                        Schedule a Call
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