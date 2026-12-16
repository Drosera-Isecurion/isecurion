"use client";
import React, { useRef, useState } from "react";
import { Icon } from "@iconify/react";
import WordReveal, {
    Animation,
    AnimatedCard,
    LeftAnimation,
    GradientIcon,
    RightAnimation,
} from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import IRDIA_CTA from "../../../components/sections/IRDIA_CTA";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import { irda } from "../../../services/api/contact";
import Link from "next/link";
import { motion } from "framer-motion";

const services = [
    "MCP Server Pentesting",
    "AI in Penetration Testing",
    "CREST Accredited Testing",
    "AI Agent & LLM Security",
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

interface ContactFormData {
    email: string;
    companyName: string;
    serviceType: string;
    turnstileToken: string;
}

const industriesWeServe = [
    {
        Icon: "charm:rocket",
        heading: "AI & GenAI Startups",
        description:
            "Ship MCP servers, agents and AI features securely. Protect intellectual property, training data and model behavior while building investor and customer confidence.",
    },
    {
        Icon: "akar-icons:cloud-upload",
        heading: "SaaS & Platform Companies",
        description:
            "Publish MCP servers and AI integrations for customers with confidence. Prove tenant isolation, safe tool access and compliance for copilots and agents.",
    },
    {
        Icon: "boxicons:enterprise",
        heading: "Enterprises Adopting AI",
        description:
            "Secure internal AI assistants and automation agents connected to enterprise data through MCP, with governance, auditability and regulatory compliance.",
    },
    {
        Icon: "boxicons:bank",
        heading: "Fintech, Regulated Entities",
        description:
            "Align AI security with risk management frameworks, compliance requirements and audit expectations in highly regulated industries.",
    },
    {
        Icon: "boxicons:message-bubble-code",
        heading: "Engineering & DevOps Teams",
        description:
            "Integrate DevSecOps and MLOps security controls into existing workflows without slowing development velocity.",
    },
    {
        Icon: "charm:certificate",
        heading: "ISO 42001 Preparation",
        description:
            <>Organizations seeking ISO/IEC 42001 certification receive gap assessments, control implementation support and audit preparation.<Link href="/services/iso-42001-compliance" className="text-[#0F66EA] underline"> Learn more.</Link></>
    },
];


const coverage = [
    {
        icon: "fe:sitemap",
        title: "MCP Server Pentesting",
        desc: "MCP architecture review, OAuth and token testing, authorization and tenant isolation, tool abuse and poisoning, injection testing, transport security, third-party risk and hardening guidance.",
    },
    {
        icon: "coolicons:agent-round",
        title: "AI Agent Security",
        desc: "Agent workflow security, autonomous action validation, tool execution authorization, context isolation, indirect prompt injection and agent abuse-case simulations.",
    },
    {
        icon: "bx:brain",
        title: "AI & LLM Security Testing",
        desc: "Prompt injection, jailbreaks, context poisoning, RAG attacks, adversarial inputs, model inference abuse and AI response security validation.",
    },
    {
        icon: "griddy-icons:hacker",
        title: "AI in Penetration Testing",
        desc: "AI-assisted pentests of your web, API, cloud and network estate: faster reconnaissance, smarter attack path analysis & wider coverage, with human experts validating every finding.",
    },
    {
        icon: "bx:layer",
        title: "DevSecOps Implementation",
        desc: <>Secure CI/CD design, source code and dependency security, secrets management, infrastructure-as-code security and container runtime protection. <Link href='/services/devsecops' className="text-[#0F66EA] underline"> DevSecOps services.</Link></>,
    },
    {
        icon: "akar-icons:data",
        title: "MLOps Security",
        desc: "ML pipeline security, model registry protection, training data integrity validation, secure inference endpoints and model lifecycle governance.",
    },
    {
        icon: "boxicons:check-shield",
        title: "AI Governance & Compliance",
        desc: "ISO 42001 readiness, NIST AI RMF alignment, OWASP mapping, policy documentation and audit-ready evidence. AI compliance package.",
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

    const submit = async (data: ContactFormData) => {
        setLoading(true);
        try {
            if (!turnstileToken) {
                toast.error("Please complete CAPTCHA verification.");
                return;
            }
            const response = await irda({ ...data, turnstileToken });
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
        <div>
            <section className="relative overflow-hidden py-10 flex items-center  bg-[#000000]">
                <div className="absolute w-[650px] h-[650px] left-20 rounded-full blur-[200px] pointer-events-none bg-[#C8912A30]"></div>

                <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 px-6 sm:px-10 lg:grid-cols-[1.15fr_1.15fr] lg:gap-10 xl:gap-14">
                    <div className="flex-1">
                        <Animation>
                            <div className="space-y-4 text-center lg:text-left">
                                <p className="text-sm sm:text-base font-semibold text-[#C8912A] uppercase">
                                    CREST Accredited for Penetration Testing
                                </p>
                                <h1
                                    className="text-[#FFFFFF] animate-hero-reveal lg:max-w-[470px]"
                                    style={{ animationDelay: "550px" }}
                                >
                                    MCP Server Penetration Testing Services
                                </h1>
                                <p
                                    className="text-base sm:text-[17px] font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] lg:max-w-[500px] animate-hero-reveal"
                                    style={{ animationDelay: "700ms" }}
                                >
                                    ISECURION is a CREST accredited penetration testing company. We pentest Model Context Protocol (MCP) servers,
                                    AI agents and LLM applications to uncover tool abuse, prompt injection, tool poisoning, broken authorization and data exposure before attackers do.
                                    We also use AI to make penetration testing faster and deeper, with every finding validated by human experts.
                                    Aligned with OWASP, NIST AI RMF and ISO/IEC 42001.
                                </p>
                            </div>
                        </Animation>

                        <Animation>
                            <div >
                                <ul className="mt-6 grid grid-cols-2 gap-y-2" >
                                    {services.map((item, index) => (
                                        <li
                                            key={index}
                                            className="text-sm sm:text-[15px] font-normal flex items-center gap-2 text-[#D1D1D1]"
                                        >
                                            <span className=" w-[6px] h-[6px] bg-[#C8912A]"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Animation>

                        <Animation>
                            <div
                                className="mt-8 flex flex-col items-center gap-4 lg:flex-row lg:items-start lg:justify-start animate-hero-reveal"
                                style={{ animationDelay: "1000ms" }}
                            >
                                <Link href="/comapany/contact">
                                    <button className="flex h-[54px] items-center justify-center gap-2 rounded-[10px] bg-white px-6 py-3.5 text-[15px] font-medium text-[#31435C] shadow-lg transition-all duration-200 hover:bg-gray-100 cursor-pointer">
                                        <span>Request MCP Pentest Quote </span>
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
                                Request an MCP Pentest Quote
                            </h3>
                            <p className="mt-2 text-base sm:text-[16px] text-[#D9D9D9]">
                                Request a tailored MCP pentest quote.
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

                                <div className="w-full flex flex-col gap-2">
                                    <label
                                        htmlFor=""
                                        className="text-sm font-normal text-[#FEFEFE]"
                                    >
                                        Service Type{' '} <span className="text-[#E24B4A]">*</span>
                                    </label>
                                    <select
                                        name=""
                                        id=""
                                        className="text-sm font-normal px-3 py-3 py-3 w-full   rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D]"
                                        {...register("serviceType", {
                                            required: "Service Type is required",
                                        })}
                                    >
                                        <option value="">Select Service Type</option>
                                        <option value="MCP Server Pentesting">MCP Server Pentesting</option>
                                        <option value="AI Security Testing (LLM, RAG, Agents)">AI Security Testing (LLM, RAG, Agents)</option>
                                        <option value="AI-Assisted Penetration Testing">AI-Assisted Penetration Testing</option>
                                        <option value="DevSecOps & MLOps Security">DevSecOps & MLOps Security</option>
                                        <option value="ISO 42001 Readiness">ISO 42001 Readiness</option>
                                        <option value="Comprehensive AI Security Package">Comprehensive AI Security Package</option>

                                    </select>
                                    {errors.serviceType && (
                                        <p className="text-sm font-normal text-red-500">
                                            {errors.serviceType.message}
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
                                    <span>{loading ? "Getting" : "Get Quote "}</span>
                                    <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-20">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[23px]">
                    {/* intro */}
                    <h2 className="mb-5 lg:max-w-[710px] text-white ">
                        Why MCP Servers Need a Dedicated Penetration Test
                    </h2>

                    <p className="sectionDescription text-[#D1D1D1]">
                        The Model Context Protocol (MCP) lets AI assistants and agents call
                        tools, read files, query databases and reach internal systems. Every
                        MCP server is effectively a new, high-privilege API that an AI model,
                        and anyone who can influence that model, can drive. Traditional VAPT
                        does not cover tool poisoning, prompt-driven tool abuse or agent trust
                        boundaries. ISECURION&apos;s CREST accredited team tests MCP servers,
                        clients and the AI workflows around them the way a real attacker
                        would.
                    </p>

                    {/* two columns */}
                    <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-14 md:grid-cols-2 md:gap-12 lg:mt-[64px] lg:gap-[70px]">
                        <div className="min-w-0">
                            <h3 className="mb-5 text-[20px] font-normal text-[#C8912A] sm:text-[22px]">
                                MCP &amp; AI-Specific Risks
                            </h3>
                            <ul className="list-disc space-y-[9px] pl-[18px] marker:text-[#D1D1D1]">
                                {risks.map((item) => (
                                    <li
                                        key={item}
                                        className="text-[15px] leading-[1.6] text-[#D1D1D1] sm:text-[17px]"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="min-w-0">
                            <h3 className="mb-5 text-[20px] font-normal text-[#C8912A] sm:text-[22px]">
                                Business Impact
                            </h3>
                            <div className="max-w-[500px] space-y-6 text-[15px] leading-[1.9] text-[#D1D1D1] sm:text-[17px]">
                                <p>
                                    A compromised MCP server or AI agent can lead to data breaches,
                                    fraudulent actions, regulatory penalties, loss of customer trust
                                    and legal liability from unsafe AI outcomes.
                                </p>
                                <p>
                                    As AI regulations and enterprise procurement requirements
                                    tighten, organizations must demonstrate independent,
                                    framework-aligned AI risk testing.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* compliance */}
                    <div className="mt-12 sm:mt-14 lg:mt-[72px]">
                        <h3 className="mb-6 text-[20px] font-normal text-[#C8912A] sm:text-[22px]">
                            Compliance Alignment
                        </h3>
                        <p className="max-w-[1120px] text-[15px] leading-[1.9] text-[#D1D1D1] sm:text-[17px]">
                            Our assessments map to the OWASP Top 10 for LLM Applications, the
                            NIST AI Risk Management Framework, ISO/IEC 42001 and secure SDLC
                            practices, so results double as audit and customer-questionnaire
                            evidence.
                        </p>
                    </div>
                </div>
            </section>

            <section className="relative w-full py-14 overflow-hidden bg-[#060D1B]">
                            <Animation>
                                <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
                                    <div className="max-w-4xl space-y-4 text-center lg:text-left">
                                        <p className="text-sm sm:text-base font-semibold text-[#C8912A] uppercase">
                                            Who We Help
                                        </p>
                                        <WordReveal
                                            text="Designed for AI Builders and Risk Owners"
                                            className="text-[#FFFFFF] lg:max-w-[700px]"
                                        ></WordReveal>
                                        <Animation>
                                            <p className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] max-w-[780px]">
                                                ISECURION works with organizations across the AI adoption spectrum, from early-stage innovation to regulated enterprise deployments.
                                            </p>
                                        </Animation>
                                    </div>
                                    <div className="mt-10">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                            {industriesWeServe.map((item, index) => (
                                                <AnimatedCard
                                                    delay={index * 0.15}
                                                    key={index}
                                                    className="relative flex flex-col justify-between p-5 space-y-4 rounded-lg bg-[#66666614] border border-[#0B15301F]"
                                                >
                                                    <div className="absolute left-0 w-[2.5px] h-[23px] rounded-tr-2xl rounded-br-2xl bg-[#C8912A]"></div>
                                                    <div className="flex items-center justify-between gap-8">
                                                        <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                                                            {item.heading}
                                                        </h3>
                                                        <span>
                                                            <Icon
                                                                icon={item.Icon}
                                                                className="w-[25px] h-[25px] text-[#C8912A]"
                                                            />
                                                        </span>
                                                    </div>
                                                    <p className="text-[15px] font-normal leading-[24px] text-[#D1D1D1] max-w-[338px]">
                                                        {item.description}
                                                    </p>
                                                </AnimatedCard>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Animation>
                        </section>

                        <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-20 ">
                                        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[20px]">
                                            <p className="text-sm sm:text-base font-semibold text-[#C8912A] sectionheading uppercase text-center lg:text-left">
                                               Scope of Work
                                            </p>
                        
                                            <h2 className="mt-4 lg:max-w-[640px] text-white text-center lg:text-left">
                                                MCP Pentesting First, Backed by End-to-End AI Security
                                            </h2>
                        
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
                                                                    className="h-[20px] w-[20px] text-[#C8912A]"
                                                                    aria-hidden
                                                                />
                                                            </span>
                                                        </div>
                        
                                                        <div className="mt-6 text-[#D1D1D1]">
                                                            <p className="sectionDescription text-[15px]">{c.desc}</p>
                        
                                                        </div>
                                                    </article>
                                                ))}
                                            </div>
                                        </div>
                                    </section>
        </div>
    )
}

export default page