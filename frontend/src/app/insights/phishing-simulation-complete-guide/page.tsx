"use client";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import WordReveal, {
    Animation,
    AnimatedCard,
    LeftAnimation,
    GradientIcon,
    RightAnimation,
} from "../../../components/ui/Animation";
import InsightCTA from "../../../components/ui/InsightCTA";
import FAQSection from "../../../components/sections/FAQSection";


interface ContactFormData {
    email: string;
    companyname?: string;
    need: string;
    country?: string;
    turnstileToken: string;
    consent: boolean;
}

const links = {
    drosera: "https://drosera.ai/",
    phishingSimulation: "https://drosera.ai/phishing-simulation",
    awarenessTraining: "https://drosera.ai/security-awareness-lms",
    lms: "https://lms.drosera.ai/",
};

const needs = [
    "Phishing Simulation Program",
    "Multilingual Security Awareness Training",
    "Security Awareness LMS",
    "Full Human Risk Management Program",
    "General Consultation",
];

const countries = [
    "India",
    "Singapore",
    "Australia",
    "European Union",
    "USA",
    "UK",
    "UAE / GCC",
    "Other",
];

const serviceAreas = [
    "India",
    "USA",
    "UK",
    "EU",
    "GCG",
    "Singapore",
    "Australia"
];

const reasons = [
    "What phishing is and why simulation beats annual training alone",
    "Fifteen types of phishing, from email to deepfake voice fraud",
    "The step-by-step playbook attackers follow after a click",
    "Twelve prevention steps that combine technology and people",
    "How multilingual awareness training and an LMS close the loop",
];

const STATS = [
    {
        value: "15 ",
        label: "Phishing Types Explained in This Guide",
        color: "text-[#0F66EA]",
    },
    {
        value: "12",
        label: "Practical Steps to Prevent Phishing",
        color: "text-[#C8912A]",
    },
    {
        value: "3 Pillars",
        label: "Simulation, Training & LMS in One Platform",
        color: "text-[#3B9E6A]",
    },
    {
        value: "Multilingual",
        label: "Training in the Languages Your Workforce Speaks",
        color: "text-[#E24B4A]",
    },
];

const phishingTypes = [
    {
        id: 1,
        title: "Email Phishing",
        description:
            "The classic mass campaign: a generic message impersonating a bank, courier, cloud service or HR portal, sent to thousands of recipients in the hope that a few respond.",
    },
    {
        id: 2,
        title: "Spear Phishing",
        description:
            "A targeted message built around a specific person, using their name, role, projects and colleagues scraped from LinkedIn, company websites and past breaches.",
    },
    {
        id: 3,
        title: "Whaling",
        description:
            "Spear phishing aimed at senior executives, board members or finance heads, where a single compromised account carries outsized authority and access.",
    },
    {
        id: 4,
        title: "Business Email Compromise",
        description:
            "Impersonation of a CEO, vendor or finance contact to redirect payments or change bank details. BEC often contains no malware at all, which is why it slips past technical controls.",
    },
    {
        id: 5,
        title: "Smishing (SMS)",
        description:
            "Text messages about failed deliveries, toll or tax dues, KYC updates or bank alerts, containing short links. Phones show less sender detail, so victims have fewer clues.",
    },
    {
        id: 6,
        title: "Vishing (Voice)",
        description:
            'Phone calls from "the bank\'s fraud team" or "IT support", using urgency and authority to extract OTPs, passwords or remote-access approvals.',
    },
    {
        id: 7,
        title: "Quishing (QR Codes)",
        description:
            "Malicious QR codes in emails, on posters, parking meters or restaurant tables. Scanning moves the victim to a personal phone, outside corporate email and web filters.",
    },
    {
        id: 8,
        title: "Messaging-App Phishing",
        description:
            "Impersonation of a manager or colleague on WhatsApp, Telegram or Teams, asking for gift cards, urgent payments or a quick favour. The informal tone lowers defences.",
    },

];


const methodologySteps = [
    {
        number: "01",
        step: "Phase 01",
        title: "Reconnaissance",
        description:
            "Attackers harvest employee names, titles, email formats, vendors and tools from LinkedIn, company websites, job postings and leaked databases. The richer the picture, the more believable the lure. Public information about an upcoming merger, a new ERP rollout or a recent hire becomes a ready-made pretext.",
        side: "left",
    },
    {
        number: "02",
        step: "Phase 02",
        title: "Infrastructure Setup",
        description:
            "They register lookalike domains (a swapped letter, an added hyphen, a different top-level domain), configure mail servers with valid SPF and DKIM so messages look authentic, and deploy phishing kits that clone real login pages. Some compromise a legitimate third-party account first, so the message arrives from a genuine, trusted address.",
        side: "right",
    },
    {
        number: "03",
        step: "Phase 03",
        title: "Crafting the Lure",
        description:
            (`The message is built around a psychological trigger: urgency ("account suspended in 2 hours"), authority ("from the CFO"), fear ("unusual sign-in detected"), curiosity ("salary revision attached") or reward ("bonus payout"). Generative AI now makes grammar-perfect text in any language available to everyone.`),
        side: "left",
    },
    {
        number: "04",
        step: "Phase 04",
        title: "Delivery",
        description:
            "Messages are sent in small batches and timed to working hours to avoid reputation-based blocking. Links are often hidden behind URL shorteners, redirectors or legitimate services such as file-sharing platforms, so the visible domain looks harmless.",
        side: "right",
    },
    {
        number: "05",
        step: "Phase 05",
        title: "Capture",
        description:
            "The victim's credentials, MFA tokens or session cookies are captured in real time and forwarded to the attacker, often through a Telegram bot or an automated panel. With AiTM kits, access is gained within seconds of the victim signing in.",
        side: "left",
    },
    {
        number: "06",
        step: "Phase 06",
        title: "Foothold and Persistence",
        description:
            "Once inside a mailbox, attackers create hidden forwarding rules, register their own MFA device or grant malicious OAuth app consent, so access survives a password reset. They read months of email to learn how payments, approvals and vendors work.",
        side: "right",
    },
    {
        number: "07",
        step: "Phase 07",
        title: "Lateral Movement and Monetisation",
        description:
            "The compromised account is used to phish colleagues and partners from a trusted address, escalate privileges, exfiltrate data, deploy ransomware or intercept a real invoice and swap the bank details. By the time finance notices, the money has usually moved through several accounts.",
        side: "left",
    },
];

const preventionControls = [
    {
        id: 1,
        category: "Technical Controls",
        accent: "#0FEADB",
        items: [
            <>
                <strong>Harden email authentication.</strong> Publish SPF, DKIM and
                DMARC (moving to a reject policy) so attackers cannot easily spoof
                your domain to your customers and staff.
            </>,
            <>
                <strong>Deploy advanced email and web filtering.</strong> Use gateways
                that perform attachment sandboxing, link rewriting and time-of-click
                URL checks, and tag external senders clearly.
            </>,
            <>
                <strong>Enforce phishing-resistant MFA.</strong> Prefer FIDO2 security
                keys or passkeys over SMS and push approvals, and use number matching
                to blunt MFA fatigue. Apply conditional-access rules for risky
                sign-ins.
            </>,
            <>
                <strong>Protect endpoints and browsers.</strong> Keep EDR active,
                block macros from the internet, restrict script execution and patch
                promptly, so that a click does not automatically become a compromise.
                Continuously monitor through a{" "}
                <Link href="/services/managed-security-services" className="text-[#0F66EA] underline underline-offset-2">
                    managed SOC / MSSP
                </Link>{" "}
                that shortens the time to detect and contain.
            </>,
            <>
                <strong>Limit blast radius.</strong> Apply least privilege, separate
                admin accounts, segment networks and restrict third-party OAuth app
                consent so one stolen account cannot reach everything.
            </>,
        ],
    },
    {
        id: 2,
        category: "Process Controls",
        accent: "#0F66EA",
        items: [
            <>
                <strong>Verify payment and bank-detail changes out of band.</strong>{" "}
                Require a call-back on a known number and dual approval for transfers
                above a threshold. This single control defeats most BEC.
            </>,
            <>
                <strong>Make reporting effortless.</strong> Provide a one-click
                "report phishing" button and a clear escalation path, and acknowledge
                every report so people see it matters.
            </>,
            <>
                <strong>Prepare an incident response plan.</strong> Define exactly
                what happens when someone clicks: isolate the device, reset
                credentials, revoke sessions, hunt for the same message elsewhere.
                Rehearse it. Our{" "}
                {/* <span className="text-[#0F66EA] underline underline-offset-2"> */}
                    Incident response and DFIR specialists
                {/* </span>{" "} */}
                help build and test these playbooks.
            </>,
            <>
                <strong>Test your defences regularly.</strong> Periodic{" "}
                <Link href="/services/vulnerability-assessment-penetration-testing" className="text-[#0F66EA] underline underline-offset-2">
                    VAPT
                </Link>{" "}
                and attack simulations reveal whether filters, MFA and monitoring
                behave as intended.
            </>,
        ],
    },
    {
        id: 3,
        category: "People Controls",
        accent: "#7D70F0",
        items: [
            <>
                <strong>Run continuous phishing simulations.</strong> Send realistic,
                varied campaigns throughout the year and measure click, submission
                and reporting behavior.
            </>,
            <>
                <strong>Deliver targeted, multimodal awareness training.</strong> Give
                people short, relevant content in the language they think in,
                triggered by their actual behavior.
            </>,
            <>
                <strong>Build a no-blame reporting culture.</strong> Reward employees
                who report, including those who clicked and reported quickly. Fear
                makes people hide mistakes; speed is what limits damage.
            </>,
        ],
    },
];

const redflags = [
    {
        id: 1,
        category: "Warning Signs",
        accent: "#C8912A",
        items: [
            <>
                <strong>Pressure and urgency - </strong>
                threats of suspension, deadlines measured in hours, or requests to keep the matter confidential
            </>,
            <>
                <strong>Unexpected requests - </strong>
                payment changes, gift-card purchases, credential "re-validation" or sudden file-sharing from someone you rarely hear from
            </>,
            <>
                <strong>Sender mismatch - </strong>
                a display name that looks right but an address or reply-to domain that does not, or a domain with a subtle misspelling
            </>,
            <>
                <strong> Suspicious links - </strong>hover to preview the real destination; be wary of shortened links, odd subdomains & login pages reached from an email rather than a bookmark
            </>,
            <>
                <strong>Unusual attachments - </strong> HTML files, password-protected archives, or Office files asking you to "enable content"
            </>,
            <>
                <strong>Out-of-character tone - </strong>a manager who never messages on WhatsApp suddenly doing so, or a vendor changing bank details by email only
            </>
        ],
    },

];

const compliance = [
    {
        id: 1,
        category: "Frameworks That Reference Awareness and Training",
        accent: "#3B9E6A",
        items: [
            <>
                <strong className="font-semibold text-white">India:  </strong>
                RBI cybersecurity guidelines for banks and NBFCs, the DPDP Act 2023's "reasonable security safeguards", SEBI cyber resilience expectations and CERT-In directions
            </>,
            <>
                <strong className="font-semibold text-white">International standards: </strong>
                ISO 27001, SOC 2 and NIST CSF all treat awareness and training as a foundational control
            </>,
            <>
                <strong className="font-semibold text-white">  EU and UK: </strong>
                GDPR's "appropriate technical and organisational measures" and UK Cyber Essentials
            </>,
            <>
                <strong className="font-semibold text-white">GCC, Singapore and Australia:</strong> NESA, SAMA, MAS TRM and APRA-aligned expectations
            </>,
            <>
                <strong className="font-semibold text-white"> Cyber insurance:</strong> underwriters increasingly ask for proof of active phishing simulation and training before offering favourable terms
            </>,
        ],
    },

];

const drosera = [
    {
        id: 1,
        category: "PILLAR 1 - Phishing Simulation",
        accent: "#0FEADB",
        items: [
            <>
                <strong className="font-semibold text-white">Template library and AI Template Creator</strong>  to build scenarios specific to your industry, region and current threat trends
            </>,
            <>
                <strong className="font-semibold text-white">Landing pages and email templates</strong>  that mimic real credential-harvesting and invoice-fraud attempts
            </>,
            <>
                <strong className="font-semibold text-white">Campaign health tracking </strong>  across running, scheduled, draft and completed campaigns
            </>,
            <>
                <strong className="font-semibold text-white">Risk severity scoring</strong>  and department-level exposure, since finance, HR and IT face different threats
            </>,
            <>
                <strong className="font-semibold text-white">IAM directory and SMTP integration</strong>  for simple user management and reliable delivery
            </>,
        ],
    },
    {
        id: 2,
        category: "PILLAR 2 - Multilingual Security Awareness Training",
        accent: "#7D70F0",
        items: [
            <>
                <strong className="font-semibold text-white">Multilingual content and simulations </strong>{" "}
                that meet distributed and regional workforces where they are
            </>,
            <>
                <strong className="font-semibold text-white"> Behavior-driven assignment - </strong>employees who click receive relevant, immediate content
            </>,
            <>
                <strong className="font-semibold text-white">Coverage of real threats,</strong>  from phishing, smishing and vishing to social engineering and everyday security hygiene
            </>,
            <>
                <strong className="font-semibold text-white">Continuous reinforcement </strong>
                that builds habit instead of a once-a-year module
            </>,
            <>
                <strong className="font-semibold text-white">Delivery into your existing learning environment,</strong>
                with no need to migrate employees to a new platform
            </>,
        ],
    },
    {
        id: 3,
        category: "PILLAR 3 - Security Awareness LMS",
        accent: "#3B9E6A",
        items: [
            <>
                <strong className="font-semibold text-white">Centralised curriculum management</strong>  instead of spreadsheets and disconnected reminders
            </>,
            <>
                <strong className="font-semibold text-white">Completion tracking </strong>
                tied directly to simulation results
            </>,
            <>
                <strong className="font-semibold text-white">Real-time organization risk score,</strong>
                individual user risk profiles and department-level reporting
            </>,
            <>
                <strong className="font-semibold text-white">Executive-ready reports</strong>
                for leadership, auditors and board communication
            </>,
        ],
    },
];

const simulationBenefits = [
    <>
        <strong className="font-semibold text-white">Realism.</strong> Templates
        should mirror the threats your people actually face: invoice fraud for
        finance, payroll and benefits lures for HR, shared-document notices for
        everyone, delivery SMS for field staff.
    </>,
    <>
        <strong className="font-semibold text-white">Variety of difficulty.</strong>{" "}
        Mix obvious and subtle lures so you learn where the real weak points are
        rather than only confirming that easy attacks fail.
    </>,
    <>
        <strong className="font-semibold text-white">Multiple channels.</strong>{" "}
        Email is the baseline, but smishing, voice and QR scenarios reflect modern
        attacker behavior.
    </>,
    <>
        <strong className="font-semibold text-white">Immediate feedback.</strong>{" "}
        A short, friendly teachable moment right after a click is the most
        effective training you can deliver.
    </>,
    <>
        <strong className="font-semibold text-white">Frequency.</strong> Smaller
        recurring campaigns beat one big annual test, because they build habit
        and make results comparable over time.
    </>,
    <>
        <strong className="font-semibold text-white">Ethics and trust.</strong>{" "}
        Avoid lures that exploit real emergencies or sensitive personal matters,
        and communicate the program's purpose to staff so it supports a positive
        culture.
    </>,
];

const simulationMetrics = [
    <>
        <strong className="font-semibold text-white">Click rate</strong> - who
        followed the link or opened the attachment
    </>,
    <>
        <strong className="font-semibold text-white">
            Credential-submission rate
        </strong>{" "}
        - who went further and entered data, the stronger indicator of real risk
    </>,
    <>
        <strong className="font-semibold text-white">Reporting rate</strong> -
        who reported the message, and how quickly. Rising reporting is the
        clearest sign of a maturing security culture
    </>,
    <>
        <strong className="font-semibold text-white">Repeat-clicker profile</strong>{" "}
        - individuals and departments who need extra support
    </>,
    <>
        <strong className="font-semibold text-white">Trend over time</strong> -
        whether organization-wide risk is moving down campaign after campaign
    </>,
];

const phishingServices = [
    {
        id: 1,
        title: "Baseline Assessment",
        description:
            "We start with a baseline simulation to establish your current human risk score, giving you a measurable starting point and a defensible benchmark.",
    },
    {
        id: 2,
        title: "Custom Campaign Design",
        description:
            "Scenarios tailored to your sectors, roles and regions, including multi-channel and regional-language lures that reflect how attackers target you.",
    },
    {
        id: 3,
        title: "Training Program Design",
        description:
            "Targeted, multilingual learning paths delivered through Drosera, aligned to the behaviors your simulations reveal.",
    },
    {
        id: 4,
        title: "Board and Audit Reporting",
        description:
            "Clear reporting for leadership and auditors, mapped to ISO 27001, RBI, DPDP, GDPR and other frameworks relevant to you.",
    },
];

const faqs = [
    {
        question: "What is phishing simulation?",
        answer:
            "Phishing simulation is the practice of sending controlled, realistic fake phishing messages to employees to measure how they respond. Results such as clicks, credential submissions and reports are scored and used to assign targeted training and track human risk over time.",
    },
    {
        question: "How often should an organization run phishing simulations?",
        answer:
            "Most mature programs run simulations at least monthly or quarterly, varying templates, difficulty and target groups. Continuous, smaller campaigns produce better behavior change than a single large annual test.",
    },
    {
        question: "What is a good phishing click rate?",
        answer:
            "Baselines vary by industry and template difficulty, so the trend matters more than any single number. A healthy program shows falling click and credential-submission rates and a rising reporting rate over successive campaigns.",
    },
    {
        question: "Does Drosera support multilingual security awareness training?",
        answer:
            "Yes. Drosera supports multilingual security awareness training and phishing simulation so employees can learn and be tested in a language they understand. Contact ISECURION to confirm the languages available for your workforce.",
    },
    {
        question: "Will phishing simulation get employees into trouble?",
        answer:
            "It should not. Well-run programs are built on learning, not punishment. Employees who click receive immediate, relevant guidance, and the focus is on building a culture where reporting suspicious messages is rewarded.",
    },
    {
        question: "How do I get started with Drosera and ISECURION?",
        answer: (
      <>
        Book a free demo on{" "}
        <Link
          href="https://drosera.ai/"
          className="text-primary underline"
          target="_blank"
          rel="noopener noreferrer"
        >
           drosera.ai
        </Link>{' '}or{' '}
        <Link href="/company/contact"
          className="text-primary underline"
          target="_blank"
          rel="noopener noreferrer">
            contact ISECURION.
        </Link>{' '}
        A typical engagement begins with a baseline phishing simulation to establish your current human risk score, followed by targeted training and recurring campaigns.
      </>
    ),
    },

];

const PhishingCard = ({
    item,
}: {
    item: (typeof phishingTypes)[number];
}) => {
    return (
        <div className="h-full rounded-[16px] border border-[#96A5FF29] bg-[#060D1B] p-5 transition-colors duration-300 hover:border-[#34465E] sm:p-6">
            <h3 className="text-[16px] font-semibold leading-[1.5] text-white sm:text-lg">
                {item.title}
            </h3>

            <p className="mt-2 text-[14px] leading-[1.8] text-[#9AA6CB] sm:text-base sm:leading-[1.9] lg:max-w-[450px]">
                {item.description}
            </p>
        </div>
    );
};

const fieldClassName =
    "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#0D0506] px-2.5 text-[13px] font-normal text-white outline-none placeholder:text-[#D1D1D1] focus:border-[#527FC5]";

const getFieldClassName = (hasError: boolean) =>
    `${fieldClassName} ${hasError ? "!border-red-500" : ""}`;

const labelClassName =
    "mb-1.5 block text-[12px] text-[#E1E4EA] sm:text-[13px] 2xl:text-[15px]";

const paragraphClassName =
    "text-[13px] leading-[1.9] text-[#D1D1D1] sm:text-[14px] 2xl:text-[17px] lg:max-w-[440px]";

const linkClassName =
    "text-[#2F80FF] underline underline-offset-2 transition hover:text-[#69A5FF]";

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

const containerClassName = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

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
    // const submit = async (data: ContactFormData) => {
    //     if (!turnstileToken) {
    //         toast.error("Please complete CAPTCHA verification.");
    //         return;
    //     }

    //     setLoading(true);
    //     try {
    //         const response = await phishingSimulationGuide({
    //             ...data,
    //             turnstileToken,
    //         });
    //         if (response.status === 200) {
    //             toast.success(response.message);
    //             reset();
    //             setTurnstileToken("");
    //             turnstileRef.current?.reset();
    //         } else {
    //             toast.error(response.message);
    //         }
    //     } catch (error) {
    //         const err = error as { response?: { data?: { message?: string } } };
    //         toast.error(
    //             err.response?.data?.message ||
    //             "Something went wrong. Please try again.",
    //         );
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    return (
        <div className="overflow-x-hidden bg-[#060D1B]">
            <section className="relative isolate overflow-hidden bg-[#010513]">
                {/* Base gradient */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10"
                    style={{
                        background:
                            "radial-gradient(ellipse 80% 45% at 50% 0%, rgba(10,32,72,0.55) 0%, rgba(10,32,72,0) 100%), linear-gradient(180deg, #010513 10%, #0105134D 35%, #010513 100%)",
                    }}
                />

                {/* Faint dot grid */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle, rgba(92,132,210,0.28) 1px, transparent 1.5px)",
                        backgroundSize: "22px 22px",
                        maskImage:
                            "radial-gradient(ellipse 55% 65% at 42% 28%, #000 0%, transparent 100%)",
                        WebkitMaskImage:
                            "radial-gradient(ellipse 55% 65% at 42% 28%, #000 0%, transparent 100%)",
                    }}
                />

                {/* Soft horizontal light line behind the breadcrumb */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-[46px] -z-10 h-8 sm:top-[58px]"
                    style={{
                        background:
                            "linear-gradient(180deg, transparent 0%, rgba(24,66,138,0.16) 50%, transparent 100%)",
                    }}
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-[62px] -z-10 h-px sm:top-[74px]"
                    style={{
                        background:
                            "linear-gradient(90deg, transparent 0%, rgba(55,105,190,0.22) 30%, rgba(55,105,190,0.22) 70%, transparent 100%)",
                    }}
                />

                <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-9 sm:px-6 sm:py-12 lg:grid-cols-[minmax(1,0.8fr)_minmax(0,1fr)] lg:gap-12 lg:px-8">
                    <div className="col-span-full min-w-0">
                        <InsightBreadcrumb currentPage="Phishing Simulation: The Complete Guide" />
                    </div>

                    {/* Left content */}
                    <div className="">
                        <h1 className="font-bold leading-[1.4] text-white lg:max-w-[440px]">
                            Attackers Don&apos;t Break In - They Get Invited In.
                        </h1>

                        <p className={`mt-4 ${paragraphClassName}`}>
                            Phishing remains the most reliable way into an organization. It
                            does not need a zero-day exploit or a sophisticated intrusion
                            toolkit; it needs one person to trust one message. A convincing
                            email, a text that looks like a courier update, a phone call from
                            &quot;IT support&quot; or a QR code on a poster can each hand an
                            attacker valid credentials, a foothold on a laptop or an approved
                            wire transfer.
                        </p>

                        <p className={`mt-4 ${paragraphClassName}`}>
                            This guide explains what phishing is, walks through every major
                            type, shows how attackers actually operate once a victim engages,
                            and lays out the steps that genuinely reduce risk. It also shows
                            how{" "}
                            <Link href={links.drosera} className={linkClassName}>
                                Drosera
                            </Link>
                            , delivered by ISECURION, combines{" "}
                            <Link href={links.phishingSimulation} className={linkClassName}>
                                phishing simulation
                            </Link>
                            , multilingual{" "}
                            <Link href={links.awarenessTraining} className={linkClassName}>
                                security awareness training
                            </Link>{" "}
                            and an integrated{" "}
                            <Link href={links.lms} className={linkClassName}>
                                LMS
                            </Link>{" "}
                            into one measurable program.
                        </p>
                    </div>

                    {/* Form */}
                    <div
                        id="quote-form"
                        className="h-fit min-w-0 scroll-mt-24 rounded-2xl border border-white/5 bg-[#1F2022] p-3.5 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-6"
                    >
                        <h2 className="font-semibold text-white ">
                            Test Your Team Before Attackers Do
                        </h2>
                        <p className="mt-2 text-[12px] leading-5 text-[#BCC4D1] sm:text-[14px] 2xl:text-[16px]">
                            Talk to ISECURION about tailored phishing simulations &amp; security
                            awareness.
                        </p>

                        <form className="mt-6 space-y-4" noValidate >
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
                                        Company Name
                                    </label>
                                    <input
                                        id="company-name"
                                        type="text"
                                        placeholder="Company name"
                                        autoComplete="organization"
                                        className={getFieldClassName(!!errors.companyname)}
                                        {...register("companyname", {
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

                                {/* What are you looking for */}
                                <div className="min-w-0">
                                    <label htmlFor="looking-for" className={labelClassName}>
                                        What are you looking for? <span className="text-[#EF5555]">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="looking-for"
                                            defaultValue=""
                                            className={`${getFieldClassName(!!errors.need)} appearance-none pr-10`}
                                            {...register("need", {
                                                required: "Please select what you are looking for",
                                            })}
                                        >
                                            <option value="" disabled>
                                                What are you looking for? *
                                            </option>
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

                                {/* Country / Region */}
                                <div className="min-w-0">
                                    <label htmlFor="country" className={labelClassName}>
                                        Country / Region
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="country"
                                            defaultValue=""
                                            className={`${getFieldClassName(!!errors.country)} appearance-none pr-10`}
                                            {...register("country")}
                                        >
                                            <option value="">Select your country / region</option>
                                            {countries.map((item) => (
                                                <option key={item} value={item}>
                                                    {item}
                                                </option>
                                            ))}
                                        </select>
                                        <SelectArrow />
                                    </div>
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
                                        className="text-[10px] leading-[1.7] text-[#AEB7C7] sm:text-[11px] 2xl:text-[12px]"
                                    >
                                        By clicking submit below, you agree to our Terms of Use and
                                        Privacy Policy. Additionally, you consent to allow ISECURION
                                        Technology &amp; Consulting Pvt. Ltd. to store and process the
                                        personal information submitted above to provide you the
                                        content requested.
                                    </label>
                                    {errors.consent && (
                                        <p className="mt-1 text-xs text-red-500">{errors.consent.message}</p>
                                    )}
                                </div>
                            </div>

                            {/* Submit */}
                            <Link href="/company/contact">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="!mt-6 flex h-12 w-full items-center justify-center rounded-md border border-[#4D78C4] bg-gradient-to-b from-[#3263B1] to-[#1F4178] text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 sm:h-14 sm:text-[15px] 2xl:text-[18px] cursor-pointer"
                                >
                                    {loading ? (
                                        <>
                                            <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            Book a Free Demo <span className="ml-1.5">→</span>
                                        </>
                                    )}
                                </button>
                            </Link>
                        </form>
                    </div>
                </div>
            </section>

            <section
                className="relative overflow-hidden pb-14"
                style={{
                    background:
                        "radial-gradient(ellipse 70% 90% at 10% 0%, #010513 0%, rgba(1, 5, 19, 1) 70%), #0105134D",
                }}
            >
                <div className={`${containerClassName} py-10 sm:py-12 lg:py-2`}>
                    <h3 className="text-[14px] font-bold text-white sm:text-[16px] 2xl:text-[18px]">
                        In this guide, you'll learn:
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

                    <div className="mt-8 flex flex-wrap items-center gap-2.5">
                        <span className="mr-1 text-[#9AA6CB] sm:text-[13px] 2xl:text-[14px]">
                            Relevant for enterprises in:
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
                    <h2 className="lg:max-w-[716px] font-medium sm:leading-[57px] tracking-[-0.02em] text-white ">
                        What Is Phishing, and Why Does It Still Work?
                    </h2>
                    <div className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
                        <p>
                            <strong className="font-bold text-white">Phishing</strong> is a form of social engineering in which an attacker impersonates a trusted person, brand or system
                            to trick a victim into taking an action that benefits the attacker. That action is usually one of four things:
                            clicking a malicious link, opening a weaponized attachment, entering credentials
                            on a fake page, or sending money or sensitive data. The word comes from "fishing":
                            the attacker casts a lure and waits for someone to bite.
                        </p>
                        <p>
                            Phishing endures because it targets the one component of security that cannot be fully automated:
                            human judgment under time pressure. Email filters block a large share of malicious messages, but
                            attackers test their content against those filters, rotate domains within hours and
                            increasingly use generative AI to produce clean, personalised text with none of the
                            spelling mistakes people were once taught to look for. Whatever gets through lands in front of
                            a busy employee at 4:45 on a Friday afternoon.
                        </p>
                        <p>Phishing is also the gateway to almost everything else. Stolen credentials lead to account takeover.
                            A malicious attachment leads to malware and ransomware. A fake invoice leads to direct
                            financial loss. Many incidents our {' '}<Link href="/services/vulnerability-assessment-penetration-testing" className="text-[#0F66EA] hover:underline">VAPT</Link> and incident response teams investigate begin with a
                            message that someone, understandably, believed.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-[#060D1B]">
                <div className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
                    <h2 className="max-w-[716px] font-medium sm:leading-[57px] tracking-[-0.02em] text-white ">
                        Why Training Alone Is Not Enough
                    </h2>
                    <div className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
                        <p>
                            Many organizations still rely on an annual
                            awareness video and a completion certificate. It satisfies an auditor but rarely changes
                            behavior. People forget generic content within weeks, and a quiz score says nothing about how
                            someone reacts to a real, well-crafted lure.
                        </p>
                        <p>
                            <strong className="font-bold text-white">Phishing simulation </strong>
                            fixes this by testing behavior instead of recall. Controlled,
                            realistic phishing messages are sent to employees, and every interaction is recorded:
                            who opened, who clicked, who entered credentials and,
                            critically, who reported the message. Those results turn awareness from an opinion into a
                            number you can track, defend to a board and improve.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full overflow-hidden bg-[#060D1B]">
                <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">

                    {/* SECTION HEADING */}
                    <div>
                        <h2 className="lg:max-w-[650px] font-medium leading-[1.4] text-white ">
                            15 Types of Phishing Every
                            <br className="hidden sm:block" />
                            Organization Should Know
                        </h2>

                        <p className="mt-5 max-w-[1050px] text-sm leading-[1.9] text-[#D1D1D1] sm:text-base sm:leading-[1.9]">
                            Phishing is no longer just email. Attackers now use every channel
                            employees touch: inbox, phone, messaging apps, social media, search
                            results, printed codes and even live video calls. Here are the main
                            variants, grouped by how they reach the victim.
                        </p>
                    </div>

                    {/* FIRST FOUR PHISHING TYPES */}
                    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:gap-6">
                        {phishingTypes.slice(0, 4).map((item) => (
                            <PhishingCard key={item.id} item={item} />
                        ))}
                    </div>

                    {/* EMAIL-BASED VARIANTS - MIDDLE CONTENT */}
                    <div className="mt-10 sm:mt-12">

                        <h3 className="text-[16px] font-medium text-[#0F66EA] sm:text-lg">
                            Email-Based Variants in More Detail
                        </h3>

                        <div className="mt-3 space-y-3 text-[14px] leading-[1.9] text-[#D1D1D1] sm:text-base">

                            <p>
                                <strong className="font-semibold text-white">
                                    Clone phishing
                                </strong>{" "}
                                takes a genuine email the victim has already received, such as a
                                shared document or an invoice, and resends it from a lookalike
                                address with the legitimate link replaced by a malicious one.
                                Because the message is familiar, suspicion drops sharply.{" "}

                                <strong className="font-semibold text-white">
                                    Credential harvesting
                                </strong>{" "}
                                campaigns send victims to pixel-perfect copies of Microsoft 365,
                                Google Workspace or VPN login pages.{" "}

                                <strong className="font-semibold text-white">
                                    Attachment-based phishing
                                </strong>{" "}
                                delivers documents, archives or HTML files that run macros, drop
                                loaders or redirect to a fake sign-in form.
                            </p>

                            <p>
                                A rising technique is{" "}
                                <strong className="font-semibold text-white">
                                    adversary-in-the-middle (AiTM) phishing
                                </strong>
                                , where a reverse proxy sits between the victim and the real
                                login page. The victim authenticates legitimately, including
                                entering an MFA code, and the attacker steals the resulting
                                session cookie. This is why "we have MFA" is no longer a complete
                                answer to phishing risk.
                            </p>

                        </div>
                    </div>

                    {/* REMAINING PHISHING TYPES */}
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-9 lg:gap-6">
                        {phishingTypes.slice(4).map((item) => (
                            <PhishingCard key={item.id} item={item} />
                        ))}
                    </div>

                    <div className="mt-10 sm:mt-12">

                        <h3 className="text-[16px] font-medium text-[#0F66EA] sm:text-lg">
                            Channel-Based and Hybrid Variants
                        </h3>

                        <div className="mt-3 space-y-3 text-[14px] leading-[1.9] text-[#D1D1D1] sm:text-base">

                            <p>
                                <strong className="font-semibold text-white">
                                    Callback phishing (TOAD, telephone-oriented attack delivery)
                                </strong>{" "}
                                sends a harmless-looking email,
                                often a fake subscription renewal or invoice, with no link or attachment, only a phone number. When the victim calls, the
                                attacker talks them into installing remote-access software. Because the email contains nothing
                                technically malicious, it passes most filters.{" "}
                            </p>
                            <p>
                                <strong className="font-semibold text-white">
                                    Social media phishing and angler phishing
                                </strong>{" "}
                                exploit public platforms. Attackers create fake customer-support accounts that reply to complaints,
                                or send direct messages impersonating recruiters and executives.{" "}

                                <strong className="font-semibold text-white">
                                    Malvertising and SEO poisoning
                                </strong>{" "}
                                place fake download pages or login portals at the top of search results and ads, so the victim arrives through a search they started themselves, which feels safe.
                            </p>

                            <p>
                                <strong className="font-semibold text-white">
                                    Pharming{' '}
                                </strong>
                                redirects users to a fraudulent site even when they type the correct address, by tampering with DNS settings or local host files.
                                <strong className="font-semibold text-white">
                                    Evil-twin Wi-Fi
                                </strong>
                                Wi-Fi attacks set up a rogue hotspot with a familiar name at an airport or cafe and capture credentials entered on captive portals.
                                <strong className="font-semibold text-white">
                                    MFA fatigue (push bombing) {' '}
                                </strong>
                                floods a user with approval prompts, hoping that irritation or confusion leads to one "Approve" tap, often combined with a vishing call that says "please approve the request.

                            </p>

                            <p> The newest category is{' '}
                                <strong className="font-semibold text-white">
                                    deepfake and AI-voice phishing.
                                </strong>{" "}

                                Attackers clone an executive's voice from a few seconds of public audio,
                                or join a video call using synthetic video, to authorise payments or request
                                sensitive data. Unusual requests, especially involving money, should now be verified
                                through a second, independent channel regardless of how real the voice or face seems.{" "}
                            </p>

                        </div>
                    </div>

                    <div className="mt-20 flex flex-col items-center  py-8 px-5 space-y-5 rounded-2xl bg-gradient-to-r from-[#000000] to-[#29559D]">
                        <h3 className="text-lg font-semibold text-[#FFFFFF] text-center">
                            Which of These Would Your Employees Fall For?
                        </h3>
                        <p className="text-[15px] font-normal text-center text-[#D1D1D1] lg:max-w-4xl leading-7">
                            ISECURION's phishing simulation services test email, SMS, voice and QR scenarios against your real workforce, safely and with full reporting.
                        </p>
                        <div className="py-2">
                            <Link href="/services/phishing-simulation">
                                <button className="flex items-center px-4 py-2.5 rounded-[10px] bg-[#FFFFFF]">
                                    Explore Phishing Simulation{" "}
                                    <span>
                                        <Icon icon="akar-icons:arrow-right" />
                                    </span>
                                </button>
                            </Link>
                        </div>
                    </div>

                </div>
            </section>

            <section className="relative w-full overflow-hidden bg-[#060D1B] py-14 sm:py-16 lg:pt-10 lg:pb-10">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    {/* Heading */}
                    <div className="max-w-5xl space-y-4 text-center lg:text-left">
                        <h2 className="text-[#FFFFFF] lg:max-w-[700px]">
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

                    <div className="mt-10 sm:mt-22 pt-10">

                        <h3 className="text-[16px] font-medium text-[#0F66EA] sm:text-lg">
                            The Psychology Behind the Click
                        </h3>

                        <div className="mt-3 space-y-3 text-[14px] leading-[1.9] text-[#D1D1D1] sm:text-base">

                            <p>
                                Attackers are not exploiting stupidity; they are exploiting predictable human responses.
                                People respond to authority, avoid conflict with senior colleagues, hate leaving a request unanswered and make
                                faster, less careful decisions when stressed or distracted. Effective training and simulation therefore focus on habits:
                                pausing before acting on an urgent request, checking through a second channel and reporting anything unusual without fear of blame.
                            </p>

                        </div>
                    </div>

                </div>


            </section>

            <section className="w-full overflow-hidden bg-[#060D1B]">
                <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">

                    {/* Section Heading */}
                    <div>
                        <h2 className="font-medium leading-[1.4] text-white lg:max-w-[750px]">
                            Red Flags: How to Spot a Phishing Attempt
                        </h2>

                        <p className="mt-3 text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[17px]">
                            No single sign is conclusive, but combinations of these signals should trigger a pause and a verification.
                        </p>
                    </div>


                    <div className="mt-8 space-y-6 sm:mt-9 lg:mt-10 lg:space-y-7">

                        {redflags.map((control) => (
                            <div
                                key={control.id}
                                className="relative overflow-hidden rounded-[13px] border border-[#18242F] bg-[#0E1623] px-4 py-6 sm:px-6 sm:py-7 lg:px-7 lg:py-7"
                            >
                                {/* Category Heading */}
                                <div className="mb-5 flex items-center gap-3">
                                    <span
                                        className="h-px w-8 shrink-0"
                                        style={{ backgroundColor: control.accent }}
                                    />

                                    <h3
                                        className="text-[12px] font-semibold uppercase tracking-[2px] sm:text-[14px]"
                                        style={{ color: control.accent }}
                                    >
                                        {control.category}
                                    </h3>
                                </div>

                                {/* Control List */}
                                <ul className="space-y-4 sm:space-y-[15px]">
                                    {control.items.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-start gap-2 text-[14px] leading-[1.8] text-[#D1D1D1] sm:gap-2.5 sm:text-[15px] sm:leading-[1.85] lg:max-w-[1090px]"
                                        >
                                            <span
                                                className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-white"
                                            />

                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            <section className="w-full overflow-hidden bg-[#060D1B]">
                <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">

                    {/* Section Heading */}
                    <div>
                        <h2 className="text-[25px] font-medium leading-[1.4] text-white sm:text-[30px] lg:text-[34px]">
                            12 Steps to Prevent Phishing Attacks
                        </h2>

                        <p className="mt-3 text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[17px]">
                            Effective defence layers technology, process and people. No
                            single control is enough; each one catches what the others miss.
                        </p>
                    </div>

                    {/* Prevention Control Panels */}
                    <div className="mt-8 space-y-6 sm:mt-9 lg:mt-10 lg:space-y-7">

                        {preventionControls.map((control) => (
                            <div
                                key={control.id}
                                className="relative overflow-hidden rounded-[13px] border border-[#202B3A] bg-[#0E1623] px-4 py-6 sm:px-6 sm:py-7 lg:px-7 lg:py-7"
                                style={{
                                    borderTopColor: control.accent,
                                    borderTopWidth: "1px",
                                }}
                            >
                                {/* Category Heading */}
                                <div className="mb-5 flex items-center gap-3">
                                    <span
                                        className="h-px w-8 shrink-0"
                                        style={{ backgroundColor: control.accent }}
                                    />

                                    <h3
                                        className="text-[12px] font-semibold uppercase tracking-[2px] sm:text-[14px]"
                                        style={{ color: control.accent }}
                                    >
                                        {control.category}
                                    </h3>
                                </div>

                                {/* Control List */}
                                <ul className="space-y-4 sm:space-y-[15px]">
                                    {control.items.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-start gap-2 text-[14px] leading-[1.8] text-[#D1D1D1] sm:gap-2.5 sm:text-[15px] sm:leading-[1.85] lg:max-w-[1090px]"
                                        >
                                            <span
                                                className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-white"
                                            />

                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            <section className="w-full overflow-hidden bg-[#060D1B]">
                <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">

                    {/* Main Heading */}
                    <div>
                        <h2 className="lg:max-w-[800px] font-medium leading-[1.4] text-white lg:leading-[1.4]">
                            Phishing Simulation Explained: How a Good Program Works
                        </h2>

                        <p className="mt-4 text-[13px] leading-[1.8] text-[#D1D1D1] sm:text-[15px] sm:leading-[1.9] lg:text-[17px]">
                            A phishing simulation is a controlled exercise in which an
                            organization sends realistic but harmless phishing messages to
                            its own employees. When someone clicks or enters data, they are
                            taken to a safe landing page that explains what happened and
                            offers immediate coaching. Nothing is compromised; the value
                            lies in the data and the learning moment.
                        </p>
                    </div>

                    {/* What Makes a Simulation Effective */}
                    <div className="mt-10 sm:mt-12 lg:mt-14">
                        <h3 className="text-[16px] font-medium text-[#0F66EA] sm:text-[18px]">
                            What Makes a Simulation Effective
                        </h3>

                        <ul className="mt-5 space-y-3.5 sm:mt-5 sm:space-y-4">
                            {simulationBenefits.map((item, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-2 text-[13px] leading-[1.8] text-[#D1D1D1] sm:gap-2.5 sm:text-[15px] sm:leading-[1.85]"
                                >
                                    <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-white" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* The Metrics That Matter */}
                    <div className="mt-14 sm:mt-16 lg:mt-[68px]">
                        <h3 className="text-[16px] font-medium text-[#0F66EA] sm:text-[18px]">
                            The Metrics That Matter
                        </h3>

                        <p className="mt-4 text-[15px] leading-[1.8] text-[#D1D1D1] sm:text-[17px] sm:leading-[1.9]">
                            Click rate alone is a poor measure of success. A mature program
                            tracks several indicators together:
                        </p>

                        <ul className="mt-5 space-y-3.5 sm:mt-5 sm:space-y-4">
                            {simulationMetrics.map((item, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-2 text-[13px] leading-[1.8] text-[#D1D1D1] sm:gap-2.5 sm:text-[15px] sm:leading-[1.85]"
                                >
                                    <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-white" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </section>

            <section className="bg-[#060D1B]">
                <div className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
                    <div>
                        <h2 className="max-w-[700px] font-medium leading-[1.4] text-white lg:leading-[1.4]">
                            Security Awareness Training and LMS: Why Language and Delivery Matter
                        </h2>

                        <p className="mt-4 text-[13px] leading-[1.8] text-[#D1D1D1] sm:text-[15px] sm:leading-[1.9] lg:text-[17px]">
                            Simulation shows you where the risk is. Security awareness training is how you reduce it.
                            The two must be connected: a person who clicks should receive relevant guidance within minutes,
                            not a generic course months later.
                        </p>
                    </div>

                    <div className="mt- py-15 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
                        <h3 className="text-[16px] font-medium text-[#0F66EA] sm:text-lg">
                            The Multilingual Gap Most Programs Ignore
                        </h3>

                        <div className="mt-3 space-y-3 text-[14px] leading-[1.9] text-[#D1D1D1] sm:text-base">

                            <p>
                                Large organizations rarely work in a single language. A manufacturing plant in Pune, a call centre in Chennai,
                                a finance team in Dubai and a delivery workforce across several states all think and read in different languages.
                                Training delivered only in English leaves a large part of the workforce effectively untrained, and often those
                                are the roles frontline attackers target through SMS, WhatsApp and phone calls.
                            </p>
                            <p>
                                <strong className="text-white font-semibold">Multilingual security awareness</strong> addresses this directly. When content and simulations are
                                available in the language an employee uses every day, comprehension rises, engagement improves and the lessons are far more likely to stick.
                                It also means simulations can include regional-language lures, which is how real attackers operate in local markets.
                            </p>

                        </div>

                    </div>


                    <h3 className="text-[16px] font-medium text-[#0F66EA] sm:text-lg">
                        Why an Integrated LMS Changes Everything
                    </h3>

                    <div className="mt-3 space-y-3 text-[14px] leading-[1.9] text-[#D1D1D1] sm:text-base">

                        <p>
                            Running a program from spreadsheets and email reminders does not scale. A security awareness LMS centralises curriculum,
                            assigns courses automatically, tracks completion and links training results to simulation outcomes. Instead
                            of asking "did everyone finish the module?", leadership can ask "did the people who clicked improve afterwards?"
                            and get a data-backed answer.
                        </p>

                    </div>


                </div>
            </section>

            <section className="w-full overflow-hidden bg-linear-to-r from-[#000000] to-[#082048]">
                <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">

                    {/* Section Heading */}
                    <div>
                        <h2 className="font-medium leading-[1.4] text-white lg:max-w-4xl">
                            Drosera by ISECURION: Simulation, Multilingual Training and LMS in One Platform
                        </h2>

                        <p className="mt-3 text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[17px]">
                            <Link href="https://drosera.ai" className="text-[#0F66EA] hover:underline">Drosera</Link> is a cybersecurity awareness and phishing simulation platform built to measure and reduce human risk.
                            ISECURION delivers it alongside its wider cybersecurity portfolio, so organizations get both the
                            platform and the expertise to run it well.
                        </p>
                    </div>

                    <div className="mt-8 space-y-6 sm:mt-9 lg:mt-10 lg:space-y-7">

                        {drosera.map((control) => (
                            <div
                                key={control.id}
                                className="relative overflow-hidden rounded-[13px] border border-[#202B3A] bg-[#0E1623] px-4 py-6 sm:px-6 sm:py-7 lg:px-7 lg:py-7"
                                style={{
                                    borderTopColor: control.accent,
                                    borderTopWidth: "1px",
                                }}
                            >
                                {/* Category Heading */}
                                <div className="mb-5 flex items-center gap-3">
                                    <span
                                        className="h-px w-8 shrink-0"
                                        style={{ backgroundColor: control.accent }}
                                    />

                                    <h3
                                        className="text-[12px] font-semibold uppercase tracking-[2px] sm:text-[14px]"
                                        style={{ color: control.accent }}
                                    >
                                        {control.category}
                                    </h3>
                                </div>

                                {/* Control List */}
                                <ul className="space-y-4 sm:space-y-[15px]">
                                    {control.items.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-start gap-2 text-[14px] leading-[1.8] text-[#D1D1D1] sm:gap-2.5 sm:text-[15px] sm:leading-[1.85] lg:max-w-[1090px]"
                                        >
                                            <span
                                                className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-white"
                                            />

                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                    </div>


                </div>
            </section>

            <section className="w-full overflow-hidden bg-[#060D1B] mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
                <div className="flex flex-col items-center  py-8 px-5 space-y-5 rounded-2xl bg-[#000000]">
                    <h3 className="text-lg font-semibold text-[#FFFFFF] text-center">
                        See Drosera Running Against a Real Scenario
                    </h3>
                    <p className="text-[15px] font-normal text-center text-[#D1D1D1]">
                        Book a free demo to explore campaigns, multilingual training, LMS reporting and the live risk dashboard.
                    </p>
                    <Link href="https://drosera.ai/book-demo">
                        <button className="mt-2 flex items-center px-4 py-2.5 rounded-[10px] bg-[#FFFFFF]">
                            Book a Free Demo{" "}
                            <span>
                                <Icon icon="akar-icons:arrow-right" />
                            </span>
                        </button>
                    </Link>
                </div>
            </section>

            <section className="w-full overflow-hidden bg-[#060D1B]">
                <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">

                    {/* Section Heading */}
                    <div>
                        <h2 className="font-medium leading-[1.4] text-white lg:max-w-[950px]">
                            Compliance: Phishing Awareness Is an Audit Expectation
                        </h2>

                        <p className="mt-3 text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[17px]">
                            Regulators and auditors increasingly want evidence of an ongoing program, not a once-a-year certificate. Recurring simulation and training records provide that evidence.
                        </p>
                    </div>


                    <div className="mt-8 space-y-6 sm:mt-9 lg:mt-10 lg:space-y-7">

                        {compliance.map((control) => (
                            <div
                                key={control.id}
                                className="relative overflow-hidden rounded-[13px] border border-[#18242F] bg-[#0E1623] px-4 py-6 sm:px-6 sm:py-7 lg:px-7 lg:py-7"
                            >
                                {/* Category Heading */}
                                <div className="mb-5 flex items-center gap-3">
                                    <span
                                        className="h-px w-8 shrink-0"
                                        style={{ backgroundColor: control.accent }}
                                    />

                                    <h3
                                        className="text-[12px] font-semibold uppercase tracking-[2px] sm:text-[14px]"
                                        style={{ color: control.accent }}
                                    >
                                        {control.category}
                                    </h3>
                                </div>

                                {/* Control List */}
                                <ul className="space-y-4 sm:space-y-[15px]">
                                    {control.items.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-start gap-2 text-[14px] leading-[1.8] text-[#D1D1D1] sm:gap-2.5 sm:text-[15px] sm:leading-[1.85] lg:max-w-[1090px]"
                                        >
                                            <span
                                                className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-white"
                                            />

                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                    </div>

                    <div className="mt-8 space-y-3 text-[14px] leading-[1.9] text-[#D1D1D1] sm:text-base text-center lg:max-w-[1030px]">

                        <p>
                            Specific obligations vary by sector and jurisdiction. ISECURION helps map Drosera's reporting output to the framework your organization follows.
                        </p>

                    </div>
                </div>
            </section>

            <section className="w-full overflow-hidden bg-[#060D1B]">
                <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">

                    {/* SECTION HEADING */}
                    <div>
                        <h2 className="max-w-[750px] font-medium leading-[1.4] text-white ">
                            ISECURION Phishing Simulation Services: Platform Plus Expertise
                        </h2>

                        <p className="mt-5 max-w-[1050px] text-sm leading-[1.9] text-[#D1D1D1] sm:text-base sm:leading-[1.9]">
                            A platform delivers results only when someone designs the campaigns, interprets the data and
                            links findings to the rest of your security program. That is where ISECURION adds value beyond software. As a CERT-In empanelled and
                            ISO 27001:2022 certified firm, we help organizations plan, run and mature their programs end to
                            end through our <Link href="/services/phishing-simulation" className="text-[#0F66EA] underline">phishing simulation services.</Link>
                        </p>
                    </div>

                    {/* FIRST FOUR PHISHING TYPES */}
                    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:gap-6">
                        {phishingServices.slice(0, 4).map((item) => (
                            <PhishingCard key={item.id} item={item} />
                        ))}
                    </div>

                    <div>
                        <p className="mt-5 max-w-[1050px] text-sm leading-[1.9] text-[#D1D1D1] sm:text-base sm:leading-[1.9]">
                            Phishing simulation also works best as one layer in a complete program. Combine it with{" "}
                            <Link href="/services/vulnerability-assessment-penetration-testing" className={linkClassName}>
                                VAPT
                            </Link>
                            {' '}to harden what attackers reach after a click,{" "}
                            <Link href="/services/managed-security-services" className={linkClassName}>
                                managed security services (MSSP)
                            </Link>
                            for round-the-clock detection, and{" "}
                            <Link href="/services/vciso" className={linkClassName}>
                                vCISO services
                            </Link>{" "}
                            for strategy and governance. Learn more about ISECURION{" "}
                            <Link href="/company/contact" className={linkClassName}>
                                contact our team.
                            </Link>{" "}
                        </p>
                    </div>

                </div>
            </section>

            <FAQSection
                variant="insight"
                // eyebrow="FAQ'S"
                title="Frequently Asked Questions: Phishing Simulation & Drosera"
                faqs={faqs}
            />

            <InsightCTA
                heading="Find Out How Your Team Responds Before a Real Attacker Does"
                paragraph="CERT-In empanelled. ISO 27001:2022 certified. Drosera phishing simulation, multilingual security awareness training and LMS, backed by ISECURION's full-lifecycle cybersecurity expertise."
                buttons={[
                    {
                        href: "https://drosera.ai/book-demo",
                        content: (
                            <>
                                Book a Free Drosera Demo
                                <Icon icon="ep:right" width={20} aria-hidden="true" />
                            </>
                        ),
                    },
                    {
                        href: "/services/phishing-simulation",
                        content: "Explore Phishing Simulation Services",
                        className:
                            "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
                    },
                ]}
            />

        </div>
    );
}

export default Page;