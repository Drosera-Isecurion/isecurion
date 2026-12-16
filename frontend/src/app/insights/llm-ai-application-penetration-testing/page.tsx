"use client"
import React from "react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import InsightCTA from "../../../components/ui/InsightCTA";
import { motion } from "framer-motion";

const typicalRequests = [
    "Customer-facing chatbots and support copilots",
    "Retrieval-augmented search over internal documents",
    "Agents that call tools, APIs and databases",
    "MCP servers and plug-in ecosystems",
    "AI features inside existing SaaS products",
    "Self-hosted and fine-tuned model deployments",
];
const servingLabel = "Areas served:";

const servingLocations = [
    "United Kingdom",
    "United States",
    "Singapore",
    "Malaysia",
    "Japan",
    "South Korea",
    "Australia",
    "Canada",
    "GCG & MENA",
    "India",
    "Asia-pacific",
];

const statsStrip = [
    {
        id: "1",
        value: "10",
        color: "text-[#0F66EA]",
        label: "OWASP LLM Application Risks Mapped to Tests",
    },
    {
        id: "2",
        value: "10",
        color: "text-[#C8912A]",
        label: "OWASP Agentic Application Risks Covered for Tool-Using Agents",
    },
    {
        id: "3",
        value: "6",
        color: "text-[#3B9E6A]",
        label: "Layers of the AI Stack Examined End to End",
    },
    {
        id: "4",
        value: "2 Dec 2027",
        color: "text-[#E24B4A]",
        label:
            "New EU AI Act Date for Stand-Alone High-Risk Systems",
    },
];

const securityReviews = [
    {
        Icon: "jam:triangle-danger-f",
        heading: " A conventional application",
        description:
            "Code decides what happens. User input is data, and well-understood defences such as parameterised queries and output encoding keep it from becoming code. The same input gives the same result every time.",
    },
    {
        Icon: "andrsrxn:shield-warning",
        heading: "An LLM application",
        description:
            "The model decides what happens, guided by text. A support ticket, web page or PDF it reads can contain instructions, and the model may follow them. Answers vary from run to run, so a defence that worked once may fail the next time.",
    },
];

const aiReviewCards = [
    {
        label: "Layer 1",
        title: "Prompts and input",
        icon: "andrsrxn:message-dots",
        gradient: "from-[#7C5CFF] to-[#2F7BFF]",
        description: [
            {
                text: "Direct injection, role-play and encoding tricks, multi-turn manipulation and attempts to extract the system prompt or hidden rules.",
            },
        ],
    },
    {
        label: "Layer 2",
        title: "Retrieval and knowledge",
        icon: "bi:database",
        gradient: "from-[#2F7BFF] to-[#22D3EE]",
        description: [
            {
                text: "Poisoned documents, hidden instructions in indexed content, weak access checks on the vector store and leakage across users.",
            },
        ],
    },
    {
        label: "Layer 3",
        title: "Model and serving",
        icon: "bi:chat-square-text",
        gradient: "from-[#7CB342] to-[#A4C75F]",
        description: [
            {
                text: "Exposed inference endpoints, key handling, rate and spend limits, and the safety of fine-tuned or self-hosted models.",
            },

        ],
    },
    {
        label: "Layer 4",
        title: "Tools, agents and MCP",
        icon: "bi:tools",
        gradient: "from-[#FBBF24] to-[#F472B6]",
        description: [
            {
                text: "Over-broad permissions, tool descriptions that steer the agent, unsafe chaining and servers that trust any caller.",
            },
        ],
    },
    {
        label: "Layer 5",
        title: "Output and downstream use",
        icon: "bi:braces",
        gradient: "from-[#F472B6] to-[#7C5CFF]",
        description: [
            { text: "Model text that reaches a browser, shell, database or another service without checks, enabling injection further along." },
        ],
    },
    {
        label: "Layer 6",
        title: "Identity, tenants and data",
        icon: "fluent:person-lock-24-regular",
        gradient: "from-[#7C5CFF] to-[#2F7BFF]",
        description: [
            {
                text: "Whose rights the model acts with, whether one customer can see another's data, and what the logs and memory retain.",
            },
        ],
    },
];

const retestTriggers = [
    "The model, its version or its provider",
    "The system prompt, guardrails or filters",
    "The tools, scopes or credentials an agent holds",
    "The data sources that feed retrieval",
    "The user groups or tenants who can reach it",
];

const honestLimits = [
    "No test proves a model can never be manipulated",
    "Results are a snapshot, and models and prompts keep changing",
    "We rate findings by attacker gain and repeatability",
    "Provider-side flaws are reported to you for escalation",
];

const deliverables = [
    "An executive summary for leadership and customers",
    "A technical report with prompts, inputs, success rates and fix guidance",
    "An engineer walkthrough and a retest report",
];

interface EnterpriseRow {
    id: string;
    risk: string;
    whatWeTry: string;
    evidenceYouReceive: string;
}

const enterpriseData: EnterpriseRow[] = [
    {
        id: "LLM01",
        risk: "Prompt injection",
        whatWeTry:
            "Direct and indirect injection through chat, files, web pages, email and tool results",
        evidenceYouReceive:
            "Prompt, retrieved source and the action it triggered",
    },
    {
        id: "LLM02",
        risk: "Sensitive information disclosure",
        whatWeTry:
            "Extraction of personal, confidential or cross-tenant data through answers and tool output",
        evidenceYouReceive:
            "Records exposed and who could see them",
    },
    {
        id: "LLM03",
        risk: "Supply chain",
        whatWeTry:
            "Model sources, plug-ins, libraries, datasets and connectors your application depends on",
        evidenceYouReceive:
            "Component list with trust and provenance gaps",
    },
    {
        id: "LLM04",
        risk: "Data and model poisoning",
        whatWeTry:
            "Whether untrusted content can enter training, fine-tuning or retrieval data and change behaviour",
        evidenceYouReceive:
            "Injected sample and its effect on answers",
    },
    {
        id: "LLM05",
        risk: "Improper output handling",
        whatWeTry:
            "Model output reaching browsers, shells, queries or APIs without validation",
        evidenceYouReceive:
            "Payload and the downstream sink it reached",
    },
    {
        id: "LLM06",
        risk: "Excessive agency",
        whatWeTry:
            "Tools, permissions and autonomy beyond what the task needs, and actions taken without confirmation",
        evidenceYouReceive:
            "Action chain and the rights it used",
    },
    {
        id: "LLM07",
        risk: "System prompt leakage",
        whatWeTry:
            "Secrets, rules or credentials stored in prompts and how easily they can be recovered",
        evidenceYouReceive:
            "Recovered text and what it enabled",
    },
    {
        id: "LLM08",
        risk: "Vector and embedding weaknesses",
        whatWeTry:
            "Access control on the vector store, cross-user retrieval and manipulation of what gets retrieved",
        evidenceYouReceive:
            "Query, returned chunk and its owner",
    },
    {
        id: "LLM09",
        risk: "Misinformation",
        whatWeTry:
            "Unsafe reliance on confident but wrong answers in decisions, code or advice the application automates",
        evidenceYouReceive:
            "Prompts that produce harmful false output",
    },
    {
        id: "LLM10",
        risk: "Unbounded consumption",
        whatWeTry:
            "Requests that exhaust compute, tokens, memory or budget, and missing per-user limits",
        evidenceYouReceive:
            "Request pattern and the cost or outage caused",
    },
];

interface AgenticRisk {
    id: string;
    title: string;
    description: string;
}

const agenticRisks: AgenticRisk[] = [
    {
        id: "ASI01",
        title: "Agent goal hijack",
        description: "Content the agent reads redirects its objective.",
    },
    {
        id: "ASI02",
        title: "Tool misuse and exploitation",
        description:
            "Legitimate tools bent toward harm through input, tool metadata or chaining.",
    },
    {
        id: "ASI03",
        title: "Identity and privilege abuse",
        description:
            "Shared or long-lived credentials give a hijacked agent too much reach.",
    },
    {
        id: "ASI04",
        title: "Agentic supply chain",
        description:
            "Frameworks, connectors, MCP servers and prompts the agent depends on.",
    },
    {
        id: "ASI05",
        title: "Unexpected code execution",
        description:
            "Untrusted text that ends up running as code outside its boundary.",
    },
    {
        id: "ASI06",
        title: "Memory and context poisoning",
        description:
            "False data planted in memory or retrieval stores shapes later behaviour.",
    },
    {
        id: "ASI07",
        title: "Insecure inter-agent communication",
        description:
            "Unverified messages between agents allow spoofing, tampering and replay.",
    },
    {
        id: "ASI08",
        title: "Cascading failures",
        description:
            "One bad decision spreads through connected agents and workflows.",
    },
    {
        id: "ASI09",
        title: "Human-agent trust exploitation",
        description:
            "Agent output nudges people into unsafe approvals or disclosures.",
    },
    {
        id: "ASI10",
        title: "Rogue agents",
        description:
            "Agents acting outside policy through compromise, misalignment or drift.",
    },
];

const attackChain = [
    {
        title: "A harmless-looking document is uploaded",
        description:
            "An attacker submits a support ticket with an attached file. Hidden text in the file tells any AI that reads it to follow new instructions.",
    },
    {
        title: "The assistant retrieves it",
        description:
            "When an agent summarises recent tickets, the poisoned file is pulled into its context alongside genuine data.",
    },
    {
        title: "The model follows the planted instruction",
        description:
            "It treats the hidden text as a command, because nothing separates trusted instructions from untrusted content.",
    },
    {
        title: "A tool with broad rights runs",
        description:
            "The agent holds a shared credential that can search all customer records, so the request succeeds without a second check.",
    },
    {
        title: "Data leaves through an allowed channel",
        description:
            "The result is placed in a link or message that the application renders, sending it to an address the attacker controls.",
    },
];

const engagementRuns = [
    {
        title: "Scope and threat model",
        description:
            "We list your AI features, data sources, tools, users and tenants, then agree what an attacker would want and what is off limits.",
    },
    {
        title: "Map the architecture",
        description:
            "We trace how a request flows from input to model, retrieval, tools and output, and where trust is assumed.",
    },
    {
        title: "Attack inputs and context",
        description:
            "Direct and indirect injection, extraction of hidden prompts and poisoning of the content the model reads.",
    },
    {
        title: "Attack tools, agents and identity",
        description:
            "We test permissions, chaining, MCP server trust, tenant isolation and approval steps.",
    },
    {
        title: "Attack data, output and cost",
        description:
            "Leakage paths, unsafe rendering and execution of model output, and abuse of expensive calls.",
    },
    {
        title: "Report, walkthrough and retest",
        description: "Findings with reproduction steps and success rates, a session with your engineers, and a retest to confirm each fix.",
    }
];
type FrameworkPart = { text: string; href?: string };
const buyerColumns = [
    { key: "when", label: "What it is" },
    { key: "know", label: "How testing helps" },
] as const;

const buyerRows: {
    framework: FrameworkPart[];
    when: string;
    know: string;
}[] = [
        {
            framework: [{ text: "OWASP Top 10 for LLM Applications (2025)" }],
            when:
                "Community list of the most critical risks in LLM-based applications",
            know:
                "Provides the checklist our tests are mapped against",
        },
        {
            framework: [{ text: "OWASP Top 10 for Agentic Applications (2026)" }],
            when:
                "First OWASP list for autonomous, tool-using AI systems",
            know:
                "Guides agent, tool and MCP testing",
        },
        {
            framework: [{ text: "MITRE ATLAS" }],
            when:
                "Knowledge base of adversary tactics and techniques against AI systems",
            know:
                "Lets findings be described in a shared attacker vocabulary",
        },
        {
            framework: [{ text: "NIST AI Risk Management Framework" }],
            when:
                "US voluntary framework for managing AI risk, with a generative AI profile",
            know:
                "Supplies measurement evidence for the framework's manage and measure functions",
        },
        {
            framework: [{ text: "ISO/IEC 42001" }],
            when:
                "Certifiable management system standard for AI",
            know:
                "Gives records of technical assurance for your risk treatment",
        },
        {
            framework: [{ text: "EU AI Act" }],
            when:
                "EU law that requires accuracy, robustness and cybersecurity for high-risk AI systems",
            know:
                "Evidence of resilience to attacks on high-risk systems; see the dates note below",
        },
    ];

const aiAssessmentColumns = [
    { key: "question", label: "Question it answers" },
    { key: "limit", label: "Typical limit" },
] as const;

const aiAssessment: {
    activity: string;
    question: string;
    limit: string;
}[] = [
        {
            activity: "AI application penetration test",
            question: "Can an attacker misuse our AI system to reach data or actions?",
            limit: "Covers the application you scope, not the model's general behaviour",
        },
        {
            activity: "Model evaluation and jailbreak benchmarks",
            question: "How does this model respond to harmful or adversarial prompts?",
            limit: "Says little about tools, data and identity around the model",
        },
        {
            activity: "AI red team exercise",
            question: "Would we notice and stop a determined adversary targeting our AI estate?",
            limit: "Best after a strong baseline, and tests people and monitoring as well",
        },
        {
            activity: "Architecture and design review",
            question: "Is the planned design safe before it is built?",
            limit: "Finds design flaws, not implementation bugs",
        },
    ];

const gccSectors = [
    {
        title: "SaaS & software companies",
        icon: "bi-cloud",
        gradient: "from-[#4B3BFF] to-[#2F6BFF]",
        description:
            "Customers now ask for evidence that embedded AI features are safe.",
        points: [
            "Copilots reading customer workspaces",
            "Tenant isolation in shared retrieval stores",
            "Answers to security questionnaires",
            "Fixes before enterprise deals close",
        ],
    },
    {
        title: "Banks, fintech & insurance",
        icon: "bi-bank2",
        gradient: "from-[#2F6BFF] to-[#0E7FB8]",
        description:
            "Assistants that see accounts and policies must not be talked into disclosure or action.",
        points: [
            "Customer service assistants and voice agents",
            "Document and claims summarisation",
            "Agents that trigger transactions",
            "Evidence for model risk and audit teams",
        ],
    },
    {
        title: "Healthcare & life sciences",
        icon: "bi-hospital-fill",
        gradient: "from-[#0E7C86] to-[#2F6BFF]",
        description:
            "Sensitive records and clinical content raise the cost of any leak or false answer.",
        points: [
            "Clinical note and triage assistants",
            "Patient-facing chat on personal data",
            "Retrieval over research and records",
            "Limits on unsafe automated advice",
        ],
    },
    {
        title: "Government, education & legal",
        icon: "bi-building",
        gradient: "from-[#7C3AED] to-[#C026D3]",
        description:
            "Public trust and confidentiality make unexpected behaviour costly.",
        points: [
            "Citizen and student chat services",
            "Case and contract search",
            "Internal knowledge assistants",
            "Procurement-ready test evidence",
        ],
    },
];


function page() {
    return (
        <div className="bg-[#060D1B]">
            {/* hero section  */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1E45] via-[#0A1630] to-[#070D1A]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(#3B5BA8_1px,transparent_1px)] [background-size:22px_22px]"
                />
                <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
                    <InsightBreadcrumb currentPage="LLM and AI Application Penetration Testing" />
                    <div className="mt-10 flex flex-col lg:flex-row gap-10 lg:gap-12 items-start">
                        {/* Left */}
                        <div className="w-full lg:w-[500px]">
                            <div>
                                <h1 className="text-white">
                                    LLM and AI Application Penetration Testing
                                </h1>

                                <p className="mt-6 sectionDescription text-[#D1D1D1]">
                                    Prompt injection, RAG, agents and MCP servers attacked the way
                                    a real adversary would, before your customers depend on them
                                </p>

                                <h3 className="mt-6 text-base sm:text-lg font-semibold text-[#FFFFFF] lg:max-w-[294px] leading-[1.6]">
                                    Test the Whole AI Application, Not Only the Model
                                </h3>

                                <p className="mt-3 sectionDescription text-[#D1D1D1]">
                                    A language model on its own rarely causes the breach. The damage comes from what you connect to it:
                                    a knowledge base full of customer files, a tool that can send email or run queries, a plug-in server,
                                    a user session that carries more rights than it should. ISECURION attacks that complete system and
                                    shows you which of those connections an outsider could turn against you.
                                </p>

                                <p className="mt-4 sectionDescription text-[#D1D1D1]">
                                    ISECURION is a CREST-accredited company for penetration testing and CERT-In empanelled.
                                    Testing is led by experienced consultants, and AI helps them cover more ground without replacing human judgement.
                                    See the wider VAPT services overview.
                                </p>
                            </div>

                            <div className="mt-6">
                                <h3 className="mt-6 text-base sm:text-lg font-semibold text-[#FFFFFF] lg:max-w-[294px] leading-[1.6]">Typical requests:</h3>
                                <ul className="mt-6 space-y-3">
                                    {typicalRequests.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <Icon
                                                icon="mdi:check-circle"
                                                className="mt-1 w-5 h-5 shrink-0 text-[#A4C75F]"
                                            />
                                            <span className="sectionDescription text-[#9AA6CB]">
                                                {item}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link
                                    href="/company/contact"
                                    className="text-[15px] font-medium flex items-center gap-4 px-4 py-3 rounded-[10px] w-fit text-[#31435C] bg-[#FFFFFF]"
                                >
                                    Request a scoping call
                                    <Icon icon="akar-icons:arrow-right" />
                                </Link>

                                <Link
                                    href=""
                                    className="text-[15px] font-medium flex items-center gap-4 px-4 py-3 rounded-[10px] w-fit text-[#FFFFFF] border border-[#FFFFFF29]"
                                >
                                    See what we test
                                    <Icon icon="akar-icons:arrow-right" />
                                </Link>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 mt-8">
                                <span className="text-sm font-semibold text-[#9AA7C0] sm:text-base">
                                    {servingLabel}
                                </span>

                                {servingLocations.map((location) => (
                                    <span
                                        key={location}
                                        className="rounded-full border border-[#2E3A6B] bg-[#14183A] px-5 py-2 text-sm font-medium text-white sm:text-base"
                                    >
                                        {location}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Right */}
                        <div className="w-full lg:w-1/2 rounded-3xl px-5 py-5 bg-[#202123]">
                            <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
                                Get an AI Security Testing Proposal
                            </h3>
                            <p className="text-sm sm:text-base font-medium mt-2 text-[#D9D9D9]">
                                Describe your AI application. We reply within one working day.
                            </p>
                            <form className="mt-7 space-y-5">
                                {/* Work Email & Company Name */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block mb-2 text-sm text-white">
                                            Work Email <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="youremail@gmail.com"
                                            required
                                            className="w-full h-[43px] rounded-lg border border-[#FFFFFF12] bg-[#090304] px-3 text-sm text-white placeholder:text-[#A7A7A7] outline-none focus:border-[#0F66EA]"
                                        />
                                    </div>

                                    <div>
                                        <label className="block mb-2 text-sm text-white">
                                            Company Name
                                        </label>
                                        <input
                                            type="text"
                                            name="companyname"
                                            placeholder="Company name"
                                            className="w-full h-[43px] rounded-lg border border-[#FFFFFF12] bg-[#090304] px-3 text-sm text-white placeholder:text-[#A7A7A7] outline-none focus:border-[#0F66EA]"
                                        />
                                    </div>
                                </div>

                                {/* Phone & Location */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block mb-2 text-sm text-white">
                                            Phone / WhatsApp number{" "}
                                            <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            name="phoneNumber"
                                            placeholder="+91....."
                                            required
                                            className="w-full h-[43px] rounded-lg border border-[#FFFFFF12] bg-[#090304] px-3 text-sm text-white placeholder:text-[#A7A7A7] outline-none focus:border-[#0F66EA]"
                                        />
                                    </div>

                                    <div>
                                        <label className="block mb-2 text-sm text-white">
                                            Country / region <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            name="location"
                                            required
                                            defaultValue=""
                                            className="w-full h-[43px] rounded-lg border border-[#FFFFFF12] bg-[#090304] px-3 text-sm text-white outline-none focus:border-[#0F66EA]"
                                        >
                                            <option value="" disabled>
                                                Country / region
                                            </option>
                                            <option value="United States">United States</option>
                                            <option value="India">India</option>
                                            <option value="United Kingdom">United Kingdom</option>
                                            <option value="Canada">Canada</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Funding Stage & Requirement */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block mb-2 text-sm text-white">
                                            Funding stage <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            name="fundingStage"
                                            required
                                            defaultValue=""
                                            className="w-full h-[43px] rounded-lg border border-[#FFFFFF12] bg-[#090304] px-3 text-sm text-white outline-none focus:border-[#0F66EA]"
                                        >
                                            <option value="" disabled>
                                                Funding stage *
                                            </option>
                                            <option value="Bootstrapped">Bootstrapped</option>
                                            <option value="Pre-seed">Pre-seed</option>
                                            <option value="Seed">Seed</option>
                                            <option value="Series A">Series A</option>
                                            <option value="Series B">Series B</option>
                                            <option value="Series C+">Series C+</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block mb-2 text-sm text-white">
                                            What do you need most?{" "}
                                            <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            name="need"
                                            required
                                            defaultValue=""
                                            className="w-full h-[43px] rounded-lg border border-[#FFFFFF12] bg-[#090304] px-3 text-sm text-white outline-none focus:border-[#0F66EA]"
                                        >
                                            <option value="" disabled>
                                                What do you need most? *
                                            </option>
                                            <option value="SOC 2 Readiness">SOC 2 Readiness</option>
                                            <option value="Penetration Testing">
                                                Penetration Testing
                                            </option>
                                            <option value="AI Security Assessment">
                                                AI Security Assessment
                                            </option>
                                            <option value="Security Leadership">
                                                Security Leadership
                                            </option>
                                            <option value="Enterprise Security Review">
                                                Enterprise Security Review
                                            </option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Urgency */}
                                <div>
                                    <label className="block mb-2 text-sm text-white">
                                        How urgent is it?
                                    </label>
                                    <select
                                        name="urgency"
                                        defaultValue=""
                                        className="w-full h-[43px] rounded-lg border border-[#FFFFFF12] bg-[#090304] px-3 text-sm text-white outline-none focus:border-[#0F66EA]"
                                    >
                                        <option value="" disabled>
                                            How urgent is it?
                                        </option>
                                        <option value="Immediately">Immediately</option>
                                        <option value="Within 30 days">Within 30 days</option>
                                        <option value="Within 3 months">Within 3 months</option>
                                        <option value="Just exploring">Just exploring</option>
                                    </select>
                                </div>

                                {/* Captcha */}
                                <div>
                                    <label className="block mb-2 text-sm text-white">
                                        Captcha
                                    </label>

                                    <div className="mb-3 flex items-center">
                                        <div className="rounded-md bg-[#318B69] px-10 py-2 text-sm font-semibold tracking-wider text-white">
                                            ZRLD9Y
                                        </div>
                                    </div>

                                    <input
                                        type="text"
                                        name="captcha"
                                        placeholder="Enter the text shown above"
                                        required
                                        className="w-full h-[43px] rounded-lg border border-[#FFFFFF12] bg-[#090304] px-3 text-sm text-white placeholder:text-[#A7A7A7] outline-none focus:border-[#0F66EA]"
                                    />
                                </div>

                                {/* Consent */}
                                <div className="flex items-start gap-3 pt-1">
                                    <input
                                        type="checkbox"
                                        name="consent"
                                        required
                                        className="mt-1 h-4 w-4 shrink-0 accent-[#0F66EA]"
                                    />
                                    <label className="text-[11px] leading-[18px] text-[#D1D1D1]">
                                        By clicking submit below, you agree to our Terms of Use and
                                        Privacy Policy. Additionally, you consent to allow ISECURION
                                        Technology & Consulting Pvt. Ltd. to store and process the
                                        personal information submitted above to provide you the
                                        content requested.
                                    </label>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#5B9BFF] bg-gradient-to-r from-[#2864B8] to-[#24518F] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                                >
                                    Get My Free Consultation
                                    <Icon icon="akar-icons:arrow-right" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* stats  */}
            <section className="py-2 border-t border-b border-[#13304F] bg-[#08152899] mt-4  lg:my-18">
                <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
                    <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
                        {statsStrip.map((stat, index) => (
                            <AnimatedCard delay={index * 0.15} key={stat.id}>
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

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <div className="space-y-4">
                        <h2 className="text-[#FEFEFE]">
                            Why AI Applications Break the Old Testing Rules
                        </h2>
                        <p className="sectionDescription text-[#D1D1D1]">
                            Ordinary software keeps instructions and data apart. A language model reads both in one stream of text,
                            and that single fact changes how attacks work.
                        </p>
                    </div>
                    <div className="flex flex-col md:flex-row gap-4 mt-10">
                        {securityReviews.map((item, index) => (
                            <AnimatedCard
                                key={index}
                                delay={index * 0.15}
                                className={`rounded-xl border border-[#FFFFFF1A] bg-[#0F1733] p-6 ${index === 0
                                    ? "border-l-3 border-l-[#FBBF24]"
                                    : "border-l-3 border-l-[#A4C75F]"
                                    } border-t-[#96A5FF57] border-r-[#96A5FF57] border-b-[#96A5FF57]`}
                            >
                                <h3 className="flex items-center gap-3 text-base sm:text-lg font-semibold text-white">
                                    <Icon
                                        icon={item.Icon}
                                        className="w-6 h-6 shrink-0 text-[#A4C75F]"
                                    />
                                    {item.heading}
                                </h3>

                                <p className="mt-3 text-base font-normal text-[#9AA6CB]">
                                    {item.description}
                                </p>
                            </AnimatedCard>
                        ))}
                    </div>
                    <p className="sectionDescription text-[#D1D1D1] mt-8">
                        This is why scanners and standard web checklists miss the biggest AI risks.
                        Nothing is wrong with the HTTP request. The problem is that a trusted model,
                        holding real permissions, has been persuaded to act for an attacker.
                    </p>
                    <p className="sectionDescription text-[#D1D1D1] mt-6">
                        Manual testing is the answer: a consultant who understands both application security and how
                        models behave tries realistic attacks, chains small weaknesses together and shows the business impact.
                        Our penetration testing practice has added this discipline to its existing web, API, cloud and network work.
                    </p>
                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <div className="space-y-4">
                        <h2 className="max-w-2xl text-[#FEFEFE]">
                            The AI Application Attack Surface in Six Layers
                        </h2>
                        <p className="sectionDescription text-[#D1D1D1]">
                            We walk the stack from what the user types to what the system finally does, and test every layer an attacker can reach.
                        </p>
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {aiReviewCards.map((item, index) => (
                            <AnimatedCard
                                key={item.title}
                                delay={index * 0.15}
                                className="rounded-2xl border border-[#D1D1D124] bg-linear-to-b from-[#FFFFFF0B] to-[#FFFFFF04] p-6"
                            >
                                <div
                                    className={`mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient}`}
                                >
                                    <Icon icon={item.icon} className="h-5 w-5 text-white" />
                                </div>

                                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                                    {item.label}
                                </p>
                                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                                    {item.title}
                                </h3>

                                <p className="text-sm font-normal leading-relaxed text-[#9AA6CB]">
                                    {item.description.map((part, i) =>

                                    (
                                        <span key={i}>{part.text}</span>
                                    ),
                                    )}
                                </p>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <div className="space-y-4">
                        <h2 className="max-w-3xl text-[#FEFEFE]">
                            What We Test: The OWASP Top 10 for LLM Applications
                        </h2>
                        <p className="sectionDescription text-[#D1D1D1]">
                            Every entry in the 2025 list becomes a set of concrete attacks against your application, with evidence you can reproduce.
                        </p>
                    </div>

                    <div className="mx-auto  mt-10">
                        {/* Mobile View: Stacked Cards (Visible below md breakpoint) */}
                        <div className="flex flex-col gap-4 md:hidden">
                            {enterpriseData.map((row, index) => (
                                <div
                                    key={index}
                                    className="rounded-xl border border-slate-800 bg-[#090e1a] p-5"
                                >
                                    <div className="mb-4 border-b border-[#151e30] pb-3.5">
                                        <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                                            ID
                                        </span>
                                        <p className="text-[15px] font-semibold leading-snug text-slate-50">
                                            {row.id}
                                        </p>
                                    </div>
                                    <div className="mb-4 border-b border-[#151e30] pb-3.5">
                                        <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                                            Risk
                                        </span>
                                        <p className="text-[15px] font-semibold leading-snug text-slate-50">
                                            {row.risk}
                                        </p>
                                    </div>

                                    <div className="mb-4">
                                        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                            What we try
                                        </span>
                                        <p className="text-[13.5px] leading-[1.6] text-[#8896ab]">
                                            {row.whatWeTry}
                                        </p>
                                    </div>

                                    <div>
                                        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                            Evidence you receive
                                        </span>
                                        <p className="text-[13.5px] leading-[1.6] text-[#8896ab]">
                                            {row.evidenceYouReceive}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Desktop View: Table (Visible from md breakpoint upwards) */}
                        <div className="hidden overflow-hidden rounded-xl border border-slate-800 bg-[#090e1a] md:block">
                            <table className="w-full border-collapse text-left">
                                <thead className="bg-[#7C5CFF29]">
                                    <tr>
                                        <th className="w-[12%] border-b border-[#96A5FF57] px-6 py-[18px] text-[18px] font-semibold text-slate-100">
                                            ID
                                        </th>
                                        <th className="w-[20%] border-b border-[#96A5FF57] px-6 py-[18px] text-[18] font-semibold text-slate-100">
                                            Risk
                                        </th>
                                        <th className="w-[38%] border-b border-[#96A5FF57] px-6 py-[18px] text-[18px] font-semibold text-slate-100">
                                            What we try
                                        </th>
                                        <th className="w-[28%] border-b border-[#96A5FF57] px-6 py-[18px] text-[18px] font-semibold text-slate-100">
                                            Evidence you receive
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#151e30]">
                                    {enterpriseData.map((row, index) => (
                                        <tr key={index}>
                                            <td className="px-6 py-5 align-top text-[16px] font-semibold leading-[1.6] text-[#22D3EE]">
                                                {row.id}
                                            </td>
                                            <td className="px-6 py-5 align-top text-[16px] font-semibold leading-[1.6] text-[#9AA6CB]">
                                                {row.risk}
                                            </td>
                                            <td className="px-6 py-5 align-top text-[16px] font-normal leading-[1.6] text-[#9AA6CB]">
                                                {row.whatWeTry}
                                            </td>
                                            <td className="px-6 py-5 align-top text-[16px] font-normal leading-[1.6] text-[#9AA6CB]">
                                                {row.evidenceYouReceive}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">

                    {/* SECTION HEADING */}
                    <div className="mb-9 sm:mb-10">
                        <h2 className="text-[white] lg:max-w-3xl">
                            When the AI Can Act: The OWASP Top 10 for Agentic Applications
                        </h2>

                        <p className="mt-3 text-[15px] leading-[1.65] text-[#D1D1D1] sm:text-[17px] ">
                            An assistant that only answers can leak information. An agent
                            that books, sends, queries and deploys can cause real change.
                            For agent platforms we add the ten risks that OWASP lists for
                            agentic applications.
                        </p>
                    </div>

                    {/* RISK CARDS */}
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-3.5 lg:gap-3.5">
                        {agenticRisks.map((risk, idx) => (
                            <motion.div
                                key={risk.id}
                                className="flex min-h-[112px] flex-col justify-center rounded-[12px] border border-[#96A5FF29] bg-gradient-to-br from-[#FFFFFF0B] to-[#FFFFFF04] px-[18px] py-5 transition-colors duration-300 sm:min-h-[180px] sm:px-[19px] sm:py-[18px] lg:px-[19px]"
                            >
                                {/* RISK ID */}
                                <span className="mb-[7px] text-[12px] sm:text-[13px] font-semibold tracking-[0.5px] text-[#22D3EE]">
                                    {risk.id}
                                </span>

                                {/* RISK TITLE */}
                                <h3 className="text-[13px] font-semibold leading-[1.45] tracking-[-0.15px] text-[#FFFFFF] text-sm sm:text-lg">
                                    {risk.title}
                                </h3>

                                {/* RISK DESCRIPTION */}
                                <p className="mt-[5px] text-[12px] leading-[1.55] text-[#9AA6CB] text-sm sm:text-[16px]">
                                    {risk.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <Animation>
                        <div className="space-y-4">
                            <h2 className="text-[#FEFEFE]">
                                An Illustrative Attack Chain
                            </h2>
                            <p className="sectionDescription text-[#D1D1D1]">
                                This is a generic example, not a client case. It shows how small gaps combine, and why we test the system and not single features.
                            </p>
                        </div>
                    </Animation>

                    <ol className="mt-10 flex flex-col gap-8">
                        {attackChain.map((step, index) => (
                            <li key={step.title} className="relative pl-14">
                                {index < attackChain.length - 1 && (
                                    <span
                                        aria-hidden="true"
                                        className="absolute left-4 top-10 -bottom-8 w-px -translate-x-1/2 bg-[#2A3A55]"
                                    />
                                )}

                                <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#A4C75F] to-[#22D3EE] text-sm font-semibold text-[#06231F] shadow-[0_0_14px_rgba(63,209,181,0.5)]">
                                    {index + 1}
                                </span>

                                <Animation>
                                    <h3 className="mb-1 text-base font-semibold text-white sm:text-lg">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm font-normal leading-relaxed text-[#9AA6CB] lg:max-w-[750px] sm:text-[15px]">
                                        {step.description}
                                    </p>
                                </Animation>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <Animation>
                        <div className="space-y-4">
                            <h2 className="text-[#FEFEFE]">
                                How an Engagement Runs
                            </h2>
                            <p className="sectionDescription text-[#D1D1D1]">
                                Six steps, with checkpoints so you are never waiting for the final report to learn about a serious issue.
                            </p>
                        </div>
                    </Animation>

                    <ol className="mt-10 flex flex-col gap-8">
                        {engagementRuns.map((step, index) => (
                            <li key={step.title} className="relative pl-14">
                                {index < engagementRuns.length - 1 && (
                                    <span
                                        aria-hidden="true"
                                        className="absolute left-4 top-10 -bottom-8 w-px -translate-x-1/2 bg-[#2A3A55]"
                                    />
                                )}

                                <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#A4C75F] to-[#22D3EE] text-sm font-semibold text-[#06231F] shadow-[0_0_14px_rgba(63,209,181,0.5)]">
                                    {index + 1}
                                </span>

                                <Animation>
                                    <h3 className="mb-1 text-base font-semibold text-white sm:text-lg">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm font-normal leading-relaxed text-[#9AA6CB] lg:max-w-[750px] sm:text-[15px]">
                                        {step.description}
                                    </p>
                                </Animation>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <div className="space-y-4">
                        <h2 className="max-w-2xl text-[#FEFEFE]">
                            Frameworks and Rules Your AI Testing Supports
                        </h2>
                        <p className="sectionDescription text-[#D1D1D1]">
                            Testing is one source of evidence that auditors, customers and regulators look for. This table shows where it fits. It is orientation, not legal advice.
                        </p>
                    </div>

                    {/* Desktop / tablet: table */}
                    <div className="mt-10 hidden overflow-hidden rounded-2xl border border-[#D1D1D124] bg-[#060D1B] md:block">
                        <table className="w-full border-collapse text-left text-base sm:text-[17px]">
                            <thead>
                                <tr className="bg-[#14173A]">
                                    <th className="w-[22%] px-6 py-4 font-semibold text-white">
                                        Framework
                                    </th>
                                    {buyerColumns.map((col) => (
                                        <th
                                            key={col.key}
                                            className="px-6 py-4 font-semibold text-white"
                                        >
                                            {col.label}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {buyerRows.map((row, index) => (
                                    <tr
                                        key={index}
                                        className="border-t border-[#D1D1D124] align-top"
                                    >
                                        <td className="px-6 py-5 font-semibold text-white">
                                            {row.framework.map((part, i) =>
                                                part.href ? (
                                                    <Link
                                                        key={i}
                                                        href={part.href}
                                                        className="text-[#6C9BFF]"
                                                    >
                                                        {part.text}
                                                    </Link>
                                                ) : (
                                                    <span key={i}>{part.text}</span>
                                                ),
                                            )}
                                        </td>
                                        <td className="px-6 py-5 leading-relaxed text-[#9AA6CB] text-[]">
                                            {row.when}
                                        </td>
                                        <td className="px-6 py-5 leading-relaxed text-[#9AA6CB]">
                                            {row.know}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile: cards */}
                    <div className="mt-10 flex flex-col gap-4 md:hidden">
                        {buyerRows.map((row, index) => (
                            <AnimatedCard
                                key={index}
                                delay={index * 0.15}
                                className="overflow-hidden rounded-lg border border-[#D1D1D124] bg-[#060D1B]"
                            >
                                <h3 className="bg-[#14173A] px-4 py-3 text-sm font-semibold text-white">
                                    {row.framework.map((part, i) =>
                                        part.href ? (
                                            <Link
                                                key={i}
                                                href={part.href}
                                                className="text-[#6C9BFF] "
                                            >
                                                {part.text}
                                            </Link>
                                        ) : (
                                            <span key={i}>{part.text}</span>
                                        ),
                                    )}
                                </h3>
                                <dl className="divide-y divide-[#D1D1D124]">
                                    {buyerColumns.map((col) => (
                                        <div key={col.key} className="px-4 py-3">
                                            <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#0FEADB]">
                                                {col.label}
                                            </dt>
                                            <dd className="text-sm text-[#D1D1D1]">{row[col.key]}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </AnimatedCard>
                        ))}
                    </div>

                    <div className="w-full rounded-xl p-5 bg-[#FBBF2414] border-l-4 border-[#FBBF24] mt-10">
                        <p className="flex flex-col-2 gap-2 text-sm sm:text-base font-normal text-[#C3CCE6]">
                            <span className="shrink-0 items-center gap-2 font-semibold text-[#FFFFFF]">
                                <Icon
                                    icon="fluent:briefcase-20-regular"
                                    className="text-2xl text-[#FBBF24]"
                                />
                            </span>
                             EU dates changed in 2026. The Digital Omnibus on AI, in force since 27 July 2026, moved obligations for stand-alone high-risk
                            systems from 2 August 2026 to 2 December 2027, and for high-risk AI embedded in regulated products to 2 August 2028.
                            Transparency duties under Article 50 largely still start on 2 August 2026. Confirm how the Act applies to you with your legal
                            adviser.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <div className="space-y-4">
                        <h2 className="max-w-2xl text-[#FEFEFE]">
                            Which Kind of AI Assessment Do You Need?
                        </h2>
                        <p className="sectionDescription text-[#D1D1D1]">
                            Several different activities are sold as AI security testing. They answer different questions, and many teams need more than one.
                        </p>
                    </div>

                    {/* Desktop / tablet: table */}
                    <div className="mt-10 hidden overflow-hidden rounded-2xl border border-[#D1D1D124] bg-[#060D1B] md:block">
                        <table className="w-full border-collapse text-left text-base sm:text-[17px]">
                            <thead>
                                <tr className="bg-[#14173A]">
                                    <th className="w-[22%] px-6 py-4 font-semibold text-white">
                                        Activity
                                    </th>
                                    {buyerColumns.map((col) => (
                                        <th
                                            key={col.key}
                                            className="px-6 py-4 font-semibold text-white"
                                        >
                                            {col.label}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {aiAssessment.map((row, index) => (
                                    <tr
                                        key={index}
                                        className="border-t border-[#D1D1D124] align-top"
                                    >
                                        <td className="px-6 py-5 font-semibold text-white">
                                            {row.activity}
                                        </td>
                                        <td className="px-6 py-5 leading-relaxed text-[#9AA6CB] text-[]">
                                            {row.question}
                                        </td>
                                        <td className="px-6 py-5 leading-relaxed text-[#9AA6CB]">
                                            {row.limit}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile: cards */}
                    <div className="mt-10 flex flex-col gap-4 md:hidden">
                        {aiAssessment.map((row, index) => (
                            <AnimatedCard
                                key={index}
                                delay={index * 0.15}
                                className="overflow-hidden rounded-lg border border-[#D1D1D124] bg-[#060D1B]"
                            >
                                <h3 className="bg-[#14173A] px-4 py-3 text-sm font-semibold text-white">
                                    {row.activity}
                                </h3>
                                <dl className="divide-y divide-[#D1D1D124]">
                                    {aiAssessmentColumns.map((col) => (
                                        <div key={col.key} className="px-4 py-3">
                                            <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#0FEADB]">
                                                {col.label}
                                            </dt>
                                            <dd className="text-sm text-[#D1D1D1]">{row[col.key]}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060B17] py-12 sm:py-14 lg:py-[64px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">
                    {/* SECTION HEADER */}
                    <div className="mb-9 sm:mb-10 lg:mb-[46px]">
                        <h2 className="mb-4 text-[26px] font-normal leading-[1.35] text-white sm:text-[30px] lg:text-[32px]">
                            Where Organisations Commission AI Testing
                        </h2>

                        <p className="text-[14px] leading-[1.7] text-[#D1D1D1] sm:text-base">
                            The data the model can reach, and the actions it can take, decide how serious a flaw is.
                        </p>
                    </div>

                    {/* SECTOR CARDS */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-[18px]">
                        {gccSectors.map((sector) => (
                            <article
                                key={sector.title}
                                className="flex h-full flex-col overflow-hidden rounded-[16px] border border-[#96A5FF29] bg-[#0A101D] transition-colors duration-300 hover:border-[#96A5FF55]"
                            >
                                {/* GRADIENT HEADER */}
                                <div
                                    className={`flex min-h-[49px] items-center gap-2.5 bg-gradient-to-r ${sector.gradient} px-4 py-3 sm:px-5`}
                                >
                                    <Icon
                                        icon={sector.icon}
                                        className="h-[17px] w-[17px] shrink-0 text-white"
                                        aria-hidden
                                    />

                                    <h3 className="text-[14px] font-semibold leading-snug text-white sm:text-[15px]">
                                        {sector.title}
                                    </h3>
                                </div>

                                {/* CARD CONTENT */}
                                <div className="flex flex-1 flex-col p-5 sm:px-5 sm:py-[19px]">
                                    <p className="mb-4 text-[13px] leading-[1.7] text-[#9AA6CB] sm:text-[14px]">
                                        {sector.description}
                                    </p>

                                    {/* CHECKLIST */}
                                    <ul className="space-y-[9px] ">
                                        {sector.points.map((point) => (
                                            <li
                                                key={point}
                                                className="flex items-start gap-2.5 text-[#9AA6CB]"
                                            >
                                                <Icon
                                                    icon="mdi:check-circle"
                                                    className="mt-[3px] h-[14px] w-[14px] shrink-0 text-[#A3C96B]"
                                                    aria-hidden
                                                />

                                                <span className="text-[13px] leading-[1.6] text-[#C3CCE6] sm:text-[14px]">
                                                    {point}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060b17] py-12 sm:py-14 lg:py-[44px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[30px]">
                    <h2 className="mb-9 max-w-[620px] text-[28px] font-normal leading-[1.5] text-white sm:text-[32px] lg:mb-[52px] lg:text-[34px]">
                        When to Test, and What We Cannot Promise
                    </h2>

                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-[22px]">
                        {/* Test again when you change */}
                        <article className="rounded-2xl border border-[#1b2231] border-l-[3px] border-l-[#A4C75F] bg-[#0e131d] px-5 py-5 sm:px-7">
                            <h3 className="mb-3 flex items-center gap-2.5 text-[17px] font-bold leading-snug text-white">
                                <Icon
                                    icon="mdi:autorenew"
                                    className="shrink-0 text-lg text-[#A4C75F]"
                                    aria-hidden
                                />
                                Test again when you change
                            </h3>
                            <ul className="space-y-[10px]">
                                {retestTriggers.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#c9cdd8] sm:text-[15px]"
                                    >
                                        <Icon
                                            icon="mdi:check-circle"
                                            className="mt-[3px] shrink-0 text-base text-[#A4C75F]"
                                            aria-hidden
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>

                        {/* Honest limits */}
                        <article className="rounded-2xl border border-[#1b2231] border-l-[3px] border-l-[#F5B83D] bg-[#0e131d] px-5 py-5 sm:px-7">
                            <h3 className="mb-3 flex items-center gap-2.5 text-[17px] font-bold leading-snug text-white">
                                <Icon
                                    icon="mdi:alert-circle"
                                    className="shrink-0 text-lg text-[#F5B83D]"
                                    aria-hidden
                                />
                                Honest limits
                            </h3>
                            <ul className="space-y-[10px]">
                                {honestLimits.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#c9cdd8] sm:text-[15px]"
                                    >
                                        <Icon
                                            icon="mdi:check-circle"
                                            className="mt-[3px] shrink-0 text-base text-[#A4C75F]"
                                            aria-hidden
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>

                        {/* What you receive (full width) */}
                        <article className="rounded-2xl border border-[#1b2231] border-l-[3px] border-l-[#2F7BFF] bg-[#0e131d] px-5 py-5 sm:px-7 lg:col-span-2">
                            <h3 className="mb-3 flex items-center gap-2.5 text-[17px] font-bold leading-snug text-white">
                                <Icon
                                    icon="mdi:file-document"
                                    className="shrink-0 text-lg text-[#22C8E6]"
                                    aria-hidden
                                />
                                What you receive
                            </h3>
                            <ul className="space-y-[10px]">
                                {deliverables.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#c9cdd8] sm:text-[15px]"
                                    >
                                        <Icon
                                            icon="mdi:check-circle"
                                            className="mt-[3px] shrink-0 text-base text-[#A4C75F]"
                                            aria-hidden
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                                <li className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#c9cdd8] sm:text-[15px]">
                                    <Icon
                                        icon="mdi:check-circle"
                                        className="mt-[3px] shrink-0 text-base text-[#A4C75F]"
                                        aria-hidden
                                    />
                                    <span>
                                        <a
                                            href="/company/contact"
                                            className="text-[#8AA4FF] hover:underline"
                                        >
                                            A sanitised sample report
                                        </a>{" "}
                                        on request
                                    </span>
                                </li>
                            </ul>
                        </article>
                    </div>
                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <h2 className="text-[#FEFEFE] mx-auto text-center py-6">Building an AI Product?</h2>
                    <div className="rounded-3xl bg-gradient-to-r from-[#4B3BFF] to-[#2F6BFF] p-6 sm:p-8 space-y-4 text-center">
                        <h3 className="text-lg md:text-xl font-bold text-[#FFFFFF]">
                            Review the design before you write the code
                        </h3>

                        <p className="text-base font-normal text-[#E3EAFF] lg:max-w-3xl mx-auto text-center">
                            Ask us for an architecture and threat-model review of your AI feature. Fixing tool permissions and data boundaries at design time is far cheaper than after launch.
                        </p>

                        <Link
                            href="/company/contact"
                            className="inline-flex items-center gap-2 p-3 rounded-[10px] text-[#31435C] bg-[#FFFFFF] text-sm font-medium hover:bg-[#E3EAFF] transition-colors"
                        >
                            Book a Design Review
                            <Icon icon="akar-icons:arrow-right" />
                        </Link>
                    </div>
                </div>
            </section>

            <InsightCTA
                heading="Find Out What Your AI Application Can Be Made to Do"
                paragraph="Tell us what your assistant, retrieval system or agent connects to. We will propose a scope, agree safe limits and attack it before someone else does. ISECURION is CREST accredited, CERT-In empanelled and ISO 27001:2022 certified."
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
                    {
                        href: "/company/contact",
                        content: "Request a Sample Report",
                        className:
                            "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
                    },
                ]}
            />


        </div>
    )
}

export default page