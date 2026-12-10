"use client";
import { useForm } from "react-hook-form";
import backgroundimage from "../../../assets/insights/vaptservicesindia/backgroundimage.svg";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { useRef, useState } from "react";
import { useFormRedirect } from "../../../lib/formRedirect";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
import { Icon } from "@iconify/react";
import { cyberSecurityVaptServicesBangalore } from "../../../services/api/contact";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import Link from "next/link";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";

interface ContactFormData {
  email: string;
  companyname: string;
  phoneNumber: string;
  need: string;
  area: string;
  consent: boolean;
  turnstileToken: string;
}

const guideCovers = {
  items: [
    "Why Bangalore businesses face unique cybersecurity challenges in 2026",
    "Industries served across Bengaluru's tech, fintech, BFSI, healthcare and government ecosystem",
    "All major VAPT and cybersecurity services ISECURION delivers in Bangalore",
    "Compliance frameworks - SOC 2, ISO 27001, DPDP Act, RBI, SEBI, PCI DSS - applicable to Bangalore's key industries",
    "All Bangalore locations served - including Koramangala, Whitefield, Electronic City, Indiranagar, Hebbal, and Outer Ring Road",
    "Answers to the most common VAPT and cybersecurity questions from Bangalore businesses",
  ],
};
const bangaloreLocations = [
  { name: "Talaghattapura (HQ)", isHQ: true },
  { name: "Whitefield" },
  { name: "Electronic City" },
  { name: "Koramangala" },
  { name: "Indiranagar" },
  { name: "Hebbal" },
  { name: "Outer Ring Road" },
  { name: "Manyata Tech Park" },
  { name: "BTM Layout" },
  { name: "MG Road" },
];
const statsStrip = [
  {
    value: "500+",
    color: "text-[#0F66EA]",
    label: "VAPT Engagements Delivered",
  },
  {
    value: "CERT-In",
    color: "text-[#C8912A]",
    label: "Empanelled - Govt Authorized Audits",
  },
  {
    value: "10+",
    color: "text-[#3B9E6A]",
    label: "Compliance Frameworks Covered",
  },
  {
    value: "₹250Cr",
    color: "text-[#E24B4A]",
    label: "Max DPDP Act Penalty - Don't Risk It",
  },
];

type Part = { text: string; bold?: boolean };

const bangaloreReasons: {
  title: string;
  icon: string;
  description: Part[];
}[] = [
  {
    title: "India's Largest Tech Ecosystem",
    icon: "bi:buildings",
    description: [
      {
        text: "Bangalore hosts Infosys, Wipro, TCS, and thousands of product startups. The city's dense IT infrastructure makes it a high-value target for ransomware, supply-chain attacks, and IP theft. Robust ",
      },
      { text: "vulnerability assessment", bold: true },
      { text: " and " },
      { text: "penetration testing services", bold: true },
      { text: " are now essential - not optional." },
    ],
  },
  {
    title: "Fintech & BFSI Capital of India",
    icon: "bi:cash-stack",
    description: [
      {
        text: "Bangalore's Koramangala and Outer Ring Road corridor hosts India's highest density of NBFCs, payment gateways, and neobanks - all requiring ",
      },
      { text: "VAPT for BFSI", bold: true },
      {
        text: ", RBI IT Framework audit, SEBI CSCRF audit, and PCI DSS compliance with CERT-In empanelled vendors.",
      },
    ],
  },
  {
    title: "SaaS & Startup Security Pressure",
    icon: "bi:rocket-takeoff",
    description: [
      {
        text: "Global enterprise clients and VCs now routinely require SOC 2 Type II reports and VAPT certificates before signing contracts. ",
      },
      { text: "VAPT for startups", bold: true },
      { text: " and " },
      { text: "cybersecurity for SaaS companies", bold: true },
      {
        text: " in Bangalore demands a local partner who understands aggressive compliance timelines.",
      },
    ],
  },
  {
    title: "Cloud-First, Cloud-Vulnerable",
    icon: "bi:cloud-slash",
    description: [
      {
        text: "AWS, Azure, and GCP adoption is higher in Bangalore than any other Indian city. ",
      },
      { text: "Cloud security assessment", bold: true },
      {
        text: " - covering misconfigurations, insecure APIs, and container vulnerabilities - requires specialist expertise that generic IT vendors cannot provide.",
      },
    ],
  },
  {
    title: "Government & Regulated Sectors",
    icon: "bi:bank",
    description: [
      {
        text: "Karnataka Government, Bengaluru Police, and dozens of public sector units require ",
      },
      {
        text: "CERT-In empanelled security companies in Bangalore",
        bold: true,
      },
      {
        text: " by mandate. ISECURION is empanelled and has a direct track record with Bangalore's government and public sector clients, including UIDAI Aadhaar security audits.",
      },
    ],
  },
  {
    title: "Regulatory Enforcement Surge",
    icon: "bi:shield-exclamation",
    description: [
      {
        text: "DPDP Act 2023, CERT-In incident reporting, RBI Master Directions, SEBI CSCRF - all are actively enforced in 2026. Bangalore's tech, BFSI, and healthcare companies face the highest combined regulatory compliance burden in India. ",
      },
      { text: "DPDP Act compliance in Bangalore", bold: true },
      { text: " is no longer optional." },
    ],
  },
];

const serviceTags = [
  { label: "VAPT", icon: "bi:search" },
  { label: "Web App Pentest", icon: "bi:globe" },
  { label: "Mobile App Pentest", icon: "bi:phone-fill" },
  { label: "Network Pentest", icon: "bi:hdd-network-fill" },
  { label: "API Security", icon: "bi:braces" },
  { label: "Cloud Security", icon: "bi:cloud-fill" },
  { label: "Red Team", icon: "bi:record-circle" },
  { label: "IoT Security", icon: "bi:cpu-fill" },
  { label: "SOC 2", icon: "bi:file-earmark-check-fill" },
  { label: "ISO 27001", icon: "bi:award-fill" },
  { label: "DevSecOps", icon: "bi:gear" },
  { label: "Managed SOC", icon: "bi:display" },
  { label: "Incident Response", icon: "bi:fire" },
  { label: "vCISO", icon: "bi:person-vcard-fill" },
];
type Item = { label?: string; text: string };

const bangaloreServices: {
  title: string;
  icon: string;
  intro: string;
  items: Item[];
}[] = [
  {
    title: "VAPT & Penetration Testing Services in Bangalore",
    icon: "bi:search",
    intro:
      "Bangalore's most in-demand cybersecurity service. ISECURION combines deep manual exploitation with automated scanning to uncover vulnerabilities that automated tools miss - business logic flaws, IDOR, privilege escalation, chained attack paths - and delivers actionable, compliance-ready reports for all major frameworks.",
    items: [
      {
        label: "Web Application Penetration Testing Bangalore:",
        text: "OWASP Top 10, ASVS methodology; SQLi, XSS, IDOR, broken auth, API vulnerabilities. The most requested VAPT service across Bangalore's SaaS and fintech ecosystem.",
      },
      {
        label: "Mobile App Penetration Testing Bangalore:",
        text: "iOS & Android testing per OWASP MASVS/MSTG; critical for Bangalore's fintech apps and consumer platforms under the DPDP Act.",
      },
      {
        label: "API Security Testing Bangalore:",
        text: "REST, GraphQL, SOAP - essential for Bangalore's SaaS and microservices platforms. Covers OWASP API Top 10.",
      },
      {
        label: "Network Penetration Testing Bangalore:",
        text: "Internal and external infrastructure; firewall, switch, and server-level testing across Bangalore office networks and data centres.",
      },
      {
        label: "Cloud Security Assessment Bangalore:",
        text: "AWS, Azure, GCP misconfiguration testing, IAM analysis, container security - covering Bangalore's cloud-native engineering teams.",
      },
      {
        label: "IoT Security Testing Bangalore:",
        text: "Device firmware, communication protocols, and backend API security for Bangalore's automotive, manufacturing, and connected device companies.",
      },
      {
        label: "Vulnerability Assessment Bangalore:",
        text: "Systematic scanning and prioritisation across your full IT estate - networks, applications, endpoints, and cloud infrastructure.",
      },
    ],
  },
  {
    title: "Red Team Assessment - Bangalore",
    icon: "bi:record-circle",
    intro:
      "Advanced adversary simulation for Bangalore's enterprise clients in Whitefield, Outer Ring Road, and Electronic City that need to know how a real attacker would actually compromise their environment. Goes far beyond VAPT checklists.",
    items: [
      {
        text: "APT-style attack simulation using real-world TTPs mapped to MITRE ATT&CK framework",
      },
      {
        text: "Social engineering and phishing simulation targeting Bangalore office teams",
      },
      {
        text: "Physical security testing (where in scope) for Bangalore campuses",
      },
      {
        text: "Purple team exercises to test and improve your detection and response capability",
      },
      { text: "Comprehensive post-engagement debrief and remediation roadmap" },
    ],
  },
  {
    title: "Cloud Security Assessment - Bangalore",
    icon: "bi:cloud-fill",
    intro:
      "Bangalore has the highest cloud adoption rate of any Indian city. ISECURION's cloud security assessment covers the full spectrum of cloud-native attack vectors - from misconfigured S3 buckets to overprivileged IAM roles and exposed Kubernetes dashboards - for teams across Koramangala, Whitefield, and Hebbal tech parks.",
    items: [
      {
        text: "AWS, Azure, and GCP security posture review and misconfiguration assessment",
      },
      {
        text: "IAM privilege analysis, service account audits, and least-privilege gap assessment",
      },
      {
        text: "Container and Kubernetes security (RBAC, network policies, image scanning)",
      },
      { text: "Serverless function security and cloud-native API testing" },
      {
        text: "Infrastructure-as-Code (IaC) security review for Terraform and CloudFormation",
      },
    ],
  },
  {
    title: "DevSecOps Services - Bangalore",
    icon: "bi:gear",
    intro:
      "Shift-left security for Bangalore's product engineering teams - embedding security into CI/CD pipelines so vulnerabilities are caught at commit time, not in production. Critical for Bangalore's fast-moving SaaS and fintech development teams across Electronic City and Koramangala.",
    items: [
      {
        text: "SAST and DAST integration into Jenkins, GitLab, GitHub Actions, and Azure DevOps pipelines",
      },
      {
        text: "Container image scanning and runtime security (Trivy, Falco, Snyk)",
      },
      { text: "Secret detection and exposure prevention in code repositories" },
      {
        text: "Developer security training tailored for Bangalore engineering teams",
      },
      {
        text: "Security gates and SLA-based remediation workflows via Vulnytics",
      },
    ],
  },
  {
    title: "Managed SOC Services - Bangalore",
    icon: "bi:display",
    intro:
      "24×7 Security Operations Centre monitoring, threat detection, and incident response for Bangalore enterprises. Available as fully managed, in-house-assisted, or hybrid SOC models - without the capital expenditure of building an in-house team.",
    items: [
      {
        text: "Round-the-clock monitoring with <15 minute critical incident response SLA",
      },
      {
        text: "AI-powered threat detection with MITRE ATT&CK-mapped detection rules",
      },
      {
        text: "SIEM, log management, and cloud security monitoring across your entire environment",
      },
      {
        text: "Monthly compliance dashboards for ISO 27001, SOC 2, RBI, DPDP Act, and SEBI CSCRF",
      },
      {
        text: "On-site incident response available across all Bangalore locations",
      },
    ],
  },
  {
    title: "Incident Response Services - Bangalore",
    icon: "bi:fire",
    intro:
      "Rapid response for active breaches, ransomware attacks, and data leak incidents affecting Bangalore businesses. ISECURION's DFIR team provides forensic investigation, containment, eradication, and recovery - with emergency on-site availability across Bengaluru within hours.",
    items: [
      {
        text: "Emergency incident triage and containment - on-site in Bangalore within hours",
      },
      {
        text: "Digital forensics with chain-of-custody evidence preservation for regulatory investigations",
      },
      { text: "Ransomware recovery strategy and negotiation support" },
      {
        text: "CERT-In incident reporting compliance - mandatory for Indian organisations under 2023 directives",
      },
      { text: "Post-incident root cause analysis and hardening roadmap" },
    ],
  },
  {
    title: "vCISO Services - Bangalore",
    icon: "bi:person-vcard-fill",
    intro:
      "Virtual CISO advisory for Bangalore startups and mid-market companies that need executive-level security leadership without a full-time hire. ISECURION's vCISO integrates with your leadership team to build and govern your security programme - popular with Bangalore's VC-backed SaaS and fintech founders.",
    items: [
      {
        text: "Security strategy development aligned to your Bangalore business growth roadmap",
      },
      {
        text: "Board and investor-level security reporting - increasingly required by Bangalore's VC-backed companies",
      },
      { text: "Vendor risk management and third-party security assessment" },
      {
        text: "Security policy and procedures development for ISO 27001, SOC 2, and DPDP Act readiness",
      },
    ],
  },
];

const complianceServices = [
  {
    title: "DPDP Act Compliance - Bangalore",
    icon: "bi:flag-fill",
    description:
      "Actively enforced. Technical safeguards assessments for organisations processing personal data of Indian citizens. Penalties up to ₹250 crore. Directly impacts Bangalore's fintech, SaaS, healthcare, and e-commerce companies. ISECURION delivers end-to-end DPDP Act compliance for Bangalore businesses.",
    badge: "INDIA MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },
  {
    title: "CERT-In Empanelled Audits - Bangalore",
    icon: "bi:patch-check-fill",
    description:
      "Incident reporting directives, empanelled audit requirements, and vulnerability disclosure compliance. CERT-In empanelment is mandatory for audits of Karnataka Government bodies, PSUs, and regulated sector entities. ISECURION is one of the few genuinely Bangalore-headquartered CERT-In empanelled security companies.",
    badge: "INDIA MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },
  {
    title: "RBI IT Framework Audit - Bangalore",
    icon: "bi:bank",
    description:
      "Master Directions on IT for banks, NBFCs, and payment system operators. Bangalore's dense BFSI corridor - Koramangala, MG Road, Outer Ring Road - operates entirely under this framework. VAPT for NBFC and security testing for payment gateways in Bangalore requires RBI-aligned methodology.",
    badge: "BFSI MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },
  {
    title: "SEBI CSCRF Audit - Bangalore",
    icon: "bi:bar-chart-fill",
    description:
      "Cybersecurity and Cyber Resilience Framework for SEBI-regulated entities - periodic penetration testing, incident reporting, and continuous monitoring mandatory for Bangalore's capital markets participants and stock brokers.",
    badge: "SEBI MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },
  {
    title: "ISO 27001 Audit & Certification - Bangalore",
    icon: "bi:award-fill",
    description:
      "International ISMS standard required by global enterprise clients of Bangalore's IT/ITeS companies. ISECURION delivers ISO 27001 gap analysis, implementation, internal audit, and ISO 27001 readiness - one of the top requested services among Bangalore's Whitefield and Electronic City IT companies.",
    badge: "INTERNATIONAL",
    badgeStyle: "bg-[#E8F0FE] text-[#003366] border-[#C5D5F0]",
  },
  {
    title: "SOC 2 Compliance - Bangalore",
    icon: "bi:clipboard-check-fill",
    description:
      "The de-facto standard for Bangalore's SaaS companies targeting North American enterprise clients. ISECURION provides end-to-end SOC 2 Type I and Type II readiness, gap analysis, and audit preparation - the most requested compliance service among Bangalore's Koramangala and Indiranagar SaaS startups.",
    badge: "SaaS / US MARKET",
    badgeStyle: "bg-[#E8F0FE] text-[#003366] border-[#C5D5F0]",
  },
  {
    title: "PCI DSS Compliance - Bangalore",
    icon: "bi:credit-card-2-front-fill",
    description:
      "Payment Card Industry Data Security Standard for Bangalore's payment gateway operators, fintech platforms, and card-processing businesses. Security testing for payment gateways in Bangalore requires PCI DSS-aligned VAPT and compliance evidence across all 12 requirements.",
    badge: "PAYMENTS",
    badgeStyle: "bg-[#E8F0FE] text-[#003366] border-[#C5D5F0]",
  },
  {
    title: "UIDAI Aadhaar Security Audit - Bangalore",
    icon: "bi:person-vcard-fill",
    description:
      "Authorized UIDAI Aadhaar security audits for AUAs, KUAs, and sub-AUAs operating in Karnataka and across India under UIDAI guidelines - a CERT-In empanelled vendor is mandatory for these audits. ISECURION is empanelled and experienced with Aadhaar compliance for Bangalore's fintech and banking clients.",
    badge: "INDIA MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },
];

type industryCardsPart = { text: string; bold?: boolean };

const industryCards: {
  title: string;
  icon: string;
  description: industryCardsPart[];
}[] = [
  {
    title: "Fintech & Payments - VAPT in Bangalore",
    icon: "bi:phone",
    description: [
      {
        text: "Bangalore is India's fintech capital. ISECURION secures payment gateways, UPI apps, lending platforms, and digital wallets - with mandatory RBI IT Framework audit, SEBI CSCRF, PCI DSS compliance, and ",
      },
      {
        text: "security testing for payment gateways in Bangalore",
        bold: true,
      },
      { text: " built in. Specialists in " },
      { text: "VAPT for NBFC", bold: true },
      { text: " clients." },
    ],
  },
  {
    title: "SaaS & Technology Platforms",
    icon: "bi:window-desktop",
    description: [
      {
        text: "Bangalore's SaaS companies face pressure from global enterprise clients demanding SOC 2 Type II and VAPT certificates. ISECURION's ",
      },
      { text: "cybersecurity for SaaS companies in Bangalore", bold: true },
      { text: " and " },
      { text: "VAPT for startups in Bangalore", bold: true },
      {
        text: " delivers both on accelerated timelines aligned to sales cycles and fundraising milestones.",
      },
    ],
  },
  {
    title: "Healthcare & HealthTech",
    icon: "bi:heart-pulse",
    description: [
      {
        text: "Bangalore's growing healthtech sector handles highly sensitive patient data under DPDP Act and international HIPAA obligations. ISECURION's ",
      },
      { text: "cybersecurity for healthcare in Bangalore", bold: true },
      {
        text: " covers healthcare APIs, EHR platforms, and medical device security with full DPDP Act compliance mapping.",
      },
    ],
  },
  {
    title: "Government & Public Sector",
    icon: "bi:building",
    description: [
      { text: "Karnataka Government, Bengaluru Police, and PSUs require " },
      {
        text: "CERT-In empanelled security companies in Bangalore",
        bold: true,
      },
      { text: " by mandate. ISECURION's " },
      { text: "cybersecurity for government in Bangalore", bold: true },
      {
        text: " has a proven track record with public sector security audits, UIDAI Aadhaar audits, and CERT-In compliance engagements.",
      },
    ],
  },
  {
    title: "IT / ITeS & Global Delivery Centers",
    icon: "bi:gear",
    description: [
      {
        text: "Bangalore's Wipro, TCS, Mphasis, Brillio, and dozens of GDCs require continuous security testing and ",
      },
      { text: "ISO 27001 certification in Bangalore", bold: true },
      {
        text: " to maintain global client contracts and pass enterprise procurement. ISECURION delivers ISO 27001 audit and VAPT on timelines that match enterprise procurement calendars.",
      },
    ],
  },
  {
    title: "AI / ML Startups",
    icon: "bi:robot",
    description: [
      {
        text: "Bangalore's rapidly growing AI startup ecosystem handles sensitive training data, proprietary models, and often processes personal data at scale - requiring DPDP Act compliance, SOC 2, and API security testing simultaneously. ISECURION's ",
      },
      { text: "VAPT for startups in Bangalore", bold: true },
      { text: " is purpose-built for this speed." },
    ],
  },
  {
    title: "E-Commerce & Consumer Tech",
    icon: "bi:cart",
    description: [
      {
        text: "Bangalore-headquartered consumer platforms operate high-volume payment and user data environments requiring PCI DSS, ",
      },
      { text: "VAPT for e-commerce in Bangalore", bold: true },
      {
        text: ", and DPDP Act-aligned security programmes. ISECURION secures the full stack - web, mobile, API, payment, and cloud.",
      },
    ],
  },
  {
    title: "Automotive & Manufacturing",
    icon: "bi:car-front",
    description: [
      {
        text: "Bangalore's Bosch, TVS, and automotive tech cluster require OT/IT security assessments, automotive cybersecurity (ISO/SAE 21434), and ",
      },
      { text: "IoT security testing in Bangalore", bold: true },
      {
        text: " for connected vehicle systems alongside standard enterprise VAPT and network penetration testing.",
      },
    ],
  },
];

const whyChooseIsecurion = [
  {
    icon: "akar-icons:location",
    heading: "Truly Headquartered in Bangalore - Not Just a Branch Office",
    description: (
      <>
        "ISECURION's primary operations, engineering team, and leadership are
        based in JP Nagar, Bengaluru. On- site VAPT engagements across
        Koramangala, Whitefield, Electronic City, Indiranagar, Hebbal, Outer
        Ring Road, and Manyata Tech Park are delivered without travel overhead
        or scheduling lag. When you search for VAPT companies near me in
        Bangalore, ISECURION is genuinely local.",
      </>
    ),
  },
  {
    icon: "andrsrxn:check-badge",
    heading:
      "CERT-In Empanelled - Mandatory for Government & Regulated Sector Audits",
    description: (
      <>
        CERT-In empanelment is a legal requirement for security audits of
        Karnataka Government bodies, PSUs, and organizations subject to RBI,
        SEBI, and UIDAI regulations. ISECURION is formally empanelled - making
        us one of the few genuinely Bangalore-headquartered{" "}
        <strong className="">
          CERT-In empanelled security companies in Bangalore
        </strong>{" "}
        qualified to conduct these mandated audits.
      </>
    ),
  },
  {
    icon: "bi:grid-3x3-gap-fill",
    heading:
      "End-to-End Coverage - VAPT, Compliance, and Managed Security Under One Roof",
    description: (
      <>
        Most Bangalore security vendors do either pentesting or compliance - not
        both. ISECURION delivers the full stack: web application penetration
        testing, mobile app penetration testing, network penetration testing,
        API security testing, cloud security assessment, red team assessment,
        IoT security testing, DevSecOps services, managed SOC services, incident
        response services, vCISO services, SOC 2, ISO 27001, DPDP Act, RBI,
        SEBI, and PCI DSS. One partner, complete coverage.
      </>
    ),
  },
  {
    icon: "bi:graph-up-arrow",
    heading:
      "Vulnytics - Real-Time Vulnerability Management Between Engagements",
    description: (
      <>
        ISECURION's proprietary Vulnytics platform gives Bangalore clients a
        live dashboard of their vulnerability posture, remediation progress,
        compliance status, and audit evidence - not just a PDF report delivered
        once a year. Continuous visibility between VAPT engagement cycles.
      </>
    ),
  },
  {
    icon: "fluent-mdl2:hour-glass",
    heading: "Transparent Scoping - Free Consultation, No Hidden Costs",
    description: (
      <>
        Bangalore's startups and enterprises cannot wait weeks to get a scoping
        discussion started. ISECURION provides free scoping consultations and a
        clear engagement proposal within 24 hours - structured to fit your
        compliance timeline, product launch, or fundraising deadline without
        compromising depth or quality.
      </>
    ),
  },
];

const vaptServiceInBangalore = [
  {
    title: "📍 Talaghattapura (HQ)",
    description:
      "ISECURION headquarters. All services available. VAPT, SOC 2, ISO 27001, DPDP Act compliance.",
  },
  {
    title: "📍 Koramangala",
    description:
      "VAPT for fintech companies and startups in Bangalore's fintech hub. RBI, SEBI, PCI DSS, SOC 2 specialists.",
  },
  {
    title: "📍 Whitefield / ITPL",
    description:
      "Cybersecurity company serving Whitefield's GDCs and enterprise IT. ISO 27001 audit and VAPT for IT/ITeS.",
  },
  {
    title: "📍 Electronic City",
    description:
      "Penetration testing for Electronic City's IT and manufacturing companies. Network VAPT and IoT security testing.",
  },
  {
    title: "📍 Outer Ring Road",
    description:
      "Security testing for Outer Ring Road tech parks - Marathahalli, Sarjapur, Bellandur corridor. Cloud and VAPT.",
  },
  {
    title: "📍 Hebbal / Manyata Tech Park",
    description:
      "VAPT for Hebbal and Manyata Tech Park's enterprise and BFSI clients. Managed SOC and incident response.",
  },
  {
    title: "📍 Indiranagar",
    description:
      "Cybersecurity company serving Indiranagar's agencies, SaaS, and media companies. SOC 2 and DPDP Act compliance.",
  },
  {
    title: "📍 MG Road / UB City",
    description:
      "VAPT and ISO 27001 audit for MG Road's banking, finance, and consulting firms. RBI and SEBI CSCRF specialists.",
  },
  {
    title: "📍 BTM Layout / HSR Layout",
    description:
      "VAPT for startups and e- commerce companies in BTM and HSR. SOC 2 Type II on accelerated timelines.",
  },
  {
    title: "📍 Yeshwanthpur / Peenya",
    description:
      "IoT security testing and OT/IT security assessments for Peenya's manufacturing and automotive companies.",
  },
];

const clients = [
  { name: "BookMyShow", featured: true },
  { name: "Bosch", featured: true },
  { name: "Bengaluru Police", featured: true },
  { name: "Karnataka Government", featured: true },
  { name: "Tracxn", featured: true },
  { name: "CloudSEK", featured: true },
  { name: "Wipro" },
  { name: "TCS" },
  { name: "Mphasis" },
  { name: "Brillio" },
  { name: "Indegene" },
  { name: "SLK" },
  { name: "Radisys" },
  { name: "TVS" },
  { name: "Shell" },
  { name: "Avanti Finance" },
  { name: "Fincare" },
  { name: "HealthPlix" },
  { name: "Indian Railways" },
  { name: "Telangana Police" },
];
const faqs = [
  {
    question: "Which is the best VAPT company in Bangalore?",
    answer:
      "ISECURION is a CERT-In empanelled VAPT company headquartered in JP Nagar, Bangalore. With 500+ VAPT engagements, ISO 27001:2022 certification, and clients including BookMyShow, Bosch, Wipro, TCS, and Bengaluru Police, ISECURION is among the top penetration testing companies in Bangalore. The key advantage of a locally headquartered, CERT-In empanelled cybersecurity company in Bangalore is on-site availability across Koramangala, Whitefield, Electronic City, Indiranagar, Hebbal, and Outer Ring Road - without travel overhead - and deep familiarity with Karnataka's regulatory and business environment.",
  },
  {
    question: "What is the difference between VAPT and Penetration Testing?",
    answer:
      "Vulnerability Assessment (VA) systematically scans and catalogues weaknesses using automated tools - it provides broad coverage. Penetration Testing (PT) manually exploits those vulnerabilities to demonstrate real-world impact - it provides depth. VAPT (Vulnerability Assessment and Penetration Testing) combines both, making it the gold standard for security assurance. Most compliance frameworks applicable to Bangalore businesses - DPDP Act, RBI IT Framework audit, SEBI CSCRF audit, ISO 27001 audit, SOC 2 compliance - require VAPT, not just VA alone. ISECURION delivers both as a unified engagement.",
  },
  {
    question: "How do I scope a VAPT engagement for my Bangalore business?",
    answer:
      "VAPT scope depends on several factors: the type and number of assets (web applications, mobile apps, APIs, networks, cloud environments), your compliance requirements (DPDP Act, RBI, SEBI CSCRF, ISO 27001, SOC 2, PCI DSS), your timeline, and the depth of testing required. ISECURION provides free scoping consultations for Bangalore clients - contact our team and receive a clear engagement proposal within 24 hours, tailored to your specific environment and regulatory obligations. No obligation.",
  },
  {
    question: "Is CERT-In empanelment required for VAPT in Bangalore?",
    answer:
      "CERT-In empanelment is mandatory for VAPT vendors serving Karnataka Government bodies, Bengaluru civic bodies, public sector units, and organizations subject to RBI, SEBI, and UIDAI regulatory frameworks. It is also increasingly required by enterprise procurement policies in private sector BFSI and healthcare companies in Bangalore. ISECURION is CERT-In empanelled - making us one of the few genuinely Bangalore-headquartered information security companies qualified for all regulated, government, and enterprise security audits in Bangalore.",
  },
  {
    question: "What VAPT services does ISECURION offer in Bangalore?",
    answer:
      "ISECURION offers the full range of VAPT and cybersecurity services in Bangalore: web application penetration testing, mobile app penetration testing, network penetration testing, API security testing, cloud security assessment, red team assessment, vulnerability assessment, IoT security testing, DevSecOps services, managed SOC services, incident response services, and vCISO services. On the compliance side: SOC 2 compliance, ISO 27001 audit, DPDP Act compliance, RBI IT Framework audit, SEBI CSCRF audit, PCI DSS compliance, and UIDAI Aadhaar security audit. All delivered from our JP Nagar headquarters with on-site availability across Bangalore.",
  },
  {
    question: "Does ISECURION offer on-site VAPT services in Bangalore?",
    answer:
      "Yes. ISECURION is headquartered in JP Nagar, Bangalore and offers on-site security engagements across all Bangalore locations - Koramangala, Whitefield, Electronic City, Indiranagar, Hebbal, Outer Ring Road, Manyata Tech Park, MG Road, BTM Layout, HSR Layout, and Yeshwanthpur. On-site work is included as standard where required (network penetration testing, physical social engineering, red team operations) without additional travel charges for Bangalore locations. When you search for VAPT companies near me in Bangalore, ISECURION is genuinely local.",
  },
  {
    question:
      "What is the DPDP Act and why should Bangalore companies get a VAPT?",
    answer:
      "The Digital Personal Data Protection (DPDP) Act 2023 is India's primary data privacy law, now in active enforcement in 2026. It requires organizations processing personal data of Indian citizens to implement technical and organizational safeguards - VAPT is a core technical safeguard requirement. Bangalore companies in fintech, SaaS, healthcare, e-commerce, and any business handling customer data face penalties up to ₹250 crore for non-compliance. ISECURION provides DPDP Act compliance assessments, technical safeguard implementation, and CERT-In incident reporting compliance - specifically tailored for Bangalore's impacted industries including fintech startups in Koramangala, SaaS companies in Whitefield, and healthcare platforms across Bengaluru.",
  },
  {
    question: "Does ISECURION offer ethical hacking services in Bangalore?",
    answer:
      "Yes. ISECURION is a leading ethical hacking company in Bangalore. Our penetration testing team simulates real-world attacker techniques - from web application exploitation and mobile app reverse engineering to network intrusion and cloud privilege escalation - to identify exploitable vulnerabilities before malicious actors do. All ethical hacking engagements in Bangalore are conducted under formal authorization and NDA, with full CERT-In empanelled credentials and OSCP/CEH certified engineers.",
  },
  {
    question:
      "Can a single ISECURION engagement cover multiple compliance frameworks?",
    answer:
      "Yes - and this is one of ISECURION's core advantages for Bangalore's multi-framework regulated companies. A single VAPT engagement can generate evidence simultaneously mapped to ISO 27001 (Annex A controls), SOC 2 (CC6 and CC7 trust criteria), DPDP Act (technical safeguards), RBI IT Framework requirements, and SEBI CSCRF. ISECURION's Vulnytics platform maintains this evidence mapping in real time, significantly reducing the total compliance overhead for Bangalore clients subject to multiple regulatory frameworks.",
  },
  {
    question:
      "Which is the best VAPT company for fintech and startups in Bangalore?",
    answer:
      "ISECURION is among the top VAPT companies for fintech companies and startups in Bangalore. We specialize in VAPT for fintech companies in Bangalore - covering RBI IT Framework audit, SEBI CSCRF audit, PCI DSS compliance, DPDP Act compliance, and security testing for payment gateways. For startups, we provide VAPT for startups in Bangalore on timelines aligned to fundraising and enterprise sales cycles, including fast-track SOC 2 Type II and ISO 27001 certification readiness. Koramangala and Outer Ring Road's fintech ecosystem is our home ground.",
  },
];

function CyberSecurityVaptServicesBangalore() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const { success, failure } = useFormRedirect();
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ mode: "onChange" });

  const submit = async (data: ContactFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }
    setLoading(true);
    try {
      const response = await cyberSecurityVaptServicesBangalore({
        ...data,
        turnstileToken,
      });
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
      {/* hero section  */}
      <section
        className="py-16 bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundimage.src})` }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 ">
          <div className="flex flex-col lg:flex-row items-start gap-10 sm:gap-15">
            {/* left side  */}
            <div className="w-full flex-1 space-y-4">
              <InsightBreadcrumb currentPage="Best VAPT & Penetration Testing Company in Bangalore" />
              <h1 className="text-[#FFFFFF]">
                Bangalore's Tech Ecosystem Is India's Largest Cyber Target. Is
                Your Business Protected?
              </h1>
              <p className="sectionDescription text-[#D1D1D1]">
                Bangalore - India's Silicon Valley - hosts over{" "}
                <span className="font-semibold text-[#FFFFFF]">
                  6,000 technology companies
                </span>
                , the highest concentration of unicorn startups in Asia, and R&D
                centres for every major global enterprise. This density makes
                Bengaluru one of the most targeted cities for ransomware, data
                theft, and supply-chain attacks on the continent. Businesses
                across Koramangala, Whitefield, Electronic City, Indiranagar,
                Hebbal, Outer Ring Road and Manyata Tech Park face escalating,
                sophisticated threats in 2026.
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION is Bangalore's own{" "}
                <span className="font-semibold text-[#FFFFFF]">
                  CERT-In empanelled cybersecurity company
                </span>{" "}
                - headquartered in Talaghattapura, Bengaluru - delivering expert
                <span className="font-semibold text-[#FFFFFF]">
                  Vulnerability Assessment & Penetration Testing (VAPT)
                </span>
                , web application penetration testing, mobile app penetration
                testing, network penetration testing, API security testing,
                cloud security assessment, red team assessment, DevSecOps
                services, managed SOC services, incident response services,
                vCISO services, and compliance audits including SOC 2, ISO
                27001, DPDP Act, RBI IT Framework, SEBI CSCRF, PCI DSS, and
                UIDAI Aadhaar security audit - to the city's SaaS, fintech,
                BFSI, healthcare, government, and enterprise clients.
              </p>
            </div>
            {/* right side  */}
            <div className="w-full flex-1 px-4 sm:px-8 py-6 rounded-3xl bg-[#202123]">
              <h3 className="text-base md:text-lg font-semibold text-[#FFFFFF]">
                Get a Free VAPT Consultation
              </h3>
              <p className="text-sm sm:text-base font-medium mt-3 text-[#D9D9D9]">
                Talk to our Bangalore security team. Response within 1 business
                day.
              </p>
              <div className="mt-4">
                <form
                  action=""
                  className="space-y-4"
                  onSubmit={handleSubmit(submit)}
                >
                  <div className="flex flex-col md:flex-row gap-3">
                    <div className="flex flex-col gap-1.5 w-full">
                      <label htmlFor="email" className="text-sm text-[#FEFEFE]">
                        Work Email <span className="text-[#E42F23]">*</span>
                      </label>

                      <input
                        id="email"
                        type="email"
                        placeholder="youremail@gmail.com"
                        {...register("email", {
                          required: "Work email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email address",
                          },
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border ${
                          errors.email ? "border-red-500" : "border-[#262D3D]"
                        }`}
                      />

                      {errors.email && (
                        <p className="text-xs font-normal text-red-500">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col gap-1.5 w-full">
                      <label htmlFor="" className="text-sm text-[#FEFEFE]">
                        Company Name <span className="text-[#E42F23]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Company name"
                        {...register("companyname", {
                          required: "Company name is required",
                          pattern: {
                            value: /^[a-zA-Z0-9\s&.,'-]+$/,
                            message: "Please enter a valid company name",
                          },
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D] ${errors.companyname ? "border border-red-500" : ""}`}
                      />
                      {errors.companyname && (
                        <p className="text-xs font-normal text-red-500">
                          {errors.companyname.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row  gap-3">
                    <div className="flex flex-col gap-1.5 w-full">
                      <label htmlFor="" className="text-sm text-[#FEFEFE]">
                        Phone / WhatsApp number{" "}
                        <span className="text-[#E42F23]">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="+91..."
                        {...register("phoneNumber", {
                          required: "Phone Number is required",
                          pattern: {
                            value: /^[0-9]+$/,
                            message: "Only numbers are allowed",
                          },
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D] ${errors.phoneNumber ? "border border-red-500" : ""}`}
                      />
                      {errors.phoneNumber && (
                        <p className="text-xs font-normal text-red-500">
                          {errors.phoneNumber.message}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col gap-1.5 w-full">
                      <label htmlFor="scope" className="text-sm text-[#FEFEFE]">
                        Select your primary need{" "}
                        <span className="text-[#E42F23]">*</span>
                      </label>

                      <select
                        id="scope"
                        name="scope"
                        {...register("need", {
                          required: "Please select your need",
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none bg-[#0A0303] border border-[#262D3D] text-[#D1D1D1] ${errors.need ? "border border-red-500" : ""}`}
                        defaultValue=""
                      >
                        <option value="">Select your need </option>
                        <option>VAPT (Web / Mobile / API / Network)</option>
                        <option>Web Application Penetration Testing</option>
                        <option>Mobile App Penetration Testing</option>
                        <option>Network Penetration Testing</option>
                        <option>API Security Testing</option>
                        <option>Cloud Security Assessment</option>
                        <option>Red Team Assessment</option>
                        <option>IoT Security Testing</option>
                        <option>DevSecOps Services</option>
                        <option>SOC 2 Compliance</option>
                        <option>ISO 27001 Audit</option>
                        <option>DPDP Act Compliance</option>
                        <option>RBI / SEBI / UIDAI Audit</option>
                        <option>PCI DSS Compliance</option>
                        <option>Managed SOC Services</option>
                        <option>Incident Response Services</option>
                        <option>vCISO Services</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 w-full">
                    <label
                      htmlFor="location"
                      className="text-sm text-[#FEFEFE]"
                    >
                      Your Bangalore area / office location{" "}
                      <span className="text-[#E42F23]">*</span>
                    </label>

                    <select
                      id="location"
                      {...register("area", {
                        required: "Please select your Bangalore area",
                      })}
                      defaultValue=""
                      className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none bg-[#0A0303] border text-[#D1D1D1] ${
                        errors.area ? "border-red-500" : "border-[#262D3D]"
                      }`}
                    >
                      <option value="">
                        Your Bangalore area / office location
                      </option>
                      <option>JP Nagar / Bannerghatta Road</option>
                      <option>Koramangala / BTM Layout</option>
                      <option>Electronic City</option>
                      <option>Whitefield / ITPL</option>
                      <option>Outer Ring Road / Marathahalli</option>
                      <option>Hebbal / Manyata Tech Park</option>
                      <option>Indiranagar / UB City</option>
                      <option>MG Road / Lavelle Road</option>
                      <option>Other Bangalore location</option>
                    </select>

                    {errors.area && (
                      <p className="text-xs text-red-500">
                        {errors.area.message}
                      </p>
                    )}
                  </div>
                  <Turnstile
                    ref={turnstileRef}
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                    onSuccess={(token) => setTurnstileToken(token)}
                    onExpire={() => setTurnstileToken("")}
                    onError={() => setTurnstileToken("")}
                  />
                  <div className="flex items-start gap-2 pt-2">
                    <input
                      id="consent"
                      type="checkbox"
                      {...register("consent", {
                        required:
                          "Please accept the Terms of Use and Privacy Policy",
                      })}
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4] ${
                        errors.consent
                          ? "outline outline-1 outline-[#EF5555]"
                          : ""
                      }`}
                    />
                    <div>
                      <label
                        htmlFor="consent"
                        className="text-[10px] leading-[10px] text-[#AEB7C7] sm:text-[11px] 2xl:text-[12px]"
                      >
                        By clicking submit below, you agree to our Terms of Use
                        and Privacy Policy. Additionally, you consent to allow
                        ISECURION Technology & Consulting Pvt. Ltd. to store and
                        process the personal information submitted above to
                        provide you the content requested.
                      </label>
                      {errors.consent && (
                        <p className="mt-1 text-[11px] text-[#EF5555]">
                          {errors.consent.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={`mt-8 flex px-10 py-4 w-full items-center justify-center rounded-[7px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    {loading ? "Submitting..." : "Get Free VAPT Consultation"}{" "}
                    {""}
                    <span className="ml-1.5 text-[18px] leading-none">
                      <Icon icon="mdi:arrow-right" />
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div className="mt-8">
            <h3 className="text-base sm:text-lg font-bold text-[#FFFFFF]">
              What This Comprehensive Guide Covers:
            </h3>
            <ul className="flex flex-col gap-2 mt-2">
              {guideCovers.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-normal leading-relaxed text-[#D1D1D1] sm:text-base"
                >
                  <Icon
                    icon="bi:check-circle-fill"
                    className="mt-1 h-4 w-4 shrink-0 text-[#A3D44A]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-5">
            <span className="text-sm font-medium text-white sm:text-base">
              Serving Bangalore locations:
            </span>

            {bangaloreLocations.map((location) => (
              <span
                key={location.name}
                className={`rounded-full border px-5 py-2 text-xs font-semibold sm:text-sm ${
                  location.isHQ
                    ? "border-[#003366] bg-[#003366] text-[#FFCC00]"
                    : "border-[#C7D6F0] bg-[#E8F0FE] text-[#0A3A7A]"
                }`}
              >
                {location.isHQ && <span aria-hidden="true">📍</span>}
                {location.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* stats  */}
      <section className="py-2 border-t border-b border-[#13304F] bg-[#08152899] mt-4">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {statsStrip.map((stat, index) => (
              <AnimatedCard delay={index * 0.15} key={stat.value}>
                <p className={`text-3xl font-medium sm:text-4xl ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="mt-2 max-w-[200px] text-xs font-normal leading-relaxed text-[#B1B2B4] sm:text-sm">
                  {stat.label}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Bangalore Businesses Face a Unique Cybersecurity Challenge in 2026  */}
      <section className="py-14 w-full">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">
                Why Bangalore Businesses Face a Unique Cybersecurity Challenge
                in 2026
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                No other Indian city carries the same combination of cyber
                threat exposure and regulatory obligation as Bangalore. The same
                qualities that make Bengaluru India's technology capital -
                scale, density, global connectivity, and data-intensive
                industries - make it the primary target for sophisticated
                cyberattacks. Whether your offices are in Koramangala,
                Whitefield, Electronic City, or Outer Ring Road, the threats are
                the same and growing.
              </p>
            </div>
          </Animation>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-10">
            {bangaloreReasons.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="flex flex-col items-center rounded-lg border border-[#DADADA0A] bg-[#060D1B] px-6 py-8 text-center"
              >
                <Icon
                  icon={item.icon}
                  className="mb-4 h-9 w-9 text-[#0D6EFD]"
                />
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg md:text-xl">
                  {item.title}
                </h3>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1] sm:text-base">
                  {item.description.map((part, i) =>
                    part.bold ? (
                      <strong key={i} className="font-bold text-[#D1D1D1]">
                        {part.text}
                      </strong>
                    ) : (
                      <span key={i}>{part.text}</span>
                    ),
                  )}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="rounded-xl border-l-4 p-5 border-[#0FEADB] bg-[#081B2A] mt-8">
              <p className="text-[#D1D1D1]">
                <span className="flex items-center gap-2 mb-2 text-[#0FEADB] ">
                  <Icon icon="ant-design:bulb-filled" />
                  The ISECURION Advantage in Bangalore:
                </span>{" "}
                Unlike national firms that treat Bangalore as one of many
                cities, ISECURION is headquartered here - in JP Nagar. Our
                security engineers are available for on-site engagements across
                Koramangala, Whitefield, Electronic City, Indiranagar, Hebbal,
                Outer Ring Road, and Manyata Tech Park with no travel overhead.
                We understand the local startup, BFSI, and enterprise landscape
                because we live and work in it.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      {/* VAPT & Cybersecurity Services ISECURION Delivers in Bangalore  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <Animation>
              <h2 className="text-[#FEFEFE]">
                VAPT & Cybersecurity Services ISECURION Delivers in Bangalore
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Every service below is delivered by ISECURION's Bangalore-based
                security engineers - OSCP, CEH, and CISM certified professionals
                with hands-on expertise across Bangalore's dominant industry
                verticals. From web application penetration testing to managed
                SOC services, we cover the full security stack.
              </p>
            </Animation>
            <Animation>
              <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
                {serviceTags.map((tag) => (
                  <li
                    key={tag.label}
                    className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#003366] to-[#0B5ED7] px-5 py-2.5 text-[13px] font-semibold text-white sm:text-base"
                  >
                    <Icon icon={tag.icon} className="h-4 w-4 shrink-0" />
                    <span>{tag.label}</span>
                  </li>
                ))}
              </ul>
            </Animation>

            <div className="flex flex-col gap-6 mt-10">
              {bangaloreServices.map((service, index) => (
                <AnimatedCard
                  key={service.title}
                  delay={index * 0.15}
                  className="rounded-2xl border-l-4 border-l-[#0B5ED7] bg-[#0E1523] p-6 sm:p-8"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <Icon
                      icon={service.icon}
                      className="h-5 w-5 shrink-0 text-[#2F6BFF]"
                    />
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mb-5 text-sm sm:text-base font-normal leading-relaxed text-[#D1D1D1]">
                    {service.intro}
                  </p>

                  <ul className="flex flex-col gap-2.5">
                    {service.items.map((item) => (
                      <li
                        key={item.label ?? item.text}
                        className="flex items-start gap-3 text-sm font-normal leading-relaxed text-[#D1D1D1]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D1D1D1]" />
                        <span>
                          {item.label && (
                            <strong className="font-semibold text-white">
                              {item.label}
                            </strong>
                          )}{" "}
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Frameworks ISECURION Covers for Bangalore Clients  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Compliance Frameworks ISECURION Covers for Bangalore Clients
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                India's regulatory landscape in 2026 is the most complex it has
                ever been. Bangalore's industries face obligations under Indian
                law, sector regulators, and international standards
                simultaneously. ISECURION covers every compliance framework
                relevant to Bangalore's businesses - from SOC 2 compliance in
                Bangalore to DPDP Act compliance, ISO 27001 audit, RBI IT
                Framework audit, and SEBI CSCRF audit.
              </p>
            </div>
          </Animation>
          <div className="flex flex-wrap justify-center gap-6 mt-10">
            {complianceServices.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="flex w-full flex-col items-center rounded-lg border border-[#D1D1D124] bg-[#060D1B] px-6 py-7 text-center sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <Icon
                  icon={item.icon}
                  className="mb-4 h-8 w-8 text-[#0D6EFD]"
                />
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </h3>
                <p className="mb-5 text-xs font-normal leading-relaxed text-[#D1D1D1] sm:text-sm">
                  {item.description}
                </p>
                <span
                  className={`mt-auto rounded border px-3 py-2 text-xs font-bold tracking-wide ${item.badgeStyle}`}
                >
                  {item.badge}
                </span>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="py-10 px-6 rounded-2xl mt-10 text-center space-y-3 bg-linear-to-r from-[#000000] to-[#29559D]">
              <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
                Explore ISECURION's Full VAPT & Compliance Service Portfolio
              </h3>
              <p className="text-[15px] font-normal text-[#D1D1D1]">
                Detailed scope, methodology, tools, and delivery process for
                every security testing and compliance audit service offered by
                ISECURION in Bangalore.
              </p>
              <Link
                href="/services/vulnerability-assessment-penetration-testing"
                className="px-3 py-3 inline-flex items-center gap-3 w-fit rounded-[10px] text-[#31435C] bg-[#FFFFFF]"
              >
                View All Services <Icon icon="akar-icons:arrow-right" />
              </Link>
            </div>
          </Animation>
        </div>
      </section>

      {/* Industries We Serve Across Bangalore's Ecosystem  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Industries We Serve Across Bangalore's Ecosystem
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION's Bangalore team has deep domain expertise across the
                city's dominant industry verticals - from fintech unicorns in
                Koramangala to government bodies in Vidhana Soudha and R&D
                centres in Whitefield. Our VAPT for fintech companies in
                Bangalore, cybersecurity for SaaS companies, and cybersecurity
                for government engagements are delivered by engineers who
                specialise in each vertical.
              </p>
            </div>
          </Animation>
          <div className="flex flex-wrap justify-center gap-6 mt-10">
            {industryCards.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="flex w-full flex-col items-center rounded-lg border border-[#DADADA17] bg-[#060D1B] px-6 py-7 text-center sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <Icon
                  icon={item.icon}
                  className="mb-4 h-7 w-7 text-[#2F6BFF]"
                />
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-xs font-normal leading-relaxed text-[#D1D1D1] sm:text-sm">
                  {item.description.map((part, i) =>
                    part.bold ? (
                      <strong key={i} className="font-semibold text-white">
                        {part.text}
                      </strong>
                    ) : (
                      <span key={i}>{part.text}</span>
                    ),
                  )}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose ISECURION as Your Bangalore Cybersecurity Partner  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">
                Why Choose ISECURION as Your Bangalore Cybersecurity Partner
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                There are dozens of companies claiming to be among the top VAPT
                companies in Bangalore. Here is what genuinely differentiates
                ISECURION as a Bangalore-based, CERT-In empanelled firm with a
                decade of local experience - and why Bangalore's most demanding
                organizations choose us.
              </p>
            </div>
          </Animation>
          <div className="mt-10 space-y-5">
            {whyChooseIsecurion.map((item, index) => (
              <AnimatedCard key={index} className="flex gap-4">
                <div className="w-[48px] h-[48px] flex items-center justify-center shrink-0 rounded-full text-[#FFFFFF] bg-[#0B5ED7]">
                  <Icon icon={item.icon} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm sm:text-base font-semibold text-[#FFFFFF]">
                    {item.heading}
                  </h3>
                  <p className="text-sm font-normal leading-[24px] text-[#D1D1D1]">
                    {item.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* VAPT & Cybersecurity Services Across All Bangalore Locations  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-3xl text-[#FEFEFE]">
              VAPT & Cybersecurity Services Across All Bangalore Locations
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              ISECURION is headquartered in Talaghattapura, Bengaluru and
              delivers on-site VAPT, penetration testing, and security services
              across every major Bangalore tech corridor and business district -
              with no additional travel charges for Bangalore-based clients.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {vaptServiceInBangalore.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.14}
                className="p-4 space-y-2 rounded-xl bg-[#00000040] border-[1.26px] border-[#E3EAF50D]"
              >
                <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="text-sm font-normal leading-[22px] text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="mt-8 bg-[#081B2A] border-l-4 rounded-[10px] border-r border-r-[#0066FF1A] border-b border-t border-t-[#0066FF1A] border-b-[#0066FF1A] border-[#0FEADB]">
              <p className="text-base font-normal p-5  text-[#D1D1D1]">
                <span className="text-[#0FEADB]">
                  Searching for "VAPT companies near me" in Bangalore?
                </span>{" "}
                <br />
                ISECURION is Bangalore's genuinely local CERT-In empanelled VAPT
                company. Headquartered in JP Nagar, our engineers cover every
                Bangalore tech corridor for on-site engagements - with response
                times that a national firm with a Bangalore "branch" simply
                cannot match.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      {/* Trusted by Bangalore's Leading  Organisations   */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Trusted by Bangalore's Leading Organisations
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION has secured organizations across every tier of
                Bangalore's ecosystem - from government bodies and enterprise
                giants to fast-growing startups and regulated financial
                institutions. When Bangalore's most demanding organizations
                searched for the best VAPT company in Bangalore, they chose
                ISECURION.
              </p>
            </div>
          </Animation>
          <Animation>
            <ul className="flex flex-wrap gap-3 mt-10">
              {clients.map((client) => (
                <li
                  key={client.name}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold sm:text-sm ${
                    client.featured
                      ? "border-[#0A3A7A] bg-[#0A3A7A] text-[#FACC15]"
                      : "border-[#C7D6F0] bg-[#E8F0FE] text-[#0A3A7A]"
                  }`}
                >
                  {client.featured && (
                    <span aria-hidden="true" className="mr-1">
                      📍
                    </span>
                  )}
                  {client.name}
                </li>
              ))}
            </ul>
          </Animation>
          <Animation>
            <div className="mt-8 bg-[#081B2A] border-l-4 rounded-[10px] border-r border-r-[#0066FF1A] border-b border-t border-t-[#0066FF1A] border-b-[#0066FF1A] border-[#0FEADB]">
              <p className="text-base font-normal p-5  text-[#D1D1D1]">
                <span className="font-semibold text-[#0FEADB]">
                  500+ VAPT Engagements Delivered Across Bangalore
                </span>{" "}
                <br />
                From securing a Koramangala Series A fintech startup's first SOC
                2 audit to protecting the complex cloud infrastructure of a
                large Karnataka NBFC in Outer Ring Road - ISECURION has
                delivered consistent, measurable security outcomes for
                Bangalore's most demanding clients across every industry
                vertical and every part of the city.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      <FAQSection
        variant="insight"
        eyebrow="FAQ'S"
        title="Frequently Asked Questions: VAPT & Cybersecurity in Bangalore"
        faqs={faqs}
      />

      <InsightCTA
        heading="Secure Your Bangalore Business with ISECURION - Bangalore's CERT-In Empanelled Cybersecurity Partner"
        paragraph="CERT-In Empanelled · ISO 27001:2022 Certified · 500+ Engagements · Headquartered in Talaghattapura, Bengaluru. Serving Koramangala · Whitefield · Electronic City · Indiranagar · Hebbal · Outer Ring Road · Manyata Tech Park and all Bangalore locations."
        buttons={[
          {
            href: "/services/vulnerability-assessment-penetration-testing",
            content: (
              <>
                Explore VAPT Services
                <Icon icon="ep:right" width={20} aria-hidden="true" />
              </>
            ),
          },
          {
            href: "/company/contact",
            content: "Get Free Consultation",
            className:
              "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
          },
        ]}
      />
    </div>
  );
}

export default CyberSecurityVaptServicesBangalore;
