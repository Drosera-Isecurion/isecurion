"use client";
import type { ReactNode } from "react";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const afterthought = [
  {
    label: "Expanding Attack Surface:",
    text: "Every connected device is a potential entry point. A single compromised IoT device can give attackers lateral access to your entire network.",
  },
  {
    label: "Limited Built-in Security:",
    text: "Many IoT devices ship with hardcoded credentials, unencrypted communication, and no provision for firmware updates - making them easy targets.",
  },
  {
    label: "Regulatory Pressure:",
    text: "Industries such as healthcare, finance, and critical infrastructure face growing compliance obligations around connected device security.",
  },
];

const testingAreas = [
  {
    title: "Device Firmware",
    description:
      "Analysis of embedded firmware for hardcoded credentials, insecure encryption, and outdated components.",
  },
  {
    title: "Communication Protocols",
    description:
      "Testing of MQTT, CoAP, Zigbee, BLE, and other IoT protocols for unencrypted traffic and injection vulnerabilities.",
  },
  {
    title: "Hardware Interfaces",
    description:
      "Physical security assessment including exposed debug ports, JTAG/UART interfaces, and hardware tampering risks.",
  },
  {
    title: "Mobile Applications",
    description:
      "Security testing of companion mobile apps for insecure APIs, improper authentication, and data leakage.",
  },
  {
    title: "Cloud & API Backend",
    description:
      "Assessment of cloud infrastructure, REST APIs, and data storage systems connected to the IoT ecosystem.",
  },
];

const businessRisks = [
  {
    title: "Data Breaches",
    description:
      "IoT devices often collect sensitive data such as personal information, operational metrics, and confidential business data. Attackers can exploit vulnerabilities to access or steal this data.",
  },
  {
    title: "Device Hijacking",
    description:
      "Hackers can take control of vulnerable IoT devices and manipulate their functions, leading to operational disruptions or physical safety risks in industrial and healthcare environments.",
  },
  {
    title: "Botnet Attacks",
    description:
      "Compromised IoT devices are frequently used in large-scale Distributed Denial-of-Service (DDoS) attacks, causing widespread disruption to organizations and internet infrastructure.",
  },
  {
    title: "Unauthorized Access",
    description:
      "Weak authentication mechanisms may allow attackers to access connected systems or internal networks, using IoT devices as a pivot point for deeper network intrusion.",
  },
  {
    title: "Compliance Violations",
    description:
      "Organizations handling sensitive data must comply with regulations such as GDPR, HIPAA, and industry security standards. Security vulnerabilities in IoT devices can lead to compliance violations and significant legal penalties.",
    wide: true,
  },
];

const challenges = [
  {
    icon: "mdi:help-rhombus-outline",
    color: "#E24B4A",
    title: "No Standardized Security",
    description:
      "Many IoT devices are developed without standardized security frameworks, leading to inconsistent security posture across different vendors and product lines.",
  },
  {
    icon: "mdi:battery-low",
    color: "#F5B700",
    title: "Limited Device Resources",
    description:
      "IoT devices often have limited processing power and memory, which restricts the implementation of advanced security controls such as full encryption or real-time monitoring agents.",
  },
  {
    icon: "mdi:share-variant-outline",
    color: "#2F7BF6",
    title: "Complex Ecosystems",
    description:
      "IoT environments include multiple interconnected components - sensors, gateways, cloud platforms, and mobile apps - each presenting its own security attack surface.",
  },
  {
    icon: "mdi:file-code-outline",
    color: "#19C3E6",
    title: "Firmware Vulnerabilities",
    description:
      "Outdated or insecure firmware can introduce critical vulnerabilities. Many devices never receive security updates after deployment, leaving known flaws permanently unpatched.",
  },
  {
    icon: "mdi:wifi-off",
    color: "#8A94A6",
    title: "Insecure Protocols",
    description:
      "Unencrypted communication channels allow attackers to intercept data or inject malicious commands. Many IoT protocols were designed for performance, not security.",
  },
  {
    icon: "mdi:cog-outline",
    color: "#E24B4A",
    title: "Poor Device Management",
    description:
      "Lack of secure device provisioning, monitoring, and patch management significantly increases the security risk across IoT deployments at scale.",
  },
];

const methodology = [
  {
    title: "Planning and Scoping",
    description:
      "Defining the scope of the IoT penetration testing engagement - asset identification, threat modeling, security requirement analysis, and testing scope definition in collaboration with your team.",
  },
  {
    title: "Reconnaissance & Information Gathering",
    description:
      "Network scanning, device enumeration, protocol analysis, and firmware extraction to build a complete picture of the IoT ecosystem and its attack surface.",
  },
  {
    title: "Vulnerability Assessment",
    description:
      "Analysis of collected data to identify weak authentication, insecure APIs, hardcoded credentials, outdated libraries, and misconfigured services across all IoT components.",
  },
  {
    title: "Exploitation",
    description:
      "Attempting to exploit identified vulnerabilities to determine actual impact - unauthorized device access, firmware manipulation, data interception, and privilege escalation.",
  },
  {
    title: "Post-Exploitation Analysis",
    description:
      "Evaluating the full impact of successfully exploited vulnerabilities to help organizations understand how attackers could leverage weaknesses to compromise critical systems.",
  },
  {
    title: "Reporting and Remediation",
    description:
      "Detailed security assessment report including identified vulnerabilities, risk severity ratings, proof of concept, and remediation recommendations. Our experts assist with implementing corrective security measures.",
  },
];

const testingTypes = [
  {
    icon: "mdi:chip",
    color: "#2F7BF6",
    title: "Device Hardware Security Testing",
    description:
      "Hardware testing evaluates the physical security of IoT devices, identifying weaknesses such as exposed debug ports (JTAG, UART), unsecured interfaces, and hardware tampering vulnerabilities.",
  },
  {
    icon: "mdi:file-document-outline",
    color: "#3D9F6B",
    title: "Firmware Security Testing",
    description:
      "Firmware analysis detects vulnerabilities such as hardcoded passwords, insecure encryption mechanisms, outdated components, and insecure boot processes through static and dynamic analysis techniques.",
  },
  {
    icon: "mdi:wifi",
    color: "#19C3E6",
    title: "Network Communication Testing",
    description:
      "Analysis of how IoT devices communicate with servers, mobile apps, and other devices - checking for unencrypted traffic, man-in-the-middle attack possibilities, and protocol vulnerabilities.",
  },
  {
    icon: "mdi:cellphone-sound",
    color: "#F5B700",
    title: "Mobile Application Security Testing",
    description:
      "Many IoT devices are controlled through mobile applications. We test these for vulnerabilities such as insecure APIs, improper authentication, sensitive data storage, and insecure communication.",
  },
  {
    icon: "mdi:cloud-check-outline",
    color: "#E24B4A",
    title: "Cloud Platform Security Testing",
    description:
      "IoT devices connect to cloud platforms for data storage and analytics. Security testing ensures that cloud infrastructure, APIs, and storage are properly secured against unauthorized access.",
  },
];

const industries = [
  {
    icon: "mdi:heart-pulse",
    color: "#E24B4A",
    title: "Healthcare",
    description:
      "Connected medical devices and healthcare IoT systems store sensitive patient data. Security vulnerabilities can compromise patient safety and privacy, with direct HIPAA compliance implications.",
  },
  {
    icon: "mdi:city-variant-outline",
    color: "#2F7BF6",
    title: "Smart Cities",
    description:
      "Smart infrastructure such as traffic management systems, surveillance networks, and environmental sensors require strong security measures to protect public safety and city operations.",
  },
  {
    icon: "mdi:cog",
    color: "#F5B700",
    title: "Manufacturing",
    description:
      "Industrial IoT systems control production processes and machinery. A cyberattack could disrupt operations, cause physical damage, or compromise worker safety across factory environments.",
  },
  {
    icon: "mdi:car",
    color: "#3D9F6B",
    title: "Automotive",
    description:
      "Connected vehicles and telematics systems are vulnerable to cyber threats if security is not properly implemented, with potential risks ranging from data theft to remote vehicle manipulation.",
  },
  {
    icon: "mdi:shopping",
    color: "#19C3E6",
    title: "Retail",
    description:
      "Retail businesses use IoT devices for inventory management, customer analytics, and smart payment systems - all of which handle sensitive financial and customer data requiring strong security controls.",
  },
  {
    icon: "mdi:lightning-bolt",
    color: "#E6EDF7",
    title: "Energy and Utilities",
    description:
      "Smart grids and connected energy infrastructure must be protected from cyber threats that could disrupt essential services or cause cascading failures in critical national infrastructure.",
  },
];

const benefits = [
  {
    icon: "mdi:shield-alert-outline",
    color: "#2F7BF6",
    title: "Identify Vulnerabilities Early",
    description:
      "Penetration testing identifies weaknesses before they can be exploited by cybercriminals - addressing security issues during development is dramatically cheaper than remediation after a breach.",
  },
  {
    icon: "mdi:lock",
    color: "#3D9F6B",
    title: "Protect Sensitive Data",
    description:
      "IoT devices often handle sensitive personal and operational information. Security testing ensures that data remains protected from unauthorized access and interception.",
  },
  {
    icon: "mdi:cube-outline",
    color: "#19C3E6",
    title: "Improve Product Security",
    description:
      "Manufacturers can integrate security improvements during the product development lifecycle, reducing the risk of product recalls and reputational damage caused by post-launch security failures.",
  },
  {
    icon: "mdi:account-group",
    color: "#F5B700",
    title: "Build Customer Trust",
    description:
      "Demonstrating strong security practices builds trust with customers and stakeholders - increasingly a competitive differentiator as buyers prioritize security in connected device procurement.",
  },
  {
    icon: "mdi:clipboard-check",
    color: "#E24B4A",
    title: "Ensure Regulatory Compliance",
    description:
      "Security assessments help organizations meet compliance requirements across frameworks including OWASP IoT Top 10, NIST IoT Security Guidelines, GDPR, HIPAA, and ISO 27001.",
  },
];

const bestPractices = [
  {
    title: "Implement Strong Authentication",
    description:
      "Use secure authentication mechanisms such as multi-factor authentication and unique device credentials. Eliminate default passwords before any device is deployed in a production environment.",
  },
  {
    title: "Secure Communication Channels",
    description:
      "Encrypt all communication between IoT devices and backend systems using current TLS standards. Validate certificates properly to prevent man-in-the-middle attacks.",
  },
  {
    title: "Regular Firmware Updates",
    description:
      "Ensure firmware updates are delivered securely via signed, verified update mechanisms, and applied regularly. Build over-the-air (OTA) update capability into all connected devices.",
  },
  {
    title: "Network Segmentation",
    description:
      "Separate IoT devices from critical enterprise networks. Place devices on dedicated network segments with strict firewall policies to limit the blast radius of a potential compromise.",
  },
  {
    title: "Continuous Monitoring",
    description:
      "Monitor IoT devices for suspicious activities or anomalies. Implement logging and alerting capabilities to detect unusual behavior patterns that may indicate an active compromise or reconnaissance attempt.",
    wide: true,
  },
];

const standards = [
  {
    name: "OWASP IoT Top 10",
    relevance:
      "The definitive reference for IoT vulnerability categories - weak passwords, insecure network services, insecure ecosystem interfaces, lack of secure update mechanisms, and more.",
  },
  {
    name: "NIST IoT Security Guidelines",
    relevance:
      "Comprehensive security guidelines from the US National Institute of Standards covering device identity, configuration, data protection, and logical access to interfaces.",
  },
  {
    name: "ISO 27001",
    relevance:
      "Information security management standard applicable to organizations developing or deploying connected devices, covering asset management, access control, and cryptography.",
  },
  {
    name: "GDPR",
    relevance:
      "IoT devices collecting personal data of EU residents must meet GDPR requirements for data minimization, encryption, access controls, and breach notification.",
  },
  {
    name: "HIPAA",
    relevance:
      "Healthcare IoT devices handling protected health information (PHI) must implement administrative, physical, and technical safeguards required under HIPAA Security Rule.",
  },
  {
    name: "PCI DSS",
    relevance:
      "IoT payment devices and retail infrastructure that processes cardholder data must meet PCI DSS requirements for encryption, authentication, and vulnerability management.",
  },
];

const whyIsecurion = [
  {
    icon: "mdi:tools",
    color: "#3D9F6B",
    title: "Advanced Testing Tools",
    description:
      "We use industry-leading tools and methodologies to identify vulnerabilities effectively, combining automated scanning with deep manual testing for thorough coverage.",
  },
  {
    icon: "mdi:layers",
    color: "#19C3E6",
    title: "Full-Stack IoT Coverage",
    description:
      "Our testing covers hardware, firmware, networks, mobile applications, APIs, and cloud infrastructure - providing a complete security assessment across the entire IoT ecosystem.",
  },
  {
    icon: "mdi:account-check",
    color: "#2F7BF6",
    title: "Experienced Security Experts",
    description:
      "Our team consists of certified cybersecurity professionals with extensive hands-on experience in IoT security testing across hardware, firmware, protocols, and cloud platforms.",
  },
  {
    icon: "mdi:tune-variant",
    color: "#F5B700",
    title: "Customized Solutions",
    description:
      "We tailor our testing approach based on each organization's unique IoT architecture, ensuring testing scope is relevant to your specific devices, threat model, and industry.",
  },
  {
    icon: "mdi:file-document",
    color: "#E24B4A",
    title: "Actionable Reporting",
    description:
      "ISECURION provides clear and actionable security reports with vulnerability findings, severity ratings, proof of concept, and prioritized remediation guidance that helps teams fix issues efficiently.",
  },
  {
    icon: "mdi:earth",
    color: "#8A94A6",
    title: "Global IoT Security Services",
    description:
      "While based in Bangalore, ISECURION provides IoT security testing services for organizations worldwide - supporting product companies, startups, and enterprises across North America, Europe, Middle East, and Southeast Asia.",
  },
];

const cities = [
  {
    color: "#2F7BF6",
    title: "IoT Security Testing in Bangalore",
    description:
      "Bangalore is India's IoT product development capital. We partner with hardware startups, IoT SaaS companies, and embedded device manufacturers in Whitefield, Electronics City, and Koramangala to secure connected devices before launch.",
  },
  {
    color: "#3D9F6B",
    title: "IoT Security Testing in Mumbai",
    description:
      "Mumbai's BFSI, healthcare, and retail sectors are rapidly deploying connected devices. ISECURION provides IoT VAPT services for financial technology IoT deployments, smart retail systems, and connected healthcare infrastructure across Mumbai and Navi Mumbai.",
  },
  {
    color: "#19C3E6",
    title: "IoT Security Testing in Delhi & NCR",
    description:
      "Delhi NCR - including Noida, Gurugram, and Faridabad - hosts a large concentration of IoT system integrators, smart building developers, and government technology projects requiring comprehensive IoT security assessments.",
  },
  {
    color: "#F5B700",
    title: "IoT Security Testing in Hyderabad",
    description:
      "Hyderabad's growing technology and pharma sectors are adopting IoT for smart manufacturing, laboratory automation, and connected healthcare devices. ISECURION supports IoT product companies and enterprises across HITEC City and Cyberabad.",
  },
  {
    color: "#E24B4A",
    title: "IoT Security Testing in Chennai",
    description:
      "Chennai's automotive, manufacturing, and port logistics industries are significant IoT adopters. ISECURION provides industrial IoT (IIoT) security testing and connected device assessments for manufacturers and engineering companies across Chennai and Tamil Nadu.",
  },
  {
    color: "#8A94A6",
    title: "IoT Security Testing in Pune",
    description:
      "Pune's manufacturing and automotive sector is one of India's largest IIoT adopters. We provide embedded security testing, industrial control system security assessments, and IoT VAPT services for product companies and factories across the Pune-Pimpri-Chinchwad corridor.",
  },
  {
    color: "#2F7BF6",
    title: "IoT Security Testing in Kolkata",
    description:
      "Kolkata and the eastern India region are seeing increasing IoT adoption in logistics, port operations, and public infrastructure. ISECURION extends its IoT security testing coverage to enterprises and government technology projects in Kolkata and West Bengal.",
  },
  {
    color: "#3D9F6B",
    title: "IoT Security Testing in Ahmedabad",
    description:
      "Ahmedabad and the Gujarat industrial corridor represent a major IIoT growth market. ISECURION provides IoT penetration testing for textile, chemical, and pharmaceutical manufacturers deploying connected sensors and automation systems across Gujarat.",
  },
  {
    color: "#19C3E6",
    title: "IoT Security Testing in Kochi & Other Cities",
    description:
      "ISECURION also serves clients in Kochi, Jaipur, Chandigarh, Coimbatore, Indore, Bhopal, Nagpur, Visakhapatnam, Surat, Vadodara, Lucknow, and all other Indian cities - remotely or through on-site engagement as required.",
  },
];

const faqs = [
  {
    question: "What is IoT penetration testing?",
    answer:
      "IoT penetration testing is a specialized security assessment that identifies vulnerabilities in IoT devices, firmware, communication protocols, mobile applications, APIs, and supporting cloud infrastructure by simulating real-world cyberattacks. The objective is to uncover security weaknesses before attackers can exploit them.",
  },
  {
    question: "Why is IoT security important for businesses?",
    answer:
      "IoT devices often handle sensitive data and control critical systems. Security vulnerabilities can lead to data breaches, device hijacking, unauthorized network access, botnet recruitment, operational disruptions, and compliance violations. As IoT adoption grows, so does the potential impact of a security incident involving connected devices.",
  },
  {
    question: "How often should IoT penetration testing be conducted?",
    answer:
      "IoT security testing should be performed before product deployment and periodically after major firmware updates, architectural changes, or significant additions to the IoT ecosystem. Annual testing is recommended as a minimum for production deployments, with additional testing triggered by major changes.",
  },
  {
    question: "What are the most common IoT vulnerabilities found during testing?",
    answer:
      "Common vulnerabilities include weak or hardcoded authentication credentials, insecure APIs without proper authorization, unencrypted communication channels, outdated firmware with known CVEs, exposed debug interfaces (JTAG/UART), insecure over-the-air update mechanisms, and insufficient data protection at rest and in transit. These map closely to the OWASP IoT Top 10.",
  },
  {
    question: "How long does IoT penetration testing take?",
    answer:
      "The duration depends on the complexity of the IoT ecosystem and number of components in scope. A focused assessment of a single device with its companion app and cloud backend typically requires 1–2 weeks. A comprehensive assessment covering multiple device types, protocols, and backend infrastructure may require 3–5 weeks. ISECURION provides a scoping estimate after an initial discovery call.",
  },
  {
    question: "What deliverables are provided after IoT penetration testing?",
    answer:
      "ISECURION provides a detailed security assessment report including all identified vulnerabilities with severity ratings (Critical, High, Medium, Low), proof of concept evidence, technical descriptions, and prioritized remediation recommendations. An executive summary is also provided for leadership and board-level communication. Our experts are available to assist in implementing corrective security measures.",
  },
  {
    question: "Do you need physical access to the device for IoT penetration testing?",
    answer:
      "Physical access is required for hardware security testing - including assessment of debug ports, hardware interfaces, and chip-level security. For network, firmware, API, and mobile application testing, physical access is not always required. ISECURION works with clients to determine the best testing logistics, including options for device shipping or on-site testing in Bangalore.",
  },
  {
    question: "Can IoT penetration testing be done for products still in development?",
    answer:
      "Yes - and it is strongly recommended. Conducting security testing during the development phase (secure-by-design) is significantly more cost-effective than remediating vulnerabilities after product launch. ISECURION can integrate into your SDLC to provide security guidance, threat modelling, and iterative security testing as the product evolves.",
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
    <p className="mt-4 max-w-[1160px] text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
      {children}
    </p>
  );
}

/** Card with a short teal bar on the left edge of the title. */
function AccentCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="h-full rounded-lg bg-[#0E1422] px-6 py-6 transition-colors duration-300 hover:bg-[#121A2C]">
      <div className="relative">
        <span className="absolute -left-6 top-0.5 h-5 w-[2px] bg-[#19D3D3]" />
        <h3 className="text-[16px] font-medium leading-snug text-white sm:text-[17px]">
          {title}
        </h3>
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
  className = "",
}: {
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div
      className={`h-full rounded-2xl border border-[#1C2537] px-7 py-7 transition-colors duration-300 hover:border-[#2B3954] ${className}`}
    >
      <h3 className="text-[17px] font-bold text-white sm:text-[19px]">
        {title}
      </h3>
      <p className="mt-2.5 text-[14px] leading-[1.7] text-[#8C97B5] sm:text-[16px]">
        {description}
      </p>
    </div>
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
      <Icon icon={icon} width={48} style={{ color }} />
      <h3 className="mt-4 text-[17px] font-semibold text-white sm:text-[19px]">
        {title}
      </h3>
      <p className="mt-2.5 text-[13px] leading-[1.6] text-[#C1C7D3] sm:text-[14px]">
        {description}
      </p>
    </div>
  );
}

/** Icon grid that centres an unfinished last row on large screens. */
function CenteredGrid({ children }: { children: ReactNode }) {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-6">{children}</div>
  );
}

function GridItem({ children }: { children: ReactNode }) {
  return (
    <div className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
      {children}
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
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-20">
          <div className="flex justify-center">
            <InsightBreadcrumb currentPage="IoT Penetration Testing Services in India" />
          </div>
          <h1 className="mx-auto mt-8 max-w-[860px] text-center text-[26px] font-medium leading-[1.4] text-white sm:text-[36px] lg:text-[40px]">
            IoT Penetration Testing Services in India Secure Connected Devices
            with ISECURION
          </h1>
        </div>
      </section>

      {/* INTRODUCTION */}
      <Section className="mt-14 sm:mt-20">
        <SectionTitle>Introduction</SectionTitle>
        <div className="mt-5 max-w-[1170px] space-y-6 text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[17px]">
          <p>
            The rapid adoption of Internet of Things (IoT) technologies has
            transformed industries across the world. From smart homes and
            healthcare devices to industrial automation systems and connected
            vehicles, IoT has become a critical component of modern digital
            infrastructure. However, as organizations embrace connected devices,
            they also introduce a vast new attack surface that cybercriminals
            actively target.
          </p>
          <p>
            Security breaches involving IoT devices have increased significantly
            in recent years. Weak authentication, insecure firmware, exposed
            APIs, and poorly configured networks can allow attackers to exploit
            vulnerabilities and gain unauthorized access to sensitive data or
            critical systems.
          </p>
          <p>
            To address these risks, organizations must implement proactive
            security measures such as{" "}
            <strong className="font-semibold text-white">
              IoT Penetration Testing.
            </strong>{" "}
            IoT penetration testing helps identify vulnerabilities in devices,
            communication protocols, firmware, and backend systems before
            attackers can exploit them.
          </p>
          <p>
            At <strong className="font-semibold text-white">ISECURION</strong>,
            we provide advanced IoT Penetration Testing Services across India -
            including Bangalore, Mumbai, Delhi, Hyderabad, Chennai, Pune,
            Kolkata, Ahmedabad, Noida, Gurugram, Jaipur, Kochi, and all major
            cities - helping startups, enterprises, healthcare providers,
            manufacturers, and technology companies secure their connected
            devices and IoT ecosystems. Our cybersecurity experts simulate
            real-world cyberattacks against IoT devices to identify weaknesses,
            assess risk exposure, and deliver actionable remediation strategies
            that protect organizations from potential cyber threats.
          </p>
        </div>

        <div className="mt-14 rounded-lg border border-[#13263A] border-l-[3px] border-l-[#19D3D3] bg-[#0A1B2A] px-6 py-7 sm:px-7">
          <p className="text-[14px] font-semibold text-white sm:text-[15px]">
            Why IoT Security Cannot Be an Afterthought
          </p>
          <div className="mt-5 space-y-5">
            {afterthought.map((item) => (
              <p
                key={item.label}
                className="text-[13px] font-semibold leading-[1.75] text-[#C1C7D3] sm:text-[15px]"
              >
                <span className="text-white">{item.label}</span> {item.text}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* WHAT IS IOT PENTEST */}
      <Section className="mt-10">
        <SectionTitle>What is IoT Penetration Testing?</SectionTitle>
        <Lead>
          IoT Penetration Testing is a specialized cybersecurity assessment that
          evaluates the security of Internet of Things devices and ecosystems
          by simulating real-world cyberattacks. The objective is to identify
          vulnerabilities in hardware, firmware, communication protocols, mobile
          applications, APIs, and backend systems that support connected
          devices.
        </Lead>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testingAreas.map((area) => (
            <AccentCard key={area.title} {...area} />
          ))}
        </div>
        <p className="mt-12 max-w-[1160px] text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
          By performing comprehensive IoT penetration testing, organizations
          can detect vulnerabilities early and implement effective mitigation
          strategies before devices are deployed in production environments.
        </p>
      </Section>

      {/* WHY CRITICAL */}
      <Section className="mt-10">
        <SectionTitle>Why IoT Security is Critical for Businesses</SectionTitle>
        <Lead>
          The number of IoT devices deployed globally is expected to exceed
          billions in the coming years. These devices are used in sectors such
          as healthcare, finance, manufacturing, transportation, smart cities,
          and energy infrastructure. However, many IoT devices are designed with
          limited security features, making them attractive targets for
          cybercriminals.
        </Lead>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {businessRisks.map((risk) => (
            <OutlineCard
              key={risk.title}
              title={risk.title}
              description={risk.description}
              className={risk.wide ? "md:col-span-2 md:pb-14" : ""}
            />
          ))}
        </div>
      </Section>

      {/* CHALLENGES */}
      <Section className="mt-10">
        <SectionTitle>IoT Security Challenges Organizations Face</SectionTitle>
        <Lead>
          Securing IoT ecosystems presents several unique challenges due to the
          diverse nature of connected devices and technologies involved.
        </Lead>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      {/* METHODOLOGY */}
      <Section className="mt-10">
        <SectionTitle>Our IoT Penetration Testing Methodology</SectionTitle>
        <Lead>
          ISECURION follows a structured and industry-recognized methodology to
          perform IoT penetration testing. Our approach evaluates every layer of
          the IoT ecosystem to identify vulnerabilities and security weaknesses
          across hardware, firmware, network, application, and cloud
          components.
        </Lead>

        <ol className="relative mt-16">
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
                    right ? "md:col-start-2" : "md:col-start-1 md:text-right"
                  }
                >
                  <p className="text-[14px] tracking-[0.18em] text-[#19D3D3]">
                    Phase {phase}
                  </p>
                  <h3 className="mt-2 text-[20px] font-medium text-white sm:text-[24px]">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-3 max-w-[520px] text-[13px] leading-[1.8] text-[#C1C7D3] sm:text-[16px] ${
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

      {/* TYPES OF TESTING */}
      <Section className="mt-10">
        <SectionTitle>Types of IoT Security Testing We Perform</SectionTitle>
        <Lead>
          ISECURION provides multiple types of IoT penetration testing services
          tailored to different components of IoT ecosystems.
        </Lead>
        <CenteredGrid>
          {testingTypes.map((t) => (
            <GridItem key={t.title}>
              <IconCard {...t} />
            </GridItem>
          ))}
        </CenteredGrid>
      </Section>

      {/* INDUSTRIES */}
      <Section className="mt-10">
        <SectionTitle>Industries That Need IoT Penetration Testing</SectionTitle>
        <Lead>
          IoT security is critical across multiple industries. ISECURION helps
          organizations across these sectors secure their IoT environments and
          meet their regulatory security obligations.
        </Lead>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {industries.map((ind) => (
            <div
              key={ind.title}
              className="rounded-md bg-black px-4 py-4 transition-colors duration-300 hover:bg-[#0B0F18] sm:px-5"
            >
              <h3 className="flex items-center gap-2 text-[16px] font-semibold text-white">
                <Icon icon={ind.icon} width={18} style={{ color: ind.color }} />
                {ind.title}
              </h3>
              <p className="mt-2.5 max-w-[540px] text-[13px] leading-[1.6] text-[#C9CED8] sm:text-[14px]">
                {ind.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* BENEFITS */}
      <Section className="mt-10">
        <SectionTitle>Benefits of IoT Penetration Testing</SectionTitle>
        <CenteredGrid>
          {benefits.map((b) => (
            <GridItem key={b.title}>
              <IconCard {...b} />
            </GridItem>
          ))}
        </CenteredGrid>
      </Section>

      {/* BEST PRACTICES */}
      <Section className="mt-10">
        <SectionTitle>IoT Security Best Practices</SectionTitle>
        <Lead>
          In addition to penetration testing, organizations should implement
          several best practices to strengthen their overall IoT security
          posture.
        </Lead>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {bestPractices.map((p) => (
            <OutlineCard
              key={p.title}
              title={p.title}
              description={p.description}
              className={p.wide ? "md:col-span-2 md:pb-14" : ""}
            />
          ))}
        </div>
      </Section>

      {/* COMPLIANCE TABLE */}
      <Section className="mt-10">
        <SectionTitle>IoT Security Compliance and Standards</SectionTitle>
        <Lead>
          IoT security testing often supports compliance with industry
          standards and regulatory frameworks. ISECURION helps organizations
          align their IoT security practices with these frameworks during the
          penetration testing engagement.
        </Lead>

        {/* Desktop table */}
        <div className="mt-10 hidden overflow-hidden border border-[#2A3247] md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#C990EE] text-[15px] font-semibold text-[#0B1022]">
                <th className="w-[28%] border-r border-[#2A3247] px-2 py-2.5">
                  Standard / Framework
                </th>
                <th className="px-2 py-2.5">Relevance to IoT Security</th>
              </tr>
            </thead>
            <tbody className="bg-[#0A0E1C]">
              {standards.map((s) => (
                <tr key={s.name} className="align-top">
                  <td className="border-r border-[#2A3247] px-2 py-3 text-[15px] font-semibold text-[#D7DCE5]">
                    {s.name}
                  </td>
                  <td className="px-2 py-3 text-[15px] leading-[1.6] text-[#C9CED8]">
                    {s.relevance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="mt-8 space-y-4 md:hidden">
          {standards.map((s) => (
            <div
              key={s.name}
              className="rounded-lg border border-[#2A3247] bg-[#0A0E1C] p-4"
            >
              <p className="text-[14px] font-semibold text-[#C990EE]">
                {s.name}
              </p>
              <p className="mt-2 text-[13px] leading-[1.7] text-[#C9CED8]">
                {s.relevance}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* WHY ISECURION */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[640px]">
          Why Choose ISECURION for IoT Penetration Testing
        </SectionTitle>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyIsecurion.map((w) => (
            <IconCard key={w.title} {...w} />
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <FAQSection
        variant="insight"
        title={
          <>
            Frequently Asked Questions: IoT Penetration
            <br className="hidden sm:block" /> Testing
          </>
        }
        faqs={faqs}
      />

      {/* ACROSS INDIA */}
      <Section className="mb-10 mt-10">
        <SectionTitle>IoT Penetration Testing Services Across India</SectionTitle>
        <Lead>
          ISECURION delivers IoT penetration testing and connected device
          security assessments across all major cities and technology hubs in
          India. Whether you are a product company in Bangalore&apos;s tech
          corridor, a manufacturer in Pune&apos;s industrial belt, a healthcare
          provider in Mumbai, or a smart infrastructure operator anywhere in
          India, our security experts provide the same depth and quality of
          assessment - onsite or remotely.
        </Lead>
        <div className="mt-10 grid gap-x-10 gap-y-10 px-0 sm:grid-cols-2 sm:px-4 lg:grid-cols-3">
          {cities.map((city) => (
            <div key={city.title}>
              <h3 className="flex items-center gap-1.5 text-[16px] font-semibold text-white">
                <Icon
                  icon="mdi:map-marker"
                  width={18}
                  style={{ color: city.color }}
                />
                {city.title}
              </h3>
              <p className="mt-2.5 text-[13px] leading-[1.6] text-[#C1C7D3] sm:text-[14px]">
                {city.description}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}

export default Page;
