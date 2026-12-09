"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const threats = [
  {
    title: "Ransomware Attacks",
    description:
      "Encryption of hospital systems disrupting patient care and demanding payment for data recovery",
  },
  {
    title: "Phishing Attacks",
    description:
      "Targeted campaigns against doctors, nurses, and administrative staff to steal credentials",
  },
  {
    title: "Credential Theft",
    description:
      "Poorly secured portals leading to unauthorized access to patient records and systems",
  },
  {
    title: "API Breaches",
    description:
      "Vulnerabilities in APIs exposing large volumes of patient records to attackers",
  },
  {
    title: "Cloud Misconfigurations",
    description:
      "Insecure cloud storage and weak access controls leading to data leaks",
  },
  {
    title: "Medical Device Exploitation",
    description:
      "Connected medical devices with security vulnerabilities creating patient safety risks",
  },
];

const vulnerabilityFactors = [
  {
    title: "Legacy Systems",
    description:
      "Older hospital systems and medical equipment that cannot be easily patched or upgraded.",
  },
  {
    title: "Multiple Vendor Integrations",
    description:
      "Complex ecosystems with numerous third-party systems, labs, pharmacies, and insurance providers.",
  },
  {
    title: "Large User Base",
    description:
      "Diverse users including doctors, nurses, admin staff, patients - each with different access needs.",
  },
  {
    title: "24/7 Availability Requirements",
    description:
      "Critical systems that cannot afford downtime, limiting security update windows.",
  },
  {
    title: "Rapid Digital Adoption",
    description:
      "Fast implementation of new digital health tools without adequate security assessment.",
  },
  {
    title: "Insider Threats",
    description:
      "Both malicious and accidental data exposure from authorized users with access to sensitive data.",
  },
];

const vaptParts = [
  {
    icon: "mdi:magnify-scan",
    title: "Vulnerability Assessment (VA)",
    description:
      "Systematic scanning and analysis to discover known security weaknesses in healthcare infrastructure, applications, and systems.",
    points: [
      "Automated vulnerability scanning",
      "Configuration reviews",
      "Patch management assessment",
      "Security baseline verification",
    ],
  },
  {
    icon: "mdi:alert-octagon-outline",
    title: "Penetration Testing",
    description:
      "Simulated real-world attacks to exploit vulnerabilities and understand actual business and patient safety impact.",
    points: [
      "Manual exploitation testing",
      "Privilege escalation scenarios",
      "Data access validation",
      "Attack chain simulation",
    ],
  },
];

const vaptEnables = [
  "Discover hidden vulnerabilities before attackers do",
  "Strengthen defenses before a real attack occurs",
  "Understand how attackers can exploit systems",
  "Meet regulatory and compliance requirements",
  "Prioritize risks based on patient and business impact",
  "Build patient and stakeholder trust",
];

type VaptType = {
  title: string;
  intro: string;
  points: string[];
  whyItMatters?: string;
};

const vaptTypes: VaptType[] = [
  {
    title: "Network Penetration Testing",
    intro:
      "Evaluates internal and external hospital networks to identify security gaps:",
    points: [
      "Weak firewall rules and configurations",
      "Poor network segmentation between departments",
      "Unauthorized access paths to critical systems",
      "Lateral movement opportunities for attackers",
    ],
    whyItMatters:
      "Critical for preventing ransomware spread across hospital systems and protecting patient data from network-based attacks.",
  },
  {
    title: "Web Application Penetration Testing",
    intro:
      "Healthcare web applications include patient portals, doctor dashboards, billing platforms, and insurance integration systems. Testing focuses on:",
    points: [
      "Broken authentication and session management",
      "Access control flaws and privilege escalation",
      "SQL injection and other injection vulnerabilities",
      "Sensitive patient data exposure",
    ],
  },
  {
    title: "Mobile Application Security Testing",
    intro:
      "Mobile health applications handle real-time patient data and require comprehensive security assessment:",
    points: [
      "Insecure local data storage",
      "Weak authentication mechanisms",
      "API communication security",
      "Reverse engineering risks",
    ],
  },
  {
    title: "API Security Testing",
    intro:
      "APIs connect critical healthcare systems including EHRs, labs, diagnostics, insurance providers, and pharmacies. API vulnerabilities can expose millions of records at once:",
    points: [
      "Broken object level authorization (BOLA)",
      "Excessive data exposure",
      "Lack of rate limiting and resource management",
      "Security misconfiguration",
    ],
  },
  {
    title: "Medical Device & IoT Security Testing",
    intro:
      "Connected medical devices often lack security by design. Testing includes:",
    points: [
      "Firmware vulnerability analysis",
      "Network communication security",
      "Default credentials and weak authentication",
      "Device authentication mechanisms",
    ],
  },
  {
    title: "Cloud Security Assessment",
    intro:
      "Healthcare data hosted on cloud platforms requires rigorous security validation:",
    points: [
      "Identity and Access Management (IAM) controls",
      "Data encryption at rest and in transit",
      "Secure cloud configurations (AWS, Azure, GCP)",
      "Compliance with healthcare data residency requirements",
    ],
  },
];

const methodology = [
  {
    title: "Scope & Asset Identification",
    description:
      "Identify all PHI-handling systems, map data flows across systems, define the compliance scope and establish clear testing boundaries.",
  },
  {
    title: "Vulnerability Assessment",
    description:
      "Conduct automated and manual testing, review system configurations, identify logical security flaws and verify baseline compliance requirements.",
  },
  {
    title: "Penetration Testing",
    description:
      "Exploit identified vulnerabilities, assess privilege escalation risks, simulate attack chains and validate potential access to sensitive data.",
  },
  {
    title: "Risk & Impact Analysis",
    description:
      "Evaluate business impact, assess patient safety implications, analyse regulatory exposure and prioritise risks based on their severity.",
  },
  {
    title: "Reporting & Remediation",
    description:
      "Provide executive-friendly summaries, technical remediation steps, compliance-mapped findings and practical implementation guidance.",
  },
  {
    title: "Retesting & Validation",
    description:
      "Validate implemented fixes, confirm risk closure, establish continuous monitoring and support compliance certification.",
  },
];

const frameworks = [
  {
    label: "HIPAA",
    color: "#2F7BF6",
    subtitle: "Required for Indian HealthTech companies handling US patient data",
    points: [
      "Secure access controls and audit logging",
      "Encryption of Protected Health Information (PHI)",
      "Regular risk assessments and security testing",
      "Business Associate Agreements (BAA)",
    ],
  },
  {
    label: "ISO/IEC 27001",
    color: "#3D9F6B",
    subtitle: "International standard for Information Security Management Systems",
    points: [
      "Strong governance and security policies",
      "Risk management frameworks",
      "Reduced breach risk through structured controls",
      "Increased trust with partners and insurers",
    ],
  },
  {
    label: "DPDP Act 2023",
    color: "#8B7CF6",
    subtitle: "India's Digital Personal Data Protection Act",
    points: [
      "Data principal rights and consent management",
      "Data fiduciary obligations",
      "Security safeguards implementation",
      "Breach notification to Data Protection Board",
    ],
  },
  {
    label: "NIST Frameworks",
    color: "#E24B4A",
    subtitle: "Cybersecurity best practices for healthcare",
    points: [
      "NIST Cybersecurity Framework (CSF)",
      "NIST 800-53 security controls",
      "Risk management guidelines",
      "Continuous monitoring practices",
    ],
  },
  {
    label: "GDPR (General Data Protection Regulation)",
    color: "#19D3D3",
    subtitle: "Required for handling EU patient data",
    points: [
      "Data protection by design and by default",
      "Patient consent management",
      "Right to erasure and data portability",
      "Breach notification requirements",
    ],
  },
  {
    label: "Indian IT Act & SPDI Rules",
    color: "#D9A235",
    subtitle: "India's Sensitive Personal Data or Information regulations",
    points: [
      "Protection of health information as SPDI",
      "Consent requirements for data collection",
      "Security safeguards for sensitive data",
      "Data transfer and storage compliance",
    ],
  },
];

const hipaaRequirements = [
  "Administrative safeguards (policies, procedures, training)",
  "Physical safeguards (facility access, workstation security)",
  "Technical safeguards (access control, encryption, audit controls)",
  "Organizational requirements (Business Associate Agreements)",
  "Breach notification procedures",
];

const hipaaSupport = [
  "HIPAA-aligned VAPT assessments",
  "Security control gap analysis",
  "Risk assessment documentation",
  "Technical safeguard validation",
  "Audit-ready compliance reports",
];

const isoBenefits = [
  {
    icon: "mdi:sitemap-outline",
    title: "Strong Governance Framework",
    description: "Structured policies and procedures for information security",
  },
  {
    icon: "mdi:shield-key-outline",
    title: "Reduced Breach Risk",
    description: "Proactive controls minimize security incidents",
  },
  {
    icon: "mdi:account-group-outline",
    title: "Increased Trust",
    description: "Certification builds confidence with partners and insurers",
  },
  {
    icon: "mdi:certificate-outline",
    title: "Certification Readiness",
    description: "Structured path to ISO 27001 certification",
  },
];

const telemedicine = [
  {
    label: "Telemedicine Security Risks",
    color: "#E24B4A",
    points: [
      "Session hijacking during video consultations",
      "Unauthorized access to patient records",
      "Data leakage through insecure communications",
      "Weak authentication mechanisms",
      "Prescription tampering vulnerabilities",
    ],
  },
  {
    label: "ISECURION Telemedicine Testing",
    color: "#19D3D3",
    points: [
      "End-to-end encryption validation",
      "Authentication and authorization testing",
      "Video/audio stream security analysis",
      "Payment gateway security assessment",
      "ePrescription workflow security",
    ],
  },
  {
    label: "Security Outcomes",
    color: "#3D9F6B",
    points: [
      "Confidential patient-doctor communications",
      "Protected medical records and histories",
      "Secure prescription management",
      "Compliance with telehealth regulations",
      "Patient trust and platform credibility",
    ],
  },
];

const cloudControls = [
  {
    title: "Strong IAM Controls",
    description:
      "Role-based access control (RBAC), multi-factor authentication, principle of least privilege",
  },
  {
    title: "End-to-End Encryption",
    description:
      "Data encryption at rest and in transit, proper key management and rotation",
  },
  {
    title: "Secure Configurations",
    description:
      "Hardened cloud resources, elimination of default settings, security baseline enforcement",
  },
  {
    title: "Continuous Monitoring",
    description:
      "Real-time logging, anomaly detection, security incident alerting",
  },
  {
    title: "Network Segmentation",
    description:
      "Virtual private clouds (VPCs), security groups, network access control lists",
  },
  {
    title: "Data Residency Compliance",
    description:
      "Geographic data storage controls, cross-border transfer regulations",
  },
];

const devSecOps = [
  {
    icon: "mdi:clipboard-check-outline",
    color: "#2F7BF6",
    title: "Secure Code Reviews",
    description: "Manual and automated code analysis for security vulnerabilities",
  },
  {
    icon: "mdi:bug-outline",
    color: "#E24B4A",
    title: "SAST & DAST",
    description:
      "Static and dynamic application security testing throughout development",
  },
  {
    icon: "mdi:shield-key-outline",
    color: "#19C3E6",
    title: "Dependency Scanning",
    description:
      "Identification of vulnerable third-party libraries and components",
  },
  {
    icon: "mdi:sync",
    color: "#8A94A6",
    title: "CI/CD Security",
    description: "Security gates in deployment pipelines and automated testing",
  },
];

const businessBenefits = [
  {
    icon: "mdi:shield-key-outline",
    color: "#19C3E6",
    title: "Prevent Data Breaches",
    description:
      "Proactive identification and remediation of vulnerabilities before attackers exploit them",
  },
  {
    icon: "mdi:account-group-outline",
    color: "#19D3D3",
    title: "Protect Patient Trust",
    description:
      "Demonstrate commitment to patient data security and privacy protection",
  },
  {
    icon: "mdi:wallet-outline",
    color: "#C77DEB",
    title: "Avoid Regulatory Penalties",
    description:
      "Compliance with HIPAA, GDPR, DPDP Act prevents costly fines and legal consequences",
  },
  {
    icon: "mdi:briefcase-outline",
    color: "#E24B4A",
    title: "Enable Partnerships & Funding",
    description:
      "Security certifications required for B2B partnerships, insurance contracts, and investor confidence",
  },
  {
    icon: "mdi:star-outline",
    color: "#3D9F6B",
    title: "Strengthen Brand Reputation",
    description:
      "Security-conscious healthcare brands attract and retain more patients and partners",
  },
  {
    icon: "mdi:chart-line",
    color: "#F5B700",
    title: "Competitive Advantage",
    description:
      "Security compliance opens doors to enterprise healthcare clients and international markets",
  },
];

const whyIsecurion = [
  {
    title: "Healthcare Cybersecurity Expertise",
    description:
      "Deep understanding of healthcare IT environments, medical devices, and patient data protection.",
  },
  {
    title: "Bangalore-Based Delivery Team",
    description:
      "Local presence with on-site support for Bangalore, Mumbai, Delhi, Hyderabad, and pan-India.",
  },
  {
    title: "India-Wide Coverage",
    description:
      "Serving hospitals, clinics, diagnostics, and HealthTech companies across all major Indian cities.",
  },
  {
    title: "Compliance-Ready Reporting",
    description:
      "Audit-ready reports mapped to HIPAA, ISO 27001, GDPR, DPDP Act, and other frameworks.",
  },
  {
    title: "Practical Remediation Support",
    description:
      "Not just findings - actionable guidance and implementation support for fixing vulnerabilities.",
  },
  {
    title: "CERT-In Empanelled",
    description:
      "Government-recognized cybersecurity firm with proven track record.",
  },
  {
    title: "Certified Security Professionals",
    description:
      "Team of certified ethical hackers, security auditors, and compliance experts.",
  },
  {
    title: "Minimal Disruption Testing",
    description:
      "Scheduled testing during maintenance windows to protect 24/7 healthcare operations.",
  },
];

const faqs = [
  {
    question: "1. Why is VAPT critical for healthcare companies?",
    answer: (
      <>
        VAPT is critical for healthcare because patient data breaches can lead to identity theft, financial fraud, legal penalties, and loss of patient trust. Unlike financial data, medical records cannot be changed or reset - making them permanently valuable to cybercriminals. VAPT helps identify and fix vulnerabilities before attackers exploit them, ensuring patient safety and regulatory compliance.
      </>
    ),
  },
  {
    question: "2. Is HIPAA applicable to Indian HealthTech companies?",
    answer: (
      <>
        Yes, HIPAA applies to Indian HealthTech companies that handle US patient data or provide services to US healthcare organizations. As Business Associates, these companies must comply with HIPAA Security Rule requirements including encryption, access controls, audit logging, and regular risk assessments. ISECURION provides HIPAA-aligned VAPT and compliance gap assessments.
      </>
    ),
  },
  {
    question: "3. How often should healthcare VAPT be performed?",
    answer: (
      <>
        Best practice recommends annual comprehensive VAPT assessments at minimum. However, additional testing should be conducted after major system changes, new application deployments, infrastructure upgrades, or compliance requirement updates. High-risk internet-facing systems may require quarterly testing. Many compliance frameworks mandate regular security assessments.
      </>
    ),
  },
  {
    question: "4. Does ISECURION provide healthcare cybersecurity services in Bangalore?",
    answer: (
      <>
        Yes, ISECURION is based in Bangalore and provides comprehensive healthcare cybersecurity services across Bangalore, Mumbai, Delhi, Hyderabad, Chennai, Pune, and all major Indian cities. We offer on-site and remote VAPT assessments, compliance audits, and security consulting for hospitals, clinics, diagnostics centers, and HealthTech companies.
      </>
    ),
  },
  {
    question: "5. What systems are covered under healthcare VAPT?",
    answer: (
      <>
        Healthcare VAPT covers network infrastructure, Electronic Health Records (EHR) systems, Hospital Management Systems (HMS), patient portals, telemedicine platforms, mobile health applications, medical devices and IoT, cloud infrastructure (AWS, Azure, GCP), APIs connecting healthcare systems, billing and insurance platforms, diagnostic systems, and any system that stores or processes patient health information.
      </>
    ),
  },
  {
    question: "6. Is ISO 27001 mandatory for hospitals in India?",
    answer: (
      <>
        ISO 27001 is not legally mandatory but is increasingly expected by insurance companies, corporate clients, international partners, and regulatory bodies. It demonstrates structured information security governance and is often required for B2B contracts, partnerships, and international healthcare collaborations. Many leading hospitals pursue ISO 27001 certification for competitive advantage and patient trust.
      </>
    ),
  },
  {
    question: "7. Can VAPT help prevent ransomware attacks?",
    answer: (
      <>
        Yes, VAPT identifies vulnerabilities that ransomware typically exploits including unpatched systems, weak authentication, poor network segmentation, and email security gaps. By discovering and remediating these weaknesses proactively, healthcare organizations significantly reduce ransomware risk. ISECURION also provides ransomware readiness assessments and incident response planning.
      </>
    ),
  },
  {
    question: "8. Are telemedicine platforms high-risk from a security perspective?",
    answer: (
      <>
        Yes, telemedicine platforms are high-risk because they handle real-time patient consultations, medical records, ePrescriptions, and payment data. Common risks include session hijacking, unauthorized access, data leakage through insecure communications, and weak authentication. ISECURION performs end-to-end telemedicine security testing including video stream security, authentication validation, and compliance assessment.
      </>
    ),
  },
  {
    question: "9. How long does a healthcare VAPT engagement take?",
    answer: (
      <>
        Timeline varies based on scope and complexity. A comprehensive healthcare VAPT typically takes 2-4 weeks including planning, testing execution, analysis, reporting, and initial remediation support. Smaller scopes like single application testing may take 1-2 weeks. ISECURION provides detailed timeline estimates during the scoping phase.
      </>
    ),
  },
  {
    question: "10. Does ISECURION provide remediation support after identifying vulnerabilities?",
    answer: (
      <>
        Yes, ISECURION provides detailed remediation guidance, implementation support, and re-testing to validate fixes. We don't just identify vulnerabilities - we help healthcare organizations understand the business impact, prioritize fixes, and implement effective solutions. Our reports include executive summaries and technical remediation steps tailored to healthcare environments.
      </>
    ),
  },
  {
    question: "11. Are medical devices included in healthcare VAPT?",
    answer: (
      <>
        Yes, connected medical devices and IoT healthcare equipment should be included in VAPT. Medical device security testing includes firmware analysis, network communication security, authentication mechanisms, default credential checks, and vulnerability assessment. Device security failures can directly impact patient safety, making this testing critical for healthcare organizations.
      </>
    ),
  },
  {
    question: "12. What compliance standards does ISECURION support for healthcare?",
    answer: (
      <>
        ISECURION supports multiple healthcare compliance frameworks including HIPAA (US), ISO 27001, GDPR (EU), India's DPDP Act 2023, Indian IT Act & SPDI Rules, NIST Cybersecurity Framework, and industry-specific healthcare standards. Our reports are mapped to relevant compliance requirements with audit-ready documentation.
      </>
    ),
  },
  {
    question: "13. Is cloud security testing included in healthcare VAPT?",
    answer: (
      <>
        Yes, cloud security assessment is a critical component of healthcare VAPT. ISECURION performs cloud security testing for AWS, Azure, and Google Cloud Platform including configuration reviews, IAM assessment, encryption validation, network security, and compliance verification. Many healthcare organizations now use cloud platforms for EHR, HMS, and data storage.
      </>
    ),
  },
  {
    question: "14. Can HealthTech startups opt for VAPT services?",
    answer: (
      <>
        Absolutely. HealthTech startups should invest in VAPT early to build security into their products from the beginning. Early-stage security assessment is more cost-effective than fixing vulnerabilities after launch. ISECURION offers startup-friendly VAPT packages, DevSecOps integration, and compliance consulting to help HealthTech companies build secure, compliant products that attract investors and enterprise clients.
      </>
    ),
  },
  {
    question: "15. How can we start a VAPT engagement with ISECURION?",
    answer: (
      <>
        Starting a VAPT engagement is simple. Contact ISECURION through our website, email (info@isecurion.com), or phone. We'll schedule an initial consultation to understand your healthcare environment, security concerns, and compliance requirements. Then we'll provide a customized proposal with scope, timeline, and pricing. Our team works closely with healthcare organizations to ensure minimal disruption to patient care during testing.
      </>
    ),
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
  className = "max-w-[1000px]",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <h2 className={`text-white ${className}`}>{children}</h2>;
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 max-w-[1120px] text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
      {children}
    </p>
  );
}

/** Card with a short teal bar on the left edge of the title. */
function AccentCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon?: string;
}) {
  return (
    <div className="h-full rounded-lg bg-[#0E1422] px-6 py-6 transition-colors duration-300 hover:bg-[#121A2C]">
      <div className="relative flex items-start justify-between gap-3">
        <span className="absolute -left-6 top-0.5 h-5 w-[2px] bg-[#19D3D3]" />
        <h3 className="text-[16px] font-medium leading-snug text-white sm:text-[17px]">
          {title}
        </h3>
        {icon && (
          <Icon icon={icon} width={26} className="shrink-0 text-[#19D3D3]" />
        )}
      </div>
      <p className="mt-4 text-[13px] leading-[1.75] text-[#B6BDCB] sm:text-[14px]">
        {description}
      </p>
    </div>
  );
}

/** Bordered card with bold title and muted description. */
function OutlineCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="h-full rounded-2xl border border-[#1C2537] px-7 py-7 transition-colors duration-300 hover:border-[#2B3954]">
      <h3 className="text-[17px] font-bold text-white sm:text-[19px]">
        {title}
      </h3>
      <p className="mt-2.5 text-[14px] leading-[1.7] text-[#8C97B5] sm:text-[16px]">
        {description}
      </p>
    </div>
  );
}

/** Small uppercase label with a coloured line before it. */
function LineLabel({ label, color }: { label: string; color: string }) {
  return (
    <p
      className="flex items-start gap-3 text-[13px] font-medium uppercase tracking-[0.16em] sm:text-[15px]"
      style={{ color }}
    >
      <span
        aria-hidden="true"
        className="mt-[0.6em] h-px w-9 shrink-0"
        style={{ backgroundColor: color }}
      />
      {label}
    </p>
  );
}

function BulletList({
  items,
  className = "text-[#C9CED8]",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={`list-disc space-y-2 pl-6 marker:text-[#C9CED8] ${className}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Centered card with a coloured icon on top. */
function IconCard({
  icon,
  color,
  title,
  description,
}: {
  icon: string;
  color: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex h-full flex-col items-center rounded-md border border-[#1A2233] px-6 py-6 text-center transition-colors duration-300 hover:border-[#2B3954]">
      <Icon icon={icon} width={46} style={{ color }} />
      <h3 className="mt-4 text-[15px] font-semibold text-white sm:text-[16px]">
        {title}
      </h3>
      <p className="mt-2.5 text-[13px] leading-[1.6] text-[#B6BDCB] sm:text-[14px]">
        {description}
      </p>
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
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#0A1A33_0%,#0C1F3B_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(#3B5A88_1px,transparent_1px)] [background-size:14px_14px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-20">
          <div className="flex justify-center">
            <InsightBreadcrumb currentPage="Healthcare VAPT & Compliance" />
          </div>
          <h1 className="mx-auto mt-8 max-w-[1040px] text-center text-[26px] font-medium leading-[1.4] text-white sm:text-[36px] lg:text-[40px]">
            VAPT &amp; Compliance for Healthcare and HealthTech Companies in
            India: A Comprehensive Cybersecurity Insight
          </h1>
        </div>
      </section>

      {/* INTRODUCTION */}
      <Section className="mt-14 sm:mt-20">
        <SectionTitle>Introduction: Cybersecurity Is Now Patient Safety</SectionTitle>
        <div className="mt-5 max-w-[1170px] space-y-6 text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[17px]">
          <p>
            The healthcare and HealthTech sector in India is experiencing
            unprecedented digital growth. Hospitals are adopting Electronic
            Health Records (EHRs), clinics are deploying cloud-based hospital
            management systems, and HealthTech startups are launching
            telemedicine apps, AI-powered diagnostics, wearable integrations,
            and remote patient monitoring platforms.
          </p>
          <p>
            While these innovations improve access, efficiency, and quality of
            care, they also create a massive cybersecurity challenge. Healthcare
            organizations manage highly sensitive patient health information
            (PHI) - data that is deeply personal, permanent, and extremely
            valuable to cybercriminals. A single breach can lead to identity
            theft, financial fraud, legal penalties, reputational damage, and
            even risk to human lives.
          </p>
          <p>
            For healthcare organizations in Bangalore, Mumbai, Delhi, Hyderabad,
            and across India, cybersecurity is no longer just an IT concern - it
            is a business, compliance, and patient trust issue. This is where{" "}
            <strong className="font-semibold text-white">
              Vulnerability Assessment and Penetration Testing (VAPT)
            </strong>{" "}
            and{" "}
            <strong className="font-semibold text-white">
              Compliance Audits
            </strong>{" "}
            become essential.
          </p>
          <p>
            <strong className="font-semibold text-white">ISECURION</strong>{" "}
            specializes in healthcare-focused VAPT and compliance services,
            helping hospitals, clinics, diagnostics centers, and HealthTech
            companies identify vulnerabilities, validate security controls, and
            achieve audit-ready compliance for healthcare environments.
          </p>
        </div>
      </Section>

      {/* THREAT LANDSCAPE */}
      <Section className="mt-10">
        <SectionTitle>Healthcare Cyber Threat Landscape in India</SectionTitle>
        <Lead>
          Healthcare has become one of the most attacked industries globally,
          and India is no exception. Hospitals and HealthTech companies are
          attractive targets due to their reliance on continuous operations and
          the critical nature of their data.
        </Lead>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {threats.map((t) => (
            <OutlineCard key={t.title} {...t} />
          ))}
        </div>
        <div className="mt-11 flex gap-3 rounded-lg border-l-[3px] border-[#D9A235] bg-[#1A1B1F] px-5 py-6 sm:px-6">
          <Icon
            icon="mdi:alert"
            width={24}
            className="mt-0.5 shrink-0 text-[#F5B700]"
          />
          <p className="text-[13px] leading-[1.8] text-[#C9CED8] sm:text-[16px]">
            <strong className="font-semibold text-white">Critical Insight:</strong>{" "}
            Unlike financial data, medical records cannot be &quot;reset.&quot;
            Once exposed, the damage is permanent - making healthcare data
            extremely valuable on underground markets and requiring the highest
            level of protection.
          </p>
        </div>
      </Section>

      {/* WHY VULNERABLE */}
      <Section className="mt-10">
        <SectionTitle>Why Healthcare Systems Are Highly Vulnerable</SectionTitle>
        <Lead>
          Healthcare environments are uniquely complex and challenging from a
          cybersecurity perspective:
        </Lead>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {vulnerabilityFactors.map((f) => (
            <AccentCard key={f.title} {...f} />
          ))}
        </div>
        <p className="mt-12 max-w-[1120px] text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
          These factors significantly increase the attack surface, making
          proactive security testing through VAPT absolutely mandatory for
          healthcare organizations.
        </p>
      </Section>

      {/* WHAT IS VAPT */}
      <Section className="mt-10">
        <SectionTitle>What Is VAPT for Healthcare Organizations?</SectionTitle>
        <Lead>
          Vulnerability Assessment and Penetration Testing (VAPT) is a proactive
          cybersecurity process that identifies security weaknesses and
          simulates real-world attacks to determine their impact on healthcare
          systems and patient data.
        </Lead>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {vaptParts.map((part) => (
            <div
              key={part.title}
              className="rounded-2xl border border-[#1C2537] bg-[#0E1422] p-6 sm:p-7"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E8EFFF] text-[#2F6BF6]">
                  <Icon icon={part.icon} width={24} />
                </span>
                <div>
                  <h3 className="mt-2.5 text-[15px] font-semibold text-white sm:text-[16px]">
                    {part.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-[1.75] text-[#C1C7D3] sm:text-[15px]">
                    {part.description}
                  </p>
                  <BulletList
                    items={part.points}
                    className="mt-6 text-[13px] text-[#C9CED8] sm:text-[15px]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-[linear-gradient(90deg,#3D9F6B_0%,#1F5A45_45%,#060D1B_100%)] px-6 py-9 sm:px-9">
          <h3 className="text-[22px] font-medium text-white sm:text-[32px]">
            VAPT Enables Healthcare Organizations To:
          </h3>
          <ul className="mt-7 grid gap-4 md:grid-cols-2 md:gap-x-12">
            {vaptEnables.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B1022]">
                  <Icon icon="mdi:check" width={14} className="text-white" />
                </span>
                <span className="text-[14px] font-semibold text-white sm:text-[16px]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* TYPES OF VAPT */}
      <Section className="mt-10">
        <SectionTitle>
          Types of VAPT for Healthcare &amp; HealthTech Companies
        </SectionTitle>
        <Lead>
          Healthcare organizations require multiple layers of testing due to
          their interconnected systems and diverse technology stack:
        </Lead>
        <div className="mt-10 space-y-12">
          {vaptTypes.map((type, i) => (
            <div key={type.title}>
              <h3 className="text-[20px] font-medium text-white sm:text-[24px] [font-family:Montserrat]">
                {i + 1}. {type.title}
              </h3>
              <p className="mt-4 text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
                {type.intro}
              </p>
              <BulletList
                items={type.points}
                className="mt-6 text-[14px] text-[#C9CED8] sm:text-[17px]"
              />
              {type.whyItMatters && (
                <p className="mt-7 text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
                  <strong className="font-semibold text-white">
                    Why it matters:
                  </strong>{" "}
                  {type.whyItMatters}
                </p>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* METHODOLOGY */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[640px]">
          ISECURION&apos;s Healthcare VAPT Methodology
        </SectionTitle>
        <Lead>
          ISECURION uses OWASP, NIST, and ISO 27001-aligned methodologies,
          customized specifically for healthcare environments and patient data
          protection.
        </Lead>

        <ol className="relative mt-14">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[17px] top-0 w-px bg-[#3A4356] md:left-1/2"
          />
          {methodology.map((step, i) => {
            const right = i % 2 === 1;
            const phase = String(i + 1).padStart(2, "0");
            return (
              <li
                key={step.title}
                className="relative grid pb-12 pl-14 last:pb-0 md:grid-cols-2 md:gap-16 md:pl-0"
              >
                <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center border border-[#19D3D3]/60 bg-[#060D1B] text-[11px] text-[#19D3D3] md:left-1/2 md:-translate-x-1/2">
                  {phase}
                </span>
                <div
                  className={
                    right
                      ? "md:col-start-2"
                      : "md:col-start-1 md:text-right"
                  }
                >
                  <p className="text-[14px] tracking-[0.18em] text-[#19D3D3]">
                    Phase {phase}
                  </p>
                  <h3 className="mt-2 text-[20px] font-medium text-white sm:text-[23px]">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-3 max-w-[500px] text-[13px] leading-[1.8] text-[#C1C7D3] sm:text-[15px] ${
                      right ? "" : "md:ml-auto"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* COMPLIANCE REQUIREMENTS */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[760px]">
          Healthcare Compliance Requirements in India
        </SectionTitle>
        <Lead>
          Healthcare organizations must comply with multiple regulatory
          frameworks, depending on geography, data usage, and customer
          requirements. Compliance failures result in penalties, legal exposure,
          and loss of patient trust.
        </Lead>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {frameworks.map((f) => (
            <div
              key={f.label}
              className="rounded-lg border border-[#1C2537] bg-[#0E1422] px-7 py-8"
            >
              <LineLabel label={f.label} color={f.color} />
              <p className="mt-7 text-[15px] font-semibold leading-[1.75] text-white sm:text-[17px]">
                {f.subtitle}
              </p>
              <BulletList
                items={f.points}
                className="mt-6 text-[14px] font-semibold text-[#C9CED8] sm:text-[17px]"
              />
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-lg border border-[#13263A] border-l-[3px] border-l-[#19D3D3] bg-[#0A1B2A] px-6 py-7">
          <p className="text-[13px] leading-[1.85] text-[#C1C7D3] sm:text-[16px]">
            <strong className="font-semibold text-white">
              Compliance Insight:
            </strong>{" "}
            ISECURION provides compliance gap assessments, control validation,
            and audit-ready documentation to help healthcare organizations meet
            multiple regulatory requirements simultaneously.
          </p>
        </div>
      </Section>

      {/* HIPAA */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[600px]">
          HIPAA Compliance for Indian HealthTech Companies
        </SectionTitle>
        <Lead>
          Indian HealthTech companies serving US clients or handling US patient
          data must comply with HIPAA (Health Insurance Portability and
          Accountability Act) requirements.
        </Lead>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-[#1C2537] bg-[#0E1422] px-7 py-8">
            <LineLabel label="HIPAA Security Rule Requirements" color="#2F7BF6" />
            <BulletList
              items={hipaaRequirements}
              className="mt-6 text-[14px] leading-[1.7] text-[#C9CED8] sm:text-[17px]"
            />
          </div>
          <div className="rounded-lg border border-[#1C2537] bg-[#0E1422] px-7 py-8">
            <LineLabel label="ISECURION HIPAA Services" color="#3D9F6B" />
            <BulletList
              items={hipaaSupport}
              className="mt-6 text-[14px] leading-[1.7] text-[#C9CED8] sm:text-[17px]"
            />
          </div>
        </div>
      </Section>

      {/* ISO 27001 */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[720px]">
          ISO 27001 for Hospitals &amp; Healthcare Providers
        </SectionTitle>
        <Lead>
          ISO 27001 establishes a structured Information Security Management
          System (ISMS) that provides comprehensive governance, risk management,
          and security controls for healthcare organizations.
        </Lead>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {isoBenefits.map((b) => (
            <AccentCard key={b.title} {...b} />
          ))}
        </div>
        <p className="mt-12 max-w-[1040px] text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
          <strong className="font-semibold text-white">ISECURION Support:</strong>{" "}
          We provide ISO 27001 gap assessments, implementation support, internal
          audits, and certification readiness validation for healthcare
          organizations across India.
        </p>
      </Section>

      {/* TELEMEDICINE */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[780px]">
          Telemedicine &amp; Digital Health Platform Security
        </SectionTitle>
        <Lead>
          Telemedicine platforms have become critical healthcare infrastructure,
          especially post-pandemic. However, they face unique security
          challenges that require specialized testing.
        </Lead>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {telemedicine.map((col) => (
            <div
              key={col.label}
              className="rounded-lg border border-[#1C2537] bg-[#0E1422] px-7 py-8"
            >
              <LineLabel label={col.label} color={col.color} />
              <BulletList
                items={col.points}
                className="mt-7 text-[14px] leading-[1.75] text-[#C9CED8] sm:text-[15px]"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* CLOUD */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[600px]">
          Cloud Security for Healthcare Organizations
        </SectionTitle>
        <Lead>
          Healthcare data increasingly resides on cloud platforms (AWS, Azure,
          Google Cloud) for scalability and accessibility. However, cloud
          environments require specialized security controls and continuous
          monitoring.
        </Lead>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {cloudControls.map((c) => (
            <OutlineCard key={c.title} {...c} />
          ))}
        </div>
        <p className="mt-12 max-w-[1000px] text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
          <strong className="font-semibold text-white">
            ISECURION Cloud Security Services:
          </strong>{" "}
          We perform cloud security assessments for AWS, Azure, and GCP
          healthcare environments, including configuration reviews, penetration
          testing, and compliance validation.
        </p>
      </Section>

      {/* DEVSECOPS */}
      <Section className="mt-10">
        <SectionTitle>DevSecOps for HealthTech Startups</SectionTitle>
        <Lead>
          Security must be embedded early in the development lifecycle for
          HealthTech applications. DevSecOps integrates security practices into
          every stage of software development.
        </Lead>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {devSecOps.map((d) => (
            <IconCard key={d.title} {...d} />
          ))}
        </div>
        <p className="mt-12 max-w-[1060px] text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
          <strong className="font-semibold text-white">Startup Advantage:</strong>{" "}
          Early-stage HealthTech companies that implement DevSecOps from the
          beginning avoid costly security retrofitting later and build trust
          with investors, customers, and regulatory bodies.
        </p>
      </Section>

      {/* BUSINESS BENEFITS */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[600px]">
          Business Benefits of VAPT &amp; Compliance for Healthcare
        </SectionTitle>
        <Lead>
          Investing in cybersecurity through VAPT and compliance programs
          delivers measurable business value beyond technical security
          improvements:
        </Lead>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {businessBenefits.map((b) => (
            <IconCard key={b.title} {...b} />
          ))}
        </div>
      </Section>

      {/* WHY ISECURION */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[900px]">
          Why Healthcare Companies in Bangalore and India Choose ISECURION
        </SectionTitle>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyIsecurion.map((w) => (
            <AccentCard key={w.title} {...w} />
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <FAQSection
        variant="insight"
        title={
          <>
            Frequently Asked Questions: Healthcare
            <br className="hidden sm:block" /> VAPT &amp; Compliance
          </>
        }
        faqs={faqs}
      />

      {/* CTA */}
      <section className="mt-16 rounded-t-[40px] bg-black">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="max-w-[820px] text-[24px] font-semibold leading-[1.35] text-white sm:text-[42px]">
            Ready to Strengthen Your Healthcare Cybersecurity?
          </h2>
          <p className="mt-5 max-w-[1080px] text-[14px] leading-[1.8] text-[#C9CED8] sm:text-[18px]">
            ISECURION provides healthcare-focused VAPT and compliance services
            designed for hospitals, clinics, diagnostics centers, and
            HealthTech companies across India.
          </p>
          <Link
            href="/company/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-8 py-3 text-[14px] font-medium text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[16px]"
          >
            Contact Us Today
            <Icon icon="mdi:arrow-right" width={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Page;
