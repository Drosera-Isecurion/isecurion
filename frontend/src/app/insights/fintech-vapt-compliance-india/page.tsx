import React from "react";
import backgroundimage from "../../../assets/insights/fintech-vapt-compliance-india/heroBg.png";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import { Icon } from "@iconify/react";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";


const targets = [
    {
        title: "Direct Financial Access",
        text: "Real-time access to payment systems, bank accounts, and transaction processing capabilities create immediate financial risk.",
    },
    {
        title: "Rich Identity Data",
        text: "Comprehensive KYC databases with Aadhaar, PAN, bank details, and transaction patterns are valuable for identity fraud.",
    },
    {
        title: "Banking Integration",
        text: "Deep connectivity with banks, NBFCs, payment gateways, and financial ecosystems expands attack surface significantly.",
    },
    {
        title: "API-Driven Architecture",
        text: "Extensive API exposure creating multiple attack vectors and integration vulnerabilities across the ecosystem.",
    },
];

const supportCompanies = [
    {
        title: "Advanced Vulnerability Assessment and Penetration Testing",
        text: "Comprehensive testing across all attack surfaces",
    },
    {
        title: "RBI, PCI DSS, ISO 27001, and SOC 2 Readiness",
        text: "Complete compliance preparation and certification support",
    },
    {
        title: "Cloud and API Security Audits",
        text: "Specialized testing for cloud infrastructure and APIs",
    },
    {
        title: "Compliance Gap Analysis and Remediation",
        text: "Identify gaps and create actionable remediation roadmaps",
    },
    {
        title: "Audit-Ready Reporting and Re-Testing",
        text: "Comprehensive documentation for regulatory compliance",
    },
];

const securityRisks = [
    {
        title: "Broken Access Control",
        description:
            "Unauthorized access to other users' accounts, transactions, and financial data",
    },
    {
        title: "Weak Authentication Mechanisms",
        description:
            'Inadequate password policies, missing MFA, weak session management',
    },
    {
        title: "Session Hijacking",
        description:
            "Token theft, session fixation, and cookie manipulation enabling account takeover",
    },
    {
        title: "Insecure Data Storage",
        description:
            'Plaintext financial data stored on mobile devices without proper encryption',
    },
];

const securityPartners = [
    {
        title: "Frequent Audits",
        description:
            "Regular regulatory assessments and partner security evaluations",
    },
    {
        title: "Rapid Product Releases",
        description:
            'Fast development cycles requiring security without slowing innovation',
    },
    {
        title: "Enterprise Security Assessments",
        description:
            "Stringent security requirements from banking and enterprise partners",
    },
    {
        title: "Investor Due Diligence",
        description:
            'Security maturity scrutiny during fundraising rounds',
    },
];

const cyberThreat = [
    {
        title: "Financial Fraud",
        description:
            "Unauthorized transactions, fund transfers, payment manipulation, and direct theft from customer accounts.",
    },
    {
        title: "Account Takeover",
        description:
            'Credential compromise, session hijacking, and unauthorized account access for financial gain.',
    },
    {
        title: "Data Theft & Identity Misuse",
        description:
            "Customer data exfiltration for identity fraud, resale on dark web, and synthetic identity creation.",
    },
    {
        title: "Large-Scale API Abuse",
        description:
            'Automated scraping, credential stuffing, rate limit bypass, and mass enumeration attacks.',
    },
    {
        title: "Business Logic Exploitation",
        description:
            "Referral program abuse, transaction manipulation, and exploiting payment flow vulnerabilities.",
    },
    {
        title: "Ransomware & Extortion",
        description:
            "Encryption of critical financial systems and threatening public disclosure of customer data.",
    },
];

const tableHeadClass = "bg-[#C990EE] text-[#0B0B12]";

const mandateImpactCards = [
    {
        title: "Vulnerability Assessment (VA)",
        icon: "bi:shield-check",
        intro: "",
        points: [
            "Web applications (customer portals, dashboards)",
            "Mobile applications (Android & iOS banking apps)",
            "APIs and microservices (payment gateways, integrations)",
            "Cloud infrastructure (AWS, Azure, GCP)",
            "Networks and servers (payment processing infrastructure)",
        ],
        takeaway:
            "VA helps FinTech companies understand where they are exposed before attackers exploit those gaps.",
    },
    {
        title: "Penetration Testing (PT)",
        icon: "bi-globe2",
        intro: "Penetration Testing simulates real-world attacks by ethically exploiting vulnerabilities to determine:",
        points: [
            "Whether unauthorized transactions are possible",
            "If sensitive financial or customer data can be accessed",
            "How attackers could escalate privileges",
            "The real business impact of security flaws",
        ],
        takeaway:
            "For FinTech companies, PT is essential for RBI audits, enterprise onboarding, and investor due diligence.",
    },
];

const regulatoryTech = [
    {
        title: "RBI Cybersecurity Framework",
        icon: "bi:shield-check",
        intro: "The Reserve Bank of India mandates cybersecurity controls for regulated entities and their service providers, including:",
        points: [
            "Periodic VAPT",
            "Risk assessment and reporting",
            "Incident response and breach notification",
            "Security governance",
        ],
        takeaway:
            "Consequence: Non-compliance can result in penalties or operational restrictions.",
    },
    {
        title: "NPCI Security Guidelines",
        icon: "bi-bank2",
        intro: "FinTech companies participating in:",
        points: [
            "UPI",
            "RuPay",
            "Payment switching networks",
        ],
        takeaway:
            "must follow NPCI security and audit requirements.",
    },
    {
        title: "PCI DSS Compliance",
        icon: "bi:shield-check",
        intro: "Mandatory for any FinTech handling cardholder data. PCI DSS includes:",
        points: [
            "Secure network design",
            "Encryption standards",
            "Access control policies",
            "Regular VAPT",
        ],
        takeaway: "",
    },
    {
        title: "ISO 27001 for FinTech Companies",
        icon: "bi:bank2",
        intro: "ISO 27001 establishes an Information Security Management System (ISMS) and is widely required by:",
        points: [
            "Banks",
            "Enterprise customers",
            "Global partners",
        ],
        takeaway: "",
    },
    {
        title: "SOC 2 Compliance",
        icon: "bi:shield-check",
        intro: "SOC 2 is essential for SaaS-based FinTech platforms serving international or enterprise clients, focusing on:",
        points: [
            "Security: System security controls and monitoring",
            "Availability: Uptime and disaster recovery capabilities",
            "Confidentiality: Data protection and access controls",
            "Privacy: Personal information handling practices",
        ],
        takeaway: "",
    },
];

const modelRows = [
    ["Storage Security", "Publicly accessible S3 buckets or Azure containers exposing customer data"],
    ["IAM & Access", "Over-privileged IAM roles enabling lateral movement and privilege escalation"],
    ["CI/CD Pipelines", "Insecure deployment pipelines exposing credentials and allowing unauthorized code changes"],
    ["Network Segmentation", "Poor network isolation allowing rapid breach propagation across systems"],
    ["Database Security", "Unencrypted databases containing sensitive financial and customer information"],
];

const faqs = [
  {
    question: "What is VAPT and why is it important for FinTech companies?",
    answer:
      "Vulnerability Assessment and Penetration Testing (VAPT) helps FinTech companies identify and exploit security weaknesses before attackers do. Since FinTech platforms handle financial transactions, customer identity data, and payment systems, VAPT is critical to prevent fraud, data breaches, and regulatory violations. Regular VAPT ensures a secure and compliant FinTech environment.",
  },
  {
    question:
      "Is VAPT mandatory for FinTech companies in India?",
    answer:
      "Yes. VAPT is mandatory or strongly recommended under multiple regulatory frameworks in India, including RBI cybersecurity guidelines, NPCI requirements, and PCI DSS standards. FinTech companies working with banks, NBFCs, or payment networks are typically required to conduct periodic VAPT.",
  },
  {
    question:
      "How often should FinTech companies conduct VAPT?",
    answer:
      "FinTech companies should perform VAPT at least quarterly, after major application or infrastructure changes, before regulatory audits, and before onboarding enterprise or banking partners. Regular testing ensures continuous security and compliance.",
  },
  {
    question: "What types of VAPT are required for FinTech platforms?",
    answer:
      "FinTech companies usually require web application penetration testing, mobile application security testing (Android & iOS), API and microservices penetration testing, cloud infrastructure VAPT, and network penetration testing. Each testing type addresses different attack surfaces in a FinTech ecosystem.",
  },
  {
    question: "Why is API penetration testing critical for FinTech companies?",
    answer:
      "APIs are the backbone of FinTech platforms, enabling integrations with banks, payment gateways, and partners. Weak API security can lead to unauthorized access, data leakage, or transaction manipulation. API penetration testing validates authentication, authorization, rate limiting, and data exposure controls.",
  },
  {
    question: "What are the common security vulnerabilities found in FinTech applications?",
    answer:
      "Common FinTech vulnerabilities include broken access control, insecure authentication and session management, business logic flaws, API authorization bypass, cloud misconfigurations, and sensitive data exposure. These vulnerabilities can directly impact financial transactions and customer trust.",
  },
  {
    question: "Does cloud-based FinTech infrastructure require separate security testing?",
    answer:
      "Yes. Cloud environments require specialized security testing due to shared responsibility models. Cloud security audits and VAPT identify misconfigurations, excessive permissions, insecure storage, and CI/CD risks, ensuring compliance with RBI, ISO 27001, and SOC 2 requirements.",
  },
  {
    question: "What compliance standards apply to FinTech companies in India?",
    answer:
      "Depending on the business model, FinTech companies may need to comply with RBI cybersecurity framework, NPCI security guidelines, PCI DSS (for card payments), ISO 27001 (ISMS), SOC 2 (for SaaS and global clients), and data protection and localization requirements.",
  },
  {
    question: "Is PCI DSS mandatory for all FinTech companies?",
    answer:
      "PCI DSS is mandatory for FinTech companies that store, process, or transmit cardholder data. Even indirect handling of card data through payment gateways may require PCI DSS compliance or validation.",
  },
  {
    question: "Why do FinTech startups need ISO 27001 or SOC 2 certification?",
    answer:
      "ISO 27001 and SOC 2 help FinTech startups win enterprise and banking clients, pass vendor risk assessments, build investor confidence, and demonstrate strong security governance. These certifications are often required during fundraising and partnerships.",
  },
  {
    question: "What is the difference between vulnerability assessment and penetration testing?",
    answer:
      "Vulnerability assessment identifies potential security weaknesses, while penetration testing actively exploits those weaknesses to assess real-world impact. VAPT combines both approaches to provide a comprehensive view of FinTech security risks.",
  },
  {
    question: "How long does a typical VAPT engagement take for a FinTech company?",
    answer:
      "A standard VAPT engagement typically takes 1 to 2 weeks for small applications and 2 to 4 weeks for complex FinTech platforms. Timelines depend on application size, number of APIs, and testing scope.",
  },
  {
    question: "Will VAPT affect live FinTech production systems?",
    answer:
      "Professional VAPT providers follow controlled testing methodologies to minimize disruption. Testing can be performed in staging or production environments with proper approvals and safeguards to ensure business continuity.",
  },
  {
    question: "Does ISECURION provide remediation and re-testing support?",
    answer:
      "Yes. ISECURION provides detailed vulnerability reports with risk ratings, practical remediation guidance, developer and security team support, and re-testing after fixes to validate closure. This ensures audit readiness and long-term security improvement.",
  },
  {
    question: "Why should FinTech companies in Bangalore choose ISECURION for VAPT & compliance?",
    answer:
      "ISECURION offers FinTech-focused VAPT expertise, deep understanding of Indian regulatory requirements, Bangalore-based delivery with pan-India reach, compliance-aligned and audit-ready reporting, and end-to-end support from testing to certification readiness. This makes ISECURION a trusted cybersecurity and compliance partner for FinTech companies.",
  },
];

function DataTable({
    headers,
    rows,
}: {
    headers: string[];
    rows: string[][];
}) {
    return (
        <>
            <div className="mt-8 space-y-3 lg:hidden">
                {rows.map((row) => (
                    <article
                        key={row[0]}
                        className="rounded-md border border-[#172333] bg-[#0A0D1E] p-4"
                    >
                        <h3 className="text-[14px] font-semibold text-white">{row[0]}</h3>
                        <dl className="mt-3 space-y-2">
                            {row.slice(1).map((cell, i) => (
                                <div key={headers[i + 1]}>
                                    <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C990EE]">
                                        {headers[i + 1]}
                                    </dt>
                                    <dd className="mt-0.5 text-[12px] text-[#C2C9D6]">{cell}</dd>
                                </div>
                            ))}
                        </dl>
                    </article>
                ))}
            </div>
            <div className="mt-8 hidden overflow-x-auto lg:block">
                <table className="w-full border-collapse bg-[#0A0D1E] text-left">
                    <thead className={tableHeadClass}>
                        <tr>
                            {headers.map((h) => (
                                <th
                                    key={h}
                                    className="border-x border-[#9C9C9C] px-3 py-3 text-[16px] font-semibold 2xl:text-[18px] text-white"
                                >
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row[0]}>
                                {row.map((cell, i) =>
                                    i === 0 ? (
                                        <th
                                            key={i}
                                            className="border-x border-[#FFFFFF42] px-3 py-3 text-[16px] font-semibold text-[#D1D1D1] 2xl:text-[18px] "
                                        >
                                            {cell}
                                        </th>
                                    ) : (
                                        <td
                                            key={i}
                                            className="border-x border-[#FFFFFF42] px-3 py-3 text-[14px] font-normal text-[#D1D1D1] 2xl:text-[16px]"
                                        >
                                            {cell}
                                        </td>
                                    ),
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}

const sectionClass = "mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8";
const h2Class =
    "max-w-[820px] text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]";
const stepTextClass =
    "text-[13px] leading-[1.9] text-[#C2C9D6] sm:text-[16px] sm:leading-[33px]";

const processSteps = [
    {
        phase: "Black Box Testing",
        what: "Simulates external attackers with no internal knowledge.",
        points: [
            "Tests from outside perspective",
            "No access to source code or architecture",
            "Identifies externally visible vulnerabilities",
            "Mimics real-world attack scenarios",
            "Best for external perimeter assessment",
        ],
    },
    {
        phase: "Grey Box Testing",
        what: "Tests authenticated user scenarios and role-based access.",
        points: [
            "Partial system knowledge provided",
            "Tests as authenticated users",
            "Validates role-based access controls",
            "Identifies privilege escalation risks",
            "Best for insider threat simulation",
        ],
    },
    {
        phase: "White Box Testing",
        what: "In-depth testing with full system visibility, ideal for compliance audits and secure code reviews.",
        points: [
            "Complete access to source code",
            "Architecture and design documentation",
            "Deep vulnerability analysis",
            "Code-level security assessment",
            "Best for compliance and certification",
        ],
    },
];

const securityTestingServices = [
    {
        title: "Web Application Penetration Testing",
        points: [
            "Customer portals and dashboards",
            "Payment processing interfaces",
            "Admin and backoffice systems",
            "Partner integration platforms",
        ],
    },
    {
        title: "Mobile App Security Testing",
        points: [
            "Android and iOS banking apps",
            "Payment and wallet applications",
            "Insecure data storage testing",
            "API and backend communication",
        ],
    },
    {
        title: "API & Microservices Security Testing",
        points: [
            "REST and GraphQL APIs",
            "Payment gateway integrations",
            "Banking API connections",
            "Third-party API security",
        ],
    },
    {
        title: "Cloud Security & Configuration Audits",
        points: [
            "AWS, Azure, GCP configurations",
            "IAM and access control reviews",
            "Storage and database security",
            "Container security audits",
        ],
    },
    {
        title: "Network Penetration Testing",
        points: [
            "Internal network security",
            "External perimeter testing",
            "Wireless network assessment",
            "VPN and remote access security",
        ],
    },
    {
        title: "Secure Code Review",
        points: [
            "Source code security analysis",
            "Vulnerability pattern detection",
            "Secure development recommendations",
            "SDLC security integration",
        ],
    },
];

function page() {
    return (
        <div className="bg-[#060D1B]">
            {/* hero section  */}
            <section
                className="relative bg-cover bg-center"
                style={{ backgroundImage: `url(${backgroundimage.src})` }}
            >
                <div className="mx-auto flex lg:min-h-[380px] max-w-6xl flex-col items-center px-4 pb-14 pt-12 text-center sm:px-6 sm:pb-16 sm:pt-16 lg:px-8">
                    <InsightBreadcrumb currentPage="FinTech VAPT & Compliance" />
                    <h1 className="mt-8 lg:max-w-[990px] text-white">
                        VAPT & Compliance Services for FinTech Companies in India: A Complete Cybersecurity & Regulatory Compliance Guide
                    </h1>
                </div>
            </section>

            <Animation>
                <section className="w-full py-10 lg:py-20">
                    <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-4">
                        <h2 className="text-[#FEFEFE] lg:max-w-5xl">Introduction: The Security Imperative for FinTech Companies in India</h2>
                        <p className="sectionDescription text-[#D1D1D1]">
                            India's FinTech ecosystem has witnessed explosive growth over the past decade. From digital payments and lending platforms to neo-banking,
                            wealth-tech, and insure-tech solutions, FinTech companies are redefining how financial services are delivered. Bangalore, in particular,
                            has emerged as a leading FinTech innovation hub, hosting startups, scale-ups, and global financial technology centers.{" "}
                        </p>
                        <p className="sectionDescription text-[#D1D1D1]">
                            However, with innovation comes risk.
                        </p>
                        <p className="sectionDescription text-[#D1D1D1]">
                            FinTech companies operate in one of the most targeted and regulated industries globally. Handling sensitive financial data, real-time transactions, and personally identifiable information (PII) makes them prime targets for cybercriminals. At the same time, regulators in India enforce strict cybersecurity and compliance requirements.
                        </p>
                        <p className="sectionDescription text-[#D1D1D1]">
                            This is why <span className="text-white font-semibold"> Vulnerability Assessment & Penetration Testing (VAPT)</span> and <span className="text-white font-semibold"> regulatory compliance audits </span> are no longer optional -
                            they are business-critical requirements for FinTech companies in Bangalore and across India.
                        </p>
                        <p className="sectionDescription text-[#D1D1D1]">
                            <span className="text-white font-semibold"> ISECURION </span> specializes in FinTech-focused VAPT and compliance services, helping organizations identify vulnerabilities, validate security controls, and achieve audit-ready compliance for financial technology platforms and regulated FinTech environments.
                        </p>
                    </div>
                </section>
            </Animation>

            <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
                <h2 className="mwx-w-[806px] text-white">
                    Why FinTech Companies Are High-Value Targets
                </h2>

                <div className="mt-[42px] grid gap-x-[28px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-[42px]">
                    {targets.map((location) => (
                        <article
                            key={location.title}
                            className="relative min-h-[150px] rounded-[8px] border border-[#0B15301F] self-stretch p-4 sm:p-5 lg:p-[20px] bg-[#66666614]"
                        >
                            <h3 className="-ml-4 border-l-[3px] border-[#0FEADB] pl-4 text-[14px] font-medium leading-[1.4] text-white sm:-ml-5 sm:pl-5 sm:text-[15px] sm:leading-[27px] 2xl:text-[18px] lg:-ml-[20px] lg:pl-[20px]">
                                {location.title}
                            </h3>
                            <p className="mt-[18px] text-[13px] leading-[1.65] text-[#D1D1D1] sm:text-[13px] 2xl:text-[15px]">
                                {location.text}
                            </p>
                        </article>
                    ))}
                </div>

                <div className="mt-12 flex items-start text-[#D1D1D1] gap-3 rounded-[10px] border-l-4 border-[#C8912A] bg-[#FBBF2412] px-5 py-6 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[14px] 2xl:text-[15px]">
                    <Icon
                        icon="bi:exclamation-triangle-fill"
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-[18px] text-[#F5B82E]"
                    />
                    <p>
                        <strong className="font-semibold text-white">
                            Critical Impact
                        </strong>
                        :  A single successful breach can result in immediate financial losses, massive regulatory penalties, complete customer trust erosion, and potentially terminal reputational damage for FinTech companies.
                    </p>
                </div>
            </section>

            <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
                <h2 className="max-w-[869px] text-white">
                    Understanding the FinTech Cyber Threat Landscape
                </h2>

                <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
                    FinTech platforms attract cybercriminals due to multiple converging factors that make them exceptionally valuable targets.
                    Understanding these threats is essential for effective security planning.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-8 md:grid-cols-2 md:gap-5">
                    {cyberThreat.map(({ title, description }) => (
                        <article
                            key={title}
                            className="rounded-[19] border border-[#96A5FF29] bg-[#060D1B] p-5 sm:p-6"
                        >
                            <h3 className="text-[13px] font-semibold leading-5 text-white sm:text-[14px] 2xl:text-[19px]">
                                {title}
                            </h3>
                            <p className="mt-2 text-[12px] leading-5 text-[#9AA6CB] sm:text-[13px] sm:leading-[28px] 2xl:text-[16px]">
                                {description}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="">
                <div className="mx-auto w-full max-w-7xl p-5 sm:p-8 lg:p-10">
                    <div className="w-full ">
                        <h2 className="text-[25px] font-medium leading-tight text-white sm:text-[28px] lg:text-[32px]">
                            Why FinTech Attacks Are Sophisticated
                        </h2>

                        <p className="mt-5 text-[16px] leading-[1.7] text-[#D1D1D1] sm:text-[17px]">
                            Unlike generic cyber attacks, FinTech-targeted attacks often involve:
                        </p>

                        <ul className="mt-7 flex flex-col gap-2.5 pl-5 text-base leading-[1.7] text-[#D1D1D1] sm:text-lg sm:gap-3">
                            <li className="list-disc marker:text-white">
                                <strong className="font-semibold text-[#E5EAF2]">
                                    Business logic exploitation:
                                </strong>{" "}
                                Attackers understand financial workflows and exploit application-specific vulnerabilities
                            </li>

                            <li className="list-disc marker:text-white">
                                <strong className="font-semibold text-[#E5EAF2]">
                                    Multi-stage attacks:
                                </strong>{" "}
                                Combining multiple weaknesses to bypass security controls and achieve unauthorized access
                            </li>

                            <li className="list-disc marker:text-white">
                                <strong className="font-semibold text-[#E5EAF2]">
                                    Social engineering:
                                </strong>{" "}
                                Targeted phishing campaigns against FinTech employees with privileged access
                            </li>

                            <li className="list-disc marker:text-white">
                                <strong className="font-semibold text-[#E5EAF2]">
                                    API-specific attacks:
                                </strong>{" "}
                                Authorization bypass, mass assignment, and excessive data exposure in API endpoints
                            </li>
                        </ul>

                        <p className="mt-8 text-[16px] leading-[1.8] text-[#D1D1D1] sm:mt-10 sm:text-[17px]">
                            Effective VAPT programs must go beyond automated scanning to identify these complex, context-specific vulnerabilities that threaten FinTech platforms.
                        </p>
                    </div>
                </div>
            </section>

            <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
                <h2 className="text-white max-w-3xl">What Is VAPT and Why FinTech Companies Need It</h2>

                <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2">
                    {mandateImpactCards.map((card) => (
                        <article
                            key={card.title}
                            className="flex h-full flex-col rounded-2xl border border-[#263342] bg-[#0F1725] p-5 sm:p-6"
                        >
                            <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF0FF]">
                                    <Icon
                                        icon={card.icon}
                                        width={22}
                                        aria-hidden="true"
                                        className="text-[#3C5CFF]"
                                    />
                                </span>
                                <h3 className="text-[14px] font-bold leading-5 text-white sm:text-[16px] sm:leading-6">
                                    {card.title}
                                </h3>
                            </div>
                            <div className="mt-4 sm:pl-14">
                                <p className="text-[13px] leading-6 text-[#C3C7D0] sm:text-[15px]">
                                    {card.intro}
                                </p>
                                <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[13px] leading-6 text-[#C3C7D0] sm:text-[15px]">
                                    {card.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                                <div
                                    aria-hidden="true"
                                    className="mt-4 h-1 w-14 rounded-full bg-[#3C5CFF]"
                                />
                                <p className="mt-3 text-[13px] leading-6 text-[#C3C7D0] sm:text-[15px]">
                                    {card.takeaway}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
                <h2 className=" text-white">
                    Key Security Risks Faced by FinTech Companies
                </h2>

                <p className="mt-14 text-[18px] leading-6 text-[#FEFEFE] sm:text-[22px] sm:leading-[31px] 2xl:text-[24px]">
                    1. Web and Mobile Application Vulnerabilities
                </p>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-8 md:grid-cols-2 md:gap-5">
                    {securityRisks.map(({ title, description }) => (
                        <article
                            key={title}
                            className="rounded-[19] border border-[#96A5FF29] bg-[#060D1B] p-5 sm:p-6"
                        >
                            <h3 className="text-[13px] font-semibold leading-5 text-white sm:text-[14px] 2xl:text-[19px]">
                                {title}
                            </h3>
                            <p className="mt-2 text-[12px] leading-5 text-[#9AA6CB] sm:text-[13px] sm:leading-[28px] 2xl:text-[16px] lg:max-w-[480px]">
                                {description}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="">
                <div className="mx-auto w-full max-w-7xl p-5 sm:p-8 lg:p-10">
                    <div className="w-full ">
                        <h2 className="text-[25px] font-medium leading-tight text-white sm:text-[28px] lg:text-[32px]">
                            2. API Security Risks
                        </h2>

                        <p className="mt-5 text-[16px] leading-[1.7] text-[#D1D1D1] sm:text-[17px]">
                            APIs form the backbone of FinTech ecosystems. Weak API security can lead to:
                        </p>

                        <ul className="mt-7 flex flex-col gap-2.5 pl-5 text-base leading-[1.7] text-[#D1D1D1] sm:text-lg sm:gap-3">
                            <li className="list-disc marker:text-white">
                                Unauthorized data access: Broken object-level authorization allowing access to other users' data
                            </li>

                            <li className="list-disc marker:text-white">
                                Transaction manipulation: Modifying payment amounts, recipients, or transaction flows
                            </li>

                            <li className="list-disc marker:text-white">
                                Abuse of partner integrations: Exploiting banking and payment gateway connections
                            </li>

                            <li className="list-disc marker:text-white">
                                Excessive data exposure: APIs returning more information than necessary
                            </li>

                            <li className="list-disc marker:text-white">
                                Rate limiting failures: Enabling brute force and enumeration attacks
                            </li>
                        </ul>

                        <p className="mt-8 text-[16px] leading-[1.8] text-[#D1D1D1] sm:mt-10 sm:text-[17px]">
                            API penetration testing for FinTech companies is now a core security requirement.
                        </p>
                    </div>
                </div>
            </section>

            <section className="">
                <div className="mx-auto w-full max-w-7xl p-5 sm:p-8 lg:p-10">
                    <div className="w-full ">
                        <h2 className="text-[25px] font-medium leading-tight text-white sm:text-[28px] lg:text-[32px]">
                            3. Cloud Infrastructure Misconfigurations
                        </h2>

                        <p className="mt-5 text-[16px] leading-[1.7] text-[#D1D1D1] sm:text-[17px]">
                            Most FinTech companies rely on cloud environments. Frequent risks include:

                        </p>
                    </div>
                    <div className="mt-8">
                        <DataTable
                            headers={[
                                "Risk Area",
                                "Common Misconfiguration",
                            ]}
                            rows={modelRows}
                        />
                    </div>
                </div>
            </section>

            <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
                <h2 className="max-w-4xl text-white">
                    Regulatory & Compliance Requirements for FinTech in India
                </h2>

                <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {regulatoryTech.map((card) => (
                        <article
                            key={card.title}
                            className={`flex h-full flex-col rounded-xl border border-[#1C2938] bg-[#0F1725] p-5 sm:p-6 ${card.title === "SOC 2 Compliance" ? "md:col-span-2" : ""
                                }`}
                        >
                            {/* Card Header */}
                            <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF0FF]">
                                    <Icon
                                        icon={card.icon}
                                        width={22}
                                        aria-hidden="true"
                                        className="text-[#3C5CFF]"
                                    />
                                </span>

                                <h3 className="text-[14px] font-bold leading-5 text-white sm:text-[16px] sm:leading-6">
                                    {card.title}
                                </h3>
                            </div>

                            {/* Card Content */}
                            <div className="mt-4 sm:pl-14">
                                <p className="text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px]">
                                    {card.intro}
                                </p>

                                {/* Points */}
                                {card.points.length > 0 && (
                                    <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px]">
                                        {card.points.map((point) => (
                                            <li key={point}>{point}</li>
                                        ))}
                                    </ul>
                                )}

                                {/* Takeaway */}
                                {card.takeaway && (
                                    <>
                                        <div
                                            aria-hidden="true"
                                            className="mt-4 h-1 w-14 rounded-full bg-[#3C5CFF]"
                                        />

                                        <p className="mt-3 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px]">
                                            {card.takeaway}
                                        </p>
                                    </>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className={sectionClass}>
                <h2 className={h2Class}>
                    VAPT Methodologies Used for FinTech Platforms
                </h2>

                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
                    {processSteps.map((s) => (
                        <article
                            key={s.phase}
                            className="flex h-full flex-col rounded-[6px] border border-[#1A2230] bg-[#0F1521] p-5 sm:px-6 sm:py-10"
                        >
                            {/* Card Heading */}
                            <h3 className="flex items-center gap-3 text-[16px] font-semibold uppercase tracking-[0.18em] text-[#19D3C5] sm:text-[17px]">
                                <span
                                    aria-hidden="true"
                                    className="h-px w-7 shrink-0 bg-[#19D3C5]"
                                />
                                {s.phase}
                            </h3>

                            {/* Description */}
                            <p className="mt-6 text-[14px] font-medium leading-[1.8] text-[#D1D1D1] sm:text-[16px]">
                                {s.what}
                            </p>

                            {/* Methodology Points */}
                            <ul className="mt-6 list-disc space-y-1.5 pl-5 text-[14px] leading-[1.7] text-[#D1D1D1] sm:text-[16px]">
                                {s.points.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </section>

            <section className={sectionClass}>
                <h2 className={h2Class}>
                    FinTech-Focused Security Testing Services
                </h2>

                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {securityTestingServices.map((service) => (
                        <article
                            key={service.title}
                            className="h-full rounded-[6px] border border-[#18242F] bg-[#0E1623] p-5 sm:px-6 sm:py-8"
                        >
                            {/* Card Heading */}
                            <h3 className="flex items-start gap-3 text-[13px] font-semibold uppercase leading-[1.8] tracking-[0.16em] text-[#0FEADB] sm:text-[15px]">
                                <span
                                    aria-hidden="true"
                                    className="mt-[9px] h-px w-7 shrink-0 bg-[#19D3C5]"
                                />
                                {service.title}
                            </h3>

                            {/* Service Points */}
                            <ul className="mt-5 list-disc space-y-1 pl-4 text-[13px] leading-[1.8] text-[#D1D1D1] sm:text-[15px]">
                                {service.points.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </section>

            <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
                <h2 className=" text-white lg:max-w-5xl">
                    Why FinTech Companies in Bangalore Need Specialized Security Partners
                </h2>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-8 md:grid-cols-2 md:gap-5">
                    {securityPartners.map(({ title, description }) => (
                        <article
                            key={title}
                            className="rounded-[19] border border-[#96A5FF29] bg-[#060D1B] p-5 sm:p-6"
                        >
                            <h3 className="text-[13px] font-semibold leading-5 text-white sm:text-[14px] 2xl:text-[19px]">
                                {title}
                            </h3>
                            <p className="mt-2 text-[12px] leading-5 text-[#9AA6CB] sm:text-[13px] sm:leading-[28px] 2xl:text-[16px] lg:max-w-[480px]">
                                {description}
                            </p>
                        </article>
                    ))}
                </div>

                <div className="w-full pt-8">

                    <p className="mt-5 text-[16px] leading-[1.7] text-white sm:text-[17px]">
                        A specialized FinTech cybersecurity partner ensures:
                    </p>

                    <ul className="mt-7 flex flex-col gap-2.5 pl-5 text-sm leading-[1.2] text-[#D1D1D1] sm:text-[16px] sm:gap-3">
                        <li className="list-disc marker:text-white">
                            Faster audit readiness
                        </li>

                        <li className="list-disc marker:text-white">
                            Industry-aligned risk prioritization
                        </li>

                        <li className="list-disc marker:text-white">
                            Practical remediation guidance
                        </li>
                    </ul>

                </div>
            </section>

            <section className="lg:mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:pb-14 lg:px-8">
                <h2 className="mwx-w-[806px] text-white">
                    How ISECURION Supports FinTech Companies
                </h2>
                <p className="sectionDescription text-[#D1D1D1] mt-4">
                    ISECURION provides end-to-end VAPT and compliance services for FinTech companies in Bangalore and across India, including:
                </p>

                <div className="mt-[42px] grid gap-x-[28px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-[42px]">
                    {supportCompanies.map((location) => (
                        <article
                            key={location.title}
                            className="relative sm:min-h-[150px] rounded-[8px] border border-[#0B15301F] self-stretch p-4 sm:p-5 lg:p-[20px] bg-[#66666614] "
                        >
                            <h3 className="-ml-4 border-l-[3px] border-[#0FEADB] pl-4 text-[14px] font-medium leading-[1.4] text-white sm:-ml-5 sm:pl-5 sm:text-[15px] sm:leading-[27px] 2xl:text-[18px] lg:-ml-[20px] lg:pl-[20px]">
                                {location.title}
                            </h3>
                            <p className="mt-[18px] text-[13px] leading-[1.65] text-[#D1D1D1] sm:text-[13px] 2xl:text-[15px]">
                                {location.text}
                            </p>
                        </article>
                    ))}
                </div>

            </section>

                 <FAQSection
                    variant="insight"
                    // eyebrow="FAQ'S"
                    title="Frequently Asked Questions: VAPT & Compliance for FinTech Companies in India"
                    faqs={faqs}
                  />
                  <InsightCTA
                    heading="Looking for VAPT & Compliance Services for Your FinTech Company?"
                    paragraph="📍 Serving Bangalore & Pan-India | 🔐 Specialists in FinTech Cybersecurity & Compliance"
                    buttons={[
                      {
                        href: "/company/contact",
                        content: (
                          <>
                            Contact Us Today 
                            <Icon icon="ep:right" width={20} aria-hidden="true" />
                          </>
                        ),
                      },
                    ]}
                  ></InsightCTA>


        </div>
    )
}

export default page