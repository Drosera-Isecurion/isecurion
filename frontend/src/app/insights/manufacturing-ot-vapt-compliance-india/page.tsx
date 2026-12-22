import heroBg from "../../../assets/insights/manufacturing-ot-vapt-compliance-india/bg.png";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { Icon } from "@iconify/react";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";

const manufacturingTechnologies = [
  {
    title: "Industrial Control Systems (ICS)",
    text: "PLCs, DCS, and RTUs managing production processes.",
  },
  {
    title: "SCADA Systems",
    text: "Centralized monitoring and control across facilities.",
  },
  {
    title: "Manufacturing Execution Systems",
    text: "MES platforms tracking production workflows.",
  },
  {
    title: "Cloud-Based ERP",
    text: "Enterprise resource planning and analytics platforms.",
  },
  {
    title: "Remote Access Systems",
    text: "Vendor and maintenance remote connectivity.",
  },
  {
    title: "Industrial IoT & Robotics",
    text: "Connected sensors, devices, and automated systems.",
  },
];

const manufacturingTargetReasons = [
  {
    title: "Production Downtime = Revenue Loss",
    description:
      "Every hour of production shutdown directly impacts revenue, making manufacturers willing to pay ransoms to restore operations quickly.",
  },
  {
    title: "Legacy OT Systems",
    description:
      "Many OT systems are legacy, unpatched, and lack modern security controls, making them easy targets for exploitation.",
  },
  {
    title: "Weaker Security Than IT",
    description:
      "Security controls in OT environments are often weaker than IT environments due to operational constraints and availability requirements.",
  },
  {
    title: "High-Pressure Decision Making",
    description:
      "Ransomware attackers know manufacturers are under pressure to restore operations quickly, increasing likelihood of ransom payment.",
  },
];

const otVaptComparisonCards = [
  {
    title: "Non-Intrusive Testing",
    description:
      "Testing must be carefully controlled to avoid disrupting production or causing safety issues.",
  },
  {
    title: "Availability is Critical",
    description:
      "OT systems prioritize uptime; testing must not cause operational interruptions.",
  },
  {
    title: "Specialized Expertise Required",
    description:
      "Deep understanding of industrial protocols, PLCs, SCADA, and OT architectures.",
  },
  {
    title: "Business Impact Focus",
    description:
      "Risk assessment based on potential production and safety impact.",
  },
];

const complianceAuditAndReadinessServices = [
  {
    title: "ISO 27001 Audit and Certification Readiness",
    description:
      "Complete ISMS implementation support, gap analysis, documentation preparation, and audit facilitation for manufacturing environments.",
  },
  {
    title: "Cyber Risk Assessments & ISMS Implementation",
    description:
      "Comprehensive risk assessment across IT and OT assets with tailored security frameworks for manufacturing operations.",
  },
  {
    title: "Vendor and Supply-Chain Security Assessments",
    description:
      "Third-party risk evaluation, vendor security questionnaires, and supply chain vulnerability assessments.",
  },
  {
    title: "Internal Audits and Gap Analysis",
    description:
      "Regular internal security audits identifying compliance gaps and providing remediation guidance.",
  },
];
const businessBenefitsOfVapt = [
  {
    title: "Reduced Production Downtime",
    icon: "bi:clock",
    iconColor: "text-[#0D6EFD]",
    description:
      "Proactive vulnerability identification prevents ransomware and cyber incidents that halt operations",
  },
  {
    title: "Improved OT System Reliability",
    icon: "bi:gear",
    iconColor: "text-[#198754]",
    description:
      "Enhanced security controls ensure stable, predictable manufacturing operations",
  },
  {
    title: "Stronger Defense Against Ransomware",
    icon: "bi:shield-check",
    iconColor: "text-[#FFC107]",
    description:
      "Multi-layered security approach significantly reduces ransomware risk",
  },
  {
    title: "Increased Customer & Partner Confidence",
    icon: "bi:people",
    iconColor: "text-[#0DCAF0]",
    description:
      "Security certifications strengthen relationships and enable new business opportunities",
  },
  {
    title: "Faster Compliance Certification",
    icon: "carbon:meter",
    iconColor: "text-[#DC3545]",
    description:
      "Streamlined audit processes and expert guidance accelerate compliance timelines",
  },
  {
    title: "Lower Long-Term Security Costs",
    icon: "streamline:graph-arrow-decrease",
    iconColor: "text-[#6C757D]",
    description:
      "Proactive security is more cost-effective than incident response and recovery",
  },
];

const complianceRequirementCards = [
  {
    title: "ISO/IEC 27001 - Information Security Management",
    icon: "bi:award",
    iconColor: "text-[#0D6EFD]",
    description:
      "ISO 27001 helps manufacturers establish a structured Information Security Management System (ISMS) covering both IT and OT assets.",
    items: [
      "Comprehensive security framework",
      "Risk assessment and treatment",
      "Continuous improvement processes",
      "Required by many enterprise customers",
    ],
  },
  {
    title: "NIST Cybersecurity Framework",
    icon: "bi:shield-check",
    iconColor: "text-[#198754]",
    description:
      "Many manufacturers adopt the NIST Cybersecurity Framework to improve:",
    items: [
      "Risk management across IT and OT",
      "Incident response capabilities",
      "Overall cyber resilience",
      "Alignment with global best practices",
    ],
  },
  {
    title: "CERT-In Guidelines",
    icon: "bi:flag",
    iconColor: "text-[#FFC107]",
    description:
      "Indian manufacturers must adhere to CERT-In directives related to:",
    items: [
      "Cyber incident reporting (within 6 hours)",
      "Security event logging",
      "Secure system configurations",
      "Vulnerability disclosure",
      "Log retention and monitoring",
      "Cybersecurity audits",
    ],
    fullWidth: true,
  },
];

const manufacturingVaptServices = [
  {
    title: "OT & ICS Vulnerability Assessment",
    icon: "bi:cpu",
    items: [
      "PLC and controller security reviews",
      "Network architecture and segmentation analysis",
      "Access control and authentication evaluation",
      "Industrial protocol security assessment",
    ],
  },
  {
    title: "OT & IT Penetration Testing",
    icon: "bi:shield-slash",
    items: [
      "Controlled attack simulations",
      "Lateral movement and privilege escalation testing",
      "Risk validation based on real-world scenarios",
      "IT-OT convergence security testing",
    ],
  },
  {
    title: "SCADA Security Testing",
    icon: "bi:display",
    items: [
      "Protocol-level security testing",
      "Remote access and HMI security assessments",
      "SCADA network architecture review",
      "Operator workstation hardening",
    ],
  },
  {
    title: "Industrial IoT Security Assessment",
    icon: "bi:router",
    items: [
      "IIoT device and gateway security testing",
      "Wireless communication assessment",
      "Firmware and configuration reviews",
      "Sensor network security evaluation",
    ],
  },
  {
    title: "Cloud & Hybrid Manufacturing Security",
    icon: "bi:cloud-check",
    items: [
      "Security testing for cloud-based ERP and MES",
      "Secure IT-OT-cloud integration assessments",
      "Cloud infrastructure configuration review",
      "Data flow and access control validation",
    ],
  },
  {
    title: "Risk Prioritization & Remediation",
    icon: "bi:graph-up-arrow",
    items: [
      "Business-impact-driven risk scoring",
      "Practical, OT-safe remediation roadmap",
      "Executive and technical reporting",
      "Ongoing security improvement guidance",
    ],
  },
];

const otConceptCards = [
  {
    title: "What Is Operational Technology (OT)?",
    icon: "eva:settings-2-outline",
    intro:
      "Operational Technology refers to hardware and software systems that control and monitor physical processes in manufacturing plants. These systems manage:",
    featured: true,
    keyCharacteristic:
      "OT systems are designed with a primary focus on availability, reliability, and safety, often with minimal built-in cybersecurity protections.",
    items: [
      { label: "", text: "Production lines and assembly units" },
      { label: "", text: "Robotics and automation equipment" },
      { label: "", text: "Power and energy systems" },
      { label: "", text: "Environmental and safety controls" },
    ],
  },
  {
    title: "Industrial Control Systems (ICS)",
    icon: "heroicons:cpu-chip",
    intro: "ICS manage industrial processes using:",
    featured: false,
    keyCharacteristic: null,
    items: [
      {
        label: "PLCs (Programmable Logic Controllers):",
        text: "Control specific equipment and processes",
      },
      {
        label: "DCS (Distributed Control Systems):",
        text: "Manage complex, distributed processes",
      },
      {
        label: "RTUs (Remote Terminal Units):",
        text: "Enable remote monitoring and control",
      },
    ],
  },
  {
    title: "SCADA Systems",
    icon: "coolicons:monitor-duocolor",
    intro: "SCADA (Supervisory Control and Data Acquisition) systems provide:",
    featured: false,
    keyCharacteristic: null,
    items: [
      {
        label: "",
        text: "Centralized visibility and control across distributed manufacturing operations",
      },
      { label: "", text: "Real-time monitoring of production processes" },
      { label: "", text: "Historical data collection and analysis" },
      { label: "", text: "Alarm management and operator interfaces" },
    ],
  },
];

const ransomwareImpactCards = [
  {
    title: "Sudden Production Stoppages",
    description:
      "Complete halt of manufacturing operations costing millions per hour",
  },
  {
    title: "Loss of Operational Data",
    description:
      "Encryption of critical production data and system configurations",
  },
  {
    title: "Contractual Penalties",
    description:
      "Failure to meet delivery commitments resulting in financial penalties.",
  },
  {
    title: "Safety Risks",
    description:
      "Uncontrolled systems creating hazardous conditions for workers.",
  },
];

const legacyOTVulnerabilities = [
  {
    risk: "Cannot be easily patched:",
    detail: "Operational constraints prevent regular updates",
  },
  {
    risk: "Use default or hard-coded credentials:",
    detail: "Well-known passwords across industry",
  },
  {
    risk: "Lack encryption and authentication:",
    detail: "Cleartext protocols exposing sensitive data",
  },
  {
    risk: "Run outdated operating systems:",
    detail: "Windows XP, Windows 7 in production environments",
  },
];

const itOtConvergenceRisks = [
  {
    riskArea: "Inadequate Network Segmentation",
    securityImpact:
      "IT malware spreading to OT systems, compromising production",
  },
  {
    riskArea: "Shared Authentication Systems",
    securityImpact: "IT credential compromise enabling OT system access",
  },
  {
    riskArea: "Uncontrolled Data Flows",
    securityImpact: "Sensitive operational data exposure through IT networks",
  },
  {
    riskArea: "Unified Management Platforms",
    securityImpact: "Single point of compromise affecting both IT and OT",
  },
];

const faqs = [
  {
    question: "What is OT VAPT for manufacturing companies?",
    answer:
      "OT VAPT (Operational Technology Vulnerability Assessment and Penetration Testing) is specialized security testing for industrial control systems, SCADA, PLCs, and other manufacturing systems. Unlike traditional IT VAPT, OT testing requires deep understanding of industrial protocols, safety requirements, and operational constraints to identify vulnerabilities without disrupting production.",
  },
  {
    question: "Why is cybersecurity critical for manufacturing plants?",
    answer:
      "Cyber incidents in manufacturing can cause complete production shutdowns, damage critical machinery, create safety hazards for employees, and result in severe financial losses. With increasing digitization and IT-OT convergence, manufacturing plants face growing cyber threats including ransomware, industrial espionage, and supply chain attacks. Strong cybersecurity is essential to protect operations, ensure business continuity, and maintain competitive advantage.",
  },
  {
    question: "How often should manufacturing companies conduct VAPT?",
    answer:
      "Manufacturing companies should conduct VAPT at least annually for comprehensive assessments, quarterly for critical OT systems, after major system changes or upgrades, before connecting new equipment or vendors, and when required by compliance frameworks or customer contracts. Regular testing ensures continuous protection against evolving threats.",
  },
  {
    question:
      "Is OT penetration testing safe for live production environments?",
    answer:
      "Yes, when conducted by experienced OT security professionals using controlled, risk-aware methodologies. ISECURION follows industry best practices including comprehensive pre-testing planning, staged approach starting with passive assessments, coordination with operations teams, testing during maintenance windows when possible, and immediate rollback procedures. Safety and operational continuity are always prioritized.",
  },
  {
    question: "What cybersecurity standards apply to Indian manufacturers?",
    answer:
      "Indian manufacturers typically need to comply with ISO/IEC 27001 (Information Security Management), NIST Cybersecurity Framework (especially for global supply chains), CERT-In guidelines (incident reporting, logging, monitoring), industry-specific standards (automotive, pharmaceuticals, etc.), and customer-mandated security requirements. The specific standards depend on industry sector, customers, and export markets.",
  },
  {
    question: "Does ISO 27001 include OT systems?",
    answer:
      "Yes. ISO 27001 scope should include all information assets, including operational technology systems. The ISMS must address security controls for ICS, SCADA, PLCs, and other OT components. Manufacturing companies need to consider both IT and OT systems in their risk assessments, control implementations, and compliance audits.",
  },
  {
    question: "How does ransomware impact manufacturing operations?",
    answer:
      "Ransomware can encrypt critical production data, lock operators out of control systems, halt entire production lines, corrupt historical data and recipes, disrupt supply chain coordination, and create contractual penalties for missed deliveries. Recovery can take days to weeks, costing millions in lost production. Beyond immediate impact, ransomware damages customer relationships and may require extensive system rebuilds.",
  },
  {
    question: "Can VAPT prevent cyber attacks completely?",
    answer:
      "VAPT significantly reduces cyber risk but cannot guarantee complete prevention. It identifies and helps remediate vulnerabilities before attackers exploit them, validates security controls, provides defense-in-depth, and improves overall security posture. VAPT should be part of a comprehensive security program including network segmentation, access controls, monitoring, incident response, and security awareness training.",
  },
  {
    question: "Do manufacturing SMEs need cybersecurity audits?",
    answer:
      "Yes. Small and medium manufacturing enterprises are increasingly targeted because they often have weaker security controls than large enterprises but are integrated into valuable supply chains. SMEs need cybersecurity audits to protect their operations, meet customer security requirements, qualify for contracts with larger manufacturers, comply with evolving regulations, and avoid business-threatening cyber incidents.",
  },
  {
    question: "How long does a manufacturing OT VAPT engagement take?",
    answer:
      "A typical manufacturing OT VAPT engagement takes 2-4 weeks depending on facility size, number of production lines, system complexity, and testing scope. This includes pre-assessment planning (3-5 days), on-site passive assessment (1 week), controlled active testing (1 week), and reporting (3-5 days). Large, multi-site facilities may require 6-8 weeks for comprehensive assessment.",
  },
  {
    question: "What deliverables does ISECURION provide after VAPT?",
    answer:
      "ISECURION provides comprehensive executive summary for leadership, detailed technical report with findings and evidence, risk-prioritized vulnerability list with CVSS scores, practical remediation guidance considering operational constraints, network architecture recommendations, security improvement roadmap, and re-testing services to validate fixes. All reports are tailored to manufacturing environments and business context.",
  },
  {
    question: "Can VAPT impact production or safety?",
    answer:
      "Professional OT VAPT providers like ISECURION use carefully controlled methodologies to minimize any risk to production or safety. We conduct extensive pre-assessment planning, begin with passive monitoring, coordinate closely with operations teams, test during approved windows, have immediate rollback procedures, and never perform actions that could cause safety issues. Production continuity and worker safety are always the top priorities.",
  },
  {
    question: "Does ISECURION support compliance certification audits?",
    answer:
      "Yes. ISECURION provides comprehensive support for ISO 27001, NIST CSF, and other compliance certifications. We conduct gap analyses, implement required controls, prepare documentation, perform internal audits, and coordinate with certification bodies. Our team has extensive experience preparing manufacturing organizations for successful certification audits.",
  },
  {
    question: "How does VAPT improve operational resilience?",
    answer:
      "VAPT strengthens operational resilience by identifying single points of failure, validating backup and recovery procedures, testing incident response capabilities, improving network segmentation to contain incidents, hardening critical systems against attacks, and creating security awareness among operations teams. This comprehensive approach ensures manufacturing operations can withstand and quickly recover from cyber incidents.",
  },
  {
    question: "How can manufacturers get started with ISECURION?",
    answer:
      "Getting started is simple: contact ISECURION through our website or phone, schedule a free consultation to discuss your manufacturing environment and security concerns, receive a customized proposal aligned with your operational constraints and budget, and begin with a scoped assessment. We work collaboratively with your team throughout the engagement to ensure minimal disruption and maximum security improvement.",
  },
];

function page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060D1B] text-white max-sm:[&_p]:leading-[1.7]">
      {" "}
      <section
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg.src})` }}
      >
        <div className="mx-auto flex min-h-[420px] max-w-6xl flex-col items-center px-4 pb-14 pt-12 text-center sm:px-6 sm:pb-16 sm:pt-16 lg:px-8">
          <InsightBreadcrumb currentPage="Manufacturing & OT VAPT" />
          <h1 className="mt-8 max-w-[916px] ">
            VAPT & Cybersecurity Compliance for Manufacturing and OT Sector in
            India: A Comprehensive Guide for Industrial Security
          </h1>
        </div>
      </section>
      <div className="bg-[#060D1B]">
        <section className="mt-2 mx-auto max-w-7xl px-4 py-6 sm:mt-8 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="mex-w-[951px]">
            Introduction: Cybersecurity Has Become a Business-Critical
            Requirement for Manufacturing
          </h2>

          <div className="mt-6 space-y-6 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[16px]">
            <p>
              India's manufacturing sector is undergoing a rapid digital
              transformation. With the adoption of Industry 4.0, smart
              factories, automation, Industrial Internet of Things (IIoT),
              robotics, cloud-based ERP systems, and connected production
              environments, manufacturers are achieving higher efficiency,
              visibility, and scalability than ever before.
            </p>

            <p>
              However, this digital evolution has also significantly expanded
              the cyber attack surface, especially within Operational Technology
              (OT) environments. Manufacturing companies in Bangalore and across
              India are now prime targets for ransomware attacks, industrial
              espionage, unauthorized system access, insider threats, and
              supply-chain compromises.
            </p>

            <p>
              Unlike traditional IT breaches, a cyber incident in a
              manufacturing or OT environment can lead to:
            </p>

            <ul className="list-disc space-y-1 pl-6">
              <li>Complete production shutdowns</li>
              <li>Damage to critical machinery</li>
              <li>Safety risks for employees</li>
              <li>Regulatory non-compliance</li>
              <li>Severe financial and reputational losses</li>
            </ul>

            <p>
              As a result, cybersecurity is no longer just an IT concern - it is
              a core business and operational priority for manufacturing
              organizations.
            </p>

            <p>
              <strong className="font-semibold text-white">ISECURION</strong>{" "}
              provides specialized VAPT and compliance services for
              manufacturing and OT environments, helping organizations identify
              vulnerabilities, validate security controls, and achieve
              regulatory compliance without disrupting production operations.
            </p>
          </div>
        </section>

        <section className="mt-4 mx-auto max-w-7xl px-4 py-6 sm:mt-8 sm:px-6 sm:py-14 lg:px-8">
          <h2>Manufacturing Cybersecurity Landscape in India</h2>
          <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[16px]">
            India is fast emerging as a global manufacturing powerhouse driven
            by initiatives such as Make in India, Digital India, and Production
            Linked Incentive (PLI) schemes. Manufacturing hubs such as
            Bangalore, Pune, Chennai, Hyderabad, Mumbai, Ahmedabad, Coimbatore,
            and NCR are witnessing rapid adoption of automation and digital
            technologies.
          </p>
        </section>

        <section className="mt-4 mx-auto max-w-7xl px-4 py-6 sm:mt-8 sm:px-6 sm:py-14 lg:px-8">
          <h2>Digitization of Manufacturing Operations</h2>
          <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[16px]">
            Modern manufacturing environments typically include:
          </p>

          <div className="mt-[42px] grid gap-x-[28px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-[42px]">
            {manufacturingTechnologies.map((location) => (
              <article
                key={location.title}
                className="relative min-h-[100px] rounded-[8px] border border-[#0B15301F] self-stretch p-4 sm:p-5 lg:p-[20px] bg-[#66666614]"
              >
                <h3 className="-ml-4 border-l-[3px] border-[#0FEADB] pl-4 text-[13px] font-medium leading-[1.4] text-white sm:-ml-5 sm:pl-5 sm:text-[15px] sm:leading-[27px] 2xl:text-[18px] lg:-ml-[20px] lg:pl-[20px]">
                  {location.title}
                </h3>
                <p className="mt-[18px] text-[12px] leading-[1.65] text-[#D1D1D1] sm:text-[13px] 2xl:text-[15px]">
                  {location.text}
                </p>
              </article>
            ))}
          </div>

          <aside className="mt-10 flex gap-3 rounded-xl border-l-4 border-[#E3A51E] bg-[#191A1D] px-4 py-5 sm:mt-14 sm:gap-4 sm:px-5 sm:py-6">
            <Icon
              icon="mdi:alert"
              width={22}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#F4B72A]"
            />
            <p className="text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7 2xl:text-[16px]">
              <strong className="font-semibold text-white">
                Critical Risk:
              </strong>{" "}
              While these interconnected systems enhance productivity, they also
              increase exposure to cyber threats - especially when IT and OT
              networks are poorly segmented or inadequately secured.
            </p>
          </aside>
        </section>

        <section className="mt-4 mx-auto max-w-7xl px-4 py-6 sm:mt-8 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[951px]">
            Why Manufacturing Is a High-Value Target for Cyberattacks
          </h2>
          <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[16px]">
            Cybercriminals increasingly target manufacturing organizations
            because:
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {manufacturingTargetReasons.map((reason) => (
              <article
                key={reason.title}
                className="h-full rounded-[16px] border border-[#96A5FF29] bg-[#060D1B] p-5 sm:p-6 md:min-h-[130px]"
              >
                <h3 className="text-[15px] font-semibold leading-6 text-white sm:text-[16px] 2xl:text-[17px]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.65] text-[#9AA6CB] sm:text-[15px] 2lx:text-[16px]">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-4 mx-auto max-w-7xl px-4 py-6 sm:mt-8 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[951px]">
            Understanding OT, ICS, and SCADA in Manufacturing Environments
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {otConceptCards.map((concept) => (
              <article
                key={concept.title}
                className={`grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 gap-y-4 rounded-[16px] border border-[#E5E5E51C] bg-[#0E1623] p-5 sm:p-6 ${
                  concept.featured ? "lg:col-span-2" : ""
                }`}
              >
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-[#EEF2FF] text-[#0F66EA]">
                  <Icon icon={concept.icon} width={22} aria-hidden="true" />
                </span>
                <h3 className="self-center text-[15px] font-semibold leading-6 text-white sm:text-[16px]">
                  {concept.title}
                </h3>
                <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-2">
                  <p className="text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px]">
                    {concept.intro}
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-[13px] leading-[1.8] text-[#D1D1D1] sm:text-[15px]">
                    {concept.items.map((item) => (
                      <li key={item.label || item.text}>
                        {item.label && (
                          <>
                            <strong className="font-semibold text-white">
                              {item.label}
                            </strong>{" "}
                          </>
                        )}
                        {item.text}
                      </li>
                    ))}
                  </ul>
                  {concept.keyCharacteristic && (
                    <p className="mt-5 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px]">
                      <strong className="font-semibold text-white">
                        Key Characteristic:
                      </strong>{" "}
                      {concept.keyCharacteristic}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-4 mx-auto max-w-7xl px-4 py-6 sm:mt-8 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[898px]">
            Key Cybersecurity Threats Facing Manufacturing & OT Systems
          </h2>
          <h3 className="mt-8 text-[18px] font-medium leading-7 text-[#FEFEFE] sm:mt-10 sm:text-[22px] ">
            1. Ransomware Attacks on Manufacturing Plants
          </h3>
          <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
            Ransomware has become one of the most disruptive cyber threats to
            manufacturing. Attackers often gain initial access through IT
            systems and later move into OT environments.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {ransomwareImpactCards.map((impact) => (
              <article
                key={impact.title}
                className="min-h-[100px] rounded-[18px] border border-[#96A5FF29] bg-[#060D1B] p-5 sm:p-7"
              >
                <h4 className="text-[15px] font-semibold leading-6 text-white sm:text-[16px] 2xl:text-[17px]">
                  {impact.title}
                </h4>
                <p className="mt-2 text-[13px] leading-[1.65] text-[#9AA6CB] sm:text-[15px]">
                  {impact.description}
                </p>
              </article>
            ))}
          </div>

          <h3 className="mt-10 text-[18px] font-medium leading-7 text-[#FEFEFE] sm:mt-12 sm:text-[22px]">
            2. Legacy OT System Vulnerabilities
          </h3>
          <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
            Many manufacturing plants still operate legacy OT systems that:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
            {legacyOTVulnerabilities.map((vulnerability) => (
              <li key={vulnerability.risk}>
                {vulnerability.risk} {vulnerability.detail}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
            These weaknesses make them easy targets for attackers.
          </p>

          <h3 className="mt-10 text-[18px] font-medium leading-7 text-[#FEFEFE] sm:mt-12 sm:text-[22px]">
            3. IT - OT Convergence Risks
          </h3>
          <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
            As manufacturing organizations integrate IT and OT networks for
            efficiency, poor segmentation can allow attackers to move laterally
            between environments, escalating the impact of a breach.
          </p>

          <div className="mt-8 hidden overflow-x-auto rounded-[4px] md:block">
            <table className="w-full min-w-[640px] border-collapse text-left text-[13px] leading-[1.65] text-[#D1D1D1] sm:text-[15px]">
              <caption className="sr-only">
                IT and OT convergence risks and their security impacts
              </caption>
              <thead className="bg-[#CE8FEC] text-[#080B14]">
                <tr>
                  <th
                    scope="col"
                    className="border-x border-[#96A5FF29] px-2 py-2 text-left font-semibold sm:px-3"
                  >
                    Risk Area
                  </th>
                  <th
                    scope="col"
                    className="border-x border-[#96A5FF29] px-2 py-2 text-left font-semibold sm:px-3"
                  >
                    Security Impact
                  </th>
                </tr>
              </thead>
              <tbody>
                {itOtConvergenceRisks.map((risk) => (
                  <tr key={risk.riskArea}>
                    <th
                      scope="row"
                      className="border-x border-[#96A5FF29] px-2 py-2 text-left font-semibold sm:px-3"
                    >
                      {risk.riskArea}
                    </th>
                    <td className="border-x border-[#96A5FF29] px-2 py-2 sm:px-3">
                      {risk.securityImpact}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-3 md:hidden">
            {itOtConvergenceRisks.map((risk) => (
              <article
                key={risk.riskArea}
                className="rounded-[8px] border border-[#96A5FF29] bg-[#060D1B] p-4"
              >
                <h4 className="text-[14px] font-semibold leading-5 text-white">
                  {risk.riskArea}
                </h4>
                <p className="mt-2 text-[13px] leading-[1.65] text-[#D1D1D1]">
                  {risk.securityImpact}
                </p>
              </article>
            ))}
          </div>

          <h3 className="mt-10 text-[18px] font-medium leading-7 text-[#FEFEFE] sm:mt-12 sm:text-[22px]">
            4. Supply Chain and Third-Party Access Risks
          </h3>
          <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
            Vendors, system integrators, and remote maintenance providers often
            have privileged access. Weak security practices by third parties can
            introduce significant risk:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
            <li>Unmonitored remote access sessions</li>
            <li>Shared vendor credentials across multiple clients</li>
            <li>Lack of multi-factor authentication</li>
            <li>No audit trails for vendor activities</li>
          </ul>

          <h3 className="mt-10 text-[18px] font-medium leading-7 text-[#FEFEFE] sm:mt-12 sm:text-[22px]">
            5. Insider Threats
          </h3>
          <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
            Employees or contractors with legitimate access may accidentally or
            intentionally expose systems to cyber risks through:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
            <li>Connecting unauthorized USB devices</li>
            <li>Misconfiguring critical systems</li>
            <li>Bypassing security controls for convenience</li>
            <li>Intentional sabotage or data theft</li>
          </ul>
        </section>

        <section className="mt-4 mx-auto max-w-7xl px-4 py-6 sm:mt-8 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[898px]">
            Why Manufacturing Companies in Bangalore & India Need VAPT
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article className="rounded-[6px] border border-[#DADADA0A] bg-[#060D1B] px-6 py-7 sm:px-8 sm:py-8">
              <div className="flex items-center gap-4 sm:block">
                <Icon
                  icon="material-symbols:search"
                  className="h-8 w-8 shrink-0 text-[#0D6EFD] sm:h-12 sm:w-12"
                  aria-hidden="true"
                />
                <h3 className="text-[18px] font-semibold leading-7 text-white sm:mt-5 sm:text-[19px] sm:leading-8">
                  What Is VAPT?
                </h3>
              </div>
              <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
                Vulnerability Assessment &amp; Penetration Testing (VAPT) is a
                proactive security approach that identifies, validates, and
                prioritizes vulnerabilities by simulating real-world cyber
                attacks.
              </p>
              <p className="mt-7 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
                For manufacturing environments, VAPT combines automated scanning
                with manual testing to uncover vulnerabilities in both IT and OT
                systems while maintaining operational safety.
              </p>
            </article>

            <article className="rounded-[10px] border border-[#DADADA0A] bg-[#060D1B] px-6 py-7 sm:px-8 sm:py-8">
              <div className="flex items-center gap-4 sm:block">
                <Icon
                  icon="lucide:shield-check"
                  className="h-8 w-8 shrink-0 text-[#198754] sm:h-12 sm:w-12"
                  aria-hidden="true"
                />
                <h3 className="text-[18px] font-semibold leading-7 text-white sm:mt-5 sm:text-[19px] sm:leading-8">
                  Why VAPT Is Essential for Manufacturing
                </h3>
              </div>
              <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
                VAPT helps manufacturing organizations:
              </p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
                <li>Identify OT and IT vulnerabilities before attackers do</li>
                <li>Reduce the risk of ransomware and malware attacks</li>
                <li>Protect intellectual property and operational data</li>
                <li>Ensure production continuity</li>
                <li>
                  Meet customer, partner, and regulatory security expectations
                </li>
              </ul>
            </article>
          </div>

          <div className="mt-12 sm:mt-16">
            <h3 className="text-[20px] font-semibold leading-8 text-[#FEFEFE] sm:text-[24px] sm:leading-9">
              OT VAPT vs Traditional IT VAPT
            </h3>
            <p className="mt-4 text-[14px] leading-6 text-[#D1D1D1] sm:text-[18px] sm:leading-7">
              OT VAPT differs significantly from IT-focused testing:
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
              {otVaptComparisonCards.map((card) => (
                <article
                  key={card.title}
                  className="min-h-[120px] rounded-[19px] border border-[#96A5FF29] bg-[#060D1B] px-4 py-5 sm:px-6 sm:py-7 sm:min-h-[170px] sm:px-8 sm:py-8"
                >
                  <h4 className="text-[15px] font-semibold leading-6 text-white sm:text-[16px] 2xl:text-[17px]">
                    {card.title}
                  </h4>
                  <p className="mt-3 text-[13px] sm:text-[15px] leading-7 text-[#9AA6CB]">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-4 mx-auto max-w-7xl px-4 py-6 sm:mt-8 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[951px]">
            Compliance Requirements for Manufacturing Companies in India
          </h2>
          <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[16px]">
            Manufacturing organizations in India must comply with multiple
            cybersecurity and data protection expectations, particularly when
            operating in regulated industries or global supply chains.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {complianceRequirementCards.map((card) => (
              <article
                key={card.title}
                className={`rounded-[5px] border border-[#DADADA0A] bg-[#060D1B] p-6 sm:p-8 ${
                  card.fullWidth ? "lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-center gap-4 sm:block">
                  <Icon
                    icon={card.icon}
                    className={`h-8 w-8 shrink-0 sm:h-12 sm:w-12 ${card.iconColor}`}
                    aria-hidden="true"
                  />
                  <h3 className="min-w-0 text-[18px] font-semibold leading-7 text-white sm:mt-5 sm:text-[19px] sm:leading-8">
                    {card.title}
                  </h3>
                </div>
                <p className="mt-2 text-[12px] leading-6 text-[#D1D1D1] sm:text-[14px] sm:leading-7">
                  {card.description}
                </p>
                <ul
                  className={`mt-5 grid list-disc gap-x-6 gap-y-1 pl-5 text-[12px] leading-6 text-white sm:text-[14px] sm:leading-7 ${
                    card.fullWidth ? "sm:grid-cols-3" : ""
                  }`}
                >
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-4 mx-auto max-w-7xl px-4 py-6 sm:mt-8 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[914px]">
            ISECURION's VAPT Services for Manufacturing & OT
          </h2>

          <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[16px]">
            ISECURION provides industry-focused cybersecurity services designed
            specifically for manufacturing environments in Bangalore and across
            India.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {manufacturingVaptServices.map((service) => (
              <article
                key={service.title}
                className="rounded-[8px] border border-[#DADADA0A] bg-[#060D1B] p-5 sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0D6EFD]">
                    <Icon
                      icon={service.icon}
                      className="h-5 w-5 text-white"
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="text-[18px] font-semibold leading-7 text-white sm:text-[19px] sm:leading-8">
                    {service.title}
                  </h3>
                </div>
                <ul className="mt-5 list-disc space-y-0.5 pl-7 text-[12px] leading-6 text-[#D1D1D1] sm:text-[14px] sm:leading-7">
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-4 mx-auto max-w-7xl px-4 py-6 sm:mt-8 sm:px-6 sm:py-14 lg:px-8">
          <h2>Compliance Audit & Readiness Services</h2>
          <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[16px]">
            ISECURION supports manufacturing companies with comprehensive
            compliance services:
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {complianceAuditAndReadinessServices.map((card) => (
              <article
                key={card.title}
                className="min-h-[120px] rounded-[19px] border border-[#96A5FF29] bg-[#060D1B] px-4 py-5 sm:px-6 sm:py-7 sm:min-h-[170px] sm:px-8 sm:py-8"
              >
                <h4 className="text-[15px] font-semibold leading-6 text-white sm:text-[16px] 2xl:text-[17px]">
                  {card.title}
                </h4>
                <p className="mt-3 text-[13px] sm:text-[15px] leading-7 text-[#9AA6CB]">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-4 mx-auto max-w-7xl px-4 py-6 sm:mt-8 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[914px]">
            Business Benefits of VAPT & Compliance for Manufacturing
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {businessBenefitsOfVapt.map((card) => (
              <article
                key={card.title}
                className="min-h-[120px] rounded-[19px] border border-[#96A5FF29] bg-[#060D1B] px-4 py-5 sm:px-6 sm:py-7 sm:min-h-[170px] sm:px-8 sm:py-8"
              >
                <Icon
                  icon={card.icon}
                  className={`mx-auto mb-4 h-8 w-8 ${card.iconColor}`}
                  aria-hidden="true"
                />
                <h4 className="text-center text-[15px] font-semibold leading-6 text-white sm:text-[16px] 2xl:text-[17px]">
                  {card.title}
                </h4>
                <p className="mt-3 text-center text-[13px] sm:text-[15px] leading-7 text-[#D1D1D1]">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <FAQSection
            variant="insight"
            title="Frequently Asked Questions:  Manufacturing & OT Cybersecurity"
            faqs={faqs}
          />
        </section>
      </div>
      <InsightCTA
        heading="Looking for VAPT & Compliance Services for Your Manufacturing Plant?"
        paragraph="📍 Serving Bangalore & Pan-India | 🏭 Specialists in Manufacturing & OT Cybersecurity"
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
    </main>
  );
}

export default page;
