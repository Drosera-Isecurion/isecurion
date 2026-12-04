"use client";
import { useRef, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import InsightCTA from "../../../components/ui/InsightCTA";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { penetrationTestingVaptServicesSingapore } from "../../../services/api/contact";
import { toast } from "react-toastify";
import heroBackground from "../../../assets/insights/penetration-testing-vapt-services-singapore/Background.png";
import Link from "next/link";

const reasons = [
  "Web application and API penetration testing",
  "Mobile application security testing",
  "Internal and external network penetration testing",
  "Cloud security assessments",
  "Product security and AI application testing",
  "Remediation validation and retesting",
];
interface ContactFormData {
  email: string;
  companyname: string;
  phonenumber: string;
  testingType: string;
  country: string;
  consent: boolean;
  turnstileToken: string;
}

const serviceAreas = [
  "Singapore",
  "Marina Bay",
  "Raffles Place",
  "Shenton Way",
  "one-north",
  "Jurong",
  "Changi Business Park",
  "Tampines",
];

const sectorCards = [
  {
    icon: "bi:bank2",
    gradient: "from-[#4B3BFF] to-[#2F6BFF]",
    title: "Banks & financial institutions",
    regulatoryFocus:
      "MAS TRM, MAS cyber hygiene notices, outsourcing and third-party risk",
    whoWeServe:
      "Banks, insurers, asset managers, brokers and other MAS-regulated firms",
    points: [
      {
        label: "Regulatory-aligned testing",
        text: " Web, mobile, API and infrastructure tests scoped to MAS expectations",
      },
      {
        label: "Third-party assurance",
        text: "Independent testing of vendors and outsourced platforms",
      },
      {
        label: "Board reporting",
        text: "Findings summarised for technology risk committees",
      },
      {
        label: "Retesting",
        text: "Verification evidence for internal audit and supervisors",
      },
    ],
  },
  {
    icon: "bi-cash-coin",
    gradient: "from-[#2F6BFF] to-[#0E7FB8]",
    title: "Fintech & payment companies",
    regulatoryFocus: "MAS payment services requirements, PCI DSS, PDPA",
    whoWeServe:
      "Payment institutions, digital banks, lending platforms, wallets and remittance firms",
    points: [
      {
        label: "API and payment flow testing",
        text: "Abuse-case testing for transaction, onboarding and open banking APIs",
      },
      {
        label: "PCI DSS-related testing",
        text: "Cardholder data environment and segmentation testing",
      },
      {
        label: "Cloud-native review",
        text: "AWS, Azure and GCP configuration and identity review",
      },
      {
        label: "Release-based testing",
        text: "Targeted tests before major launches",
      },
    ],
  },
  {
    icon: "bi:cloud-fill",
    gradient: "from-[#0E7C86] to-[#2F6BFF]",
    title: "SaaS & technology companies",
    regulatoryFocus: "Customer security questionnaires, SOC 2, ISO 27001, PDPA",
    whoWeServe:
      "B2B SaaS vendors, AI platforms, developer tools and software product companies",
    points: [
      {
        label: "Product security",
        text: "Threat modelling and testing of multi-tenant architecture",
      },
      {
        label: "AI and MCP security",
        text: "Prompt injection, tool abuse and data leakage testing",
      },
      {
        label: "Enterprise sales support",
        text: "Independent reports that answer buyer due diligence",
      },
      {
        label: "DevSecOps",
        text: "Pipeline and secrets review aligned to your release cycle",
      },
    ],
  },
  {
    icon: "bi:people-fill",
    gradient: "from-[#7C3AED] to-[#C026D3]",
    title: "Consultancies & MSSPs needing delivery partners",
    regulatoryFocus:
      "Contract-specific; licensing agreed in writing with each partner",
    whoWeServe:
      "Cybersecurity consulting firms and managed security service providers",
    points: [
      {
        label: "White-label delivery",
        text: "Testing and reporting to your template where agreed",
      },
      {
        label: "Surge capacity",
        text: "Additional testers for peak periods and large programmes",
      },
      {
        label: "Named project lead",
        text: "A single accountable contact for scoping and delivery",
      },
      {
        label: "Quality review",
        text: "Technical QA before every report is released",
      },
    ],
  },
];

const typeOfPenetrationTest = [
  {
    icon: "bi-globe",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    iconColor: "text-white",
    title: "1. Web Application Testing",
    text: "Manual testing of login, sessions, access control, business logic and injection flaws, going beyond automated scanners to find what attackers actually exploit.",
    text2:
      "Typical findings: IDOR, SQL injection, broken session handling, insecure file upload.",
  },
  {
    icon: "bi-phone",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    iconColor: "text-white",
    title: "2. Mobile Application Testing",
    text: "iOS and Android apps tested against OWASP MASVS, covering local storage, transport security, tampering and the backend services each app calls.",
    text2:
      "Typical findings: hard-coded keys, cleartext storage, weak certificate pinning.",
  },
  {
    icon: "bi-diagram-2",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    iconColor: "text-[#0B1A07]",
    title: "3. API Testing",
    text: "REST, GraphQL and SOAP interfaces tested for broken authorisation, data exposure, weak tokens and abuse of payment and partner integrations.",
    text2:
      "Typical findings: broken object-level authorisation, mass assignment, missing rate limits.",
  },
  {
    icon: "bi-hdd-network",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    iconColor: "text-white",
    title: "4. External Infrastructure Testing",
    text: "Internet-facing hosts, VPNs, mail and remote access tested from an attacker's position to find the weaknesses reachable without credentials.",
    text2:
      "Typical findings: exposed admin panels, outdated services, weak VPN and mail configuration.",
  },
  {
    icon: "bi-pc-display",
    gradient: "from-[#F472B6] to-[#7C5CFF]",
    iconColor: "text-white",
    title: "5. Internal Infrastructure Testing",
    text: "Assumes a foothold inside the network, then tests privilege escalation, Active Directory weaknesses and lateral movement to critical systems.",
    text2:
      "Typical findings: weak Active Directory settings, credential reuse, unpatched internal services.",
  },
  {
    icon: "bi-cloud",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    iconColor: "text-white",
    title: "6. Cloud Security Testing",
    text: "AWS, Azure and Google Cloud review of identity, storage, network exposure and misconfiguration, combined with exploitation attempts.",
    text2:
      "Typical findings: public storage, over-privileged roles, exposed secrets, weak network rules.",
  },
  {
    icon: "bi-wifi",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    iconColor: "text-white",
    title: "7. Wireless Testing",
    text: "Corporate and guest Wi-Fi tested for weak encryption, rogue access points, evil-twin risk and poor segmentation from internal networks.",
    text2:
      "Typical findings: weak encryption, rogue access points, guest-to-corporate network bridging.",
  },
  {
    icon: "bi-window-stack",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    iconColor: "text-[#0B1A07]",
    title: "8. Thick Client Testing",
    text: "Desktop and trading or banking clients assessed for insecure local data, weak update mechanisms, memory flaws and client-side trust.",
    text2:
      "Typical findings: insecure local databases, DLL hijacking, unsigned updates, hard-coded credentials.",
  },
  {
    icon: "bi-code-slash",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    iconColor: "text-[#FFFFFF]",
    title: "9. Secure Code Review",
    text: "Source review that finds logic and design flaws testing can miss, ideal for product security and release sign-off.",
    text2:
      "Typical findings: logic flaws, unsafe deserialisation, secrets in repositories, weak crypto use.",
  },
  {
    icon: "bi-envelope-exclamation",
    gradient: "from-[#F472B6] to-[#7C5CFF]",
    iconColor: "text-[#FFFFFF]",
    title: "10. Social Engineering Assessment",
    text: "Phishing, voice and physical scenarios that measure how staff respond, with results that guide awareness training.",
    text2:
      "Typical outcomes: click and submission rates, repeat-risk groups, reporting speed.",
  },
  {
    icon: "bi-bullseye",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    iconColor: "text-[#FFFFFF]",
    title: "11. Red Team Assessment",
    text: "Goal-based adversary simulation across people, process and technology to test detection and response, after baseline testing.",
    text2:
      "Typical outcomes: time to detect, gaps in monitoring, paths to crown-jewel systems.",
  },
  {
    icon: "bi-robot",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    iconColor: "text-[#FFFFFF]",
    title: "12. AI and MCP Security Testing",
    text: "LLM applications and MCP servers tested for prompt injection, unsafe tool calls, data leakage and excessive agent permissions.",
    text2:
      "Typical findings: prompt injection, tool-call abuse, data leakage, over-broad agent permissions.",
  },
];

const engagementPhases = [
  {
    phase: "Phase 01",
    title: "Scoping and Rules of Engagement",
    description:
      "We agree targets, environments, testing windows, approach (black, grey or white box), contacts and escalation paths, and confirm licensing and data handling in writing.",
  },
  {
    phase: "Phase 02",
    title: "Reconnaissance and Mapping",
    description:
      "Testers map the attack surface: domains, hosts, services, endpoints, technologies and user roles, using both public sources and authenticated exploration.",
  },
  {
    phase: "Phase 03",
    title: "Vulnerability Analysis",
    description:
      "Tooling finds known weaknesses, and testers review them by hand to remove false positives and spot logic flaws no scanner can see.",
  },
  {
    phase: "Phase 04",
    title: "Exploitation",
    description:
      "Testers attempt to exploit confirmed weaknesses, chain them together and show real impact, while avoiding disruption to production.",
  },
  {
    phase: "Phase 05",
    title: "Post-Exploitation and Impact",
    description:
      "Where scope allows, we test privilege escalation, lateral movement and access to sensitive data to show what an attacker could actually reach.",
  },
  {
    phase: "Phase 06",
    title: "Reporting and Walkthrough",
    description:
      "You receive an executive summary, technical detail with evidence and reproduction steps, CVSS-based severity and prioritised fixes, followed by a walkthrough with your teams.",
  },
  {
    phase: "Phase 07",
    title: "Remediation Support and Retest",
    description:
      "We guide your engineers as they fix issues, then retest and update the report so you hold evidence for auditors, regulators and customers.",
  },
];

const faqs = [
  {
    question:
      "IWhy does CREST accreditation matter when I buy penetration testing in Singapore?",
    answer:
      "CREST independently assesses a company's testing methodology, data handling and tester competence, so you are not relying on a sales claim. Singapore's official buyer guidance encourages organisations to consider whether a provider is CREST accredited. ISECURION is a CREST-accredited company for penetration testing. Always check the accredited scope with CREST and ask any provider for its Singapore licensing position.",
  },
  {
    question: "Does Singapore regulate penetration testing providers?",
    answer:
      "Yes. The Cyber Security Agency treats penetration testing as a licensable cybersecurity service under the Cybersecurity Act, and CREST accreditation does not replace local licensing. Before proposing a Singapore engagement, we establish and confirm in writing the licensing and eligibility position for the proposed delivery model. Ask every provider for the same.",
  },
  {
    question:
      "What does MAS expect from financial institutions on penetration testing?",
    answer:
      "The MAS Technology Risk Management Guidelines expect regular vulnerability assessments and penetration tests, with findings tracked to closure and reported to senior management. MAS cyber hygiene notices add baseline controls such as patching and multi-factor authentication. Your compliance team should confirm which notices apply to your licence type.",
  },
  {
    question: "How quickly must I report a cyber incident in Singapore?",
    answer:
      "It depends on your regulator. MAS-regulated entities commonly face a one-hour window for relevant incidents, CII owners have their own short duty under the Cybersecurity Act, and the PDPA requires notifying the PDPC within three calendar days of assessing a breach as notifiable. One incident can trigger all three, so confirm the current notices that apply to you.",
  },
  {
    question: "When is a data breach notifiable under the PDPA?",
    answer:
      "A breach is notifiable if it is likely to cause significant harm to affected individuals or is of significant scale, generally 500 or more individuals. After assessing it as notifiable you must tell the PDPC within three calendar days. A documented, prompt assessment is what regulators expect to see.",
  },
  {
    question:
      "What is the difference between a vulnerability assessment and a penetration test?",
    answer:
      "A vulnerability assessment uses scanners to list known weaknesses at scale. A penetration test has skilled testers exploit weaknesses manually, chain them together and show business impact. VAPT combines both. Regulators and auditors usually expect penetration testing, not scanning alone, for critical systems.",
  },
  {
    question: "How long does a penetration test take and what does it cost?",
    answer:
      "A focused web application or API test commonly takes one to three weeks including reporting, while larger cloud, infrastructure or multi-application programmes take longer. Cost depends on scope and depth, so we quote after a scoping call. Annual programmes with retesting usually cost less per test than one-off projects.",
  },
  {
    question:
      "Can you act as a delivery partner for Singapore consultancies and MSSPs?",
    answer:
      "Yes. Consultancies and managed security service providers can use ISECURION for testing delivery, with reports to your template and under your branding where agreed. Licensing, contracting and client-facing responsibilities are agreed in writing before work begins. Use the partnership link on this page to start the conversation.",
  },
];

const aiBasedPt = [
  {
    icon: "bi-cpu",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    iconColor: "text-white",
    title: "Wider Attack-Surface Coverage",
    text: "AI-assisted tooling helps map endpoints, parameters, roles and technologies faster, so large applications and APIs are covered more completely within the same testing window.",
  },
  {
    icon: "bi-search",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    iconColor: "text-[#FFFFFF]",
    title: "Smarter Vulnerability Analysis",
    text: "Models help triage scanner output, group related findings and suggest test cases, which reduces noise and false positives before a tester reviews each result.",
  },
  {
    icon: "bi-diagram-3",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    iconColor: "text-[#0B1A07]",
    title: "Attack-Path Discovery",
    text: "AI helps surface combinations of small weaknesses that could chain into a serious breach, which our testers then validate by hand with safe, controlled exploitation.",
  },
  {
    icon: "bi-file-earmark-text",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    iconColor: "text-white",
    title: "Clearer, Faster Reporting",
    text: "AI assists with drafting evidence, reproduction steps and remediation guidance. Every report is reviewed and approved by a senior tester before it reaches you.",
  },
];

const relatedServiceCards = [
  {
    icon: "bi:bug-fill",
    gradient: "from-[#855BFF] to-[#386DFF]",
    iconColor: "text-white",
    title: "Vulnerability Assessment & Penetration Testing",
    text: "Full VAPT service overview and approach",
  },
  {
    icon: "bi:envelope-exclamation-fill",
    gradient: "from-[#2587FF] to-[#21C6E8]",
    iconColor: "text-white",
    title: "Phishing Simulation",
    text: "Test how your people respond to real attack techniques",
  },
  {
    icon: "bi:life-preserver",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    iconColor: "text-[#0B1A07]",
    title: "Incident Response & DFIR",
    text: "Contain, investigate and recover from security incidents",
  },
  {
    icon: "bi:activity",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    iconColor: "text-white",
    title: "Managed Security Services (MSSP)",
    text: "24/7 monitoring and response",
  },
  {
    icon: "bi:person-badge-fill",
    gradient: "from-[#F472B6] to-[#7C5CFF]",
    iconColor: "text-white",
    title: "vCISO Services",
    text: "Security leadership and governance on demand",
  },
  {
    icon: "bi:award-fill",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    iconColor: "text-[#FFFFFF]",
    title: "SOC 2 Compliance",
    text: "Readiness and audit support for SaaS and service firms",
  },
  {
    icon: "bi:patch-check-fill",
    gradient: "from-[#2587FF] to-[#21C6E8]",
    iconColor: "text-white",
    title: "ISO 27001 Consulting",
    text: "Implementation, gap assessment and certification support",
  },

  {
    icon: "bi:book-fill",
    gradient: "from-[#80B941] to-[#A4CE4D]",
    iconColor: "text-[#17220A]",
    title: "Guide: Phishing Simulation",
    text: "Types of phishing and how to prevent them",
  },
];

const singaporeFrameworkCards = [
  {
    icon: "bi-bank2",
    title: "MAS Technology Risk Management Guidelines",
    details: [
      {
        label: "Scope",
        text: " Banks, insurers, capital markets intermediaries, payment institutions and other MAS-regulated financial institutions",
      },
      {
        label: "Administered by",
        text: "Monetary Authority of Singapore",
      },
      {
        label: "Key expectations",
        text: "Technology risk governance, secure development, regular vulnerability assessment and penetration testing, access control, cyber incident management and third-party oversight",
      },
      {
        label: "How we help",
        text: "Scoping tests to the systems MAS examiners care about, and producing reports your technology risk function can track to closure.",
      },
    ],
  },
  {
    icon: "bi-shield-lock",
    title: "Cybersecurity Act (CII and Licensing)",
    details: [
      {
        label: "Scope",
        text: "Owners of critical information infrastructure, plus providers of licensable cybersecurity services",
      },
      {
        label: "Administered by",
        text: "Cyber Security Agency of Singapore (CSA)",
      },
      {
        label: "Key expectations",
        text: "Risk assessments, audits, incident reporting and compliance with codes of practice for CII owners; licensing for penetration testing and managed SOC providers",
      },
      {
        label: "How we help",
        text: "Supporting CII supply chains with independent testing, and confirming licensing and eligibility before any Singapore engagement.",
      },
    ],
  },
  {
    icon: "bi-file-lock",
    title: "Personal Data Protection Act (PDPA)",
    details: [
      {
        label: "Scope",
        text: "Organisations that collect, use or disclose personal data in Singapore",
      },
      {
        label: "Administered by",
        text: "Personal Data Protection Commission (PDPC)",
      },
      {
        label: "Key expectations",
        text: "Reasonable security arrangements, a data breach notification regime, accountability and data protection obligations",
      },
      {
        label: "How we help",
        text: "Testing the systems that hold personal data and documenting the evidence that your security arrangements were reasonable.",
      },
    ],
  },
  {
    icon: "bi-credit-card-2-front",
    title: "PCI DSS",
    details: [
      {
        label: "Scope",
        text: "Merchants, payment service providers and any business that stores, processes or transmits card data",
      },
      {
        label: "Administered by",
        text: "PCI Security Standards Council and card brands",
      },
      {
        label: "Key expectations",
        text: "Annual and change-driven penetration testing, network segmentation validation, vulnerability management",
      },
      {
        label: "How we help",
        text: "PCI DSS-related penetration testing with reports mapped to the testing requirements your QSA will review.",
      },
    ],
  },
];

const frameworkComparisonRows = [
  {
    framework: "MAS TRM and notices",
    appliesTo: "MAS-regulated financial institutions",
    incidentReporting: "Commonly 1 hour from discovery for relevant incidents",
    testingExpectation: "Regular VAPT of critical systems",
  },
  {
    framework: "Cybersecurity Act",
    appliesTo: "CII owners; licensable service providers",
    incidentReporting: "Short, prescribed windows for defined incidents",
    testingExpectation: "Audits and risk assessments; supplier assurance",
  },
  {
    framework: "PDPA",
    appliesTo: "Organisations handling personal data",
    incidentReporting:
      "PDPC within 3 calendar days of assessing a notifiable breach",
    testingExpectation: "Reasonable security arrangements",
  },
  {
    framework: "PCI DSS",
    appliesTo: "Card data environments",
    incidentReporting: "Per card brand and acquirer rules",
    testingExpectation: "Annual and after significant change",
  },
];

const singaporeIncidentTimelines = [
  {
    icon: "bi-bank2",
    iconColor: "text-[#FBBF24]",
    title: "MAS-regulated incidents",
    details: [
      {
        label: "Window",
        text: "commonly one hour from discovery for relevant incidents",
      },
      {
        label: "Recipient",
        text: "Monetary Authority of Singapore",
      },
      {
        label: "Follow-up",
        text: "root cause and impact analysis, typically within weeks",
      },
      {
        label: "Key point",
        text: "the clock is too short to design a process during an incident, so escalation paths must exist beforehand.",
      },
    ],
  },
  {
    icon: "bi-shield-lock",
    iconColor: "text-[#FF6B6B]",
    title: "Critical information infrastructure",
    details: [
      {
        label: "Window",
        text: "short, prescribed periods for defined incident types",
      },
      {
        label: "Recipient",
        text: "Cyber Security Agency of Singapore",
      },
      {
        label: "Applies to",
        text: "owners of designated CII, and their incident processes",
      },
      {
        label: "Key point",
        text: "third-party suppliers are often pulled into the investigation.",
      },
    ],
  },
  {
    icon: "bi-file-lock",
    iconColor: "text-[#22D3EE]",
    title: "PDPA data breach",
    details: [
      {
        label: "Window",
        text: "PDPC within 3 calendar days of assessing a breach as notifiable",
      },
      {
        label: "Threshold",
        text: "likely significant harm, or 500 or more individuals",
      },
      {
        label: "Individuals",
        text: "notified as soon as practicable where significant harm is likely",
      },
      {
        label: "Key point",
        text: "the assessment itself must be prompt and documented.",
      },
    ],
  },
  {
    icon: "bi-credit-card",
    iconColor: "text-[#2F7BFF]",
    title: "Payment card incidents",
    details: [
      {
        label: "Window",
        text: "set by your acquirer and card brand rules",
      },
      {
        label: "Recipient",
        text: "acquirer, card brands and forensic investigators where required",
      },
      {
        label: "Key point",
        text: "evidence preservation and an incident response plan are PCI DSS requirements.",
      },
    ],
  },
];

const singaporeIncidentResponseSteps = [
  {
    lead: "Within the first hour",
    text: "escalate internally and assess whether a MAS-reportable incident has occurred",
  },
  {
    lead: "Within three calendar days",
    text: "complete the PDPA notifiability assessment and notify the PDPC if required",
  },
  {
    lead: "In parallel",
    text: "preserve evidence, inform the acquirer and card brands where required, and begin forensic work",
  },
  {
    lead: "Afterwards",
    text: "a penetration test and retest show the weakness is closed",
  },
];

const fieldClassName =
  "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-2.5 text-xs text-white outline-none placeholder:text-[#858585] focus:border-[#527FC5]";

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-7 max-w-3xl text-center sm:mb-9">
      {eyebrow && (
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#48C7D3]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-xl font-semibold leading-tight text-white sm:text-2xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-xs leading-6 text-[#AEB7C7] sm:text-sm">
          {description}
        </p>
      )}
    </div>
  );
}

function Page() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    mode: "onSubmit",
  });
  // this is the api calling
  const submit = async (data: ContactFormData) => {
    setLoading(true);
    try {
      const response = await penetrationTestingVaptServicesSingapore({
        ...data,
        turnstileToken,
      });
      if (response.status === 200) {
        toast.success(response.message);
        reset();
        setTurnstileToken("");
        turnstileRef.current?.reset();
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="min-h-screen overflow-hidden bg-[#050B16] text-white">
      <section
        className="relative bg-[#071120] bg-cover bg-center pb-10"
        style={{ backgroundImage: `url(${heroBackground.src})` }}
      >
        <div className="mx-auto max-w-7xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#12467A]/20 blur-[100px]"
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-9 sm:px-6 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-8 lg:py-14">
            <div className="col-span-full">
              <InsightBreadcrumb currentPage="Penetration Testing Services in Singapore" />
            </div>
            <div className="flex flex-col">
              <h1>Penetration Testing Services in Singapore</h1>
              <p className="mt-3 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[440px]">
                CREST-accredited VAPT for web, API, mobile, cloud and
                infrastructure, aligned to MAS TRM, PDPA and PCI DSS
              </p>

              <h3 className="mt-5 text-[15px] font-bold text-white sm:text-[17px] 2xl:text-[20px]">
                Human-Led, AI-Assisted Testing That Finds What Scanners Miss
              </h3>
              <p className="mt-1 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[440px]">
                ISECURION provides penetration testing and vulnerability
                assessment services for businesses in Singapore, including
                fintech companies, SaaS providers, payment organisations and
                enterprises. Our testing covers web applications, APIs, mobile
                applications, cloud environments and internal and external
                infrastructure.
              </p>

              <p className="mt-1 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[440px]">
                We combine automated tools with manual security testing to
                identify exploitable vulnerabilities, assess business impact and
                provide practical remediation guidance. As a CREST-accredited
                company for penetration testing, ISECURION supports
                organisations seeking independent security testing for
                enterprise assurance and applicable compliance requirements.
                Explore our full VAPT services.
              </p>

              <h3 className="mt-5 text-[14px] font-bold text-white sm:text-[17px] 2xl:text-[20px]">
                Our services include:
              </h3>
              <ul className="mt-4 space-y-3">
                {reasons.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#BEC8D6] sm:text-[14px]"
                  >
                    <span className="mt-1 flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-[#8DBA47] text-[8px] font-bold text-[#0B1005]">
                      ✓
                    </span>
                    {reason}
                  </li>
                ))}
              </ul>
            </div>

            <div
              id="quote-form"
              className="h-fit rounded-[23px] border border-white/5 bg-[#202123] p-4 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-6"
            >
              <h3 className="text-[16px] leading-[22px] font-semibold text-white sm:text-[18px] 2xl:text-[22px]">
                Request a Penetration Testing Proposal
              </h3>
              <p className="mt-3 text-[12px] font-medium leading-[32px] text-[#D9D9D9] sm:text-[13px] 2xl:text-[18px]">
                Tell us what you need and when. We reply within one working day.
              </p>

              <form className="mt-8 space-y-3" onSubmit={handleSubmit(submit)}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="work-email"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Work Email <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="work-email"
                      type="email"
                      placeholder="youremail@gmail.com"
                      autoComplete="email"
                      {...register("email", {
                        required: "Work email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        },
                      })}
                      className={`${fieldClassName} ${
                        errors.email
                          ? "border border-[#EF5555] focus:border-[#EF5555]"
                          : ""
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="company-name"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Company Name <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="company-name"
                      type="text"
                      placeholder="Company name"
                      autoComplete="organization"
                      {...register("companyname", {
                        required: "Companyname is required",
                        pattern: {
                          value: /^[a-zA-Z0-9\s&.,'-]+$/,
                          message: "Please enter a valid company name",
                        },
                      })}
                      className={`${fieldClassName} ${
                        errors.companyname
                          ? "border border-[#EF5555] focus:border-[#EF5555]"
                          : ""
                      }`}
                    />
                    {errors.companyname && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.companyname.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone-number"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Phone / WhatsApp number{" "}
                      <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="phone-number"
                      type="tel"
                      placeholder="+91..."
                      autoComplete="tel"
                      {...register("phonenumber", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^[0-9]+$/,
                          message: "Only numbers are allowed",
                        },
                        minLength: {
                          value: 7,
                          message: "Enter a valid phone number",
                        },
                      })}
                      className={`${fieldClassName} ${
                        errors.phonenumber
                          ? "border border-[#EF5555] focus:border-[#EF5555]"
                          : ""
                      }`}
                    />
                    {errors.phonenumber && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.phonenumber.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="testing-type"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Type of testing required{" "}
                      <span className="text-[#EF5555]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="testing-type"
                        name="testingType"
                        defaultValue=""
                        {...register("testingType", {
                          required: "Please select a testing type",
                        })}
                        className={`${fieldClassName}${
                          errors.testingType
                            ? "border border-[#EF5555] focus:border-[#EF5555]"
                            : ""
                        } appearance-none pr-10`}
                      >
                        <option value="">Type of testing required</option>
                        <option value="web-application">Web application</option>
                        <option value="api">API</option>
                        <option value="mobile-application">
                          Mobile application
                        </option>
                        <option value="internal-external-infrastructure">
                          Internal / external infrastructure
                        </option>
                        <option value="cloud">Cloud</option>
                        <option value="red-team">Red team</option>
                        <option value="ai-application-mcp-server">
                          AI application or MCP server
                        </option>
                        <option value="multiple-services-not-sure">
                          Multiple services / not sure yet
                        </option>
                      </select>
                      <Icon
                        icon="mdi:chevron-down"
                        width={20}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
                      />
                      {errors.testingType && (
                        <p className="mt-1 text-[11px] text-[#EF5555]">
                          {errors.testingType.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="country"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Country / region
                    </label>
                    <div className="relative">
                      <select
                        name=""
                        id="country"
                        {...register("country")}
                        className={`${fieldClassName} appearance-none pr-10`}
                      >
                        <option value="">Select your country / region</option>
                        <option value="Singapore">Singapore</option>
                        <option value="India">India</option>
                        <option value="Australia">Australia</option>
                        <option value="UAE / GCC">UAE / GCC</option>
                        <option value="USA">USA</option>
                        <option value="UK">UK</option>
                        <option value="European Union">European Union</option>
                        <option value="Other">Other</option>
                      </select>
                      <Icon
                        icon="mdi:chevron-down"
                        width={20}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-7">
                  <div className="flex items-center gap-3">
                    <Turnstile
                      ref={turnstileRef}
                      siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                      onSuccess={(token) => setTurnstileToken(token)}
                      onExpire={() => setTurnstileToken("")}
                      onError={() => setTurnstileToken("")}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-2 pt-2">
                    <input
                      id="consent"
                      type="checkbox"
                      {...register("consent", {
                        required:
                          "Please accept the Terms of Use and Privacy Policy",
                      })}
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
                    />
                    <label
                      htmlFor="consent"
                      className="text-[10px] leading-[1.6] text-[#AEB7C7] sm:text-[11px] 2xl:text-[12px]"
                    >
                      By clicking submit below, you agree to our Terms of Use
                      and Privacy Policy. You consent to ISECURION Technology &
                      Consulting Pvt. Ltd. storing and processing the
                      information submitted above to provide the requested
                      content.
                    </label>
                  </div>
                  {errors.consent && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.consent.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-8 flex h-11 sm:h-14 w-full items-center justify-center rounded-[10px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[15px] 2xl:text-[18px]"
                >
                  {loading ? "Submitting..." : "Request a Scoping Call"}
                  {!loading && <span className="ml-1.5">→</span>}
                </button>
              </form>
            </div>
          </div>

          <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
            <div className="rounded-md border-l-2 border-[#0FEADB] bg-[#081B2A] p-3 text-[12px] leading-[23px] text-[#FFFFFF] sm:text-[13px] 2xl:text-[14px]">
              <span className="font-semibold text-white">
                Planning a penetration test?
              </span>{" "}
              Tell us about your application, infrastructure or compliance
              requirements. Our team will help define an appropriate scope and
              provide a proposal.
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href="/company/contact"
                className="inline-flex min-h-9 items-center rounded-[10px] bg-white px-4 py-3 text-[12px] font-medium text-[#31435C] transition hover:bg-[#DCE8F7] sm:text-[14px] 2xl:text-[15px]"
              >
                Request a scoping call <span className="ml-1">→</span>
              </Link>
              <Link
                href="/services/vulnerability-assessment-penetration-testing"
                className="inline-flex min-h-9 items-center rounded-[10px] border border-white/15 px-4 py-3 text-[12px] font-medium text-white transition hover:bg-white/10 sm:text-[14px] 2xl:text-[15px]"
              >
                Explore VAPT services
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="mr-1 text-[10px] font-bold leading-[17px] text-[#9AA6CB] sm:text-[12px] 2xl:text-[13px]">
                Areas served:
              </span>
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-[#34435E] bg-[#7C5CFF24]/14 bg px-3.5 py-2.5 text-[10px] leading-[17px] text-[#DCE4FF] sm:text-[11px] 2xl:text-[13px]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#060D1B] pt-10 sm:pt-20">
        <section className="border-y border-white/5 bg-[#091222]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              ["12", "Types of Penetration Testing Covered"],
              ["7", "Stage Methodology, Scoping to Retest"],
              ["1 Hr", "Typical MAS Incident Reporting Window"],
              ["3 days", "PDPA Breach Notification Limit"],
            ].map(([value, label], index) => (
              <div
                key={label}
                className={`px-3 py-2 text-center sm:px-5 ${
                  index > 1 ? "border-t border-white/10 lg:border-t-0" : ""
                }`}
              >
                <p
                  className={`text-[24px] text-left font-medium sm:text-[30px] 2xl:text-[42px] ${
                    [
                      "text-[#0F66EA]",
                      "text-[#C8912A]",
                      "text-[#3B9E6A]",
                      "text-[#E24B4A]",
                    ][index]
                  }`}
                >
                  {value}
                </p>
                <p className="mt-1 text-[11px] text-left text-[#B1B2B4] leading-[21px] sm:text-[12px]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[716px]">
            What Is Penetration Testing, and Why Does Singapore Demand It?
          </h2>
          <div className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            <p>
              <span className="font-bold">Penetration testing</span> is an
              authorised, controlled attempt to break into your systems the way
              a real attacker would. Skilled testers look for weaknesses in
              applications, networks, cloud environments and people, exploit
              what they can safely exploit, and report exactly how far they got.
              The result is not a list of theoretical issues but evidence of
              which weaknesses matter and what to fix first.
            </p>
            <p>
              Singapore is a dense, digital and heavily regulated market. Banks,
              insurers and payment firms follow MAS technology risk
              expectations. Owners of critical information infrastructure answer
              to the Cyber Security Agency. Every organisation that holds
              personal data must protect it under the PDPA. Enterprise customers
              add their own security questionnaires on top. Across all of these,
              regular independent penetration testing is the clearest way to
              show that your security arrangements are reasonable and working.
            </p>
            <p>
              Scanners alone do not meet that bar. They list known weaknesses at
              scale but cannot judge business logic, chain small flaws into a
              serious breach or tell you which finding an attacker would choose
              first. That judgement is what human-led penetration testing adds,
              and it is what regulators, auditors and buyers increasingly
              expect.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[692px]">
            Why Choose a CREST-Accredited Penetration Testing Company?
          </h2>
          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            CREST independently assesses a company's testing methodology, data
            handling and tester competence. ISECURION is a CREST-accredited
            company for penetration testing, so your procurement team can check
            our status rather than rely on a sales claim.
          </p>

          <div className="mt-8 rounded-md border border-[#18242F] p-4 pt-5 sm:p-6 sm:pt-[20px]">
            <div className="mb-[18px] flex items-center gap-3">
              <span className="h-px w-[35px] shrink-0 bg-[#0FEADB]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0FEADB] sm:text-[12px] 2xl:text-[14px]">
                What Accreditation Means for You
              </p>
            </div>
            <ul className="space-y-[8px] text-[12px] leading-[1.6] text-[#AEB8C8] sm:text-[14px] sm:leading-[1.6] 2xl:text-[15px]">
              {[
                [
                  "Independent assessment",
                  "methodology, data handling and tester competence are reviewed by a third party",
                ],
                [
                  "A defined scope",
                  "our accreditation covers penetration testing, and we state it exactly as approved",
                ],
                [
                  "Verifiable status",
                  "check CREST's official website, and its Marketplace once our profile is published",
                ],
                [
                  "Quality review",
                  "every report passes technical quality review before release",
                ],
                [
                  "Evidence of quality",
                  "request a sanitised sample report to see what you will receive",
                ],
              ].map(([title, text]) => (
                <li key={title} className="flex items-center gap-[10px]">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-white" />
                  <p>
                    <strong className="font-semibold text-white">
                      {title}
                    </strong>{" "}
                    <span className="text-[#D1D1D1]">- {text}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-[38px] flex items-start gap-3 rounded-md border-l-[3px] border-[#C8912A] bg-[#FBBF2412] px-4 py-6 text-[12px] leading-[26px] text-white sm:text-[13px] 2xl:text-[16px]">
            <Icon
              icon="mdi:alert"
              width={23}
              height={20}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#FBBF24]"
            />
            <p>
              <strong className="font-semibold text-white">
                Singapore licensing:
              </strong>{" "}
              The Cyber Security Agency treats penetration testing as a
              licensable cybersecurity service, and CREST accreditation does not
              replace local licensing. Before proposing a Singapore engagement
              we establish and confirm in writing the licensing and eligibility
              position for the proposed delivery model. Ask any provider,
              including us, for the same.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[692px]">
            12 Types of Penetration Testing We Deliver in Singapore
          </h2>
          <p className="mx-auto mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            No single test covers every risk. The right mix depends on what you
            build, what you host and what your regulators ask for. These are the
            engagements Singapore buyers request most, with the findings each
            one typically surfaces.
          </p>
          <div className="mt-11 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {typeOfPenetrationTest.map((service) => (
              <article
                key={service.title}
                className="rounded-[16px] border border-[#1B2940] bg-[#070D1A] p-4 sm:p-5 lg:p-6"
              >
                <span
                  className={`flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-gradient-to-br ${service.gradient}`}
                >
                  <Icon
                    icon={service.icon}
                    className={`text-[22px] ${service.iconColor}`}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-4 text-[14px] font-extrabold leading-[22px] text-white sm:text-[16px] 2xl:text-[19px]">
                  {service.title}
                </h3>
                <p className="mt-2 text-[12px] leading-[27px] text-[#9AA6CB] sm:text-[14px] 2xl:text-[16px]">
                  {service.text}
                </p>
                <p className="mt-2 text-[10px] leading-[24px] text-[#7F8BB5] italic sm:text-[12px] 2xl:text-[14px]">
                  {service.text2}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div>
            <h3 className="text-[16px] font-semibold leading-7 text-white sm:text-[18px] 2xl:text-[24px]">
              Black Box, Grey Box and White Box Approaches
            </h3>
            <p className="mt-3 text-[13px] leading-[31px] text-[#D1D1D1] sm:text-[15px] sm:leading-7 2xl:text-[16px]">
              Black box testing gives testers no prior knowledge, which
              simulates an outside attacker but can miss deep flaws. Grey box
              testing supplies limited access, such as test accounts and API
              documentation, and is the most efficient choice for most
              applications because testers spend time on real weaknesses instead
              of guessing. White box testing adds architecture details and
              source code for the deepest coverage, and suits product security
              assessments and critical financial systems.
            </p>
          </div>

          <div>
            <h3 className="text-[16px] font-semibold leading-7 text-white sm:text-[18px] 2xl:text-[24px]">
              Penetration Testing vs Vulnerability Assessment vs Red Teaming
            </h3>
            <p className="mt-3 text-[13px] leading-[31px] text-[#D1D1D1] sm:text-[15px] sm:leading-7 2xl:text-[16px]">
              A vulnerability assessment lists known weaknesses at scale. A
              penetration test proves which of them an attacker can exploit and
              what that means for the business. A red team exercise goes wider
              still, testing whether your people and monitoring detect a
              determined adversary. Most Singapore organisations start with
              penetration testing of critical systems, add recurring
              vulnerability assessments for coverage, and consider red teaming
              once the basics are strong.
            </p>
          </div>

          <div>
            <h3 className="text-[16px] font-semibold leading-7 text-white sm:text-[18px] 2xl:text-[24px]">
              How to Choose a Penetration Testing Provider
            </h3>
            <div className="mt-4 space-y-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7 2xl:text-[16px]">
              <p>
                <strong className="font-semibold text-white">
                  Check accreditation.
                </strong>{" "}
                Confirm CREST accredited status for penetration testing on the
                CREST Marketplace, and read the scope.
              </p>
              <p>
                <strong className="font-semibold text-white">
                  Look for manual depth.
                </strong>{" "}
                Ask what share of the work is human-led and request a sanitised
                sample report.
              </p>
              <p>
                <strong className="font-semibold text-white">
                  Review the report.
                </strong>{" "}
                You want evidence, business impact, reproducible steps and
                prioritised fixes, not a scanner export.
              </p>
              <p>
                <strong className="font-semibold text-white">
                  Confirm retesting.
                </strong>{" "}
                Verification of your fixes should be part of the engagement, not
                an afterthought.
              </p>
              <p>
                <strong className="font-semibold text-white">
                  Agree data handling.
                </strong>{" "}
                Confidentiality, testing windows and secure result transfer must
                be settled before work starts.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-[16px] font-semibold leading-7 text-white sm:text-[18px] 2xl:text-[24px]">
              What You Receive After a Test
            </h3>
            <p className="mt-3 text-[13px] leading-[31px] text-[#D1D1D1] sm:text-[15px] sm:leading-7 2xl:text-[16px]">
              Every engagement ends with an executive summary for leadership, a
              technical report with evidence and reproduction steps for
              engineers, severity ratings with practical remediation guidance, a
              findings walkthrough, and a retest report you can show auditors,
              regulators and customers.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-[116px] sm:pt-20 lg:px-8">
          <div className="mt-9 rounded-[16px] bg-black px-4 py-7 text-center sm:mt-[52px] sm:px-6 sm:py-8 lg:px-8">
            <h3 className="text-[16px] font-semibold leading-6 text-white sm:text-[17px] 2xl:text-[19px]">
              Not Sure Which Test You Need?
            </h3>
            <p className="mx-auto mt-4 max-w-[1000px] text-[13px] leading-[1.7] text-[#D1D1D1] sm:mt-5 sm:text-[15px] 2xl:text-[15px]">
              Tell us what you run and which regulations apply. We will
              recommend a scope and a sensible order of testing.
            </p>
            <Link
              href="/services/vulnerability-assessment-penetration-testing"
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-white px-5 text-[14px] font-medium text-[#31435C] transition-colors hover:bg-[#DCE8F7] sm:mt-8 sm:px-6 2xl:text-[15px]"
            >
              Explore VAPT Services <span className="ml-1">→</span>
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[692px]">
            How a Penetration Test Runs: Our 7-Stage Methodology
          </h2>

          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Our testing follows recognised approaches such as OWASP, PTES and
            NIST SP 800-115, adapted to your scope. Every stage produces
            something you can use.
          </p>

          <ol className="relative mx-auto mt-14 w-full max-w-[920px] before:absolute before:bottom-8 before:left-[13px] before:top-0 before:w-px before:bg-[#164B4A] md:mt-16 md:before:bottom-0 md:before:left-1/2 md:before:-translate-x-1/2">
            {engagementPhases.map((item, index) => (
              <li
                key={item.phase}
                className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 pb-8 last:pb-0 md:min-h-[141px] md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] md:gap-x-0 md:pb-0"
              >
                <span className="z-10 col-start-1 row-start-1 flex h-[28px] w-[28px] items-center justify-center border border-[#087D76] bg-[#050B16] text-[13px] font-medium text-[#10C9C0] md:col-start-2 md:justify-self-center">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div
                  className={`col-start-2 row-start-1 ${
                    index % 2 === 0
                      ? "md:col-start-1 md:pr-7 md:text-right"
                      : "md:col-start-3 md:pl-7 md:text-left"
                  }`}
                >
                  <p className="text-[12px] font-semibold tracking-[0.12em] text-[#10C9C0] sm:text-[15px]">
                    {item.phase}
                  </p>
                  <h3 className="mt-1 text-[16px] font-medium leading-[1.35] text-[#F5F6FA] sm:text-[23px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-[1.65] text-[#B8BEC9] sm:text-[15px] sm:leading-[1.6]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[819px]">
            AI-Based Penetration Testing: Faster Coverage, Human Judgement
          </h2>
          <p className="mx-auto mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            ISECURION performs AI-assisted penetration testing for Singapore
            organisations. AI speeds up the repetitive work, so our testers
            spend more of the engagement on the logic flaws, attack chains and
            business impact that decide your real risk.
          </p>
          <div className="mt-11 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5">
            {aiBasedPt.map((service) => (
              <article
                key={service.title}
                className="rounded-[16px] border border-[#1B2940] bg-[#0C1422] p-4 sm:p-5 lg:p-6"
              >
                <span
                  className={`flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-gradient-to-br ${service.gradient}`}
                >
                  <Icon
                    icon={service.icon}
                    className={`text-[22px] ${service.iconColor}`}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-4 text-[14px] font-extrabold leading-[1.4] text-white sm:text-[16px] 2xl:text-[19px]">
                  {service.title}
                </h3>
                <p className="mt-2 text-[12px] leading-[1.65] text-[#9AA6CB] sm:text-[14px] 2xl:text-[16px]">
                  {service.text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-[8px] border border-[#1B2940] bg-[#0F1724] p-5 sm:p-6 lg:p-7">
            <h3 className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0FEADB] sm:text-[14px]">
              <span
                className="h-px w-8 shrink-0 bg-[#0FEADB]"
                aria-hidden="true"
              />
              Our Approach: AI-Assisted, Human-Led
            </h3>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-[12px] leading-[23px] text-[#D1D1D1] marker:text-white sm:mt-6 sm:space-y-3.5 sm:text-[14px]">
              <li>
                <strong className="font-semibold text-white">
                  Testers stay accountable
                </strong>{" "}
                - findings are confirmed and exploited by qualified people,
                never reported on AI output alone
              </li>
              <li>
                <strong className="font-semibold text-white">
                  Business logic is tested manually
                </strong>{" "}
                - authorisation, payment flows and multi-step abuse cases need
                human judgement
              </li>
              <li>
                <strong className="font-semibold text-white">
                  Safe by design
                </strong>{" "}
                - AI-driven actions stay inside the agreed scope, rules of
                engagement and testing windows
              </li>
              <li>
                <strong className="font-semibold text-white">
                  Data handling is agreed up front
                </strong>{" "}
                - how AI tooling may process your data is settled in writing
                during scoping
              </li>
              <li>
                <strong className="font-semibold text-white">
                  Own an AI product?
                </strong>{" "}
                We also test LLM applications and MCP servers for prompt
                injection, tool abuse and data leakage (see test type 12 above)
              </li>
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[819px]">
            Singapore Cybersecurity & Data Protection Frameworks Explained
          </h2>
          <p className="mx-auto mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Singapore has no single cybersecurity rulebook. Financial
            regulators, a national cybersecurity agency, a data protection
            authority and industry standards all apply, depending on your
            licence, your customers and the data you hold. The practical answer
            is one control set and one testing programme, mapped to each
            framework, rather than a separate project for each.
          </p>
          <div className="mt-8 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {singaporeFrameworkCards.map((framework) => (
              <article
                key={framework.title}
                className="min-w-0 rounded-[20px] border border-[#202B42] bg-gradient-to-br from-[#101724] to-[#0A101C] p-5 sm:p-6 lg:p-7"
              >
                <h3 className="flex items-start gap-2.5 break-words text-[15px] font-bold leading-[1.4] text-[#FFFFFF] sm:text-[19px]">
                  <Icon
                    icon={framework.icon}
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  {framework.title}
                </h3>
                <div className="mt-2.5 space-y-2.5 text-[13px] leading-[1.7] text-[#9AA8C7] sm:text-[15px]">
                  {framework.details.map((detail) => (
                    <p key={detail.label} className="break-words">
                      <strong className="font-semibold text-[#D9DFEC]">
                        {detail.label}:
                      </strong>{" "}
                      {detail.text}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-14">
            <h3 className="text-center text-[18px] font-bold leading-[1.4] text-white sm:text-[20px]">
              Framework Comparison Matrix
            </h3>
            <div className="mx-auto mt-7 grid max-w-[1080px] grid-cols-1 gap-3 lg:hidden">
              {frameworkComparisonRows.map((row) => (
                <article
                  key={row.framework}
                  className="min-w-0 rounded-[16px] border border-[#202342] bg-[#090D20] p-4 sm:p-5"
                >
                  <h4 className="break-words text-[14px] font-semibold text-white sm:text-[15px]">
                    {row.framework}
                  </h4>
                  <dl className="mt-3 space-y-3 text-[12px] leading-[1.65] text-[#929DBB] sm:text-[13px]">
                    <div>
                      <dt className="font-semibold text-[#D8DDF0]">
                        Applies to
                      </dt>
                      <dd className="mt-0.5 break-words">{row.appliesTo}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#D8DDF0]">
                        Incident reporting
                      </dt>
                      <dd className="mt-0.5 break-words">
                        {row.incidentReporting}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#D8DDF0]">
                        Testing expectation
                      </dt>
                      <dd className="mt-0.5 break-words">
                        {row.testingExpectation}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
            <div className="mx-auto mt-7 hidden max-w-[1080px] overflow-x-auto rounded-[20px] border border-[#202342] bg-[#090D20] lg:block">
              <table className="w-full min-w-[880px] table-fixed border-collapse text-left">
                <thead className="bg-[#7C5CFF29] text-[#FFFFFF]">
                  <tr>
                    <th
                      scope="col"
                      className="w-[17%] px-4 py-4 text-[13px] font-semibold sm:px-5 sm:text-[15px]"
                    >
                      Framework
                    </th>
                    <th
                      scope="col"
                      className="w-[23%] px-4 py-4 text-[13px] font-semibold sm:px-5 sm:text-[15px]"
                    >
                      Applies to
                    </th>
                    <th
                      scope="col"
                      className="w-[30%] px-4 py-4 text-[13px] font-semibold sm:px-5 sm:text-[15px]"
                    >
                      Incident reporting
                    </th>
                    <th
                      scope="col"
                      className="w-[30%] px-4 py-4 text-[13px] font-semibold sm:px-5 sm:text-[15px]"
                    >
                      Testing expectation
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {frameworkComparisonRows.map((row) => (
                    <tr
                      key={row.framework}
                      className="border-t border-[#7C5CFF29] align-top"
                    >
                      <th
                        scope="row"
                        className="break-words px-4 py-4 text-[13px] font-bold leading-[1.65] text-white sm:px-5 sm:text-[15px]"
                      >
                        {row.framework}
                      </th>
                      <td className="break-words px-4 py-4 text-[13px] leading-[1.65] text-[#9AA6CB] sm:px-5 sm:text-[14px]">
                        {row.appliesTo}
                      </td>
                      <td className="break-words px-4 py-4 text-[13px] leading-[1.65] text-[#9AA6CB] sm:px-5 sm:text-[14px]">
                        {row.incidentReporting}
                      </td>
                      <td className="break-words px-4 py-4 text-[13px] leading-[1.65] text-[#9AA6CB] sm:px-5 sm:text-[14px]">
                        {row.testingExpectation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mx-auto mt-10 flex items-start gap-3 rounded-[14px] border-l-[3px] border-[#C8912A] bg-[#17191D] px-4 py-4 text-[12px] leading-[1.7] text-[#D0D1D5] sm:mt-16 sm:px-5 sm:py-5 sm:text-[14px]">
              <Icon
                icon="bi:exclamation-triangle-fill"
                aria-hidden="true"
                className="mt-1 h-[17px] w-[17px] shrink-0 text-[#FBBF24]"
              />
              <p className="min-w-0 break-words">
                <strong className="font-semibold text-white">
                  Multi-Framework Reality:
                </strong>{" "}
                A licensed payment company that processes card data and personal
                data may answer to MAS for technology risk, the PDPC for a
                breach, and its acquirer for card data in the same incident.
                Confirm which notices apply to your licence with your compliance
                team and legal advisers, and build one response plan that lists
                every clock.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[779px]">
            Incident & Breach Reporting Timelines in Singapore
          </h2>
          <p className="mx-auto mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Reporting duties differ by regulator and sector, and they start at
            different moments. Treat the windows below as orientation and
            confirm the current wording of each notice before you rely on it.
          </p>
          <div className="mt-8 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {singaporeIncidentTimelines.map((timeline) => (
              <article
                key={timeline.title}
                className="min-w-0 rounded-[16px] border border-[#1B2940] bg-gradient-to-br from-[#101724] to-[#0A101C] p-4 sm:p-5"
              >
                <h3 className="flex items-start gap-2 break-words text-[14px] font-bold leading-[1.4] text-white sm:text-[15px] 2xl:text-[19px]">
                  <Icon
                    icon={timeline.icon}
                    className={`mt-0.5 h-[15px] w-[15px] shrink-0 ${timeline.iconColor}`}
                    aria-hidden="true"
                  />
                  {timeline.title}
                </h3>
                <div className="mt-2 space-y-2 text-[12px] leading-[1.65] text-[#9AA6CB] sm:text-[13px] 2xl:text-[15px]">
                  {timeline.details.map((detail) => (
                    <p key={detail.label} className="break-words">
                      <strong className="font-semibold text-[#E3EAFF]">
                        {detail.label}:
                      </strong>{" "}
                      {detail.text}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-[10px] border border-[#182536] bg-[#0F1724] p-4 sm:p-5">
            <h3 className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0FEADB] sm:text-[14px]">
              <span
                className="h-px w-7 shrink-0 bg-[#0FEADB]"
                aria-hidden="true"
              />
              Example: A payments platform suffers an API breach
            </h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[12px] leading-[23px] text-[#D1D1D1] marker:text-white sm:mt-5 sm:space-y-2.5 sm:text-[14px] 2xl:text-[15px]">
              {singaporeIncidentResponseSteps.map((step) => (
                <li key={step.lead} className="break-words">
                  <strong className="font-semibold text-white">
                    {step.lead}:
                  </strong>{" "}
                  {step.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 rounded-[9px] border-l-[3px] border-[#0FEADB] bg-[#22D3EE12] px-4 py-4 text-[12px] leading-[1.7] text-[#D1D9E1] sm:px-5 sm:py-5 sm:text-[14px] 2xl:text-[16px]">
            <p className="break-words">
              <strong className="font-semibold text-white">
                Responding to an incident?
              </strong>{" "}
              See our incident response and DFIR services , or talk to us about{" "}
              <a
                href="/services/managed-security-services"
                className="text-[#0F66EA] underline decoration-[#0F66EA]/60 underline-offset-2 hover:text-[#63B3FF]"
              >
                24/7 managed security monitoring
              </a>
              .
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[692px]">Who We Serve in Singapore</h2>
          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            ISECURION works directly with regulated and technology-led
            organisations, and as a delivery partner to firms that sell security
            services.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {sectorCards.map((sector) => (
              <article
                key={sector.title}
                className="overflow-hidden rounded-[16px] border border-[#1B2940] bg-[#0C1422]"
              >
                <div
                  className={`flex min-h-[52px] items-center gap-2.5 bg-gradient-to-r ${sector.gradient} px-4 py-3.5 sm:px-5`}
                >
                  <Icon
                    icon={sector.icon}
                    className="shrink-0 text-[18px] text-white"
                    aria-hidden="true"
                  />
                  <h3 className="text-[13px] font-bold leading-[1.4] text-white sm:text-[15px] lg:text-[18px]">
                    {sector.title}
                  </h3>
                </div>

                <div className="p-4 sm:px-5.5 sm:py-5.5">
                  <div className="space-y-2 text-[12px] leading-[1.65] text-[#9AA6CB] sm:text-[13px] lg:text-[16px]">
                    <p>
                      <strong className="font-semibold text-[#FFFFFF]">
                        Regulatory focus:
                      </strong>{" "}
                      {sector.regulatoryFocus}
                    </p>
                    <p>
                      <strong className="font-semibold text-[#FFFFFF]">
                        Who we serve:
                      </strong>{" "}
                      {sector.whoWeServe}
                    </p>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {sector.points.map((point) => (
                      <li
                        key={point.label}
                        className="flex items-start gap-2.5 text-[12px] leading-[1.6] text-[#C3CCE6] sm:text-[13px] lg:text-[16px]"
                      >
                        <Icon
                          icon="bi:check-circle-fill"
                          className="mt-0.5 shrink-0 text-[13px] text-[#A4C75F] sm:text-[14px]"
                          aria-hidden="true"
                        />
                        <span className="break-words">
                          <strong className="font-semibold text-[#FFFFFF]">
                            {point.label}:
                          </strong>{" "}
                          {point.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2>Preparing for a Test and Reading the Report</h2>
          <div className="mt-7 space-y-4 sm:mt-8">
            <div className="rounded-[8px] border border-[#182536] bg-[#0F1724] p-5 sm:p-6">
              <h3 className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0FEADB] sm:text-[14px]">
                <span
                  className="h-px w-7 shrink-0 bg-[#0FEADB]"
                  aria-hidden="true"
                />
                Before the test
              </h3>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[12px] leading-[1.65] text-[#D1D1D1] marker:text-white sm:mt-5 sm:text-[13px] 2xl:text-[15px]">
                <li>
                  <strong className="font-semibold text-white">
                    List critical assets
                  </strong>{" "}
                  - systems holding regulated data or processing payments
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Choose the approach
                  </strong>{" "}
                  - black, grey or white box, with test accounts and
                  documentation
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Agree the window
                  </strong>{" "}
                  - timing, rate limits, and whether production or staging is in
                  scope
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Plan for fixes
                  </strong>{" "}
                  - reserve engineering time for remediation and a retest
                </li>
              </ul>
            </div>
            <div className="rounded-[8px] border border-[#182536] bg-[#0F1724] p-5 sm:p-6">
              <h3 className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0FEADB] sm:text-[14px]">
                <span
                  className="h-px w-7 shrink-0 bg-[#0FEADB]"
                  aria-hidden="true"
                />
                What a good report contains
              </h3>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[12px] leading-[1.65] text-[#D1D1D1] marker:text-white sm:mt-5 sm:text-[13px] 2xl:text-[15px]">
                <li>
                  <strong className="font-semibold text-white">
                    Executive summary
                  </strong>{" "}
                  - overall risk and business impact in plain language
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Evidence and reproduction steps
                  </strong>{" "}
                  - what an engineer needs to verify and fix each finding
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Severity and remediation guidance
                  </strong>{" "}
                  - risk ratings and practical steps to resolve each finding
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Retest results
                  </strong>{" "}
                  - proof that fixed issues are closed, for auditors and
                  customers
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-[140px]">
          <h2 className="text-center">Areas Served</h2>
          <p className="mt-2 mx-auto max-w-[984px] text-center space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            We serve organisations across Singapore, including the Central
            Business District around Marina Bay, Raffles Place and Shenton Way,
            the one-north technology district, Jurong, Changi Business Park and
            Tampines. Testing is delivered remotely, and we can attend board
            sessions, workshops and tabletop exercises in person where needed.
          </p>

          <ul
            aria-label="Australian service areas"
            className="mt-9 flex flex-wrap items-center justify-center gap-2"
          >
            {serviceAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-[#34416A] bg-[#111A35] px-3 py-1.5 text-[10px] leading-4 text-[#D4DCEC] sm:text-[13px]"
              >
                {area}
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-[140px]">
          <h2>Related ISECURION Services</h2>
          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Penetration testing works best alongside detection, response,
            governance and compliance. Explore the services our Singapore
            clients combine with it.
          </p>

          <div className="mt-11 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {relatedServiceCards.map((service) => (
              <article
                key={service.title}
                className="rounded-[16px] border border-[#1B2940] bg-[#0C1422] p-4 sm:p-5 lg:p-6"
              >
                <span
                  className={`flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-gradient-to-br ${service.gradient}`}
                >
                  <Icon
                    icon={service.icon}
                    className={`text-[22px] ${service.iconColor}`}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-4 text-[14px] font-extrabold leading-[1.4] text-white sm:text-[16px] 2xl:text-[19px]">
                  {service.title}
                </h3>
                <p className="mt-2 text-[12px] leading-[1.65] text-[#9AA6CB] sm:text-[14px] 2xl:text-[16px]">
                  {service.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-[116px] sm:pt-20 lg:px-8">
          <h2 className="text-center">For Consultancies and MSSPs</h2>
          <div className="mt-9 rounded-[16px] bg-black px-4 py-7 text-center sm:mt-[52px] sm:px-6 sm:py-8 lg:px-8">
            <h3 className="text-[16px] font-semibold leading-6 text-white sm:text-[17px] 2xl:text-[19px]">
              Looking for a Penetration-Testing Delivery Partner?
            </h3>
            <p className="mx-auto mt-4 max-w-[1000px] text-[13px] leading-[1.7] text-[#D1D1D1] sm:mt-5 sm:text-[15px] 2xl:text-[15px]">
              Our Bengaluru team can deliver testing and reporting to your
              template, under your branding where agreed, subject to licensing
              and client requirements.
            </p>
            <Link
              href="/company/contact"
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-white px-5 text-[14px] font-medium text-[#31435C] transition-colors hover:bg-[#DCE8F7] sm:mt-8 sm:px-6 2xl:text-[15px]"
            >
              Discuss a Partnership <span className="ml-1">→</span>
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[682px]">
            Frequently Asked Questions: Penetration Testing in Singapore
          </h2>
          <div className="mt-8 space-y-[15px]">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-[6px] border border-[#17252E] bg-[#070D1A]"
              >
                <summary className="flex min-h-[54px] cursor-pointer list-none items-stretch justify-between text-[12px] font-medium text-[#E4E9F1] marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 flex-1 items-center px-3 py-3 font-medium text-[13px] sm:px-4 sm:text-[15px] 2xl:text-[18px]">
                    {faq.question}
                  </span>
                  <span className="flex w-12 shrink-0 items-center justify-center bg-[#191F2A] text-[24px] font-light text-[#D8DBE1] sm:w-[58px]">
                    <span className="transition-transform group-open:rotate-45 text-[22px]">
                      +
                    </span>
                  </span>
                </summary>
                <p className="border-t border-[#17252E] px-3 py-4 text-[13px] leading-[1.7] text-[#AAB5C5] sm:px-4 sm:text-[14px] 2xl:text-[16px]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <InsightCTA
        heading="Ready to Test With a CREST Accredited Partner?"
        paragraph="CERT-In empanelled. ISO 27001:2022 certified. Human-led penetration testing across web, API, infrastructure, cloud and AI systems, with reports your regulators, auditors and customers can use."
        buttons={[
          {
            href: "/company/contact",
            content: (
              <>
                Request a Scoping Call
                <Icon icon="ep:right" width={20} aria-hidden="true" />
              </>
            ),
          },
          {
            href: "/services/vulnerability-assessment-penetration-testing",
            content: "Explore VAPT services",
            className:
              "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
          },
          {
            href: "/company/contact",
            content: "Request a Sample Report",
            className:
              "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
          },
        ]}
      ></InsightCTA>
    </main>
  );
}

export default Page;
