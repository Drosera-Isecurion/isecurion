"use client";
import type { ReactNode } from "react";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

type Item = { title: string; description: string };
type IconItem = Item & { icon: string; color: string };

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const whatIs: Item[] = [
  {
    title: "Data Collection",
    description:
      "Lawful and transparent collection with clear consent mechanisms.",
  },
  {
    title: "Consent Management",
    description:
      "Free, informed, specific, and unambiguous consent before processing.",
  },
  {
    title: "Security Safeguards",
    description:
      "Technical and organizational measures to prevent breaches.",
  },
  {
    title: "Individual Rights",
    description:
      "Access, correction, erasure, and grievance redressal mechanisms.",
  },
  {
    title: "Breach Notification",
    description: "Timely reporting to authorities and affected individuals.",
  },
  {
    title: "Retention Limitations",
    description: "Delete or anonymize data once purpose is fulfilled.",
  },
];

const actAppliesTo = [
  "Personal data collected in digital form within India",
  "Personal data digitized from non-digital sources",
  "Processing activities conducted within India",
  "Processing outside India related to offering goods or services to Indian residents",
];

const whyMandatory: IconItem[] = [
  {
    icon: "mdi:shield-alert-outline",
    color: "#E5484D",
    title: "Legal Obligation",
    description:
      "DPDP compliance is mandated by Indian law once the Act is fully enforced.",
  },
  {
    icon: "mdi:cash",
    color: "#F5B700",
    title: "Heavy Penalties",
    description:
      "Non-compliance can result in penalties up to ₹250 crore per violation.",
  },
  {
    icon: "mdi:account-group",
    color: "#2F7BF6",
    title: "Customer Trust",
    description:
      "Strong data protection practices build trust and enhance brand reputation.",
  },
  {
    icon: "mdi:earth",
    color: "#19C3E6",
    title: "Global Standards",
    description:
      "Aligns with international frameworks like GDPR, facilitating global operations.",
  },
  {
    icon: "mdi:chart-line-variant",
    color: "#3D9F6B",
    title: "Competitive Advantage",
    description:
      "Demonstrates security maturity to clients, partners, and investors.",
  },
  {
    icon: "mdi:chart-bar",
    color: "#8A94A6",
    title: "Business Resilience",
    description:
      "Reduces risk exposure and strengthens data governance frameworks.",
  },
];

const whoMustComply: Item[] = [
  {
    title: "Enterprises & Corporations",
    description: "Indian and multinational companies operating in India",
  },
  {
    title: "Startups & MSMEs",
    description: "Digital startups and small businesses processing personal data",
  },
  {
    title: "E-commerce Platforms",
    description: "Online marketplaces and retail platforms.",
  },
  {
    title: "Financial Services & Fintech",
    description: "Banks, NBFCs, payment processors, and fintech companies",
  },
  {
    title: "Healthcare & HealthTech",
    description: "Hospitals, clinics, telemedicine, and health data platforms",
  },
  {
    title: "EdTech Platforms",
    description: "Educational technology and online learning platforms",
  },
  {
    title: "SaaS & Cloud Providers",
    description: "Software-as-a-Service platforms and cloud service providers",
  },
  {
    title: "IT & ITES Companies",
    description: "Technology services and outsourcing firms",
  },
];

const requirements: Item[] = [
  {
    title: "Consent Management",
    description:
      "Free, informed, specific, clear, and unambiguous consent before processing. Easy withdrawal mechanisms required.",
  },
  {
    title: "Notice & Transparency",
    description:
      "Clear privacy notices explaining data collection, purpose, rights, and grievance mechanisms.",
  },
  {
    title: "Data Minimization",
    description:
      "Collect only minimum necessary data for specified purposes. No reuse without fresh consent.",
  },
  {
    title: "Security Safeguards",
    description:
      "Encryption, access controls, authentication, monitoring, and incident response proportionate to data volume.",
  },
  {
    title: "Retention Limitations",
    description:
      "Clear retention policies. Delete or anonymize data once purpose fulfilled or consent withdrawn.",
  },
  {
    title: "Individual Rights",
    description:
      "Mechanisms for access, correction, erasure, consent withdrawal, and grievance redressal within timelines.",
  },
  {
    title: "Breach Notification",
    description:
      "Notify Data Protection Board of India and affected individuals within prescribed timelines.",
  },
  {
    title: "Cross-Border Transfers",
    description:
      "Ensure contractual, technical, and organizational safeguards per government notifications.",
  },
];

const challenges: IconItem[] = [
  {
    icon: "mdi:eye-off-outline",
    color: "#E5484D",
    title: "Limited Data Visibility",
    description:
      "Lack of comprehensive data inventory and flow mapping across systems.",
  },
  {
    icon: "mdi:cog-outline",
    color: "#F5B700",
    title: "Legacy Systems",
    description:
      "Outdated systems not designed for consent management and rights fulfillment.",
  },
  {
    icon: "mdi:sitemap-outline",
    color: "#2F7BF6",
    title: "Complex Vendor Ecosystems",
    description:
      "Managing data processors and third-party integrations effectively.",
  },
  {
    icon: "mdi:account-remove-outline",
    color: "#19C3E6",
    title: "Expertise Gap",
    description:
      "Limited internal knowledge of DPDP requirements and implementation.",
  },
  {
    icon: "mdi:gesture-tap",
    color: "#8A94A6",
    title: "Manual Processes",
    description:
      "Difficulty handling data subject requests efficiently at scale.",
  },
];

const roadmap = [
  {
    icon: "mdi:clipboard-list",
    title: "Phase 1: Readiness Assessment",
    description:
      "Applicability analysis, data inventory, mapping, and gap assessment against DPDP Act requirements.",
  },
  {
    icon: "mdi:file-document-edit",
    title: "Phase 2: Policy & Governance Framework",
    description:
      "Privacy policy development, consent framework design, data retention and deletion policies.",
  },
  {
    icon: "mdi:shield-half-full",
    title: "Phase 3: Technical & Operational Controls",
    description:
      "Consent management systems, security controls implementation, breach response workflows.",
  },
  {
    icon: "mdi:account-group",
    title: "Phase 4: Training & Awareness",
    description:
      "Employee training programs and role-based privacy awareness initiatives.",
  },
  {
    icon: "mdi:sync",
    title: "Phase 5: Continuous Monitoring & Audit",
    description:
      "Periodic assessments, internal audits, regulatory updates tracking, and compliance maintenance.",
    wide: true,
  },
];

const comparison = [
  {
    aspect: "Applicability",
    dpdp: "Digital personal data of individuals in India",
    gdpr: "Personal data of individuals in the EU",
  },
  {
    aspect: "Legal Basis for Processing",
    dpdp: "Primarily consent-driven with limited exemptions (state functions, employment, emergencies)",
    gdpr: "Multiple lawful bases: consent, legitimate interest, contractual necessity, legal obligation",
  },
  {
    aspect: "Consent Standards",
    dpdp: "Strong emphasis on simplicity, accessibility, and withdrawal mechanisms for diverse Indian users",
    gdpr: "Informed and explicit consent required",
  },
  {
    aspect: "Penalties",
    dpdp: "Up to ₹250 crore per violation (graded structure)",
    gdpr: "Up to 4% of global annual turnover or €20 million (whichever is higher)",
  },
  {
    aspect: "Cross-Border Transfers",
    dpdp: "Government-notified restricted jurisdictions approach",
    gdpr: "Adequacy decisions, Standard Contractual Clauses (SCCs), Binding Corporate Rules (BCRs)",
  },
  {
    aspect: "Data Protection Officer",
    dpdp: "Required for Significant Data Fiduciaries only",
    gdpr: "Required based on processing activities and risk",
  },
];

const sectors = [
  {
    icon: "mdi:bank",
    color: "#2F7BF6",
    title: "BFSI & FinTech",
    points: [
      "Strong encryption and access controls for financial data",
      "Continuous monitoring and comprehensive audit trails",
      "Vendor risk management frameworks",
      "Incident response and breach notification readiness",
    ],
  },
  {
    icon: "mdi:heart-pulse",
    color: "#E5484D",
    title: "Healthcare & HealthTech",
    points: [
      "Strict access controls for sensitive medical records",
      "Consent management aligned with healthcare workflows",
      "Secure storage and transmission of health data",
      "Patient rights management and grievance handling",
    ],
  },
  {
    icon: "mdi:laptop",
    color: "#19C3E6",
    title: "SaaS & Technology",
    points: [
      "Privacy-by-design and privacy-by-default architecture",
      "Embedded consent management in applications",
      "Cross-border data transfer governance",
      "Integration with global compliance frameworks",
    ],
  },
  {
    icon: "mdi:cart-outline",
    color: "#3D9F6B",
    title: "E-commerce & Digital Platforms",
    points: [
      "Transparent privacy notices at point of collection",
      "Secure payment data handling and processing",
      "User-friendly rights management portals",
      "Customer data protection and retention policies",
    ],
  },
  {
    icon: "mdi:book-open-variant-outline",
    color: "#F5B700",
    title: "EdTech Platforms",
    points: [
      "Enhanced protection for children's data",
      "Parental consent mechanisms where applicable",
      "Educational data security and privacy controls",
      "Age-appropriate privacy notices and interfaces",
    ],
  },
  {
    icon: "mdi:rocket-launch-outline",
    color: "#8A94A6",
    title: "Startups & MSMEs",
    points: [
      "Cost-effective compliance frameworks",
      "Scalable privacy solutions for growth stages",
      "Investor due diligence readiness",
      "Foundation for responsible data practices",
    ],
  },
];

const howWeHelp: IconItem[] = [
  {
    icon: "mdi:clipboard-check-outline",
    color: "#2F7BF6",
    title: "Readiness Assessment",
    description:
      "Comprehensive gap analysis, applicability evaluation, and compliance roadmap development.",
  },
  {
    icon: "mdi:map-outline",
    color: "#3D9F6B",
    title: "Data Discovery & Mapping",
    description:
      "Complete data inventory, classification, and flow documentation across systems.",
  },
  {
    icon: "mdi:file-document-outline",
    color: "#19C3E6",
    title: "Policy Development",
    description:
      "Privacy policies, consent frameworks, retention policies, and comprehensive documentation.",
  },
  {
    icon: "mdi:thumb-up-outline",
    color: "#F5B700",
    title: "Consent Management",
    description:
      "Design and implementation of compliant consent collection and management systems.",
  },
  {
    icon: "mdi:shield-key-outline",
    color: "#E5484D",
    title: "Security Implementation",
    description:
      "Technical safeguards, encryption, access controls, and breach response planning.",
  },
  {
    icon: "mdi:notebook-check-outline",
    color: "#8A94A6",
    title: "DPIA & Audit Support",
    description:
      "Data Protection Impact Assessments and audit preparation for Significant Data Fiduciaries.",
  },
  {
    icon: "mdi:account-multiple-outline",
    color: "#2F7BF6",
    title: "Training & Awareness",
    description:
      "Employee training programs and role-based privacy awareness workshops.",
  },
  {
    icon: "mdi:autorenew",
    color: "#3D9F6B",
    title: "Continuous Compliance",
    description:
      "Ongoing monitoring, periodic assessments, updates, and advisory services.",
  },
];

const documentation: Item[] = [
  {
    title: "Privacy Policy & Notices",
    description:
      "Clear, accessible privacy statements and data collection notices for data principals.",
  },
  {
    title: "Consent Records",
    description:
      "Documented evidence of consent obtained, purpose specified, and withdrawal requests.",
  },
  {
    title: "Data Processing Register",
    description:
      "Complete inventory and mapping of data processing activities across the organization.",
  },
  {
    title: "Retention & Deletion Policy",
    description:
      "Data lifecycle management procedures with clear retention periods and deletion processes.",
  },
  {
    title: "Incident Response Procedures",
    description:
      "Breach detection, assessment, notification protocols, and response workflows.",
  },
  {
    title: "Vendor & Processor Agreements",
    description:
      "Data processor contracts, Data Processing Agreements (DPAs), and SLA documentation.",
  },
  {
    title: "DPIA Reports",
    description:
      "Data Protection Impact Assessments for Significant Data Fiduciaries and high-risk processing.",
  },
  {
    title: "Training & Audit Records",
    description:
      "Employee training logs, awareness program records, and internal audit findings.",
  },
];

const bestPractices: IconItem[] = [
  {
    icon: "mdi:square-edit-outline",
    color: "#2F7BF6",
    title: "Privacy by Design",
    description:
      "Embed privacy considerations into system design and development from the outset.",
  },
  {
    icon: "mdi:robot-outline",
    color: "#3D9F6B",
    title: "Automate Consent & Rights",
    description:
      "Implement automated systems for consent management and data subject rights fulfillment.",
  },
  {
    icon: "mdi:magnify",
    color: "#19C3E6",
    title: "Periodic Risk Assessments",
    description:
      "Conduct regular assessments to identify and mitigate emerging privacy risks.",
  },
  {
    icon: "mdi:school-outline",
    color: "#F5B700",
    title: "Regular Employee Training",
    description:
      "Ensure all employees understand DPDP requirements and their responsibilities.",
  },
  {
    icon: "mdi:bell-outline",
    color: "#E5484D",
    title: "Monitor Regulatory Updates",
    description:
      "Stay informed about changes to DPDP Rules and Data Protection Board guidance.",
  },
];

const faqs = [
  {
    question: "What is DPDP compliance in India?",
    answer:
      "DPDP compliance means aligning your policies, systems, processes and security controls with the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025, so that digital personal data is collected and processed lawfully, fairly, transparently and securely while respecting the rights of individuals.",
  },
  {
    question: "Who is required to comply with the DPDP Act?",
    answer:
      "Any organization that processes digital personal data in India, or processes it outside India in connection with offering goods or services to people in India. This covers enterprises, startups, MSMEs, e-commerce, fintech, healthcare, EdTech, SaaS, cloud and IT/ITES companies.",
  },
  {
    question: "Is DPDP compliance mandatory for startups and small businesses?",
    answer:
      "Yes. The Act applies regardless of company size. The government may notify certain relaxations for specific classes of data fiduciaries such as startups, but core obligations around consent, notice, security safeguards and breach notification still apply.",
  },
  {
    question: "What are the penalties for DPDP non-compliance?",
    answer:
      "Penalties are graded by the nature of the breach and can reach up to ₹250 crore per instance, for example for failing to take reasonable security safeguards. Other violations, such as failing to notify a breach or breaching obligations related to children's data, carry penalties of up to ₹200 crore.",
  },
  {
    question: "What is a Significant Data Fiduciary (SDF) under the DPDP Act?",
    answer:
      "An SDF is an organization notified by the government based on factors such as the volume and sensitivity of data processed, risk to data principals, and impact on India's sovereignty, security or public order. SDFs must appoint a Data Protection Officer based in India, conduct periodic DPIAs and undergo independent data audits.",
  },
  {
    question: "What rights do individuals have under the DPDP Act?",
    answer:
      "Data principals have the right to access information about their personal data, to correction, completion, updating and erasure, to grievance redressal, and to nominate another person to exercise their rights in case of death or incapacity. They can also withdraw consent at any time.",
  },
  {
    question: "What constitutes valid consent under the DPDP Act?",
    answer:
      "Consent must be free, specific, informed, unconditional and unambiguous, given through a clear affirmative action, and limited to the data necessary for the stated purpose. It must be preceded by a clear notice and be as easy to withdraw as it was to give.",
  },
  {
    question: "How does DPDP handle data breaches?",
    answer:
      "Data fiduciaries must notify both the Data Protection Board of India and each affected individual of a personal data breach. Under the DPDP Rules, 2025, an initial intimation is required without delay, followed by a detailed report to the Board within 72 hours covering the nature, impact and remedial measures.",
  },
  {
    question: "How is DPDP compliance different from GDPR compliance?",
    answer:
      "The DPDP Act is primarily consent-driven with limited legitimate uses, applies only to digital personal data, uses a government-notified approach to cross-border transfers, and requires a DPO only for Significant Data Fiduciaries. GDPR offers multiple lawful bases, covers non-digital data too and links fines to global turnover. GDPR compliance helps but does not automatically make you DPDP compliant.",
  },
  {
    question: "How can ISECURION help with DPDP compliance?",
    answer:
      "ISECURION provides end-to-end DPDP compliance services: readiness and gap assessments, data discovery and mapping, policy development, consent management design, security implementation, DPIA and audit support for SDFs, employee training and ongoing compliance monitoring.",
  },
  {
    question: "How long does it take to achieve DPDP compliance?",
    answer:
      "It depends on the size of the organization, the volume of personal data and current maturity. Smaller organizations can typically complete readiness and remediation in two to four months, while large enterprises and SDFs may need six months or more. The DPDP Rules, 2025 provide a phased timeline for most obligations.",
  },
  {
    question: "What is data minimization under DPDP?",
    answer:
      "Data minimization means collecting and processing only the personal data that is necessary for the specified purpose, and not reusing it for unrelated purposes without fresh consent. Data should also be erased once the purpose is fulfilled or consent is withdrawn, unless retention is required by law.",
  },
  {
    question: "Are there exemptions to DPDP compliance requirements?",
    answer:
      "Yes, limited exemptions exist, including processing for certain state functions, legal proceedings, prevention and investigation of offences, research and statistical purposes subject to standards, and notified government instrumentalities. Certain legitimate uses, such as employment and medical emergencies, can also be processed without consent.",
  },
  {
    question: "What are Data Protection Impact Assessments (DPIAs)?",
    answer:
      "A DPIA is a structured assessment of how a processing activity affects the rights of data principals, the risks involved and the measures used to manage those risks. DPIAs are mandatory for Significant Data Fiduciaries and are a recommended practice for any high-risk processing.",
  },
  {
    question: "Can organizations transfer personal data outside India?",
    answer:
      "Yes. The DPDP Act generally permits cross-border transfers except to countries the government restricts by notification. Sector-specific rules, such as RBI data localization requirements, continue to apply, and organizations should maintain contractual and technical safeguards for any transfer.",
  },
  {
    question: "What security safeguards are required under DPDP?",
    answer:
      "Organizations must take reasonable security safeguards to prevent personal data breaches, including encryption or masking, access controls, logging and monitoring, backups for continuity, breach detection and response, and contractual security obligations for data processors.",
  },
  {
    question: "How should organizations handle employee data under DPDP?",
    answer:
      "Employment-related processing is a recognised legitimate use, so certain employee data can be processed without separate consent. Organizations must still give clear notice, limit processing to what is necessary, secure the data, honour employee rights and apply retention limits.",
  },
  {
    question: "What is the role of the Data Protection Board of India?",
    answer:
      "The Data Protection Board of India is the adjudicating body under the Act. It receives breach notifications, inquires into complaints and breaches, directs remedial measures, and imposes monetary penalties on organizations that fail to comply.",
  },
  {
    question: "How does DPDP compliance benefit organizations?",
    answer:
      "Beyond avoiding penalties, DPDP compliance builds customer trust, strengthens data governance, reduces breach risk, improves readiness for investor and enterprise due diligence, and makes it easier to align with global frameworks such as GDPR, ISO 27001 and SOC 2.",
  },
  {
    question: "How can startups afford DPDP compliance?",
    answer:
      "Startups can prioritise high-risk processing first, adopt templates and privacy-by-design practices early, use automated consent tools and engage experts for a focused readiness assessment. ISECURION offers cost-effective, scalable DPDP compliance packages designed for startups and MSMEs.",
  },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 ${className}`}
    >
      {children}
    </section>
  );
}

function SectionTitle({
  children,
  className = "max-w-[940px]",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <h2 className={`text-white ${className}`}>{children}</h2>;
}

function Body({
  children,
  className = "mt-5",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`max-w-[1160px] text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[17px] ${className}`}
    >
      {children}
    </p>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-white">{children}</strong>;
}

/** Card with a short teal bar on the left edge of the title. */
function AccentCard({ title, description }: Item) {
  return (
    <div className="h-full rounded-lg bg-[#0E1422] px-6 py-6 transition-colors duration-300 hover:bg-[#121A2C] sm:pb-14">
      <div className="relative">
        <span className="absolute -left-6 top-0.5 h-5 w-[2px] bg-[#19D3D3]" />
        <h3 className="text-[16px] font-medium leading-snug text-white sm:text-[18px]">
          {title}
        </h3>
      </div>
      <p className="mt-4 text-[13px] leading-[1.75] text-[#B6BDCB] sm:text-[15px]">
        {description}
      </p>
    </div>
  );
}

function AccentGrid({ items }: { items: Item[] }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <AccentCard key={item.title} {...item} />
      ))}
    </div>
  );
}

/** Two-column bordered cards with bold title. */
function OutlineGrid({ items }: { items: Item[] }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
      {items.map((item) => (
        <div
          key={item.title}
          className="h-full rounded-2xl border border-[#1C2537] px-7 py-7 transition-colors duration-300 hover:border-[#2B3954] sm:pb-14"
        >
          <h3 className="text-[17px] font-bold text-white sm:text-[19px]">
            {item.title}
          </h3>
          <p className="mt-2.5 text-[14px] leading-[1.7] text-[#8C97B5] sm:text-[16px]">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Centred card with a coloured icon on top. */
function IconCard({ icon, color, title, description }: IconItem) {
  return (
    <div className="flex h-full flex-col items-center rounded-md border border-[#1A2233] px-6 py-6 text-center transition-colors duration-300 hover:border-[#2B3954]">
      <Icon icon={icon} width={48} style={{ color }} />
      <h3 className="mt-4 text-[15px] font-semibold text-white sm:text-[16px]">
        {title}
      </h3>
      <p className="mt-2.5 text-[13px] leading-[1.6] text-[#C1C7D3] sm:text-[14px]">
        {description}
      </p>
    </div>
  );
}

/** Icon grid that centres an unfinished last row on large screens. */
function IconGrid({ items }: { items: IconItem[] }) {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-6">
      {items.map((item) => (
        <div
          key={item.title}
          className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
        >
          <IconCard {...item} />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060D1B] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#14171D_0%,#171B22_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(#4A5160_1px,transparent_1px)] [background-size:14px_14px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(#C1C7D3_1px,transparent_1px),linear-gradient(90deg,#C1C7D3_1px,transparent_1px)] [background-position:center] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-20">
          <div className="flex justify-center">
            <InsightBreadcrumb currentPage="DPDP Compliance in India" />
          </div>
          <h1 className="mx-auto mt-8 max-w-[960px] text-center text-[26px] font-medium leading-[1.4] text-white sm:text-[36px] lg:text-[42px]">
            DPDP Compliance in India: Complete Guide to Digital Personal Data
            Protection Act
          </h1>
        </div>
      </section>

      {/* INTRODUCTION */}
      <Section className="mt-14 sm:mt-20">
        <SectionTitle>Introduction to DPDP Compliance</SectionTitle>
        <div className="mt-5 max-w-[1160px] space-y-7 text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[17px]">
          <p>
            In the digital-first economy, data has become the backbone of
            modern business operations. Organizations across India collect,
            process, store, analyze, and monetize personal data at
            unprecedented scale. While this digital transformation enables
            innovation and growth, it also increases risks associated with
            misuse, breaches, and unauthorized processing of personal
            information.
          </p>
          <p>
            The{" "}
            <Strong>Digital Personal Data Protection Act (DPDP Act), 2023</Strong>
            , followed by the <Strong>DPDP Rules, 2025</Strong>, marks a
            transformative shift in how organizations manage personal data in
            India. <Strong>DPDP compliance</Strong> is no longer optional - it&apos;s
            a legal requirement that every organization handling digital
            personal data must meet.
          </p>
          <p>
            Failure to comply can result in penalties of up to{" "}
            <Strong>₹250 crore,</Strong> regulatory action, reputational damage,
            and loss of customer trust. This comprehensive guide explains DPDP
            compliance in India, key requirements of the DPDP Act 2023, common
            compliance challenges, and how ISECURION provides end-to-end DPDP
            compliance consulting services to help organizations meet regulatory
            expectations efficiently.
          </p>
          <p>
            <Strong>ISECURION</Strong> helps startups, enterprises, SaaS
            platforms, fintech companies, healthcare organizations, and
            e-commerce businesses navigate the complexities of DPDP compliance
            with readiness assessments, gap analysis, policy development,
            consent management frameworks, security implementation, and ongoing
            compliance support.
          </p>
        </div>
      </Section>

      {/* WHAT IS DPDP */}
      <Section className="mt-10">
        <SectionTitle>What is DPDP Compliance?</SectionTitle>
        <Body>
          DPDP compliance refers to aligning organizational policies, systems,
          processes, and security controls with the Digital Personal Data
          Protection Act, 2023 and DPDP Rules, 2025. It ensures personal data is
          processed lawfully, fairly, transparently, and securely while
          respecting individual rights.
        </Body>
        <AccentGrid items={whatIs} />
      </Section>

      {/* UNDERSTANDING THE ACT */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[820px]">
          Understanding the Digital Personal Data Protection Act 2023
        </SectionTitle>
        <Body>
          The <Strong>Digital Personal Data Protection Act, 2023</Strong> is
          India&apos;s first comprehensive data protection law governing the
          processing of digital personal data. The Act applies to:
        </Body>
        <ul className="mt-6 list-disc space-y-1.5 pl-7 text-[14px] leading-[1.75] text-[#C1C7D3] marker:text-white sm:text-[17px]">
          {actAppliesTo.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <Body className="mt-7">
          The Act introduces a <Strong>principles-based framework</Strong>{" "}
          centered on consent, accountability, transparency, purpose
          limitation, data minimization, and security. It empowers individuals
          (data principals) with rights while placing defined obligations on
          organizations (data fiduciaries and data processors).
        </Body>
        <Body className="mt-7">
          The <Strong>DPDP Rules, 2025</Strong> operationalize the Act by
          specifying detailed compliance obligations, timelines, reporting
          requirements, and technical safeguards.
        </Body>
      </Section>

      {/* WHY MANDATORY */}
      <Section className="mt-10">
        <SectionTitle>
          Why DPDP Compliance is Mandatory for Indian Organizations
        </SectionTitle>
        <IconGrid items={whyMandatory} />
      </Section>

      {/* WHO MUST COMPLY */}
      <Section className="mt-10">
        <SectionTitle>Who Must Comply with the DPDP Act in India?</SectionTitle>
        <Body>
          The DPDP Act applies to a wide range of entities across industries
          that handle digital personal data:
        </Body>
        <OutlineGrid items={whoMustComply} />
        <div className="mt-12 flex gap-3 rounded-lg border-l-[3px] border-l-[#E8A33D] bg-[#18191C] px-5 py-6 sm:px-6">
          <Icon
            icon="mdi:alert"
            width={22}
            className="mt-[2px] shrink-0 text-[#F5B700]"
          />
          <p className="text-[13px] leading-[1.8] text-[#C1C7D3] sm:text-[15px]">
            <Strong>Significant Data Fiduciaries (SDFs)</Strong> face enhanced
            compliance requirements including mandatory Data Protection Impact
            Assessments (DPIAs), independent audits, and appointment of a Data
            Protection Officer (DPO). Organizations may be designated as SDFs
            based on volume/sensitivity of data processed, risk to data
            principals, or impact on sovereignty.
          </p>
        </div>
      </Section>

      {/* KEY REQUIREMENTS */}
      <Section className="mt-10">
        <SectionTitle>Key DPDP Compliance Requirements</SectionTitle>
        <AccentGrid items={requirements} />
      </Section>

      {/* CHALLENGES */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[880px]">
          Common DPDP Compliance Challenges for Businesses
        </SectionTitle>
        <IconGrid items={challenges} />
      </Section>

      {/* ROADMAP */}
      <Section className="mt-10">
        <SectionTitle>DPDP Compliance Roadmap for Organizations</SectionTitle>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {roadmap.map((r) => (
            <div
              key={r.title}
              className={`flex gap-4 rounded-md bg-[#0E1422] px-6 py-5 transition-colors duration-300 hover:bg-[#121A2C] ${
                r.wide ? "md:col-span-2" : ""
              }`}
            >
              <Icon
                icon={r.icon}
                width={22}
                className="mt-0.5 shrink-0 text-[#3D9F6B]"
              />
              <div>
                <h3 className="text-[15px] font-semibold text-white sm:text-[16px]">
                  {r.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[#C1C7D3] sm:text-[14px]">
                  {r.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* DPDP vs GDPR */}
      <Section className="mt-10">
        <SectionTitle>DPDP Act vs GDPR: Key Differences</SectionTitle>
        <Body>
          While inspired by global frameworks like GDPR, the DPDP Act is
          tailored specifically for India&apos;s legal, economic, and digital
          ecosystem. Organizations operating across jurisdictions must
          understand these differences:
        </Body>

        {/* Desktop table */}
        <div className="mt-10 hidden overflow-hidden border border-[#2A3247] md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#1268E8] text-[15px] font-semibold text-[#0B1022]">
                <th className="w-[25%] border-r-2 border-[#C9D6F5] px-2 py-2.5">
                  Aspect
                </th>
                <th className="w-[37%] border-r-2 border-[#C9D6F5] px-2 py-2.5">
                  DPDP Act (India)
                </th>
                <th className="px-2 py-2.5">GDPR (EU)</th>
              </tr>
            </thead>
            <tbody className="bg-[#0A0E1C]">
              {comparison.map((c) => (
                <tr key={c.aspect} className="border-t border-[#161D2D] align-top">
                  <td className="border-r border-[#2A3247] px-2 py-3 text-[15px] font-semibold text-[#D7DCE5]">
                    {c.aspect}
                  </td>
                  <td className="border-r border-[#2A3247] px-2 py-3 text-[15px] leading-[1.6] text-[#C9CED8]">
                    {c.dpdp}
                  </td>
                  <td className="px-2 py-3 text-[15px] leading-[1.6] text-[#C9CED8]">
                    {c.gdpr}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="mt-8 space-y-4 md:hidden">
          {comparison.map((c) => (
            <div
              key={c.aspect}
              className="rounded-lg border border-[#2A3247] bg-[#0A0E1C] p-4"
            >
              <p className="text-[14px] font-semibold text-[#5B97FF]">
                {c.aspect}
              </p>
              <p className="mt-2 text-[13px] leading-[1.7] text-[#C9CED8]">
                <span className="font-semibold text-white">DPDP Act: </span>
                {c.dpdp}
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.7] text-[#C9CED8]">
                <span className="font-semibold text-white">GDPR: </span>
                {c.gdpr}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* BY SECTOR */}
      <Section className="mt-10">
        <SectionTitle>DPDP Compliance by Industry Sector</SectionTitle>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s) => (
            <div
              key={s.title}
              className="flex h-full flex-col items-center rounded-md border border-[#1A2233] px-6 py-6 transition-colors duration-300 hover:border-[#2B3954]"
            >
              <Icon icon={s.icon} width={44} style={{ color: s.color }} />
              <h3 className="mt-4 text-center text-[15px] font-semibold text-white sm:text-[16px]">
                {s.title}
              </h3>
              <ul className="mt-4 w-full max-w-[320px] list-disc space-y-1.5 pl-5 text-left text-[13px] leading-[1.5] text-[#C1C7D3] sm:text-[14px]">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* HOW WE HELP */}
      <Section className="mt-10">
        <SectionTitle>How ISECURION Helps with DPDP Compliance</SectionTitle>
        <IconGrid items={howWeHelp} />
      </Section>

      {/* DOCUMENTATION */}
      <Section className="mt-10">
        <SectionTitle>DPDP Compliance Documentation Checklist</SectionTitle>
        <Body>
          Organizations must maintain comprehensive documentation to
          demonstrate DPDP compliance and facilitate regulatory reviews:
        </Body>
        <OutlineGrid items={documentation} />
      </Section>

      {/* BEST PRACTICES */}
      <Section className="mt-10">
        <SectionTitle>DPDP Compliance Best Practices</SectionTitle>
        <IconGrid items={bestPractices} />
      </Section>

      {/* FAQ */}
      <div className="pb-10">
        <FAQSection
          variant="insight"
          title={<>Frequently Asked Questions: DPDP Compliance</>}
          faqs={faqs}
        />
      </div>
    </main>
  );
}

export default Page;
