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
import Image from "next/image";
import yes from "../../../assets/services/yes.svg";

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
        description: (
            <>
                Organizations seeking ISO/IEC 42001 certification receive gap
                assessments, control implementation support and audit preparation.
                <Link
                    href="/services/iso-42001-compliance"
                    className="text-[#0F66EA] underline"
                >
                    {" "}
                    Learn more.
                </Link>
            </>
        ),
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
        desc: (
            <>
                Secure CI/CD design, source code and dependency security, secrets
                management, infrastructure-as-code security and container runtime
                protection.{" "}
                <Link href="/services/devsecops" className="text-[#0F66EA] underline">
                    {" "}
                    DevSecOps services.
                </Link>
            </>
        ),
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

const whatYouReceive = [
    {
        heading: "Faster Coverage",
        description: "Wider attack surface in less time",
        Icon: "boxicons:thunder",
        bgColor: "#0F66EA",
    },
    {
        heading: "Human Validated",
        description: "No unverified AI findings",
        Icon: "boxicons:user-check",
        bgColor: "#C8912A",
    },
    {
        heading: "Attack Chains",
        description: "Smarter attack path analysis",
        Icon: "akar-icons:link-chain",
        bgColor: "#3B9E6A",
    },
    {
        heading: "Data Safe",
        description: "Client data handled under strict controls",
        Icon: "bx:lock",
        bgColor: "#7D70F0",
    },
];

const whatSetsUsApart = [
    {
        title: "Executive Summary",
        description:
            "Board-ready risk overview with business impact assessment and strategic recommendations.",
    },
    {
        title: "Technical Report",
        description:
            "Detailed MCP pentest and AI security findings, proof-of-concept exploits and technical evidence.",
    },
    {
        title: "AI Risk Register",
        description:
            "NIST AI RMF aligned risk documentation with severity scoring and treatment recommendations.",
    },
    {
        title: "ISO 42001 Mapping",
        description:
            "Control mapping matrix for ISO/IEC 42001, gap analysis and audit preparation documentation.",
    },
    {
        title: "Remediation Guides",
        description:
            "Developer-friendly fix guidance, secure architecture recommendations and hardening instructions.",
    },
    {
        title: "Retest & Validation",
        description:
            "Verification of fixes with a retest report you can share with customers and auditors.",
    },
    {
        title: "Training & Workshops",
        description:
            "Engineering enablement sessions on secure MCP and AI development.",
    },
    {
        title: "Compliance Evidence",
        description:
            "Audit-ready documentation for regulatory reviews, security questionnaires and certifications.",
    },
];

const controlSecurity = [
    {
        heading: "AI Security Strategy",
        description:
            "Long-term roadmap, secure-by-design architecture advisory and risk-based prioritization.",
    },
    {
        heading: "Engineering Enablement",
        description:
            "Hands-on workshops, secure coding practices and DevSecOps culture building.",
    },
    {
        heading: "Continuous Improvement",
        description:
            "Periodic reassessments, posture tracking, threat intelligence updates and advisory retainers.",
    },
    {
        heading: "Audit Support",
        description:
            "Support during regulatory audits, customer security reviews and certification processes.",
    },
    {
        heading: "Security Roadmaps",
        description:
            "Multi-year transformation plans, investment prioritization and maturity benchmarking.",
    },
    {
        heading: "Metrics & KPIs",
        description:
            "Security posture measurement, risk reduction tracking and executive dashboards.",
    },
];

const columns = [
    [
        {
            icon: "fa6-solid:star-half-stroke",
            title: "CREST Accredited",
            body: "Penetration testing delivered under an internationally recognised accreditation, plus CERT-In empanelment.",
        },
        {
            icon: "boxicons:medal-star-alt",
            title: "MCP & Agent Expertise",
            body: "Deep experience pentesting MCP servers, AI agents, GenAI, LLM and ML systems.",
        },
        {
            icon: "fluent-emoji-high-contrast:balance-scale",
            title: "Framework Alignment",
            body: "Aligned with ISO 42001, NIST AI RMF, OWASP standards and regulatory requirements.",
        },
        {
            icon: "material-symbols:integration-instructions-outline",
            title: "Engineering Focus",
            body: "Understands AI engineering workflows and DevOps culture for practical security integration.",
        },
    ],
    [
        {
            icon: "iconmind:compliance-outline-regular",
            title: "Audit-Ready",
            body: "Compliance-driven deliverables that satisfy auditors, regulators and customers.",
        },
        {
            icon: "bx:plug",
            title: "Vendor Neutral",
            body: "Tool-agnostic services that work with any AI platform, cloud provider or stack.",
        },
        {
            icon: "boxicons:enterprise",
            title: "Industry Experience",
            body: "Track record across fintech, healthcare, SaaS, e-commerce and regulated sectors.",
        },
        {
            icon: "boxicons:check-shield",
            title: "Risk-Based Approach",
            body: "Focus on business-critical risks with pragmatic recommendations.",
        },
    ],
];

const faqs = [
    {
        question: "What is MCP server penetration testing?",
        answer:
            "MCP server penetration testing is a hands-on security assessment of Model Context Protocol servers and clients. We test authentication, authorization, tool permissions, input handling, prompt injection, tool poisoning and trust boundaries to show how an attacker could abuse the tools, data and systems an AI agent can reach.",
    },
    {
        question: "Why do MCP servers need a dedicated pentest?",
        answer:
            "MCP servers give AI models the ability to act on files, databases, APIs and internal systems. A weakness such as over-privileged tools, missing authorization, token misuse or injectable tool descriptions can turn a single malicious prompt into real-world data access or command execution. Standard web VAPT does not cover these AI-specific attack paths.",
    },
    {
        question: "Is ISECURION CREST accredited?",
        answer:
            "Yes. ISECURION is CREST accredited for penetration testing. ISECURION is also CERT-In empanelled and ISO 27001:2022 aligned, so MCP and AI security assessments follow an independently recognised, quality-assured methodology.",
    },
    {
        question: "How is AI used in penetration testing at ISECURION?",
        answer:
            "ISECURION uses AI to augment experienced testers, speeding up reconnaissance, attack surface mapping, payload generation, attack path analysis and report drafting. Every finding is manually validated and exploited by a human tester, so clients get depth and speed without false positives.",
    },
    {
        question: "Does AI replace human penetration testers?",
        answer:
            "No. AI improves coverage and efficiency, but business logic flaws, chained exploits and risk judgement still need skilled human testers. Our approach is human-led and AI-assisted.",
    },
    {
        question:
            "What is the difference between AI security testing and AI in penetration testing?",
        answer:
            "AI security testing assesses the security of your AI systems, such as LLM apps, agents and MCP servers. AI in penetration testing means using AI as a tool to make penetration testing of any application, network or cloud environment faster and more thorough. ISECURION provides both.",
    },
    {
        question: "How is AI pentesting different from traditional VAPT?",
        answer:
            "AI pentesting focuses on adversarial inputs, model behaviour, AI agents, MCP servers and governance risks beyond standard application security testing. Traditional VAPT remains essential for the surrounding web, API, cloud and network layers, and ISECURION covers both in one engagement.",
    },
    {
        question: "Do you test GenAI, LLM applications and RAG systems?",
        answer:
            "Yes. We assess GenAI applications, large language models, AI agents, copilots and RAG (Retrieval-Augmented Generation) systems for prompt injection, data leakage, insecure tool use and model abuse.",
    },
    {
        question: "Which standards and frameworks do you align with?",
        answer:
            "Our testing and reporting align with the OWASP Top 10 for LLM Applications, the NIST AI Risk Management Framework (Govern, Map, Measure, Manage), ISO/IEC 42001 and secure SDLC practices. Findings are mapped to these frameworks so they can be used as audit evidence.",
    },
    {
        question: "Do you help with ISO/IEC 42001 and AI compliance audits?",
        answer:
            "Yes. We provide ISO/IEC 42001 gap assessments, control implementation support, audit-ready documentation, control mappings and compliance evidence, and we support regulatory and customer audits.",
    },
    {
        question: "Do you perform AI red teaming?",
        answer:
            "Yes. We simulate real-world AI abuse scenarios, adversarial attacks and agent exploitation to find security gaps before attackers do.",
    },
    {
        question: "Can you secure existing CI/CD and MLOps pipelines?",
        answer:
            "Yes. We embed DevSecOps and MLOps controls into existing pipelines, covering secrets, dependencies, infrastructure-as-code, containers and model registries, without disrupting development workflows or release velocity.",
    },
    {
        question: "Is MCP and AI security suitable for startups?",
        answer:
            "Yes. We scale assessments based on maturity, budget and risk profile, making the services accessible to AI startups as well as large enterprises.",
    },
    {
        question: "What industries and regions do you serve?",
        answer:
            "We serve SaaS, fintech, BFSI, healthcare, e-commerce, technology companies and regulated sectors across India, the United States, the United Kingdom, the UAE, Singapore and other regions.",
    },
    {
        question: "How long does an MCP pentest or AI security engagement take?",
        answer:
            "Standard assessments typically take 2-4 weeks. Timelines vary with the number of MCP servers, tools, agents and integrations in scope, and with your compliance requirements.",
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
        <div className="bg-[#060D1B]">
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
                                    ISECURION is a CREST accredited penetration testing company.
                                    We pentest Model Context Protocol (MCP) servers, AI agents and
                                    LLM applications to uncover tool abuse, prompt injection, tool
                                    poisoning, broken authorization and data exposure before
                                    attackers do. We also use AI to make penetration testing
                                    faster and deeper, with every finding validated by human
                                    experts. Aligned with OWASP, NIST AI RMF and ISO/IEC 42001.
                                </p>
                            </div>
                        </Animation>

                        <Animation delay={0.5}>
                            <div className="mt-6">
                                <ul className="mx-auto grid w-fit grid-cols-2 gap-x-5 gap-y-3 lg:mx-0">
                                    {services.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-center justify-start gap-2 text-left text-sm font-normal text-[#D1D1D1] sm:text-[15px]"
                                        >
                                            <span className="h-[6px] w-[6px] shrink-0 bg-[#C8912A]" />
                                            <span>{item}</span>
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
                                <Link href="/company/contact">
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
                            <h3 className="text-lg sm:text-[20px] text-[#FFFFFF]">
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
                                        Service Type <span className="text-[#E24B4A]">*</span>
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
                                        <option value="MCP Server Pentesting">
                                            MCP Server Pentesting
                                        </option>
                                        <option value="AI Security Testing (LLM, RAG, Agents)">
                                            AI Security Testing (LLM, RAG, Agents)
                                        </option>
                                        <option value="AI-Assisted Penetration Testing">
                                            AI-Assisted Penetration Testing
                                        </option>
                                        <option value="DevSecOps & MLOps Security">
                                            DevSecOps & MLOps Security
                                        </option>
                                        <option value="ISO 42001 Readiness">
                                            ISO 42001 Readiness
                                        </option>
                                        <option value="Comprehensive AI Security Package">
                                            Comprehensive AI Security Package
                                        </option>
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

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-20 ">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[23px]">
                    {/* intro */}
                    <Animation>
                        <h2 className="mb-5 lg:max-w-[710px] text-white text-center lg:text-left">
                            Why MCP Servers Need a Dedicated Penetration Test
                        </h2>
                    </Animation>
                    <Animation>
                        <p className="sectionDescription text-[#D1D1D1] text-center lg:text-left">
                            The Model Context Protocol (MCP) lets AI assistants and agents
                            call tools, read files, query databases and reach internal
                            systems. Every MCP server is effectively a new, high-privilege API
                            that an AI model, and anyone who can influence that model, can
                            drive. Traditional VAPT does not cover tool poisoning,
                            prompt-driven tool abuse or agent trust boundaries.
                            ISECURION&apos;s CREST accredited team tests MCP servers, clients
                            and the AI workflows around them the way a real attacker would.
                        </p>
                    </Animation>

                    {/* two columns */}
                    <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-14 md:grid-cols-2 md:gap-12 lg:mt-[64px] lg:gap-[70px]">
                        <LeftAnimation>
                            <div className="min-w-0">
                                <h3 className="mb-5 text-[20px] font-normal text-[#C8912A] sm:text-[22px] text-center lg:text-left">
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
                        </LeftAnimation>

                        <RightAnimation>
                            <div className="min-w-0 text-center sm:text-left">
                                <h3 className="mb-5 text-[20px] font-normal text-[#C8912A] sm:text-[22px] ">
                                    Business Impact
                                </h3>
                                <div className="max-w-[500px] space-y-6 text-[15px] leading-[1.9] text-[#D1D1D1] sm:text-[17px]">
                                    <p>
                                        A compromised MCP server or AI agent can lead to data
                                        breaches, fraudulent actions, regulatory penalties, loss of
                                        customer trust and legal liability from unsafe AI outcomes.
                                    </p>
                                    <p>
                                        As AI regulations and enterprise procurement requirements
                                        tighten, organizations must demonstrate independent,
                                        framework-aligned AI risk testing.
                                    </p>
                                </div>
                            </div>
                        </RightAnimation>
                    </div>

                    {/* compliance */}
                    <Animation>
                        <div className="mt-12 sm:mt-14 lg:mt-[72px] text-center lg:text-left">
                            <h3 className="mb-6 text-[20px] font-normal text-[#C8912A] sm:text-[22px]">
                                Compliance Alignment
                            </h3>
                            <p className="max-w-[1120px] text-[15px] leading-[1.9] text-[#D1D1D1] sm:text-[17px]">
                                Our assessments map to the OWASP Top 10 for LLM Applications,
                                the NIST AI Risk Management Framework, ISO/IEC 42001 and secure
                                SDLC practices, so results double as audit and
                                customer-questionnaire evidence.
                            </p>
                        </div>
                    </Animation>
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
                                    ISECURION works with organizations across the AI adoption
                                    spectrum, from early-stage innovation to regulated enterprise
                                    deployments.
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
                        {coverage.map((c, index) => (
                            <AnimatedCard
                                delay={index * 0.15}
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
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full pt-4 pb-14 lg:py-20  bg-[#060D1B]">
                <div className="max-w-7xl mx-auto px-6  overflow-hidden">
                    {/* heading  */}
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10">
                        <Animation>
                            <div className="w-full lg:w-[500px] text-center lg:text-left space-y-4">
                                <p className="mt-4 sm:mt-0 text-sm sm:text-base font-semibold text-[#C8912A] uppercase">
                                    AI in Penetration Testing
                                </p>
                                <h2 className=" text-[#FEFEFE] lg:max-w-[528px]">
                                    Human-Led, AI-Assisted Pentesting
                                </h2>
                            </div>
                        </Animation>
                    </div>

                    <div className="mt-6 w-full text-center lg:text-left lg:max-w-6xl">
                        <p className="text-base sm:text-[17px] font-normal leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] ">
                            ISECURION uses AI inside our penetration testing workflow to
                            extend what our CREST accredited testers can cover in the same
                            engagement window, without trading accuracy for speed.
                        </p>
                        <p className="mt-8 text-base sm:text-[17px] font-normal leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] ">
                            AI accelerates reconnaissance, attack surface mapping, payload and
                            fuzzing ideas, attack path analysis and report drafting. Our
                            testers then manually validate and exploit each issue, chain
                            findings and assess real business impact, so you receive proven
                            vulnerabilities rather than scanner noise.
                        </p>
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

            <section className="relative isolate overflow-hidden bg-[#070D1B] text-white">
                <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-[68px]">
                    {/* Section heading */}
                    <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 md:items-start md:gap-10">
                        <LeftAnimation>
                            <div className="text-center sm:text-left">
                                <p className="text-sm font-semibold uppercase tracking-[0.2px] text-[#C8912A] sm:text-base">
                                    OUR METHODOLOGY
                                </p>

                                <h2 className="mt-2 max-w-[510px] text-white">
                                    Structured, Risk-Based & Adversarial
                                </h2>
                            </div>
                        </LeftAnimation>
                    </div>

                    {/* Roadmap cards */}
                    <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-[18px] border border-[#FFFFFF1A] sm:mt-10 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4">
                        {/* Step 1 */}
                        <AnimatedCard
                            delay={0.1}
                            className="flex min-h-[205px] flex-col bg-[#0F1424] px-5 py-6 sm:px-6 sm:py-7 lg:min-h-[228px] lg:px-6 lg:py-[26px]"
                        >
                            <p className="text-[42px] font-bold leading-none tracking-[-1px] text-[#C8912A] sm:text-[50px]">
                                01
                            </p>

                            <div className="mt-6">
                                <h3 className="text-[14px] font-semibold leading-[1.5] text-white sm:text-lg">
                                    Discovery & Scoping
                                </h3>
                                <p className="mt-4 text-[11px] leading-[18px] text-[#D1D1D1] sm:text-sm sm:leading-[22px] max-w-[240px]">
                                    MCP server and tool inventory, AI architecture analysis, asset
                                    identification, regulatory requirement mapping and testing
                                    boundary definition.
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
                                    AI Threat Modeling
                                </h3>
                                <p className="mt-4 text-[11px] leading-[18px] text-[#D1D1D1] sm:text-sm sm:leading-[22px]">
                                    MCP trust boundary & STRIDE analysis, OWASP LLM Top 10
                                    mapping, NIST AI RMF risk classification & high-risk component
                                    prioritization.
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
                                    Security Testing
                                </h3>
                                <p className="mt-4 text-[11px] leading-[18px] text-[#D1D1D1] sm:text-sm sm:leading-[22px] max-w-[240px]">
                                    Manual, AI-assisted MCP pentesting, prompt injection and tool
                                    poisoning attacks, authorization bypass, API validation and
                                    CI/CD pipeline assessment.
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
                                    Risk Management
                                </h3>
                                <p className="mt-4 text-[11px] leading-[18px] text-[#D1D1D1] sm:text-sm sm:leading-[22px]">
                                    Risk scoring, secure architecture recommendations,
                                    developer-friendly remediation guidance, governance alignment
                                    and compliance evidence.
                                </p>
                            </div>
                        </AnimatedCard>
                    </div>
                </div>
            </section>

            <section className="w-full py-14 bg-[#060D1B]">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row px-6 sm:px-10 gap-8 lg:gap-15">
                    <div className="w-full space-y-4 text-center lg:sticky lg:top-24 lg:h-fit lg:w-1/2 lg:self-start lg:text-left">
                        <LeftAnimation>
                            <p className="mt-10 text-sm sm:text-base font-semibold text-[#C8912A] uppercase text-center sm:text-left">
                                What You Receive
                            </p>
                            <h2 className="mt-2 font-medium leading-[40px] md:leading-[55px] text-[#FFFFFF] sm:max-w-[490px] text-center sm:text-left">
                                Clear, Actionable & Audit-Ready
                            </h2>
                        </LeftAnimation>
                    </div>

                    <div className="flex-1">
                        <div className="relative mt-8">
                            <div className="absolute top-0 bottom-0 border-l-[2px] border-[#B1B1B114] shadow-[inset_3px_0_4px_0_#FFFFFFCF]"></div>
                            <div className="space-y-8 ">
                                {whatSetsUsApart.map((item, index) => (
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
                                                <p className="mt-3 text-sm leading-[23px] text-[#D1D1D1] max-w-[410px]">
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

            <section className="relative w-full py-14 lg:py-20">
                <div className="absolute inset-0 w-full">
                    <Image src={yes} alt="control" fill className="w-full object-cover" />
                </div>
                <div className="absolute inset-0 bg-linear-to-b from-[#181E29] to-[#090B21]"></div>
                <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
                    <div className="mx-auto text-center space-y-4">
                        <p className="text-sm sm:text-base font-semibold text-[#C8912A] sectionheading uppercase">
                            Value Adds
                        </p>
                        <h2 className="text-[#FFFFFF] mx-auto text-center">
                            More Than Testing. <br></br> A Partner in Security Transformation.
                        </h2>
                        <p className="sectionDescription text-[#D1D1D1] lg:max-w-[890px] mx-auto text-center">
                            From strategic guidance and engineering enablement to continuous
                            improvement, we help organizations build stronger security
                            capabilities and long-term cyber resilience.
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
                                    <div className="w-[58px] h-[11px] rounded-xl bg-linear-to-r from-[#C8912A] to-[#6D758F]"></div>
                                    <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                                        {item.heading}
                                    </h3>
                                    <p className="text-sm sm:text-base font-normal text-[#D1D1D1] lg:max-w-[310px]">
                                        {item.description}
                                    </p>
                                </AnimatedCard>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-20 ">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#C8912A] sm:text-base text-center lg:text-left">
                        Why ISECURION
                    </p>

                    <h2 className="mb-5 lg:max-w-[760px] leading-[1.45] text-white text-center lg:text-left">
                        A Trusted, CREST Accredited AI Security Partner
                    </h2>

                    <p className="mb-10 lg:max-w-[950px] text-[16px] leading-[1.7] text-[#D1D1D1] sm:text-[17px] lg:mb-[50px] text-center lg:text-left">
                        ISECURION combines CREST-accredited expertise, deep AI security
                        capabilities and practical engineering knowledge to help
                        organizations secure AI systems, meet evolving standards and manage
                        emerging risks with confidence.
                    </p>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-[22px]">
                        {columns.map((col, i) => (
                            <div
                                key={i}
                                className="rounded-[14px] border border-[#18242F] bg-[#0E1623] px-5 py-7 sm:px-[26px] lg:py-[40px]"
                            >
                                <AnimatedCard
                                    delay={i * 0.15}
                                    className="space-y-8 lg:space-y-[34px]"
                                >
                                    {col.map((item) => (
                                        <li key={item.title} className="flex items-start gap-4">
                                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#182331]">
                                                <Icon
                                                    icon={item.icon}
                                                    className="h-[20px] w-[20px] text-white"
                                                    aria-hidden
                                                />
                                            </span>
                                            <div className="min-w-0 lg:max-w-[420px]">
                                                <h3 className="mb-1.5 text-[15px] font-medium leading-snug text-white sm:text-base">
                                                    {item.title}
                                                </h3>
                                                <p className="text-[12.5px] leading-[1.7] text-[#D1D1D1] sm:text-[13px]">
                                                    {item.body}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </AnimatedCard>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <FAQSection
                title={
                    <>
                        Frequently Asked Questions -
                        <br className="hidden sm:block" />
                        MCP Pentesting & AI Security
                    </>
                }
                description="Explore common questions about MCP security testing, AI agent vulnerabilities, assessment scope, compliance alignment and remediation."
                faqs={faqs}
            />

            <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
                <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
                    <div className="relative overflow-hidden rounded-t-[42px] pt-10">
                        <div className="relative z-10 space-y-5">
                            <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                                Get Your MCP Servers and AI Systems Pentested by a CREST
                                Accredited Team
                            </h3>

                            <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                                Partner with ISECURION for MCP server penetration testing,
                                AI-assisted pentesting, AI security assessments and DevSecOps
                                aligned with global standards.
                            </p>

                            <div className="flex flex-col gap-4 py-3 sm:flex-row">
                                <Link href="/company/contact">
                                    <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                                        Get Started Today
                                        <span>
                                            <Icon icon="ep:right" width={20} />{" "}
                                        </span>
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default page;
