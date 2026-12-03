"use client";
import { useRef, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import InsightCTA from "../../../components/ui/InsightCTA";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { usa } from "../../../services/api/contact";
import { toast } from "react-toastify";
import heroBackground from "../../../assets/insights/penetration-testing-vapt-services-singapore/Background.png";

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
  need: string;
  testingType: string;
  targetReportDate?: string;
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

const standardsRows = [
  {
    name: "GLBA Safeguards Rule (GLBA)",
    expectation:
      "Annual penetration testing, unless effective continuous monitoring is in place, plus vulnerability assessments at least every 6 months and after material changes",
    reaches: "Non-bank financial institutions under FTC jurisdiction",
  },
  {
    name: "NYDFS 23 NYCRR 500",
    expectation:
      "Annual penetration testing, automated vulnerability scanning, and phased-in MFA remediation controls that reached effect on 1 November 2025",
    reaches: "Entities licensed by the New York DFS",
  },
  {
    name: "PCI DSS 4.x",
    expectation:
      "Requirement 11.4: internal and external penetration testing at least annually and after significant change",
    reaches: "Anyone handling cardholder data",
  },
  {
    name: "HIPAA Security Rule",
    expectation:
      "Today risk analysis and evaluation. Proposed in January 2025: penetration testing every 12 months and vulnerability scans every 6x months, with final action projects for 2027",
    reaches: "Covered entities and business associates",
  },
  {
    name: "SEC cyber disclosure",
    expectation:
      "No test mandate. Annual reports must describe cybersecurity risk management and governance; incident disclosures and Form 8-K",
    reaches: "SEC registrants",
  },
  {
    name: "SOC 2",
    expectation:
      "No named test, but auditors and customer reviews commonly ask for recent independent penetration testing",
    reaches: "Service organizations selling to businesses",
  },
];

const testAreas = [
  {
    title: "Web applications and APIs",
    text: "Login and session handling, authorisation between users and tenants, business logic, injection and file handling, across REST, GraphQL and SOAP services. Frequent discoveries include object-level access flaws, weak token handling and missing rate limits.",
  },
  {
    title: "Mobile applications",
    text: "iOS and Android builds checked against OWASP MASVS, covering data stored on the device, transport security, tampering resistance and the services behind the app. Frequent discoveries include embedded secrets, cleartext storage and weak certificate validation.",
  },
  {
    title: "Cloud environments (AWS, Azure, Google Cloud)",
    text: "Identity and permissions, storage exposure, network paths, key management and misconfiguration, followed by attempts to turn weaknesses into real access. Frequent discoveries include public buckets, over-privileged roles and secrets in code or logs.",
  },
  {
    title: "Internal and external networks",
    text: "What an outsider can reach from the internet, and how far an intruder with a foothold can move through Active Directory and internal services. Frequent discoveries include exposed management interfaces, credential reuse and unpatched systems.",
  },
  {
    title: "Wireless and thick clients",
    text: "Wi-Fi encryption, rogue access points and segmentation, plus desktop and trading clients that store data locally or trust the client too much. Frequent discoveries include weak segmentation, unsigned updates and hard-coded credentials.",
  },
  {
    title: "Source code review",
    text: "Manual review of design and logic that testing from the outside can miss, useful before a major release or an acquisition. Frequent discoveries include unsafe deserialisation, hidden admin paths and secrets committed to repositories.",
  },
  {
    title: "People and social engineering",
    text: "Phishing, voice and physical scenarios that show how staff respond, with results you can feed into awareness training.",
  },
  {
    title: "Red team and adversary simulation",
    text: "A goal-driven attack simulation across people, process and technology, best run after baseline testing so it measures detection and response rather than basic hygiene.",
  },
];

const engagementWays = [
  {
    label: "Project",
    title: "One-off test",
    icon: "bi-bullseye",
    text: "A defined scope, a fixed window and a final report with a retest. Suits a launch, an audit, a customer deadline or an acquisition.",
    detail: "Best when you need one report by a set date.",
  },
  {
    label: "Programme",
    title: "Annual programme",
    icon: "bi-arrow-repeat",
    text: "A yearly test plus scheduled retests and quick checks after major changes, with one team that already knows your environment.",
    detail: "Best for frameworks that expect annual or change-driven testing.",
  },
  {
    label: "Per release",
    title: "Release-based testing",
    icon: "bi-rocket-takeoff",
    text: "Targeted tests tied to your release calendar, so risky features are examined before customers see them.",
    detail: "Best for fast-shipping SaaS and fintech teams.",
  },
];

const reportRows = [
  {
    name: "NYDFS Part 500",
    deadline: "72 hours",
    trigger:
      "After determining a reportable cybersecurity incident has occurred; ransomware payments must also be notified",
  },
  {
    name: "FTC Safeguards Rule",
    deadline: "As soon as possible, no later than 30 days",
    trigger:
      "After discovering an event involving the information of at least 500 consumers",
  },
  {
    name: "SEC Form 8-K, Item 1.05",
    deadline: "Four business days",
    trigger:
      "After the company determines an incident is material, not after discovery",
  },
  {
    name: "HIPAA Breach Notification",
    deadline: "Without unreasonable delay, and within 60 days for individuals",
    trigger:
      "After discovering a breach of unsecured protected health information",
  },
  {
    name: "State breach laws",
    deadline: "Varies by state",
    trigger:
      "Residents' personal information exposed; every state has its own rule",
  },
  {
    name: "CIRCIA (proposed)",
    deadline: "72 hours for incidents; 24 hours for ransom payments",
    trigger:
      "Covered critical infrastructure entities, once the final rule takes effect",
  },
];

const usLocations = [
  {
    title: "Fintech and BFSI",
    text: "Payment flows, onboarding, mobile apps and bank-partner integrations are examined for abuse paths that move money or expose customer data.",
    icon: "boxicons:bank",
  },
  {
    title: "SaaS and Product Companies",
    text: "Enterprise prospects ask for a pentest summary in every security review. We test multi-tenant isolation, APIs and the pipelines behind them.",
    icon: "iconmind:vpc-outline-regular",
  },
  {
    title: "Healthtech",
    text: "Patient portals, telehealth apps and integrations that move protected health information get tested end-to-end, including the connections to partners.",
    icon: "iconmind:medical-record-outline-regular",
  },
  {
    title: "Public and pre-IPO companies",
    text: "Boards and audit committees want proof that cyber risk is managed. Testing results feed risk disclosures and governance reporting.",
    icon: "ri:global-line",
  },
  {
    title: "Retail and e-commerce",
    text: "Checkout logic, account takeover resistance and payment segmentation are tested ahead of peak seasons.",
    icon: "ic:outline-business-center",
  },
  {
    title: "Government contractors",
    text: "Suppliers working toward FedRAMP or customer flow-down clauses use testing to find gaps before a formal assessment.",
    icon: "fe:sitemap",
  },
];

const auditTips = [
  {
    title: "SOC 2",
    tips: [
      "Align the test date with your audit observation period",
      "Cover the production systems named in your system description",
      "Plan the retest before the period ends so findings show as closed",
    ],
  },
  {
    title: "PCI DSS",
    tips: [
      "Include both internal and external testing of the cardholder data environment",
      "Test segmentation controls that keep out-of-scope systems out of scope",
      "Repeat testing after significant changes, not only once a year",
    ],
  },
  {
    title: "HIPAA and GLBA",
    tips: [
      "List every system that stores or processes regulated customer or patient data",
      "Include third-party connections and APIs that carry that data",
      "Keep reports with your risk analysis as supporting evidence",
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

const faqs = [
  {
    question: "Is penetration testing legally required in the United States?",
    answer:
      "There is no single federal law that requires every company to run penetration tests. The requirement comes from sector rules and contracts. The FTC Safeguards Rule calls for annual penetration testing, unless effective continuous monitoring is in place, and vulnerability assessments at least every six months for the non-bank financial institutions it covers. NYDFS Part 500 requires annual penetration testing for covered entities, and PCI DSS requires regular testing of card environments. Check with counsel which of these apply to you.",
  },
  {
    question: "What do SOC 2 auditors expect from a penetration test?",
    answer:
      "SOC 2 does not prescribe a penetration test by name. In practice auditors and enterprise customers commonly ask for a recent independent test as evidence that vulnerabilities are found and managed, along with proof that findings were fixed. A scoped test with a retest report is the cleanest way to answer that request.",
  },
  {
    question: "Does HIPAA require penetration testing?",
    answer:
      "The current HIPAA Security Rule centres on risk analysis and technical evaluation rather than naming penetration tests. HHS proposed an update in January 2025 that would require penetration testing at least every 12 months and vulnerability scans at least every six months, and final action is currently projected for 2027. Many healthcare buyers already ask for test reports, so waiting for the final rule carries its own risk.",
  },
  {
    question: "What does CREST accreditation tell me about a testing company?",
    answer:
      "CREST is an international not-for-profit body, founded in the UK, whose accreditation shows that an independent assessor has reviewed how a company tests, protects client data and develops its people. ISECURION is CREST accredited for penetration testing. Verify the accredited scope on CREST's website and ask any provider to show theirs. Some US customers name a scheme in their contracts and many do not, so check your own requirements.",
  },
  {
    question: "Can an India-based team test systems that hold US data?",
    answer:
      "Often yes, but contracts, regulators and data classifications differ. Some federal, defence and regulated work restricts offshore access or requires specific personnel checks. ISECURION delivers from Bengaluru, and we agree data location, access method, personnel terms and retention in writing before testing begins. If a contract rules offshore delivery out, we will tell you plainly.",
  },
  {
    question: "Do you need written authorisation to test?",
    answer:
      "Yes, always. Accessing systems without permission can violate the Computer Fraud and Abuse Act and state laws. Every engagement starts with signed scope and rules of engagement. If you host on a cloud platform, we also check that platform's current testing policy before we begin.",
  },
  {
    question: "Can you test production, or only staging?",
    answer:
      "Either, depending on what you need to prove. Staging is safer for aggressive testing but may hide configuration issues that exist only in production. Many clients test staging in depth and run a lighter, carefully controlled pass on production. We agree testing windows, rate limits and stop conditions in the rules of engagement.",
  },
  {
    question: "How long does a test take and how is it priced?",
    answer:
      "A focused application and API test usually runs two to three weeks from kick-off to final report, and larger environments take longer. Price follows scope: the number of applications, roles, APIs, hosts or cloud accounts, the depth of testing and whether a retest is included. We quote after a short scoping call, and annual programmes cost less per test than one-off projects.",
  },
  {
    question: "Do you work with US consultancies, MSPs and MSSPs?",
    answer:
      "Yes. US service providers can use ISECURION for overflow or specialist testing, with reports to your template and under your brand where agreed. Contracting, client contact and any customer-specific requirements are settled in writing before work starts. Use the partnership link on this page to begin.",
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
      const response = await usa({ ...data, turnstileToken });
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
              <p className="mt-3 text-[13px] font-medium leading-[32px] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[443px]">
                CREST-accredited VAPT for web, API, mobile, cloud and
                infrastructure, aligned to MAS TRM, PDPA and PCI DSS
              </p>

              <h3 className="mt-5 text-[15px] font-bold leading-[33px] text-white sm:text-[17px] 2xl:text-[18px] lg:max-w-[350px]">
                Human-Led, AI-Assisted Testing That Finds What Scanners Miss
              </h3>
              <p className="mt-3 text-[13px] font-medium leading-[32px] text-[#B9C3D2] sm:text-[15px] 2xl:text-[18px] lg:max-w-[443px]">
                ISECURION provides penetration testing and vulnerability
                assessment services for businesses in Singapore, including
                fintech companies, SaaS providers, payment organisations and
                enterprises. Our testing covers web applications, APIs, mobile
                applications, cloud environments and internal and external
                infrastructure.
              </p>

              <p className="mt-3 text-[13px] font-medium leading-[32px] text-[#B9C3D2] sm:text-[15px] 2xl:text-[18px] lg:max-w-[443px]">
                We combine automated tools with manual security testing to
                identify exploitable vulnerabilities, assess business impact and
                provide practical remediation guidance. As a CREST-accredited
                company for penetration testing, ISECURION supports
                organisations seeking independent security testing for
                enterprise assurance and applicable compliance requirements.
                Explore our full VAPT services.
              </p>

              <h3 className="mt-5 text-[14px] font-bold leading-[19px] text-white sm:text-[17px] 2xl:text-[20px]">
                Our services include:
              </h3>
              <ul className="mt-4 space-y-3">
                {reasons.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-center gap-2 text-[12px] leading-[28px] text-[#9AA6CB] sm:text-[16px]"
                  >
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#8DBA47] text-[8px] font-bold text-[#0B1005]">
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
                      Company Name
                    </label>
                    <input
                      id="company-name"
                      type="text"
                      placeholder="Company name"
                      autoComplete="organization"
                      {...register("companyname")}
                      className={fieldClassName}
                    />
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
                        required
                        className={`${fieldClassName} appearance-none pr-10`}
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

                <div className="flex items-start gap-2 pt-2">
                  <input
                    id="consent"
                    type="checkbox"
                    required
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
                  />
                  <label
                    htmlFor="consent"
                    className="text-[10px] leading-[1.6] text-[#AEB7C7] sm:text-[11px] 2xl:text-[12px]"
                  >
                    By clicking submit below, you agree to our Terms of Use and
                    Privacy Policy. You consent to ISECURION Technology &
                    Consulting Pvt. Ltd. storing and processing the information
                    submitted above to provide the requested content.
                  </label>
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
              <a
                href="#quote-form"
                className="inline-flex min-h-9 items-center rounded-[10px] bg-white px-4 py-3 text-[12px] font-medium text-[#31435C] transition hover:bg-[#DCE8F7] sm:text-[14px] 2xl:text-[15px]"
              >
                Request a scoping call <span className="ml-1">→</span>
              </a>
              <a
                href="#related-services"
                className="inline-flex min-h-9 items-center rounded-[10px] border border-white/15 px-4 py-3 text-[12px] font-medium text-white transition hover:bg-white/10 sm:text-[14px] 2xl:text-[15px]"
              >
                Explore VAPT services
              </a>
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

        {/* <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[620px] text-[20px] font-medium sm:leading-[57px] tracking-[-0.02em] text-white sm:text-[32px] 2xl:text-[38px]">
            What US Rules and Standards
            <br />
            Actually Say About Testing
          </h2>
          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            The wording matters, because a test that satisfies one framework may
            not satisfy another. This summary shows the testing language in the
            frameworks US teams meet most. Confirm how each applies to you with
            your counsel or assessor.
          </p>
          <div className="mt-8 space-y-3 lg:hidden">
            {standardsRows.map((row) => (
              <article
                key={row.name}
                className="rounded-md border border-[#172333] bg-[#090B21] p-4"
              >
                <h3 className="text-[14px] font-semibold leading-[1.4] text-white">
                  {row.name}
                </h3>
                <div className="mt-3 space-y-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AEB8D0]">
                      What it says about testing
                    </p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-[#9AA6CB]">
                      {row.expectation}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AEB8D0]">
                      Who it reaches
                    </p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-[#9AA6CB]">
                      {row.reaches}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 hidden overflow-x-auto rounded-md border border-[#172333] lg:block">
            <table className="w-full min-w-[690px] border-collapse text-left">
              <thead className="bg-[#7C5CFF29] text-[#ECE8FF]">
                <tr>
                  <th className="w-[18%] px-3 py-3 text-[11px] font-semibold sm:px-4 sm:py-[14px] sm:text-[14px] 2xl:px-[24px] 2xl:text-[17px]">
                    Framework
                  </th>
                  <th className="w-[58%] px-3 py-3 text-[11px] font-semibold sm:px-3 sm:py-[14px] sm:text-[14px] 2xl:px-[13px] 2xl:text-[17px]">
                    What it says about testing
                  </th>
                  <th className="w-[24%] px-3 py-3 text-[11px] font-semibold sm:px-3 sm:py-[14px] sm:text-[14px] 2xl:px-[13px] 2xl:text-[17px]">
                    Who it reaches
                  </th>
                </tr>
              </thead>
              <tbody>
                {standardsRows.map((row) => (
                  <tr
                    key={row.name}
                    className="border-t border-[#192536] bg-[#090B21] align-top even:bg-[#090B21]"
                  >
                    <th className="px-3 py-3 text-[12px] font-semibold leading-[1.5] text-white sm:px-5 sm:py-4 sm:text-[15px] sm:leading-[1.7] 2xl:px-[24px] 2xl:py-[18px] 2xl:text-[19px] 2xl:leading-[31px]">
                      {row.name}
                    </th>
                    <td className="px-3 py-3 text-[12px] leading-[1.5] text-[#9AA6CB] sm:px-3 sm:py-4 sm:text-[15px] sm:leading-[1.7] 2xl:px-[13px] 2xl:py-[14px] 2xl:text-[19px] 2xl:leading-[31px]">
                      {row.expectation}
                    </td>
                    <td className="px-3 py-3 text-[12px] leading-[1.5] text-[#9AA6CB] sm:px-3 sm:py-4 sm:text-[15px] sm:leading-[1.7] 2xl:px-[13px] 2xl:py-[14px] 2xl:text-[19px] 2xl:leading-[31px]">
                      {row.reaches}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-md border-l-[3px] border-[#32C7D0] bg-[#0A191F] px-[14px] py-[13px] text-[12px] leading-[1.7] text-[#C8D1E0] sm:text-[13px] 2xl:text-[14px]">
            <Icon
              icon="bi:lightbulb-fill"
              aria-hidden="true"
              className="mt-0.5 h-[14px] w-[14px] shrink-0 text-[#32C7D0]"
            />
            <p>
              <strong className="font-semibold text-white">
                Practical tip:
              </strong>{" "}
              scope one annual test to satisfy the strictest framework you face,
              then reuse the report for the others. We help you write the scope
              so a single engagement answers your auditor, your bank partner and
              your largest customer.
            </p>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-md border-l-[3px] border-[#D9A441] bg-[#191716] px-[14px] py-[13px] text-[12px] leading-[1.7] text-[#C8D1E0] sm:text-[13px] 2xl:text-[14px]">
            <Icon
              icon="bi:exclamation-triangle-fill"
              aria-hidden="true"
              className="mt-0.5 h-[14px] w-[14px] shrink-0 text-[#D9A441]"
            />
            <p>
              <strong className="font-semibold text-white">
                Federal programmes:
              </strong>{" "}
              FedRAMP and similar assessments are carried out by accredited
              third-party assessors. If you are heading there, tell us what
              readiness testing we can and cannot cover.
            </p>
          </div>
        </section> */}

        {/* <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="text-[20px] font-normal sm:leading-[57px] text-white text-center sm:text-[32px] 2xl:text-[36px]">
            What We Can Test
          </h2>
          <p className="mt-2 text-[12px] text-[#D1D1D1] text-center  sm:text-[13px] sm:leading-[31px] 2xl:text-[14px]">
            Open any item to see what the work covers and what usually turns up.
          </p>
          <div className="mx-auto mt-10 max-w-[970px] space-y-[20px] text-left">
            {testAreas.map((area) => (
              <details
                key={area.title}
                className="group rounded-[7px] border border-[#182636] bg-[#0B1422] px-[12px] sm:px-[16px]"
              >
                <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[12px] font-semibold text-[#E5EAF2] marker:hidden sm:text-[13px] 2xl:text-[14px]">
                  {area.title}
                  <span className="text-[16px] font-normal text-[#54D0D9] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-4xl pb-4 pr-7 text-[12px] leading-[1.6] text-[#AAB6C7] sm:text-[13px]">
                  {area.text}
                </p>
              </details>
            ))}
          </div>
          <p className="mx-auto mt-10 text-[12px] leading-[1.7] text-[#D1D1D1] text-center sm:text-[15px] 2xl:text-[18px]">
            Unsure how much to tell us up front? Black box simulates an
            outsider, grey box (test accounts and documentation) is the best
            value for most applications, and white box (architecture and source)
            gives the deepest coverage for critical systems.
          </p>
        </section> */}

        {/* <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="text-[20px] font-medium sm:leading-[57px] text-white sm:text-[32px] 2xl:text-[38px]">
            Three Ways to Engage
          </h2>
          <p className="mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Pick the model that matches how often you need evidence.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {engagementWays.map((item, index) => (
              <article
                key={item.title}
                className="min-h-[230px] rounded-[19px] border border-[#182636] bg-[#0B1422] p-4 sm:p-5 lg:min-h-[270px] lg:p-[20px]"
              >
                <span
                  className={`flex h-[44px] w-[44px] items-center justify-center rounded-[8px] ${
                    index === 0
                      ? "bg-[#2D56C7] text-white"
                      : index === 1
                        ? "bg-[#39A7F5] text-white"
                        : "bg-[#A6CA38] text-[#08111F]"
                  }`}
                  aria-hidden="true"
                >
                  <Icon icon={item.icon} width={22} height={22} />
                </span>
                <p className="mt-[16px] text-[11px] font-semibold uppercase tracking-[0.8px] leading-[17px] text-[#48C7D3] sm:text-[12px] 2xl:text-[13px]">
                  {item.label}
                </p>
                <h3 className="mt-[8px] text-[15px] font-semibold leading-[1.35] text-white sm:text-[16px] 2xl:text-[19px]">
                  {item.title}
                </h3>
                <p className="mt-[10px] text-[12px] leading-[1.65] text-[#AEB8C8] sm:text-[14px] 2xl:text-[16px]">
                  {item.text}
                </p>
                <p className="mt-[12px] text-[12px] leading-[1.6] text-[#7F8DA2] sm:text-[13px] 2xl:text-[15px]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-[22px] rounded-[9px] border border-[#182636] bg-[#0B1422] px-4 py-5 sm:px-6 sm:py-6 lg:px-[30px] lg:py-[25px]">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-[35px] shrink-0 bg-[#0FEADB]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] leading-[1.4] text-[#0FEADB] sm:text-[12px] 2xl:text-[14px]">
                What the Final Package Contains
              </p>
            </div>
            <ul className="mt-[12px] space-y-[8px] text-[12px] leading-[1.6] text-[#AEB8C8] sm:text-[13px]">
              {[
                [
                  "Leadership summary",
                  "overall risk and what to do first, in plain language",
                ],
                [
                  "Technical findings",
                  "evidence, reproduction steps, CVSS-based ratings and fix guidance",
                ],
                [
                  "Retest report",
                  "each issue marked open or closed, ready to hand to an auditor",
                ],
                [
                  "Findings walkthrough",
                  "a live session so engineers can ask questions",
                ],
              ].map(([title, text]) => (
                <li
                  key={title}
                  className="flex gap-[8px] text-[13px] leading-[1.6] sm:text-[14px] 2xl:text-[15px]"
                >
                  <span className="mt-[9px] h-[4px] w-[4px] shrink-0 rounded-full bg-white" />
                  <p className="text-[#D1D1D1]">
                    <strong className="font-semibold text-white">
                      {title}
                    </strong>
                    {" - "}
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section> */}

        {/* <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="text-[20px] font-medium text-[#FEFEFE] text-center sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]">
            AI in Penetration Testing: Two Sides of the{" "}
            <br className="hidden sm:block" />
            Same Work
          </h2>
          <p className="mx-auto mt-2 max-w-[911px] text-center text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            US teams ask us about AI in two ways. They want to know whether we
            use it, and they want us to test the AI they are shipping.
          </p>

          <div className="mx-auto mt-[36px] grid gap-[40px] md:grid-cols-2">
            <article className="rounded-[9px] border border-[#18242F] bg-[#0E1623] px-4 py-5 sm:px-6 sm:py-6 lg:px-[30px] lg:py-[25px]">
              <div className="flex items-center">
                <span className="mr-[16px] h-[2px] w-[36px] shrink-0 bg-[#16C1BE]" />
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#16C1BE] sm:text-[12px] 2xl:text-[13px]">
                  AI-assisted testing by our team
                </h3>
              </div>
              <p className="mt-[24px] text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[14px] sm:leading-[1.75] 2xl:text-[16px]">
                We use AI to speed up the repetitive parts: mapping large
                applications, sorting scanner output and drafting write-ups.
                Testers verify every finding by hand, nothing is reported on AI
                output alone, and AI activity stays within the agreed scope.
              </p>
              <p className="mt-[24px] text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[14px] sm:leading-[1.75] 2xl:text-[16px]">
                How AI tooling may handle your data is written into the rules of
                engagement before work starts.
              </p>
            </article>

            <article className="rounded-[9px] border border-[#18242F] bg-[#0E1623] px-4 py-5 sm:px-6 sm:py-6 lg:px-[30px] lg:py-[25px]">
              <div className="flex items-center">
                <span className="mr-[16px] h-[2px] w-[36px] shrink-0 bg-[#16C1BE]" />
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#16C1BE] sm:text-[12px] 2xl:text-[13px]">
                  Testing the AI you build
                </h3>
              </div>
              <p className="mt-[24px] text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[14px] sm:leading-[1.75] 2xl:text-[16px]">
                LLM features, retrieval pipelines, agents and MCP servers are
                tested for prompt injection, unsafe tool calls, data leakage and
                excessive permissions, using the OWASP Top 10 for LLM
                Applications as a reference point.
              </p>
              <p className="mt-[24px] text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[14px] sm:leading-[1.75] 2xl:text-[16px]">
                Findings arrive with fixes your product team can apply before
                launch.
              </p>
            </article>
          </div>
        </section> */}

        {/* <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="text-[20px] font-medium text-[#FEFEFE] sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]">
            Reporting Clocks US Companies <br className="hidden sm:block" />
            Should Know
          </h2>
          <p className="mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            After a serious incident, several deadlines can run at once, and
            each starts from a different trigger. Use this as a planning aid and
            confirm the current rule for your situation with counsel.
          </p>
          <div className="mt-8 space-y-3 lg:hidden">
            {reportRows.map((row) => (
              <article
                key={row.name}
                className="rounded-[12px] border border-[#182636] bg-[#0C1422] p-4"
              >
                <h3 className="text-[14px] font-semibold leading-[1.4] text-white">
                  {row.name}
                </h3>
                <div className="mt-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AEB8D0]">
                    Deadline
                  </p>
                  <p className="mt-1 text-[12px] leading-[1.6] text-[#9AA8BA]">
                    {row.deadline}
                  </p>
                </div>
                <div className="mt-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AEB8D0]">
                    Trigger
                  </p>
                  <p className="mt-1 text-[12px] leading-[1.6] text-[#9AA8BA]">
                    {row.trigger}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 hidden overflow-x-auto rounded-[22px] border border-[#182636] lg:block">
            <table className="w-full min-w-[650px] border-collapse text-left">
              <thead className="h-[56px] bg-[#7C5CFF29] text-[#ECE8FF] sm:h-[70px]">
                <tr>
                  <th className="w-[18%] px-3 py-3 text-[11px] font-semibold sm:px-4 sm:py-[14px] sm:text-[14px] 2xl:px-[24px] 2xl:text-[17px]">
                    Rule
                  </th>
                  <th className="w-[24%] px-3 py-3 text-[11px] font-semibold sm:px-3 sm:py-[14px] sm:text-[14px] 2xl:px-[13px] 2xl:text-[17px]">
                    Deadline
                  </th>
                  <th className="w-[58%] px-3 py-3 text-[11px] font-semibold sm:px-3 sm:py-[14px] sm:text-[14px] 2xl:px-[13px] 2xl:text-[17px]">
                    Trigger
                  </th>
                </tr>
              </thead>
              <tbody>
                {reportRows.map((row) => (
                  <tr
                    key={row.name}
                    className="border-t border-[#192536] bg-[#0C1422] align-top even:bg-[#0A111E]"
                  >
                    <th className="px-3 py-3 text-[12px] font-semibold leading-[1.5] text-white sm:px-5 sm:py-4 sm:text-[15px] sm:leading-[1.7] 2xl:px-[24px] 2xl:py-[18px] 2xl:text-[19px] 2xl:leading-[31px]">
                      {row.name}
                    </th>
                    <td className="px-3 py-3 text-[12px] leading-[1.5] text-[#9AA8BA] sm:px-3 sm:py-4 sm:text-[15px] sm:leading-[1.7] 2xl:px-[13px] 2xl:py-[14px] 2xl:text-[19px] 2xl:leading-[31px]">
                      {row.deadline}
                    </td>
                    <td className="px-3 py-3 text-[12px] leading-[1.5] text-[#9AA8BA] sm:px-3 sm:py-4 sm:text-[15px] sm:leading-[1.7] 2xl:px-[13px] 2xl:py-[14px] 2xl:text-[19px] 2xl:leading-[31px]">
                      {row.trigger}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 flex items-start gap-3 rounded-md border-l-[3px] border-[#C8912A] bg-[#FBBF2412] px-[14px] py-[13px] text-[12px] leading-[1.7] text-[#C8D1E0] sm:text-[14px] 2xl:text-[16px]">
            <span
              aria-hidden="true"
              className="mt-0.5 text-[14px] leading-none text-[#D9A441]"
            >
              &#9888;
            </span>
            <p>
              <strong className="font-semibold text-white">
                Watch CIRCIA.
              </strong>{" "}
              CISA&apos;s incident reporting rule for critical infrastructure
              had been expected to be finalised in autumn 2026. Check its
              current status before you plan around it, because scope and dates
              depend on the final text.
            </p>
          </div>
          <div className="mt-6 flex items-start gap-3 rounded-md border-l-[3px] border-[#0FEADB] bg-[#22D3EE12] px-[14px] py-[13px] text-[12px] leading-[1.7] text-[#C8D1E0] sm:text-[14px] 2xl:text-[16px]">
            <p>
              Need help in a live incident? Our incident response and DFIR
              service and managed security monitoring can support your team.
            </p>
          </div>
        </section> */}

        {/* <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="text-[20px] font-medium text-[#FEFEFE] sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]">
            Where We Test Most Often in the <br className="hidden sm:block" />
            US
          </h2>
          <p className="mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Six kinds of organisation account for most of our US conversations.
            Each tends to arrive with a different trigger.
          </p>
          <div className="mt-[42px] grid gap-x-[28px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-[42px]">
            {usLocations.map((location) => (
              <article
                key={location.title}
                className="relative min-h-[150px] rounded-[8px] border border-[#0B15301F] self-stretch p-4 sm:p-5 lg:p-[20px] bg-[#66666614]"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="-ml-4 border-l-[3px] border-[#0FEADB] pl-4 text-[12px] font-medium leading-[1.4] text-white sm:-ml-5 sm:pl-5 sm:text-[15px] sm:leading-[27px] 2xl:text-[18px] lg:-ml-[20px] lg:pl-[20px]">
                    {location.title}
                  </h3>
                  <Icon
                    icon={location.icon}
                    className="mt-[-1px] shrink-0 text-[22px] text-[#0FEADB] sm:text-[25px] 2xl:text-[30px]"
                  />
                </div>
                <p className="mt-[18px] text-[12px] leading-[1.65] text-[#D1D1D1] sm:text-[13px] 2xl:text-[14px]">
                  {location.text}
                </p>
              </article>
            ))}
          </div>
        </section> */}

        {/* <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="text-[20px] font-medium text-[#FEFEFE] sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]">
            Scoping Tips by Audit Type
          </h2>
          <p className="mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            A short scoping conversation prevents the most common surprise:
            finishing a test that does not cover what the auditor wanted.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {auditTips.map((tip) => (
              <article
                key={tip.title}
                className="rounded-[8px] border border-[#1A2534] bg-[#0D1522] p-5 sm:p-6"
              >
                <div className="flex items-center gap-[10px]">
                  <span
                    aria-hidden="true"
                    className="h-[2px] w-[28px] shrink-0 bg-[#168A88]"
                  />
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0FEADB] sm:text-[12px] 2xl:text-[14px]">
                    {tip.title}
                  </h3>
                </div>
                <ul className="mt-5 space-y-3">
                  {tip.tips.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#C2C7D0] sm:text-[13px] 2xl:text-[14px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[3px] flex size-[16px] shrink-0 items-center justify-center rounded-full bg-[#A4C75F] text-[14px] leading-none text-[#0D1522]"
                      >
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section> */}

        {/* <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="text-[20px] text-center font-medium text-[#FEFEFE] sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]">
            Where We Work
          </h2>
          <p className="mx-auto mt-2 max-w-[997px] text-center text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            We support US companies nationwide, including teams in New York, the
            San Francisco Bay Area, Austin, Dallas, Houston, Boston, Chicago,
            Seattle, Atlanta, Washington DC, Los Angeles, Miami, Denver and
            Charlotte. Testing is delivered remotely, and we join kick-off
            calls, readouts and tabletop exercises by video.
          </p>
          <div className="mx-auto mt-10 flex max-w-full flex-wrap justify-center gap-2">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-[#3A3A6B] bg-[#12152A] px-3 py-1.5 text-[11px] leading-[18px] text-[#D2D8E9] sm:px-4 sm:py-2 sm:text-[12px] 2xl:text-[14px]"
              >
                {area}
              </span>
            ))}
          </div>
        </section> */}

        {/* <section
          id="related-services"
          className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8"
        >
          <h2 className="text-[20px] font-medium text-[#FEFEFE] sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]">
            Related ISECURION Services
          </h2>
          <p className="mx-auto mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Testing sits alongside monitoring, response and compliance work.
            These are the services US clients most often add.
          </p>
          <div className="mt-11 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {relatedServices.map((service) => (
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
                <h3 className="mt-4 text-[14px] font-extrabold leading-[1.4] text-white sm:text-[16px] 2xl:text-[19px]">
                  {service.title}
                </h3>
                <p className="mt-2 text-[12px] leading-[1.65] text-[#9AA6CB] sm:text-[14px] 2xl:text-[16px]">
                  {service.text}
                </p>
              </article>
            ))}
          </div>
        </section> */}

        {/* <section className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-[116px] sm:pt-20 lg:px-8">
          <h2 className="text-center text-[20px] font-medium tracking-[-0.02em] text-[#FEFEFE] sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]">
            For US Service Providers
          </h2>
          <div className="mt-9 rounded-[16px] bg-black px-4 py-7 text-center sm:mt-[52px] sm:px-6 sm:py-8 lg:px-8">
            <h3 className="text-[16px] font-semibold leading-6 text-white sm:text-[17px] 2xl:text-[19px]">
              Short on testers or need a specialist?
            </h3>
            <p className="mx-auto mt-4 max-w-[1000px] text-[13px] leading-[1.7] text-[#D1D1D1] sm:mt-5 sm:text-[15px] 2xl:text-[15px]">
              Our Bengaluru team can take overflow or specialist engagements and
              report to your template under your brand, where your customer
              agreements allow.
            </p>
            <a
              href="#quote-form"
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-white px-5 text-[14px] font-medium text-[#31435C] transition-colors hover:bg-[#DCE8F7] sm:mt-8 sm:px-6 2xl:text-[15px]"
            >
              Start a Conversation <span className="ml-1">→</span>
            </a>
          </div>
        </section> */}

        {/* <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="text-[20px] font-medium sm:leading-[57px] text-[#FEFEFE] sm:text-[30px] 2xl:text-[38px]">
            Frequently Asked Questions:
            <br />
            Penetration Testing in the US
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
        </section> */}
      </div>

      <InsightCTA
        heading="Book Your US Penetration Test Before the Audit Does It for You"
        paragraph="CREST accredited for penetration testing, CERT-In empanelled and ISO 27001:2022 certified. Share your framework and deadline, and we will return a scope and a schedule."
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
            href: "/services/vulnerability-assessment-penetration-testing",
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
