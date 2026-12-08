"use client";
import { useRef, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import InsightCTA from "../../../components/ui/InsightCTA";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { marketSocSebiServices } from "../../../services/api/contact";
import { toast } from "react-toastify";
import heroBackground from "../../../assets/insights/market-soc-sebi/Group.png";

interface ContactFormData {
  email: string;
  companyname: string;
  phoneNumber: string;
  need: string;
  message: string;
  consent: boolean;
  turnstileToken: string;
}

const reasons = [
  "Market SOC (MSOC) setup and monitoring",
  "Annual VAPT of trading systems, APIs and infrastructure",
  "Defined log retention and cyber incident reporting timelines",
];

const complianceOverviewCards = [
  {
    title: "1. Surge in Cyber Threats Targeting Capital Markets",
    icon: "bi-shield-lock",
    intro: "SEBI-regulated platforms face increasingly sophisticated attacks:",
    points: [
      "Trading platform intrusions and market manipulation",
      "API abuse and algo trading exploits",
      "Account takeover and identity fraud",
      "Ransomware targeting broker systems",
      "Insider threats and data exfiltration",
      "Third-party vendor compromises",
    ],
    takeaway:
      "A single breach in market infrastructure can trigger systemic financial risk and regulatory action.",
  },
  {
    title: "2. SEBI's CSCRF & MSOC Mandatory Requirements",
    icon: "bi-bank2",
    intro: "SEBI's CSCRF mandates full compliance covering:",
    points: [
      "Market SOC (MSOC) setup and 24x7 monitoring",
      "Annual VAPT of all critical systems",
      "Cyber incident reporting within defined timelines",
      "Log retention and audit trail management",
      "DR/BCP planning and testing",
      "Third-party and vendor risk management",
    ],
    takeaway:
      "Mandatory for all SEBI-registered intermediaries with tiered compliance requirements based on entity size and criticality.",
  },
];

const mandateImpactCards = [
  {
    title: "1. SEBI CSCRF Technical Mandates",
    icon: "bi:shield-check",
    intro: "",
    points: [
      "Market SOC (MSOC) implementation and 24×7 monitoring",
      "Annual VAPT of trading platforms, APIs, infrastructure",
      "Log retention as per SEBI-defined periods",
      "Cyber incident reporting to SEBI within 6 hours (critical)",
      "Endpoint, network and privileged access security",
      "Cloud security controls for cloud-hosted systems",
      "Secure SDLC for in-house developed trading systems",
      "Patch and vulnerability management programs",
    ],
    takeaway:
      "Only qualified, experienced cybersecurity firms with capital markets expertise should conduct these assessments.",
  },
  {
    title: "2. Systemic Risk to Financial Markets & National Security",
    icon: "bi-globe2",
    intro: "SEBI-regulated infrastructure stores and processes:",
    points: [
      "Investor identity and financial data at scale",
      "Real-time market transaction data",
      "Settlement and clearing records",
      "Cross-border fund flows and remittance data",
    ],
    takeaway:
      "A breach in capital market infrastructure can destabilise financial systems and trigger regulatory and national-level consequences.",
  },
];

const auditControlCards = [
  {
    title: "SEBI CSCRF Technical Security Controls",
    items: [
      {
        label: "Trading Platform & Application Security",
        description:
          "VAPT of trading systems, mobile apps, web portals, broker dashboards and client-facing APIs.",
      },
      {
        label: "Network & Perimeter Security",
        description:
          "Firewall rule review, IDS/IPS assessment, network segmentation, DMZ controls and VPN security.",
      },
      {
        label: "Endpoint & Identity Security",
        description:
          "EDR/antivirus coverage, PAM review, MFA enforcement, administrator access controls.",
      },
      {
        label: "Cloud & Infrastructure Security",
        description:
          "Cloud configuration review (AWS/GCP/Azure), IAM, encryption, storage controls and monitoring.",
      },
      {
        label: "Log Management & Monitoring",
        description:
          "SIEM deployment review, log integrity, retention validation and SOC monitoring capability assessment.",
      },
      {
        label: "DR/BCP & Resilience",
        description:
          "DR site assessment, RTO/RPO validation, backup testing and business continuity plan review.",
      },
    ],
  },
  {
    title: "SEBI CSCRF Governance & Compliance Controls",
    items: [
      {
        label: "MSOC Setup & Readiness",
        description:
          "Validating MSOC architecture, tool stack, staffing, playbooks and escalation procedures.",
      },
      {
        label: "Incident Response",
        description:
          "IR plan review, tabletop exercises, SEBI incident reporting workflow validation and notification timelines.",
      },
      {
        label: "Third-Party & Vendor Risk",
        description:
          "Vendor security assessment, contractual controls, access reviews and supply chain risk management.",
      },
      {
        label: "Patch & Vulnerability Management",
        description:
          "Vulnerability lifecycle review, patch SLA compliance and risk-based prioritisation controls.",
      },
      {
        label: "Secure SDLC",
        description:
          "Code review processes, DevSecOps maturity, pre-production security testing and release approval controls.",
      },
      {
        label: "Employee Awareness & Training",
        description:
          "Phishing simulation review, security awareness program assessment and SEBI-mandated training validation.",
      },
      {
        label: "Data Retention & Audit Trail",
        description:
          "SEBI log retention compliance, chain-of-custody, archive integrity and forensic readiness.",
      },
    ],
  },
];

const fieldClassName =
  "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-2.5 text-xs text-white outline-none placeholder:text-[#858585] focus:border-[#527FC5]";

const sebiRegulatedEntities = [
  {
    title: "Stock Brokers & Sub-Brokers",
    text: "Trading platform security, API VAPT, client data protection, PAM, log retention and MSOC monitoring.",
  },
  {
    title: "Depositories & DPs",
    text: "Depository participant cybersecurity audits, demat account security, network controls and incident response.",
  },
  {
    title: "Clearing Corporations",
    text: "Clearing and settlement system security, DR/BCP, resilience testing and CSCRF control validation.",
  },
  {
    title: "AMCs & Mutual Funds",
    text: "Fund management system VAPT, investor data security, cloud security and SEBI CSCRF compliance audits.",
  },
  {
    title: "RTAs, KRAs & Investment Advisers",
    text: "Registrar, KRA and investment adviser cybersecurity audits, data retention validation and governance assessments.",
  },
  {
    title: "Portfolio Managers & Research Analysts",
    text: "Client data protection, system security assessments and SEBI CSCRF compliance support for PMS and RA entities.",
  },
];

const sebiCybersecurityAuditCriticalReasons = [
  {
    title: "Regulatory Mandatory",
    text: "SEBI CSCRF and MSOC compliance are legally enforceable. Non-compliance can result in regulatory action, trading restrictions and penalties.",
  },
  {
    title: "Investor & Market Trust",
    text: "Demonstrable cybersecurity maturity builds investor confidence, enhances brand reputation and strengthens market credibility.",
  },
  {
    title: "Prevention of Financial & Market Loss",
    text: "Robust security controls reduce the risk of trading disruptions, data breaches, financial fraud and settlement failures.",
  },
  {
    title: "Business Continuity",
    text: "DR/BCP and resilience controls ensure uninterrupted trading platform operations and rapid recovery from cyber incidents.",
  },
  {
    title: "Exchange & Clearing Approvals",
    text: "NSE, BSE and other exchanges increasingly require SEBI CSCRF compliance evidence before approving new intermediary registrations and technology systems.",
  },
  {
    title: "Long-Term Market Legitimacy",
    text: "Cybersecurity maturity and SEBI compliance are increasingly prerequisites for institutional partnerships, investor due diligence and long-term market participation.",
  },
];

const sebiComplianceSupportCards = [
  {
    title: "MSOC Gap Assessment & CSCRF Mapping",
    text: "Comprehensive review of your current security posture mapped against SEBI CSCRF controls with a prioritised remediation roadmap and compliance timeline.",
    icon: "bi:shield-check",
  },
  {
    title: "VAPT of Trading Platforms & APIs",
    text: "SEBI-aligned vulnerability assessment and penetration testing of trading systems, mobile apps, broker portals, APIs, cloud infrastructure and network perimeter.",
    icon: "basil:search-outline",
  },
  {
    title: "MSOC Setup & SOC Advisory",
    text: "SOC architecture design, SIEM tool selection, use case development, alert triage playbooks and 24x7 monitoring capability assessment for SEBI's MSOC requirements.",
    icon: "boxicons:monitor",
  },
  {
    title: "Incident Response & DR/BCP",
    text: "IR plan development, tabletop exercises, SEBI incident reporting workflow validation, DR site assessment and BCP testing aligned with SEBI's resilience requirements.",
    icon: "mdi:file-document-outline",
  },
  {
    title: "Third-Party & Vendor Risk Management",
    text: "Vendor security questionnaire review, third-party access audits, contractual security clause validation and supply chain risk assessments for SEBI-regulated entities.",
    icon: "mdi:account-group-outline",
  },
  {
    title: "vCISO & Ongoing Compliance Support",
    text: "Quarterly VAPT cycles, continuous compliance monitoring, regulatory update tracking and annual SEBI cyber resilience assessments to maintain sustained MSOC compliance.",
    icon: "mdi:layers-outline",
  },
];

const faqs = [
  {
    question: "What is Market SOC (MSOC) under SEBI?",
    answer:
      "Market SOC (MSOC) is a SEBI-mandated Security Operations Center framework under SEBI's Cyber Security and Cyber Resilience Framework (CSCRF). It requires qualifying SEBI-regulated entities - including stock brokers, depositories, clearing corporations, AMCs and RTAs - to establish and operate a Security Operations Center that continuously monitors, detects and responds to cybersecurity threats, aligned with SEBI's regulatory requirements.",
  },
  {
    question: "Which SEBI-regulated entities are required to implement MSOC?",
    answer:
      "SEBI's CSCRF applies to all SEBI-regulated entities including stock brokers, sub-brokers, depository participants, clearing members, AMCs/mutual funds, portfolio managers, investment advisers, RTAs, KRAs, research analysts and other market intermediaries. The compliance tier and specific MSOC requirements vary by entity size and criticality as defined by SEBI.",
  },
  {
    question: "What does SEBI's CSCRF require from regulated entities?",
    answer:
      "SEBI's CSCRF mandates: SOC implementation and 24x7 monitoring, VAPT at defined intervals, log management with defined retention periods, cyber incident reporting within 6 hours for critical incidents, DR/BCP testing, third-party risk management, secure SDLC, endpoint and network security controls, privileged access management and annual cyber resilience assessments.",
  },
  {
    question: "How often must SEBI-regulated entities conduct VAPT?",
    answer:
      "SEBI's CSCRF mandates VAPT at least annually for all regulated entities. Entities with internet-facing systems, trading platforms or critical infrastructure are expected to conduct VAPT more frequently, especially after significant system changes or following cyber incidents. ISECURION provides rapid, SEBI-aligned VAPT cycles with clear, actionable remediation reports.",
  },
  {
    question: "What is the SEBI cyber incident reporting timeline?",
    answer:
      "SEBI requires regulated entities to report cybersecurity incidents within defined timelines - typically within 6 hours of detection for critical incidents, with a detailed incident report to follow. ISECURION helps entities build incident response playbooks and SEBI-aligned reporting workflows to meet these strict timelines.",
  },
  {
    question: "Does ISECURION help with SEBI DR/BCP audit requirements?",
    answer:
      "Yes. ISECURION reviews and validates DR/BCP policies, conducts tabletop exercises, and assesses RTO/RPO targets against SEBI's resilience requirements. We verify that failover mechanisms, backup systems and recovery procedures meet SEBI's cyber resilience standards and provide detailed remediation guidance where gaps are identified.",
  },
  {
    question: "How long does an MSOC compliance engagement take?",
    answer:
      "A typical MSOC gap assessment and VAPT cycle can be completed in 2 to 4 weeks depending on the entity's size, infrastructure complexity and evidence readiness. Full CSCRF compliance implementation support may span 6 to 12 weeks for larger intermediaries. ISECURION provides a detailed timeline and Statement of Work before engagement commencement.",
  },
  {
    question:
      "Does ISECURION cover third-party and vendor risk management for SEBI entities?",
    answer:
      "Yes. ISECURION provides comprehensive third-party risk management services including vendor security questionnaire reviews, third-party access audits, contractual security clause validation and supply chain risk assessments - all aligned with SEBI CSCRF's vendor risk requirements.",
  },
  {
    question:
      "Does ISECURION provide ongoing MSOC support after the initial audit?",
    answer:
      "Yes. ISECURION offers vCISO services, quarterly VAPT cycles, continuous compliance monitoring, SEBI regulatory update tracking and annual cyber resilience assessment support to ensure sustained MSOC compliance. Our engagement does not end at the audit report - we stay with you through remediation and beyond.",
  },
  {
    question: "How do we start with ISECURION's MSOC services?",
    answer: (
      <>
        Contact ISECURION via the snapshot form on this page or email{" "}
        <a
          href="mailto:info@isecurion.com"
          className="text-[#72A5FF] underline underline-offset-2"
        >
          info@isecurion.com
        </a>{" "}
        to schedule a discovery call. We will scope your entity's
        infrastructure, identify applicable SEBI CSCRF tiers, map required
        controls and provide a customised timeline and Statement of Work.
      </>
    ),
  },
];

function page() {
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
      const response = await marketSocSebiServices({ ...data, turnstileToken });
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
    <main className="min-h-screen overflow-hidden bg-[#050B16] text-white max-sm:[&_p]:leading-[1.7]">
      <section
        className="relative bg-cover bg-center pb-10"
        style={{ backgroundImage: `url(${heroBackground.src})` }}
      >
        <div className="mx-auto max-w-7xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#12467A]/20 blur-[100px]"
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-9 sm:px-6 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-8 lg:py-14">
            <div className="col-span-full">
              <InsightBreadcrumb currentPage="SEBI's Market SOC (MSOC)" />
            </div>
            <div className="flex flex-col">
              <h1>
                Achieve SEBI's Market SOC (MSOC) Requirements with India's
                Trusted Cybersecurity Partner
              </h1>
              <h3 className="mt-5 text-[14px] font-bold text-white sm:text-[17px] 2xl:text-[20px]">
                Mandatory for all SEBI-regulated entities
              </h3>
              <p className="mt-3 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[440px]">
                SEBI's Cyber Security and Cyber Resilience Framework (CSCRF)
                mandates Market SOC implementation, periodic VAPT, log
                retention, incident reporting, and DR/BCP controls for stock
                brokers, depositories, AMCs, and all market intermediaries.
              </p>

              <h3 className="mt-5 text-[14px] font-bold text-white sm:text-[17px] 2xl:text-[20px]">
                SEBI CSCRF mandates (high level)
              </h3>
              <ul className="mt-4 list-disc space-y-1 pl-4 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[440px]">
                {reasons.map((reason) => (
                  <li key={reason} className="pl-0.5">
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
                Request a Snapshot – MSOC & SEBI Compliance
              </h3>
              <p className="mt-3 text-[12px] font-medium leading-[32px] text-[#D9D9D9] sm:text-[13px] 2xl:text-[18px]">
                Get a high-level gap summary mapped to SEBI CSCRF.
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
                        required: "Company name is required",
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
                      <p className="mt-1 text-[12px] text-[#EF5555]">
                        {errors.companyname.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Phone / WhatsApp <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="Phone / WhatsApp"
                      {...register("phoneNumber", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^\+?[0-9\s-]{7,}$/,
                          message: "Enter a valid phone number",
                        },
                      })}
                      className={`${fieldClassName} ${
                        errors.phoneNumber
                          ? "border border-[#EF5555] focus:border-[#EF5555]"
                          : ""
                      }`}
                    />

                    {errors.phoneNumber && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.phoneNumber.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="need"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Select requirement
                    </label>

                    <div className="relative">
                      <select
                        id="need"
                        className={`${fieldClassName} appearance-none pr-10 ${
                          errors.need
                            ? "border border-[#EF5555] focus:border-[#EF5555]"
                            : ""
                        }`}
                        {...register("need", {
                          required: "Please select a requirement",
                        })}
                      >
                        <option value="">Select requirement</option>
                        <option value="MSOC Gap Assessment">
                          MSOC Gap Assessment
                        </option>
                        <option value="SEBI CSCRF Compliance Audit">
                          SEBI CSCRF Compliance Audit
                        </option>
                        <option value="VAPT for SEBI Regulated Entity">
                          VAPT for SEBI Regulated Entity
                        </option>
                        <option value="Full MSOC Implementation Support">
                          Full MSOC Implementation Support
                        </option>
                        <option value="vCISO / Ongoing Compliance Support">
                          vCISO / Ongoing Compliance Support
                        </option>
                      </select>

                      <Icon
                        icon="mdi:chevron-down"
                        width={20}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
                      />
                    </div>

                    {errors.need && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.need.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="short-message"
                    className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                  >
                    Short message (optional)
                  </label>
                  <textarea
                    id="short-message"
                    rows={3}
                    placeholder=""
                    {...register("message")}
                    className={`${fieldClassName} min-h-[82px] resize-y py-3`}
                  />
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
                    By clicking submit below, you agree to our Terms of Use and
                    Privacy Policy. You consent to ISECURION Technology &
                    Consulting Pvt. Ltd. storing and processing the information
                    submitted above to provide the requested content.
                  </label>
                </div>
                {errors.consent && (
                  <p className="mt-1 text-[11px] text-[#EF5555]">
                    {errors.consent.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-8 flex h-11 sm:h-14 w-full items-center justify-center rounded-[10px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[15px] 2xl:text-[18px]"
                >
                  {loading ? "Submitting..." : "Get Your Free Scoping Call"}
                  {!loading && <span className="ml-1.5">→</span>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#060D1B] pt-10 sm:pt-20">
        <section className="mt-4 mx-auto max-w-7xl px-4 py-6 sm:mt-8 sm:px-6 sm:py-14 lg:px-8">
          <h2>Introduction</h2>
          <p className="mt-4 text-[13px] leading-6 text-[#BFC4CE] sm:text-[15px] sm:leading-[31px] 2xl:text-[16px]">
            India's capital markets ecosystem is undergoing a fundamental shift
            in its approach to cybersecurity. Stock brokers, depositories,
            clearing corporations, Asset Management Companies (AMCs), Registrar
            and Transfer Agents (RTAs), KYC Registration Agencies (KRAs),
            portfolio managers, investment advisers, and all other
            SEBI-regulated market intermediaries are now required to meet SEBI's
            Cyber Security and Cyber Resilience Framework (CSCRF) - which
            mandates the establishment of a Market SOC (MSOC). The Market SOC
            requirement reflects SEBI's recognition that capital markets
            infrastructure is a critical national asset. A single breach in a
            trading platform, depository participant system, or clearing
            mechanism can have cascading effects on financial stability,
            investor confidence, and market integrity. SEBI has therefore
            mandated that regulated entities: establish and operate a Market SOC
            (MSOC) for continuous threat monitoring; conduct periodic VAPT of
            all critical systems; maintain defined log retention and implement
            robust incident reporting workflows; comply with third-party risk
            management, DR/BCP, and privileged access controls under the broader
            CSCRF. These requirements are not optional - they are enforceable
            regulatory mandates with serious consequences for non-compliance,
            including regulatory censure, trading restrictions, and reputational
            damage. In this insight, we explain what MSOC compliance involves,
            which entities are covered, what controls SEBI mandates, and how
            ISECURION - a SEBI-aligned cybersecurity firm with deep capital
            markets expertise - helps SEBI-regulated entities achieve and
            sustain compliance.
          </p>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[962px]">
            Why Market SOC (MSOC) Compliance Has Become Mandatory for
            SEBI-Regulated Entities
          </h2>
          <p className="mt-4 text-[13px] leading-6 text-[#BFC4CE] sm:text-[15px] sm:leading-7 2xl:text-[16px]">
            Escalating cyber threats and SEBI's evolving regulatory framework
            are reshaping capital market cybersecurity requirements.
          </p>
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {complianceOverviewCards.map((card) => (
              <article
                key={card.title}
                className="flex h-full flex-col rounded-2xl border border-[#263342] bg-[#0F1725] p-5 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF0FF]">
                    <Icon
                      icon={card.icon}
                      width={22}
                      aria-hidden="true"
                      className="text-[#3C5CFF]"
                    />
                  </span>
                  <h3 className="text-[14px] font-bold leading-5 text-white sm:text-[16px] sm:leading-6">
                    {card.title}
                  </h3>
                </div>
                <div className="mt-4 sm:pl-14">
                  <p className="text-[13px] leading-6 text-[#C3C7D0] sm:text-[15px]">
                    {card.intro}
                  </p>
                  <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[13px] leading-6 text-[#C3C7D0] sm:text-[15px]">
                    {card.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div
                    aria-hidden="true"
                    className="mt-4 h-1 w-14 rounded-full bg-[#3C5CFF]"
                  />
                  <p className="mt-3 text-[13px] leading-6 text-[#C3C7D0] sm:text-[15px]">
                    {card.takeaway}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2>SEBI's CSCRF & MSOC Mandates</h2>
          <p className="mt-4 text-[13px] leading-6 text-[#BFC4CE] sm:text-[15px] sm:leading-7 2xl:text-[16px]">
            Core cybersecurity requirements enforced by SEBI for all regulated
            capital market entities.
          </p>
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {mandateImpactCards.map((card) => (
              <article
                key={card.title}
                className="flex h-full flex-col rounded-2xl border border-[#263342] bg-[#0F1725] p-5 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF0FF]">
                    <Icon
                      icon={card.icon}
                      width={22}
                      aria-hidden="true"
                      className="text-[#3C5CFF]"
                    />
                  </span>
                  <h3 className="text-[14px] font-bold leading-5 text-white sm:text-[16px] sm:leading-6">
                    {card.title}
                  </h3>
                </div>
                <div className="mt-4 sm:pl-14">
                  <p className="text-[13px] leading-6 text-[#C3C7D0] sm:text-[15px]">
                    {card.intro}
                  </p>
                  <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[13px] leading-6 text-[#C3C7D0] sm:text-[15px]">
                    {card.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div
                    aria-hidden="true"
                    className="mt-4 h-1 w-14 rounded-full bg-[#3C5CFF]"
                  />
                  <p className="mt-3 text-[13px] leading-6 text-[#C3C7D0] sm:text-[15px]">
                    {card.takeaway}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2>What MSOC & SEBI CSCRF Audits Cover</h2>
          <p className="mt-4 text-[13px] leading-6 text-[#BFC4CE] sm:text-[15px] sm:leading-7 2xl:text-[16px]">
            A comprehensive cybersecurity and compliance audit framework
            tailored to SEBI-regulated capital market environments.
          </p>
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {auditControlCards.map((card) => (
              <article
                key={card.title}
                className="h-full rounded-[17px] border border-[#263342] bg-[#0E1523] p-5 sm:p-7"
              >
                <h3 className="text-[15px] font-bold leading-6 text-white sm:text-[16px]">
                  {card.title}
                </h3>
                <ul className="mt-6 list-disc space-y-4 pl-4 text-[13px] leading-6 text-[#C3C7D0] sm:space-y-5 sm:text-[15px]">
                  {card.items.map(({ label, description }) => (
                    <li key={label}>
                      <strong className="font-semibold text-[#D6D9E0]">
                        {label}:
                      </strong>{" "}
                      {description}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2>Who Needs MSOC Compliance?</h2>
          <p className="mt-4 text-[13px] leading-6 text-[#BFC4CE] sm:text-[15px] sm:leading-7 2xl:text-[16px]">
            SEBI's CSCRF applies to a wide range of capital market entities.
            ISECURION serves all SEBI-regulated intermediaries.
          </p>

          <div className="mt-[42px] grid gap-x-[28px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-[42px]">
            {sebiRegulatedEntities.map((location) => (
              <article
                key={location.title}
                className="relative min-h-[150px] rounded-[8px] border border-[#0B15301F] self-stretch p-4 sm:p-5 lg:p-[20px] bg-[#66666614]"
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
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="mwx-w-[806px]">
            Why MSOC & SEBI Cybersecurity Audits Are Critical
          </h2>
          <p className="mt-4 text-[13px] leading-6 text-[#BFC4CE] sm:text-[15px] sm:leading-7 2xl:text-[16px]">
            SEBI CSCRF compliance is not just a regulatory checkbox - it is
            foundational to the long-term safety, trust, and resilience of
            India's capital markets.
          </p>

          <div className="mt-[42px] grid gap-x-[28px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-[42px]">
            {sebiCybersecurityAuditCriticalReasons.map((location) => (
              <article
                key={location.title}
                className="relative min-h-[150px] rounded-[8px] border border-[#0B15301F] self-stretch p-4 sm:p-5 lg:p-[20px] bg-[#66666614]"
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
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[806px]">
            How ISECURION Supports MSOC & SEBI CSCRF Compliance
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
            {sebiComplianceSupportCards.map((card) => (
              <article
                key={card.title}
                className="min-h-[200px] rounded-[13px] border border-[#E9EEF52E] bg-[#060D1B] p-5 sm:min-h-[210px] lg:min-h-[220px] lg:p-[22px]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-[13px] bg-white">
                  <Icon
                    icon={card.icon}
                    width={24}
                    aria-hidden="true"
                    className="text-[#3B63D4]"
                  />
                </span>
                <h3 className="mt-[18px] text-[13px] font-bold leading-5 text-white sm:text-[14px] 2xl:text-[16px]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[12px] leading-[1.65] text-[#BFC4CE] sm:text-[13px] 2xl:text-[15px]">
                  {card.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2>Conclusion</h2>
          <p className="mt-4 text-[13px] leading-6 text-[#BFC4CE] sm:text-[15px] sm:leading-[31px] 2xl:text-[16px]">
            India's capital markets are entering a new era of mandatory
            cybersecurity governance. SEBI's Cyber Security and Cyber Resilience
            Framework (CSCRF) - with its Market SOC (MSOC) mandate - represents
            a fundamental shift in how SEBI-regulated entities must approach
            information security. The requirements are comprehensive,
            enforceable and continuously evolving. ISECURION, with deep
            expertise in capital market cybersecurity and SEBI compliance, helps
            stock brokers, depositories, AMCs, clearing corporations and all
            SEBI-regulated intermediaries achieve and sustain full CSCRF
            compliance - from initial gap assessment and MSOC setup through
            VAPT, DR/BCP testing, incident response readiness and ongoing vCISO
            support. Partner with ISECURION to transform your regulatory
            obligation into a genuine competitive advantage built on
            demonstrated cybersecurity maturity.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[682px]">
            Frequently Asked Questions: Market SOC (MSOC) Services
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
                <p className="whitespace-pre-line border-t border-[#17252E] px-3 py-4 text-[13px] leading-[1.7] text-[#AAB5C5] sm:px-4 sm:text-[14px] 2xl:text-[16px]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <InsightCTA
        heading="Ready to Achieve MSOC & SEBI CSCRF Compliance?"
        paragraph="Get Market SOC implementation, SEBI CSCRF audit and VAPT support from India's trusted capital markets cybersecurity experts."
        buttons={[
          {
            href: "/company/contact",
            content: (
              <>
                Speak to a SEBI Cybersecurity Expert Now{" "}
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
