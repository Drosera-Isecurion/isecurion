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

interface ContactFormData {
    email: string;
    companyName: string;
    city: string;
    phone: string;
    role: string;
    requirement: string;
    turnstileToken: string;
}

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

    const services = [
        "VAPT & Red Team Engineers",
        "SOC Analysts (L1/L2/L3)",
        "GRC & Compliance Consultants",
        "Cloud & AppSec Engineers",
        "Contract-to-Hire Available",
        "Flexible Ramp Up/Down",
        "Remote, Hybrid & Onsite",
        "Dedicated Engagement Manager",
    ];

    const STATS = [
        {
            value: "500+",
            label: "Global Clients Served",
            color: "text-[#0F66EA]",
        },
        {
            value: "10+",
            label: "Years of Experience",
            color: "text-[#C8912A]",
        },
        {
            value: "12+",
            label: "Skill Domains Covered",
            color: "text-[#3B9E6A]",
        },
        {
            value: "1-2 Wk",
            label: "Rapid Deployment",
            color: "text-[#E24B4A]",
        },
    ];

    const objectives = [
        {
            icon: "uix-solid:verified-user",
            title: "Vetted Talent",
            description:
                "Background-verified, technically screened professionals ready to deploy fast.",
        },
        {
            icon: "tdesign:graphviz",
            title: "Flexible Scaling",
            description:
                "Ramp up or down monthly - no long-term headcount commitment.",
        },
        {
            icon: "icon-park-outline:api-app",
            title: "Direct Integration",
            description:
                "Resources work under your tools, workflows, and reporting lines.",
        },
        {
            icon: "flowbite:lock-time-outline",
            title: "Contract-to-Hire",
            description:
                "Evaluate fit before converting resources to a permanent hire.",
        },
    ];

    const scopeOfWork = [
        {
            Icon: "boxicons:thunder",
            heading: "Sudden Project Surge",
            description:
                "A large VAPT, red team, or audit engagement lands with a tight deadline your in-house team can't absorb alone.",
        },
        {
            Icon: "boxicons:satellite-dish-alt",
            heading: "SOC Coverage Gaps",
            description:
                "You need L1/L2/L3 SOC analysts for round-the-clock monitoring without building a full internal SOC team.",
        },
        {
            Icon: "iconmind:compliance-outline-regular",
            heading: "Compliance Audit Crunch",
            description:
                "An ISO 27001, SOC 2, or RBI audit is approaching and you need GRC consultants fast to close evidence gaps.",
        },
        {
            Icon: "coolicons:puzzle-sharp",
            heading: "Niche Skill Gaps",
            description:
                "Cloud, AppSec, DevSecOps, automotive, or AI security expertise isn't available in-house for a specific initiative.",
        },
        {
            Icon: "akar-icons:wallet",
            heading: "Hiring Freeze / Budget Limits",
            description:
                "You need security expertise without increasing permanent headcount or triggering long hiring approvals.",
        },
        {
            Icon: "boxicons:user-minus",
            heading: "Attrition Backfill",
            description:
                `A key security team member has exited and you need immediate coverage while you run a permanent search.`,
        },
        {
            Icon: "akar-icons:history",
            heading: "Contract-to-Hire Evaluation",
            description:
                "You want to evaluate a resource's real-world fit within your team before committing to a permanent hire.",
        },
        {
            Icon: "gg:sand-clock",
            heading: "Short-Term Regulatory Sprint",
            description:
                "A CERT-In or RBI mandated deadline requires temporary surge capacity to close a compliance sprint on time.",
        },
        {
            Icon: "akar-icons:globe",
            heading: "Global Delivery Support",
            description:
                "You need India-based resources supporting US, EU, or APAC security operations at a cost-efficient delivery model.",
        },
    ];

    const testScenarios = [
        {
            heading: "VAPT Engineers / Penetration Testers",
        },
        {
            heading: "SOC Analysts (L1 / L2 / L3)",
        },
        {
            heading: "GRC & Compliance Consultants",
        },
        {
            heading: "Cloud Security Engineers",
        },
        {
            heading: "Application Security Engineers",
        },
        {
            heading: "DevSecOps Engineers",
        },
        {
            heading: "Incident Response / DFIR Analysts",
        },
        {
            heading: "Red Team Operators",
        },
        {
            heading: "ISO 27001 / SOC 2 Lead Auditors",
        },
        {
            heading: "Data Privacy / DPO Consultants",
        },
        {
            heading: "AI / MCP Security Specialists",
        },
        {
            heading: "Interim vCISO / Security Leads",
        },
    ];

    const statusIcon = {
        ok: { icon: "mdi:check-circle", cls: "text-[#22b07d]" },
        bad: { icon: "mdi:close-circle", cls: "text-[#e5484d]" },
        warn: { icon: "mdi:minus-circle", cls: "text-[#f5a524]" },
    } as const;

    const columns = [
        { icon: "", label: "Resource Augmentation" },
        { icon: "f7:gauge", label: "Full-Time Hire" },
        { icon: "", label: "Full Project Outsourcing" },
    ];

    type Status = "ok" | "bad" | "warn" | null;

    const rows: {
        parameter: string;
        cells: { status: Status; text: string }[];
    }[] = [
            {
                parameter: "Time to Deploy",
                cells: [
                    { status: "ok", text: "1-2 weeks" },
                    { status: "bad", text: "3-6 months (hiring cycle)" },
                    { status: "warn", text: "2-4 weeks (scoping dependent)" },
                ],
            },
            {
                parameter: "Client Control & Direction",
                cells: [
                    { status: "ok", text: "High - resource works under your management" },
                    { status: "ok", text: "Full - direct employee" },
                    { status: "warn", text: "Lower - vendor owns delivery" },
                ],
            },
            {
                parameter: "Cost Structure",
                cells: [
                    { status: "ok", text: "Monthly retainer per resource, flexible" },
                    { status: "bad", text: "Salary, benefits, PF, bonus, ESOP" },
                    { status: "warn", text: "Fixed project fee" },
                ],
            },
            {
                parameter: "Scalability",
                cells: [
                    { status: "ok", text: "Ramp up/down monthly" },
                    { status: "bad", text: "Fixed capacity, hard to resize" },
                    { status: "warn", text: "Bound by contract scope" },
                ],
            },
            {
                parameter: "Risk of Key-Person Dependency",
                cells: [
                    { status: "ok", text: "Low - backed by ISECURION's bench & backups" },
                    { status: "bad", text: "High - attrition risk" },
                    { status: "ok", text: "Low - vendor manages continuity" },
                ],
            },
            {
                parameter: "Skill Breadth Access",
                cells: [
                    { status: "ok", text: "Access ISECURION's full domain bench on demand" },
                    { status: "warn", text: "Limited to individual's expertise" },
                    { status: "ok", text: "Full vendor team expertise" },
                ],
            },
            {
                parameter: "Contract-to-Hire Option",
                cells: [
                    { status: "ok", text: "Available" },
                    { status: "warn", text: "N/A" },
                    { status: "bad", text: "Not applicable" },
                ],
            },
        ];
    const GRID =
        "md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.25fr)_minmax(0,0.9fr)_minmax(0,0.95fr)]";

    const coverage = [
        {
            heading: "Onsite Deployment in India",
            description:
                "ISECURION deploys onsite talent across Bangalore, Mumbai, Delhi NCR, Pune, Hyderabad, and Chennai, backed by our Bengaluru, Kolkata, Ahmedabad, and Noida offices.",
        },
        {
            heading: "Remote & Hybrid Models",
            description:
                "Most engagements run fully remote or hybrid, with secure access, defined working hours aligned to your timezone, and regular check-ins managed by a dedicated engagement lead.",
        },
        {
            heading: "Cost-Efficient Global Delivery",
            description:
                "US, Singapore, UAE, Australian clients tap India-based security talent to extend delivery capacity at significantly lower cost than local hiring, without compromising on certification standards.",
        },
        {
            heading: "Regulated-Sector Awareness",
            description:
                "Resources deployed into BFSI, healthcare, or government-adjacent environments come with awareness of RBI, CERT-In, DPDP, HIPAA, and GDPR handling requirements from day one.",
        },
        {
            heading: "NDA & Contract Governance",
            description:
                "Every resource operates under signed NDAs, MSAs, and confidentiality agreements, with contracts structured to your jurisdiction's requirements - India, US, EU, or GCC.",
        },
        {
            heading: "Seamless Replacement Support",
            description:
                `If a resource isn't the right fit, ISECURION manages replacement from the bench quickly, minimising disruption to your project timeline.`,
        },
    ];

    const engagementLifecycle = [
        {
            number: "01",
            title: "Requirement Scoping",
            description:
                "Understand role, skills, duration, engagement model, and team fit needed for your project.",
        },
        {
            number: "02",
            title: "Shortlisting & Screening",
            description:
                "Technical screening, certification validation, and background verification of bench candidates.",
        },
        {
            number: "03",
            title: "Client Interview & Selection",
            description:
                "You interview shortlisted profiles and select the resource(s) that best fit your team and culture.",
        },
        {
            number: "04",
            title: "Onboarding & Deployment",
            description:
                "Contracts, NDAs, and access provisioning completed; resource begins delivering from day one.",
        },
        {
            number: "05",
            title: "Ongoing Governance",
            description:
                "Regular performance reviews, timesheet reporting, and flexible ramp up/down through the engagement.",
        },
    ];

    const engagementMilestones = [
        {
            number: "01",
            period: "Day 1-2",
            description:
                "Requirement scoping call. Role, skillset, duration, budget band, and engagement model finalised.",
        },
        {
            number: "02",
            period: "Day 3-5",
            description:
                "Shortlist delivered. 2-3 screened, verified profiles shared with CVs and skill summaries.",
        },
        {
            number: "03",
            period: "Week 1-2",
            description:
                "Interview & selection. Client interviews candidates and confirms selection; contracting begins.",
        },
        {
            number: "04",
            period: "★ Week 2",
            description:
                "Deployment milestone. Resource onboarded, access provisioned, and actively contributing to your team.",
        },
        {
            number: "05",
            period: "Ongoing",
            description:
                "Continuous governance. Monthly performance check-ins, timesheet reporting, and flexible scaling as needs change.",
        },
    ];

    const regulatoryCoverage = [
        {
            icon: "lucide:landmark",
            title: "Banks, NBFCs & FinTech",
            description:
                "SOC analysts, GRC consultants, & VAPT engineers for RBI IS audit & CERT-In readiness sprints.",
        },
        {
            icon: "lucide:route",
            title: "IT/ITES Exporters & SaaS",
            description:
                "Application security & cloud security engineers to support ISO 27001 & SOC 2 delivery timelines.",
        },
        {
            icon: "lucide:heart-pulse",
            title: "Healthcare & Health-Tech",
            description:
                "GRC and AppSec resources for HIPAA and DPDP-aligned digital health platform requirements.",
        },
        {
            icon: "lucide:rocket",
            title: "High-Growth Companies",
            description:
                "Single-role augmentation - a part-time VAPT engineer or GRC consultant - scaled as headcount needs grow.",
        },
    ];

    const cards = [
        {
            title: "Without Resource Augmentation",
            topBorder: "border-t-[#EF4444]",
            tile: "bg-[#FFF1F1]",
            icon: "mdi:close-circle",
            iconCls: "text-[#EF4444]",
            items: [
                "Project surges overwhelm a small in-house security team",
                "SOC monitoring gaps during nights, weekends, or attrition",
                "Audit deadlines missed while a permanent hire is sourced",
                "Niche skills (cloud, AppSec, automotive) simply unavailable",
                "3-6 month hiring cycles stall critical security initiatives",
                "High cost and risk of a mis-hire for a short-term need",
                "No flexibility to scale capacity down after peak workload",
                "Key-person risk when a single specialist owns critical work",
                "Global clients unable to access cost-efficient India delivery",
                "Budget locked into fixed headcount regardless of demand",
            ],
        },
        {
            title: "With ISECURION Resource Augmentation",
            topBorder: "border-t-[#10B981]",
            tile: "bg-[#EAFBF3]",
            icon: "mdi:check-circle",
            iconCls: "text-[#10B981]",
            items: [
                "Project surges absorbed with resources deployed in 1-2 weeks",
                "24/7 SOC coverage achieved without a full internal build-out",
                "Audit deadlines met with GRC resources deployed on demand",
                "Access to niche skills across 12+ specialised security domains",
                "Vetted, certified professionals ready from an existing bench",
                "Contract-to-hire option reduces permanent hiring risk",
                "Flexible monthly scaling up or down as workload shifts",
                "Bench-backed continuity removes single key-person dependency",
                "Global clients access cost-efficient, India-based delivery",
                "Budget aligned precisely to actual, month-by-month need",
            ],
        },
    ];
    const whatSetsUsApart = [
        {
            title: "Vetted, Verified Resources",
            description:
                "Background-checked, technically screened professionals matched to your requirement.",
        },
        {
            title: "NDA & MSA Documentation",
            description:
                "Signed confidentiality agreements and master service contracts before deployment.",
        },
        {
            title: "Skill Matrix & Shortlist",
            description:
                "Structured CV shortlist mapped against your role and skill requirements.",
        },
        {
            title: "Dedicated Engagement Manager",
            description:
                "A single point of contact managing performance, escalations, and reporting.",
        },
        {
            title: "Timesheet & Progress Reporting",
            description:
                "Regular reporting on hours, deliverables, and milestone progress.",
        },
        {
            title: "Flexible Ramp Up/Down",
            description:
                "Add or reduce resources monthly as project scope and workload shift.",
        },
        {
            title: "Replacement Support",
            description:
                "Fast replacement from the bench if a resource isn't the right fit.",
        },
        {
            title: "Knowledge Transfer at Exit",
            description:
                "Structured handover documentation when an engagement concludes.",
        },
    ];

    const faqs = [
        {
            question: "What is cybersecurity resource augmentation?",
            answer: "Resource augmentation is an engagement model where ISECURION deploys vetted, certified cybersecurity professionals - VAPT engineers, SOC analysts, GRC consultants, cloud and application security engineers - to work as an extension of your in-house team, on a short-term, long-term, or contract-to-hire basis, without the overhead of a full-time hiring cycle.",
        },
        {
            question: "How is resource augmentation different from outsourcing a full project?",
            answer: "In resource augmentation, the professional works under your management, processes, and tools, integrating directly with your team while ISECURION handles sourcing, vetting, and administration. In a fully outsourced project, ISECURION's own team owns delivery end-to-end against a defined scope and outcome, with less day-to-day client direction.",
        },
        {
            question: "Which roles can ISECURION provide through resource augmentation?",
            answer: "ISECURION provides VAPT engineers and penetration testers, SOC analysts (L1/L2/L3), GRC and compliance consultants, cloud security engineers, application security engineers, DevSecOps engineers, incident response and DFIR analysts, red team operators, ISO 27001 and SOC 2 lead auditors, data privacy and DPO consultants, and interim vCISO leadership.",
        },
        {
            question: "How quickly can ISECURION deploy resources?",
            answer: "ISECURION typically deploys vetted resources within 1-2 weeks of requirement finalisation, drawing from an existing bench of certified professionals. Urgent requirements tied to audit deadlines or project surges are prioritised for faster turnaround.",
        },
        {
            question: "Are ISECURION's resources background verified?",
            answer: "Yes. All resources undergo background verification, technical screening, and certification validation before deployment. NDAs and confidentiality agreements are executed as standard practice for every engagement.",
        },
        {
            question: "Can we hire a resource on a contract-to-hire basis?",
            answer: "Yes. We offer contract-to-hire arrangements that let you evaluate a resource's fit within your team and environment before converting them to a permanent, direct hire, reducing hiring risk.",
        },
        {
            question: "Do augmented resources work remotely, onsite, or hybrid?",
            answer: "All three models are available. Resources can work fully remote, onsite at your India or global office, or in a hybrid arrangement, depending on the nature of the engagement and data sensitivity requirements.",
        },
        {
            question: "What certifications do ISECURION's resources hold?",
            answer: "Depending on role, resources hold certifications including OSCP, CEH, CISSP, CISA, CISM, CCSP, ISO 27001 Lead Auditor/Implementer, and cloud-specific certifications from AWS, Azure, and GCP.",
        },
        {
            question: "Which industries use ISECURION's resource augmentation services?",
            answer: "BFSI, IT/ITES and SaaS companies, healthcare and health-tech, e-commerce, manufacturing and automotive technology firms, and global enterprises seeking cost-efficient, India-based cybersecurity delivery capacity.",
        },
        {
            question: "How is billing structured for resource augmentation?",
            answer: "Billing is typically structured on a monthly retainer per resource, with flexible ramp-up and ramp-down based on project needs. Time-and-material and fixed-term contract models are also available.",
        },
        {
            question: "Which locations does ISECURION provide resource augmentation in?",
            answer: "ISECURION provides resource augmentation across Bangalore, Mumbai, Delhi NCR, Pune, Hyderabad, Chennai, Kolkata, Ahmedabad, Noida, and Gurgaon in India, and globally supports clients in the USA, Singapore, UAE, Europe, and Australia.",
        },
        {
            question: "How can we get started with ISECURION's resource augmentation services?",
            answer: (
                <>
                    Reach out via our{" "}
                    <Link href="/contact-us" className="text-[#0F66EA] underline">
                        Contact Page
                    </Link>
                    , fill the request form at the top of this page, call us at{" "}
                    <a href="tel:+918861201570" className="text-[#0F66EA] font-semibold">
                        +91-88612 01570
                    </a>
                    , or email{" "}
                    <a href="mailto:info@isecurion.com" className="text-[#0F66EA] underline">
                        info@isecurion.com
                    </a>
                    . We will discuss your role requirements, timelines, and engagement model, and share shortlisted profiles within 48-72 hours.
                </>
            ),
        },
    ];


    return (
        <div className="bg-[#060D1B]">
            <section className="relative overflow-hidden py-10 lg:py-20 flex items-center  bg-[#000000]">
                <div className="absolute w-[650px] h-[650px] left-20 rounded-full blur-[200px] pointer-events-none bg-[#7D70F075]"></div>

                <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 px-6 sm:px-10 lg:grid-cols-[1.15fr_1.15fr] lg:gap-10 xl:gap-14">
                    <div className="flex-1">
                        <Animation>
                            <div className="space-y-4 text-center lg:text-left">
                                <p className="text-sm sm:text-base font-semibold text-[#7D70F0] uppercase">
                                    India's Trusted Cybersecurity Staffing Partner
                                </p>
                                <h1
                                    className="text-[#FFFFFF] animate-hero-reveal lg:max-w-[490px]"
                                    style={{ animationDelay: "550px" }}
                                >
                                    Resource Augmentation Services
                                </h1>
                                <p
                                    className="text-base sm:text-[17px] font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] lg:max-w-[500px] animate-hero-reveal"
                                    style={{ animationDelay: "700ms" }}
                                >
                                    ISECURION provides on-demand cybersecurity resource augmentation - vetted, certified VAPT engineers, SOC analysts, GRC consultants,
                                    cloud and application security engineers deployed directly into your team. Scale your security capacity in 1-2 weeks, without a full-time hiring cycle.
                                </p>
                            </div>
                        </Animation>

                        <Animation>
                            <div className="mt-6">
                                <ul className="mx-auto grid w-fit gap-y-2 lg:mx-0">
                                    {services.map((item, index) => (
                                        <AnimatedCard
                                            delay={index * 0.12}
                                            key={index}
                                            className="flex items-center justify-start gap-2 text-left text-sm font-normal text-[#D1D1D1] sm:text-[15px]"
                                        >
                                            <span className="h-[6px] w-[6px] shrink-0 bg-[#7D70F0]" />
                                            <span>{item}</span>
                                        </AnimatedCard>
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
                                        <span>Request Resources </span>
                                        <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                                    </button>
                                </Link>
                                <Link href="#rolesWeProvide">
                                    <button className="flex h-[54px] items-center justify-center gap-2 rounded-[10px] border border-[#FFFFFF29] px-6 py-3.5 text-[15px] font-medium text-[#FFFFFF] cursor-pointer">
                                        <span>View Roles We Provide </span>
                                    </button>
                                </Link>
                            </div>
                        </Animation>
                    </div>

                    {/* right  */}
                    <div className="w-full flex-1 rounded-3xl  px-8 py-10 bg-[#202123]">
                        <div className="space-y-1">
                            <h3 className="text-lg sm:text-[20px] text-[#FFFFFF]">
                                Request Resource Augmentation
                            </h3>
                            <p className="mt-2 text-base sm:text-[16px] text-[#D9D9D9]">
                                India · USA · Singapore · UAE · Europe · Australia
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

                                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                                        >
                                            Phone Number
                                        </label>

                                        <input
                                            id="phone"
                                            name="phone"
                                            type="mobile"
                                            placeholder="Phone Number (for quick callback)"
                                            className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-white outline-none placeholder:text-[#858585] ${errors.email ? "border border-red-500" : ""}`}
                                            {...register("phone")}
                                        />
                                        {errors.phone && (
                                            <p className="text-sm font-normal text-red-500">
                                                {errors.phone.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor=""
                                            className="text-sm font-normal text-[#FEFEFE]"
                                        >
                                            Location{' '} <span className="text-[#E24B4A]">*</span>
                                        </label>
                                        <select
                                            name=""
                                            id=""
                                            className="text-sm font-normal px-3 py-3 py-3 w-full   rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D]"
                                            {...register("city", {
                                                required: "Location is required",
                                            })}
                                        >
                                            <option value="">Select Your Location</option>
                                            <optgroup label="India">
                                                <option>India - Bangalore</option>
                                                <option>India - Mumbai</option>
                                                <option>India - Delhi NCR</option>
                                                <option>India - Pune</option>
                                                <option>India - Hyderabad</option>
                                                <option>India - Chennai</option>
                                                <option>India - Other</option>
                                            </optgroup>
                                            <optgroup label="Global">
                                                <option>USA</option>
                                                <option>UK</option>
                                                <option>Singapore</option>
                                                <option>UAE - Dubai</option>
                                                <option>UAE - Abu Dhabi</option>
                                                <option>Australia</option>
                                                <option>Europe - Other</option>
                                                <option>GCC - Other</option>
                                                <option>Other</option>
                                            </optgroup>

                                        </select>
                                        {errors.city && (
                                            <p className="text-sm font-normal text-red-500">
                                                {errors.city.message}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor=""
                                            className="text-sm font-normal text-[#FEFEFE]"
                                        >
                                            Choose Role Required{' '}
                                        </label>
                                        <select
                                            name=""
                                            id=""
                                            className="mt-2 text-sm font-normal px-3 py-3 py-3 w-full   rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D]"
                                            {...register("role")}
                                        >
                                            <option value="">Choose testing requirement</option>
                                            <option>Baseline DDoS Readiness Assessment</option>
                                            <option>Volumetric (Layer 3/4) Attack Simulation</option>
                                            <option>Layer 7 / Application-Layer Testing</option>
                                            <option>Traffic Engineering / Resilience Validation</option>
                                            <option>Validate Existing DDoS Protection / CDN Setup</option>
                                            <option>Pre-Launch / Pre-Sale-Event Testing</option>
                                            <option>RBI / CERT-In Compliance-Driven Testing</option>
                                            <option>Other / Not Sure</option>
                                        </select>

                                        {errors.role && (
                                            <p className="text-sm font-normal text-red-500">
                                                {errors.role.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                                        >
                                            Brief Requirement (optional)
                                        </label>

                                        <input
                                            id=""
                                            name=""
                                            type="text"
                                            placeholder=""
                                            className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-white outline-none placeholder:text-[#858585] ${errors.email ? "border border-red-500" : ""}`}
                                            {...register("requirement")}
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
                                    <span>{loading ? "Getting" : "Request Resources"}</span>
                                    <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className={`w-full bg-[#060D1B] py-12 sm:py-16 lg:py-[63px]`}>
                <div className="w-full border-y border-[#13304F] bg-[#081528]/60">
                    <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-8 lg:px-6 lg:py-[28px]">
                        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-x-14">
                            {STATS.map((s, i) => (
                                <AnimatedCard delay={i * 0.15} key={s.value} className="min-w-0 lg:pl-0">
                                    <dt
                                        className={`${s.color} mb-2 text-[32px] font-medium leading-[1.1] sm:text-[35px] xl:text-[38px]`}
                                    >
                                        {s.value}
                                    </dt>
                                    <dd className="text-[12px] sm:text-[13px] font-light leading-[1.6] text-[#B1B2B4]">
                                        {s.label}
                                    </dd>
                                </AnimatedCard>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            <section className="relative bg-[#060D1B] pt-16 text-white sm:pt-18 lg:py-20">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    <Animation>
                        <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
                            {/* LEFT COLUMN: OVERVIEW */}
                            <div className="min-w-0">
                                <p className="text-center text-[14px] font-semibold uppercase leading-[18px] tracking-[0.2px] text-[#7D70F0] sm:text-base lg:text-left">
                                    Understanding Resource Augmentation
                                </p>

                                <WordReveal
                                    text="What is Cybersecurity Resource Augmentation?"
                                    className="mx-auto mt-4 max-w-[570px] text-center text-[28px] font-medium leading-[1.3] tracking-[-0.02em] text-white sm:text-[34px] lg:text-left lg:mx-0 lg:text-[36px] xl:text-[40px]"
                                ></WordReveal>

                                <div className="mx-auto mt-[22px] max-w-[525px] space-y-5 text-center text-[15px] font-normal leading-[1.72] text-[#D1D1D1] sm:text-[16px] lg:text-left lg:mx-0 lg:text-[16px] xl:text-[17px]">
                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "700ms" }}
                                        >
                                            Resource augmentation is a flexible staffing model where ISECURION deploys vetted, certified cybersecurity professionals to work directly within your team -
                                            under your management, tools, and processes - for the duration of a project, a peak workload, or an ongoing operational need.
                                        </p>
                                    </Animation>

                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "800ms" }}
                                        >
                                            Unlike a fully outsourced engagement, augmented resources integrate into your existing structure,
                                            giving you direct oversight while ISECURION handles sourcing, technical vetting, background verification,
                                            contracting, and administration.
                                        </p>
                                    </Animation>

                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "900ms" }}
                                        >
                                            Whether you need a single penetration tester for a two-week sprint or a full SOC
                                            team for continuous monitoring, ISECURION's bench of certified security professionals
                                            lets you scale precisely to demand - across India and globally.
                                        </p>
                                    </Animation>
                                </div>
                            </div>

                            {/* RIGHT COLUMN: OBJECTIVES */}
                            <div className="min-w-0">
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

                                                <p className="mt-1 max-w-[340px] text-[13px] leading-relaxed text-[#D1D1D1] sm:text-[14px]">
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

            <section className="relative w-full py-14 overflow-hidden bg-[#060D1B]">
                <Animation>
                    <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
                        <div className=" space-y-3 text-center lg:text-left">
                            <p className="text-sm sm:text-base font-semibold text-[#7D70F0] uppercase ">
                                Who Needs Resource Augmentation
                            </p>
                            <WordReveal
                                text="Does Your Team Need Additional Security Bandwidth?"
                                className="text-[#FFFFFF] lg:max-w-2xl"
                            ></WordReveal>
                            <Animation>
                                <p
                                    className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] max-w-[847px] animate-hero-reveal"
                                    style={{ animationDelay: "600ms" }}
                                >
                                    If you recognise any one of these situations, a resource augmentation engagement will close the gap fast.
                                </p>
                            </Animation>
                        </div>
                        <div className="mt-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {scopeOfWork.map((item, index) => (
                                    <AnimatedCard
                                        delay={index * 0.2}
                                        key={index}
                                        className="relative flex flex-col justify-between p-5 space-y-4 rounded-lg bg-[#66666614] border border-[#0B15301F]  lg:pb-10"
                                    >
                                        <div className="absolute left-0 w-[2.5px] h-[23px] rounded-tr-2xl rounded-br-2xl bg-[#7D70F0]"></div>
                                        <div className="flex items-center justify-between gap-10">
                                            <h3 className="text-base sm:text-lg text-[#FFFFFF]">
                                                {item.heading}
                                            </h3>
                                            <span>
                                                <Icon
                                                    icon={item.Icon}
                                                    className="w-[25px] h-[25px] text-[#7D70F0]"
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

            <section className="bg-[#060D1B] py-8 sm:py-10 lg:py-12">
                <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    <LeftAnimation>
                        <div className="grid grid-cols-1 overflow-hidden lg:grid-cols-[44%_56%] min-h-[700px]">
                            {/* LEFT: STATISTICS */}

                            <div className="relative flex flex-col justify-center gap-8 border-l border-[#FFFFFF1A] bg-[#030707] px-7 py-10 sm:gap-10 sm:px-10 sm:py-12 lg:gap-8 lg:px-10 lg:py-10 xl:px-14">
                                {/* Vertical divider */}
                                <div className="absolute bottom-0 left-0 top-0 w-px bg-[#FFFFFF12]" />

                                {/* Statistic 1 */}
                                <AnimatedCard delay={0.3}>
                                    <div className="relative pl-5 sm:pl-7">
                                        <span className="absolute left-[-7px] top-[5px] h-4 w-4 rounded-full border-2 border-[#D1D5DB] bg-[#030707]" />

                                        <h3 className="text-[28px] font-semibold leading-none tracking-[1px] text-[#0F66EA] sm:text-[30px] lg:text-[30px]">
                                            500+
                                        </h3>
                                        <h4 className="mt-3 text-sm font-semibold leading-5 text-white sm:text-[15px]">
                                            Clients Served Globally
                                        </h4>
                                        <p className="mt-2 max-w-[290px] text-[13px] leading-[21px] text-[#D1D1D1] sm:text-[13px] sm:leading-[22px]">
                                            From startups to Fortune 500s, we help organizations
                                            across industries secure what matters most.
                                        </p>
                                    </div>
                                </AnimatedCard>

                                {/* Statistic 2 */}
                                <AnimatedCard delay={0.4}>
                                    <div className="relative pl-5 sm:pl-7">
                                        <span className="absolute left-[-7px] top-[5px] h-4 w-4 rounded-full border-2 border-[#D1D5DB] bg-[#030707]" />

                                        <h3 className="text-[28px] font-semibold leading-none tracking-[1px] text-[#0F66EA] sm:text-[30px] lg:text-[30px]">
                                            10+
                                        </h3>
                                        <h4 className="mt-3 text-sm font-semibold leading-5 text-white sm:text-[15px]">
                                            Years of Experience
                                        </h4>
                                        <p className="mt-2 max-w-[290px] text-[13px] leading-[21px] text-[#D1D1D1] sm:text-[13px] sm:leading-[22px]">
                                            A decade of hands-on expertise in cybersecurity, risk and
                                            resilience.
                                        </p>
                                    </div>
                                </AnimatedCard>

                                {/* Statistic 3 */}
                                <AnimatedCard delay={0.5}>
                                    <div className="relative pl-5 sm:pl-7">
                                        <span className="absolute left-[-7px] top-[5px] h-4 w-4 rounded-full border-2 border-[#D1D5DB] bg-[#030707]" />

                                        <h3 className="text-[28px] font-semibold leading-none tracking-[1px] text-[#0F66EA] sm:text-[30px] lg:text-[30px]">
                                            12+
                                        </h3>
                                        <h4 className="mt-3 text-sm font-semibold leading-5 text-white sm:text-[15px]">
                                            Skill Domains Covered
                                        </h4>
                                        <p className="mt-2 max-w-[280px] text-[13px] leading-[21px] text-[#D1D1D1] sm:text-[13px] sm:leading-[22px]">
                                            Expertise across diverse security functions.
                                        </p>
                                    </div>
                                </AnimatedCard>

                                <AnimatedCard delay={0.5}>
                                    <div className="relative pl-5 sm:pl-7">
                                        <span className="absolute left-[-7px] top-[5px] h-4 w-4 rounded-full border-2 border-[#D1D5DB] bg-[#030707]" />

                                        <h3 className="text-[28px] font-semibold leading-none tracking-[1px] text-[#0F66EA] sm:text-[30px] lg:text-[30px]">
                                            1-2 Wk
                                        </h3>
                                        <h4 className="mt-3 text-sm font-semibold leading-5 text-white sm:text-[15px]">
                                            Rapid Deployment
                                        </h4>
                                        <p className="mt-2 max-w-[280px] text-[13px] leading-[21px] text-[#D1D1D1] sm:text-[13px] sm:leading-[22px]">
                                            Faster access to qualified professionals.
                                        </p>
                                    </div>
                                </AnimatedCard>
                            </div>

                            {/* RIGHT: DPO TEAM CONTENT */}
                            <RightAnimation>
                                <div className="flex flex-col justify-center bg-[#003833] px-6 py-9 sm:px-9 sm:py-11 md:px-10 lg:px-8 lg:py-10 xl:px-8 2xl:px-10 min-h-[700px]">
                                    <p className="text-[12px] sm:text-base font-semibold uppercase leading-5 text-[#0F66EA] ">
                                        ISECURION Resource Augmentation Practice
                                    </p>

                                    <WordReveal
                                        text="A Bench of Certified Security Talent, Ready to Deploy"
                                        className="mt-2 max-w-[520px] text-[24px] font-normal leading-[1.5] tracking-[-0.5px] text-white sm:text-[32px] md:text-[34px] lg:text-[30px] xl:text-[32px]"
                                    ></WordReveal>

                                    <p
                                        className="mt-8 max-w-[505px] text-[14px] font-normal leading-[25px] text-[#D1D1D1] sm:text-[15px] sm:leading-[25px] animate-hero-reveal"
                                        style={{ animationDelay: "1000ms" }}
                                    >
                                        ISECURION maintains an active bench of certified security professionals across VAPT, SOC operations, GRC, cloud,
                                        application security, and DevSecOps - built for rapid deployment
                                        against India's evolving regulatory landscape and global enterprise demands. Resources deliver productive
                                        contribution from Week 1, not after a lengthy ramp-up.
                                    </p>

                                    <p
                                        className="mt-6 max-w-[505px] text-[14px] font-normal leading-[25px] text-[#D1D1D1] sm:text-[15px] sm:leading-[25px] animate-hero-reveal"
                                        style={{ animationDelay: "1200ms" }}
                                    >
                                        Every resource is backed by ISECURION's technical governance - regular performance reviews,
                                        engagement management, and a replacement guarantee if a placement isn't the right fit.
                                    </p>

                                    {/* Credentials */}
                                    <AnimatedCard>
                                        <div className="mt-8 flex flex-wrap gap-2">
                                            <span className="inline-flex min-h-[29px] items-center gap-1.5 rounded-full border border-[#FFFFFF24] bg-[#FFFFFF12] px-3 py-1 text-[10px] font-medium leading-4 text-[#E0F2FE] sm:text-[11px]">
                                                <Icon
                                                    icon="boxicons:certification-filled"
                                                    className="shrink-0 text-[12px]"
                                                />
                                                CERT-In Empanelled
                                            </span>

                                            <span className="inline-flex min-h-[29px] items-center gap-1.5 rounded-full border border-[#FFFFFF24] bg-[#FFFFFF12] px-3 py-1 text-[10px] font-medium leading-4 text-[#E0F2FE] sm:text-[11px]">
                                                <Icon
                                                    icon="fluent:ribbon-star-24-filled"
                                                    className="shrink-0 text-[12px]"
                                                />
                                                ISO 27001:2022 Certified
                                            </span>
                                        </div>
                                    </AnimatedCard>

                                    <div className="mt-3 flex flex-wrap gap-2">
                                        <span className="inline-flex min-h-[29px] items-center gap-1.5 rounded-full border border-[#FFFFFF24] bg-[#FFFFFF12] px-3 py-1 text-[10px] font-medium leading-4 text-[#E0F2FE] sm:text-[11px]">
                                            <Icon
                                                icon="bi:person-badge-fill"
                                                className="shrink-0 text-[12px]"
                                            />
                                            OSCP, CEH, CISSP, CISA, CCSP
                                        </span>

                                        <span className="inline-flex min-h-[29px] items-center gap-1.5 rounded-full border border-[#FFFFFF24] bg-[#FFFFFF12] px-3 py-1 text-[10px] font-medium leading-4 text-[#E0F2FE] sm:text-[11px]">
                                            <Icon
                                                icon="mdi:map-marker"
                                                className="shrink-0 text-[13px]"
                                            />
                                            Bengaluru &amp; Kolkata Offices
                                        </span>
                                    </div>
                                </div>
                            </RightAnimation>
                        </div>
                    </LeftAnimation>
                </div>
            </section>

            <section id="rolesWeProvide" className="relative w-full py-14 overflow-hidden bg-[#060D1B]">
                <Animation>
                    <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
                        <div className="max-w-2xl space-y-3 text-center lg:text-left">
                            <p className="text-sm sm:text-base font-semibold text-[#7D70F0] uppercase">
                                Roles We Provide
                            </p>
                            <WordReveal
                                text="Roles & Skill Domains Available for Augmentation"
                                className="text-[#FFFFFF]"
                            ></WordReveal>
                            <Animation>
                                <p
                                    className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] max-w-[647px] animate-hero-reveal"
                                    style={{ animationDelay: "600ms" }}
                                >
                                    Every resource is technically screened and certification-validated before shortlisting for your engagement.
                                </p>
                            </Animation>
                        </div>
                        <div className="mt-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {testScenarios.map((item, index) => (
                                    <AnimatedCard
                                        delay={index * 0.2}
                                        key={index}
                                        className="relative flex flex-col justify-between p-5 space-y-4 rounded-lg bg-[#66666614] border border-[#0B15301F] "
                                    >
                                        <div className="absolute left-0 w-[2px] h-[23px] rounded-tr-2xl rounded-br-2xl bg-[#7D70F0]"></div>
                                        <div className="flex items-center justify-between gap-10">
                                            <h3 className="text-base sm:text-lg text-[#FFFFFF]">
                                                {item.heading}
                                            </h3>
                                        </div>

                                    </AnimatedCard>
                                ))}
                            </div>
                        </div>
                    </div>
                </Animation>
            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-20 ">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[26px]">
                    {/* heading */}
                    <div className="text-center">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#7C6CF0] sm:text-base">
                            Make the Right Decision
                        </p>
                        <h2 className="mx-auto mb-5 lg:max-w-[780px] text-white ">
                            Resource Augmentation vs Full-Time Hire vs Full Outsourcing
                        </h2>
                        <p className="mx-auto mb-10 max-w-[820px] text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[15px] lg:mb-[56px] lg:text-base">
                            Understand the trade-offs and pick the engagement model that fits your timeline, budget, and control requirements.
                        </p>
                    </div>

                    {/* table */}
                    <div
                        role="table"
                        aria-label="DDoS testing compared with load testing and waiting for a real attack"
                        className="overflow-hidden rounded-[18px] border border-[#1f2736] bg-[#080d18]"
                    >
                        {/* header (tablet and up) */}
                        <div role="row" className={`hidden md:grid ${GRID}`}>
                            <div
                                role="columnheader"
                                className="bg-[#1e2a3b] px-4 py-[18px] text-[12.5px] font-bold text-white"
                            >
                                Parameter
                            </div>
                            {columns.map((c, i) => (
                                <div
                                    key={c.label}
                                    role="columnheader"
                                    className={`flex items-center justify-center gap-2 px-3 py-[18px] text-center text-[12.5px] font-bold text-white ${i === 0
                                        ? "bg-[#0a6aa5]"
                                        : i === 1
                                            ? "bg-[#131b29]"
                                            : "bg-[#2b3445]"
                                        }`}
                                >
                                    <Icon icon={c.icon} className="shrink-0 text-base" aria-hidden />
                                    <span>{c.label}</span>
                                </div>
                            ))}
                        </div>

                        {rows.map((r) => (
                            <div
                                key={r.parameter}
                                role="row"
                                className={`grid grid-cols-1 gap-4 border-t border-[#1f2736] px-5 py-5 first:border-t-0 md:gap-0 md:border-t md:p-0 md:first:border-t ${GRID}`}
                            >
                                <div
                                    role="rowheader"
                                    className="min-w-0 text-[14px] font-bold leading-snug text-white md:flex md:items-center md:px-4 md:py-[18px] md:text-[12.5px]"
                                >
                                    {r.parameter}
                                </div>

                                {r.cells.map((cell, i) => (
                                    <div
                                        key={i}
                                        role="cell"
                                        className={`min-w-0 md:flex md:border-l md:border-[#1f2736] md:px-3.5 md:py-[16px] ${cell.status
                                            ? "md:items-start"
                                            : "md:items-center md:justify-center md:text-center"
                                            } ${cell.status === null && i === 0
                                                ? "font-bold text-[#0a7bc4]"
                                                : "text-[#D1D1D1]"
                                            }`}
                                    >
                                        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#7d84a6] md:hidden">
                                            {columns[i].label}
                                        </span>

                                        <div
                                            className={`flex gap-2 text-[13px] leading-[1.5] md:text-[12.5px] ${cell.status ? "items-start" : "items-center md:justify-center"
                                                }`}
                                        >
                                            {cell.status && (
                                                <Icon
                                                    icon={statusIcon[cell.status].icon}
                                                    className={`mt-[1px] shrink-0 text-base ${statusIcon[cell.status].cls}`}
                                                    aria-hidden
                                                />
                                            )}
                                            <span>{cell.text}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative w-full py-14 overflow-hidden bg-[#060D1B]">
                <Animation>
                    <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
                        <div className=" space-y-3 text-center lg:text-left">
                            <p className="text-sm sm:text-base font-semibold text-[#7D70F0] uppercase">
                                Coverage
                            </p>
                            <WordReveal
                                text="Resource Augmentation - Across India & Globally"
                                className="text-[#FFFFFF] lg:max-w-[700px]"
                            ></WordReveal>
                            <Animation>
                                <p
                                    className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] lg:max-w-5xl animate-hero-reveal"
                                    style={{ animationDelay: "600ms" }}
                                >
                                    India-based talent, deployed locally or supporting global operations. ISECURION combines deep regulatory awareness with cost-efficient delivery for enterprises worldwide.
                                </p>
                            </Animation>
                        </div>
                        <div className="mt-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {coverage.map((item, index) => (
                                    <AnimatedCard
                                        delay={index * 0.2}
                                        key={index}
                                        className="relative flex flex-col justify-between p-5 space-y-4 rounded-lg bg-[#66666614] border border-[#0B15301F]  lg:pb-10"
                                    >
                                        <div className="absolute left-0 w-[2.5px] h-[23px] rounded-tr-2xl rounded-br-2xl bg-[#7D70F0]"></div>
                                        <div className="flex items-center justify-between gap-10">
                                            <h3 className="text-base sm:text-lg text-[#FFFFFF] ">
                                                {item.heading}
                                            </h3>
                                        </div>
                                        <p className="text-[15px] font-normal leading-[24px] text-[#D1D1D1] max-w-[338px] lg:h-[100px]">
                                            {item.description}
                                        </p>
                                    </AnimatedCard>
                                ))}
                            </div>
                        </div>
                    </div>
                </Animation>
            </section>

            {/* ENGAGEMENT LIFECYCLE */}
            <section className="relative w-full overflow-hidden bg-[#060D1B] py-14 sm:py-16 lg:py-[72px]">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
                    {/* Section Heading */}
                    <Animation>
                        <div className="space-y-4 text-center lg:text-left">
                            <p className="text-[12px] font-medium uppercase tracking-wide text-[#7D70F0] sm:text-[16px]">
                                ENGAGEMENT LIFECYCLE
                            </p>

                            <WordReveal
                                text="How ISECURION Delivers Resource Augmentation"
                                className="text-[32px] font-medium leading-[1.3] tracking-[-0.5px] text-white sm:text-[36px] lg:text-[40px] lg:max-w-[700px]"
                            ></WordReveal>

                            <p
                                className="max-w-[819px] text-[15px] font-normal leading-[25px] text-[#D1D1D1] sm:text-base sm:leading-[28px] lg:text-[18px] lg:leading-[31px] animate-hero-reveal"
                                style={{ animationDelay: "800ms" }}
                            >
                                A structured, safety-first process from scoping to a final resilience report.
                            </p>
                        </div>
                    </Animation>

                    {/* Five Engagement Stages */}
                    <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5 lg:gap-x-6 lg:gap-y-0 xl:gap-x-8">
                        {engagementLifecycle.map((item, index) => (
                            <AnimatedCard
                                key={item.number}
                                delay={index * 0.12}
                                className="min-w-0"
                            >
                                <div className="flex h-full flex-col items-start">
                                    {/* Number and Arrow */}
                                    <div className="flex min-h-[28px] items-center gap-5">
                                        <span className="text-[17px] font-medium leading-none tracking-[3px] text-[#7D70F0]">
                                            {item.number}
                                        </span>

                                        {index < engagementLifecycle.length - 1 && (
                                            <Icon
                                                icon="akar-icons:arrow-right"
                                                className="text-[22px] text-[#A5A8B0]"
                                            />
                                        )}
                                    </div>

                                    {/* Stage Title */}
                                    <h3 className="mt-4 min-h-0 text-[16px] font-medium leading-[27px] text-[#F5F0E8] sm:text-[16px] lg:min-h-[54px] max-w-[150px]">
                                        {item.title}
                                    </h3>

                                    {/* Stage Description */}
                                    <p className="mt-2 text-[14px] font-normal leading-[24px] text-[#C3C5CD] lg:text-[14px] lg:leading-[24px] max-w-[195px] min-h-[100px]">
                                        {item.description}
                                    </p>

                                    {/* Timeline Badge */}
                                    <div className="mt-5 pt-0">
                                        <span
                                            className={`inline-flex min-h-[30px] items-center justify-center whitespace-nowrap rounded-[6px] border px-3.5 py-1 text-[13px] font-medium leading-5 ${index === engagementLifecycle.length - 1
                                                ? "border-[#6F6C8F] bg-[#3B9E6A80] text-white"
                                                : "border-[#6F6C8F] bg-[#514F6E40] text-white"
                                                }`}
                                        >
                                            {
                                                [
                                                    "Day 1-2",
                                                    "Day 3-5",
                                                    "Week 1-2",
                                                    "Week 2",
                                                    "Continuous",
                                                ][index]
                                            }
                                        </span>
                                    </div>
                                </div>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* ENGAGEMENT MILESTONES & REGULATORY COVERAGE */}
            <section className="relative w-full overflow-hidden bg-[#060D1B] py-10 sm:py-12">
                <div className="pointer-events-none absolute bottom-0 left-1/4 h-32 w-64 rounded-full bg-[#0E1623] blur-3xl" />

                <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 md:gap-4 xl:gap-6">
                        {/* LEFT PANEL: ENGAGEMENT MILESTONES */}
                        <Animation>
                            <div className="h-full rounded-[9px] border border-[#FFFFFF0D] bg-[#0E1623] p-4 sm:p-5 lg:p-5 xl:p-[26px]">
                                {/* Eyebrow */}
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-8 shrink-0 bg-[#0F66EA]" />
                                    <p className="text-[13px] font-semibold uppercase tracking-[2px] text-[#0F66EA] sm:text-sm sm:tracking-[2.5px]">
                                        Typical Engagement Milestones
                                    </p>
                                </div>

                                <h2 className="mt-5 text-[21px] font-medium leading-[1.35] tracking-[-0.4px] text-white sm:text-[23px] lg:text-[20px] xl:text-[24px]">
                                    Key steps. Measurable outcomes.
                                </h2>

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
                                                    <span className="text-[12px] font-medium text-[#7D70F0]">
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
                                                    <p className="text-[12px] font-medium leading-5 text-[#7D70F0] sm:text-[13px]">
                                                        {item.period}
                                                    </p>
                                                </div>

                                                <div className="min-w-0 pt-4">
                                                    <p className="mt-1 lg:max-w-[344px] text-[12px] font-normal leading-[17px] text-[#D1D1D1] sm:text-[14px] sm:leading-[20px]">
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
                                    <span className="h-px w-8 shrink-0 bg-[#0F66EA]" />
                                    <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-[#0F66EA] sm:text-sm sm:tracking-[2px]">
                                        Resourcing Support by Industry Sector
                                    </p>
                                </div>

                                <h2 className="mt-5 text-[22px] font-normal leading-[1.35] tracking-[-0.4px] text-white sm:text-[25px] lg:text-[21px] xl:text-[25px]">
                                    Industry-aligned. Regulation-ready.
                                </h2>

                                <p className="mt-3 max-w-[500px] text-[12px] font-normal leading-[22px] text-[#D1D1D1] sm:text-[14px] sm:leading-[26px]">
                                    Test scenarios tuned to how each sector actually gets attacked.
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
                                                    className="text-[17px] text-[#7D70F0]"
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

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-24">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[26px]">
                    {/* heading */}
                    <div className="text-center">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#7D70F0] sm:text-base">
                            Business Critical
                        </p>
                        <h2 className="mb-5 text-white">
                            Why Resource Augmentation Matters
                        </h2>
                        <p className="mx-auto mb-10 max-w-[820px] text-[15px] leading-[1.8] text-[#D1D1D1] sm:text-[17px] lg:mb-[60px] lg:text-base">
                            Slow hiring cycles quietly stall security projects and compliance timelines.
                        </p>
                    </div>

                    {/* cards */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-[20px]">
                        {cards.map((c) => (
                            <article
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
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full py-14 bg-[#060D1B]">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row px-6 sm:px-10 gap-8 lg:gap-15">
                    <div className="w-full space-y-4 text-center lg:sticky lg:top-24 lg:h-fit lg:w-1/2 lg:self-start lg:text-left">
                        <LeftAnimation>
                            <p className="mt-10 text-sm sm:text-base font-semibold text-[#7D70F0] uppercase">
                                What You Receive
                            </p>
                            <h2 className="mt-2 font-medium leading-[40px] md:leading-[55px] text-[#FFFFFF] sm:max-w-[490px]">
                                Resource Augmentation Deliverables
                            </h2>
                            <p className="mt-3 text-base sm:text-[17px] text-[#D1D1D1] lg:max-w-[405px] leading-7">
                                A managed, transparent engagement - not just a resume handoff.
                            </p>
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
                                                <p className="text-base font-semibold text-[#7D70F0] tracking-[2px]">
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

            <FAQSection
                title={
                    <>
                        Frequently Asked Questions -
                        <br className="hidden sm:block" />
                        Resource Augmentation
                    </>
                }
                description="Common questions from organisations in India and globally about ISECURION's cybersecurity resource augmentation services."
                faqs={faqs}
            />

            <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
                <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
                    <div className="relative overflow-hidden rounded-t-[42px] pt-10">
                        <div className="relative z-10 space-y-5">
                            <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                                Ready to Scale Your Security Team?
                            </h3>

                            <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                                Get vetted, certified cybersecurity resources in India - Bangalore, Mumbai, Delhi, Pune, Hyderabad - and globally across USA, Singapore, UAE, Europe, and Australia.
                            </p>

                            <div className="flex flex-col gap-4 py-3 sm:flex-row">
                                <Link href="/company/contact">
                                    <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                                        Request Resources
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