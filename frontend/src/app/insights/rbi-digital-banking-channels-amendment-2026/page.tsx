"use client";
import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";
import { useFormRedirect } from "../../../lib/formRedirect";
import { aiPoweredCyberattacksOnIndianBanks } from "../../../services/api/contact";

/* The design sets cards, tables and chips in Plus Jakarta Sans. */
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] });

interface AssessmentFormData {
    email: string;
    companyname: string;
    phoneNumber: string;
    organisationType: string;
    need: string;
    consent: boolean;
}

type CardItem = { id: string; icon: string; title: ReactNode; description: string };

/* ------------------------------------------------------------------ */
/* Shared styles                                                       */
/* ------------------------------------------------------------------ */

const fieldClassName =
    "h-[52px] w-full rounded-[10px] border border-[#29292C] bg-[#0A0303] px-3.5 text-[14px] text-white outline-none placeholder:text-[#A5A5A5] focus:border-[#527FC5] sm:text-[15px]";
const errorBorder = "border-[#EF5555] focus:border-[#EF5555]";
const labelClassName = "mb-2 block text-[14px] font-medium text-[#FEFEFE] sm:text-[16px]";
const introText = "text-[15px] leading-[1.8] text-[#D1D1D1] sm:text-[18px]";
const sectionClass = "mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20";
const cardBase = "flex h-full flex-col rounded-[20px] border p-6 sm:p-7";
const filledCard = "border-[#20273D] bg-[#0F1623]";
const outlineCard = "border-[#1A223C] bg-[#060D1B]";
const iconBoxClass =
    "flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#7C5CFF] to-[#2F7CFF] text-[#EEF1FF]";
const cardTitleClass = "mt-5 text-[18px] font-semibold leading-[1.25] text-white";
const cardTextClass = "text-[15px] leading-[1.7] text-[#9AA6CB] sm:text-[16px]";
const chipClass = "rounded-full border border-[#96A5FF57] px-3.5 py-1.5 text-[13px] text-[#E1E6FA] sm:text-[14px]";
const fourColumns = "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4";
const cardLinkClass = "text-[#8FB4FF] hover:underline";

/* ------------------------------------------------------------------ */
/* Hero data                                                           */
/* ------------------------------------------------------------------ */

const heroCities = [
    "Bengaluru",
    "Mumbai",
    "Delhi NCR",
    "Noida",
    "Gurugram",
    "Chennai",
    "Pune",
    "Kolkata",
    "Ahmedabad",
    "Jaipur",
    "Kochi",
    "Hyderabad",
];

const heroSquares = [
    "left-[1%] top-[8%]",
    "left-[29%] top-[8%]",
    "left-[43%] top-[8%]",
    "left-[64%] top-[8%]",
    "left-[15%] top-[16%]",
    "left-[36%] top-[16%]",
    "left-[22%] top-[24%]",
    "left-[36%] top-[24%]",
    "left-[1%] top-[32%]",
    "left-[8%] top-[32%]",
    "left-[29%] top-[40%]",
    "left-[22%] top-[48%]",
];

const bankOptions = [
    "Commercial banks",
    "Small finance banks",
    "Payments banks",
    "Local area banks",
    "Regional rural banks",
    "Urban co-operative banks",
    "Rural co-operative banks",
];

const needOptions = ["RBI security audit", "GAICA assessment", "VAPT and API testing", "vCISO advisory", "Other"];

/* ------------------------------------------------------------------ */
/* Section data (text exactly as in the design)                        */
/* ------------------------------------------------------------------ */

const paragraphEightRows = [
    ["IT outsourcing", "Managing Risks in Outsourcing Directions, 28 November 2025", "Vendor contracts and oversight"],
    [
        "Cybersecurity and technology risk",
        "Cybersecurity, Technology: Risk, Resilience and Assurance Framework Directions, 31 July 2026",
        "Governance, controls, resilience",
    ],
    ["Payment security", "Digital Payment Security Controls Directions, 31 July 2026", "Internet, mobile and payment channels"],
    ["Fraud", "Fraud Risk Management Directions, 31 July 2026", "Monitoring and response"],
];

const circularRows = [
    ["Commercial banks", "RBI/DOR/2026-27/353"],
    ["Small finance banks", "RBI/DOR/2026-27/354"],
    ["Payments banks", "RBI/DOR/2026-27/355"],
    ["Local area banks", "RBI/DOR/2026-27/356"],
    ["Regional rural banks", "RBI/DOR/2026-27/357"],
    ["Urban co-operative banks", "RBI/DOR/2026-27/358"],
    ["Rural co-operative banks", "RBI/DOR/2026-27/359"],
];

const gaicaCards: CardItem[] = [
    {
        id: "transactional",
        icon: "mdi:shield-check-outline",
        title: "Transactional banking",
        description: "Prior RBI approval is needed. Apply through PRAVAAH with the supporting documents.",
    },
    {
        id: "view-only",
        icon: "mdi:shield-check-outline",
        title: "View-only banking",
        description: "The 2025 Directions require reporting to RBI with a GAICA report after the decision to launch.",
    },
    {
        id: "certification",
        icon: "mdi:shield-check-outline",
        title: "Independent certification",
        description: "The GAICA report is certified by a third-party CERT-In empanelled auditor.",
    },
    {
        id: "baseline",
        icon: "mdi:shield-check-outline",
        title: "Updated baseline",
        description: "Assess against the rules now listed in paragraph 8.",
    },
];

const checklistRows = [
    ["1", "Identify the Direction that applies to your bank"],
    ["2", "Update policy and procedure references"],
    ["3", "Re-map controls and evidence to the referenced rules"],
    ["4", "Test internet banking, mobile apps and APIs"],
    ["5", "Review IT outsourcing contracts"],
    ["6", "Report gaps and remediation owners to senior management"],
];

const helpCards: CardItem[] = [
    {
        id: "rbi-audit",
        icon: "mdi:shield-check-outline",
        title: (
            <Link href="/services/rbi-security-audit" className={cardLinkClass}>
                RBI security audit
            </Link>
        ),
        description: "Gap assessment and audit readiness against applicable RBI Directions.",
    },
    {
        id: "gaica",
        icon: "mdi:shield-check-outline",
        title: "GAICA assessment",
        description: "Review of technology controls for digital channel launches.",
    },
    {
        id: "vapt",
        icon: "mdi:shield-check-outline",
        title: (
            <>
                <Link href="/services/vulnerability-assessment-penetration-testing" className={cardLinkClass}>
                    VAPT
                </Link>{" "}
                and{" "}
                <Link href="/services/vulnerability-assessment-penetration-testing" className={cardLinkClass}>
                    API testing
                </Link>
            </>
        ),
        description: "Testing of web, mobile, API and payment interfaces.",
    },
    {
        id: "vciso",
        icon: "mdi:shield-check-outline",
        title: (
            <Link href="/services/vciso" className={cardLinkClass}>
                vCISO advisory
            </Link>
        ),
        description: "Policy updates, remediation planning and reporting.",
    },
];

/* The design shows the questions only. The answers are drafts based on the page text and need approval. */
const rbiFaqs = [
    {
        question: "What did RBI change on 29 December 2026?",
        answer: "RBI issued seven Amendment Directions that replace paragraph 8 of the Digital Banking Channels Authorisation Directions, 2025, so it refers to the current rules on IT outsourcing, cybersecurity, digital payment security and fraud risk management.",
    },
    {
        question: "When do the amendments take effect?",
        answer: "They are effective immediately from 29 December 2026.",
    },
    {
        question: "Which banks are covered?",
        answer: "Commercial, small finance, payments, local area, regional rural, urban co-operative and rural co-operative banks.",
    },
    {
        question: "Is the GAICA report a new requirement?",
        answer: "No. It was already part of the 2025 Directions. The amendment updates the technology rules in paragraph 8 that the assessment refers to.",
    },
    {
        question: "Who can certify a GAICA report?",
        answer: "A third-party CERT-In empanelled auditor.",
    },
    {
        question: "What should banks do first?",
        answer: "Identify the Direction for your bank category, update policy references, and run a gap assessment against the referenced rules.",
    },
];

const offices: CardItem[] = [
    {
        id: "bengaluru",
        icon: "mdi:map-marker",
        title: "Bengaluru",
        description: "37, Judicial Layout 2nd Phase, Kanakapura Main Rd, Thalaghattapura, Karnataka 560109",
    },
    {
        id: "mumbai",
        icon: "mdi:map-marker",
        title: "Mumbai",
        description: "Millennial POD, A-203, A Wing, Boomerang, Chandivali Farm Road, Andheri East, Maharashtra 400072",
    },
    {
        id: "kolkata",
        icon: "mdi:map-marker",
        title: "Kolkata",
        description: "Arch Square, 8th Floor, Unit 809, Tower 1, Salt Lake City, Sector V, West Bengal 700091",
    },
    {
        id: "ahmedabad",
        icon: "mdi:map-marker",
        title: "Ahmedabad",
        description: "GF-001 Mauryansh Elanza, Shyamal Cross Road, Satellite, Gujarat 380015",
    },
    {
        id: "noida",
        icon: "mdi:map-marker",
        title: "Noida",
        description: "5006, 5th Floor, Nukleus Tower, Plot No. 29, Sector 142, Uttar Pradesh 201305",
    },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function SectionHeader({ title, intro }: { title: string; intro: string }) {
    return (
        <div className="mb-10 text-center sm:mb-14 lg:text-left">
            <h2 className="text-white lg:max-w-[830px] lg:!leading-[58px]">{title}</h2>
            <p className={`mt-4 sm:mt-5 ${introText}`}>{intro}</p>
        </div>
    );
}

function CardGrid({ items, className, filled = false }: { items: CardItem[]; className: string; filled?: boolean }) {
    return (
        <div className={`${jakarta.className} ${className}`}>
            {items.map((item) => (
                <div key={item.id} className={`${cardBase} ${filled ? filledCard : outlineCard}`}>
                    <div className={iconBoxClass}>
                        <Icon icon={item.icon} width={26} height={26} aria-hidden="true" />
                    </div>
                    <h3 className={cardTitleClass}>{item.title}</h3>
                    <p className={`mt-3 ${cardTextClass}`}>{item.description}</p>
                </div>
            ))}
        </div>
    );
}

/* Wide tables scroll sideways inside their own box on small screens. */
function DataTable({ label, head, rows, columnWidths, minWidth = "min-w-[640px]" }: { label: string; head: string[]; rows: string[][]; columnWidths: string[]; minWidth?: string }) {
    return (
        <div
            role="region"
            aria-label={label}
            tabIndex={0}
            className={`${jakarta.className} overflow-x-auto rounded-[20px] border border-[#1A223C]`}
        >
            <table className={`w-full ${minWidth} border-collapse text-left text-[15px] leading-[1.7] sm:text-[17px] lg:text-[18px]`}>
                <thead className="bg-[#191A40] text-white">
                    <tr>
                        {head.map((cell, i) => (
                            <th key={cell} scope="col" className={`px-4 py-4 font-semibold sm:px-6 sm:py-5 ${columnWidths[i]}`}>
                                {cell}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="text-[#9AA6CB]">
                    {rows.map(([first, ...rest]) => (
                        <tr key={first} className="border-t border-[#1A223C] align-top">
                            <th scope="row" className="px-4 py-4 font-semibold text-white sm:px-6 sm:py-5">
                                {first}
                            </th>
                            {rest.map((cell) => (
                                <td key={cell} className="px-4 py-4 sm:px-6 sm:py-5">
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function Note({ children }: { children: ReactNode }) {
    return (
        <p className="mt-10 rounded-xl border-l-4 border-l-[#0FEADB] bg-[#081B2A] px-5 py-5 text-[14px] leading-[1.6] text-[#D1D1D1] sm:mt-12 sm:px-6 sm:text-[15px]">
            {children}
        </p>
    );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function RbiDigitalBankingAmendmentPage() {
    const [turnstileToken, setTurnstileToken] = useState("");
    const [loading, setLoading] = useState(false);
    const turnstileRef = useRef<TurnstileInstance>(null);
    const { success, failure } = useFormRedirect();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<AssessmentFormData>({ mode: "onChange" });

    const submit = async (data: AssessmentFormData) => {
        setLoading(true);
        try {
            // TODO: replace with this page's own endpoint; enquiries are currently labelled as the Indian banks page.
            const response = await aiPoweredCyberattacksOnIndianBanks({ ...data, turnstileToken });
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
            <section className="relative overflow-hidden bg-[radial-gradient(ellipse_24%_40%_at_50%_0%,rgba(125,52,66,0.85)_0%,transparent_100%),radial-gradient(ellipse_34%_75%_at_46%_12%,#2B1F42_0%,transparent_100%)]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#3B5B7A_1px,transparent_1px)] [background-size:23px_23px] [mask-image:linear-gradient(180deg,black_60%,transparent)]"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
                    {heroSquares.map((pos) => (
                        <span key={pos} className={`absolute h-20 w-20 border border-[#2A3A8C]/50 ${pos}`} />
                    ))}
                </div>
                <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-6 lg:px-8 lg:pb-28">
                    <div className="col-span-full">
                        <InsightBreadcrumb currentPage="RBI Digital Banking Amendment" />
                    </div>

                    {/* Left column */}
                    <div className="text-center lg:pt-2 lg:text-left">
                        <h1 className="!text-[28px] !font-semibold !leading-[1.35] text-white sm:!text-[38px] lg:!text-[36px] xl:!text-[42px]">
                            RBI Digital Banking Channels Amendment 2026: What Banks Must Do Now
                        </h1>
                        <div className="mt-6 space-y-8 text-[15px] leading-[1.8] text-[#D1D1D1] sm:text-[18px]">
                            <p>
                                On 29 December 2026, the Reserve Bank of India issued seven Amendment Directions to its Digital Banking Channels Authorisation
                                Directions, 2025. They take effect immediately and point banks to the current technology, payment security and fraud rules.
                            </p>
                            <p>
                                If you run internet banking or mobile banking, check your policies, control evidence and vendor arrangements. An RBI security
                                audit can show where the gaps are. Support it with VAPT, application and API testing and vCISO advisory.
                            </p>
                        </div>

                        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                            <Link
                                href="/company/contact"
                                className="flex w-fit items-center gap-1.5 rounded-[10px] bg-white px-6 py-3 text-[15px] font-medium text-[#31435C]"
                            >
                                Request an Assessment
                                <Icon icon="mdi:arrow-right" width={16} aria-hidden="true" />
                            </Link>
                            <Link
                                href="#compliance-checklist"
                                className="flex w-fit items-center rounded-[10px] border border-[#FFFFFF29] px-7 py-3 text-[15px] font-medium text-white"
                            >
                                See the Checklist
                            </Link>
                        </div>

                        <div className={`${jakarta.className} mt-10 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 lg:justify-start`}>
                            {heroCities.map((city) => (
                                <span key={city} className={`${chipClass} bg-[#0B0A24]`}>
                                    {city}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Assessment form */}
                    <div className="h-fit rounded-[23px] lg:mt-6 border border-white/5 bg-[#202123] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-9">
                        <h2 className="!font-[Inter] !text-[18px] !font-semibold !leading-snug text-white sm:!text-[22px]">
                            Request an RBI readiness assessment
                        </h2>
                        <p className="mt-2 text-[14px] text-[#D1D1D1] sm:text-[18px]">
                            Strengthen banking security and compliance readiness.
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
                                    <label htmlFor="organisationType" className={labelClassName}>
                                        Type of bank <span className="text-[#EF5555]">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="organisationType"
                                            defaultValue=""
                                            {...register("organisationType", {
                                                required: "Please select your type of bank",
                                            })}
                                            className={`${fieldClassName} appearance-none pr-10 ${errors.organisationType ? errorBorder : ""}`}
                                        >
                                            <option value="" disabled>
                                                Select
                                            </option>
                                            {bankOptions.map((o) => (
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
                                    {errors.organisationType && <p className="mt-1 text-[11px] text-[#EF5555]">{errors.organisationType.message}</p>}
                                </div>
                            </div>

                            <div>
                                <label htmlFor="need" className={labelClassName}>
                                    What do you need? <span className="text-[#EF5555]">*</span>
                                </label>
                                <div className="relative">
                                    <select id="need" defaultValue="" {...register("need", { required: "Please select what you need" })} className={`${fieldClassName} appearance-none pr-10 ${errors.need ? errorBorder : ""}`}>
                                        <option value="">Select</option>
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
                                {loading ? "Submitting..." : "Request a Quote"}
                                {!loading && <Icon icon="mdi:arrow-right" width={18} />}
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <section className={sectionClass}>
                <SectionHeader
                    title="What paragraph 8 now refers to"
                    intro="The amendment replaces paragraph 8. Referenced rules apply as amended from time to time."
                />
                <DataTable
                    label="Rules referenced by paragraph 8"
                    head={["Area", "Rules (commercial bank version)", "Check"]}
                    rows={paragraphEightRows}
                    columnWidths={["w-[24%]", "w-[51%]", "w-[25%]"]}
                />
                <Note>
                    The exact references differ by bank category. Some categories are directed to specified chapters of the Urban Co-operative Bank Directions, so
                    read your own Direction.
                </Note>
            </section>

            <section className={sectionClass}>
                <SectionHeader title="Which banks are covered" intro="Seven entity-wise circulars, all dated 29 December 2026." />
                <DataTable
                    label="Circulars by bank category"
                    head={["Bank category", "Circular"]}
                    rows={circularRows}
                    columnWidths={["w-1/2 sm:w-[52.5%]", ""]}
                    minWidth="min-w-0"
                />
            </section>

            <section className={sectionClass}>
                <SectionHeader
                    title="GAICA and launching digital channels"
                    intro="The Gap Assessment and Internal Controls Adequacy (GAICA) report is not new, but the rules it refers to have been updated."
                />
                <CardGrid items={gaicaCards} className={fourColumns} filled />
            </section>

            <section id="compliance-checklist" className={`${sectionClass} scroll-mt-16`}>
                <SectionHeader title="Compliance checklist" intro="A practical order of work for compliance, IT and audit teams." />
                <DataTable
                    label="Compliance checklist"
                    head={["Step", "Action"]}
                    rows={checklistRows}
                    columnWidths={["w-[72px] sm:w-[164px]", ""]}
                    minWidth="min-w-0"
                />
            </section>

            <section className={sectionClass}>
                <SectionHeader title="How ISECURION helps" intro="Audit and testing support from a CERT-In empanelled firm." />
                <CardGrid items={helpCards} className={fourColumns} filled />
                <Note>
                    Planning your next audit? See our{" "}
                    <Link href="/services/rbi-security-audit" className="font-medium text-[#0F66EA] hover:underline">
                        RBI security audit services.
                    </Link>
                </Note>
            </section>

            {/* FAQ: shared component, sized up here to match the design */}
            <div className="[&_section>div]:px-4 sm:[&_section>div]:px-6 lg:[&_section>div]:px-8 [&_div:has(>h2)]:max-w-[960px] [&_h2]:mx-auto [&_h2]:max-w-none [&_h2]:text-center lg:[&_h2]:text-left [&_div:has(>h2)]:mx-auto lg:[&_div:has(>h2)]:mx-0 sm:[&_button]:min-h-[78px] sm:[&_button>span:first-child]:px-6 sm:[&_button>span:first-child]:text-[17px] sm:[&_button>span:last-child]:w-[86px] sm:[&_button>span:last-child]:text-[34px]">
                <FAQSection variant="insight" title="Frequently Asked Questions: RBI digital banking amendment 2026." faqs={rbiFaqs} />
            </div>

            <section className={sectionClass}>
                <SectionHeader title="Our offices and areas served" intro="RBI compliance and cybersecurity services across India." />
                <CardGrid items={offices} className={fourColumns} />
            </section>

            {/* CTA */}
            <section className="mt-6 rounded-t-[40px] bg-black">
                <div className="mx-auto max-w-7xl px-6 pb-12 pt-14 sm:px-8 sm:pt-[70px] lg:px-12">
                    <h2 className="!font-[Inter] !text-[28px] !font-semibold !leading-[1.3] text-white sm:!text-[42px]">
                        Is your bank ready for the updated RBI rules?
                    </h2>
                    <p className="mt-6 text-[15px] leading-[1.7] text-[#D1D1D1] sm:text-[18px]">
                        Find the gaps before your next audit.
                    </p>
                    <Link
                        href="/company/contact"
                        className="mt-8 inline-flex items-center rounded-[10px] border border-[#3A4255] px-5 py-3.5 text-[15px] font-medium text-white transition hover:border-[#5A6478]"
                    >
                        Contact ISECURION
                    </Link>
                </div>
            </section>
        </div>
    );
}
