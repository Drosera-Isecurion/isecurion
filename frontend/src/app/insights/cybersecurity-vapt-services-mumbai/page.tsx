"use client";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import backgroundimage from "../../../assets/insights/vaptservicesindia/backgroundimage.svg";
import { useForm } from "react-hook-form";
import { useRef, useState } from "react";
import { useFormRedirect } from "../../../lib/formRedirect";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
import { cyberSecurityVaptServicesMumbai } from "../../../services/api/contact";
import { Icon } from "@iconify/react";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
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
    "Why Mumbai and Pune businesses face unique cybersecurity challenges in 2026",
    "All major VAPT and cybersecurity services ISECURION delivers across Maharashtra",
    "Compliance frameworks - SOC 2, ISO 27001, DPDP Act, RBI, SEBI - applicable to Mumbai and Pune's key industries",
    "Answers to the most common VAPT and cybersecurity questions from Maharashtra businesses",
    "Industries served across Maharashtra's BFSI, fintech, IT/ITeS, pharma, manufacturing and government ecosystem",
    "All Mumbai and Pune locations served - BKC, Nariman Point, Andheri, Powai, Thane, Navi Mumbai, Hinjewadi, Kharadi, Wakad and more",
  ],
};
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

const mumbaiReasons: {
  title: string;
  icon: string;
  description: Part[];
}[] = [
  {
    title: "Pune - India's Second IT Hub",
    icon: "bi:laptop-fill",
    description: [
      {
        text: "Pune's Hinjewadi, Kharadi, and Wakad IT corridors house Infosys, Wipro, Cognizant, TCS, and hundreds of product companies. Global enterprise clients demand",
      },
      { text: "SOC 2 Type II , ISO 27001 certification,", bold: true },
      { text: " and annual " },
      { text: "VAPT for IT/ITeS companies in pune", bold: true },
      { text: "as procurement prerequisites." },
    ],
  },
  {
    title: "Pune - Global Pharma Capital",
    icon: "hugeicons:medicine-02",
    description: [
      {
        text: "Pune hosts Serum Institute, Cipla, Lupin, and dozens of global pharma multinationals. Pharmaceutical cybersecurity combines IT security, OT/manufacturing systems security, and GxP compliance - requiring specialist ",
      },
      { text: "VAPT for pharma companies in Pune", bold: true },
      {
        text: ", IoT security testing, and regulatory-grade reporting.",
      },
    ],
  },
  {
    title: "Mumbai - India's Financial Capital",
    icon: "ant-design:bank-outlined",
    description: [
      {
        text: "Home to RBI, BSE, NSE, and every major Indian bank's headquarters. Mumbai's BKC, Nariman Point, Fort, and Lower Parel financial district is India's most concentrated target for financial cybercrime, requiring mandatory",
      },
      { text: "VAPT for BFSI, RBI IT Framework audit", bold: true },
      { text: " and " },
      { text: "SEBI CSCRF compliance", bold: true },
      {
        text: " for every regulated entity.",
      },
    ],
  },
  {
    title: "Mumbai - Fintech & Payments Hub",
    icon: "ant-design:mobile-filled",
    description: [
      {
        text: "Mumbai's fintech ecosystem - concentrated in BKC and Andheri - includes India's largest payment gateways, neobanks, and lending platforms.  All require",
      },
      { text: "VAPT for fintech companies in Mumbai", bold: true },
      {
        text: "  and RBI IT Framework audit from CERT-In empanelled vendors as a regulatory prerequisite.",
      },
    ],
  },
  {
    title: "Pune - Automotive & Manufacturing OEMs",
    icon: "bytesize:settings",
    description: [
      {
        text: "Pune is home to Tata Motors, Bajaj Auto, Mercedes-Benz, and Volkswagen's Indian operations. Automotive cybersecurity (ISO/SAE 21434), OT/IT security, and connected vehicle system security require specialist",
      },
      {
        text: "IoT security testing and VAPT for manufacturing companies in Pune",
        bold: true,
      },
      {
        text: " and the Chakan-Ranjangaon corridor.",
      },
    ],
  },
  {
    title: "Maharashtra-Wide Regulatory Surge",
    icon: "bi:graph-up-arrow",
    description: [
      {
        text: "DPDP Act 2023, CERT-In incident reporting mandates, RBI Master Directions, and SEBI CSCRF - all are actively enforced in 2026. Maharashtra's businesses face the highest aggregate regulatory compliance burden in India. ",
      },
      { text: "DPDP Act compliance in Mumbai and Pune", bold: true },
      {
        text: " is no longer optional for any business processing customer data.",
      },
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

const mumbaiServices: {
  title: string;
  icon: string;
  intro: string;
  items: Item[];
}[] = [
  {
    title: "VAPT & Penetration Testing Services - Mumbai & Pune",
    icon: "bi:search",
    intro:
      "ISECURION combines deep manual exploitation with automated scanning to deliver actionable, compliance- ready results for Maharashtra's most regulated industries - from Mumbai's BFSI sector to Pune's pharma and IT ecosystem.",
    items: [
      {
        label: "Web Application Penetration Testing Mumbai & Pune:",
        text: " OWASP Top 10, ASVS methodology. Critical for Mumbai's banking portals, fintech apps, and Pune's SaaS and enterprise applications.",
      },
      {
        label: "Mobile App Penetration Testing Mumbai & Pune: ",
        text: "iOS & Android testing per OWASP MASVS/MSTG. Essential for Mumbai's payment and banking apps under DPDP Act and RBI mandates",
      },
      {
        label: "API Security Testing Mumbai & Pune: ",
        text: "REST, GraphQL, SOAP - OWASP API Top 10. Critical for Mumbai's fintech integrations and Pune's IT/ITeS platform APIs.",
      },
      {
        label: "Network Penetration Testing Mumbai & Pune:",
        text: "nternal and external infrastructure testing across Mumbai corporate offices, BKC data centres, and Pune IT park networks.",
      },
      {
        label: "Cloud Security Assessment Mumbai & Pune:",
        text: "AWS, Azure, GCP misconfiguration testing, IAM analysis, container security. Covering Maharashtra's cloud-first engineering and BFSI teams",
      },
      {
        label: "oT Security Testing Pune & Mumbai: ",
        text: " Device firmware, OT/IT interfaces, and backend API security for Pune's automotive, pharma, and manufacturing companies.",
      },
      {
        label: "Vulnerability Assessment Maharashtra:",
        text: "Systematic scanning and prioritisation across the full IT estate - networks, applications, endpoints, and cloud infrastructure",
      },
    ],
  },
  {
    title: "Red Team Assessment - Mumbai & Pune",
    icon: "bi:record-circle",
    intro:
      "Advanced adversary simulation for Mumbai's BFSI enterprises and Pune's technology and manufacturing companies that need to know how a sophisticated attacker would actually compromise their environment.",
    items: [
      {
        text: "APT-style attack simulation using real-world TTPs mapped to MITRE ATT&CK framework",
      },
      {
        text: "Social engineering and phishing simulation targeting Mumbai and Pune office teams",
      },
      {
        text: "Physical security testing for corporate campuses and data centre environments",
      },
      {
        text: "Purple team exercises to strengthen detection and response capabilities",
      },
      { text: "Full post-engagement debrief and board-ready risk reporting" },
    ],
  },
  {
    title: "DevSecOps Services - Pune & Mumbai",
    icon: "bi:cloud-fill",
    intro:
      "Shift-left security for Pune's product engineering teams in Hinjewadi, Kharadi, and Wakad - embedding security into CI/CD pipelines so vulnerabilities are caught at commit time, not in production.",
    items: [
      {
        text: "SAST and DAST integration into Jenkins, GitLab, GitHub Actions, and Azure DevOps",
      },
      {
        text: "Container image scanning and runtime security (Trivy, Falco, Snyk)",
      },
      {
        text: "Secret detection and exposure prevention in code repositories",
      },
      {
        text: "Developer security training tailored for Pune and Mumbai engineering teams",
      },
      {
        text: "Security gates and SLA-based remediation workflows via Vulnytics",
      },
    ],
  },

  {
    title: "Managed SOC Services - Mumbai & Pune",
    icon: "bi:display",
    intro:
      "24×7 Security Operations Centre monitoring, threat detection, and incident response for Maharashtra enterprises - without the capital expenditure of building an in-house team.",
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
    title: "Incident Response Services - Mumbai & Pune",
    icon: "bi:fire",
    intro:
      "Rapid response for active breaches, ransomware attacks, and data leak incidents affecting Mumbai and Pune businesses. CERT-In empanelled forensic investigation with on-site deployment capability across Maharashtra.",
    items: [
      {
        text: "Emergency incident triage and containment for Mumbai and Pune businesses",
      },
      {
        text: "Digital forensics with chain-of-custody evidence preservation",
      },
      { text: "Ransomware recovery strategy and negotiation support" },
      {
        text: "CERT-In mandatory incident reporting compliance (6-hour reporting window)",
      },
      { text: "Post-incident root cause analysis and hardening roadmap" },
    ],
  },
  {
    title: "vCISO Services - Mumbai & Pune",
    icon: "bi:person-vcard-fill",
    intro:
      "Virtual CISO advisory for Mumbai's BFSI firms and Pune's technology and pharma companies that need board-level security leadership without a full-time hire.",
    items: [
      {
        text: "Security strategy aligned to your Mumbai or Pune business roadmap",
      },
      {
        text: "Board and regulator-level reporting for Mumbai's listed companies and RBI-regulated entities",
      },
      { text: "Vendor risk management and third-party security assessment" },
      {
        text: "Policy and procedures development for ISO 27001, SOC 2, RBI, and DPDP Act readiness",
      },
    ],
  },
];

const complianceServices = [
  {
    title: "DPDP Act Compliance- Mumbai",
    icon: "bi:flag-fill",
    description:
      "Actively enforced in 2026. Technical safeguard assessments for organizations processing personal data of Indian citizens. Penalties up to ₹250 crore. Impacts Mumbai's BFSI, fintech, and e-commerce companies as well as Pune's IT/ITeS, pharma, and SaaS businesses. ISECURION delivers end-to-end DPDP Act compliance across Maharashtra.",
    badge: "INDIA MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },
  {
    title: "RBI IT Framework Audit- Mumbai",
    icon: "bi:patch-check-fill",
    description:
      "Master Directions on IT for banks, NBFCs, and payment system operators. Mumbai's BKC and Nariman Point financial district - with the highest concentration of RBI- regulated entities in India - requires CERT-In empanelled vendors for mandatory security audits. ISECURION is empanelled and experienced across Mumbai's banking and NBFC ecosystem.",
    badge: "BFSI MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },

  {
    title: "SEBI CSCRF Audit - Mumbai",
    icon: "bi:bar-chart-fill",
    description:
      "Cybersecurity and Cyber Resilience Framework for SEBI-regulated entities - BSE/NSE members, stockbrokers, depositories, and asset managers. Mumbai is home to India's largest concentration of SEBI- regulated entities, all requiring periodic VAPT and incident reporting from CERT-In empanelled vendors. ISECURION is qualified for all SEBI CSCRF audits.",
    badge: "SEBI MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },
  {
    title: "ISO 27001 Audit & Certification - Pune & Mumbai",
    icon: "bi:award-fill",
    description:
      "International ISMS standard required by global enterprise clients of Pune's IT/ITeS companies. ISECURION delivers ISO 27001 gap analysis, implementation, internal audit, and certification readiness - the most requested compliance service for Pune's Hinjewadi and Kharadi IT companies bidding for global contracts.",
    badge: "INTERNATIONAL",
    badgeStyle: "bg-[#E8F0FE] text-[#003366] border-[#C5D5F0]",
  },
  {
    title: "SOC 2 Compliance - Pune & Mumbai",
    icon: "bi:clipboard-check-fill",
    description:
      "The de-facto standard for Pune's SaaS companies and Mumbai's fintech platforms targeting North American enterprise clients. ISECURION provides end-to-end SOC 2 Type I and Type II readiness, gap analysis, and audit preparation - on timelines aligned to sales cycles and contract renewals.",
    badge: "SaaS / US MARKET",
    badgeStyle: "bg-[#E8F0FE] text-[#003366] border-[#C5D5F0]",
  },
  {
    title: "CERT-In Empanelled Audits - Mumbai",
    icon: "bi:credit-card-2-front-fill",
    description:
      "CERT-In empanelment is mandatory for audits of Maharashtra Government bodies, PSUs, and regulated entities under RBI, SEBI, and UIDAI. ISECURION is formally empanelled - qualifying for all government and regulated sector audits across Mumbai, Pune, Nagpur, and all Maharashtra locations.",
    badge: "INDIA MANDATORY",
    badgeStyle: "bg-[#FFF3CD] text-[#7B4F00] border-[#F0C84A]",
  },
  {
    title: "UIDAI Aadhaar Security Audit - Mumbai",
    icon: "bi:person-vcard-fill",
    description:
      "Authorized UIDAI Aadhaar security audits for AUAs, KUAs, and sub-AUAs in Maharashtra - mandatory from a CERT-In empanelled vendor. Critical for Mumbai's banking and financial services clients and Pune's digital service providers using Aadhaar- based authentication.",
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
    title: "BFSI, Banking & Capital Markets - Mumbai",
    icon: "bi:bank",
    description: [
      {
        text: "Mumbai is India's financial capital. ISECURION secures core banking systems, internet banking portals, trading platforms, and insurance systems with mandatory ",
      },
      { text: "RBI IT Framework audit, SEBI CSCRF audit,", bold: true },
      { text: " and " },
      { text: "VAPT for BFSI in Mumbai", bold: true },
      {
        text: " - covering BKC, Nariman Point, Fort, and the full BSE/NSE ecosystem.",
      },
    ],
  },
  {
    title: "Fintech & Payments - Mumbai",
    icon: "bi:phone",
    description: [
      {
        text: "Mumbai's BKC and Andheri fintech corridor houses India's largest payment gateways, UPI apps, lending platforms, and neobanks. ISECURION provides ",
      },
      { text: "VAPT for fintech companies in Mumbai", bold: true },
      {
        text: ", RBI IT Framework audit, and DPDP Act assessments for Mumbai's fintech and NBFC ecosystem.",
      },
    ],
  },
  {
    title: "IT / ITeS & SaaS - Pune",
    icon: "bi:laptop",
    description: [
      {
        text: "Pune's Hinjewadi, Kharadi, and Wakad host Infosys, Wipro, Cognizant, and hundreds of SaaS companies. ISECURION's ",
      },
      { text: "cybersecurity for IT/ITeS in Pune", bold: true },
      { text: ", " },
      { text: "SOC 2 compliance in Pune", bold: true },
      { text: ", and " },
      { text: "ISO 27001 audit in Pune", bold: true },
      {
        text: " delivers compliance evidence global enterprise clients require - on timelines aligned to contract renewals.",
      },
    ],
  },
  {
    title: "Pharma & Life Sciences - Pune",
    icon: "bi:capsule",
    description: [
      {
        text: "Serum Institute, Cipla, Lupin, and global pharma multinationals in Pune require specialist ",
      },
      { text: "VAPT for pharma companies in Pune", bold: true },
      {
        text: " - covering GxP-aligned security assessments, OT/manufacturing network security, clinical trial data protection, and DPDP Act compliance for patient data processing.",
      },
    ],
  },
  {
    title: "Automotive & Manufacturing - Pune",
    icon: "bi:car-front",
    description: [
      {
        text: "Pune's Chakan and Ranjangaon corridor hosts Tata Motors, Bajaj Auto, Mercedes-Benz, and Volkswagen. ISECURION provides automotive cybersecurity (ISO/SAE 21434), ",
      },
      { text: "IoT security testing", bold: true },
      { text: ", OT/IT security assessments, and " },
      { text: "VAPT for manufacturing companies in Pune", bold: true },
      {
        text: " - covering connected vehicle systems and industrial networks.",
      },
    ],
  },
  {
    title: "Healthcare & HealthTech - Mumbai & Pune",
    icon: "bi:heart-pulse",
    description: [
      {
        text: "Maharashtra's healthcare sector - from Mumbai's Kokilaben and Lilavati to Pune's Ruby Hall and Jehangir Hospital - handles sensitive patient data under the DPDP Act. ISECURION provides ",
      },
      { text: "cybersecurity for healthcare in Maharashtra", bold: true },
      {
        text: ", EHR security testing, healthcare API assessment, and DPDP Act compliance.",
      },
    ],
  },
  {
    title: "Government & Public Sector - Maharashtra",
    icon: "bi:buildings",
    description: [
      { text: "Maharashtra Government, BMC, MSEDCL, and state PSUs require " },
      { text: "CERT-In empanelled security companies", bold: true },
      {
        text: " by mandate. ISECURION has a proven track record with government security audits, UIDAI Aadhaar audits, and CERT-In compliance engagements across Maharashtra.",
      },
    ],
  },
  {
    title: "E-Commerce & Media - Mumbai",
    icon: "bi:cart",
    description: [
      {
        text: "Mumbai hosts BookMyShow, Nykaa, and major OTT and digital media companies handling high volumes of personal and payment data. ISECURION secures the full stack - web, mobile, API, payment, and cloud - for Mumbai's e-commerce and media platforms under DPDP Act compliance frameworks.",
      },
    ],
  },
];
const whyChooseIsecurion = [
  {
    icon: "akar-icons:location",
    heading: "Local Representative in Mumbai & Pune - National-Grade Delivery",
    description: (
      <>
        ISECURION has a dedicated local representative serving Mumbai and Pune,
        backed by a full CERT-In empanelled delivery team. This means local
        business development responsiveness combined with the depth and breadth
        of a national-grade security firm - not a small local shop with limited
        specialist capability. On-site deployment for network pentesting, red
        team operations, and incident response is available across BKC, Nariman
        Point, Andheri, Powai, Thane, Navi Mumbai, Hinjewadi, Kharadi, Wakad and
        all Maharashtra locations.
      </>
    ),
  },
  {
    icon: "andrsrxn:check-badge",
    heading:
      "CERT-In Empanelled - Required for Mumbai's BFSI Regulatory Audits",
    description: (
      <>
        CERT-In empanelment is a legal requirement for security audits of
        Maharashtra Government bodies and organizations subject to RBI, SEBI,
        and UIDAI regulations. Mumbai's BFSI sector - with mandatory RBI IT
        Framework, SEBI CSCRF, and UIDAI Aadhaar audit requirements - cannot use
        non-empanelled vendors. ISECURION is formally empanelled and experienced
        across all regulated audit types relevant to Mumbai and Pune.
      </>
    ),
  },
  {
    icon: "coolicons:users",
    heading: "Proven Track Record Including Mumbai Clients",
    description: (
      <>
        ISECURION has secured BookMyShow (Mumbai), Bosch, TCS, Wipro, Mphasis,
        Brillio, and organizations spanning India's tech, BFSI, and public
        sector landscape. 500+ VAPT engagements delivered nationally. This is
        demonstrated delivery capability, not a new market entrant making
        capability claims without evidence.
      </>
    ),
  },
  {
    icon: "bi:grid-3x3-gap-fill",
    heading:
      "End-to-End Coverage - VAPT, Compliance & Managed Security Under One Roof",
    description: (
      <>
        Most security vendors in Maharashtra focus on either pentesting or
        compliance - not both. ISECURION delivers the full stack: VAPT, web
        application penetration testing, mobile app penetration testing, network
        penetration testing, API security testing, cloud security assessment,
        red team assessment, IoT security testing, DevSecOps, managed SOC,
        incident response, vCISO, SOC 2, ISO 27001, DPDP Act, RBI, SEBI, and
        UIDAI Aadhaar - from one CERT-In empanelled partner.
      </>
    ),
  },
  {
    icon: "bi:graph-up-arrow",
    heading:
      "Vulnytics - Real-Time Vulnerability Management for Maharashtra Clients",
    description: (
      <>
        ISECURION's proprietary Vulnytics platform gives Mumbai and Pune clients
        a live dashboard of their vulnerability posture, remediation progress,
        compliance status, and audit evidence - not just a PDF report once a
        year. Multi-framework compliance mapping for RBI, SEBI CSCRF, DPDP Act,
        ISO 27001, and SOC 2 in a single continuous view.
      </>
    ),
  },
  {
    icon: "fluent-mdl2:hour-glass",
    heading:
      "24-Hour Proposal Turnaround - Aligned to Your Regulatory Deadlines",
    description: (
      <>
        Mumbai's BFSI clients and Pune's IT companies cannot wait weeks to
        initiate a scoping conversation. ISECURION provides free consultations
        and a detailed proposal within 24 hours - structured around your RBI
        audit cycle, SEBI reporting deadline, ISO 27001 surveillance audit, or
        enterprise sales timeline. Contact us at{" "}
        <a href="mailto:info@isecurion.com" className="text-[#0B5ED7]">
          info@isecurion.com
        </a>{" "}
        or{" "}
        <a href="tel:+918861201570" className="text-[#0B5ED7]">
          +91-88612-01570
        </a>
        .
      </>
    ),
  },
];
const vaptServiceInMumbai = [
  {
    title: "📍 BKC / Bandra",
    description:
      "VAPT for BFSI, fintech, and MNC headquarters in Bandra Kurla Complex. RBI, SEBI, and DPDP Act specialists.",
  },
  {
    title: "📍 Nariman Point / Fort",
    description:
      "Security audits for banks, stock brokers, and insurance companies in Nariman Point. RBI IT Framework and SEBI CSCRF audits.",
  },
  {
    title: "📍 Andheri / MIDC",
    description:
      "VAPT for Andheri's fintech, media, and IT companies. Web application pentesting, API security, and SOC 2 compliance.",
  },
  {
    title: "📍 Powai / Chandivali",
    description:
      "Cybersecurity for Powai's technology companies and IIT Bombay-linked startups. Cloud security, API testing, DevSecOps.",
  },
  {
    title: "📍 Lower Parel / Worli",
    description:
      "VAPT for Lower Parel's financial services, media, and corporate headquarters. ISO 27001 audit and red team assessment.",
  },
  {
    title: "📍 Thane",
    description:
      "Penetration testing and SOC 2 compliance for Thane's IT parks and manufacturing companies. Network and cloud security.",
  },
  {
    title: "📍 Navi Mumbai / Belapur",
    description:
      "VAPT for Navi Mumbai's BFSI, IT, and industrial companies. SEBI CSCRF audit and managed SOC services.",
  },
  {
    title: "📍 Churchgate / Marine Lines",
    description:
      "Security audits for heritage banking institutions and legal/professional services firms in south Mumbai.",
  },
];

const vaptServiceInPune = [
  {
    title: "📍 Hinjewadi IT Park",
    description:
      "VAPT and ISO 27001 audit for Hinjewadi's IT/ITeS companies. SOC 2 compliance on enterprise sales timelines.",
  },
  {
    title: "📍 Kharadi / EON IT Park",
    description:
      "Cybersecurity for Kharadi's product companies and global delivery centres. Cloud security and API penetration testing.",
  },
  {
    title: "📍 Wakad / Pimpri-Chinchwad",
    description:
      "VAPT for Wakad's IT companies and PCMC's manufacturing zone. Network pentesting and IoT security testing.",
  },
  {
    title: "📍 Viman Nagar / Kalyani Nagar",
    description:
      "Security testing for Viman Nagar's tech startups and MNC offices. DPDP Act compliance and DevSecOps services.",
  },
  {
    title: "📍 Magarpatta / Hadapsar",
    description:
      "VAPT for Magarpatta IT City's technology companies. SOC 2 Type II and ISO 27001 readiness for global clients.",
  },
  {
    title: "📍 Baner / Balewadi",
    description:
      "Cybersecurity for Baner's SaaS startups and IT companies. Web application pentesting and cloud security assessment.",
  },
  {
    title: "📍 Chakan / Ranjangaon",
    description:
      "OT/IT security and IoT testing for Chakan's automotive and manufacturing OEMs. ISO/SAE 21434 compliance.",
  },
  {
    title: "📍 Shivajinagar / Camp",
    description:
      "VAPT and ISO 27001 audit for Pune's central business district enterprises and BFSI companies.",
  },
];
const faqs = [
  {
    question: "Which is the best VAPT company in Mumbai?",
    answer:
      "ISECURION is a CERT-In empanelled VAPT company with a local representative serving Mumbai and Maharashtra, backed by a full national delivery team. With 500+ VAPT engagements, ISO 27001:2022 certification, and clients including BookMyShow (Mumbai), TCS, Wipro, and government bodies, ISECURION is among the best VAPT providers in Mumbai. Critically for Mumbai's BFSI sector, ISECURION is CERT-In empanelled - a mandatory requirement for RBI IT Framework audits, SEBI CSCRF audits, and UIDAI Aadhaar security audits that most BFSI clients in BKC and Nariman Point require.",
  },
  {
    question: "Which is the best VAPT company in Pune?",
    answer:
      "ISECURION is among the best VAPT providers in Pune for IT/ITeS, SaaS, pharma, manufacturing, and BFSI companies. With a local representative in Pune and a CERT-In empanelled delivery team, ISECURION serves Hinjewadi, Kharadi, Wakad, Viman Nagar, Magarpatta, Baner, Hadapsar, and all Pune IT corridors. For Pune's IT/ITeS companies, ISECURION provides ISO 27001 certification, SOC 2 compliance, and VAPT on timelines aligned to global enterprise contract requirements. For pharma and manufacturing, specialist IoT security testing and OT/IT security assessment capabilities are available.",
  },
  {
    question: "Is CERT-In empanelment required for VAPT in Mumbai?",
    answer:
      "Yes, for several of Mumbai's most important client categories. CERT-In empanelment is mandatory for security audits of Maharashtra Government bodies, PSUs, and organizations subject to RBI, SEBI, and UIDAI regulatory frameworks. In practice, this means banks (RBI IT Framework audit), stock brokers and asset managers (SEBI CSCRF), and any entity requiring a UIDAI Aadhaar security audit must use a CERT-In empanelled vendor. ISECURION is formally empanelled - making them one of very few cybersecurity companies serving Mumbai that are legally qualified for all regulated BFSI and government security audits in Maharashtra.",
  },
  {
    question: "What VAPT services are mandatory for banks and NBFCs in Mumbai?",
    answer:
      "For banks and NBFCs in Mumbai, the following security audits are mandatory under RBI Master Directions on IT: (1) Annual comprehensive IT security audit covering network, application, and infrastructure by a CERT-In empanelled vendor; (2) Web application penetration testing for all internet-facing applications; (3) Mobile app security testing for banking apps; (4) Network penetration testing for internal and external infrastructure; (5) Cloud security assessment for cloud-hosted systems. ISECURION delivers all of these from a single CERT-In empanelled engagement, with compliance evidence mapped across all applicable frameworks simultaneously.",
  },
  {
    question: "Does ISECURION offer on-site VAPT services in Mumbai and Pune?",
    answer:
      <>
        {"Yes. ISECURION has a local representative in Mumbai and Pune and deploys security engineers on-site for engagements requiring physical presence - including network penetration testing, red team operations with physical social engineering, and on-site incident response. On-site deployment is available across BKC, Nariman Point, Andheri, Powai, Lower Parel, Thane, Navi Mumbai, Hinjewadi, Kharadi, Wakad, Viman Nagar, Magarpatta, and all Maharashtra locations. Contact "}
        <a href="mailto:info@isecurion.com" className="text-[#0F66EA] hover:underline">info@isecurion.com</a>
        {" or "}
        <a href="tel:+918861201570" className="text-[#0F66EA] hover:underline">+91-88612-01570</a>
        {" to discuss on-site requirements."}
      </>,
  },
  {
    question:
      "What VAPT and cybersecurity services do pharma companies in Pune need?",
    answer:
      "Pharma companies in Pune face a unique combination of cybersecurity requirements: (1) DPDP Act compliance for processing patient and clinical trial data; (2) OT/IT security assessment for manufacturing and quality control systems; (3) IoT security testing for connected lab and manufacturing equipment; (4) Web application and API penetration testing for supply chain and customer-facing platforms; (5) ISO 27001 certification for global market access and enterprise procurement requirements; (6) GxP-aligned security documentation for regulatory submissions. ISECURION has specialist capability across all of these for Pune's pharma and life sciences clients, covering the full Hadapsar-Hinjewadi pharma corridor.",
  },
  {
    question:
      "What is the DPDP Act and how does it affect Mumbai and Pune businesses?",
    answer:
      "The Digital Personal Data Protection (DPDP) Act 2023 is India's primary data privacy law, actively enforced in 2026 with penalties up to ₹250 crore. Any organization processing personal data of Indian citizens must implement technical safeguards - VAPT is a core requirement. In Mumbai, this affects BFSI companies, fintech platforms, e-commerce, healthcare, and media companies. In Pune, IT/ITeS companies processing employee and customer data, pharma companies handling patient data, and manufacturing companies running digital HR and customer platforms are all directly impacted. ISECURION provides DPDP Act gap assessments, technical safeguard implementation, and CERT-In incident reporting compliance for both Mumbai and Pune businesses.",
  },
  {
    question:
      "How long does a VAPT engagement take for a Mumbai or Pune company?",
    answer:
      <>
        {"VAPT timelines depend on the scope and complexity of the engagement. A focused web application penetration test for a single application typically takes 5-10 business days including reporting. A comprehensive VAPT covering web apps, mobile apps, APIs, and network infrastructure may take 3-6 weeks. A full red team assessment for a large Mumbai enterprise can run 4-8 weeks. ISECURION provides a detailed timeline in the engagement proposal, delivered within 24 hours of the initial consultation - structured around your compliance deadline, audit cycle, or product launch timeline. Contact "}
        <a href="mailto:info@isecurion.com" className="text-[#0F66EA] hover:underline">info@isecurion.com</a>
        {" or "}
        <a href="tel:+918861201570" className="text-[#0F66EA] hover:underline">+91-88612-01570</a>
        {" to start."}
      </>,
  },
  {
    question:
      "Can a single ISECURION engagement cover RBI, SEBI CSCRF, and DPDP Act?",
    answer:
      "Yes - and this is a critical capability for Mumbai's BFSI clients that face multiple simultaneous regulatory obligations. A single VAPT engagement from ISECURION can generate compliance evidence mapped to RBI IT Framework requirements, SEBI CSCRF controls, DPDP Act technical safeguards, ISO 27001 Annex A controls, and SOC 2 trust criteria. ISECURION's Vulnytics platform maintains this multi-framework evidence mapping in real time, significantly reducing the compliance overhead for Mumbai's banks, NBFCs, and payment system operators who would otherwise need separate engagements for each framework.",
  },
  {
    question:
      "Which are the best VAPT providers in Pune for SaaS and IT/ITeS companies?",
    answer:
      <>
        {"ISECURION is among the best VAPT providers in Pune for SaaS and IT/ITeS companies, particularly those in Hinjewadi, Kharadi, Wakad, and Magarpatta targeting North American and European enterprise clients. ISECURION provides web application penetration testing, API security testing, cloud security assessment, SOC 2 Type II readiness, ISO 27001 certification support, and DPDP Act compliance - all on timelines aligned to global enterprise contract requirements and investor due diligence timelines. A single engagement from ISECURION can simultaneously address SOC 2, ISO 27001, and DPDP Act compliance for Pune's multi-framework regulated IT companies. Contact "}
        <a href="mailto:info@isecurion.com" className="text-[#0F66EA] hover:underline">info@isecurion.com</a>
        {" or call "}
        <a href="tel:+918861201570" className="text-[#0F66EA] hover:underline">+91-88612-01570</a>
        {"."}
      </>,
  },
];

function CyberSecurityVaptServicesMumbai() {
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
      const response = await cyberSecurityVaptServicesMumbai({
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
        className="w-full py-16 bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundimage.src})` }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <InsightBreadcrumb currentPage="Best VAPT & Penetration Testing Company in Mumbai & Pune" />
          <div className="flex flex-col lg:flex-row items-start mt-7 gap-13">
            <div className="flex-1 space-y-4">
              <h1 className="text-[#FFFFFF]">
                Maharashtra : India's Financial and Industrial Powerhouse - Is
                Also Its Biggest Cyber Target. Is Your Business Protected?
              </h1>
              <p className="sectionDescription text-[#D1D1D1]">
                Maharashtra is India's most economically significant state.
                Mumbai - the financial capital - hosts the Reserve Bank of
                India, BSE, NSE, India's largest banks, insurance companies, and
                the highest density of SEBI-regulated entities in the country.
                Pune - the Oxford of the East - is India's second-largest IT hub
                and the global headquarters for pharma giants, automotive OEMs,
                and manufacturing multinationals. Together, they represent a
                cybersecurity target profile unmatched by any other region
                outside of Delhi NCR and Bangalore.
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION is a CERT-In empanelled cybersecurity company with a
                local representative serving Mumbai, Pune and all Maharashtra -
                delivering expert Vulnerability Assessment & Penetration Testing
                (VAPT), web application penetration testing, mobile app
                penetration testing, network penetration testing, API security
                testing, cloud security assessment, red team assessment,
                DevSecOps services, managed SOC services, incident response
                services, vCISO services, and compliance audits including SOC 2,
                ISO 27001, DPDP Act, RBI IT Framework, SEBI CSCRF, and UIDAI
                Aadhaar security audit - to Maharashtra's BFSI, fintech,
                IT/ITeS, pharma, manufacturing, healthcare, and enterprise
                clients.
              </p>
            </div>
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
                      Your city / office location{" "}
                      <span className="text-[#E42F23]">*</span>
                    </label>

                    <select
                      id="location"
                      {...register("area", {
                        required: "Please select your city / office location",
                      })}
                      defaultValue=""
                      className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none bg-[#0A0303] border text-[#D1D1D1] ${
                        errors.area ? "border-red-500" : "border-[#262D3D]"
                      }`}
                    >
                      <option value="">Your city / office location</option>

                      <optgroup label="Mumbai">
                        <option>BKC / Bandra</option>
                        <option>Nariman Point / Fort / Churchgate</option>
                        <option>Andheri / MIDC Andheri</option>
                        <option>Powai / Chandivali</option>
                        <option>Lower Parel / Worli</option>
                        <option>Thane</option>
                        <option>Navi Mumbai / Belapur / Vashi</option>
                        <option>Other Mumbai location</option>
                      </optgroup>

                      <optgroup label="Pune">
                        <option>Hinjewadi IT Park</option>
                        <option>Kharadi / EON IT Park</option>
                        <option>Wakad / Pimpri-Chinchwad</option>
                        <option>Viman Nagar / Kalyani Nagar</option>
                        <option>Magarpatta / Hadapsar</option>
                        <option>Baner / Balewadi</option>
                        <option>Shivajinagar / Camp</option>
                        <option>Other Pune location</option>
                      </optgroup>

                      <option>Other Maharashtra location</option>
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
          <div className="mt-5">
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#FFFFFF]">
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
      {/* Why Mumbai & Pune Businesses Face a Unique Cybersecurity Challenge in 2026  */}
      <section className="py-14 w-full">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">
                Why Mumbai & Pune Businesses Face a Unique Cybersecurity
                Challenge in 2026
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                No other state in India carries the combined cybersecurity risk
                of Maharashtra. Mumbai's financial ecosystem and Pune's
                industrial and technology base create two distinct but equally
                complex threat environments - both facing the same regulatory
                enforcement wave in 2026.
              </p>
            </div>
          </Animation>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-10">
            {mumbaiReasons.map((item, index) => (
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
                  The ISECURION Advantage in Maharashtra:
                </span>{" "}
                ISECURION has a local representative in Mumbai and Pune, backed
                by a full delivery team from our Bangalore headquarters - the
                same CERT-In empanelled, ISO 27001:2022 certified team that has
                delivered 500+ VAPT engagements for India's most demanding
                organizations including BookMyShow (Mumbai), Bosch, TCS, Wipro,
                and government bodies. We combine local responsiveness with
                national-grade delivery capability across all Maharashtra
                locations.
              </p>
            </div>
          </Animation>
        </div>
      </section>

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
              {mumbaiServices.map((service, index) => (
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

      {/* Compliance Frameworks ISECURION Covers for Mumbai & Pune Clients  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Compliance Frameworks ISECURION Covers for Mumbai & Pune Clients
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Maharashtra's businesses face the most complex compliance
                landscape in India - combining RBI and SEBI mandates for
                Mumbai's financial sector with ISO 27001 and SOC 2 demands for
                Pune's IT/ITeS companies, and DPDP Act obligations across every
                industry.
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
        </div>
      </section>

      {/* Industries We Serve Across Mumbai, Pune & Maharashtra  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Industries We Serve Across Mumbai, Pune & Maharashtra
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION's security engineers have deep domain expertise across
                Maharashtra's dominant industry verticals - from Mumbai's
                capital markets and BFSI sector to Pune's pharmaceutical giants,
                automotive OEMs, and IT product companies.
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

      {/* Why Choose ISECURION as Your Mumbai & Pune Cybersecurity Partner */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">
                Why Choose ISECURION as Your Mumbai & Pune Cybersecurity Partner
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Several companies claim to be among the top VAPT companies in
                Mumbai and Pune. Here is what genuinely differentiates ISECURION
                - a CERT-In empanelled firm with a local representative in
                Maharashtra and a delivery team that has proven itself with
                India's most demanding organizations.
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

      {/* VAPT & Cybersecurity Services Across All Mumbai & Pune Locations  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-3xl text-[#FEFEFE]">
              VAPT & Cybersecurity Services Across All Mumbai & Pune Locations
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              ISECURION serves all Mumbai, Pune, and Maharashtra locations
              through a local representative and on-site deployment team - with
              no additional travel charges for standard engagements within the
              Mumbai and Pune metropolitan areas.
            </p>
          </div>
          <div className="mt-10">
            <div className="px-3 py-3 rounded-xl bg-linear-to-r from-[#003366] to-[#0B5ED7] ">
              <h3 className="text-lg sm:text-xl flex items-center gap-4 font-semibold text-[#FFFFFF]">
                <span>
                  <Icon icon="carbon:building" className="text-2xl" />
                </span>{" "}
                Mumbai Locations
              </h3>
            </div>
            <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
              {vaptServiceInMumbai.map((item, index) => (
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
          </div>
          <div className="mt-10">
            <div className="px-3 py-3 rounded-xl bg-linear-to-r from-[#003366] to-[#0B5ED7] ">
              <h3 className="text-lg sm:text-xl flex items-center gap-4 font-semibold text-[#FFFFFF]">
                <span>
                  <Icon icon="carbon:building" className="text-2xl" />
                </span>{" "}
                Pune Locations
              </h3>
            </div>
            <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
              {vaptServiceInMumbai.map((item, index) => (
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
          </div>
          <Animation>
            <div className="mt-8 bg-[#081B2A] border-l-4 rounded-[10px] border-r border-r-[#0066FF1A] border-b border-t border-t-[#0066FF1A] border-b-[#0066FF1A] border-[#0FEADB]">
              <p className="text-base font-normal p-5  text-[#D1D1D1]">
                <span className="text-[#0FEADB]">
                  Searching for "VAPT companies near me" in Mumbai or Pune?
                </span>{" "}
                <br />
                ISECURION is a CERT-In empanelled national cybersecurity firm
                with a local representative in Maharashtra. We combine the
                responsiveness of a local presence with the depth of a
                nationally proven delivery team. Contact us at{" "}
                <a
                  href="mailto:info@isecurion.com"
                  className="text-[#0F66EA] hover:underline"
                >
                  info@isecurion.com
                </a>{" "}
                or{" "}
                <a
                  href="tel:+918861201570"
                  className="text-[#0F66EA] hover:underline"
                >
                  +91-88612-01570
                </a>{" "}
                for a
                free consultation.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      <FAQSection
        variant="insight"
        eyebrow="FAQ'S"
        title="Frequently Asked Questions: VAPT & Cybersecurity in Mumbai & Pune"
        faqs={faqs}
      />

      <InsightCTA
        heading="Secure Your Mumbai or Pune Business with ISECURION - India's CERT-In Empanelled Cybersecurity Experts"
        paragraph="CERT-In Empanelled · ISO 27001:2022 Certified · 500+ Engagements · Local Representative in Mumbai & Pune.
Serving BKC · Nariman Point · Andheri · Powai · Lower Parel · Thane · Navi Mumbai · Hinjewadi · Kharadi · Wakad · Magarpatta."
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

export default CyberSecurityVaptServicesMumbai;
