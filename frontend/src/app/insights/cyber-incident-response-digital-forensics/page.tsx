"use client";
import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";
import { useFormRedirect } from "../../../lib/formRedirect";
import { whyMsspImportant } from "../../../services/api/contact";

interface ConsultationFormData {
    email: string;
    companyname: string;
    phoneNumber: string;
    need: string;
    region: string;
    consent: boolean;
}

type IconItem = { icon: string; title: string; description: string };
type ServiceItem = { icon: string; title: string; description: string; bullets: string[] };

/* ------------------------------------------------------------------ */
/* Shared styles (same tokens as the reference insight page)           */
/* ------------------------------------------------------------------ */

const fieldClassName =
    "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-3.5 text-[13px] text-white outline-none placeholder:text-[#858585] focus:border-[#527FC5]";
const errorBorder = "border-[#EF5555] focus:border-[#EF5555]";
const labelClassName =
    "mb-2 block text-[13px] font-medium text-[#FEFEFE] sm:text-[15px]";
const bodyText = "text-[14px] leading-[1.8] text-[#9AA6CB] sm:text-[17px]";
const sectionClass = "mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8";
const cardClass = "rounded-2xl border border-[#1C2537] bg-[#0B111D] p-7 sm:p-8";
const iconBoxClass =
    "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6F5BFF] to-[#3B7BFF] text-white";
const chipClass =
    "rounded-full border border-[#96A5FF57] bg-[#16183B] px-3.5 py-1.5 text-[13px] font-medium text-[#E9EDFA] sm:text-[14px]";
const noteClass =
    "rounded-xl border-l-4 border-l-[#2DD4BF] bg-[#0A1F2A] p-5 text-[13px] leading-[1.8] text-[#C1C7D3] sm:p-6 sm:text-[15px]";
const yellowButton =
    "inline-flex items-center gap-1.5 rounded-lg bg-[#FFCC00] px-7 py-3.5 text-[15px] font-semibold text-[#111827] transition hover:brightness-105 sm:text-[18px]";

/* ------------------------------------------------------------------ */
/* Hero data                                                           */
/* ------------------------------------------------------------------ */

const regions = ["Mumbai", "Delhi NCR", "Bengaluru", "Hyderabad", "Chennai", "Kolkata", "Ahmedabad", "Noida", "Gurugram", "Pune"];

const heroSquares = [
    "left-[1%] top-[8%]",
    "left-[29%] top-[8%]",
    "left-[36%] top-[14%]",
    "left-[1%] top-[24%]",
    "left-[8%] top-[24%]",
    "left-[43%] top-[8%]",
    "left-[64%] top-[8%]",
];

const needOptions = ["Bank / NBFC", "Fintech", "Enterprise", "Government / PSU", "Healthcare", "Other"];

const regionOptions = [
    "Incident response retainer",
    "Active incident response",
    "Digital forensics",
    "Compromise assessment",
    "Other",
];

/* ------------------------------------------------------------------ */
/* Section data (text exactly as in the design)                        */
/* ------------------------------------------------------------------ */

const firstHour: IconItem[] = [
    {
        icon: "mdi:lan-disconnect",
        title: "Isolate, do not wipe",
        description:
            "Disconnect affected systems from the network. Avoid reimaging or deleting anything before evidence is captured.",
    },
    {
        icon: "mdi:folder-check-outline",
        title: "Preserve logs",
        description:
            "Save authentication, firewall, email and cloud audit logs before retention periods remove them.",
    },
    {
        icon: "mdi:phone-outgoing-outline",
        title: "Escalate",
        description:
            "Call your response team and leadership using a channel the attacker cannot read.",
    },
    {
        icon: "mdi:clipboard-text-clock-outline",
        title: "Record and report",
        description:
            "Keep a timed log of actions. Listed incidents must reach CERT-In within six hours of being noticed.",
    },
];

const responseServices: ServiceItem[] = [
    {
        icon: "mdi:file-lock-outline",
        title: "Ransomware Incident Response",
        description: "Contain the spread and recover safely.",
        bullets: [
            "Ransomware investigation",
            "Affected system identification",
            "Malware and ransomware analysis",
            "Active Directory compromise investigation",
            "Threat hunting and lateral movement",
            "Data exfiltration identification",
            "Containment and eradication advice",
            "Secure recovery guidance",
            "Root cause analysis",
        ],
    },
    {
        icon: "mdi:magnify",
        title: "Cyber Breach Investigation",
        description: "Understand how far the compromise went.",
        bullets: [
            "Breach investigation",
            "Attack vector identification",
            "Compromised account investigation",
            "Endpoint and server forensics",
            "Network traffic and log analysis",
            "Data exposure and exfiltration assessment",
            "Threat actor activity analysis",
            "Attack timeline reconstruction",
            "Root cause and remediation advice",
        ],
    },
    {
        icon: "mdi:fingerprint",
        title: "Digital Forensics and Evidence Preservation",
        description: "Documented evidence handling, integrity checks and chain of custody.",
        bullets: [
            "Computer and endpoint forensics",
            "Server and OS forensics",
            "Memory forensics",
            "Disk and file system analysis",
            "Network forensics",
            "Malware analysis",
            "Email forensics",
            "Cloud forensics",
            "Evidence acquisition and preservation",
            "Forensic reporting",
        ],
    },
    {
        icon: "mdi:email-alert-outline",
        title: "Business Email Compromise",
        description: "Trace account takeover and payment fraud.",
        bullets: [
            "Compromised mailbox investigation",
            "Microsoft 365 and Google Workspace",
            "Email header and authentication analysis",
            "Suspicious login analysis",
            "Forwarding and inbox rule review",
            "Business email fraud investigation",
            "Account compromise timeline",
            "Unauthorised access investigation",
            "Account security advice",
        ],
    },
    {
        icon: "mdi:cloud-check-outline",
        title: "Cloud Security Incident Response",
        description: "Investigate cloud accounts and workloads.",
        bullets: [
            "Microsoft Azure and Microsoft 365",
            "AWS",
            "Google Cloud Platform",
            "Google Workspace",
            "Cloud identity and access management",
            "Workload compromise",
            "Unauthorised access",
            "Data exposure assessment",
            "Audit log analysis",
        ],
    },
    {
        icon: "mdi:account-lock-outline",
        title: "Active Directory and Identity Compromise",
        description: "Find attacker access and persistence.",
        bullets: [
            "Active Directory compromise assessment",
            "Privileged account investigation",
            "Domain administrator compromise",
            "Suspicious authentication analysis",
            "Identity and access abuse",
            "Persistence investigation",
            "Lateral movement analysis",
            "Domain security remediation",
        ],
    },
];

const retainerTiers = [
    {
        name: "IR Essential",
        audience: "Small and mid-size organisations",
        bullets: [
            "12-month contract",
            "24×7 emergency reporting",
            "P1-P4 acknowledgement SLA",
            "Up to 20 response hours a year",
            "Annual readiness review",
            "One annual tabletop exercise",
            "Remote triage and escalation",
        ],
    },
    {
        name: "IR Priority",
        audience: "Priority response and deeper investigation",
        bullets: [
            "12-month contract",
            "24×7 emergency reporting",
            "Priority escalation",
            "Up to 50 response hours a year",
            "Dedicated incident response lead",
            "Digital forensics support",
            "Two annual tabletop exercises",
            "Response plan review",
            "Quarterly service review",
        ],
    },
    {
        name: "IR Enterprise",
        audience: "Large and regulated organisations",
        bullets: [
            "12-month contract",
            "24×7 reporting and escalation",
            "Priority mobilisation",
            "Up to 100 response hours a year",
            "Reserved response capacity",
            "Dedicated incident response lead",
            "Advanced forensic investigation",
            "Two annual incident simulations",
            "Quarterly readiness reviews",
            "Executive incident reporting",
            "Defined onsite response arrangements",
        ],
    },
];

const slaRows = [
    {
        severity: "P1 Critical",
        examples: "Active ransomware, major breach, domain compromise, business disruption",
        acknowledge: "15 min",
        triage: "30 min",
        mobilisation: "1 hour",
        lead: "30 min",
    },
    {
        severity: "P2 High",
        examples: "Server or privileged account compromise, significant malware",
        acknowledge: "30 min",
        triage: "1 hour",
        mobilisation: "2 hours",
        lead: "1 hour",
    },
    {
        severity: "P3 Medium",
        examples: "Suspected compromise, isolated malware, suspicious activity",
        acknowledge: "2 hours",
        triage: "4 hours",
        mobilisation: "8 hours",
        lead: "4 hours",
    },
    {
        severity: "P4 Low",
        examples: "Non-active investigation or forensic consultation",
        acknowledge: "4 business hours",
        triage: "1 business day",
        mobilisation: "Scheduled",
        lead: "1 business day",
    },
];

const methodology = [
    {
        title: "Preparation",
        description: "Readiness assessment, asset information, escalation matrix, response planning and tabletop exercises.",
    },
    {
        title: "Identification and Investigation",
        description: "Validation, severity classification, endpoint, log and network analysis, threat intelligence and evidence acquisition.",
    },
    {
        title: "Containment",
        description: "Identify compromised assets, advise isolation, protect accounts and credentials, and track lateral movement.",
    },
    {
        title: "Eradication",
        description: "Investigate malware and persistence, identify compromised accounts, remove malicious artefacts and advise fixes.",
    },
    {
        title: "Recovery",
        description: "Restoration guidance, infrastructure validation, control improvements and enhanced monitoring.",
    },
    {
        title: "Lessons Learned",
        description: "Root cause analysis, incident timeline, technical and executive reports, and an improvement roadmap.",
    },
];

const deliverables = [
    { icon: "mdi:clipboard-pulse-outline", title: "Initial incident assessment" },
    { icon: "mdi:speedometer", title: "Severity and impact assessment" },
    { icon: "mdi:archive-outline", title: "Digital evidence register" },
    { icon: "mdi:link-variant", title: "Chain-of-custody documentation" },
    { icon: "mdi:clock-outline", title: "Attack timeline" },
    { icon: "mdi:shield-alert-outline", title: "Compromise assessment report" },
    { icon: "mdi:graph-outline", title: "Root cause analysis" },
    { icon: "mdi:database-alert-outline", title: "Data exposure findings" },
    { icon: "mdi:refresh", title: "Containment and recovery advice" },
    { icon: "mdi:file-code-outline", title: "Technical DFIR report" },
    { icon: "mdi:presentation-play", title: "Executive summary and remediation roadmap" },
];

const whyChoose: IconItem[] = [
    {
        icon: "mdi:account-group-outline",
        title: "Specialist expertise",
        description: "Penetration testing, red teaming, forensics, security operations and investigation.",
    },
    {
        icon: "mdi:check-decagram-outline",
        title: "CREST-accredited testing",
        description: "Offensive testing experience informs how we read attack paths.",
    },
    {
        icon: "mdi:sitemap-outline",
        title: "One service portfolio",
        description: "Response, forensics, SOC/MDR, red teaming and governance together.",
    },
    {
        icon: "mdi:clock-check-outline",
        title: "Defined commitments",
        description: "Retainers set out reporting, escalation and response terms.",
    },
];

const incidentFaqs = [
    {
        question: "What is a Cyber Incident Response Retainer?",
        answer:
            "An annual contract with ISECURION that gives agreed access to incident response professionals, emergency reporting, investigation support and predefined response SLAs.",
    },
    {
        question: "Does ISECURION provide 24×7 incident response?",
        answer:
            "ISECURION offers 24×7 incident reporting and escalation, with mobilisation according to the contracted service level and available response capacity.",
    },
    {
        question: "Can ISECURION help during an active ransomware attack?",
        answer:
            "Yes. We support ransomware investigation, containment coordination, evidence preservation, threat analysis and recovery planning.",
    },
    {
        question: "Do we need an annual retainer to use these services?",
        answer:
            "No. You can engage ISECURION for an individual emergency response or forensic investigation. Retainers add predefined commitments and priority access.",
    },
    {
        question: "Does the retainer include unlimited incident response?",
        answer:
            "No. Each package has an agreed response-hour allocation and coverage conditions. Additional services can be purchased separately.",
    },
    {
        question: "Does ISECURION provide onsite incident response?",
        answer:
            "Yes, subject to location, resource availability and the agreed onsite mobilisation terms.",
    },
    {
        question: "Can you investigate Microsoft 365 and Google Workspace compromises?",
        answer:
            "Yes, subject to available audit logs, permissions and data retention, including mailbox compromise, suspicious sign-ins and malicious forwarding rules.",
    },
    {
        question: "Can ISECURION support regulatory incident reporting?",
        answer:
            "We provide technical findings to support your reporting. Regulatory notifications remain your responsibility.",
    },
];

const offices = [
    {
        city: "Bengaluru (Corporate Office)",
        address: "37, Judicial Layout 2nd Phase, Kanakapura Main Rd, Thalaghattapura, Bengaluru 560109, Karnataka",
        phone: "+91-88612-01570",
        email: "info@isecurion.com",
    },
    {
        city: "Mumbai",
        address: "Millennial POD, A-203, A Wing, Boomerang, Chandivali Farm Road, Andheri East, Mumbai 400072, Maharashtra",
        phone: "+91-83560-80559",
        email: "sales.mumbai@isecurion.com",
    },
    {
        city: "Kolkata",
        address: "Arch Square, 8th Floor, Unit 809, Tower 1, Salt Lake City, Sector V, Kolkata 700091, West Bengal",
        phone: "+91-98305-54255",
        email: "sales.kol@isecurion.com",
    },
    {
        city: "Ahmedabad",
        address: "GF-001 Mauryansh Elanza, Shyamal Cross Road, Near Parekh Hospital, Satellite, Ahmedabad 380015, Gujarat",
        phone: "+91-88612-01570",
    },
    {
        city: "Noida",
        address: "5006, 5th Floor, Nukleus Tower, Plot No. 29, Sector 142, Noida 201305, Uttar Pradesh",
        phone: "+91-88612-01570",
    },
    {
        city: "United States",
        address: "1014 N Plum Grove Road, Schaumburg 60173, IL",
        phone: "+91-88612-01570",
    },
];

const indianCities = ["Bengaluru", "Mumbai", "Delhi NCR", "Noida", "Gurugram", "Hyderabad", "Chennai", "Pune", "Kolkata", "Ahmedabad"];

const countries = [
    "India",
    "United States",
    "United Kingdom",
    "Australia",
    "New Zealand",
    "Germany",
    "Netherlands",
    "Singapore",
    "Malaysia",
    "United Arab Emirates",
    "Saudi Arabia",
    "Qatar",
    "Kuwait",
    "Bahrain",
    "Oman",
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function Strong({ children }: { children: ReactNode }) {
    return <strong className="font-semibold text-white">{children}</strong>;
}

function SectionHeader({ title, intro, titleClassName = "max-w-[900px]" }: { title: string; intro?: string; titleClassName?: string }) {
    return (
        <>
            <h2 className={`text-white text-center lg:text-left ${titleClassName}`}>{title}</h2>
            {intro && <p className={`mt-6 lg:max-w-[1170px] text-center lg:text-left ${bodyText}`}>{intro}</p>}
        </>
    );
}

function IconCard({ icon, title, description, bullets }: { icon: string; title: string; description?: string; bullets?: string[] }) {
    return (
        <div className={`flex h-full flex-col ${cardClass}`}>
            <div className={iconBoxClass}>
                <Icon icon={icon} width={24} aria-hidden="true" />
            </div>
            <h3 className="mt-6 text-base font-semibold leading-snug text-white sm:text-lg">{title}</h3>
            {description && <p className={`mt-3 text-[#9AA6CB] ${bodyText}`}>{description}</p>}
            {bullets && (
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[14px] leading-[1.7] text-[#9AA6CB] sm:text-[15px]">
                    {bullets.map((b) => (
                        <li key={b}>{b}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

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
    } = useForm<ConsultationFormData>({ mode: "onChange" });

    const submit = async (data: ConsultationFormData) => {
        setLoading(true);
        try {
            const response = await whyMsspImportant({ ...data, turnstileToken });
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
        <div className="overflow-hidden bg-[#060D1B] text-white">
            {/* HERO */}
            <section className="relative overflow-hidden bg-[radial-gradient(ellipse_15%_17%_at_45%_0%,rgba(190,145,52,1)_0%,transparent_100%),radial-gradient(ellipse_at_35%_20%,#16234F_0%,#0B1328_45%,#070D1C_100%)]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#002869_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(180deg,black_100%,transparent)]"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
                    {heroSquares.map((pos) => (
                        <span key={pos} className={`absolute h-20 w-20 border border-[#2A3A8C]/60 ${pos}`} />
                    ))}
                </div>
                <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[1.0fr_1.1fr] lg:gap-6 lg:px-8 lg:pb-28">
                    <div className="col-span-full">
                        <InsightBreadcrumb currentPage="Incident Response and Digital Forensics" />
                    </div>

                    {/* Left column */}
                    <div className="lg:pt-6 text-center lg:text-left">
                        <h1 className="text-[28px] font-semibold leading-[1.35] text-white sm:text-[38px] lg:max-w-[500px] lg:text-[42px]">
                            Cyber Incident Response and Digital Forensics in India: How to Prepare Before an Attack
                        </h1>
                        <div className="mt-8 text-[14px] leading-[1.85] text-[#D1D1D1] sm:text-[18px] lg:max-w-[500px]">
                            <p>
                                <Strong>24×7 incident reporting. Expert investigation. Faster recovery.</Strong>
                            </p>
                            <p>
                                Ransomware, data breaches, business email compromise and cloud attacks can halt operations, expose sensitive data and cause financial and reputational damage. Every minute matters.
                            </p>
                            <p>ISECURION, a CERT-In empanelled cybersecurity company, helps you prepare for, respond to, investigate and recover from incidents.</p>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                            <Link
                                href="/company/contact"
                                className="flex w-fit items-center gap-4 rounded-[10px] bg-[#FFFFFF] px-4 py-3 text-[15px] font-medium text-[#31435C]"
                            >
                                Request Incident Response
                                <Icon icon="akar-icons:arrow-right" aria-hidden="true" />
                            </Link>

                            <button
                                type="button"
                                onClick={() => document.getElementById("retainer")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                                className="flex w-fit items-center gap-4 rounded-[10px] border border-[#FFFFFF29] px-4 py-3 text-[15px] font-medium text-[#FFFFFF]"
                            >
                                Annual IR Retainer
                            </button>
                        </div>

                        <div className="mt-12 flex flex-wrap items-center gap-x-2.5 gap-y-3">
                            {regions.map((r) => (
                                <span key={r} className={chipClass}>
                                    {r}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Consultation form */}
                    <div
                        id="consultation-form"
                        className="h-fit scroll-mt-24 rounded-[23px] border border-white/5 bg-[#202123] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-9 lg:mt-14"
                    >
                        <h2 className="!font-[Inter] !text-[18px] !font-semibold !leading-snug text-white sm:!text-[22px]">
                            Request Incident Response Support
                        </h2>
                        <p className="mt-2 text-[14px] text-[#D9D9D9] sm:text-[18px]">
                            Get expert incident response support when every second counts.
                        </p>

                        <form className="mt-8 space-y-6" onSubmit={handleSubmit(submit)} noValidate>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-8">
                                <div>
                                    <label htmlFor="work-email" className={labelClassName}>
                                        Work Email <span className="text-[#EF5555]">*</span>
                                    </label>
                                    <input
                                        id="work-email"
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
                                        className={`${fieldClassName} ${errors.email ? errorBorder : ""}`}
                                    />
                                    {errors.email && <p className="mt-1 text-[11px] text-[#EF5555]">{errors.email.message}</p>}
                                </div>

                                <div>
                                    <label htmlFor="company-name" className={labelClassName}>
                                        Company Name
                                    </label>
                                    <input
                                        id="company-name"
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
                                        className={`${fieldClassName} ${errors.companyname ? errorBorder : ""}`}
                                    />
                                    {errors.companyname && <p className="mt-1 text-[11px] text-[#EF5555]">{errors.companyname.message}</p>}
                                </div>

                                <div>
                                    <label htmlFor="phone" className={labelClassName}>
                                        Phone / WhatsApp number <span className="text-[#EF5555]">*</span>
                                    </label>
                                    <input
                                        id="phone"
                                        type="tel"
                                        placeholder="+91...."
                                        autoComplete="tel"
                                        {...register("phoneNumber", {
                                            required: "Phone number is required",
                                            pattern: {
                                                value: /^\+?[0-9\s-]{7,}$/,
                                                message: "Enter a valid phone number",
                                            },
                                        })}
                                        className={`${fieldClassName} ${errors.phoneNumber ? errorBorder : ""}`}
                                    />
                                    {errors.phoneNumber && <p className="mt-1 text-[11px] text-[#EF5555]">{errors.phoneNumber.message}</p>}
                                </div>

                                <div>
                                    <label htmlFor="need" className={labelClassName}>
                                        Type of organisation <span className="text-[#EF5555]">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="need"
                                            defaultValue=""
                                            {...register("need", {
                                                required: "Please select your type of organisation",
                                            })}
                                            className={`${fieldClassName} appearance-none pr-10 ${errors.need ? errorBorder : ""}`}
                                        >
                                            <option value="" disabled>
                                                Type of organisation
                                            </option>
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
                                    {errors.need && <p className="mt-1 text-[11px] text-[#EF5555]">{errors.need.message}</p>}
                                </div>
                            </div>

                            <div>
                                <label htmlFor="region" className={labelClassName}>
                                    What do you need? <span className="text-[#EF5555]">*</span>
                                </label>
                                <div className="relative">
                                    <select id="region" defaultValue="" {...register("region")} className={`${fieldClassName} appearance-none pr-10`}>
                                        <option value="">Select</option>
                                        {regionOptions.map((o) => (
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
                            </div>

                            <Turnstile
                                ref={turnstileRef}
                                siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                                onSuccess={(token) => setTurnstileToken(token)}
                                onExpire={() => setTurnstileToken("")}
                                onError={() => setTurnstileToken("")}
                            />

                            <div>
                                <div className="flex items-start gap-3">
                                    <input
                                        id="consent"
                                        type="checkbox"
                                        {...register("consent", {
                                            required: "Please accept the Terms of Use and Privacy Policy",
                                        })}
                                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#4D78C4]"
                                    />
                                    <label htmlFor="consent" className="text-[11px] leading-[1.9] text-[#C9CED8] sm:text-[12px]">
                                        By clicking submit below, you agree to our Terms of Use and Privacy Policy. Additionally, you consent to allow ISECURION
                                        Technology &amp; Consulting Pvt. Ltd. to store and process the personal information submitted above to provide you the
                                        content requested.
                                    </label>
                                </div>
                                {errors.consent && <p className="mt-1 text-[11px] text-[#EF5555]">{errors.consent.message}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={loading || !turnstileToken}
                                className="flex h-12 w-full items-center justify-center gap-1.5 rounded-[10px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:h-[60px] sm:text-[18px]"
                            >
                                {loading ? "Submitting..." : "Send Request"}
                                {!loading && <Icon icon="mdi:arrow-right" width={18} />}
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* THE FIRST HOUR */}
            <section className={sectionClass}>
                <SectionHeader
                    title="The First Hour: What to Do When You Suspect an Attack"
                    intro="Early decisions affect both recovery and evidence."
                    titleClassName="max-w-[900px]"
                />
                <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {firstHour.map((item) => (
                        <IconCard key={item.title} icon={item.icon} title={item.title} description={item.description} />
                    ))}
                </div>
            </section>

            {/* HOW ISECURION HELPS */}
            <section className={sectionClass}>
                <SectionHeader title="How ISECURION Helps: Incident Response Services" titleClassName="max-w-[900px]" />
                <p className={`mt-6 lg:max-w-[1170px] text-center lg:text-left ${bodyText}`}>
                    End-to-end response and forensics across the incident lifecycle. See the{" "}
                    <Link href="/services/incident-response" className="font-medium text-[#3B82F6] hover:underline">
                        incident response service page.
                    </Link>
                </p>
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {responseServices.map((item) => (
                        <IconCard key={item.title} icon={item.icon} title={item.title} description={item.description} bullets={item.bullets} />
                    ))}
                </div>
            </section>

            {/* RETAINER */}
            <section id="retainer" className={`${sectionClass} scroll-mt-24`}>
                <SectionHeader
                    title="Annual Cyber Incident Response Retainer"
                    intro="A 12-month contract that puts your response team, service levels and escalation path in place before an attack."
                />
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {retainerTiers.map((tier) => (
                        <div key={tier.name} className={`flex h-full flex-col ${cardClass}`}>
                            <div className={iconBoxClass}>
                                <Icon icon="mdi:shield-check-outline" width={24} aria-hidden="true" />
                            </div>
                            <h3 className="mt-6 text-[18px] font-semibold text-white sm:text-[20px]">{tier.name}</h3>
                            <p className={`mt-2 ${bodyText}`}>{tier.audience}</p>
                            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[14px] leading-[1.7] text-[#9AA6CB] sm:text-[16px]">
                                {tier.bullets.map((b) => (
                                    <li key={b}>{b}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <p className={`mt-10 ${noteClass}`}>
                    Packages are subject to agreed scope, response-hour allocation, coverage conditions and contractual SLA. Extra hours, onsite mobilisation and
                    specialist services can be quoted separately.
                </p>
            </section>

            {/* 24x7 SLA */}
            <section className={sectionClass}>
                <SectionHeader title="24×7 Incident Response SLA" intro="Severity decides how quickly we acknowledge and mobilise." />
                <div className="mt-12 overflow-x-auto rounded-xl border border-[#1C2537]">
                    <table className="w-full min-w-[860px] border-collapse text-left text-[14px] sm:text-[16px]">
                        <thead className="bg-[#17193F] text-white">
                            <tr>
                                <th className="px-6 py-5 font-semibold">Severity</th>
                                <th className="px-6 py-5 font-semibold">Examples</th>
                                <th className="px-6 py-5 font-semibold">Acknowledge</th>
                                <th className="px-6 py-5 font-semibold">Triage</th>
                                <th className="px-6 py-5 font-semibold">Remote mobilisation</th>
                                <th className="px-6 py-5 font-semibold">Incident lead</th>
                            </tr>
                        </thead>
                        <tbody className="text-[#9AA6CB]">
                            {slaRows.map((row) => (
                                <tr key={row.severity} className="border-t border-[#1C2537] align-top">
                                    <td className="px-6 py-5 font-semibold text-white">{row.severity}</td>
                                    <td className="px-6 py-5">{row.examples}</td>
                                    <td className="px-6 py-5">{row.acknowledge}</td>
                                    <td className="px-6 py-5">{row.triage}</td>
                                    <td className="px-6 py-5">{row.mobilisation}</td>
                                    <td className="px-6 py-5">{row.lead}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className={`mt-10 ${noteClass}`}>
                    These are contractual targets, not guaranteed containment or recovery times. They depend on agreed scope, your access and information, and
                    response dependencies. Onsite times are agreed separately. Updates follow the contracted schedule.
                </p>
            </section>

            {/* METHODOLOGY */}
            <section className={sectionClass}>
                <SectionHeader title="Our Incident Response Methodology" intro="Six stages, from preparation to improvement." />
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {methodology.map((item, i) => (
                        <div key={item.title} className={`h-full ${cardClass}`}>
                            <div className={`${iconBoxClass} text-[15px] font-semibold`}>{i + 1}</div>
                            <h3 className="mt-6 text-[18px] font-semibold leading-snug text-white sm:text-[20px]">{item.title}</h3>
                            <p className={`mt-3 ${bodyText}`}>{item.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* WHAT YOU RECEIVE */}
            <section className={sectionClass}>
                <SectionHeader title="What You Receive" intro="Depending on the agreed scope." />
                <div className="mt-12 flex flex-wrap justify-center gap-6">
                    {deliverables.map((item) => (
                        <div
                            key={item.title}
                            className="flex w-full flex-col items-center gap-5 rounded-2xl border border-[#1C2537] bg-[#0B111D] p-7 text-center sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
                        >
                            <div className={iconBoxClass}>
                                <Icon icon={item.icon} width={24} aria-hidden="true" />
                            </div>
                            <p className="text-[16px] font-semibold leading-snug text-white sm:text-[18px]">{item.title}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* WHY CHOOSE */}
            <section className={sectionClass}>
                <SectionHeader
                    title="Why Choose ISECURION"
                    intro="Industries: Banking, NBFC and fintech, government, healthcare and pharma, manufacturing, IT and SaaS, telecom, critical infrastructure, retail and education."
                />
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {whyChoose.map((item) => (
                        <IconCard key={item.title} icon={item.icon} title={item.title} description={item.description} />
                    ))}
                </div>
            </section>

            {/* FAQ */}
            <div className="pb-10">
                <FAQSection variant="insight" title="Frequently Asked Questions: Incident response and retainers." faqs={incidentFaqs} />
            </div>

            {/* OFFICES AND AREAS SERVED */}
            <section className={sectionClass}>
                <SectionHeader
                    title="Our Offices and Areas Served"
                    intro="Incident response services from our Bengaluru headquarters and offices in Mumbai, Kolkata, Ahmedabad, Noida and the United States."
                />
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {offices.map((office) => (
                        <div key={office.city} className={`flex h-full flex-col ${cardClass}`}>
                            <div className={iconBoxClass}>
                                <Icon icon="mdi:map-marker-outline" width={24} aria-hidden="true" />
                            </div>
                            <h3 className="mt-6 text-[18px] font-semibold text-white sm:text-[20px]">{office.city}</h3>
                            <p className="mt-3 text-[14px] leading-[1.8] text-[#9AA6CB] sm:text-[16px]">{office.address}</p>
                            <a href={`tel:${office.phone.replace(/[^+\d]/g, "")}`} className="mt-3 text-[14px] text-[#8FB4FF] hover:underline sm:text-[16px]">
                                {office.phone}
                            </a>
                            {office.email && (
                                <a href={`mailto:${office.email}`} className="mt-1 break-all text-[14px] text-[#8FB4FF] hover:underline sm:text-[16px]">
                                    {office.email}
                                </a>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <h3 className="text-[18px] font-semibold text-white sm:text-[20px]">Indian cities</h3>
                    <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                        {indianCities.map((city) => (
                            <span key={city} className={chipClass}>
                                {city}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <h3 className="text-[18px] font-semibold text-white sm:text-[20px]">Countries</h3>
                    <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                        {countries.map((country) => (
                            <span key={country} className={chipClass}>
                                {country}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="mt-6 rounded-t-[40px] bg-black">
                <div className="mx-auto max-w-7xl px-6 pt-16 sm:px-8 sm:pt-20 lg:px-12">
                    <h2 className="max-w-[900px] text-[28px] font-semibold leading-[1.3] text-white sm:text-[42px]">
                        Be Prepared Before the Next Cyber Incident
                    </h2>
                    <p className="mt-6 max-w-[1100px] text-[15px] leading-[1.7] text-[#C9CED8] sm:text-[18px]">
                        Set up your annual incident response retainer, or talk to us about a current incident. Email{" "}
                        <a href="mailto:info@isecurion.com" className="text-[#3B82F6] hover:underline">
                            info@isecurion.com
                        </a>
                        .
                    </p>
                    <div className="mt-10 sm:pb-10">
                        <Link
                            href="/company/contact"
                            className="inline-flex items-center rounded-md border border-[#3A4255] px-4 py-2.5 text-[15px] font-medium text-white transition hover:border-[#5A6478] sm:text-[16px]"
                        >
                            Enquire about the Retainer
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default page;
