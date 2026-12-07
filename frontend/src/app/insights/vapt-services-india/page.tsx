import React from "react";
import herobackground from "../../../assets/insights/vaptservicesindia/backgroundimage.png";
import { Icon } from "@iconify/react";
import Link from "next/link";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";
const badges = [
  {
    label: "CERT-IN Empanelled",
    icon: "lucide:shield-check",
    color: "bg-[#1F6BFF]",
  },
  {
    label: "ISO 27001 Certified",
    icon: "lucide:badge-check",
    color: "bg-[#2E8B3E]",
  },
  {
    label: "500+ Clients Served",
    icon: "lucide:bar-chart-3",
    color: "bg-[#12B5D6]",
  },
];

const cities = [
  "Bangalore",
  "Mumbai",
  "Chennai",
  "Hyderabad",
  "Noida",
  "Gurgaon",
  "Kolkata",
  "Kochi",
];
const stats = [
  { value: "500+", label: "VAPT Audits Completed", color: "text-[#0F66EA]" },
  { value: "8+", label: "Cities Covered", color: "text-[#C8912A]" },
  { value: "15+", label: "Years Experience", color: "text-[#3B9E6A]" },
  { value: "100%", label: "CERT-IN Compliance", color: "text-[#E24B4A]" },
];
const vaptServices = [
  {
    title: "Network Penetration Testing",
    icon: "bi:hdd-network-fill",
    iconColor: "text-[#0D6EFD]",
    description:
      "Comprehensive network security testing to identify vulnerabilities in routers, switches, firewalls, and internal/external networks.",
  },
  {
    title: "Web Application VAPT",
    icon: "lucide:code-xml",
    iconColor: "text-[#198754]",
    description:
      "In-depth web application testing for OWASP Top 10 vulnerabilities, SQL injection, XSS, CSRF, and authentication flaws.",
  },
  {
    title: "Mobile Application VAPT",
    icon: "lucide:smartphone",
    iconColor: "text-[#0DCAF0]",
    description:
      "Complete mobile application VAPT for Android and iOS apps, including reverse engineering and API security testing.",
  },
  {
    title: "Cloud Security Assessment",
    icon: "basil:cloud-check-solid",
    iconColor: "text-[#FFC107]",
    description:
      "Expert cloud security assessment for AWS, Azure, Google Cloud, evaluating IAM, storage, and network security.",
  },
  {
    title: "API Penetration Testing",
    icon: "lucide:network",
    iconColor: "text-[#DC3545]",
    description:
      "Specialized API penetration testing for REST, SOAP, GraphQL APIs, identifying authentication bypass and authorization flaws.",
  },
  {
    title: "Source Code Review",
    icon: "bi:file-code-fill",
    iconColor: "text-[#1F6BFF]",
    description:
      "Comprehensive source code security audit using static and dynamic analysis to identify security flaws before deployment.",
  },
  {
    title: "Wireless Security Testing",
    icon: "lucide:wifi",
    iconColor: "text-[#198754]",
    description:
      "Wireless network VAPT assessing WiFi encryption, access point configurations, and rogue AP detection.",
  },
  {
    title: "IoT & OT Security Testing",
    icon: "ant-design:setting-outlined",
    iconColor: "text-[#0DCAF0]",
    description:
      "Specialized OT/IoT penetration testing for industrial control systems, SCADA, and embedded devices.",
  },
  {
    title: "Social Engineering Assessment",
    icon: "lucide:user-x",
    iconColor: "text-[#FFC107]",
    description:
      "Human vulnerability testing through phishing simulations, vishing, and physical security testing.",
  },
];
const whyChoose = [
  {
    title: "CERT-IN Empanelled & Government Recognized",
    icon: "mdi:shield-check",
    iconColor: "text-[#0D6EFD]",
    description:
      "Official CERT-IN empanelled security auditor recognized by Government of India for cybersecurity excellence.",
  },
  {
    title: "Certified Security Professionals",
    icon: "mdi:account-group",
    iconColor: "text-[#198754]",
    description:
      "Team of OSCP, CEH, CISSP certified professionals with 15+ years of combined experience.",
  },
  {
    title: "Pan-India Coverage",
    icon: "mdi:map-marker",
    iconColor: "text-[#0DCAF0]",
    description:
      "Comprehensive services across Bangalore, Mumbai, Chennai, Hyderabad, Noida, Gurgaon, Kolkata, Kochi.",
  },
  {
    title: "Regulatory Compliance Expertise",
    icon: "mdi:clipboard-check",
    iconColor: "text-[#FFC107]",
    description:
      "Ensure compliance with RBI, SEBI, IRDAI, PCI DSS, ISO 27001, SOC 2, and HIPAA standards.",
  },
  {
    title: "Comprehensive Reporting",
    icon: "mdi:file-document",
    iconColor: "text-[#DC3545]",
    description:
      "Detailed VAPT reports with executive summaries, technical findings, and remediation guidance.",
  },
  {
    title: "Post-Assessment Support",
    icon: "mdi:sync",
    iconColor: "text-[#0D6EFD]",
    description:
      "Free retesting after remediation, ongoing support, and continuous security advisory.",
  },
];
const industries = [
  {
    title: "BFSI Sector",
    icon: "lucide:landmark",
    iconColor: "text-[#0D6EFD]",
    description:
      "RBI compliant VAPT for banks, NBFCs, insurance, fintech ensuring regulatory compliance.",
  },
  {
    title: "IT & Software",
    icon: "lucide:laptop",
    iconColor: "text-[#198754]",
    description:
      "VAPT for software companies, IT services, SaaS platforms ensuring secure SDLC.",
  },
  {
    title: "Healthcare",
    icon: "lucide:heart-pulse",
    iconColor: "text-[#DC3545]",
    description:
      "Healthcare VAPT protecting patient data and ensuring HIPAA compliance.",
  },
  {
    title: "E-commerce",
    icon: "lucide:shopping-cart",
    iconColor: "text-[#FFC107]",
    description:
      "PCI DSS penetration testing for e-commerce platforms securing payments.",
  },
  {
    title: "Manufacturing",
    icon: "lucide:building-2",
    iconColor: "text-[#0DCAF0]",
    description:
      "Industrial cybersecurity with OT/IoT penetration testing and ICS security.",
  },
  {
    title: "Education",
    icon: "lucide:graduation-cap",
    iconColor: "text-[#0D6EFD]",
    description:
      "Educational institution VAPT protecting student data and learning systems.",
  },
  {
    title: "Telecom",
    icon: "lucide:smartphone-nfc",
    iconColor: "text-[#198754]",
    description:
      "Telecom security testing for network infrastructure and billing systems.",
  },
  {
    title: "Government",
    icon: "lucide:globe",
    iconColor: "text-[#DC3545]",
    description:
      "CERT-IN compliant security audits for government agencies and PSUs.",
  },
];
type CityBlock = {
  city: string;
  intro: string;
  services: { title: string; description: string }[];
  outro: string;
};

const cityBlocks: CityBlock[] = [
  {
    city: "Bangalore",
    intro:
      "ISECURION is the leading VAPT company in Bangalore and trusted CERT-IN empanelled VAPT company in Bangalore, providing comprehensive vulnerability assessment and penetration testing services to tech startups, IT companies, software development firms, and enterprises in India's Silicon Valley.",
    services: [
      {
        title: "Network Penetration Testing in Bangalore",
        description: " Comprehensive infrastructure security assessment",
      },
      {
        title: "Web Application VAPT Bangalore",
        description: " - Testing for SaaS platforms, e-commerce, portals",
      },
      {
        title: "Mobile App Security Testing Bangalore",
        description: " - Android & iOS application vulnerability assessment",
      },
      {
        title: "Cloud Security Assessment Bangalore",
        description: " - AWS, Azure, GCP security audits.",
      },
      {
        title: "Mobile Application VAPT",
        description:
          "Android and iOS testing including reverse engineering checks.",
      },
      {
        title: "API Penetration Testing Bangalore",
        description: " - REST, SOAP, GraphQL API security testing",
      },
      {
        title: "DevSecOps Integration Bangalore",
        description: " - Continuous security testing in agile environments",
      },
    ],
    outro:
      "Whether you're a startup in Koramangala, an IT services company in Whitefield, or an enterprise in Electronic City, our cybersecurity audit company in Bangalore services ensure compliance with ISO 27001, SOC 2, and CERT-IN guidelines.",
  },
  {
    city: "Mumbai",
    intro:
      "ISECURION is a premier VAPT company in Mumbai and CERT-IN empanelled VAPT company in Mumbai, specializing in cybersecurity services for the financial services sector, e-commerce companies, and enterprises in India's financial capital.",
    services: [
      {
        title: "Banking & Financial VAPT Mumbai",
        description: " - RBI compliant security testing",
      },
      {
        title: "Payment Gateway Security Testing",
        description: " - PCI DSS compliance and payment system assessment",
      },
      {
        title: "Stock Exchange VAPT Mumbai",
        description: " - SEBI compliant cybersecurity audits",
      },
      {
        title: "Insurance Sector Security Testing",
        description: " - IRDAI compliance and customer data protection",
      },
      {
        title: "Fintech Application VAPT Mumbai",
        description: " - Security testing for digital payment and lending apps",
      },
      {
        title: "Trading Platform Penetration Testing",
        description: " - High-frequency trading system security",
      },
    ],
    outro:
      "From BKC to Lower Parel, our cybersecurity audit company in Mumbai services protect financial institutions as an RBI compliant VAPT company  and SEBI cybersecurity audit company.",
  },
  {
    city: "Chennai",
    intro:
      "ISECURION serves as a leading VAPT company in Chennai and certified CERT-IN empanelled VAPT company in Chennai, providing expert vulnerability assessment and penetration testing services to manufacturing, automotive, healthcare, and IT sectors in TamilNadu's capital.",
    services: [
      {
        title: "Manufacturing IT/OT Security Testing",
        description: " - Industrial control system and SCADA security",
      },
      {
        title: "Automotive Cybersecurity VAPT",
        description: " - Connected vehicle and automotive systems security",
      },
      {
        title: "Healthcare VAPT Chennai",
        description: "  - University and research institution VAPT",
      },
      {
        title: "ERP System Penetration Testing",
        description: " - SAP, Oracle, Microsoft Dynamics security",
      },
      {
        title: "Supply Chain Security Testing",
        description: " - Vendor security and third-party risk management",
      },
    ],
    outro:
      "Whether you're in OMR, Guindy, or Ambattur, our cybersecurity audit company in Chennai delivers comprehensive security testing for IT and OT environments.",
  },
  {
    city: "Hyderabad",
    intro:
      "ISECURION is a prominent VAPT company in Hyderabad and CERT-IN empanelled VAPT company in Hyderabad, serving pharmaceutical companies, IT services, biotech firms, and enterprises in Telangana's technology hub.",
    services: [
      {
        title: "Pharmaceutical IT Security Testing",
        description: " - GxP compliant systems and clinical trial data",
      },
      {
        title: "Biotech Security Assessment",
        description: " - Laboratory information systems and research data",
      },
      {
        title: "IT Services Company VAPT",
        description: " - Security testing for offshore development centers",
      },
      {
        title: "Government Sector Security Audits",
        description: " - CERT-IN compliant testing for state departments",
      },
      {
        title: "Startup Security Assessment Hyderabad",
        description: " - Cost-effective VAPT for emerging companies",
      },
      {
        title: "Enterprise Application Security",
        description: "  - Large-scale application portfolio testing",
      },
    ],
    outro:
      "From HITEC City to Gachibowli, our cybersecurity audit company Hyderabad services ensure comprehensive security coverage.",
  },
  {
    city: "Noida",
    intro:
      "ISECURION is a recognized VAPT company in Noida and CERT-IN empanelled VAPT company Noida, providing cybersecurity services to IT companies, BPOs, e-commerce firms, and startups in Delhi NCR's technology corridor.",
    services: [
      {
        title: "BPO/KPO Security Testing Noida",
        description: "Customer data protection and call center security",
      },
      {
        title: "E-commerce Platform VAPT",
        description: "Online marketplace and payment gateway security",
      },
      {
        title: "Startup Security Assessment",
        description: "Affordable VAPT for early-stage companies",
      },
      {
        title: "Remote Work Security Testing",
        description: "VPN, remote access, cloud infrastructure security",
      },
      {
        title: "Software Product Security",
        description: "Pre-release security testing for software products",
      },
      {
        title: "Mobile App VAPT Noida",
        description: "Android and iOS application security testing",
      },
    ],
    outro:
      "Whether you're in Sector 62, Sector 63, or Sector 135, our cybersecurity audit company Noida delivers comprehensive VAPT services.",
  },
  {
    city: "Gurgaon",
    intro:
      "ISECURION operates as a leading VAPT company in Gurgaon and CERT-IN empanelled VAPT company Gurgaon, serving multinational corporations, shared service centers, automotive companies, and enterprises in Haryana's corporate hub.",
    services: [
      {
        title: "Enterprise VAPT Gurgaon",
        description: "Large-scale security testing for Fortune 500 companies",
      },
      {
        title: "Automotive Industry Security",
        description: "Connected car systems and telematics security",
      },
      {
        title: "Shared Services Center Security",
        description: "Global capability center (GCC) assessment",
      },
      {
        title: "Real Estate Tech VAPT",
        description: "PropTech platforms and real estate management systems",
      },
      {
        title: "SOC 2 Compliance Testing",
        description: "SOC 2 Type II penetration testing",
      },
      {
        title: "ISO 27001 VAPT Gurgaon",
        description: "ISO 27001 compliance security testing",
      },
    ],
    outro:
      "From Cyber City to Udyog Vihar, our cybersecurity audit company Gurgaon provides enterprise-grade VAPT services.",
  },
  {
    city: "Kolkata",
    intro:
      "ISECURION serves as an established VAPT company in Kolkata and CERT-IN empanelled VAPT company Kolkata, providing cybersecurity services to IT companies, government organizations, educational institutions, and enterprises in West Bengal's capital.",
    services: [
      {
        title: "Government IT Security Testing",
        description: "State government and public sector VAPT",
      },
      {
        title: "Banking Sector VAPT Kolkata",
        description: "Regional bank and NBFC security testing",
      },
      {
        title: "Educational Institution Security",
        description: "University and e-learning platform VAPT",
      },
      {
        title: "Port & Logistics Security",
        description: "Port management and logistics IT system security",
      },
      {
        title: "Healthcare Security Testing",
        description: "Hospital management and patient data protection",
      },
      {
        title: "SME Security Assessment",
        description: "Cost-effective VAPT for small and medium enterprises",
      },
    ],
    outro:
      "Whether you're in Salt Lake, New Town, or Rajarhat, our cybersecurity audit company Kolkata delivers professional VAPT services.",
  },
  {
    city: "Kochi",
    intro:
      "ISECURION is a reliable VAPT company in Kochi and CERT-IN empanelled VAPT company Kochi, providing cybersecurity services to IT companies, startups, tourism sector, and enterprises in Kerala's commercial capital.",
    services: [
      {
        title: "IT Startup Security Testing Kochi",
        description: "Affordable VAPT for emerging technology companies",
      },
      {
        title: "Travel & Tourism Platform Security",
        description: "Booking systems and travel portals security",
      },
      {
        title: "Maritime IT Security",
        description: "Port management systems and shipping security",
      },
      {
        title: "Export Business Security",
        description: "Trade management and supply chain systems VAPT",
      },
      {
        title: "Educational Tech Security",
        description: "E-learning platforms and EdTech startup security",
      },
      {
        title: "Healthcare VAPT Kochi",
        description: "Medical tourism and hospital IT systems security",
      },
    ],
    outro:
      "From Infopark to Kakkanad, our cybersecurity audit company Kochi ensures comprehensive security testing.",
  },
];
const faqs = [
  {
    question: "What is VAPT and why is it important for my organization?",
    answer:
      "VAPT (Vulnerability Assessment and Penetration Testing) is a comprehensive security testing methodology that combines automated vulnerability scanning with manual penetration testing to identify security weaknesses in your IT infrastructure. A VAPT company in India like ISECURION performs systematic testing to discover vulnerabilities before attackers exploit them. It's important because it protects sensitive data, ensures regulatory compliance (RBI, SEBI, CERT-IN), prevents financial losses from breaches, maintains customer trust, and demonstrates security due diligence to stakeholders.",
  },
  {
    question:
      "What does CERT-IN empanelled mean and why should I choose a CERT-IN empanelled VAPT company?",
    answer:
      "CERT-IN empanelment means the cybersecurity company has been officially recognized and approved by the Indian Computer Emergency Response Team (CERT-IN), the national nodal agency for cybersecurity. Choosing a CERT-IN empanelled VAPT company ensures you work with an auditor who meets government-mandated security standards, follows approved methodologies, delivers reports recognized by regulators, and maintains the highest professional and ethical standards. For organizations in regulated sectors or working with government entities, CERT-IN empanelled auditors are often mandatory.",
  },
  {
    question:
      "What is the difference between Vulnerability Assessment and Penetration Testing?",
    answer:
      "Vulnerability Assessment is an automated process that scans systems to identify known vulnerabilities, misconfigurations, and security weaknesses. Penetration Testing goes deeper - it involves manual testing by certified ethical hackers who actively exploit vulnerabilities to determine real-world impact, test defenses, and demonstrate how attackers could compromise systems. The best VAPT company in India combines both approaches: automated scanning for comprehensive coverage and manual testing for accurate validation and exploitation testing.",
  },
  {
    question: "How often should VAPT be performed?",
    answer:
      "VAPT frequency depends on your industry, risk profile, and regulatory requirements. Generally, annual VAPT is recommended as a minimum. However, quarterly testing is advisable for high-risk organizations like BFSI sector. You should also conduct VAPT whenever you deploy new applications, make significant infrastructure changes, add new third-party integrations, experience security incidents, or undergo mergers/acquisitions. PCI DSS requires annual penetration testing, while RBI guidelines recommend periodic testing for financial institutions.",
  },
  {
    question: "Is VAPT mandatory in India?",
    answer:
      "VAPT is mandatory for several sectors in India. RBI mandates cybersecurity audits (including VAPT) for banks and financial institutions. SEBI requires VAPT for stock brokers and intermediaries. IRDAI recommends security testing for insurance companies. Payment card industry requires PCI DSS compliance which includes annual penetration testing. Government organizations often require CERT-IN empanelled auditors. Even if not legally mandated, VAPT is essential for protecting your business, meeting cyber insurance requirements, and demonstrating security to customers and partners.",
  },
  {
    question: "What are the CERT-IN audit requirements for companies?",
    answer:
      "CERT-IN requires organizations to implement cybersecurity measures including regular VAPT, security incident reporting within 6 hours, maintaining logs for 180 days, designated CISO, incident response plan, and security policy documentation. For critical infrastructure and government entities, CERT-IN audit services are mandatory. Organizations must engage CERT-IN empanelled companies for security audits to ensure compliance with national cybersecurity frameworks and demonstrate adherence to government standards",
  },
  {
    question: "How long does a VAPT audit take?",
    answer:
      "VAPT duration varies based on scope and complexity. A small web application might take 5-7 days, medium enterprise infrastructure 2-3 weeks, and large complex environments 4-6 weeks or more. Timeline includes planning, testing execution, analysis, and reporting phases. ISECURION as a professional penetration testing company India provides detailed timelines during scoping. We work efficiently to minimize business disruption while ensuring thorough security testing across all in-scope systems.",
  },
  {
    question: "Will VAPT testing disrupt my business operations?",
    answer:
      "Professional VAPT services are designed to minimize operational disruption. As an experienced VAPT company in India, we schedule testing during maintenance windows or off-peak hours for critical systems, use non-disruptive testing techniques where appropriate, maintain constant communication with your team, and can immediately halt testing if issues arise. Most testing occurs transparently without impacting end users. We coordinate closely with your IT team to ensure business continuity throughout the security assessment.",
  },
  {
    question: "What certifications should a good VAPT company have?",
    answer:
      "Top penetration testing companies should have CERT-IN empanelment for government recognition, ISO 27001 certification for information security management, and team members certified as OSCP (Offensive Security Certified Professional), CEH (Certified Ethical Hacker), CISSP, CISA, GPEN, or similar credentials. ISECURION holds CERT-IN empanelment and our team consists of internationally certified security professionals ensuring you receive expert VAPT services India that meet highest quality standards.",
  },
  {
    question: "How much does VAPT cost in India?",
    answer:
      "VAPT costs vary based on scope, number of applications/systems, complexity, testing depth, and compliance requirements. Simple web application VAPT might range ₹50,000-₹2,00,000, while comprehensive enterprise VAPT can cost ₹5,00,000-₹25,00,000+. Investment in professional VAPT services prevents expensive data breaches (average cost ₹17.9 crore according to IBM), ensures compliance avoiding regulatory penalties, and protects reputation. Contact ISECURION for detailed quote tailored to your specific requirements.",
  },
  {
    question: "Can you perform VAPT remotely or do you need onsite access?",
    answer:
      "As a nationwide VAPT company in India, we offer both remote and onsite testing options. Many VAPT services can be performed remotely with appropriate VPN/access arrangements, making it convenient and cost-effective. However, some assessments (wireless testing, physical security, certain network tests) require onsite presence. We serve clients across Bangalore, Mumbai, Chennai, Hyderabad, Noida, Gurgaon, Kolkata, Kochi with local teams available for onsite work when needed. Most engagements use a hybrid approach combining remote and selective onsite testing.",
  },
  {
    question: "What deliverables will I receive after VAPT?",
    answer:
      "ISECURION provides comprehensive VAPT reports including executive summary for management, detailed technical findings with proof-of-concept, risk rating (Critical/High/Medium/Low) for each vulnerability, step-by-step remediation guidance, compliance mapping to relevant standards (RBI/SEBI/PCI DSS/ISO 27001), retesting results after fixes, and CERT-IN compliant documentation. All reports meet regulatory requirements and audit standards. We also provide post-assessment support to help your team understand and fix identified vulnerabilities.",
  },
  {
    question: "How do I choose the best VAPT company for my organization?",
    answer:
      "Choose a VAPT company based on CERT-IN empanelment and government recognition, proven track record with verifiable client references, certified security professionals (OSCP, CEH, CISSP), industry-specific experience relevant to your sector, comprehensive methodology combining automated and manual testing, quality of sample reports and deliverables, post-assessment support and retesting, compliance expertise (RBI/SEBI/PCI DSS), transparent pricing and scope definition, and local presence for onsite support. ISECURION meets all these criteria as a leading CERT-IN empanelled VAPT company in India.",
  },
  {
    question: "What industries do you serve with VAPT services?",
    answer:
      "ISECURION provides industry-specific VAPT services across BFSI (banking, insurance, fintech) with RBI/SEBI compliance, IT & software companies including SaaS platforms, e-commerce and retail with PCI DSS compliance, healthcare protecting patient data, manufacturing and industrial with OT/IoT security, government and public sector, education institutions, telecom providers, and startups across all sectors. Our expertise as a top penetration testing company India spans diverse industries and compliance frameworks. ",
  },
  {
    question: "Why should I hire ISECURION as my VAPT company?",
    answer:
      "ISECURION stands out as the best VAPT company in India with CERT-IN empanelment ensuring government-recognized quality standards, 500+ successful VAPT audits across industries, certified team of OSCP, CEH, CISSP professionals, comprehensive coverage across all major Indian cities including Bangalore, Mumbai, Chennai, Hyderabad, Noida, Gurgaon, Kolkata, Kochi, expertise in regulatory compliance (RBI, SEBI, IRDAI, PCI DSS, ISO 27001), detailed actionable reports with remediation support, competitive pricing with transparent scope, and proven track record as a trusted cybersecurity audit company. Choose ISECURION to hire VAPT company in India that delivers real security value.",
  },
  {
    question:
      "What types of vulnerabilities are commonly found in VAPT assessments?",
    answer:
      "Common vulnerabilities discovered during VAPT include SQL injection, cross-site scripting (XSS), broken authentication, security misconfigurations, insecure direct object references, cross-site request forgery (CSRF), using components with known vulnerabilities, insufficient logging and monitoring, weak passwords and access controls, unpatched systems, API security flaws, cloud misconfigurations, and insecure data storage. Our VAPT company in India identifies these and provides detailed remediation guidance to strengthen your security posture. ",
  },
  {
    question: "Do you provide VAPT services for mobile applications?",
    answer:
      "Yes, ISECURION provides comprehensive mobile application VAPT services for both Android and iOS platforms. Our mobile app security testing includes static and dynamic analysis, reverse engineering, insecure data storage testing, API security assessment, authentication and session management testing, runtime manipulation, and platform-specific vulnerability assessment. We test mobile applications against OWASP Mobile Top 10 vulnerabilities and industry best practices to ensure your mobile apps are secure from sophisticated attacks.",
  },
  {
    question:
      "What is the difference between black box, white box, and grey box testing?",
    answer:
      "Black box testing simulates an external attacker with no prior knowledge of the system, testing from an outsider's perspective. White box testing provides full access to source code, architecture, and credentials, allowing comprehensive internal security assessment. Grey box testing combines both approaches with partial knowledge of the system, simulating an insider threat or compromised account scenario. As a professional penetration testing company India, ISECURION offers all three testing methodologies based on your security requirements and compliance needs.",
  },
  {
    question: "How do you ensure confidentiality during VAPT engagements?",
    answer:
      "ISECURION maintains strict confidentiality through comprehensive Non-Disclosure Agreements (NDAs), secure data handling procedures, restricted access to engagement data, encrypted communication channels, secure report delivery, data retention policies, background-verified security professionals, and ISO 27001 certified information security management practices. All VAPT findings, client data, and engagement details are treated with utmost confidentiality. Our CERT-IN empanelled status ensures we follow government-mandated security and confidentiality standards.",
  },
  {
    question:
      "What happens if critical vulnerabilities are discovered during VAPT?",
    answer:
      "When critical vulnerabilities are discovered, ISECURION immediately notifies your designated security team through secure communication channels. We provide detailed information about the vulnerability, potential impact, proof-of-concept demonstration, and immediate mitigation recommendations. Our VAPT company in India works closely with your team to prioritize remediation efforts, offers guidance on implementing fixes, and conducts retesting at no additional cost after remediation to verify that vulnerabilities have been successfully addressed. We maintain continuous communication throughout the remediation process.",
  },
];

function VaptServicesIndia() {
  return (
    <div className="bg-[#060D1B]">
      {/* hero section  */}
      <section
        className="w-full py-14 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${herobackground.src})` }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col items-center text-center">
          {/* Breadcrumb */}
          <InsightBreadcrumb currentPage="CERT-IN Empanelled VAPT Company India" />

          {/* Heading */}
          <h1 className="mt-8 text-white">
            CERT-IN Empanelled VAPT Company India | Best Penetration Testing
            Services
          </h1>

          <p className="mt-6 max-w-3xl sectionDescription text-[#D1D1D1]">
            Leading Vulnerability Assessment and Penetration Testing Services
            Across Bangalore, Mumbai, Chennai, Hyderabad, Noida, Gurgaon,
            Kolkata & Kochi
          </p>

          {/* Badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {badges.map((b) => (
              <span
                key={b.label}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold text-white ${b.color}`}
              >
                <Icon icon={b.icon} className="h-3.5 w-3.5" />
                {b.label}
              </span>
            ))}
          </div>

          {/* City pills */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {cities.map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1F6BFF]/40 bg-[#0F2A5C]/40 px-4 py-1.5 text-xs text-[#6EA8FF]"
              >
                <Icon icon="lucide:map-pin" className="h-3.5 w-3.5" />
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>
      {/* Best VAPT Company in India | CERT-IN Empanelled Security Auditor  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE] max-w-3xl">
              Best VAPT Company in India | CERT-IN Empanelled Security Auditor
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              ISECURION is a leading{" "}
              <span className="text-[#FFFFFF] font-bold">
                CERT-IN empanelled VAPT company in India
              </span>
              , providing comprehensive Vulnerability Assessment and Penetration
              Testing services to organizations across Bangalore, Mumbai,
              Chennai, Hyderabad, Noida, Gurgaon, Kolkata, Kochi, and other
              major cities.
            </p>
          </div>
          <div className="mt-10 p-6 space-y-2 bg-[#051533] border border-[#0066FF0F] rounded-xl">
            <div className="flex items-center gap-3">
              <Icon
                icon="bxs:check-shield"
                className="h-6 w-6 shrink-0 text-[#1F6BFF]"
              />
              <h3 className="text-base sm:text-lg md:text-xl  font-bold text-[#1F6BFF]">
                Why ISECURION is the Top Penetration Testing Company in India
              </h3>
            </div>
            <p className="text-[#D1D1D1] sectionDescription">
              As a CERT-IN empanelled cybersecurity company and trusted CERT-IN
              approved VAPT company, ISECURION delivers enterprise-grade
              vulnerability assessment and penetration testing services that
              identify critical security gaps before attackers can exploit them.
              Our team of certified ethical hackers and security professionals
              conduct thorough security audits across networks, web
              applications, mobile applications, APIs, cloud infrastructure, and
              IoT systems.
            </p>
            <p className="text-[#D1D1D1] sectionDescription">
              Whether you're seeking a VAPT company in Bangalore for your tech
              startup, a penetration testing company in Mumbai for your
              financial services firm, or a CERT-IN empanelled auditor in
              Chennai, Hyderabad, Noida, Gurgaon, Kolkata, or Kochi - ISECURION
              provides the expertise and compliance you need to protect your
              digital assets and meet regulatory requirements including RBI,
              SEBI, IRDAI, PCI DSS, ISO 27001, and SOC 2.
            </p>
          </div>
        </div>
      </section>
      {/* stats  */}
      <section className="bg-[#08152899] border-t border-[#13304F] border-b">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className={`text-3xl sm:text-4xl font-medium ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#B1B2B4]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Comprehensive VAPT Services India  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div>
            <h2 className="text-[#FEFEFE]">
              Comprehensive VAPT Services India
            </h2>
            <p className="text-[#D1D1D1] sectionDescription">
              Complete vulnerability assessment and penetration testing services
              covering all aspects of your IT infrastructure
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {vaptServices.map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center rounded-xl border border-[#DEE2E61F] bg-[#0E1223] px-6 py-8 text-center "
              >
                <Icon
                  icon={item.icon}
                  className={`h-8 w-8 ${item.iconColor}`}
                />
                <h3 className="mt-4 text-base sm:text-lg font-medium leading-snug text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-[27px] text-[#D1D1D1]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Why Choose ISECURION as Your VAPT Company in India?  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE] max-w-3xl">
              Why Choose ISECURION as Your VAPT Company in India?
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              What makes us the most trusted CERT-IN empanelled VAPT company and
              cybersecurity audit company across India
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyChoose.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-end rounded-xl bg-[#0E1623] border border-[#DEE2E614] p-6"
              >
                <Icon
                  icon={item.icon}
                  className={`h-6 w-6 ${item.iconColor}`}
                />
                <h3 className="mt-5 text-base sm:text-lg font-semibold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base font-normal leading-[28px] text-[#D1D1D1]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Industries We Serve with VAPT Services  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">
              Industries We Serve with VAPT Services
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Industry-specific penetration testing and cybersecurity audit
              services across sectors.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industries.map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center rounded-xl border border-[#DEE2E614] bg-[#0E1623] px-5 py-6 text-center "
              >
                <Icon
                  icon={item.icon}
                  className={`h-6 w-6 ${item.iconColor}`}
                />
                <h3 className="mt-3 text-base sm:text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base font-normal leading-[28px] text-[#D1D1D1]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">
              City-Wise VAPT Services Across India
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Local presence with national expertise - CERT-IN empanelled VAPT
              company serving major Indian cities.
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {cityBlocks.map((block) => (
              <article
                key={block.city}
                className="rounded-2xl bg-[#0E1523] p-6 sm:p-8 border-l-4 border-[#006AFF]"
              >
                <div className="flex items-start gap-3">
                  <Icon
                    icon="boxicons:location-filled"
                    className="mt-1 h-6 w-6 shrink-0 text-[#1F6BFF]"
                  />
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold leading-snug text-[#006AFF]">
                    VAPT Company in {block.city} | CERT-IN Empanelled Auditor{" "}
                    {block.city}
                  </h3>
                </div>

                <p className="mt-4 max-w-6xl text-sm sm:text-base leading-7 text-gray-300">
                  {block.intro}
                </p>

                <h4 className="mt-6 text-base sm:text-lg font-semibold text-[#006AFF]">
                  VAPT Services in {block.city} Include:
                </h4>

                <ul className="mt-3 max-w-6xl space-y-2.5">
                  {block.services.map((s) => (
                    <li
                      key={s.title}
                      className="flex items-start gap-2.5 text-base sm:text-lg leading-7 text-[#D1D1D1]"
                    >
                      <Icon
                        icon="mdi:check-circle"
                        className="mt-1.5 h-4 w-4 shrink-0 text-[#3B9E6A]"
                      />
                      <span>
                        <strong className="font-semibold text-white">
                          {s.title}
                        </strong>{" "}
                        – {s.description}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 max-w-6xl text-sm sm:text-base font-normal leading-7 text-[#D1D1D1]">
                  {block.outro}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        variant="insight"
        // eyebrow="FAQ'S"
        title="Frequently Asked Questions: VAPT Services"
        faqs={faqs}
      />
      <InsightCTA
        heading="Ready to Secure Your Organization?"
        paragraph="Partner with India's leading CERT-IN empanelled VAPT company for comprehensive cybersecurity protection."
        buttons={[
          {
            href: "/company/contact",
            content: (
              <>
                Get Your VAPT Quote Now
                <Icon icon="ep:right" width={20} aria-hidden="true" />
              </>
            ),
          },
        ]}
      ></InsightCTA>
    </div>
  );
}

export default VaptServicesIndia;
