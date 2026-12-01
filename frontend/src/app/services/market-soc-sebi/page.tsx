"use client"
import React, { useRef, useState } from "react";
import { Icon } from "@iconify/react";
import WordReveal, {
    Animation,
    AnimatedCard,
    LeftAnimation,
    RightAnimation,
} from "../../../components/ui/Animation";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { phishingSimulation } from "../../../services/api/contact";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import FAQSection from "../../../components/sections/FAQSection";

interface ContactFormData {
    email: string;
    companyName: string;
    regulator: string;
    complianceObjective: string;
    turnstileToken: string;
}

const objectives = [
    {
        icon: "boxicons:check-shield",
        title: "Security Controls",
        description:
            "Evaluate technical, administrative and operational security controls against applicable SEBI Market SOC requirements.",
    },
    {
        icon: "akar-icons:data",
        title: "Critical Assets",
        description:
            "Assess the security and resilience of trading platforms, databases and critical market infrastructure.",
    },
    {
        icon: "akar-icons:people-group",
        title: "User Monitoring",
        description:
            "Review employee, third-party and privileged-user monitoring capabilities to identify suspicious activity and potential insider threats.",
    },
];

const securityDomains = [
    {
        title: "SEBI-Focused Expertise",
        description:
            "Specialised understanding of SEBI regulations and Market SOC requirements helps align assessments with the financial market environment.",
        icon: "boxicons:vector-square",
        background: "bg-[#080D1B]",
    },
    {
        title: "Tailored Remediation",
        description:
            "Practical recommendations designed around your organisation's infrastructure, security operations and operational requirements.",
        icon: "majesticons:lightbulb-shine-line",
        background: "bg-[#08142D]",
    },
    {
        title: "Proactive Security",
        description:
            "A focus on long-term cyber resilience, helping organisations improve security capabilities beyond compliance checklists.",
        icon: "iconmind:session-fixation-guard-outline-regular",
        background: "bg-gradient-to-b from-[#C8912A] to-[#000000A6]",
    },
];

const deliverables = [
    {
        title: "Compliance Report",
        description:
            "Detailed audit findings mapped to SEBI Market SOC requirements.",
    },
    {
        title: "Gap Analysis",
        description:
            "Identification of non-compliance areas, control weaknesses and areas requiring improvement.",
    },
    {
        title: "Remediation Steps",
        description:
            "Actionable recommendations to support compliance readiness and strengthen security controls.",
    },
    {
        title: "Stakeholder Workshops",
        description:
            "Guidance sessions for SOC, IT and compliance teams to discuss findings, remediation priorities and implementation considerations.",
    },
];

const marketsocFAQs = [
  {
    question: "What is Market SOC (MSOC)?",
    answer:
      "Market SOC is SEBI’s framework for Security Operations Centers, ensuring monitoring, detection, and incident response for market entities.",
  },
  {
    question: "Who must comply with MSOC?",
    answer:
      "SEBI-regulated entities like stock brokers, depositories, clearing corporations, and stock exchanges must comply.",
  },
  {
    question: "What services does ISECURION provide for MSOC?",
    answer:
      "ISECURION helps SEBI-regulated entities achieve Market SOC (MSOC) with monitoring, threat detection, incident response, and compliance reporting to ensure regulatory cybersecurity requirements are met.",
  },
  {
    question: "What are the deliverables?",
    answer:
      "Compliance reports, risk findings, remediation guidance, and workshops for internal teams.",
  },
  {
    question: "How long does compliance take?",
    answer:
      "Typically 4-6 weeks depending on entity size, IT infrastructure, and readiness.",
  },
  {
    question: "Does MSOC overlap with ISO 27001?",
    answer:
      "Yes, MSOC shares controls with ISO 27001, SOC 2, and NIST CSF but is SEBI-specific.",
  },
  {
    question: "Can ISECURION help with remediation?",
    answer:
      "Yes, we assist in implementing corrective actions and security hardening.",
  },
  {
    question: "Why is MSOC important for SEBI compliance?",
    answer:
      "It ensures regulatory compliance, protects financial markets, and enhances cyber resilience.",
  },
  {
    question: "What industries benefit?",
    answer:
      "Brokerages, stock exchanges, depositories, clearing corporations, and intermediaries benefit most.",
  },
  {
    question: "Why choose ISECURION?",
    answer:
      "ISECURION is CERT-In empanelled, ISO 27001 certified, and trusted for SEBI compliance projects with proven expertise.",
  },
];

function page() {

    const [turnstileToken, setTurnstileToken] = useState("");
    const [loading, setLoading] = useState(false);
    const turnstileRef = useRef<TurnstileInstance>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>();

    const submit = async (data: ContactFormData) => {
        setLoading(true);
        try {
            if (!turnstileToken) {
                toast.error("Please complete CAPTCHA verification.");
                return;
            }
            const response = await phishingSimulation({ ...data, turnstileToken });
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
        <div>
            {/* hero section  */}
            <section className="relative overflow-hidden py-10 flex items-center  bg-[#000000]">
                <div className="absolute w-[650px] h-[650px] left-20 rounded-full blur-[200px] pointer-events-none bg-[#C8912A30]"></div>

                <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 px-6 sm:px-10 lg:grid-cols-[1.15fr_1.15fr] lg:gap-10 xl:gap-14">
                    <div className="flex-1">
                        <Animation>
                            <div className="space-y-4 text-center lg:text-left">
                                <p className="text-sm sm:text-base font-semibold text-[#C8912A]">
                                    SEBI MARKET SOC COMPLIANCE
                                </p>
                                <h1
                                    className="text-[#FFFFFF] animate-hero-reveal lg:max-w-[470px]"
                                    style={{ animationDelay: "550px" }}
                                >
                                    Strengthening Cybersecurity Across India's Financial Markets.
                                </h1>
                                <p
                                    className="text-base sm:text-[17px] font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] lg:max-w-[430px] animate-hero-reveal"
                                    style={{ animationDelay: "700ms" }}
                                >
                                    ISECURION helps SEBI-regulated entities achieve Market SOC (MSOC) by providing cybersecurity services that enable financial institutions, brokers,
                                    and market intermediaries to comply with SEBI’s regulatory requirements for information security and cyber resilience.
                                </p>

                            </div>
                        </Animation>

                        <Animation>
                            <div
                                className="mt-8 flex flex-col items-center gap-4 lg:flex-row lg:items-start lg:justify-start animate-hero-reveal"
                                style={{ animationDelay: "1000ms" }}
                            >
                                <Link href="/comapany/contact">
                                    <button className="flex h-[54px] items-center justify-center gap-2 rounded-[10px] bg-white px-6 py-3.5 text-[15px] font-medium text-[#31435C] shadow-lg transition-all duration-200 hover:bg-gray-100 cursor-pointer">
                                        <span>Request a Market SOC Assessment </span>
                                        <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                                    </button>
                                </Link>
                            </div>
                        </Animation>
                    </div>

                    {/* right  */}
                    <div className="w-full flex-1 rounded-3xl  px-8 py-10 bg-[#202123]">
                        <div className="space-y-1">
                            <h3 className="text-[22px] font-semibold text-[#FFFFFF]">
                                Request a Market SOC Gap Snapshot
                            </h3>
                            <p className="mt-2 text-base sm:text-[16px] text-[#D9D9D9]">
                                Get a high-level SEBI gap analysis with a compliance timeline.
                            </p>
                        </div>

                        <div className="">
                            <form
                                className="mt-6 space-y-4.5"
                                onSubmit={handleSubmit(submit)}
                            >
                                {/* WORK EMAIL & COMPANY NAME */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-[13px] text-[#FEFEFE] mb-1.5"
                                        >
                                            Work Email <span className="text-[#E24B4A]">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="youremail@gmail.com"
                                            className={`w-full h-[46px] rounded-[8px] outline-none bg-[#110404] border border-[#262D3D] px-3.5 text-[14px] text-[#D1D1D1] placeholder-gray-500 ${errors.email ? "border border-red-500" : ""}`}
                                            {...register("email", {
                                                required: "Email is required",
                                            })}
                                        />
                                        {errors.email && (
                                            <p className="text-sm font-normal text-red-500">
                                                {errors.email.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="company-name"
                                            className="block text-[13px] text-[#FEFEFE] mb-1.5"
                                        >
                                            Company Name
                                        </label>
                                        <input
                                            id="company-name"
                                            type="text"
                                            placeholder="Company name"
                                            className="w-full h-[46px] rounded-[8px] bg-[#110404] border border-[#262D3D] px-3.5 text-[14px] text-[#D1D1D1] placeholder-gray-500 outline-none"
                                            {...register("companyName")}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="Regulator"
                                            className="block text-[13px] text-[#FEFEFE] mb-1.5"
                                        >
                                            Regulator / Market Segment
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="e.g, SEBI, Stock Exchange"
                                            className={`w-full h-[46px] rounded-[8px] outline-none bg-[#110404] border border-[#262D3D] px-3.5 text-[14px] text-[#D1D1D1] placeholder-gray-500 ${errors.email ? "border border-red-500" : ""}`}
                                            {...register("regulator")}
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="company-name"
                                            className="block text-[13px] text-[#FEFEFE] mb-1.5"
                                        >
                                            Compliance Objective
                                        </label>
                                        <input
                                            id="Compliance Objective"
                                            type="text"
                                            placeholder=""
                                            className="w-full h-[46px] rounded-[8px] bg-[#110404] border border-[#262D3D] px-3.5 text-[14px] text-[#D1D1D1] placeholder-gray-500 outline-none"
                                            {...register("complianceObjective")}
                                        />
                                    </div>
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

                                {/* TERMS & PRIVACY CHECKBOX */}
                                <div className="flex items-start gap-2.5 pt-1">
                                    <input
                                        id="consent"
                                        name="consent"
                                        type="checkbox"
                                        required
                                        className="mt-[2px] h-[14px] w-[14px] shrink-0 rounded-[2px] border border-[#A8A8A8] "
                                    />
                                    <label
                                        htmlFor="terms"
                                        className="text-[11px] leading-relaxed text-[#D1D1D1] max-w-[490px]"
                                    >
                                        By clicking submit below, you agree to our Terms of Use and
                                        Privacy Policy. Additionally, you consent to allow ISECURION
                                        Technology &amp; Consulting Pvt. Ltd. to store and process
                                        the personal information submitted above to provide you the
                                        content requested.
                                    </label>
                                </div>

                                {/* SUBMIT BUTTON */}
                                <button
                                    type="submit"
                                    className={`w-full h-[48px] mt-2 inline-flex items-center justify-center gap-2 rounded-[8px] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-medium text-white border-[1.5px] border-[#00000000] transition-all duration-200 shadow-md shadow-[#0F66EA]/20 ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                                >
                                    <span>{loading ? "Getting" : "Get My Snapshot"}</span>
                                    <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative border-t border-white/5 bg-[#07101D] pt-16 text-white sm:pt-18 lg:py-20">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    <Animation>
                        <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
                            {/* LEFT COLUMN: OVERVIEW */}
                            <div className="min-w-0">
                                <p className="text-center text-[14px] font-semibold uppercase leading-[18px] tracking-[0.2px] text-[#C8912A] sm:text-base lg:text-left">
                                    Understanding Market SOC
                                </p>

                                <WordReveal text="A Stronger Security Operations Framework for Financial Markets." className="mx-auto mt-4 max-w-[570px] text-center text-[28px] font-medium leading-[1.3] tracking-[-0.02em] text-white sm:text-[34px] lg:text-left lg:mx-0 lg:text-[36px] xl:text-[40px]">

                                </WordReveal>

                                <div className="mx-auto mt-[22px] max-w-[525px] space-y-5 text-center text-[15px] font-normal leading-[1.72] text-[#D1D1D1] sm:text-[16px] lg:text-left lg:mx-0 lg:text-[16px] xl:text-[17px]">
                                    <Animation>
                                        <p className="animate-hero-reveal" style={{ animationDelay: "700ms" }}>
                                            Market SOC (MSOC) is SEBI's mandated Security Operations Center framework designed to
                                            strengthen cybersecurity across market infrastructure institutions, stock brokers and intermediaries.
                                        </p>
                                    </Animation>

                                    <Animation>
                                        <p className="animate-hero-reveal" style={{ animationDelay: "800ms" }}>
                                            For organisations operating within the securities ecosystem,
                                            an effective Market SOC capability is essential to maintaining
                                            visibility, responding to threats and supporting regulatory compliance.
                                        </p>
                                    </Animation>
                                </div>
                            </div>

                            {/* RIGHT COLUMN: OBJECTIVES */}
                            <div className="min-w-0">
                                <p className="mb-7 text-center text-[14px] font-semibold uppercase leading-[18px] text-[#C8912A] sm:text-base md:text-left">
                                    What We Assess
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
                                            <div className="min-w-0 pt-2">
                                                <h3 className="text-[15px] font-medium leading-tight text-white sm:text-base">
                                                    {step.title}
                                                </h3>

                                                <p className="mt-1 max-w-[370px] text-[13px] leading-relaxed text-[#D1D1D1] sm:text-[14px]">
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

            <section className="relative isolate overflow-hidden bg-[#070D1B] text-white">
                <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-[68px]">
                    {/* Section heading */}
                    <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 md:items-start md:gap-10">
                        <LeftAnimation>
                            <div className="text-center sm:text-left">
                                <p className="text-sm font-semibold uppercase tracking-[0.2px] text-[#C8912A] sm:text-base">
                                    OUR METHODOLOGY
                                </p>

                                <h2 className="mt-2 max-w-[510px] text-[27px] font-normal leading-[1.5] tracking-[-0.4px] text-[#D1D1D1] sm:text-[30px] lg:text-[32px]">
                                    A Structured Approach to Market SOC Compliance.
                                </h2>
                            </div>
                        </LeftAnimation>

                        <Animation>
                            <p className="max-w-[400px] text-[15px] leading-[24px] text-[#C3C7D1] sm:text-[17px] sm:leading-[28px] md:ml-auto md:mt-5 text-center sm:text-left">
                                Our structured assessment process evaluates existing SOC capabilities,
                                validates deployed controls and identifies improvements required for
                                Market SOC compliance.
                            </p>
                        </Animation>
                    </div>

                    {/* Roadmap cards */}
                    <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-[18px] border border-[#FFFFFF1A] sm:mt-10 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4">
                        {/* Step 1 */}
                        <AnimatedCard
                            delay={0.1}
                            className="flex min-h-[205px] flex-col bg-[#0B1220] px-5 py-6 sm:px-6 sm:py-7 lg:h-[280px] lg:px-6 lg:py-[26px]"
                        >
                            <p className="text-[42px] font-bold leading-none tracking-[-1px] text-[#C8912A] sm:text-[50px]">
                                01
                            </p>

                            <div className="mt-6">
                                <h3 className="text-[14px] font-semibold leading-[1.5] text-white sm:text-lg">
                                    Gap Assessment
                                </h3>
                                <p className="mt-4 text-sm leading-[18px] text-[#D1D1D1] sm:text-sm leading-[22px] max-w-[240px]">
                                    Identify non-compliance areas against SEBI Market SOC guidelines.
                                </p>
                            </div>
                        </AnimatedCard>

                        {/* Step 2 */}
                        <AnimatedCard
                            delay={0.4}
                            className="flex min-h-[205px] flex-col border-t border-[#252C3B] bg-[#0C2023] px-5 py-6 sm:border-l sm:px-6 sm:py-7 lg:min-h-[228px] lg:border-t-[11px] lg:border-t-[#202A32] lg:px-6 lg:py-[26px]"
                        >
                            <p className="text-[42px] font-bold leading-none tracking-[-1px] text-[#3B82F6] sm:text-[50px]">
                                02
                            </p>

                            <div className="mt-6">
                                <h3 className="text-[14px] font-semibold leading-[1.5] text-white sm:text-lg">
                                    Control Testing
                                </h3>
                                <p className="mt-4 text-sm leading-[18px] text-[#D1D1D1] sm:text-sm leading-[22px] lg:max-w-[240px]">
                                    Validate the effectiveness of deployed SOC technologies and controls.
                                </p>
                            </div>
                        </AnimatedCard>

                        {/* Step 3 */}
                        <AnimatedCard
                            delay={0.8}
                            className="flex min-h-[205px] flex-col border-t border-[#252C3B] bg-[#0F1424] px-5 py-6 sm:px-6 sm:py-7 lg:min-h-[228px] lg:border-l lg:px-6 lg:py-[26px]"
                        >
                            <p className="text-[42px] font-bold leading-none tracking-[-1px] text-[#C8912A] sm:text-[50px]">
                                03
                            </p>

                            <div className="mt-6">
                                <h3 className="text-[14px] font-semibold leading-[1.5] text-white sm:text-lg">
                                    Risk Analysis
                                </h3>
                                <p className="mt-4 text-sm leading-[18px] text-[#D1D1D1] sm:text-sm leading-[22px] max-w-[240px]">
                                    Quantify risks and recommend mitigation measures for compliance readiness.
                                </p>
                            </div>
                        </AnimatedCard>

                        {/* Step 4 */}
                        <AnimatedCard
                            delay={1.1}
                            className="flex min-h-[205px] flex-col border-t border-[#252C3B] bg-[#0C2023] px-5 py-6 sm:border-l sm:px-6 sm:py-7 lg:min-h-[228px] lg:border-t-[11px] lg:border-t-[#202A32] lg:px-6 lg:py-[26px]"
                        >
                            <p className="text-[42px] font-bold leading-none tracking-[-1px] text-[#EC4899] sm:text-[50px]">
                                04
                            </p>

                            <div className="mt-6">
                                <h3 className="text-[14px] font-semibold leading-[1.5] text-white sm:text-lg max-w-[200px]">
                                    Reporting
                                </h3>
                                <p className="mt-4 text-sm leading-[18px] text-[#D1D1D1] sm:text-sm leading-[22px]">
                                    Audit-ready compliance reports & remediation guidance for SEBI alignment.
                                </p>
                            </div>
                        </AnimatedCard>
                    </div>
                </div>
            </section>

            <section className="bg-[#060D1B] py-14 text-white sm:py-16 lg:py-20">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    {/* Section Heading */}
                    <div className="mx-auto mb-10 max-w-6xl text-center sm:mb-12 lg:mb-14">
                        <p className="mb-2 text-sm font-semibold uppercase text-[#C8912A] sm:text-base">
                            WHAT SETS US APART
                        </p>

                        <WordReveal text="Driving Excellence in Security Operations." className="font-medium leading-tight tracking-tight text-white">

                        </WordReveal>

                        <p className="mx-auto mt-4 max-w-[780px] text-[14px] leading-5 text-[#D1D1D1] sm:text-[17px] sm:leading-[26px] animate-hero-reveal" style={{ animationDelay: "700ms" }}>
                            Market SOC readiness requires more than implementing security tools. Organisations need controls and processes that work together to identify threats, manage risks and support ongoing security operations.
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
                                    <h3 className="text-base font-medium leading-5 text-white sm:text-lg">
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

            {/* DELIVERABLES  */}
            <section className="w-full py-14 bg-[#060D1B]">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row px-6 sm:px-10 gap-8 lg:gap-15">
                    <div className="w-full space-y-4 text-center lg:sticky lg:top-24 lg:h-fit lg:w-1/2 lg:self-start lg:text-left">
                        <LeftAnimation>
                            <p className="text-sm sm:text-base font-semibold text-[#C8912A]">
                                AUDIT DELIVERABLES
                            </p>
                            <h2 className="font-medium leading-[40px] md:leading-[55px] text-[#FFFFFF] lg:max-w-[490px]">
                                Clear Findings. Practical Recommendations. Documented Readiness.
                            </h2>
                            <p className="text-base sm:text-lg font-normal leading-[25px] md:leading-[31px] text-[#D1D1D1] lg:max-w-[509px]">
                                Our deliverables provide your organisation with a structured view of Market SOC compliance gaps, identified risks and corrective actions.
                            </p>
                        </LeftAnimation>
                    </div>

                    <div className="flex-1">
                        <div className="relative mt-8">
                            <div className="absolute top-0 bottom-0 border-l-[2px] border-[#B1B1B114] shadow-[inset_3px_0_4px_0_#FFFFFFCF]"></div>
                            <div className="space-y-8 ">
                                {deliverables.map((item, index) => (
                                    <AnimatedCard
                                        key={index}
                                        delay={index * 0.15}
                                        className="flex gap-10"
                                    >
                                        <div className="relative w-0"></div>
                                        <div className="flex gap-10 items-start">
                                            <div>
                                                <p className="text-base font-semibold text-[#C8912A] tracking-[2px]">
                                                    {String(index + 1).padStart(2, "0")}
                                                </p>
                                            </div>
                                            <div className="space-y-1">
                                                <h3 className="text-lg text-[#FEFEFE]">{item.title}</h3>
                                                <p className="mt-3 text-sm sm:text-base leading-[25px] text-[#D1D1D1] max-w-[430px]">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    </AnimatedCard>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <FAQSection
                    title={
                      <>
                        Frequently Asked Questions -
                        <br className="hidden sm:block" />
                        Market SOC Compliance
                      </>
                    }
                    description="Explore common questions about SEBI Market SOC, applicability, assessment scope, implementation and compliance support."
                    faqs={marketsocFAQs}
                  />

        </div>
    )
}

export default page