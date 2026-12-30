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
import redteamassessmentforcybersecurity from "../../assets/insights/blog-red-team.jpg";
import marketsocsebi from "../../assets/insights/blog-market-soc-sebi.jpg";
import edtech from "../../assets/insights/blog-edtech-vapt.jpg";
import sebiaivulnarabilityadvisorymythos from "../../assets/insights/sebi-ai-vulnerability-advisory-mythos.jpg";
import fintechvaptcomplianceindia from "../../assets/insights/fintech-vapt-compliance-india.jpg";
import healthcarevaptcomplianceindia from "../../assets/insights/healthcare-vapt-compliance-india.jpg";
import aerospacevapt from "../../assets/insights/blog-aerospace-vapt.jpg";
import maritimecybersecurity from "../../assets/insights/blog-maritime-cybersecurity.jpg";
import manufacturingvapt from "../../assets/insights/blog-manufacturing-vapt.jpg";
import automativecybersecurity from "../../assets/insights/blog-automotive-cybersecurity.jpg";
import iotpentest from "../../assets/insights/blog-iot-pentest.jpg";
import ptaas from "../../assets/insights/blog-ptaas.jpg";
import blogvulnytics from "../../assets/insights/blog-vulnytics.jpg";
import vaptbangalore from "../../assets/insights/blog-vapt-bangalore.jpg";
import vaptmumbaipune from "../../assets/insights/blog-vapt-mumbai-pune.jpg";
import vaptnoida from "../../assets/insights/blog-vapt-noida.jpg";
import vaptahmedabad from "../../assets/insights/blog-vapt-ahmedabad.jpg";
import vaptkolkata from "../../assets/insights/blog-vapt-kolkata.jpg";
import vaptcomplianceuae from "../../assets/insights/blog-vapt-compliance-uae.jpg";
import soc2compliance from "../../assets/insights/blog-soc2-compliance.jpg";
import soc2compliancevulnytics from "../../assets/insights/blog-soc2-1.jpg";
import soc2ai from "../../assets/insights/blog-soc2-ai.jpg";
import dpdpcompliance from "../../assets/insights/blog-dpdp-compliance.jpg";
import eudigitalresilencedora from "../../assets/insights/eu-digital-resilience-dora.jpg";
import certinmsme from "../../assets/insights/blog-certin-msme.jpg";
import vaptqatar from "../../assets/insights/blog-vapt-qatar.jpg";
import certinfiucryptocompliance from "../../assets/insights/cert-in-fiu-crypto-compliance.jpg";
import cryptoauditmandate from "../../assets/insights/crypto-audit-mandate.jpg";
import adbmm1wasatesting from "../../assets/insights/blog-abdm-m1-wasa-testing.jpg";
import owaspgenaisecurity from "../../assets/insights/owasp-genai-security-project-2025.jpg";
import breachresponseguide from "../../assets/insights/blog-breach-response-guide.jpg";
import dfirindia from "../../assets/insights/dfir-case-studies-india.jpg";
import mssp from "../../assets/insights/blog-mssp-why-important-2026.jpg";
import vcisosassaistartups from "../../assets/insights/vciso-saas-ai-startups-usa.jpg";
import llmaiapplicationpenetrationtesting from "../../assets/insights/llm-ai-application-penetration-testing.jpg";
import aipoweredcybersecurityonindianbanks from "../../assets/insights/ai-powered-cyberattacks-on-indian-banks.jpg";
import cyberincidentresponsedigitalforensics from "../../assets/insights/cyber-incident-response-digital-forensics.jpg";
import aiattacksimulationog from "../../assets/insights/ai-attack-simulation-og-image.jpg";
import rbidigitalbankingchannelsamendment from "../../assets/insights/rbi-digital-banking-channels-amendment-2026.jpg";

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
    url: "penetration-testing-vapt-services-uk",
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
    url: "penetration-testing-vapt-services-singapore",
  },
  // 8
  {
    img: cresraccreditedforpenetrationtesting,
    datePublished: "October 30, 2026",
    title:
      "ISECURION Is CREST Accredited for Penetration Testing: What It Means and Why It Matters",
    description:
      "A complete guide to CREST accreditation for penetration testing – what it is, why it matters for procurement, audits and customer security reviews, and how it is recognised globally. Covers ISECURION’s expert-led approach to web application, mobile application, API, network, cloud and red team testing, how CREST complements CERT-In empanelment, common myths about accreditation, and how to verify a CREST accredited company – supporting organisations in the US, UK, Singapore, Malaysia, Japan, South Korea, Australia, New Zealand, Canada, the GCC, MENA and APAC.",
    url: "crest-accreditation-penetration-testing",
  },
  // 9
  {
    img: phishingsimulationcompleteguide,
    datePublished: "October 15, 2026",
    title:
      "Phishing Simulation: The Complete Guide to Types of Phishing, Attacker Tactics & How to Stop Them",
    description:
      "Attackers don't break in - they get invited in. This guide covers 15 types of phishing, from spear phishing and BEC to smishing, vishing, quishing and deepfake voice fraud, walks through the step-by-step playbook attackers follow after a click, and sets out 12 practical steps to stop them. See how Drosera by ISECURION combines phishing simulation, multilingual security awareness training and an integrated LMS into one measurable human risk program.",
    url: "phishing-simulation-complete-guide",
  },
  // 10
  {
    img: droseraphishing,
    datePublished: "September 22, 2026",
    title:
      "Drosera: Building the Human Firewall Your Organization Actually Needs",
    description:
      "Firewalls and EDR stop malware, but they can't stop an employee from clicking a convincing link. Drosera is ISECURION's phishing simulation and security awareness training platform, built to turn your workforce from your weakest link into your strongest line of defense - through realistic phishing campaigns, behavior-based analytics, and continuous, role-specific training.",
    url: "drosera-phishing-simulation-security-awareness-training",
  },
  {
    img: dpdpcomplicance,
    datePublished: "July 15, 2026",
    title:
      "DPDP Compliance Latest Updates 2026: Scope, Deliverables & How ISECURION Helps",
    description:
      "compliance updates for 2026 – the Data Protection Board of India’s formation, the Consent Manager framework rollout, and the May 2027 enforcement deadline. Covers the full scope of DPDP compliance, required deliverables including data inventories, consent artefacts and DPIA reports, Significant Data Fiduciary obligations, and a 5-phase compliance roadmap – delivered by ISECURION’s CERT-In empanelled team, serving Bengaluru, Mumbai, Delhi NCR, Pune, Hyderabad, Chennai, Kolkata and Ahmedabad.",
    url: "dpdp-compliance-latest-updates-2026",
  },
  // 11
  {
    img: vaptcompliancekuwait,
    datePublished: "July 14, 2026",
    title:
      "Complete Guide to VAPT, Cybersecurity Compliance & Incident Response in Kuwait 2026",
    description:
      "A comprehensive guide for Kuwait organizations on VAPT, penetration testing, cybersecurity compliance, and incident response in 2026. Covers web application penetration testing, mobile app penetration testing, network penetration testing, API security testing, cloud security assessment, OT/ICS security testing, red team assessment, and multi-framework compliance across CITRA's Data Privacy Protection Regulation (DPPR), the Cloud Computing Regulatory Framework, Kuwait's National Cybersecurity Framework and the CBK's Cyber and Operational Resilience Framework (CORF) – delivered by ISECURION’s CERT-In empanelled team, serving Kuwait City, Hawalli, Ahmadi, Farwaniya, Jahra and Mubarak Al-Kabeer.",
    url: "cybersecurity-vapt-services-kuwait",
  },
  {
    img: saudiarabia,
    datePublished: "July 13, 2026",
    title:
      "Complete Guide to VAPT, Cybersecurity Compliance & Incident Response in Saudi Arabia 2026",
    description:
      "A comprehensive guide for Saudi Arabia organizations on VAPT, penetration testing, cybersecurity compliance, and incident response in 2026. Covers web application penetration testing, mobile app penetration testing, network penetration testing, API security testing, cloud security assessment, OT/ICS security testing, red team assessment, and multi-framework compliance across the NCA Essential Cybersecurity Controls (ECC-2:2024), NCNICC-1:2025, the SAMA Cyber Security Framework and PDPL – delivered by ISECURION’s CERT-In empanelled team, serving Riyadh, Jeddah, Dammam, Khobar, Mecca, Medina, NEOM and the wider Kingdom.",
    url: "cybersecurity-vapt-services-saudi-arabia",
  },
  {
    img: vcisousa,
    datePublished: "July 10, 2026",
    title:
      "vCISO Services USA - Virtual CISO, VAPT & Cybersecurity Compliance Guide 2026",
    description:
      "A complete guide for US organizations on Virtual CISO (vCISO) services, VAPT, penetration testing, cybersecurity compliance, and incident response in 2026. Covers vCISO engagement models and deliverables, SEC cybersecurity disclosure rules, NYDFS 23 NYCRR Part 500, the FTC Safeguards Rule (GLBA), HIPAA, state privacy laws (CCPA/CPRA and beyond), CMMC 2.0, NIST CSF 2.0, SOC 2 and PCI DSS – delivered by ISECURION’s CERT-In empanelled team, serving fintech, healthcare, SaaS, defense contractors and private equity portfolio companies nationwide across New York, California, Texas, Florida, Massachusetts, Illinois and Washington.",
    url: "vciso-cybersecurity-services-usa",
  },
  {
    img: bestredteaminindia,
    datePublished: "August 27, 2026",
    title:
      "Best AI Red Teaming Services in India: A Global Guide for Enterprises",
    description:
      "LLM chatbots, autonomous AI agents, and deepfake fraud have created attack paths that traditional VAPT and red teaming were never built to test. This comprehensive guide covers AI-Augmented Red Teaming, supply chain attack simulation, prompt injection testing, deepfake vishing simulation, and how enterprises across India, USA, EU, UK, GCC, Singapore, and Australia can close the AI security gap.",
    url: "best-ai-red-teaming-services-india",
  },

  {
    img: sebicscrf2025,
    datePublished: "March 10, 2026",
    title:
      "SEBI CSCRF Framework 2025 - Complete Compliance Guide for Stock Brokers, Depositories & AMCs",
    description:
      "Everything India's capital market entities need to know about SEBI's Cybersecurity and Cyber Resilience Framework (CSCRF). This comprehensive guide covers who must comply, the five framework pillars - Identify, Protect, Detect, Respond, Recover - the annual audit process, CSCRF vs ISO 27001 vs CERT-In comparison, common compliance gaps, and how to choose a CERT-In empanelled auditor. Essential reading for stock brokers, AMCs, depositories, RTAs, KRAs, portfolio managers, and all SEBI regulated entities across India.",
    url: "sebi-cscrf-framework-2025-compliance-guide",
  },
  {
    img: vapservicesindia,
    datePublished: "January 30, 2026",
    title:
      "CERT-IN Empanelled VAPT Company India: Comprehensive Penetration Testing Services",
    description:
      "Discover how CERT-IN empanelled VAPT services protect organizations across India. This comprehensive insight covers vulnerability assessment methodologies, penetration testing best practices, regulatory compliance (RBI, SEBI, PCI DSS), industry-specific security testing, and city-wise VAPT services from Bangalore to Mumbai, Chennai, Hyderabad, and beyond.",
    url: "vapt-services-india",
  },
  {
    img: mauritiusdpo,
    datePublished: "August 4, 2026",
    title: "Mauritius' New DPO Regulations Change the Rules by 1 January 2027",
    description:
      "Mauritius has turned the Data Protection Act 2017's single-clause DPO requirement into a detailed, enforceable framework - one with no small-business exemption and a hard deadline. This guide covers Data Protection Office registration, the DPO Regulations 2026's in-house designation requirement, 72-hour breach notification, cross-border transfer rules, and how VAPT and compliance audits fit into a DPA 2017-aligned security program.",
    url: "data-protection-dpo-compliance-mauritius",
  },
  {
    img: certinempanelment,
    datePublished: "October 30, 2025",
    title:
      "What Is CERT-In Empanelment and Why Choosing a CERT-In Empanelled Company Like ISECURION Matters",
    description:
      "Understand what CERT-In Empanelment means, why it’s essential for compliance and incident response, and how partnering with a CERT-In Empanelled company like ISECURION gives your organization a regulatory and security edge.",
    url: "cert-in-empanelment",
  },
  {
    img: certingempanelled,
    datePublished: "August 19, 2025",
    title: "Why CERT-In Empanelled Security Providers Are Essential",
    description:
      "Learn why CERT-In empanelled cybersecurity companies are critical for regulatory compliance, VAPT, and enterprise security in India.",
    url: "certin-empanelled-vapt-providers",
  },
  {
    img: vaptcompaniesindia,
    datePublished: "January 20, 2026",
    title: "Top 10 VAPT & Penetration Testing Companies in India [2025]",
    description:
      "A curated list of India’s leading VAPT firms offering manual and automated pentesting, audit support, and compliance expertise.",
    url: "top-vapt-companies-india-2025",
  },
  {
    img: vcisovirtualservice,
    datePublished: "January 20, 2026",
    title:
      "Virtual CISO Services: Strategic Cybersecurity Leadership for Modern Organizations",
    description:
      "As cyber threats intensify and compliance requirements grow, organizations need experienced security leadership without the cost of a full-time executive. This insight explores Virtual CISO (vCISO) services, engagement models, industry use cases, regulatory alignment, and how ISECURION delivers strategic, audit-ready cybersecurity leadership.",
    url: "virtual-ciso-services",
  },
  {
    img: sebicscrfaudit,
    datePublished: "April 23, 2026",
    title:
      "A Complete Guideline & Checklist for Choosing a CERT-In Empanelled Firm for SEBI CSCRF Audit in India",
    description:
      "A comprehensive guide for stock brokers, AMCs, depositories, portfolio managers, AIFs, RTAs, and fintech platforms on achieving SEBI Cybersecurity and Cyber Resilience Framework (CSCRF) compliance. Covers why only CERT-In empanelled auditors are accepted by SEBI, a 10-point auditor evaluation checklist, detailed compliance requirements across all five CSCRF pillars (Identify, Protect, Detect, Respond, Recover), mandatory VAPT scope, log retention requirements, SEBI breach notification obligations, and a city-by-city India context for Mumbai, Bengaluru, Delhi NCR, Hyderabad, Chennai, Pune, Ahmedabad, and Kolkata.",
    url: "sebi-cscrf-audit-cert-in-empanelled-firm",
  },
  {
    img: redteamassessmentservices,
    datePublished: "September 23, 2025",
    title:
      "Red Team Assessment Services in 2025 - Adversary Simulation, Breach & Attack Playbook",
    description:
      "Learn about ISECURION’s Red Team Assessment services in 2025, covering adversary simulation, breach & attack testing, social engineering, cloud security assessments, and Purple Team follow-ups.",
    url: "red-team-assessment-services-2025",
  },
  {
    img: redteamassessmentforcybersecurity,
    datePublished: "October 1, 2025",
    title:
      "Fortifying Your Cybersecurity: Why Red Team Assessments Are a Game-Changer",
    description:
      "Learn how Red Team Assessments simulate real-world attacks to uncover vulnerabilities and strengthen your security posture.",
    url: "red-team-assessments-for-cybersecurity",
  },
  {
    img: marketsocsebi,
    datePublished: "May 4, 2026",
    title:
      "Market SOC (MSOC) & SEBI CSCRF Compliance: End-to-End Cybersecurity Guide for Stock Brokers, Depositories, AMCs & Market Intermediaries",
    description:
      "A comprehensive guide for SEBI-regulated entities - stock brokers, depository participants, clearing corporations, AMCs, RTAs, KRAs, portfolio managers and investment advisers - on achieving Market SOC (MSOC) compliance under SEBI's Cyber Security and Cyber Resilience Framework (CSCRF). Covers mandatory SOC setup and 24x7 monitoring, annual VAPT of trading platforms and APIs, cyber incident reporting timelines, log retention, DR/BCP testing, third-party risk management and vCISO support across Bengaluru, Mumbai, New Delhi, Hyderabad and pan-India.",
    url: "market-soc-sebi",
  },
  {
    img: edtech,
    datePublished: "February 12, 2026",
    title:
      "VAPT & Compliance Services for EdTech & Academic Institutions in India: Complete Cybersecurity Guide for Digital Education",
    description:
      "Discover how specialized VAPT and compliance services protect EdTech companies and academic institutions across India. This comprehensive guide covers learning management system security, student portal testing, online examination platform security, mobile app security, ransomware protection, DPDP compliance, ISO 27001 implementation, and cybersecurity frameworks for educational organizations from Bangalore to Mumbai, Delhi, and Hyderabad.",
    url: "edtech-vapt-compliance-india",
  },
  {
    img: sebiaivulnarabilityadvisorymythos,
    datePublished: "May 7, 2026",
    title:
      "SEBI Advisory on AI Vulnerability Detection Tools (Like Mythos) - Complete Guide for All Regulated Entities",
    description:
      "SEBI has issued a landmark advisory on emerging AI-driven vulnerability detection tools such as Mythos (Claude Mythos), constituting the cyber-suraksha.ai task force and issuing 10 immediate directives for all regulated entities. Covers immediate patch deployment, AI-enhanced VAPT, API security (inventory, rate limiting, whitelist), enhanced SOC monitoring with M-SOC onboarding, SBOM requirements, Zero Trust hardening, AI-inclusive risk assessments, and long-term AI security strategy obligations. Applies to stock exchanges, clearing corporations, depositories, stock brokers, AMCs, RTAs, KRAs, portfolio managers, and all other SEBI registered entities. ISECURION is CERT-In empanelled, serving regulated entities across Bengaluru, Mumbai, Delhi, Hyderabad, Chennai, Pune and pan-India.",
    url: "sebi-ai-vulnerability-advisory-mythos-2026",
  },
  {
    img: fintechvaptcomplianceindia,
    datePublished: "February 4, 2026",
    title:
      "Complete Cybersecurity Guide for Financial Technology Companies in India",
    description:
      "Discover how specialized VAPT and compliance services protect FinTech companies across India. This comprehensive guide covers digital payment security, banking app testing, API penetration testing, RBI compliance, PCI DSS requirements, cloud security audits, and regulatory frameworks for FinTech platforms from Bangalore to Mumbai, Delhi, Pune, and Hyderabad.",
    url: "fintech-vapt-compliance-india",
  },
  {
    img: healthcarevaptcomplianceindia,
    datePublished: "February 5, 2026",
    title:
      "VAPT & Compliance for Healthcare and HealthTech Companies in India: A Comprehensive Cybersecurity Insight",
    description:
      "Discover how specialized VAPT and compliance services protect healthcare organizations across India. This comprehensive guide covers patient data security, EHR system testing, telemedicine platform security, medical device testing, HIPAA compliance, ISO 27001 requirements, cloud security audits, and regulatory frameworks for hospitals, clinics, and HealthTech platforms from Bangalore to Mumbai, Delhi, and Hyderabad.",
    url: "healthcare-vapt-compliance-india",
  },

  // 31
  {
    img: manufacturingvapt,
    datePublished: "February 5, 2026",
    title:
      "VAPT & Cybersecurity Compliance for Manufacturing and OT Sector in India: A Comprehensive Guide for Industrial Security",
    description:
      "Explore specialized VAPT and compliance services for manufacturing and operational technology environments across India. This comprehensive guide covers industrial control systems security, SCADA testing, PLC security audits, IIoT penetration testing, smart factory cybersecurity, ransomware protection, IT-OT convergence security, ISO 27001 compliance, NIST framework implementation, and regulatory requirements for manufacturing plants from Bangalore to Pune, Chennai, and Mumbai.",
    url: "manufacturing-ot-vapt-compliance-india",
  },
  // 32
  {
    img: aerospacevapt,
    datePublished: "February 3, 2026",
    title:
      "Aerospace VAPT & Cybersecurity Compliance: Securing Safety-Critical Systems in a Digital Era",
    description:
      "Explore how specialized VAPT and compliance services protect aerospace organizations across India. This comprehensive guide covers avionics security testing, embedded systems assessment, OT security, IT-OT convergence risks, regulatory compliance frameworks, and aerospace-focused cybersecurity services from Bangalore to Mumbai, Delhi, Pune, and Hyderabad.",
    url: "aerospace-vapt-compliance-india",
  },
  // 33
  {
    img: automativecybersecurity,
    datePublished: "March 16, 2026",
    title:
      "How Automotive Companies in India Can Achieve Cybersecurity Compliance (ISO 21434, AIS 189, AIS 190, TISAX, R155 & R156)",
    description:
      "A comprehensive guide for automotive OEMs, Tier-1 suppliers, and EV manufacturers in India on achieving cybersecurity compliance. Covers India's AIS 189 (CSMS) and AIS 190 (SUMS) regulations, ISO/SAE 21434, UNECE R155 and R156, and TISAX assessment requirements. Learn how to implement a Cybersecurity Management System (CSMS), conduct Threat Analysis and Risk Assessment (TARA), secure OTA update infrastructure, and prepare homologation documentation for vehicle type approval across India and global markets.",
    url: "automotive-cybersecurity-compliance-india",
  },

  // 34
  {
    img: maritimecybersecurity,
    datePublished: "March 17, 2026",
    title:
      "Cybersecurity Resilience for Autonomous Maritime Systems (MASS): IMO MSC.428(98), IACS UR E26 & E27, ISM Code & SOLAS : Complete Guide for Indian Shipping",
    description:
      "A comprehensive guide for Indian shipowners, port operators, fleet managers, and MASS developers on achieving maritime cybersecurity resilience. Covers IMO Resolution MSC.428(98) SMS integration, ISM Code cyber compliance, SOLAS XI obligations, and the landmark IACS Unified Requirements E26 (ship-level cyber resilience) and E27 (onboard system and equipment security). Includes OT/IT convergence architecture, GNSS spoofing and AIS manipulation threats, VSAT security, and a city-by-city India context for Mumbai, Chennai, Kochi, Visakhapatnam, and Kolkata.",
    url: "maritime-cybersecurity-mass-india",
  },
  // 35
  {
    img: iotpentest,
    datePublished: "March 12, 2026",
    title:
      "IoT Penetration Testing Services in India : Secure Connected Devices with ISECURION",
    description:
      "A comprehensive guide to IoT penetration testing across India for startups, enterprises, manufacturers, and healthcare providers. Covers device firmware analysis, hardware interface security, communication protocol testing (MQTT, BLE, Zigbee), mobile app security, cloud and API backend assessment, and industrial IoT (IIoT) security. Includes the OWASP IoT Top 10, compliance frameworks, pan-India city coverage, and how ISECURION secures connected devices across Bangalore, Mumbai, Delhi, Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, Noida, Gurugram and all major cities in India.",
    url: "iot-penetration-testing-india",
  },
  // 36
  {
    img: ptaas,
    datePublished: "September 18, 2025",
    title: "PTaaS - Modern Approach to VAPT Certification",
    description:
      "Explore how Pentest as a Service (PTaaS) helps organizations streamline vulnerability management, simplify audits, and achieve VAPT certification with ISECURION’s pentest management platform.",
    url: "/penetration-testing-ptaas",
  },
  // 37
  {
    img: blogvulnytics,
    datePublished: "August 29, 2025",
    title:
      "Vulnytics: Simplify Vulnerability Management with a Unified Command Center",
    description:
      "With Vulnytics, organizations can track, triage, and remediate vulnerabilities seamlessly, ensuring faster resolutions and improved security posture.",
    url: "unified-vulnerability-management",
  },
  // 38
  {
    img: vaptbangalore,
    datePublished: "June 15, 2026",
    title:
      "Best VAPT & Penetration Testing Company in Bangalore - CERT-In Empanelled Cybersecurity Services",
    description:
      "A complete guide for Bangalore businesses on VAPT, penetration testing, and cybersecurity compliance in 2026. Covers web application penetration testing, mobile app penetration testing, network penetration testing, API security testing, cloud security assessment, red team assessment, managed SOC services, and compliance audits including SOC 2, ISO 27001, DPDP Act, RBI IT Framework, SEBI CSCRF, PCI DSS, and UIDAI Aadhaar - delivered by ISECURION’s CERT-In empanelled team headquartered in JP Nagar, Bengaluru, serving Koramangala, Whitefield, Electronic City, Indiranagar, Hebbal, Outer Ring Road, and Manyata Tech Park.",
    url: "cybersecurity-vapt-services-bangalore",
  },
  // 39
  {
    img: vaptmumbaipune,
    datePublished: "June 25, 2026",
    title:
      "Best VAPT & Penetration Testing Company in Mumbai & Pune - CERT-In Empanelled Cybersecurity Services",
    description:
      "A complete guide for Mumbai and Pune businesses on VAPT, penetration testing, and cybersecurity compliance in 2026. Covers web application penetration testing, mobile app penetration testing, network penetration testing, API security testing, cloud security assessment, red team assessment, IoT security testing, DevSecOps, managed SOC, and compliance audits including SOC 2, ISO 27001, DPDP Act, RBI IT Framework, SEBI CSCRF, and UIDAI Aadhaar security audit - delivered by ISECURION's CERT-In empanelled team with a local representative serving BKC, Nariman Point, Andheri, Powai, Thane, Navi Mumbai, Hinjewadi, Kharadi, Wakad, Magarpatta, and all Maharashtra locations.",
    url: "cybersecurity-vapt-services-mumbai",
  },
  // 40
  {
    img: vaptnoida,
    datePublished: "June 26, 2026",
    title:
      "Best VAPT & Penetration Testing Company in Noida - CERT-In Empanelled Cybersecurity & SOC 2 Compliance",
    description:
      "A complete guide for Noida and Delhi NCR businesses on VAPT, penetration testing, SOC 2 compliance, and cybersecurity in 2026. Covers web application penetration testing, mobile app penetration testing, network penetration testing, API security testing, cloud security assessment, red team assessment, and compliance audits including SOC 2, ISO 27001, DPDP Act, RBI IT Framework, SEBI CSCRF, and UIDAI Aadhaar - delivered by ISECURION’s CERT-In empanelled team from their dedicated office at Nukleus Tower, Sector 142, Noida, serving Sector 62, Sector 125, Sector 18, Greater Noida, Noida Expressway, Gurgaon, Delhi, Ghaziabad, Faridabad, Lucknow and all Uttar Pradesh locations.",
    url: "cybersecurity-vapt-services-noida",
  },
  // 41
  {
    img: vaptahmedabad,
    datePublished: "June 26, 2026",
    title:
      "Best VAPT & Penetration Testing Company in Ahmedabad - CERT-In Empanelled Cybersecurity & SOC 2 Compliance",
    description:
      "A complete guide for Ahmedabad and Gujarat businesses on VAPT, penetration testing, SOC 2 compliance, and cybersecurity in 2026. Covers web application penetration testing, mobile app penetration testing, network penetration testing, API security testing, cloud security assessment, red team assessment, and compliance audits including SOC 2, ISO 27001, DPDP Act, RBI IT Framework, SEBI CSCRF, and UIDAI Aadhaar - plus specialist IFSCA-compliant security services for GIFT City - delivered by ISECURION’s CERT-In empanelled team from their dedicated office at Satellite, Ahmedabad, serving SG Highway, Prahlad Nagar, Bodakdev, GIFT City, Gandhinagar, Surat, Vadodara, Rajkot and all Gujarat locations.",
    url: "cybersecurity-vapt-services-ahmedabad",
  },
  // 42
  {
    img: vaptkolkata,
    datePublished: "June 24, 2026",
    title:
      "Best VAPT & Penetration Testing Company in Kolkata - CERT-In Empanelled Cybersecurity Services",
    description:
      "A complete guide for Kolkata businesses on VAPT, penetration testing, and cybersecurity compliance in 2026. Covers web application penetration testing, mobile app penetration testing, network penetration testing, API security testing, cloud security assessment, red team assessment, and compliance audits including SOC 2, ISO 27001, DPDP Act, RBI IT Framework, SEBI CSCRF, and PCI DSS - delivered by ISECURION’s CERT-In empanelled team from their Sector V, Salt Lake City office, serving Dalhousie, BBD Bagh, Rajarhat, New Town, Park Street, Howrah, and all Kolkata locations.",
    url: "cybersecurity-vapt-services-kolkata",
  },
  // 43
  {
    img: vaptcomplianceuae,
    datePublished: "July 7, 2026",
    title:
      "Complete Guide to VAPT, Cybersecurity Compliance & Incident Response in the UAE 2026",
    description:
      "A comprehensive guide for UAE organizations on VAPT, penetration testing, cybersecurity compliance, and incident response in 2026. Covers web application penetration testing, mobile app penetration testing, network penetration testing, API security testing, cloud security assessment, OT/ICS security testing, red team assessment, the 6-hour critical infrastructure incident reporting deadline, and multi-framework compliance across UAE IA, DESC ISR, ADHICS, CBUAE, PDPL, NCEMA, DIFC and ADGM – delivered by ISECURION’s CERT-In empanelled team, serving Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain and the wider GCC.",
    url: "vapt-cybersecurity-compliance-uae",
  },
  // 44
  {
    img: vaptqatar,
    datePublished: "July 8, 2026",
    title:
      "Best VAPT & Cybersecurity Compliance Company in Qatar - NIA Policy, QCB & PDPPL Compliance",
    description:
      "A complete guide for Qatar organizations on VAPT, penetration testing, cybersecurity compliance, and incident response in 2026. Covers web application penetration testing, mobile app penetration testing, network penetration testing, API security testing, cloud security assessment, OT/ICS security testing, red team assessment, and compliance audits including Qatar's National Information Assurance (NIA) Policy, QCB (Qatar Central Bank) cybersecurity framework, QFC and QFMA regulations, PDPPL (Personal Data Privacy Protection Law), ISO 27001 and SOC 2 – delivered by ISECURION’s CERT-In empanelled team, serving Doha, Al Rayyan, Lusail, Al Wakrah, Al Khor, the Qatar Financial Centre and all of Qatar.",
    url: "cybersecurity-vapt-services-qatar",
  },
  // 45
  {
    img: soc2compliance,
    datePublished: "September 10, 2025",
    title: "SOC 2 Compliance Audit - Complete Guide & Checklist",
    description:
      "Learn how to achieve SOC 2 compliance effectively with ISECURION's expert guidance, audit-ready reports, and step-by-step roadmap for secure, trusted operations.",
    url: "soc2-compliance-audit-services-india",
  },
  // 46
  {
    img: soc2compliancevulnytics,
    datePublished: "August 11, 2025",
    title: "SOC 2 Compliance & Certification | Vulnytics Continuous Security",
    description:
      "Build client trust with SOC 2 certification - guided by ISECURION and secured continuously with Vulnytics.",
    url: "soc2-compliance-audit",
  },
  // 47
  {
    img: soc2ai,
    datePublished: "September 24, 2025",
    title: "SOC 2 Compliance & VAPT Services for AI-Driven Companies",
    description:
      "Learn how ISECURION helps AI startups and SaaS platforms achieve SOC 2 compliance, strengthen security, and build client trust.",
    url: "soc2-compliance-vapt-ai-driven-companies",
  },
  // 48
  {
    img: dpdpcompliance,
    datePublished: "January 6, 2026",
    title:
      "DPDP Compliance in India: Practical Guide to the Digital Personal Data Protection Act, 2023",
    description:
      "India’s Digital Personal Data Protection Act (DPDP Act, 2023) introduces strict compliance obligations for organizations handling personal data. This insight explains DPDP requirements, penalties, data principal rights, and how ISECURION helps organizations achieve DPDP compliance across India.",
    url: "dpdp-compliance-india",
  },
  // 49
  {
    img: eudigitalresilencedora,
    datePublished: "October 16, 2025",
    title:
      "EU Digital Resilience Act (DORA) Compliance - Strengthening Financial Sector Resilience",
    description:
      "Understand how the EU’s Digital Operational Resilience Act (DORA) reinforces cybersecurity and operational stability across the financial ecosystem, and how ISECURION helps institutions ensure compliance before the 2025 deadline.",
    url: "eu-digital-resilience-dora-compliance",
  },
  // 50
  {
    img: certinmsme,
    datePublished: "September 17, 2025",
    title: "CERT-In Cybersecurity Audit for MSMEs - Avoid ₹1 Crore Penalty",
    description:
      "Discover why CERT-In cybersecurity audits are now mandatory for MSMEs in India. Learn about penalties, compliance requirements, and how ISECURION ensures you stay secure and audit-ready.",
    url: "cert-in-cybersecurity-audit-msme",
  },
  // 51
  {
    img: certinfiucryptocompliance,
    datePublished: "December 4, 2025",
    title:
      "Cyber Audit as per CERT-In Guidelines for Crypto Exchanges & VDA Providers",
    description:
      "Learn how CERT-In mandated cyber audits are transforming the security expectations for Indian crypto exchanges, VDA providers, and blockchain platforms - covering infrastructure, apps, wallets, blockchain nodes, and compliance requirements.",
    url: "cert-in-fiu-crypto-compliance",
  },
  // 52
  {
    img: cryptoauditmandate,
    datePublished: "October 8, 2025",
    title:
      "Government Makes Cybersecurity Audits Mandatory for Crypto Exchanges - How ISECURION Can Help",
    description:
      "Discover why crypto exchanges must undergo cybersecurity audits and how ISECURION helps platforms achieve SOC 2, VAPT, ISO 27001 compliance and blockchain security assurance.",
    url: "crypto-exchange-cybersecurity-audit",
  },
  // 53
  {
    img: adbmm1wasatesting,
    datePublished: "May 19, 2026",
    title:
      "ABDM WASA Testing: Complete Guide to Web Application Security Assessment for Digital Health Apps - HIPs, HIUs, EHR Vendors & Health Locker Providers",
    description:
      "A comprehensive guide for digital health application developers, hospitals, diagnostic labs, telemedicine platforms, EHR/EMR vendors, and all ABDM ecosystem participants on completing the mandatory ABDM M1 - M4 WASA (Web Application Security Assessment). Covers functional testing of ABHA registration, consent management, and health record fetch/push flows; OWASP Top 10 security testing; API security; data encryption; NHA submission requirements; and how to choose a CERT-In empanelled ABDM auditor across Bangalore, Mumbai, Delhi, Hyderabad, Chennai and pan-India.",
    url: "abdm-wasa-testing-complete-guide",
  },
  // 54
  {
    img: owaspgenaisecurity,
    datePublished: "December 18, 2025",
    title:
      "OWASP GenAI Security Project 2025: A Practical Security Guide for Organizations Adopting Generative AI",
    description:
      "Generative AI is rapidly entering enterprise workflows-bringing powerful capabilities and new security risks. This insight breaks down the OWASP GenAI Security Project 2025, key LLM and agentic AI threats, and how ISECURION helps organizations secure GenAI systems end-to-end without slowing",
    url: "owasp-genai-security-project-2025",
  },
  // 55
  {
    img: breachresponseguide,
    datePublished: "May 29, 2026",
    title:
      "Complete Guide: What to Do After a Cyber Attack or Data Breach - Incident Response, DFIR, Regulatory Reporting & Post-Breach Hardening",
    description:
      "A complete breach response playbook for CISOs, IT Heads & Business Leaders across India, UAE, USA, UK, GCC, Singapore & Australia. Covers the first 6-hour response window, phase-by-phase incident containment, digital forensics (DFIR), CERT-In 6-hour mandatory reporting, GDPR 72-hour notification, DPDP Act obligations, ransomware negotiation, eradication & recovery, and a 90-day post-breach hardening roadmap - including VAPT, Red Team Assessment, Breach Attack Simulation, Phishing Simulation, and 24/7 MSSP activation. Powered by ISECURION’s CERT-In empanelled emergency IR team with under 4-hour deployment across Bengaluru, Mumbai, Delhi NCR, Hyderabad, Chennai, Pune and globally.",
    url: "cyber-attack-breach-response-guide",
  },
  // 56
  {
    img: dfirindia,
    datePublished: "May 5, 2026",
    title:
      "DFIR Case Studies India: Ransomware, Data Breach & Business Email Compromise - Real-World Incident Response",
    description:
      "Three in-depth Digital Forensics & Incident Response (DFIR) case studies from across India - a ransomware attack on a Mumbai logistics firm (LockBit, 23-day dwell time, USD 380,000 ransom demand), an insider-driven data breach at a Bangalore FinTech (2.4 million Aadhaar-linked records exfiltrated), and a Business Email Compromise at a Delhi NCR law firm (₹2.3 crore fraudulent wire transfer). Covers forensic timelines, CERT-In notification obligations, DPDP Act 2023 breach response, cyber insurance documentation and 12 lessons every Indian CISO must act on. ISECURION is CERT-In empanelled, serving Mumbai, Delhi NCR, Bangalore, Hyderabad, Chennai, Pune and pan-India.",
    url: "dfir-case-studies-india",
  },
  // 57
  {
    img: mssp,
    datePublished: "May 27, 2026",
    title:
      "Why MSSP Is Critical for Businesses in 2026 - and How ISECURION Can Help",
    description:
      "A complete guide for CISOs, IT Heads & Business Leaders across India, UAE, USA, UK, GCC, Singapore & Australia on why Managed Security Services are no longer optional. Covers the 2026 threat landscape, MSSP vs in-house SOC, 24/7 SOC coverage, AI-powered threat detection, compliance support for ISO 27001, SOC 2, RBI, GDPR & more - and how ISECURION's CERT-In empanelled MSSP protects enterprises globally.",
    url: "why-mssp-is-important-2026",
  },
  {
    img: vcisosassaistartups,
    datePublished: "December 11, 2026",
    title: "vCISO Services for B2B SaaS and AI Startups in US Tech Hubs",
    description:
      "A guide for B2B SaaS and AI startups selling to enterprise buyers: how a fractional CISO helps with security reviews and questionnaires, SOC 2, ISO 27001 and AI governance, how it compares with other options, and how engagements work across US tech hubs.",
    url: "vciso-saas-ai-startups-usa",
  },
  {
    img: llmaiapplicationpenetrationtesting,
    datePublished: "November 24, 2026",
    title: "LLM and AI Application Penetration Testing",
    description:
      "Testing the whole AI application, not only the model: prompt injection, RAG, agents, MCP servers, identity and output handling, mapped to the OWASP Top 10 for LLM Applications and for Agentic Applications, from ISECURION, a CREST-accredited company for penetration testing.",
    url: "llm-ai-application-penetration-testing",
  },
  {
    img: aipoweredcybersecurityonindianbanks,
    datePublished: "December 28, 2026",
    title:
      "AI-Powered Cyberattacks on Indian Banks: A Security Guide for Financial Institutions",
    description:
      "AI attack tools, payment API abuse, and automated credential attacks are exposing banking weaknesses faster than annual assessments can catch them. This comprehensive guide covers CERT-In advisories, banking attack surfaces, API and payment security testing, warning signs, a 30-day action plan, and how banks, NBFCs, and fintechs across India can strengthen detection and incident response.",
    url: "ai-powered-cyberattacks-on-indian-banks",
  },
  {
    img: cyberincidentresponsedigitalforensics,
    datePublished: "December 28, 2026",
    title:
      "Cyber Incident Response and Digital Forensics in India: How to Prepare Before an Attack",
    description:
      "24×7 incident response and digital forensics from CERT-In empanelled ISECURION, covering ransomware, data breaches, business email compromise, cloud incidents and annual IR retainers.",
    url: "/cyber-incident-response-digital-forensics",
  },
  {
    img: aiattacksimulationog,
    datePublished: "December 29, 2026",
    title: "ARTEX AI-Based Pentest Company in India",
    description:
      "Can your defences withstand an agentic AI attack? CERT-In empanelled ISECURION emulates ARTEX-style attacks under human control and helps you harden your defences.",
    url: "/artex-ai-based-pentest-company-india",
  },
  {
    img: rbidigitalbankingchannelsamendment,
    datePublished: "December 30, 2026",
    title:
      "RBI Digital Banking Channels Amendment 2026: What Banks Must Do Now",
    description:
      "RBI's 29 December 2026 amendment updates digital banking cybersecurity rules. See who is covered, what it means for GAICA, and the compliance checklist banks can work through.",
    url: "/rbi-digital-banking-channels-amendment-2026",
  },
].sort((a, b) => Date.parse(b.datePublished) - Date.parse(a.datePublished));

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
