"use client";
import React, { useRef, useState } from "react";
import hero from "../../../assets/casestudies/Hero.svg";
import Link from "next/dist/client/link";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { motion } from "framer-motion";
import WordReveal, {
    Animation,
    AnimatedCard,
    LeftAnimation,
    GradientIcon,
    RightAnimation,
} from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";

function MobileLabel({ children }: { children: string }) {
    return (
        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#7d84a6] md:hidden ">
            {children}
        </span>
    );
}

const ROWS = [
    {
        model: "Remote delivery from Bengaluru",
        when: "Where the country, sector and contract allow cross-border testing",
        confirm:
            "Data location, secure access method, personnel terms and any registration needed",
    },
    {
        model: "With a licensed local partner",
        when: "Where a licence, registration or in-country presence is required",
        confirm:
            "Who holds the contract, who tests, and how responsibility is split",
    },
    {
        model: "Hybrid with in-country coordination",
        when: "Where onsite workshops, physical access or local liaison are needed",
        confirm:
            "Travel, permits and who handles on-premises activity",
    },
];

const GRID2 =
    "md:grid md:grid-cols-[150px_minmax(0,1fr)_230px] md:gap-x-5 lg:grid-cols-[280px_minmax(1,1fr)_380px] lg:gap-x-10";

const usTeamsCall = [
    "Testing for Saudi NCA and SAMA expectations",
    "UAE information assurance, central bank and free zone reviews",
    "Banks, fintechs and payment firms preparing for supervisory visits",
    "Energy, telecom and utility operators securing supplier access",
    "Energy, telecom and utility operators securing supplier access",
    "Arabic and bilingual apps, including AI features",
];

const areasServed = [
    "Saudi Arabia",
    "United Arab Emirates",
    "Qatar",
    "Kuwait",
    "Bahrain",
    "Oman",
];

const statistics = [
    {
        number: "6",
        label: "GCC Countries, Each Scoped on Its Own Rules",
    },
    {
        number: "90 Days",
        label: "Working-Day Processing Time Quoted for an NCA Provider Licence",
    },
    {
        number: "72 Hrs",
        label: "Saudi PDPL Breach Notice to SDAIA Where Harm Is Likely",
    },
    {
        number: "In-KSA",
        label: "Where Saudi Cloud Controls Expect Cloud Data to Stay",
    },
];

const rows = [
    {
        situation: "Launching an app that holds UK personal data",
        testing: "Web, mobile and API testing, grey box",
        why: "Shows security measures were tested before customers arrived",
    },
    {
        situation: "Bidding for enterprise or public sector work",
        testing:
            "Scoped application and infrastructure test; Cyber Essentials Plus pre-assessment",
        why: "Gives buyers an independent report and a smoother technical verification",
    },
    {
        situation: "FCA or PRA firm evidencing impact tolerances",
        testing:
            "Scenario-based attack testing of important business services, plus retest",
        why: "Supplies evidence for the self-assessment and board reporting",
    },
    {
        situation: "Taking card payments",
        testing: "PCI DSS-related application and segmentation testing",
        why: "Meets annual and change-driven testing expectations",
    },
    {
        situation: "Moving to AWS, Azure or Google Cloud",
        testing:
            "Cloud configuration and identity review with exploitation attempts",
        why: "Finds exposed storage, over-privileged roles and leaked secrets",
    },
    {
        situation: "Recovering from an incident or acquiring a company",
        testing: "Validation test of affected systems, or due diligence testing",
        why: "Confirms the weakness is closed or the risk is known",
    },
    {
        situation: "Building with LLMs or AI agents",
        testing: "AI and MCP security testing",
        why: "Tests prompt injection, tool abuse and data leakage",
    },
    {
        situation: "Strong basics, want to test detection",
        testing: "Red team or adversarial simulation",
        why: "Shows whether monitoring and response catch a determined attacker",
    },
];

const whatWeTest = [
    {
        heading: "Web applications and APIs",
        description:
            "Authentication, access control, business logic and injection across REST, GraphQL and SOAP services.",
        Icon: "fontisto:world-o",
        bgColor: "",
    },
];


const relatedServices = [
    {
        title: "Licensed or registered?",
        description: "Does the country require cybersecurity providers to hold a licence or registration, and does this vendor have it?",
        icon: "bi-card-checklist",
        gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    },
    {
        title: "Where is the work done?",
        description: "Can testing be performed from outside the country, or must it run from local premises?",
        icon: "bi-geo-alt",
        gradient: "from-[#2F7BFF] to-[#22D3EE]",
    },
    {
        title: "Where does the data live?",
        description: "Where are test evidence, logs and reports stored, and who can access them?",
        icon: "bi-database-lock",
        gradient: "from-[#7CB342] to-[#A4C75F]",
    },
    {
        title: "Who is on the team?",
        description: "Do any personnel, nationality or vetting conditions apply to your sector or contract?",
        icon: "bi-people",
        gradient: "from-[#FBBF24] to-[#F472B6]",
    },
];

const ourServices = [
    {
        heading: "What it gives you",
        list: [
            "An independent review of our testing method",
            "A credential your procurement team can verify",
            "Reports that pass an internal technical review",
            "A sanitised sample report on request",
        ],
    },
    {
        heading: "What it does not replace",
        list: [
            "Local licences or registrations required by a regulator",
            "Data residency or in-country delivery rules",
            "Sector approvals needed for government or critical sectors",
            "Your own legal and compliance review",
        ],
    },
];


const gccCountries = [
    {
        name: "Saudi Arabia",
        icon: "bi-building",
        gradient: "from-[#7655F5] to-[#5268F5]",
        bodies: "NCA, SAMA, SDAIA",
        frameworks:
            "NCA Essential Cybersecurity Controls (ECC-2:2024), Cloud Cybersecurity Controls and Data Cybersecurity Controls; SAMA Cyber Security Framework for financial firms; Personal Data Protection Law.",
        watchFor:
            "NCA runs licensing for providers of cybersecurity services in the Kingdom. Cloud controls expect cloud data to stay in-Kingdom. Draft PDPL amendments propose data storage within Saudi Arabia.",
    },
    {
        name: "United Arab Emirates",
        icon: "bi-buildings",
        gradient: "from-[#2788F5] to-[#24C6E0]",
        bodies: "Signals Intelligence Agency, TDRA, CBUAE, DESC, health regulators",
        frameworks:
            "UAE information assurance standards, Dubai's Information Security Regulation and DESC requirements, Central Bank rules, ADHICS for Abu Dhabi healthcare, federal PDPL, and DIFC and ADGM data regimes.",
        watchFor:
            "Which regime applies depends on emirate, free zone and sector. Government-linked entities often face stricter controls and annual assessment cycles.",
    },
    {
        name: "Qatar",
        icon: "mdi:bank",
        gradient: "from-[#82B94B] to-[#A3CD68]",
        bodies: "NCSA, Qatar Central Bank",
        frameworks:
            "National Information Assurance policy and standards, secure software standards for e-services, the Personal Data Privacy Protection law, and central bank requirements for financial firms.",
        watchFor:
            "NIA certification involves data classification first, so scoping often starts with a classification exercise.",
    },
    {
        name: "Kuwait",
        icon: "bi-shield-lock",
        gradient: "from-[#FF9A55] to-[#F064A5]",
        bodies: "NCSC, CITRA, Central Bank of Kuwait",
        frameworks:
            "Government data classification rules, the Cloud Computing Regulatory Framework, and sector regulation for banks and telecoms.",
        watchFor:
            "Higher-risk government workloads are expected to be hosted in Kuwait or approved facilities, and moving sensitive data abroad can need prior approval.",
    },
    {
        name: "Bahrain",
        icon: "bi-graph-up",
        gradient: "from-[#D65AE8] to-[#8D5AF5]",
        bodies: "NCSC, Central Bank of Bahrain",
        frameworks:
            "Baseline cybersecurity controls aligned to NIST concepts, critical sector control sets, the central bank's cyber rules and the Personal Data Protection Law.",
        watchFor:
            "Financial firms typically face the most detailed testing and reporting expectations.",
    },
    {
        name: "Oman",
        icon: "bi-compass",
        gradient: "from-[#7058F5] to-[#526AF5]",
        bodies: "MTCT, Cyber Defence Centre",
        frameworks:
            "Basic Information Security Controls guideline, government cybersecurity governance guidance and the Personal Data Protection law.",
        watchFor:
            "Providers of testing services to government are reported to need Ministry assessment and accreditation, so confirm before bidding.",
    },
];

const fourLevelsOfTesting = [
    {
        number: "01",
        title: "Baseline VAPT",
        description:
            "Web, API, mobile, cloud and network testing of your most important systems, with a retest to confirm fixes.",
    },
    {
        number: "02",
        title: "Regulator-aligned testing",
        description:
            "Scope and reporting arranged around the control framework you answer to, such as NCA, SAMA or UAE standards.",
    },
    {
        number: "03",
        title: "Adversary simulation",
        description:
            "Goal-driven red team exercises that test detection and response, for firms with a strong baseline.",
    },
    {
        number: "04",
        title: "Continuous assurance",
        description:
            "Release-based and quarterly testing so new features and infrastructure are examined before attackers find them.",
    },
];

const industriesWeServe = [
    {
        heading: "Arabic and bilingual applications",
        description:
            "Right-to-left interfaces, localised content and input handling are tested alongside core logic, because translation layers can hide validation flaws.",
    },
    {
        heading: "National identity & payment integrations",
        description:
            "Single sign-on, identity verification and payment scheme integrations are tested for token handling, session flaws and abuse of callbacks.",
    },
    {
        heading: "Smart city & operational platforms",
        description:
            "Platforms that link sensors, dashboards and citizen services are examined for exposed management interfaces and weak separation between environments.",
    },
    {
        heading: "Open banking and payment APIs",
        description:
            "Consent flows, third-party provider access and transaction APIs are tested for authorisation gaps and abuse paths.",
    },
    {
        heading: "Sovereign and regional cloud",
        description:
            "In-country and regional cloud environments are reviewed for identity, storage and network configuration against local residency expectations.",
    },
    {
        heading: "AI features and agents",
        description:
            "Chatbots, copilots, retrieval layers and MCP servers are probed for prompt injection, misuse of connected tools and leaking of private data.",
    },
];


const gccBreachNotes = [
    {
        title: "Saudi Arabia: PDPL",
        icon: "bi-file-lock",
        iconColor: "text-[#36D9E5]",
        content: [
            {
                label: "Current rule:",
                text: "notify SDAIA within 72 hours when a breach is likely to cause harm to personal data or to the individuals concerned.",
            },
            {
                label: "Draft change:",
                text: "SDAIA consulted from 6 October to 5 November 2026 on amendments that would require the 72-hour notice whether or not harm is likely, and would require personal data to be stored in the Kingdom.",
            },
            {
                label: "Status:",
                text: "draft. Check whether it has been finalised.",
            },
        ],
    },
    {
        title: "UAE: federal PDPL and sector rules",
        icon: "bi-file-lock",
        iconColor: "text-[#FBBF24]",
        content: [
            {
                label: "Controllers:",
                text: "report breaches to the UAE Data Office, with timing set by the implementing rules.",
            },
            {
                label: "Sector duties:",
                text: "the Central Bank expects notice of significant breaches affecting consumer data, and health regulators in Abu Dhabi and Dubai require reporting of health information breaches.",
            },
            {
                label: "Free zones:",
                text: "DIFC and ADGM run their own regimes.",
            },
        ],
    },
    {
        title: "Financial regulators",
        icon: "bi-bank2",
        iconColor: "text-[#2F7BFF]",
        content: [
            {
                label: "",
                text: "Central banks across the region, including SAMA, the CBUAE, Qatar Central Bank and the Central Bank of Bahrain, set their own incident and reporting expectations for supervised firms.",
            },
            {
                label: "Practical step:",
                text: "map every regulator that can ask you for a report, and write the clocks into one response plan.",
            },
        ],
    },
    {
        title: "Cross-border transfers",
        icon: "bi-geo-alt",
        iconColor: "text-[#FF6B6B]",
        content: [
            {
                label: "",
                text: "Qatar and Bahrain generally allow transfers to jurisdictions regarded as adequate, Kuwait can require approval for sensitive government data, and Saudi cloud controls expect in-Kingdom hosting.",
            },
            {
                label: "Practical step:",
                text: "decide where test data and reports are held before the test starts.",
            },
        ],
    },
];


const gccSectors = [
    {
        title: "Banks, fintech & payments",
        icon: "bi-bank2",
        gradient: "from-[#4B3BFF] to-[#2F6BFF]",
        description:
            "Supervisors expect structured, repeatable testing and evidence that findings are closed.",
        points: [
            "Mobile banking, wallets and payment APIs",
            "Open banking and third-party access paths",
            "SWIFT and card environment segmentation checks",
            "Board-ready summaries for risk committees",
        ],
    },
    {
        title: "Energy, oil & gas and utilities",
        icon: "bi-fuel-pump-fill",
        gradient: "from-[#2F6BFF] to-[#0E7FB8]",
        description:
            "Operators must keep business networks away from control systems, and suppliers inherit those expectations.",
        points: [
            "Internet-facing and remote access testing",
            "Segmentation between corporate and operational networks",
            "Vendor portal and supplier connectivity checks",
            "Evidence that suits regulator and customer audits",
        ],
    },
    {
        title: "Government suppliers & smart cities",
        icon: "bi-building",
        gradient: "from-[#0E7C86] to-[#2F6BFF]",
        description:
            "Tenders increasingly ask for independent test reports and proof that the vendor can legally deliver.",
        points: [
            "Citizen portals and integration layers",
            "Identity and payment scheme connections",
            "IoT dashboards and management interfaces",
            "Residency and personnel terms agreed up front",
        ],
    },
    {
        title: "Healthcare, retail & real estate",
        icon: "bi-hospital-fill",
        gradient: "from-[#7C3AED] to-[#C026D3]",
        description:
            "Large customer and patient datasets and busy digital channels make these sectors steady targets.",
        points: [
            "Patient and customer portals",
            "Loyalty, booking and payment flows",
            "Mobile apps in Arabic and English",
            "Phishing exercises for front-line teams",
        ],
    },
];


const gccChecklist = [
    {
        category: "Eligibility",
        points: [
            "The provider's licence or registration status in your country, in writing",
            "Whether remote delivery is permitted for your sector and contract",
            "Who holds contractual responsibility if a partner is involved",
        ],
    },
    {
        category: "Data and People",
        points: [
            "Where test data, evidence and reports are stored, and for how long",
            "Who can access them, and how access is controlled",
            "Any personnel vetting or nationality conditions in your contract",
        ],
    },
    {
        category: "Deliverables",
        points: [
            "A leadership summary and a technical report with evidence and fixes",
            "A retest report showing each finding as open or closed",
            "A sanitised sample report you can review before awarding the work",
        ],
    },
];


const gccLocations = [
    "Riyadh",
    "Jeddah",
    "Dammam",
    "Dubai",
    "Abu Dhabi",
    "Sharjah",
    "Doha",
    "Kuwait City",
    "Manama",
    "Muscat",
];

const services = [
  {
    title: "Vulnerability Assessment & Penetration Testing",
    description: "Full VAPT service overview and approach",
    icon: "bi-bug-fill",
    gradient: "from-[#7955F5] to-[#2F7BFF]",
  },
  {
    title: "Managed Security Services (MSSP)",
    description: "24/7 monitoring and response",
    icon: "bi-activity",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
  },
  {
    title: "Incident Response & DFIR",
    description: "Contain, investigate and recover from incidents",
    icon: "bi-life-preserver",
    gradient: "from-[#7CB342] to-[#A4C75F]",
  },
  {
    title: "vCISO Services",
    description: "Security leadership and board reporting on demand",
    icon: "bi-person-badge-fill",
    gradient: "from-[#FBBF24] to-[#F472B6]",
  },
  {
    title: "ISO 27001 Consulting",
    description: "Implementation, gap assessment and certification support",
    icon: "bi-patch-check-fill",
    gradient: "from-[#F472B6] to-[#7C5CFF]",
  },
  {
    title: "SOC 2 Compliance",
    description: "Readiness and audit support for service firms",
    icon: "bi-award-fill",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
  },
  {
    title: "Phishing Simulation",
    description: "Measure how staff respond to realistic lures",
    icon: "bi-envelope-exclamation-fill",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
  },
  {
    title: "Guide: Phishing Simulation",
    description: "Phishing types and how to prevent them",
    icon: "bi-book-fill",
    gradient: "from-[#7CB342] to-[#A4C75F]",
  },
];

const faqs = [
  {
    question: "Is penetration testing mandatory in the GCC?",
    answer:
      "There is no single GCC-wide rule. Requirements are set country by country and sector by sector. Saudi Arabia's NCA Essential Cybersecurity Controls include a penetration testing requirement, SAMA expects regular testing from financial institutions, UAE information assurance standards and sector regulators set expectations for critical entities and banks, and PCI DSS applies to card data everywhere. Confirm the exact obligation with your regulator or compliance adviser.",
  },
  {
    question: "Do I need a locally licensed or registered provider?",
    answer:
      "Possibly, and this is the first question to settle. The Saudi National Cybersecurity Authority runs a licensing service for entities that provide cybersecurity services, solutions or products in the Kingdom, and its published regime for managed SOC providers requires a Saudi-established entity operating from within the Kingdom. Whether and how penetration testing is caught depends on the current NCA rules, so check them. Oman is reported to require accreditation for providers serving government. ISECURION confirms in writing the position for each country and delivery model before proposing work, and we say plainly if a local licensed partner is needed.",
  },
  {
    question: "Can testing be delivered from outside the country?",
    answer:
      "Sometimes, but data residency and approvals vary. Saudi cloud controls expect cloud systems and data to remain inside the Kingdom, Kuwait requires approval for some sensitive data transfers abroad, and government work often restricts offshore access. We agree where test data is held, how we connect and who has access in writing before any work begins, and we decline engagements where the rules do not allow remote delivery.",
  },
  {
    question: "What does CREST accreditation add for a Gulf buyer?",
    answer:
      "CREST is an international not-for-profit body that independently reviews how a testing company works, protects client data and develops its testers. ISECURION is CREST accredited for penetration testing. It gives your procurement team a credential to verify, but it does not replace any local licence or registration.",
  },
  {
    question: "What are the Saudi PDPL breach notification rules?",
    answer:
      "Under the current implementing regulations, controllers must notify SDAIA within 72 hours when a breach is likely to cause harm to personal data or to the people concerned. SDAIA published draft amendments for consultation from 6 October to 5 November 2026 that would apply the 72-hour notice whatever the likelihood of harm and add a requirement to store personal data inside Saudi Arabia. They are drafts, so check their status.",
  },
  {
    question: "What about breach reporting in the UAE?",
    answer: "The federal personal data protection law requires controllers to report breaches to the UAE Data Office, with timing set by the implementing rules, and processors must alert the controller without delay. Sector regulators add duties: the Central Bank of the UAE expects notice of significant breaches affecting consumer data, and healthcare regulators in Abu Dhabi and Dubai require reporting of health data breaches. Free zones such as DIFC and ADGM have their own regimes.",
  },
  {
    question: "Can you test Arabic and bilingual applications?",
    answer:
      "Yes, in the sense that testing logic is language-independent and our testers cover right-to-left interfaces, localised content and regional payment and identity integrations as part of normal application testing. If your application depends on a national digital identity or payment scheme, tell us at scoping so we can plan test accounts and access.",
  },
  {
    question: "How do time zones work with an India-based team?",
    answer: "Bengaluru is 1.5 to 2.5 hours ahead of the Gulf, so working days overlap almost completely. Kick-offs, status calls and readouts are scheduled inside your business hours, including the Sunday to Thursday working week used in much of the region.",
  },
  {
    question: "How long does a test take and what does it cost?",
    answer:
      "A single web app plus its API commonly runs two to three weeks end to end; bigger estates run longer. Cost follows the count of applications, user roles, endpoints, hosts or cloud accounts, plus depth and retest. Quotes come after a scoping call, and yearly programmes lower the unit price.",
  },
];



function CheckIcon() {
    return (
        <span className="mt-[2.5px] flex h-[15px] w-[14px] shrink-0 items-center justify-center rounded-full bg-[#A4C75F]">
            <svg viewBox="0 0 12 12" className="h-[8px] w-[8px]" fill="none">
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

function PenetrationTestingUK() {
    const [turnstileToken, setTurnstileToken] = useState("");
    const [loading, setLoading] = useState(false);
    const turnstileRef = useRef<TurnstileInstance>(null);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    return (
        <div className="min-h-screen w-full bg-[#060D1B]">
            {/* hero section  */}
            <section
                className="bg-cover bg-top bg-no-repeat py-20"
                style={{ backgroundImage: `url(${hero.src})` }}
            >
                <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row items-start gap-10">
                    {/* left side content  */}
                    <div className="flex-1 space-y-4">
                        <div className="flex w-fit items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-[10px] bg-[#0081F140]">
                            <Link href="/" className="text-[#A2BFFF] ">
                                Home
                            </Link>
                            <Icon
                                icon="mdi:chevron-right"
                                className="text-xl text-[#A2BFFF]"
                            />
                            <Link href="/insights" className="text-[#A2BFFF]">
                                Insights
                            </Link>
                            <Icon icon="mdi:chevron-right" className="text-xl text-white" />
                            <span className="text-[#FFFFFF]">GCC Penetration Testing</span>
                        </div>
                        <h1 className="text-[#FFFFFF]">
                            Penetration Testing Services for the GCC
                        </h1>
                        <p className="sectionDescription text-[#D1D1D1] lg:max-w-[400px]">
                            CREST-accredited testing for organisations in Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain and Oman, scoped one country at a time.
                        </p>
                        <p className="text-base sm:text-lg font-bold text-[#FFFFFF] lg:max-w-[294px]">
                            Eligibility, Residency and Regulators First. Then the Test.
                        </p>
                        <p className="sectionDescription text-[#D1D1D1] lg:max-w-[476px]">
                            In the Gulf, the hardest part of buying a penetration test is often not the testing. It is knowing which regulator applies,
                            whether a provider may deliver to you from outside the country, and where test data is allowed to live.
                            ISECURION settles those points in writing before it proposes work, then tests your applications, APIs, cloud and networks
                            to the standard your regulator and your customers expect.
                        </p>
                        <p className="sectionDescription text-[#D1D1D1] lg:max-w-[456px]">
                            Senior consultants run every engagement from first call to retest, using automation only for the repetitive parts.
                            ISECURION is a CREST-accredited company for penetration testing and CERT-In empanelled. See the wider VAPT services overview.
                        </p>
                        <div>
                            <h3 className="text-sm  sm:text-lg font-bold text-[#FFFFFF]">
                                Typical Gulf requests:
                            </h3>
                            <ul className="space-y-2.5 mt-3">
                                {usTeamsCall.map((item, index) => (
                                    <li
                                        key={index}
                                        className="text-sm sm:text-base font-normal flex items-center gap-2 text-[#9AA6CB] max-w-full"
                                    >
                                        <span>
                                            <Icon
                                                icon="mdi:check-circle"
                                                className="text-[#A4C75F]"
                                            />
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <p className="sectionDescription text-[#D1D1D1] mt-8">
                            Our Bengaluru team is only 1.5 to 2.5 hours ahead of the Gulf, so calls and readouts sit comfortably
                            inside your working day, including the Sunday to Thursday week.
                        </p>
                        <div className="mt-8 px-5 py-5 rounded-xl border-l-4 border-[#C8912A] bg-[#18191C]">
                            <p className="text-sm font-medium text-[#D1D1D1]">
                                <span className="font-bold text-white">Not every engagement can be delivered remotely.{' '}</span>
                                Some countries restrict cross-border cybersecurity services or require local
                                registration. We tell you early if a local licensed partner is needed.
                            </p>
                        </div>
                        <div className="flex gap-3 mt-8">
                            <button className="text-[15px] font-medium flex items-center gap-2 py-3 px-4 rounded-lg  cursor-pointer bg-[#FFFFFF] text-[#31435C]">
                                Request a scoping call{" "}
                                <span>
                                    <Icon icon="akar-icons:arrow-right" />
                                </span>
                            </button>
                            <button className="text-[15px] font-medium  py-3 px-4 rounded-lg  cursor-pointer  text-[#FFFFFF] border border-[#FFFFFF29]">
                                See Country Notes
                            </button>
                        </div>
                        <div className="flex gap-3 mt-8">
                            <h3 className="text-sm font-bold whitespace-nowrap text-[#9AA6CB]">
                                Countries:
                            </h3>
                            <ul className="flex flex-wrap gap-3">
                                {areasServed.map((item, index) => (
                                    <li
                                        key={index}
                                        className="w-fit text-sm font-semibold px-3 py-1.5 rounded-[99px] text-[#DCE4FF] border border-[#96A5FF57] bg-[#7C5CFF24]"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    {/* right side content  */}
                    <div className="w-full lg:flex-1 px-4 sm:px-8 py-6 rounded-3xl  bg-[#202123]">
                        <div className="space-y-1">
                            <h3 className="text-lg font-semibold text-[#FFFFFF]">
                                Request a GCC Testing Proposal
                            </h3>
                            <p className="text-base font-medium text-[#D9D9D9]">
                                Tell us what you need and when. We reply within one working day.
                            </p>
                        </div>
                        <div className="mt-5">
                            <form className="space-y-4">
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <label
                                            htmlFor="work-email"
                                            className="text-sm font-medium text-[#FEFEFE]"
                                        >
                                            Work Email <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="youremail@gmail.com"
                                            {...register("workEmail", { required: true })}
                                            className={`text-sm font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.workEmail ? "border-red-500" : ""}`}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <label
                                            htmlFor="company"
                                            className="text-sm font-medium text-[#FEFEFE]"
                                        >
                                            Company Name
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Company name"
                                            className="text-sm font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1]"
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <label className="text-sm font-medium text-[#FEFEFE]">
                                            Phone / WhatsApp number {""}
                                            <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            placeholder="+91...."
                                            {...register("phone", { required: true })}
                                            className={`text-sm font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.phone ? "border-red-500" : ""}`}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <label
                                            htmlFor="company"
                                            className="text-sm font-medium text-[#FEFEFE]"
                                        >
                                            Country
                                        </label>
                                        <select
                                            {...register("country", { required: true })}
                                            className={`text-sm font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.country ? "border-red-500" : ""}`}
                                        >
                                            <option value="">Country</option>
                                            <option value="Saudi Arabia">Saudi Arabia</option>
                                            <option value="United Arab Emirates">United Arab Emirates</option>
                                            <option value="Qatar">Qatar</option>
                                            <option value="Kuwait">Kuwait</option>
                                            <option value="Bahrain">Bahrain</option>
                                            <option value="Oman">Oman</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <label
                                            htmlFor="sector"
                                            className="text-sm font-medium text-[#FEFEFE]"
                                        >
                                            Sector
                                        </label>
                                        <select
                                            {...register("sector")}
                                            className={`text-sm font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.sector ? "border-red-500" : ""}`}
                                        >
                                            <option value="">Sector</option>
                                            <option value="Banking / financial services">Banking / financial services</option>
                                            <option value="Fintech / payments">Fintech / payments</option>
                                            <option value="Government / public sector">Government / public sector</option>
                                            <option value="Energy / oil and gas / utilities">Energy / oil and gas / utilities</option>
                                            <option value="Telecom">Telecom</option>
                                            <option value="Healthcare">Healthcare</option>
                                            <option value="Retail / real estate / hospitality">Retail / real estate / hospitality</option>
                                            <option value="Technology / SaaS">Technology / SaaS</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <label
                                            htmlFor="test"
                                            className="text-sm font-medium text-[#FEFEFE]"
                                        >
                                            What is driving the test?{' '}
                                            <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            {...register("testReason", { required: true })}
                                            className={`text-sm font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.country ? "border-red-500" : ""}`}
                                        >
                                            <option value="">What is driving the test?</option>
                                            <option value="NCA ECC / CCC">NCA ECC / CCC</option>
                                            <option value="SAMA framework">SAMA framework</option>
                                            <option value="UAE information assurance / central bank">UAE information assurance / central bank</option>
                                            <option value="PDPL / data protection">PDPL / data protection</option>
                                            <option value="PCI DSS">PCI DSS</option>
                                            <option value="Government tender or customer request">Government tender or customer request</option>
                                            <option value="Pre-launch / general security">Pre-launch / general security</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="">
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <label
                                            htmlFor="company"
                                            className="text-sm font-medium text-[#FEFEFE]"
                                        >
                                            Type of testing required{" "}
                                            <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            {...register("testingType", { required: true })}
                                            className={`text-sm font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.testingType ? "border-red-500" : ""}`}
                                        >
                                            <option value="">Type of testing required </option>
                                            <option value="web">Web application</option>
                                            <option value="api">API</option>
                                            <option value="mobile">Mobile Application</option>
                                            <option value="">
                                                Internal / external infrastructure
                                            </option>
                                            <option value="">Cloud</option>
                                            <option value="">Red team</option>
                                            <option value="">AI application or MCP server</option>
                                            <option value="">
                                                Multiple services / not sure yets
                                            </option>
                                        </select>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Turnstile
                                        ref={turnstileRef}
                                        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                                        onSuccess={(token) => setTurnstileToken(token)}
                                        onExpire={() => setTurnstileToken("")}
                                        onError={() => setTurnstileToken("")}
                                    />
                                </div>
                                <div className="flex gap-3">
                                    <input
                                        type="checkbox"
                                        required
                                        className="appearance-auto not-checked:appearance-none w-4 h-4 rounded-sm cursor-pointer shrink-0 text-white border-[1.4px] border-[#D1D1D1] bg-[#000C1C] "
                                    />

                                    <p className="text-[11px] font-medium text-[#D1D1D1] max-w-[500px]">
                                        By clicking submit below, you agree to our Terms of Use and
                                        Privacy Policy. Additionally, you consent to allow ISECURION
                                        Technology & Consulting Pvt. Ltd. to store and process the
                                        personal information submitted above to provide you the
                                        content requested.
                                    </p>
                                </div>
                                <button
                                    type="submit"
                                    className={`flex w-full items-center justify-center gap-2 rounded-[10px] border-[2px] border-[#3263B1] bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] py-3 text-base font-semibold text-white ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                                >
                                    <span>
                                        {loading ? "Requesting..." : "Request a Scoping Call "}
                                    </span>

                                    <Icon
                                        icon="at-icons:arrow-right"
                                        className="h-[15px] w-[15px]"
                                    />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* statistics  */}
            <section className="py-8 bg-[#08152899] border-t border-b border-[#13304F]">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-14">
                        {statistics.map((item, index) => (
                            <div key={index} className="space-y-2">
                                <h3
                                    className={`text-2xl md:text-4xl font-medium ${index === 0 ? "text-[#0F66EA]" : index === 1 ? "text-[#C8912A]" : index === 2 ? "text-[#3B9E6A]" : "text-[#E24B4A]"}`}
                                >
                                    {item.number}
                                </h3>
                                <p className="text-sm font-normal text-[#B1B2B4] max-w-[240px]">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <div className="space-y-4">
                        <h2 className="max-w-3xl text-[#FEFEFE]">
                            Why Gulf Organisations Commission Penetration Tests
                        </h2>
                        <p className="sectionDescription text-[#D1D1D1]">
                            A penetration test puts a skilled attacker, with your permission, against your own systems.
                            The result is a ranked list of the weaknesses that could really be exploited, what each would expose,
                            and how to close it.
                        </p>
                        <p className="sectionDescription text-[#D1D1D1]">
                            Gulf economies are digitising quickly, with national digital identity, open banking, smart city platforms and large cloud
                            and AI investments. National regulators have responded with detailed control frameworks, such as Saudi Arabia's Essential
                            Cybersecurity Controls and SAMA framework and the UAE's information
                            assurance standards, and with new personal data laws in most of the region. Government and large enterprise buyers pass
                            those expectations down to their suppliers.
                        </p>
                        <p className="sectionDescription text-[#D1D1D1]">
                            That makes independent test evidence a standard part of doing business: for a licence review, a tender,
                            a supplier assessment or a board paper. A scanner report rarely satisfies a Gulf regulator.
                            A human-led penetration test with a retest usually does.
                        </p>
                    </div>
                    <div className="mt-10 px-4 py-5 flex items-start gap-4 rounded-xl bg-[#FBBF2412] border-l-4 border-[#C8912A]">
                        <span>
                            <Icon
                                icon="bi:exclamation-triangle-fill"
                                className="text-2xl text-[#FBBF24]"
                            />
                        </span>
                        <p className="text-sm sm:text-base font-medium  leading-[25px] text-[#D1D1D1]">
                            <span className="font-semibold text-[#FFFFFF]">
                                Written authorisation is mandatory
                            </span>{" "}
                            Gulf cybercrime laws treat unapproved access as an offence.
                            We do not touch a system until scope, rules of engagement and test windows are signed.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#050B18] py-14 sm:py-16 lg:py-[72px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[31px]">

                    {/* SECTION HEADER */}
                    <div className="mb-10 space-y-4 sm:mb-12 lg:mb-[46px]">
                        <h2 className="font-normal leading-[1.4] text-white max-w-[690px]">
                            Check Provider Eligibility Before You Compare Quotes
                        </h2>

                        <p className="max-w-6xl text-[15px] leading-[1.7] text-[#D1D1D1] sm:text-base lg:text-[18px]">
                            A low price means little if the provider is not allowed to deliver, or if your data ends up where the rules forbid. Ask every vendor the same four questions.
                        </p>
                    </div>

                    {/* SERVICES GRID */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[25px]">

                        {relatedServices.map((service) => (
                            <article
                                key={service.title}
                                className="flex lg:min-h-[250px] flex-col rounded-[20px] border border-[#96A5FF29] bg-[#080E1B]/20 p-6 transition-colors duration-300 hover:border-[#0F66EA66] sm:min-h-[260px] sm:p-7 lg:min-h-[280px] lg:p-8"
                            >
                                {/* ICON */}
                                <span
                                    className={`mb-5 flex h-[40px] w-[40px] lg:h-[50px] lg:w-[50px] shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br ${service.gradient}`}
                                >
                                    <Icon
                                        icon={service.icon}
                                        className="h-[20px] w-[20px] lg:h-[26px] lg:w-[26px] text-white"
                                        aria-hidden
                                    />
                                </span>

                                {/* TITLE */}
                                <h4 className="mb-3 text-base font-medium leading-[1.3] tracking-[-0.02em] text-white sm:text-lg">
                                    {service.title}
                                </h4>

                                {/* DESCRIPTION */}
                                <p className="text-sm sm:text-[14px] leading-[1.75] text-[#9AA6CB] sm:text-[15px] lg:max-w-[200px]">
                                    {service.description}
                                </p>
                            </article>
                        ))}

                    </div>
                    <div className="mt-10 px-4 py-5 flex items-start gap-4 rounded-xl bg-[#22D3EE12] border-l-4 border-[#0FEADB]">
                        <p className="text-sm sm:text-base font-medium  leading-[25px] text-[#D1D1D1]">
                            <span className="font-semibold text-[#FFFFFF]">
                                Our commitment:
                            </span>{" "}
                            Before we propose work in a Gulf country, we establish and confirm in writing the licensing,
                            delivery and data position for that engagement. If a local licensed partner is needed, we say so at the start.
                        </p>
                    </div>
                </div>

            </section>

            <section className="w-full py-14 bg-[#050B18]">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    {/* heading  */}
                    <div className=" lg:max-w-5xl space-y-4 text-center lg:text-left">
                        <h2
                            className="text-[#FFFFFF] max-w-[650px]"
                        >Twelve Controls to Put in Place Before the Pentest</h2>
                        <p className="sectionDescription text-[#D1D1D1]">
                            Fixing the basics first makes a pentest more valuable, because testers can spend their time on the subtle chains instead of the obvious gaps.
                        </p>
                    </div>
                    <div className="mt-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
                            {ourServices.map((service, index) => (
                                <AnimatedCard
                                    key={index}
                                    delay={index * 0.12}
                                    className="p-8 sm:py-10 rounded-[9px] bg-[#0E1623] border border-[#18242F]"
                                >
                                    <div className="flex">
                                        <div className="space-y-4">
                                            <h3 className={`text-sm font-semibold tracking-[2.5px] flex items-center  gap-2  uppercase ${index === 0 ? 'text-[#3B9E6A]' : 'text-[#C8912A]'}`}>
                                                <span className={`inline-block w-[35px] h-[1px] ${index === 0 ? 'bg-[#3B9E6A]' : 'bg-[#C8912A]'}`}></span>{" "}
                                                {service.heading}
                                            </h3>
                                        </div>
                                    </div>
                                    <div className="mt-6 ml-3">
                                        <ul className="space-y-4 max-w-[500px]">
                                            {service.list.map((item, listindex) => (
                                                <motion.li
                                                    key={listindex}
                                                    initial={{ opacity: 0, y: 18 }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    viewport={{ once: true, amount: 0.3 }}
                                                    transition={{
                                                        duration: 0.6,
                                                        delay: listindex * 0.3,
                                                        ease: [0.22, 1, 0.36, 1],
                                                    }}
                                                    className="text-[15px] font-normal text-[#D1D1D1]"
                                                >
                                                    <span className="flex items-center gap-2">
                                                        <CheckIcon />
                                                        {item}
                                                    </span>
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </div>
                                </AnimatedCard>
                            ))}
                        </div>
                    </div>
                </div>
            </section>


            {/* GCC COUNTRY NOTES SECTION */}
            <section className="w-full bg-[#060B17] py-12 sm:py-14 lg:py-[64px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">

                    {/* SECTION HEADER */}
                    <div className="mb-8 sm:mb-10 lg:mb-[46px]">
                        <h2 className="mb-3 font-normal leading-[1.35] text-white lg:max-w-[760px]">
                            Country Notes: What Shapes a Test
                            <br className="hidden sm:block" /> in Each GCC State
                        </h2>

                        <p className="text-[14px] sm:text-base leading-[1.8] text-[#D1D1D1] lg:max-w-5xl">
                            These notes summarise the bodies and frameworks that most often shape
                            a testing engagement. They are an orientation, not legal advice, and
                            the rules change, so confirm the current position for your organisation.
                        </p>
                    </div>

                    {/* COUNTRY CARDS */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[14px]">

                        {gccCountries.map((country) => (
                            <article
                                key={country.name}
                                className="flex h-full flex-col rounded-[13px] border border-[#96A5FF20] bg-[#060D1B] p-5 transition-colors duration-300 sm:p-[18px] lg:px-[25px] lg:py-[35px]"
                            >
                                {/* COUNTRY ICON */}
                                <div
                                    className={`mb-3 flex h-[40px] w-[40px] sm:h-[45px] sm:w-[45px] shrink-0 items-center justify-center rounded-[9px] bg-gradient-to-br ${country.gradient} shadow-[0_0_16px_rgba(80,110,255,0.18)]`}
                                >
                                    <Icon
                                        icon={country.icon}
                                        className="h-[22px] w-[22px] sm:h-[25px] sm:w-[25px] text-white"
                                        aria-hidden
                                    />
                                </div>

                                {/* COUNTRY NAME */}
                                <h3 className="mb-2 text-base font-semibold leading-[1.4] text-white sm:text-[17px]">
                                    {country.name}
                                </h3>

                                {/* COUNTRY DETAILS */}
                                <div className="space-y-[7.5px] text-sm leading-[1.65] text-[#9AA6CB] sm:text-[15px]">

                                    <p>
                                        <strong className="font-semibold text-white">
                                            Key bodies:
                                        </strong>{" "}
                                        {country.bodies}
                                    </p>

                                    <p>
                                        <strong className="font-semibold text-white">
                                            Frameworks:
                                        </strong>{" "}
                                        {country.frameworks}
                                    </p>

                                    <p>
                                        <strong className="font-semibold text-white">
                                            Watch for:
                                        </strong>{" "}
                                        {country.watchFor}
                                    </p>

                                </div>
                            </article>
                        ))}

                    </div>
                </div>
            </section>

            <section className="relative w-full py-14 overflow-hidden bg-[#060B17]">
                <div className="max-w-7xl mx-auto px-6 sm:px-10 sm:py-8">
                    {/* this is the heading  */}
                    <Animation>
                        <div className="space-y-4 text-center lg:text-left">
                            <h2 className="font-medium text-[#FFFFFF] max-w-[650px]">
                                Four Levels of Testing, From Baseline to Adversary
                            </h2>
                            <p className="text-base sm:text-lg leading-[25px] md:leading-[31px] text-[#D1D1D1]">
                                Gulf regulators increasingly expect maturity over time. Most organisations climb these levels in order.
                            </p>
                        </div>
                    </Animation>
                    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                        {fourLevelsOfTesting.map((item, index) => (
                            <AnimatedCard key={index} delay={index * 0.15}>
                                <div className="flex flex-col justify-between space-y-2 h-auto  md:h-[180px]">
                                    <p className="text-base font-semibold flex items-center gap-2 text-[#0FEADB] tracking-[3px]">
                                        {item.number}

                                    </p>
                                    <h3 className="mt-3 text-sm sm:text-[17px] font-medium text-[#F5F0E8]  lg:leading-7">
                                        {item.title}
                                    </h3>
                                    <p className="lg:mt-3 text-[15px] font-normal leading-[24px] text-[#D1D1D1] max-w-[230px]">
                                        {item.description}
                                    </p>
                                </div>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#050B18] py-12 sm:py-14 lg:py-[40px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">
                    <h2 className="mb-5 max-w-[540px] text-[28px] font-normal leading-[1.45] text-white sm:text-[30px] lg:text-[28px] xl:text-[30px]">
                        Regulatory Context for MCP and AI Agents
                    </h2>

                    <p className="mb-9 max-w-[1090px] text-sm sm:text-base leading-[1.7] text-[#D1D1D1] lg:mb-[36px]">
                        India has no MCP-specific regulation. The obligations that matter
                        attach to the data, systems and incidents that MCP-connected agents
                        touch. Confirm exact applicability with your legal and compliance
                        advisers.
                    </p>

                    {/* table */}
                    <div
                        role="table"
                        aria-label="Regulatory context for MCP and AI agents"
                        className="overflow-hidden rounded-[18px] border border-[#96A5FF29] bg-[#070b19]"
                    >
                        {/* header (desktop) */}
                        <div
                            role="row"
                            className={`${GRID2} hidden border-b border-[#96A5FF57] bg-[#7C5CFF29] px-[16px] py-[16px] text-sm sm:text-base font-semibold text-white md:grid`}
                        >
                            <div role="columnheader">Delivery model</div>
                            <div role="columnheader">When it fits</div>
                            <div role="columnheader">What to confirm</div>
                        </div>

                        {ROWS.map((r) => (
                            <div
                                key={r.model}
                                role="row"
                                className={`${GRID2} space-y-4 border-b border-[#171d30] px-5 py-5 last:border-b-0 md:space-y-0 md:px-[16px] md:py-[18px]`}
                            >
                                <div role="cell">
                                    <MobileLabel>Delivery model</MobileLabel>
                                    <span className="text-sm sm:text-base font-semibold leading-[1.6] text-white">
                                        {r.model}
                                    </span>
                                </div>
                                <div role="cell">
                                    <MobileLabel>When it fits</MobileLabel>
                                    <span className="text-sm sm:text-base leading-[1.6] text-[white]">
                                        {r.when}
                                    </span>
                                </div>
                                <div role="cell">
                                    <MobileLabel>What to confirm</MobileLabel>
                                    <span className="text-sm sm:text-base leading-[1.6] text-[white]">
                                        {r.confirm}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* note */}
                    <div className="mt-9 rounded-[10px] border-l-[3px] border-l-[#0FEADB] bg-[#22D3EE12] px-4 py-5 text-sm sm:text-base leading-[1.65] text-white lg:mt-[32px]">
                        <strong className="text-[white] font-semibold">Tip:</strong> If you are issuing a tender, state the licensing, residency and personnel requirements in the document. It saves time and screens out vendors who cannot comply.
                    </div>
                </div>
            </section>

            <section className="relative w-full py-14 overflow-hidden bg-[#050B18]">
                <Animation>
                    <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
                        <div className="max-w-6xl space-y-4 text-center lg:text-left">
                            <h2
                                className="text-[#FFFFFF] max-w-[700px]"
                            >Gulf-Specific Things We Test</h2>
                            <Animation>
                                <p className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] ">
                                    Beyond the usual web, API, cloud and network scope, Gulf environments bring a few patterns we plan for.
                                </p>
                            </Animation>
                        </div>
                        <div className="mt-10 lg:mt-12">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {industriesWeServe.map((item, index) => (
                                    <AnimatedCard
                                        delay={index * 0.15}
                                        key={index}
                                        className="relative flex flex-col justify-between p-5 space-y-4 rounded-lg bg-[#66666614] border border-[#0B15301F]"
                                    >
                                        <div className="absolute left-0 w-[2.5px] h-[25px] rounded-tr-2xl rounded-br-2xl bg-[#0FEADB]"></div>
                                        <div className="flex items-center justify-between gap-8">
                                            <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                                                {item.heading}
                                            </h3>
                                        </div>
                                        <p className="text-[15px] font-normal leading-[24px] text-[#D1D1D1] max-w-[310px]">
                                            {item.description}
                                        </p>
                                    </AnimatedCard>
                                ))}
                            </div>
                        </div>
                        <div>
                            <Animation>
                                <p className="mt-14 text-center text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] lg:max-w-5xl mx-auto">
                                    The depth of a test follows what you hand over. Black box starts with nothing, grey box adds accounts and documents, and
                                    white box adds design and code. Reporting comes as an executive summary, a detailed findings report, a live walkthrough and a closing retest report.
                                </p>
                            </Animation>
                        </div>
                    </div>
                </Animation>
            </section>


            {/* DATA PROTECTION & BREACH REPORTING SECTION */}
            <section className="w-full bg-[#060B17] py-12 sm:py-14 lg:py-[64px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">

                    {/* SECTION HEADER */}
                    <div className="mb-8 sm:mb-10 lg:mb-[40px]">
                        <h2 className="mb-4 lg:max-w-[600px] text-[26px] font-normal leading-[1.4] text-white sm:text-[32px] lg:text-[32px]">
                            Data Protection and Breach Reporting in the Gulf
                        </h2>

                        <p className="text-[16px] lg:max-w-6xl sm:text-[17px] leading-[1.75] text-[#D1D1D1] sm:text-[15px]">
                            Most Gulf states now have a personal data law, and breach duties are
                            tightening. Use these notes as a starting point and confirm the
                            current wording for your jurisdiction.
                        </p>
                    </div>

                    {/* INFORMATION CARDS */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-[18px]">

                        {gccBreachNotes.map((item) => (
                            <article
                                key={item.title}
                                className="rounded-[16px] border border-[#96A5FF29] bg-[#060D1B] p-5 transition-colors duration-300 hover:border-[#96A5FF50] sm:p-6 lg:p-[24px]"
                            >

                                {/* CARD HEADING */}
                                <div className="mb-2 flex items-center gap-2">
                                    <Icon
                                        icon={item.icon}
                                        className={`h-[17px] w-[17px] shrink-0 ${item.iconColor}`}
                                        aria-hidden
                                    />

                                    <h3 className="text-[14px] font-semibold leading-[1.4] text-white sm:text-[15px]">
                                        {item.title}
                                    </h3>
                                </div>

                                {/* CARD CONTENT */}
                                <div className="space-y-2 text-[14px] leading-[1.75] text-[#9AA6CB] sm:text-[15px]">

                                    {item.content.map((paragraph, index) => (
                                        <p key={index}>
                                            <strong className="font-semibold text-[white]">
                                                {paragraph.label}
                                            </strong>{" "}
                                            {paragraph.text}
                                        </p>
                                    ))}

                                </div>
                            </article>
                        ))}

                    </div>

                    {/* INCIDENT RESPONSE CTA */}
                    <div className="mt-8 rounded-[10px] border-l-[3px] border-l-[#0FEADB] bg-[#22D3EE12] px-4 py-5 sm:mt-9 sm:px-5 sm:py-[22px] lg:mt-[44px]">

                        <p className="text-[13px] leading-[1.8] text-[#D1D9E7] sm:text-[14px]">
                            <strong className="font-semibold text-white">
                                Responding to an incident?
                            </strong>{" "}
                            Call our{" "}
                            <a
                                href=""
                                className="text-[#3979E8] transition-colors hover:text-[#6FA0FF]"
                            >
                                DFIR and incident response specialists
                            </a>
                            , or ask about{" "}
                            <a
                                href=""
                                className="text-[#3979E8] transition-colors hover:text-[#6FA0FF]"
                            >
                                24/7 managed monitoring
                            </a>
                            .
                        </p>

                    </div>

                </div>
            </section>


            {/* SECTORS WE TEST SECTION */}
            <section className="w-full bg-[#060B17] py-12 sm:py-14 lg:py-[64px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">

                    {/* SECTION HEADER */}
                    <div className="mb-9 sm:mb-10 lg:mb-[46px]">
                        <h2 className="mb-4 text-[26px] font-normal leading-[1.35] text-white sm:text-[30px] lg:text-[32px]">
                            Sectors We Test For in the Gulf
                        </h2>

                        <p className="text-[14px] leading-[1.7] text-[#D1D1D1] sm:text-base">
                            Each sector meets a different regulator and a different audience for the report.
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

                                                <span className="text-[13px] leading-[1.6] text-[#9AA6CB] sm:text-[14px]">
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


            {/* WHAT TO CONFIRM BEFORE YOU SIGN */}
            <section className="w-full bg-[#060B17] py-12 sm:py-14 lg:py-[64px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">

                    {/* SECTION HEADER */}
                    <div className="mb-9 sm:mb-10 lg:mb-[44px]">
                        <h2 className="mb-4 text-[27px] font-normal leading-[1.35] text-white sm:text-[32px] lg:text-[34px]">
                            What to Confirm Before You Sign
                        </h2>

                        <p className="text-[14px] leading-[1.7] text-[#C0C6D3] sm:text-[16px]">
                            A short list that prevents most surprises when buying penetration testing in the GCC.
                        </p>
                    </div>

                    {/* CHECKLIST CARDS */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">

                        {gccChecklist.map((item) => (
                            <article
                                key={item.category}
                                className="flex h-full flex-col rounded-[10px] border border-[#96A5FF20] bg-[#101723] px-5 py-7 sm:px-6 sm:py-8 lg:min-h-[266px] lg:px-[26px] lg:py-[35px]"
                            >

                                {/* CATEGORY HEADING */}
                                <div className="mb-6 flex items-center gap-3">
                                    <span className="h-px w-[33px] shrink-0 bg-[#0FEADB]" />

                                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0FEADB] sm:text-[13px]">
                                        {item.category}
                                    </h3>
                                </div>

                                {/* CHECKLIST */}
                                <ul className="space-y-4">
                                    {item.points.map((point) => (
                                        <li
                                            key={point}
                                            className="flex items-start gap-2.5"
                                        >
                                            <Icon
                                                icon="mdi:check-circle"
                                                className="mt-[3px] h-[15px] w-[15px] shrink-0 text-[#A4C96B]"
                                                aria-hidden
                                            />

                                            <span className="text-[13px] leading-[1.65] text-[#C4CBD6] sm:text-[14px]">
                                                {point}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                            </article>
                        ))}

                    </div>
                </div>
            </section>


            {/* WHERE WE WORK SECTION */}
            <section className="w-full bg-[#060B17] py-16 sm:py-20 lg:py-[82px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">

                    <div className="mx-auto max-w-[1000px] text-center">

                        {/* HEADING */}
                        <h2 className="mb-5 text-[28px] font-normal leading-[1.3] text-white sm:text-[34px] lg:text-[36px]">
                            Where We Work
                        </h2>

                        {/* DESCRIPTION */}
                        <p className="mx-auto max-w-[950px] text-[14px] leading-[1.85] text-[#C0C6D3] sm:text-[16px]">
                            We support organisations in Riyadh, Jeddah and the Eastern Province in
                            Saudi Arabia, in Dubai, Abu Dhabi and Sharjah in the UAE, and in Doha,
                            Kuwait City, Manama and Muscat, subject to the delivery rules for each
                            country. Workshops and readouts are held by video, with in-country
                            attendance arranged where needed.
                        </p>

                        {/* LOCATION PILLS */}
                        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:mt-12 sm:gap-[9px] lg:mt-[50px]">
                            {gccLocations.map((location) => (
                                <span
                                    key={location}
                                    className="inline-flex items-center justify-center rounded-full border border-[#7663C45C] bg-[#7663C426] px-[14px] py-[7px] text-[12px] font-medium text-[#E0DDF5] transition-colors duration-300 hover:border-[#9684E9] hover:bg-[#7663C445] sm:px-[15px] sm:py-[8px] sm:text-[13px]"
                                >
                                    {location}
                                </span>
                            ))}
                        </div>

                    </div>
                </div>
            </section>
            
            <section className="w-full bg-[#050B18] py-14 sm:py-16 lg:py-[72px]">
                    <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[31px]">
            
                      {/* SECTION HEADER */}
                      <div className="mb-10 space-y-4 sm:mb-12 lg:mb-[46px]">
                        <h2 className="font-normal leading-[1.2] text-white ">
                          Related ISECURION Services
                        </h2>
            
                        <p className="text-[15px] leading-[1.7] text-[#D1D1D1] sm:text-base lg:text-[18px]">
                          Most UK clients pair testing with monitoring, response, compliance or security leadership. These are the services they combine with it.
                        </p>
                      </div>
            
                      {/* SERVICES GRID */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[25px]">
            
                        {services.map((service) => (
                          <article
                            key={service.title}
                            className="flex lg:min-h-[250px] flex-col rounded-[20px] border border-[#96A5FF29] bg-[#080E1B]/20 p-6 transition-colors duration-300 sm:min-h-[260px] sm:p-7 lg:min-h-[280px] lg:p-8"
                          >
                            {/* ICON */}
                            <span
                              className={`mb-5 flex h-[40px] w-[40px] lg:h-[45px] lg:w-[45px] shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br ${service.gradient}`}
                            >
                              <Icon
                                icon={service.icon}
                                className="h-[20px] w-[20px] lg:h-[22px] lg:w-[22px] text-white"
                                aria-hidden
                              />
                            </span>
            
                            {/* TITLE */}
                            <h3 className="mb-3 text-base sm:text-[18px] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[19px]">
                              {service.title}
                            </h3>
            
                            {/* DESCRIPTION */}
                            <p className="text-sm sm:text-[15px] leading-[1.75] text-[#D1D1D1] sm:text-[16px]">
                              {service.description}
                            </p>
                          </article>
                        ))}
            
                      </div>
                    </div>
                  </section>


            {/* LOCAL FIRMS & INTEGRATORS SECTION */}
            <section className="w-full bg-[#060B17] py-12 sm:py-16 lg:py-[64px]">

                {/* SECTION HEADING */}
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">
                    <h2 className="mb-9 text-center text-[26px] font-normal leading-[1.35] text-white sm:mb-10 sm:text-[32px] lg:mb-[40px] lg:text-[34px]">
                        For Licensed Local Firms and Integrators
                    </h2>
                </div>

                {/* FULL-WIDTH BLACK CTA */}
                <div className="w-full bg-black px-5 py-8 text-center sm:px-8 sm:py-9 lg:px-10 lg:py-[27px]">

                    <h3 className="mb-3 text-[16px] font-semibold leading-[1.5] text-white sm:text-[17px]">
                        Hold the licence but need testing capacity?
                    </h3>

                    <p className="mx-auto max-w-[900px] text-[13px] leading-[1.8] text-[#C2C2C2] sm:text-[14px] sm:leading-[1.9]">
                        If you are a licensed Gulf security firm or systems integrator, our
                        Bengaluru team can supply testers and reporting behind your brand,
                        within the limits of your licence and your customer contracts.
                    </p>

                    <div className="mt-6 sm:mt-7">
                        <a
                            href="/company/contact"
                            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[9px] bg-white px-5 py-3 text-[13px] font-medium text-[#18202D] transition-colors duration-300 hover:bg-[#E5E7EB] sm:min-h-[44px] sm:px-6"
                        >
                            Discuss a Partnership
                            <Icon
                                icon="mdi:arrow-right"
                                className="h-4 w-4"
                                aria-hidden
                            />
                        </a>
                    </div>

                </div>
            </section>

            <FAQSection
                    variant="insight"
                    // eyebrow="FAQ'S"
                    title="Frequently Asked Questions: Penetration Testing in the GCC"
                    faqs={faqs}
                  />







        </div>
    );
}

export default PenetrationTestingUK;
