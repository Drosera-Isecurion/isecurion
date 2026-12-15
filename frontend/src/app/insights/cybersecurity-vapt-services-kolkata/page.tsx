"use client";
import { useForm } from "react-hook-form";
import backgroundimage from "../../../assets/insights/vaptservicesindia/backgroundimage.svg";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { useRef, useState } from "react";
import { useFormRedirect } from "../../../lib/formRedirect";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
import { Icon } from "@iconify/react";
import { cyberSecurityVaptServicesKolkata } from "../../../services/api/contact";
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
    "Why Kolkata businesses face unique cybersecurity challenges in 2026",
    "All major VAPT and cybersecurity services ISECURION delivers in Kolkata",
    "Compliance frameworks – SOC 2, ISO 27001, DPDP Act, RBI, SEBI, PCI DSS – applicable to Kolkata's key industries",
    "Industries served across Kolkata's BFSI, IT/ITeS, manufacturing, healthcare and government ecosystem",
    "All Kolkata locations served – including Salt Lake, Sector V, Dalhousie, BBD Bagh, Rajarhat, and New Town",
    "Answers to the most common VAPT and cybersecurity questions from Kolkata businesses",
  ],
};
const kolkataLocations = [
  { name: "Sector V, Salt Lake (Office)", isHQ: true },
  { name: "Dalhousie" },
  { name: "BBD Bagh" },
  { name: "Rajarhat" },
  { name: "New Town" },
  { name: "Park Street" },
  { name: "Esplanade" },
  { name: "Howrah" },
  { name: "EM Bypass" },
  { name: "Camac Street" },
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

const kolkataReasons: {
  title: string;
  icon: string;
  description: Part[];
}[] = [
  {
    title: "India's Financial Heritage & BFSI Capital of the East",
    icon: "bi:bank",
    description: [
      {
        text: "Kolkata's Dalhousie and BBD Bagh corridor is home to the Reserve Bank of India's eastern headquarters, major PSU banks, insurance companies, and NBFCs. This dense financial infrastructure is a prime target for sophisticated cyberattacks, requiring robust ",
      },
      { text: "VAPT for BFSI", bold: true },
      { text: ", " },
      { text: "RBI IT Framework audit", bold: true },
      { text: ", and " },
      { text: "SEBI CSCRF compliance", bold: true },
      { text: "." },
    ],
  },
  {
    title: "Salt Lake Sector V - Eastern India's IT Hub",
    icon: "bi:buildings",
    description: [
      {
        text: "Sector V, Salt Lake is eastern India's premier technology corridor, housing TCS, Cognizant, Wipro, and hundreds of IT product and services companies. These organizations face global client demands for ",
      },
      { text: "ISO 27001 certification", bold: true },
      { text: ", " },
      { text: "SOC 2 compliance", bold: true },
      { text: ", and annual " },
      { text: "VAPT for IT/ITeS companies", bold: true },
      { text: " in Kolkata." },
    ],
  },
  {
    title: "Manufacturing & Industrial Digitization",
    icon: "bi:gear",
    description: [
      {
        text: "Kolkata's manufacturing belt - spanning Howrah, Dankuni, and the industrial corridor - is undergoing rapid Industry 4.0 transformation. Connected OT/IT environments, industrial IoT, and ERP systems create new attack surfaces requiring specialist ",
      },
      { text: "IoT security testing", bold: true },
      { text: " and " },
      { text: "network penetration testing in Kolkata", bold: true },
      { text: "." },
    ],
  },
  {
    title: "Cloud Adoption Accelerating Across All Sectors",
    icon: "bi:cloud-slash",
    description: [
      {
        text: "AWS, Azure, and GCP adoption is growing rapidly across Kolkata's IT, BFSI, and healthcare sectors. ",
      },
      { text: "Cloud security assessment", bold: true },
      {
        text: " - covering misconfigurations, insecure APIs, and IAM vulnerabilities - is now a core requirement for Kolkata businesses migrating to cloud infrastructure.",
      },
    ],
  },
  {
    title: "Legacy Infrastructure & Modernization Risk",
    icon: "bi:shield-exclamation",
    description: [
      {
        text: "Many of Kolkata's established BFSI and manufacturing enterprises run legacy IT systems alongside modern platforms. This hybrid environment creates significant security gaps that require comprehensive ",
      },
      { text: "vulnerability assessment", bold: true },
      { text: " and " },
      { text: "penetration testing in Kolkata", bold: true },
      { text: " to identify and remediate before attackers exploit them." },
    ],
  },
  {
    title: "Regulatory Enforcement at an All-Time High",
    icon: "bi:graph-up-arrow",
    description: [
      {
        text: "DPDP Act 2023, CERT-In incident reporting, RBI Master Directions, and SEBI CSCRF are all actively enforced in 2026. Kolkata's BFSI, healthcare, IT/ITeS, and manufacturing companies face the highest combined regulatory compliance burden in West Bengal. ",
      },
      { text: "DPDP Act compliance in Kolkata", bold: true },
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
const kolkataServices: {
  title: string;
  icon: string;
  intro: string;
  items: Item[];
}[] = [
  {
    title: "VAPT & Penetration Testing Services in Kolkata",
    icon: "bi:search",
    intro:
      "ISECURION combines deep manual exploitation with automated scanning to uncover vulnerabilities that automated tools miss – business logic flaws, IDOR, privilege escalation, chained attack paths – and delivers actionable, compliance-ready reports for all major frameworks applicable to Kolkata's regulated industries.",
    items: [
      {
        label: "Web Application Penetration Testing Kolkata:",
        text: "OWASP Top 10, ASVS methodology; SQLi, XSS, IDOR, broken auth, API vulnerabilities. Critical for Kolkata's banking portals, fintech apps, and IT/ITeS platforms.",
      },
      {
        label: "Mobile App Penetration Testing Kolkata:",
        text: "iOS & Android testing per OWASP MASVS/MSTG; essential for Kolkata's banking and insurance mobile applications under the DPDP Act.",
      },
      {
        label: "API Security Testing Kolkata:",
        text: "REST, GraphQL, SOAP – covering OWASP API Top 10. Critical for Kolkata's IT/ITeS and BFSI platforms with extensive API-driven architectures.",
      },
      {
        label: "Network Penetration Testing Kolkata:",
        text: "Internal and external infrastructure testing; firewall, switch, and server-level testing across Kolkata office networks, data centres, and banking core systems.",
      },
      {
        label: "Cloud Security Assessment Kolkata:",
        text: " AWS, Azure, GCP misconfiguration testing, IAM analysis, container security – covering Kolkata's growing cloud-native engineering and BFSI teams.",
      },
      {
        label: "IoT Security Testing Kolkata:",
        text: "Device firmware, communication protocols, and backend API security for Kolkata's manufacturing, industrial, and connected device companies.",
      },
      {
        label: "Vulnerability Assessment Kolkata:",
        text: "Systematic scanning and prioritisation across your full IT estate – networks, applications, endpoints, and cloud infrastructure.",
      },
    ],
  },
  {
    title: "Red Team Assessment – Kolkata",
    icon: "bi:record-circle",
    intro:
      "Advanced adversary simulation for Kolkata's enterprise and BFSI clients in Sector V, Dalhousie, and BBD Bagh that need to understand how a real attacker would actually compromise their environment. Goes far beyond standard VAPT.",
    items: [
      {
        text: "APT-style attack simulation using real-world TTPs mapped to MITRE ATT&CK framework",
      },
      {
        text: "Social engineering and phishing simulation targeting Kolkata office teams",
      },
      {
        text: "Physical security testing (where in scope) for Kolkata corporate campuses and bank branches",
      },
      {
        text: "Purple team exercises to test and improve detection and response capability",
      },
      { text: "Comprehensive post-engagement debrief and remediation roadmap" },
    ],
  },
  {
    title: "Cloud Security Assessment – Kolkata",
    icon: "bi:cloud-fill",
    intro:
      "Cloud adoption across Kolkata's IT/ITeS corridor in Sector V and BFSI sector is accelerating. ISECURION's cloud security assessment covers the full spectrum of cloud-native attack vectors – from misconfigured storage buckets to overprivileged IAM roles and exposed management consoles.",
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
    title: "Managed SOC Services – Kolkata",
    icon: "bi:display",
    intro:
      "24×7 Security Operations Centre monitoring, threat detection, and incident response for Kolkata enterprises – available as fully managed, in-house-assisted, or hybrid SOC models, without the capital expenditure of building an in-house team.",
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
        text: "On-site incident response available across all Kolkata locations",
      },
    ],
  },
  {
    title: "Incident Response Services – Kolkata",
    icon: "bi:fire",
    intro:
      "Rapid response for active breaches, ransomware attacks, and data leak incidents affecting Kolkata businesses. ISECURION's DFIR team provides forensic investigation, containment, eradication, and recovery – with emergency on-site availability across Kolkata.",
    items: [
      {
        text: "Emergency incident triage and containment – on-site in Kolkata within hours",
      },
      {
        text: "Digital forensics with chain-of-custody evidence preservation for regulatory investigations",
      },
      { text: "Ransomware recovery strategy and negotiation support" },
      {
        text: "CERT-In incident reporting compliance – mandatory for Indian organisations under 2023 directives",
      },
      { text: "Post-incident root cause analysis and hardening roadmap" },
    ],
  },
  {
    title: "vCISO Services – Kolkata",
    icon: "bi:person-vcard-fill",
    intro:
      "Virtual CISO advisory for Kolkata startups, mid-market companies, and BFSI firms that need executive-level security leadership without a full-time hire. ISECURION's vCISO integrates with your leadership team to build and govern your security programme.",
    items: [
      {
        text: "Security strategy development aligned to your Kolkata business growth roadmap",
      },
      {
        text: "Board and investor-level security reporting for Kolkata's regulated and listed companies",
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
    title: "DPDP Act Compliance - Kolkata",
    icon: "bi:flag-fill",
    description:
      "Actively enforced. Technical safeguard assessments for organizations processing personal data of Indian citizens. Penalties up to ₹250 crore. Directly impacts Kolkata's BFSI, IT/ITeS, healthcare, and e-commerce companies. ISECURION delivers end-to-end DPDP Act compliance for Kolkata businesses from their Sector V office.",
    badge: "INDIA MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },
  {
    title: "CERT-In Empanelled Audits - Kolkata",
    icon: "bi:patch-check-fill",
    description:
      "CERT-In empanelment is a legal requirement for security audits of West Bengal Government bodies, PSUs, and organizations subject to RBI, SEBI, and UIDAI regulations. ISECURION is formally empanelled - one of very few cybersecurity companies in Kolkata qualified to conduct these mandated government and regulatory audits.",
    badge: "INDIA MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },
  {
    title: "RBI IT Framework Audit - Kolkata",
    icon: "bi:bank",
    description:
      "Master Directions on IT for banks, NBFCs, and payment system operators. Kolkata's dense BFSI corridor - Dalhousie, BBD Bagh, and the banking district - operates entirely under this framework. VAPT for BFSI in Kolkata and security testing for payment systems requires RBI-aligned methodology and CERT-In empanelled vendors.",
    badge: "BFSI MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },
  {
    title: "SEBI CSCRF Audit - Kolkata",
    icon: "bi:bar-chart-fill",
    description:
      "Cybersecurity and Cyber Resilience Framework for SEBI-regulated entities - periodic penetration testing, incident reporting, and continuous monitoring mandatory for Kolkata's stockbrokers, depositories, and capital markets participants including BSE and NSE members operating from Kolkata.",
    badge: "SEBI MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },
  {
    title: "ISO 27001 Audit & Certification - Kolkata",
    icon: "bi:award-fill",
    description:
      "International ISMS standard required by global enterprise clients of Kolkata's IT/ITeS and SaaS companies in Sector V. ISECURION delivers ISO 27001 gap analysis, implementation, internal audit, and certification readiness - one of the most requested compliance services among Kolkata's technology companies.",
    badge: "INTERNATIONAL",
    badgeStyle: "bg-[#E8F0FE] text-[#003366] border-[#C5D5F0]",
  },
  {
    title: "SOC 2 Compliance - Kolkata",
    icon: "bi:clipboard-check-fill",
    description:
      "The de-facto standard for Kolkata's IT/ITeS and SaaS companies targeting North American enterprise clients. ISECURION provides end-to-end SOC 2 Type I and Type II readiness, gap analysis, and audit preparation for Kolkata's Sector V technology companies.",
    badge: "SaaS / US MARKET",
    badgeStyle: "bg-[#E8F0FE] text-[#003366] border-[#C5D5F0]",
  },
  {
    title: "PCI DSS Compliance - Kolkata",
    icon: "bi:credit-card-2-front-fill",
    description:
      "Payment Card Industry Data Security Standard for Kolkata's payment processors, fintech platforms, and banking card operations. Security testing for payment systems in Kolkata requires PCI DSS-aligned VAPT and compliance evidence across all 12 requirements.",
    badge: "PAYMENTS",
    badgeStyle: "bg-[#E8F0FE] text-[#003366] border-[#C5D5F0]",
  },
  {
    title: "UIDAI Aadhaar Security Audit - Kolkata",
    icon: "bi:person-vcard-fill",
    description:
      "Authorized UIDAI Aadhaar security audits for AUAs, KUAs, and sub-AUAs operating in West Bengal - a CERT-In empanelled vendor is mandatory. ISECURION is empanelled and experienced with Aadhaar compliance for Kolkata's banking and financial services clients.",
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
    title: "BFSI & Banking - Kolkata",
    icon: "bi:bank",
    description: [
      {
        text: "Kolkata's Dalhousie and BBD Bagh corridor is home to PSU banks, RBI offices, insurance companies, and NBFCs. ISECURION secures core banking systems, internet banking portals, and financial APIs with mandatory ",
      },
      { text: "RBI IT Framework audit", bold: true },
      { text: ", " },
      { text: "SEBI CSCRF audit", bold: true },
      { text: ", " },
      { text: "PCI DSS compliance", bold: true },
      { text: ", and " },
      { text: "VAPT for BFSI in Kolkata", bold: true },
      { text: "." },
    ],
  },
  {
    title: "IT / ITeS & Technology - Sector V",
    icon: "bi:laptop",
    description: [
      {
        text: "Sector V, Salt Lake is eastern India's premier IT corridor. ISECURION's ",
      },
      { text: "cybersecurity for IT/ITeS in Kolkata", bold: true },
      { text: " and " },
      { text: "ISO 27001 audit in Kolkata", bold: true },
      {
        text: " deliver the compliance evidence global enterprise clients demand - on accelerated timelines aligned to contract renewals and procurement cycles.",
      },
    ],
  },
  {
    title: "Manufacturing & Industrial",
    icon: "bi:gear",
    description: [
      {
        text: "Kolkata's Howrah, Dankuni, and Kharagpur manufacturing corridor is digitizing rapidly. ISECURION provides ",
      },
      { text: "IoT security testing in Kolkata", bold: true },
      {
        text: ", OT/IT security assessments, and network penetration testing for manufacturing enterprises adopting Industry 4.0 technologies and connected production systems.",
      },
    ],
  },
  {
    title: "Healthcare & Pharma",
    icon: "bi:heart-pulse",
    description: [
      {
        text: "Kolkata's healthcare sector - from Apollo Gleneagles to AMRI and regional hospital chains - handles highly sensitive patient data under the DPDP Act. ISECURION's ",
      },
      { text: "cybersecurity for healthcare in Kolkata", bold: true },
      {
        text: " covers healthcare APIs, EHR platforms, and medical device security with full regulatory compliance mapping.",
      },
    ],
  },
  {
    title: "Government & Public Sector - West Bengal",
    icon: "bi:buildings",
    description: [
      {
        text: "West Bengal Government, Kolkata Municipal Corporation, and public sector units require ",
      },
      {
        text: "CERT-In empanelled security companies in Kolkata",
        bold: true,
      },
      {
        text: " by mandate. ISECURION has a proven track record with government and public sector security audits, UIDAI Aadhaar audits, and CERT-In compliance engagements across West Bengal.",
      },
    ],
  },
  {
    title: "E-Commerce & Logistics",
    icon: "bi:cart",
    description: [
      {
        text: "Kolkata's strategic position as the gateway to eastern India makes it a major logistics and e-commerce hub. ISECURION secures the full stack - web, mobile, API, payment, and cloud - for Kolkata's e-commerce and logistics technology companies under PCI DSS, ",
      },
      { text: "VAPT for e-commerce in Kolkata", bold: true },
      { text: ", and DPDP Act compliance frameworks." },
    ],
  },
  {
    title: "Education & EdTech",
    icon: "bi:mortarboard-fill",
    description: [
      {
        text: "Kolkata's prestigious educational institutions and growing EdTech sector handle significant volumes of student and faculty personal data under the DPDP Act. ISECURION provides DPDP Act-aligned security assessments, web application penetration testing, and API security testing for Kolkata's education sector.",
      },
    ],
  },
  {
    title: "Ports & Trade Infrastructure",
    icon: "bi:truck",
    description: [
      {
        text: "Kolkata Port and Haldia Dock Complex form critical national infrastructure dependent on networked OT and IT systems. ISECURION's OT/IT security assessments, network penetration testing, and ",
      },
      {
        text: "critical infrastructure security services in Kolkata",
        bold: true,
      },
      {
        text: " address the unique threat profile of port and trade technology environments.",
      },
    ],
  },
];

const whyChooseIsecurion = [
  {
    icon: "akar-icons:location",
    heading: "Dedicated Kolkata Office in Sector V - Not a Distant Branch",
    description: (
      <>
        ISECURION's Kolkata team operates from Arch Square, Sector V, Salt Lake
        City - the heart of eastern India's technology corridor. On-site VAPT
        engagements across Sector V, Dalhousie, BBD Bagh, Rajarhat, New Town,
        Park Street, Howrah, and all Kolkata locations are delivered without
        travel overhead or scheduling lag. When you search for{" "}
        <em>VAPT companies near me in Kolkata</em>, ISECURION is genuinely
        local.
      </>
    ),
  },
  {
    icon: "bi:check-circle-fill",
    heading:
      "CERT-In Empanelled - Mandatory for Government & Regulated Audits in West Bengal",
    description: (
      <>
        CERT-In empanelment is a legal requirement for security audits of West
        Bengal Government bodies, PSUs, and organizations subject to RBI, SEBI,
        and UIDAI regulations. ISECURION is formally empanelled - making us one
        of very few{" "}
        <strong className="font-semibold text-white">
          CERT-In empanelled security companies in Kolkata
        </strong>{" "}
        qualified to conduct these mandated audits for government and regulated
        sector clients.
      </>
    ),
  },
  {
    icon: "bi:grid-3x3-gap-fill",
    heading:
      "End-to-End Coverage - VAPT, Compliance, and Managed Security Under One Roof",
    description: (
      <>
        Most security vendors in Kolkata do either pentesting or compliance -
        not both. ISECURION delivers the full stack: web application penetration
        testing, mobile app penetration testing, network penetration testing,
        API security testing, cloud security assessment, red team assessment,
        IoT security testing, DevSecOps, managed SOC, incident response, vCISO,
        SOC 2, ISO 27001, DPDP Act, RBI, SEBI, and PCI DSS. One partner,
        complete coverage for Kolkata businesses.
      </>
    ),
  },
  {
    icon: "bi:people-fill",
    heading:
      "500+ VAPT Engagements - Proven Delivery Across India's Most Demanding Organizations",
    description: (
      <>
        ISECURION has secured BookMyShow, Bosch, Wipro, TCS, Bengaluru Police,
        Karnataka Government, and hundreds of BFSI, IT/ITeS, healthcare, and
        manufacturing clients across India. 500+ VAPT engagements delivered.
        This is demonstrated delivery capability - not a generic capability
        claim from a new entrant.
      </>
    ),
  },
  {
    icon: "bi:graph-up-arrow",
    heading:
      "Vulnytics - Real-Time Vulnerability Management Between Engagements",
    description: (
      <>
        ISECURION's proprietary Vulnytics platform gives Kolkata clients a live
        dashboard of their vulnerability posture, remediation progress,
        compliance status, and audit evidence - not just a PDF report delivered
        once a year. Continuous visibility between VAPT engagement cycles, with
        multi-framework compliance mapping for RBI, DPDP Act, ISO 27001, and SOC
        2.
      </>
    ),
  },
  {
    icon: "fluent-mdl2:hour-glass",
    heading:
      "Transparent Scoping - Free Consultation, Proposal Within 24 Hours",
    description: (
      <>
        ISECURION provides free scoping consultations and a clear engagement
        proposal within 24 hours for Kolkata clients - structured to fit your
        compliance timeline, regulatory deadline, or audit cycle without
        compromising depth or quality. Contact our Kolkata office directly at
        sales.kol@isecurion.com or +91 98305 54255.
      </>
    ),
  },
];

const vaptServiceInKolkata = [
  {
    title: "📍 Sector V, Salt Lake (Office)",
    description:
      "ISECURION Kolkata office. All VAPT, SOC 2, ISO 27001, DPDP Act, and managed SOC services available. Eastern India's IT hub.",
  },
  {
    title: "📍 Dalhousie / BBD Bagh",
    description:
      "VAPT for banks, PSUs, and financial institutions in Kolkata's historic banking district. RBI, SEBI, PCI DSS specialists.",
  },
  {
    title: "📍 Rajarhat / New Town",
    description:
      "Cybersecurity services for Rajarhat's IT companies and new-age enterprises. Cloud security, API testing, and DevSecOps.",
  },
  {
    title: "📍 Park Street / Camac Street",
    description:
      "VAPT and ISO 27001 audit for Park Street's corporates, consulting firms, and financial services companies.",
  },
  {
    title: "📍 Esplanade / Chowringhee",
    description:
      "Security testing for Esplanade's government offices, public sector undertakings, and central business district enterprises.",
  },
  {
    title: "📍 EM Bypass / Kasba",
    description:
      "VAPT and cloud security for EM Bypass corridor's healthcare, pharma, and technology companies.",
  },
  {
    title: "📍 Howrah",
    description:
      "IoT security testing and OT/IT assessments for Howrah's manufacturing and industrial enterprises. Network penetration testing.",
  },
  {
    title: "📍 Alipore / Ballygunge",
    description:
      "Cybersecurity services for south Kolkata's corporates, NBFCs, and professional services firms. DPDP Act compliance.",
  },
  {
    title: "📍 Dunlop / Barrackpore",
    description:
      "Network VAPT and industrial security for north Kolkata's manufacturing and logistics companies.",
  },
  {
    title: "📍 Taratala / Garden Reach",
    description:
      "OT/IT security and port infrastructure cybersecurity for Kolkata's industrial and port-adjacent enterprises.",
  },
];

const faqs = [
  {
    question: "Which is the best VAPT company in Kolkata?",
    answer:
      "ISECURION is a CERT-In empanelled VAPT company with a dedicated office in Sector V, Salt Lake City, Kolkata. With 500+ VAPT engagements, ISO 27001:2022 certification, and clients across BFSI, IT/ITeS, healthcare, government and manufacturing, ISECURION is among the top penetration testing companies in Kolkata. The key advantage of a locally based, CERT-In empanelled cybersecurity company in Kolkata is on-site availability across Sector V, Dalhousie, BBD Bagh, Rajarhat, New Town, and Park Street - without travel overhead - and deep familiarity with West Bengal's regulatory and business environment.",
  },
  {
    question:
      "What is the difference between Vulnerability Assessment and Penetration Testing?",
    answer:
      "Vulnerability Assessment (VA) systematically scans and catalogues weaknesses using automated tools – it provides broad coverage. Penetration Testing (PT) manually exploits those vulnerabilities to demonstrate real-world impact – it provides depth. VAPT combines both, making it the gold standard for security assurance. Most compliance frameworks applicable to Kolkata businesses – DPDP Act, RBI IT Framework audit, SEBI CSCRF audit, ISO 27001 audit, SOC 2 compliance – require VAPT, not just VA alone. ISECURION delivers both as a unified engagement from their Kolkata office.",
  },
  {
    question:
      "Is CERT-In empanelment required for VAPT in Kolkata and West Bengal?",
    answer:
      "CERT-In empanelment is mandatory for VAPT vendors serving West Bengal Government bodies, Kolkata civic bodies, public sector units, and organizations subject to RBI, SEBI, and UIDAI regulatory frameworks. It is also increasingly required by enterprise procurement policies in private sector BFSI and healthcare companies in Kolkata. ISECURION is CERT-In empanelled - making them one of the very few cybersecurity companies with a presence in Kolkata that are qualified for all regulated, government, and enterprise security audits in West Bengal.",
  },
  {
    question:
      "Does ISECURION offer on-site VAPT and security services in Kolkata?",
    answer:
      "Yes. ISECURION has a dedicated office in Arch Square, Sector V, Salt Lake City, Kolkata and offers on-site security engagements across all Kolkata locations - Dalhousie, BBD Bagh, Rajarhat, New Town, Park Street, Esplanade, Howrah, EM Bypass, Alipore, Barrackpore, and all major business districts. On-site work is included as standard where required (network penetration testing, physical social engineering, red team operations) without additional travel charges for Kolkata-based clients. Contact the Kolkata team directly at sales.kol@isecurion.com or +91 98305 54255.",
  },
  {
    question:
      "What VAPT services does ISECURION offer for banks and BFSI companies in Kolkata?",
    answer:
      "ISECURION is a specialist VAPT provider for BFSI companies in Kolkata, offering RBI IT Framework-aligned security audits, SEBI CSCRF compliance, PCI DSS penetration testing, UIDAI Aadhaar security audits, and DPDP Act compliance assessments. ISECURION's BFSI security testing covers core banking systems, internet banking portals, mobile banking apps, payment APIs, and branch network security. All BFSI engagements in Kolkata are delivered by CERT-In empanelled engineers with specialist financial services security expertise.",
  },
  {
    question:
      "What is the DPDP Act and why should Kolkata companies get a VAPT?",
    answer:
      "The Digital Personal Data Protection (DPDP) Act 2023 is India's primary data privacy law, now in active enforcement in 2026. It requires organizations processing personal data of Indian citizens to implement technical and organizational safeguards - VAPT is a core technical safeguard requirement. Kolkata companies in BFSI, IT/ITeS, healthcare, manufacturing, e-commerce, and any business handling customer data face penalties up to ₹250 crore for non-compliance. ISECURION provides DPDP Act compliance assessments, technical safeguard implementation, and CERT-In incident reporting compliance - specifically tailored for Kolkata businesses from their Sector V office.",
  },
  {
    question: "How do I get a VAPT quote for my Kolkata business?",
    answer:
      "Contact ISECURION's Kolkata team directly at sales.kol@isecurion.com or call +91 98305 54255. You can also use the consultation form on this page. ISECURION provides free scoping consultations and a clear, detailed engagement proposal within 24 hours - covering scope, methodology, timeline, deliverables, and compliance mapping. No obligation. VAPT pricing depends on asset count, type of testing required, and compliance framework mapping needed.",
  },
  {
    question:
      "Does ISECURION offer ISO 27001 certification support in Kolkata?",
    answer:
      "Yes. ISECURION provides end-to-end ISO 27001 certification support for Kolkata businesses - from gap analysis and risk assessment through policy development, control implementation, internal audit, and certification body audit preparation. ISO 27001 certification is increasingly required by global enterprise clients of Kolkata's Sector V IT/ITeS companies, and ISECURION delivers this on timelines aligned to contract renewals and procurement deadlines. Contact the Kolkata office at sales.kol@isecurion.com for a free ISO 27001 readiness assessment.",
  },
  {
    question:
      "Can a single ISECURION engagement cover multiple compliance frameworks?",
    answer:
      "Yes. A single VAPT engagement from ISECURION can generate compliance evidence simultaneously mapped to ISO 27001 (Annex A controls), SOC 2 (CC6 and CC7 trust criteria), DPDP Act (technical safeguards), RBI IT Framework requirements, and SEBI CSCRF. ISECURION's Vulnytics platform maintains this evidence mapping in real time, significantly reducing the total compliance overhead for Kolkata clients subject to multiple regulatory frameworks - particularly relevant for Kolkata's BFSI companies that face simultaneous RBI, SEBI, DPDP Act, and PCI DSS obligations.",
  },
  {
    question:
      "Which are the best VAPT providers in Kolkata for IT/ITeS and SaaS companies?",
    answer:
      "ISECURION is among the best VAPT providers in Kolkata for IT/ITeS and SaaS companies, particularly those in Sector V, Salt Lake and Rajarhat targeting global enterprise clients. ISECURION provides comprehensive web application penetration testing, API security testing, cloud security assessment, SOC 2 Type II readiness, and ISO 27001 certification support - all from their Kolkata office. Engagements are structured to fit the sales cycle and procurement timelines of Kolkata's IT companies bidding for global contracts that require security certifications as a prerequisite.",
  },
];

function CyberSecurityVaptServicesKolkata() {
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
      const response = await cyberSecurityVaptServicesKolkata({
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
              <InsightBreadcrumb currentPage="Best VAPT & Penetration Testing Company in Kolkata" />
              <h1 className="text-[#FFFFFF]">
                Kolkata's BFSI, IT/ITeS and Enterprise Ecosystem Faces
                Escalating Cyber Threats in 2026. Is Your Business Protected?
              </h1>
              <p className="sectionDescription text-[#D1D1D1]">
                Kolkata – India's financial and cultural capital – is home to
                some of India's oldest and largest banking institutions, a
                rapidly growing IT/ITeS corridor in Salt Lake Sector V, and a
                manufacturing and logistics ecosystem that forms the backbone of
                eastern India's economy. This combination of legacy
                infrastructure, high-value financial data, and accelerating
                digital transformation makes Kolkata businesses a prime and
                growing target for ransomware, financial fraud, data theft, and
                supply-chain attacks in 2026.
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION is a{" "}
                <span className="font-bold text-[#FFFFFF]">
                  CERT-In empanelled cybersecurity company
                </span>{" "}
                with a dedicated office in Arch Square, Sector V, Salt Lake
                City, Kolkata – delivering expert{" "}
                <span className="font-bold text-[#FFFFFF]">
                  Vulnerability Assessment & Penetration Testing (VAPT)
                </span>
                , web application penetration testing, mobile app penetration
                testing, network penetration testing, API security testing,
                cloud security assessment, red team assessment, DevSecOps
                services, managed SOC services, incident response services,
                vCISO services, and compliance audits including SOC 2, ISO
                27001, DPDP Act, RBI IT Framework, SEBI CSCRF, PCI DSS, and
                UIDAI Aadhaar security audit – to Kolkata's BFSI, IT/ITeS,
                healthcare, manufacturing, government, and enterprise clients.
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
                      Your Kolkata area / office location{" "}
                      <span className="text-[#E42F23]">*</span>
                    </label>

                    <select
                      id="location"
                      {...register("area", {
                        required: "Please select your Kolkata area",
                      })}
                      defaultValue=""
                      className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none bg-[#0A0303] border text-[#D1D1D1] ${
                        errors.area ? "border-red-500" : "border-[#262D3D]"
                      }`}
                    >
                      <option value="">
                        Your Kolkata area / office location
                      </option>
                      <option>Sector V / Salt Lake</option>
                      <option>Dalhousie / BBD Bagh</option>
                      <option>Rajarhat / New Town</option>
                      <option>Park Street / Camac Street</option>
                      <option>Esplanade / Chowringhee</option>
                      <option>EM Bypass / Kasba</option>
                      <option>Howrah</option>
                      <option>Other Kolkata location</option>
                    </select>

                    {errors.area && (
                      <p className="text-xs text-red-500">
                        {errors.area.message}
                      </p>
                    )}
                  </div>
                  <div className="w-full min-w-0 overflow-hidden">
                    <div className="w-full max-w-full overflow-hidden">
                      <Turnstile
                        ref={turnstileRef}
                        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                        onSuccess={(token) => setTurnstileToken(token)}
                        onExpire={() => setTurnstileToken("")}
                        onError={() => setTurnstileToken("")}
                      />
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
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
              Serving Kolkata locations:
            </span>

            {kolkataLocations.map((location) => (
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

      {/* Why Kolkata Businesses Face a Unique Cybersecurity Challenge in 2026 */}
      <section className="py-14 w-full">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">
                Why Kolkata Businesses Face a Unique Cybersecurity Challenge in
                2026
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Kolkata's business landscape is unlike any other Indian city.
                The combination of India's most established banking
                institutions, a booming IT/ITeS corridor in Salt Lake Sector V,
                and a manufacturing and logistics sector undergoing rapid
                digitization creates a cybersecurity challenge that is both
                complex and urgent. Businesses across Dalhousie, BBD Bagh,
                Sector V, Rajarhat and New Town face threats that are growing in
                both sophistication and frequency.
              </p>
            </div>
          </Animation>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-10">
            {kolkataReasons.map((item, index) => (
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
                  The ISECURION Advantage in Kolkata
                </span>{" "}
                ISECURION has a dedicated office in Arch Square, Sector V, Salt
                Lake City – the heart of Kolkata's technology corridor. Our
                Kolkata-based security engineers are available for on-site
                engagements across Sector V, Dalhousie, BBD Bagh, Rajarhat, New
                Town, Park Street, Howrah and all Kolkata business districts
                without travel overhead. We understand the unique intersection
                of legacy financial infrastructure and modern IT that defines
                Kolkata's cybersecurity challenge.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      {/* VAPT & Cybersecurity Services ISECURION Delivers in Kolkata  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <Animation>
              <div className="space-y-4">
                <h2 className="max-w-4xl text-[#FEFEFE]">
                  VAPT & Cybersecurity Services ISECURION Delivers in Kolkata
                </h2>
                <p className="sectionDescription text-[#D1D1D1]">
                  Every service below is delivered by ISECURION's Kolkata-based
                  security engineers – OSCP, CEH, and CISM certified
                  professionals with hands-on expertise across Kolkata's
                  dominant industry verticals. From web application penetration
                  testing to managed SOC services, we cover the full security
                  stack.
                </p>
              </div>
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
              {kolkataServices.map((service, index) => (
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

      {/* Compliance Frameworks ISECURION Covers for Kolkata Clients  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Compliance Frameworks ISECURION Covers for Kolkata Clients
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Kolkata's industries face obligations under Indian law, sector
                regulators, and international standards simultaneously.
                ISECURION covers every compliance framework relevant to
                Kolkata's businesses – from SOC 2 compliance in Kolkata to DPDP
                Act compliance, ISO 27001 audit, RBI IT Framework audit, and
                SEBI CSCRF audit.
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
                ISECURION in Kolkata.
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

      {/* Industries We Serve Across Kolkata's Ecosystem  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Industries We Serve Across Kolkata's Ecosystem
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION's Kolkata team has deep domain expertise across the
                city's dominant industry verticals – from PSU banks and
                insurance companies in Dalhousie to IT product companies in
                Sector V, and from manufacturing enterprises in Howrah to
                healthcare providers across the city. Our VAPT engagements in
                Kolkata are delivered by engineers who specialise in each
                vertical.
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

      {/* Why Choose ISECURION as Your Kolkata Cybersecurity Partner  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">
                Why Choose ISECURION as Your Kolkata Cybersecurity Partner
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                There are several companies claiming to be among the top VAPT
                companies in Kolkata. Here is what genuinely differentiates
                ISECURION – a CERT-In empanelled firm with a dedicated Kolkata
                office in Sector V and a proven track record across India's most
                demanding organizations.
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
              VAPT & Cybersecurity Services Across All Kolkata Locations
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              ISECURION operates from Arch Square, Sector V, Salt Lake City,
              Kolkata and delivers on-site VAPT, penetration testing, and
              security services across every major Kolkata business district –
              with no additional travel charges for Kolkata-based clients.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {vaptServiceInKolkata.map((item, index) => (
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
                  Searching for "VAPT companies near me" in Kolkata?
                </span>{" "}
                <br />
                IECURION is Kolkata's genuinely local CERT-In empanelled VAPT
                company. Our dedicated Sector V office means our engineers cover
                every Kolkata business district for on-site engagements – with
                response times that out-of-city vendors simply cannot match.
                Contact us at{" "}
                <a
                  href="mailto:sales.kol@isecurion.com"
                  className="text-blue-600"
                >
                  sales.kol@isecurion.com
                </a>{" "}
                or{" "}
                <a href="tel:+919830554255" className="text-blue-500">
                  +91 98305 54255
                </a>
                .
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
        heading="Secure Your Kolkata Business with ISECURION – CERT-In Empanelled Cybersecurity Experts in Sector V"
        paragraph="CERT-In Empanelled · ISO 27001:2022 Certified · 500+ Engagements · Kolkata Office: Arch Square, Sector V, Salt Lake City. Serving Sector V · Dalhousie · BBD Bagh · Rajarhat · New Town · Park Street · Howrah · Esplanade and all Kolkata locations."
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

export default CyberSecurityVaptServicesKolkata;
