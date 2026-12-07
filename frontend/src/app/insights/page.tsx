import Image from "next/image";
import hero from "../../assets/casestudies/Hero.svg";
import Link from "next/link";
import { Icon } from "@iconify/react";

import mcpserver from "../../assets/insights/mcp-server-penetration-testing-india.jpg";
import penetrationtestingusa from "../../assets/insights/penetration-testing-services-usa.jpg";
import penetrationtestinguk from "../../assets/insights/penetration-testing-services-uk.jpg";
import penetrationtestinggcc from "../../assets/insights/penetration-testing-services-gcc.jpg";
import penetrationtestingaustralia from "../../assets/insights/penetration-testing-services-australia.jpg";
import mastrmcomplianceservicesinsingapore from "../../assets/insights/mas-trm-compliance-services-singapore.jpg";
import penetrationtestingservicesinsingapore from "../../assets/insights/penetration-testing-services-singapore.jpg";
import cresraccreditedforpenetrationtesting from "../../assets/insights/crest-penetration-testing.png";
import vaptcompliancekuwait from "../../assets/insights/blog-vapt-compliance-kuwait.jpg";
import phishingsimulationcompleteguide from "../../assets/insights/phishing-simulation-complete-guide.jpg";
import droseraphishing from "../../assets/insights/drosera-phishing-simulation-security-awareness-training.jpg";
import saudiarabia from "../../assets/insights/blog-vapt-compliance-saudi-arabia.jpg";
import dpdpcomplicance from "../../assets/insights/blog-dpdp-compliance-updates-2026.jpg";
import vcisousa from "../../assets/insights/blog-vciso-usa.jpg";
import vapservicesindia from "../../assets/insights/vapt-services-india.jpg";
import vaptcompaniesindia from "../../assets/insights/blog-vapt-companies-india-2025.jpg";
import sebicscrf2025 from "../../assets/insights/blog-sebi-cscrf-compliance.jpg";
import bestredteaminindia from "../../assets/insights/best-ai-red-teaming-services-india.jpg";
import mauritiusdpo from "../../assets/insights/mauritius-dpo-compliance-guide.jpg";
import certingempanelled from "../../assets/insights/blog-certin.jpg";
import certinempanelment from "../../assets/insights/cert-in-empanelment-banner.jpg";
import vcisovirtualservice from "../../assets/insights/blog-vciso-services.jpg";
import sebicscrfaudit from "../../assets/insights/sebi-cscrf-audit-banner.jpg";
import redteamassessmentservices from "../../assets/insights/red-team-assessment-guide-2025.jpg";

const insights = [
  // 1
  {
    img: mcpserver,
    datePublished: "November 18, 2026",
    title:
      "MCP Server Penetration Testing in India: Risks, Methodology, Regulation and Global Standards",
    description:
      "A practical guide for engineering, security and compliance teams on securing Model Context Protocol (MCP) servers, the privileged interfaces that let AI assistants and agents read files, query databases, call APIs and trigger workflows. Covers the main MCP risks, how an MCP server penetration test works, what Indian regulations and global standards expect, and how to prepare, from ISECURION, a CREST-accredited and CERT-In empanelled team.",
    url: "mcp-server-penetration-testing-india",
  },
  // 2
  {
    img: penetrationtestingusa,
    datePublished: "November 12, 2026",
    title:
      "Penetration Testing Services in the USA: CREST-Accredited, Human-Led and Audit-Ready",
    description:
      "CREST-accredited testing for US companies that must hand an auditor, a regulator or a customer a dated, credible report. ISECURION tests web apps, APIs, mobile apps, cloud accounts and networks, then writes findings your engineers can act on and your SOC 2 auditors, bank partners and enterprise buyers can accept.",
    url: "penetration-testing-vapt-services-usa",
  },
  // 3
  {
    img: penetrationtestinguk,
    datePublished: "November 12, 2026",
    title:
      "Penetration Testing Services in the UK: CREST-Accredited, Human-Led and AI-Assisted",
    description:
      "CREST-accredited penetration testing for UK firms that must satisfy regulators, auditors and enterprise customers. ISECURION tests web applications, APIs, mobile apps, cloud estates and networks, with hands-on testers supported by tooling and AI, and gives engineers findings they can reproduce and fix.",
    url: "/penetration-testing-vapt-services-uk",
  },
  // 4
  {
    img: penetrationtestinggcc,
    datePublished: "November 11, 2026",
    title: "Penetration Testing Services in the GCC: Scoped Country by Country",
    description:
      "CREST-accredited penetration testing for organisations in Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain and Oman, scoped one country at a time. Covers which regulator applies, whether a provider may deliver from outside the country, where test data is allowed to live, and how ISECURION tests applications, APIs, cloud and networks to the standard your regulator and customers expect.",
    url: "penetration-testing-vapt-services-gcc",
  },
  // 5
  {
    img: penetrationtestingaustralia,
    datePublished: "November 10, 2026",
    title:
      "Penetration Testing Services in Australia: CREST-Accredited, Human-Led and Regulator-Ready",
    description:
      "CREST-accredited testing for Australian organisations answering to APRA, the SOCI Act, the Privacy Act and demanding customers. ISECURION tests web applications, APIs, mobile apps, cloud estates and networks, with hands-on consultants and results written for risk, audit and engineering teams.",
    url: "penetration-testing-vapt-services-australia",
  },
  // 6
  {
    img: mastrmcomplianceservicesinsingapore,
    datePublished: "November 6, 2026",
    title:
      "MAS TRM Compliance Services in Singapore: Gap Assessment, Testing and Evidence",
    description:
      "Gap assessments, CREST-accredited penetration testing and audit-ready evidence mapped to the MAS Technology Risk Management Guidelines and Cyber Hygiene requirements. Helps banks, insurers, capital markets firms, payment institutions and fintechs in Singapore find the gaps that matter, fix them and prove it to boards, auditors and supervisors, with incident response readiness and remediation tracking.",
    url: "mas-trm-compliance-services-singapore",
  },
  // 7
  {
    img: penetrationtestingservicesinsingapore,
    datePublished: "November 5, 2026",
    title:
      "Penetration Testing Services in Singapore: CREST-Accredited VAPT for Web, API, Mobile, Cloud & Infrastructure",
    description:
      "ISECURION provides penetration testing and vulnerability assessment for fintech companies, SaaS providers, payment organisations and enterprises in Singapore. This guide covers web application, API, mobile, cloud and internal and external infrastructure testing, how manual testing is combined with automated tools, regulatory expectations including MAS TRM, PDPA and PCI DSS, and how to choose a CREST-accredited provider.",
    url: "/penetration-testing-vapt-services-singapore",
  },
  // 8
  {
    img: cresraccreditedforpenetrationtesting,
    datePublished: "October 30, 2026",
    title:
      "ISECURION Is CREST Accredited for Penetration Testing: What It Means and Why It Matters",
    description:
      "A complete guide to CREST accreditation for penetration testing – what it is, why it matters for procurement, audits and customer security reviews, and how it is recognised globally. Covers ISECURION’s expert-led approach to web application, mobile application, API, network, cloud and red team testing, how CREST complements CERT-In empanelment, common myths about accreditation, and how to verify a CREST accredited company – supporting organisations in the US, UK, Singapore, Malaysia, Japan, South Korea, Australia, New Zealand, Canada, the GCC, MENA and APAC.",
    url: "/crest-accreditation-penetration-testing",
  },
  // 9
  {
    img: phishingsimulationcompleteguide,
    datePublished: "October 15, 2026",
    title:
      "Phishing Simulation: The Complete Guide to Types of Phishing, Attacker Tactics & How to Stop Them",
    description:
      "Attackers don't break in - they get invited in. This guide covers 15 types of phishing, from spear phishing and BEC to smishing, vishing, quishing and deepfake voice fraud, walks through the step-by-step playbook attackers follow after a click, and sets out 12 practical steps to stop them. See how Drosera by ISECURION combines phishing simulation, multilingual security awareness training and an integrated LMS into one measurable human risk program.",
    url: "/phishing-simulation-complete-guide",
  },
  // 10
  {
    img: droseraphishing,
    datePublished: "September 22, 2026",
    title:
      "Drosera: Building the Human Firewall Your Organization Actually Needs",
    description:
      "Firewalls and EDR stop malware, but they can't stop an employee from clicking a convincing link. Drosera is ISECURION's phishing simulation and security awareness training platform, built to turn your workforce from your weakest link into your strongest line of defense - through realistic phishing campaigns, behavior-based analytics, and continuous, role-specific training.",
    url: "/drosera-phishing-simulation-security-awareness-training",
  },
  {
    img: dpdpcomplicance,
    datePublished: "July 15, 2026",
    title:
      "DPDP Compliance Latest Updates 2026: Scope, Deliverables & How ISECURION Helps",
    description:
      "compliance updates for 2026 – the Data Protection Board of India’s formation, the Consent Manager framework rollout, and the May 2027 enforcement deadline. Covers the full scope of DPDP compliance, required deliverables including data inventories, consent artefacts and DPIA reports, Significant Data Fiduciary obligations, and a 5-phase compliance roadmap – delivered by ISECURION’s CERT-In empanelled team, serving Bengaluru, Mumbai, Delhi NCR, Pune, Hyderabad, Chennai, Kolkata and Ahmedabad.",
    url: "/dpdp-compliance-latest-updates-2026",
  },
  // 11
  {
    img: vaptcompliancekuwait,
    datePublished: "July 14, 2026",
    title:
      "Complete Guide to VAPT, Cybersecurity Compliance & Incident Response in Kuwait 2026",
    description:
      "A comprehensive guide for Kuwait organizations on VAPT, penetration testing, cybersecurity compliance, and incident response in 2026. Covers web application penetration testing, mobile app penetration testing, network penetration testing, API security testing, cloud security assessment, OT/ICS security testing, red team assessment, and multi-framework compliance across CITRA's Data Privacy Protection Regulation (DPPR), the Cloud Computing Regulatory Framework, Kuwait's National Cybersecurity Framework and the CBK's Cyber and Operational Resilience Framework (CORF) – delivered by ISECURION’s CERT-In empanelled team, serving Kuwait City, Hawalli, Ahmadi, Farwaniya, Jahra and Mubarak Al-Kabeer.",
    url: "/cybersecurity-vapt-services-kuwait",
  },
  {
    img: saudiarabia,
    datePublished: "July 13, 2026",
    title:
      "Complete Guide to VAPT, Cybersecurity Compliance & Incident Response in Saudi Arabia 2026",
    description:
      "A comprehensive guide for Saudi Arabia organizations on VAPT, penetration testing, cybersecurity compliance, and incident response in 2026. Covers web application penetration testing, mobile app penetration testing, network penetration testing, API security testing, cloud security assessment, OT/ICS security testing, red team assessment, and multi-framework compliance across the NCA Essential Cybersecurity Controls (ECC-2:2024), NCNICC-1:2025, the SAMA Cyber Security Framework and PDPL – delivered by ISECURION’s CERT-In empanelled team, serving Riyadh, Jeddah, Dammam, Khobar, Mecca, Medina, NEOM and the wider Kingdom.",
    url: "/cybersecurity-vapt-services-saudi-arabia",
  },
  {
    img: vcisousa,
    datePublished: "July 10, 2026",
    title:
      "vCISO Services USA - Virtual CISO, VAPT & Cybersecurity Compliance Guide 2026",
    description:
      "A complete guide for US organizations on Virtual CISO (vCISO) services, VAPT, penetration testing, cybersecurity compliance, and incident response in 2026. Covers vCISO engagement models and deliverables, SEC cybersecurity disclosure rules, NYDFS 23 NYCRR Part 500, the FTC Safeguards Rule (GLBA), HIPAA, state privacy laws (CCPA/CPRA and beyond), CMMC 2.0, NIST CSF 2.0, SOC 2 and PCI DSS – delivered by ISECURION’s CERT-In empanelled team, serving fintech, healthcare, SaaS, defense contractors and private equity portfolio companies nationwide across New York, California, Texas, Florida, Massachusetts, Illinois and Washington.",
    url: "/vciso-cybersecurity-services-usa",
  },
  {
    img: bestredteaminindia,
    datePublished: "August 27, 2026",
    title:
      "Best AI Red Teaming Services in India: A Global Guide for Enterprises",
    description:
      "LLM chatbots, autonomous AI agents, and deepfake fraud have created attack paths that traditional VAPT and red teaming were never built to test. This comprehensive guide covers AI-Augmented Red Teaming, supply chain attack simulation, prompt injection testing, deepfake vishing simulation, and how enterprises across India, USA, EU, UK, GCC, Singapore, and Australia can close the AI security gap.",
    url: "/best-ai-red-teaming-services-india",
  },

  {
    img: sebicscrf2025,
    datePublished: "March 10, 2026",
    title:
      "SEBI CSCRF Framework 2025 - Complete Compliance Guide for Stock Brokers, Depositories & AMCs",
    description:
      "Everything India's capital market entities need to know about SEBI's Cybersecurity and Cyber Resilience Framework (CSCRF). This comprehensive guide covers who must comply, the five framework pillars - Identify, Protect, Detect, Respond, Recover - the annual audit process, CSCRF vs ISO 27001 vs CERT-In comparison, common compliance gaps, and how to choose a CERT-In empanelled auditor. Essential reading for stock brokers, AMCs, depositories, RTAs, KRAs, portfolio managers, and all SEBI regulated entities across India.",
    url: "/sebi-cscrf-framework-2025-compliance-guide",
  },
  {
    img: vapservicesindia,
    datePublished: "January 30, 2026",
    title:
      "CERT-IN Empanelled VAPT Company India: Comprehensive Penetration Testing Services",
    description:
      "Discover how CERT-IN empanelled VAPT services protect organizations across India. This comprehensive insight covers vulnerability assessment methodologies, penetration testing best practices, regulatory compliance (RBI, SEBI, PCI DSS), industry-specific security testing, and city-wise VAPT services from Bangalore to Mumbai, Chennai, Hyderabad, and beyond.",
    url: "/vapt-services-india",
  },
  {
    img: mauritiusdpo,
    datePublished: "August 4, 2026",
    title: "Mauritius' New DPO Regulations Change the Rules by 1 January 2027",
    description:
      "Mauritius has turned the Data Protection Act 2017's single-clause DPO requirement into a detailed, enforceable framework - one with no small-business exemption and a hard deadline. This guide covers Data Protection Office registration, the DPO Regulations 2026's in-house designation requirement, 72-hour breach notification, cross-border transfer rules, and how VAPT and compliance audits fit into a DPA 2017-aligned security program.",
    url: "/data-protection-dpo-compliance-mauritius",
  },
  {
    img: certinempanelment,
    datePublished: "October 30, 2025",
    title:
      "What Is CERT-In Empanelment and Why Choosing a CERT-In Empanelled Company Like ISECURION Matters",
    description:
      "Understand what CERT-In Empanelment means, why it’s essential for compliance and incident response, and how partnering with a CERT-In Empanelled company like ISECURION gives your organization a regulatory and security edge.",
    url: "/cert-in-empanelment",
  },
  {
    img: certingempanelled,
    datePublished: "August 19, 2025",
    title: "Why CERT-In Empanelled Security Providers Are Essential",
    description:
      "Learn why CERT-In empanelled cybersecurity companies are critical for regulatory compliance, VAPT, and enterprise security in India.",
    url: "/certin-empanelled-vapt-providers",
  },
  {
    img: vaptcompaniesindia,
    datePublished: "January 20, 2026",
    title: "Top 10 VAPT & Penetration Testing Companies in India [2025]",
    description:
      "A curated list of India’s leading VAPT firms offering manual and automated pentesting, audit support, and compliance expertise.",
    url: "/top-vapt-companies-india-2025",
  },
  {
    img: vcisovirtualservice,
    datePublished: "January 20, 2026",
    title:
      "Virtual CISO Services: Strategic Cybersecurity Leadership for Modern Organizations",
    description:
      "As cyber threats intensify and compliance requirements grow, organizations need experienced security leadership without the cost of a full-time executive. This insight explores Virtual CISO (vCISO) services, engagement models, industry use cases, regulatory alignment, and how ISECURION delivers strategic, audit-ready cybersecurity leadership.",
    url: "/virtual-ciso-services",
  },
  {
    img: sebicscrfaudit,
    datePublished: "April 23, 2026",
    title:
      "A Complete Guideline & Checklist for Choosing a CERT-In Empanelled Firm for SEBI CSCRF Audit in India",
    description:
      "A comprehensive guide for stock brokers, AMCs, depositories, portfolio managers, AIFs, RTAs, and fintech platforms on achieving SEBI Cybersecurity and Cyber Resilience Framework (CSCRF) compliance. Covers why only CERT-In empanelled auditors are accepted by SEBI, a 10-point auditor evaluation checklist, detailed compliance requirements across all five CSCRF pillars (Identify, Protect, Detect, Respond, Recover), mandatory VAPT scope, log retention requirements, SEBI breach notification obligations, and a city-by-city India context for Mumbai, Bengaluru, Delhi NCR, Hyderabad, Chennai, Pune, Ahmedabad, and Kolkata.",
    url: "/sebi-cscrf-audit-cert-in-empanelled-firm",
  },
  {
    img: redteamassessmentservices,
    datePublished: "September 23, 2025",
    title:
      "Red Team Assessment Services in 2025 - Adversary Simulation, Breach & Attack Playbook",
    description:
      "Learn about ISECURION’s Red Team Assessment services in 2025, covering adversary simulation, breach & attack testing, social engineering, cloud security assessments, and Purple Team follow-ups.",
    url: "/red-team-assessment-services-2025",
  },
];
const blogPost = [
  {
    "@type": "BlogPosting",
    headline:
      "MCP Server Penetration Testing in India: Risks, Methodology, Regulation and Global Standards",
    url: "https://isecurion.com/mcp-server-penetration-testing-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/mcp-server-penetration-testing-india.html",
    },
    image:
      "https://isecurion.com/assets/images/mcp-server-penetration-testing-india.jpg",
    datePublished: "2026-11-18",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Penetration Testing Services in the USA: CREST-Accredited, Human-Led and Audit-Ready",
    url: "https://isecurion.com/penetration-testing-vapt-services-usa.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/penetration-testing-vapt-services-usa.html",
    },
    image:
      "https://isecurion.com/assets/images/penetration-testing-services-usa.jpg",
    datePublished: "2026-11-12",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Penetration Testing Services in the UK: CREST-Accredited, Human-Led and AI-Assisted",
    url: "https://isecurion.com/penetration-testing-vapt-services-uk.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/penetration-testing-vapt-services-uk.html",
    },
    image:
      "https://isecurion.com/assets/images/penetration-testing-services-uk.jpg",
    datePublished: "2026-11-12",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Penetration Testing Services in the GCC: Scoped Country by Country",
    url: "https://isecurion.com/penetration-testing-vapt-services-gcc.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/penetration-testing-vapt-services-gcc.html",
    },
    image:
      "https://isecurion.com/assets/images/penetration-testing-services-gcc.jpg",
    datePublished: "2026-11-11",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Penetration Testing Services in Australia: CREST-Accredited, Human-Led and Regulator-Ready",
    url: "https://isecurion.com/penetration-testing-vapt-services-australia.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/penetration-testing-vapt-services-australia.html",
    },
    image:
      "https://isecurion.com/assets/images/penetration-testing-services-australia.jpg",
    datePublished: "2026-11-10",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "MAS TRM Compliance Services in Singapore: Gap Assessment, Testing and Evidence",
    url: "https://isecurion.com/mas-trm-compliance-services-singapore.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/mas-trm-compliance-services-singapore.html",
    },
    image:
      "https://isecurion.com/assets/images/mas-trm-compliance-services-singapore.jpg",
    datePublished: "2026-11-06",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Penetration Testing Services in Singapore: CREST-Accredited VAPT for Web, API, Mobile, Cloud & Infrastructure",
    url: "https://isecurion.com/penetration-testing-vapt-services-singapore.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/penetration-testing-vapt-services-singapore.html",
    },
    image:
      "https://isecurion.com/assets/images/penetration-testing-services-singapore.jpg",
    datePublished: "2026-11-05",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "ISECURION Is CREST Accredited for Penetration Testing: What It Means and Why It Matters",
    url: "https://isecurion.com/crest-accreditation-penetration-testing.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/crest-accreditation-penetration-testing.html",
    },
    image: "https://isecurion.com/assets/images/crest-penetration-testing.png",
    datePublished: "2026-10-30",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Phishing Simulation: The Complete Guide to Types of Phishing, Attacker Tactics & How to Stop Them",
    url: "https://isecurion.com/phishing-simulation-complete-guide.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/phishing-simulation-complete-guide.html",
    },
    image:
      "https://isecurion.com/assets/images/phishing-simulation-complete-guide.jpg",
    datePublished: "2026-10-15",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Drosera: Building the Human Firewall Your Organization Actually Needs",
    url: "https://isecurion.com/drosera-phishing-simulation-security-awareness-training.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/drosera-phishing-simulation-security-awareness-training.html",
    },
    image:
      "https://isecurion.com/assets/images/drosera-phishing-simulation-security-awareness-training.jpg",
    datePublished: "2026-09-22",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Best AI Red Teaming Services in India: A Global Guide for Enterprises",
    url: "https://isecurion.com/best-ai-red-teaming-services-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/best-ai-red-teaming-services-india.html",
    },
    image:
      "https://isecurion.com/assets/images/best-ai-red-teaming-services-india.jpg",
    datePublished: "2026-08-27",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Mauritius' New DPO Regulations Change the Rules by 1 January 2027",
    url: "https://isecurion.com/data-protection-dpo-compliance-mauritius.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/data-protection-dpo-compliance-mauritius.html",
    },
    image:
      "https://isecurion.com/assets/images/mauritius-dpo-compliance-guide.jpg",
    datePublished: "2026-08-04",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "DPDP Compliance Latest Updates 2026: Scope, Deliverables & How ISECURION Helps",
    url: "https://isecurion.com/dpdp-compliance-latest-updates-2026.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/dpdp-compliance-latest-updates-2026.html",
    },
    image:
      "https://isecurion.com/assets/images/blog-dpdp-compliance-updates-2026.jpg",
    datePublished: "2026-07-15",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Complete Guide to VAPT, Cybersecurity Compliance & Incident Response in Kuwait 2026",
    url: "https://isecurion.com/cybersecurity-vapt-services-kuwait.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/cybersecurity-vapt-services-kuwait.html",
    },
    image:
      "https://isecurion.com/assets/images/blog-vapt-compliance-kuwait.jpg",
    datePublished: "2026-07-14",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Complete Guide to VAPT, Cybersecurity Compliance & Incident Response in Saudi Arabia 2026",
    url: "https://isecurion.com/cybersecurity-vapt-services-saudi-arabia.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/cybersecurity-vapt-services-saudi-arabia.html",
    },
    image:
      "https://isecurion.com/assets/images/blog-vapt-compliance-saudi-arabia.jpg",
    datePublished: "2026-07-13",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "vCISO Services USA - Virtual CISO, VAPT & Cybersecurity Compliance Guide 2026",
    url: "https://isecurion.com/vciso-cybersecurity-services-usa.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/vciso-cybersecurity-services-usa.html",
    },
    image: "https://isecurion.com/assets/images/blog-vciso-usa.jpg",
    datePublished: "2026-07-10",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Best VAPT & Cybersecurity Compliance Company in Qatar - NIA Policy, QCB & PDPPL Compliance",
    url: "https://isecurion.com/cybersecurity-vapt-services-qatar.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/cybersecurity-vapt-services-qatar.html",
    },
    image: "https://isecurion.com/assets/images/blog-vapt-qatar.jpg",
    datePublished: "2026-07-08",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Complete Guide to VAPT, Cybersecurity Compliance & Incident Response in the UAE 2026",
    url: "https://isecurion.com/vapt-cybersecurity-compliance-uae.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/vapt-cybersecurity-compliance-uae.html",
    },
    image: "https://isecurion.com/assets/images/blog-vapt-compliance-uae.jpg",
    datePublished: "2026-07-07",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Best VAPT & Penetration Testing Company in Ahmedabad - CERT-In Empanelled Cybersecurity & SOC 2 Compliance",
    url: "https://isecurion.com/cybersecurity-vapt-services-ahmedabad.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/cybersecurity-vapt-services-ahmedabad.html",
    },
    image: "https://isecurion.com/assets/images/blog-vapt-ahmedabad.jpg",
    datePublished: "2026-06-26",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Best VAPT & Penetration Testing Company in Noida - CERT-In Empanelled Cybersecurity & SOC 2 Compliance",
    url: "https://isecurion.com/cybersecurity-vapt-services-noida.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/cybersecurity-vapt-services-noida.html",
    },
    image: "https://isecurion.com/assets/images/blog-vapt-noida.jpg",
    datePublished: "2026-06-26",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Best VAPT & Penetration Testing Company in Mumbai & Pune - CERT-In Empanelled Cybersecurity Services",
    url: "https://isecurion.com/cybersecurity-vapt-services-mumbai.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/cybersecurity-vapt-services-mumbai.html",
    },
    image: "https://isecurion.com/assets/images/blog-vapt-mumbai-pune.jpg",
    datePublished: "2026-06-25",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Best VAPT & Penetration Testing Company in Kolkata - CERT-In Empanelled Cybersecurity Services",
    url: "https://isecurion.com/cybersecurity-vapt-services-kolkata.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/cybersecurity-vapt-services-kolkata.html",
    },
    image: "https://isecurion.com/assets/images/blog-vapt-kolkata.jpg",
    datePublished: "2026-06-24",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Best VAPT & Penetration Testing Company in Bangalore - CERT-In Empanelled Cybersecurity Services",
    url: "https://isecurion.com/cybersecurity-vapt-services-bangalore.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/cybersecurity-vapt-services-bangalore.html",
    },
    image: "https://isecurion.com/assets/images/blog-vapt-bangalore.jpg",
    datePublished: "2026-06-15",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Complete Guide: What to Do After a Cyber Attack or Data Breach - Incident Response, DFIR, Regulatory Reporting & Post-Breach Hardening",
    url: "https://isecurion.com/cyber-attack-breach-response-guide.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/cyber-attack-breach-response-guide.html",
    },
    image: "https://isecurion.com/assets/images/blog-breach-response-guide.jpg",
    datePublished: "2026-05-29",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Why MSSP Is Critical for Businesses in 2026 - and How ISECURION Can Help",
    url: "https://isecurion.com/why-mssp-is-important-2026.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/why-mssp-is-important-2026.html",
    },
    image:
      "https://isecurion.com/assets/images/blog-mssp-why-important-2026.jpg",
    datePublished: "2026-05-27",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "ABDM WASA Testing: Complete Guide to Web Application Security Assessment for Digital Health Apps - HIPs, HIUs, EHR Vendors & Health Locker Providers",
    url: "https://isecurion.com/abdm-wasa-testing-complete-guide.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/abdm-wasa-testing-complete-guide.html",
    },
    image: "https://isecurion.com/assets/images/blog-abdm-m1-wasa-testing.jpg",
    datePublished: "2026-05-19",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "SEBI Advisory on AI Vulnerability Detection Tools (Like Mythos) - Complete Guide for All Regulated Entities",
    url: "https://isecurion.com/sebi-ai-vulnerability-advisory-mythos-2026.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/sebi-ai-vulnerability-advisory-mythos-2026.html",
    },
    image:
      "https://isecurion.com/assets/images/sebi-ai-vulnerability-advisory-mythos.jpg",
    datePublished: "2026-05-07",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "DFIR Case Studies India: Ransomware, Data Breach & Business Email Compromise - Real-World Incident Response",
    url: "https://isecurion.com/dfir-case-studies-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/dfir-case-studies-india.html",
    },
    image: "https://isecurion.com/assets/images/dfir-case-studies-india.jpg",
    datePublished: "2026-05-05",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Market SOC (MSOC) & SEBI CSCRF Compliance: End-to-End Cybersecurity Guide for Stock Brokers, Depositories, AMCs & Market Intermediaries",
    url: "https://isecurion.com/market-soc-sebi.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/market-soc-sebi.html",
    },
    image: "https://isecurion.com/assets/images/blog-market-soc-sebi.jpg",
    datePublished: "2026-05-04",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "A Complete Guideline & Checklist for Choosing a CERT-In Empanelled Firm for SEBI CSCRF Audit in India",
    url: "https://isecurion.com/sebi-cscrf-audit-cert-in-empanelled-firm.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/sebi-cscrf-audit-cert-in-empanelled-firm.html",
    },
    image: "https://isecurion.com/assets/images/sebi-cscrf-audit-banner.jpg",
    datePublished: "2026-04-23",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Cybersecurity Resilience for Autonomous Maritime Systems (MASS): IMO MSC.428(98), IACS UR E26 & E27, ISM Code & SOLAS : Complete Guide for Indian Shipping",
    url: "https://isecurion.com/maritime-cybersecurity-mass-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/maritime-cybersecurity-mass-india.html",
    },
    image:
      "https://isecurion.com/assets/images/blog-maritime-cybersecurity.jpg",
    datePublished: "2026-03-17",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "How Automotive Companies in India Can Achieve Cybersecurity Compliance (ISO 21434, AIS 189, AIS 190, TISAX, R155 & R156)",
    url: "https://isecurion.com/automotive-cybersecurity-compliance-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/automotive-cybersecurity-compliance-india.html",
    },
    image:
      "https://isecurion.com/assets/images/blog-automotive-cybersecurity.jpg",
    datePublished: "2026-03-16",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "IoT Penetration Testing Services in India : Secure Connected Devices with ISECURION",
    url: "https://isecurion.com/iot-penetration-testing-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/iot-penetration-testing-india.html",
    },
    image: "https://isecurion.com/assets/images/blog-iot-pentest.jpg",
    datePublished: "2026-03-12",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "SEBI CSCRF Framework 2025 - Complete Compliance Guide for Stock Brokers, Depositories & AMCs",
    url: "https://isecurion.com/sebi-cscrf-framework-2025-compliance-guide.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/sebi-cscrf-framework-2025-compliance-guide.html",
    },
    image: "https://isecurion.com/assets/images/blog-sebi-cscrf-compliance.jpg",
    datePublished: "2026-03-10",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Top 10 VAPT & Penetration Testing Companies in India [2026]: Best Cybersecurity Firms for Vulnerability Assessment & Compliance",
    url: "https://isecurion.com/top-vapt-companies-india-2026.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/top-vapt-companies-india-2026.html",
    },
    image: "https://isecurion.com/assets/images/blog-top10-vapt-india.jpg",
    datePublished: "2026-02-19",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "VAPT & Compliance Services for EdTech & Academic Institutions in India: Complete Cybersecurity Guide for Digital Education",
    url: "https://isecurion.com/edtech-vapt-compliance-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/edtech-vapt-compliance-india.html",
    },
    image: "https://isecurion.com/assets/images/blog-edtech-vapt.jpg",
    datePublished: "2026-02-12",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "VAPT & Compliance for Healthcare and HealthTech Companies in India: A Comprehensive Cybersecurity Insight",
    url: "https://isecurion.com/healthcare-vapt-compliance-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/healthcare-vapt-compliance-india.html",
    },
    image:
      "https://isecurion.com/assets/images/healthcare-vapt-compliance-india.jpg",
    datePublished: "2026-02-05",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "VAPT & Cybersecurity Compliance for Manufacturing and OT Sector in India: A Comprehensive Guide for Industrial Security",
    url: "https://isecurion.com/manufacturing-ot-vapt-compliance-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/manufacturing-ot-vapt-compliance-india.html",
    },
    image: "https://isecurion.com/assets/images/blog-manufacturing-vapt.jpg",
    datePublished: "2026-02-05",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "FinTech VAPT & Compliance: Complete Cybersecurity Guide for Financial Technology Companies in India",
    url: "https://isecurion.com/fintech-vapt-compliance-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/fintech-vapt-compliance-india.html",
    },
    image:
      "https://isecurion.com/assets/images/fintech-vapt-compliance-india.jpg",
    datePublished: "2026-02-04",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Aerospace VAPT & Cybersecurity Compliance: Securing Safety-Critical Systems in a Digital Era",
    url: "https://isecurion.com/aerospace-vapt-compliance-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/aerospace-vapt-compliance-india.html",
    },
    image: "https://isecurion.com/assets/images/blog-aerospace-vapt.jpg",
    datePublished: "2026-02-03",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "CERT-IN Empanelled VAPT Company India: Comprehensive Penetration Testing Services",
    url: "https://isecurion.com/vapt-services-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/vapt-services-india.html",
    },
    image: "https://isecurion.com/assets/images/vapt-services-india.jpg",
    datePublished: "2026-01-30",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Virtual CISO Services: Strategic Cybersecurity Leadership for Modern Organizations",
    url: "https://isecurion.com/virtual-ciso-services.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/virtual-ciso-services.html",
    },
    image: "https://isecurion.com/assets/images/blog-vciso-services.jpg",
    datePublished: "2026-01-20",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "DPDP Compliance in India: Practical Guide to the Digital Personal Data Protection Act, 2023",
    url: "https://isecurion.com/dpdp-compliance-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/dpdp-compliance-india.html",
    },
    image: "https://isecurion.com/assets/images/blog-dpdp-compliance.jpg",
    datePublished: "2026-01-06",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "OWASP GenAI Security Project 2025: A Practical Security Guide for Organizations Adopting Generative AI",
    url: "https://isecurion.com/owasp-genai-security-project-2025.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/owasp-genai-security-project-2025.html",
    },
    image:
      "https://isecurion.com/assets/images/owasp-genai-security-project-2025.jpg",
    datePublished: "2025-12-18",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Cyber Audit as per CERT-In Guidelines for Crypto Exchanges & VDA Providers",
    url: "https://isecurion.com/cert-in-fiu-crypto-compliance.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/cert-in-fiu-crypto-compliance.html",
    },
    image:
      "https://isecurion.com/assets/images/cert-in-fiu-crypto-compliance.jpg",
    datePublished: "2025-12-04",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "What Is CERT-In Empanelment and Why Choosing a CERT-In Empanelled Company Like ISECURION Matters",
    url: "https://isecurion.com/cert-in-empanelment.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/cert-in-empanelment.html",
    },
    image: "https://isecurion.com/assets/images/cert-in-empanelment-banner.jpg",
    datePublished: "2025-10-30",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "EU Digital Resilience Act (DORA) Compliance - Strengthening Financial Sector Resilience",
    url: "https://isecurion.com/eu-digital-resilience-dora-compliance.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/eu-digital-resilience-dora-compliance.html",
    },
    image: "https://isecurion.com/assets/images/eu-digital-resilience-dora.jpg",
    datePublished: "2025-10-16",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Government Makes Cybersecurity Audits Mandatory for Crypto Exchanges - How ISECURION Can Help",
    url: "https://isecurion.com/crypto-exchange-cybersecurity-audit.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/crypto-exchange-cybersecurity-audit.html",
    },
    image: "https://isecurion.com/assets/images/crypto-audit-mandate.jpg",
    datePublished: "2025-10-08",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Fortifying Your Cybersecurity: Why Red Team Assessments Are a Game-Changer",
    url: "https://isecurion.com/red-team-assessments-for-cybersecurity.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/red-team-assessments-for-cybersecurity.html",
    },
    image: "https://isecurion.com/assets/images/blog-red-team.jpg",
    datePublished: "2025-10-01",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline: "SOC 2 Compliance & VAPT Services for AI-Driven Companies",
    url: "https://isecurion.com/soc2-compliance-vapt-ai-driven-companies.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://isecurion.com/soc2-compliance-vapt-ai-driven-companies.html",
    },
    image: "https://isecurion.com/assets/images/blog-soc2-ai.jpg",
    datePublished: "2025-09-24",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Red Team Assessment Services in 2025 - Adversary Simulation, Breach & Attack Playbook",
    url: "https://isecurion.com/red-team-assessment-services-2025.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/red-team-assessment-services-2025.html",
    },
    image:
      "https://isecurion.com/assets/images/red-team-assessment-guide-2025.jpg",
    datePublished: "2025-09-23",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline: "PTaaS - Modern Approach to VAPT Certification",
    url: "https://isecurion.com/penetration-testing-ptaas.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/penetration-testing-ptaas.html",
    },
    image: "https://isecurion.com/assets/images/blog-ptaas.jpg",
    datePublished: "2025-09-18",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline: "CERT-In Cybersecurity Audit for MSMEs - Avoid ₹1 Crore Penalty",
    url: "https://isecurion.com/cert-in-cybersecurity-audit-msme.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/cert-in-cybersecurity-audit-msme.html",
    },
    image: "https://isecurion.com/assets/images/blog-certin-msme.jpg",
    datePublished: "2025-09-17",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline: "SOC 2 Compliance Audit - Complete Guide & Checklist",
    url: "https://isecurion.com/soc2-compliance-audit-services-india.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/soc2-compliance-audit-services-india.html",
    },
    image: "https://isecurion.com/assets/images/blog-soc2-compliance.jpg",
    datePublished: "2025-09-10",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "Vulnytics: Simplify Vulnerability Management with a Unified Command Center",
    url: "https://isecurion.com/unified-vulnerability-management.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/unified-vulnerability-management.html",
    },
    image: "https://isecurion.com/assets/images/blog-vulnytics.jpg",
    datePublished: "2025-08-29",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline: "Why CERT-In Empanelled Security Providers Are Essential",
    url: "https://isecurion.com/certin-empanelled-vapt-providers.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/certin-empanelled-vapt-providers.html",
    },
    image: "https://isecurion.com/assets/images/blog-certin.jpg",
    datePublished: "2025-08-19",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline:
      "SOC 2 Compliance & Certification | Vulnytics Continuous Security",
    url: "https://isecurion.com/soc2-compliance-audit.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/soc2-compliance-audit.html",
    },
    image: "https://isecurion.com/assets/images/blog-soc2-1.jpg",
    datePublished: "2025-08-11",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
  {
    "@type": "BlogPosting",
    headline: "Top 10 VAPT & Penetration Testing Companies in India [2025]",
    url: "https://isecurion.com/top-vapt-companies-india-2025.html",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://isecurion.com/top-vapt-companies-india-2025.html",
    },
    image: "https://isecurion.com/assets/images/blog-vapt1.jpg",
    datePublished: "2025-08-06",
    author: {
      "@type": "Organization",
      name: "ISECURION",
    },
    publisher: {
      "@type": "Organization",
      name: "ISECURION",
      logo: {
        "@type": "ImageObject",
        url: "https://isecurion.com/images/isecurion1.png",
      },
    },
  },
];

function Insights() {
  return (
    <div className="bg-[#060D1B]">
      {/* hero section  */}
      <section
        className="relative py-20 bg-cover flex items-center "
        style={{ backgroundImage: `url(${hero.src})` }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 text-center space-y-4 flex  flex-col items-center">
          <div className="w-fit flex items-center justify-center p-[1px] rounded-[100px] bg-gradient-to-r from-[#2989FF]/20 to-[#0073FF]/20 shadow-[inset_0_0_10px_#0680FA1F]">
            <div className="flex items-center justify-center px-6 py-2 rounded-[100px] gap-4 bg-[#02081D99]">
              <p className="text-base font-semibold text-[#FFFFFF]">
                ISECURION Insights
              </p>
            </div>
          </div>
          <h1 className="max-w-xl text-[#FFFFFF]">
            Perspectives on Security, Risk & Resilience.
          </h1>
          <p className="text-base sm:text-lg font-medium max-w-3xl mx-auto text-[#D1D1D1] sectionDescription">
            Explore insights, research and perspectives from our cybersecurity
            experts on emerging threats, evolving technologies and the
            challenges shaping digital security.
          </p>
        </div>
      </section>
      {/* cards  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {insights.map((item, index) => (
              <div
                key={index}
                className="relative flex flex-col overflow-hidden rounded-xl"
              >
                {/* Featured Image */}
                <div className="relative w-full h-[250px] overflow-hidden">
                  <Link href={`/insights/${item.url}`}>
                    <Image
                      src={item.img}
                      width={500}
                      height={300}
                      alt={item.title}
                      className="w-full h-full transition-transform duration-500 hover:scale-105"
                      unoptimized
                    />
                  </Link>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5 space-y-3 bg-linear-to-t from-[#02081D] to-[#010513]">
                  {/* Date */}
                  <div className="w-fit rounded-3xl px-5 py-2 bg-[#2989FF29]">
                    <p className="text-xs font-medium text-white">
                      {item.datePublished}
                    </p>
                  </div>

                  {/* Title */}
                  <h3 className="text-[15px] font-medium line-clamp-2 text-[#F6FDFE]">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base font-normal line-clamp-6 text-[#D1D1D1]">
                    {item.description}
                  </p>

                  {/* Read More */}
                  <div className="mt-auto pt-3">
                    <Link
                      href={`/insights/${item.url}`}
                      className="text-sm font-semibold inline-flex items-center gap-2 w-fit px-3 py-2 rounded-lg text-[#0C0407] bg-white border border-[#E0E0E0] transition-colors hover:bg-[#DDEBFF]"
                    >
                      Read More
                      <Icon icon="akar-icons:arrow-right" className="text-lg" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Insights;
