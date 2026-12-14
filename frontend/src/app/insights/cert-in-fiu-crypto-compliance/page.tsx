"use client";
import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";
import { certInFiuCryptoCompliance } from "../../../services/api/contact";
import { useFormRedirect } from "../../../lib/formRedirect";

const CONTACT_URL = "/company/contact";

interface SnapshotFormData {
  email: string;
  companyname: string;
  phoneNumber: string;
  need: string;
  message: string;
  consent: boolean;
}

type IconItem = { icon: string; title: string; description: string };

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const requirementOptions = [
  "CERT-In Cybersecurity Audit",
  "FIU-IND / PMLA Compliance Audit",
  "Combined CERT-In + FIU-IND Audit",
  "VAPT for Crypto / VDA Platform",
  "vCISO / Ongoing Compliance Support",
];

const heroCards = [
  {
    title: "Surge in cyber theft",
    text: "Account takeovers, phishing, API abuse, wallet breaches and insider threats are prominent risks for crypto platforms.",
  },
  {
    title: "FIU-IND & PMLA demands",
    text: "Mandatory KYC/CDD/KYB, STR/CTR/NTR reporting, transaction monitoring and retention norms for all reporting entities.",
  },
];

const heroMandates = [
  "100% coverage of critical systems",
  "180-day log retention",
  "Periodic security audits and timely incident reporting",
];

const auditCover = {
  certIn: [
    {
      label: "Cloud & Infrastructure Security:",
      text: "VPC, SG, firewall review; IAM, encryption; segmentation & monitoring.",
    },
    {
      label: "Application Security (Web, Mobile, API):",
      text: "OWASP Top 10, API abuse prevention, authentication hygiene, KYC/AML module security.",
    },
    {
      label: "Wallet & Key Management:",
      text: "Hot/warm/cold wallet review; HSM & KMS usage; multi-sig controls; seed phrase protection.",
    },
    {
      label: "Blockchain Infrastructure:",
      text: "Node protection, RPC endpoint security, chain reorg risk, smart contract integration audits.",
    },
  ],
  fiu: [
    {
      label: "Registration Validation:",
      text: "Ensuring the platform is registered as a Reporting Entity.",
    },
    {
      label: "AML/CFT Policy Audit:",
      text: "Risk classification, sanctions screening, EDD, AML controls.",
    },
    {
      label: "KYC / CDD / KYB:",
      text: "Identity verification, onboarding checks, partner verification, ongoing due diligence.",
    },
    {
      label: "Transaction Monitoring:",
      text: "Rule-based alerts, anomaly detection, risk scoring & case investigation flows.",
    },
    {
      label: "STR/CTR/NTR Audit:",
      text: "Reporting validation via FINnet Portal.",
    },
    {
      label: "Governance & Internal Audit:",
      text: "Validating PO/DD roles, governance processes & AML security controls.",
    },
    {
      label: "Data Retention & Logs:",
      text: "CERT-In 180-day log rule, FIU retention standards, chain-of-custody validation.",
    },
    {
      label: "Training & Awareness:",
      text: "AML/CFT staff training and periodic assessments.",
    },
  ],
};

const whyCritical: IconItem[] = [
  {
    icon: "mdi:shield-check-outline",
    title: "Regulatory Mandatory",
    description:
      "CERT-In + FIU-IND audits are legally required for crypto platforms, ensuring alignment with national cybersecurity laws.",
  },
  {
    icon: "mdi:account-group-outline",
    title: "Customer Trust",
    description:
      "Security posture directly impacts user confidence, retention, and brand reputation.",
  },
  {
    icon: "mdi:hand-coin-outline",
    title: "Prevention of Financial Loss",
    description:
      "Robust security controls reduce risk of hacks, fraud, wallet theft, and smart contract exploits.",
  },
  {
    icon: "mdi:recycle-variant",
    title: "Business Continuity",
    description:
      "Security helps maintain uninterrupted platform operations and reduces the impact of cyber incidents.",
  },
  {
    icon: "mdi:bank-outline",
    title: "Banking & Partner Approvals",
    description:
      "Most banks and industry partners now require CERT-In & FIU-IND compliance before onboarding crypto exchanges and VDA providers.",
  },
  {
    icon: "mdi:chart-line",
    title: "Long-Term Market Legitimacy",
    description:
      "Security maturity and compliance standards determine long-term stability and survivability in the digital asset industry.",
  },
];

const support: IconItem[] = [
  {
    icon: "mdi:shield-check-outline",
    title: "End-to-End CERT-In Cyber Audit",
    description:
      "Full evaluation of crypto infrastructure, applications, APIs, wallets, cloud, and blockchain components.",
  },
  {
    icon: "mdi:file-search-outline",
    title: "FIU-IND Compliance Implementation",
    description:
      "KYC/KYB, AML/CFT, TMS audit, reporting readiness and governance alignment.",
  },
  {
    icon: "mdi:layers-outline",
    title: "VAPT, SOC & vCISO",
    description:
      "Rapid VAPT cycles, SOC readiness and ongoing vCISO services for operational resilience.",
  },
];

const faqs = [
  {
    question: "What is a CERT-In Empaneled Cybersecurity Audit for crypto exchanges?",
    answer:
      "It is an independent security audit of a crypto exchange or VDA platform carried out by a CERT-In empaneled auditor. It covers cloud and infrastructure, web, mobile and API security, wallet and key management, blockchain infrastructure, logging and incident response, and results in a formal audit report with findings and remediation guidance.",
  },
  {
    question: "Do VDA providers need FIU-IND registration?",
    answer:
      "Yes. Since March 2023, virtual digital asset service providers have been brought under the Prevention of Money Laundering Act, 2002 and must register with FIU-IND as Reporting Entities. This applies to exchanges, custodians, wallet providers and other VDA businesses serving users in India.",
  },
  {
    question: "What systems are considered critical for CERT-In audits?",
    answer:
      "Systems that store or process user funds, identity data or transactions are treated as critical: trading engines, wallet infrastructure (hot, warm and cold), key management, KYC/AML modules, public APIs, blockchain nodes and RPC endpoints, and the cloud environments that host them.",
  },
  {
    question: "What does FIU-IND transaction monitoring audit cover?",
    answer:
      "It reviews how your transaction monitoring system detects suspicious activity: rule design and thresholds, anomaly detection, risk scoring, alert handling and case investigation workflows, and whether suspicious transactions are escalated and reported through FINnet within the required timelines.",
  },
  {
    question: "How long does a combined CERT-In + FIU audit take?",
    answer:
      "For most crypto exchanges and VDA providers, a combined audit takes four to eight weeks, depending on the size of the platform, the number of applications and integrations, and how ready your documentation and evidence are. Remediation and retesting can extend the timeline.",
  },
  {
    question: "Do you provide remediation support and vCISO services?",
    answer:
      "Yes. ISECURION supports you through remediation with prioritised fix guidance and retesting, and offers vCISO services for ongoing security leadership, policy maintenance, periodic VAPT and compliance monitoring.",
  },
  {
    question: "Are these audits required for international exchanges servicing Indian users?",
    answer:
      "Yes. Offshore VDA service providers that serve users in India are required to register with FIU-IND and comply with PMLA obligations, and they are expected to maintain strong cybersecurity controls in line with CERT-In directions. Several offshore exchanges have faced enforcement action for operating without registration.",
  },
  {
    question: "What about log retention requirements?",
    answer:
      "CERT-In's 2022 directions require ICT system logs to be maintained securely for a rolling period of 180 days within Indian jurisdiction, and VDA providers must also keep KYC and transaction records for five years. Under PMLA, records of transactions and client identity must be kept for at least five years.",
  },
  {
    question: "Will you help with FINnet portal reporting readiness?",
    answer:
      "Yes. We review your STR, CTR and NTR processes, reporting formats and timelines, and the roles of your Principal Officer and Designated Director, so that your team is ready to report accurately through the FINnet portal.",
  },
  {
    question: "How do we start?",
    answer:
      "Fill in the snapshot form at the top of this page or contact ISECURION. We will run a quick gap assessment of your CERT-In and FIU-IND posture, share a high-level summary and propose a scope and timeline for the full audit.",
  },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

const fieldClassName =
  "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-3.5 text-[13px] text-white outline-none placeholder:text-[#858585] focus:border-[#527FC5]";
const errorBorder = "border-[#EF5555] focus:border-[#EF5555]";
const labelClassName =
  "mb-2 block text-[13px] font-medium text-[#FEFEFE] sm:text-[15px]";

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

function Body({
  children,
  className = "mt-5",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`max-w-[1160px] text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[17px] ${className}`}
    >
      {children}
    </p>
  );
}

function RoundIcon({ icon }: { icon: string }) {
  return (
    <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#EEF3FF] text-[#2563EB]">
      <Icon icon={icon} width={24} />
    </span>
  );
}

/** Large card with a round icon, title, bullets and an optional footnote. */
function BulletPanel({
  icon,
  title,
  intro,
  points,
  note,
}: {
  icon: string;
  title: string;
  intro?: string;
  points: string[];
  note: string;
}) {
  return (
    <div className="flex h-full gap-4 rounded-2xl border border-[#1C2537] bg-[#0D1320] px-6 py-6 transition-colors duration-300 hover:border-[#2B3954]">
      <RoundIcon icon={icon} />
      <div className="flex min-w-0 flex-1 flex-col pt-3">
        <h3 className="text-[15px] font-semibold text-white">{title}</h3>
        {intro && (
          <p className="mt-4 text-[14px] text-[#C1C7D3] sm:text-[15px]">
            {intro}
          </p>
        )}
        <ul className="mt-4 list-disc space-y-1 pl-4 text-[13px] leading-[1.7] text-[#C1C7D3] sm:text-[15px]">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="mt-auto pt-10">
          <span className="block h-[3px] w-14 rounded-full bg-[#3B5BFF]" />
          <p className="mt-4 text-[13px] leading-[1.7] text-[#C1C7D3] sm:text-[14px]">
            {note}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Card with a round icon top-left, title and description. */
function IconTile({ icon, title, description }: IconItem) {
  return (
    <div className="h-full rounded-lg border border-[#141B2A] px-6 py-6 transition-colors duration-300 hover:border-[#2B3954]">
      <RoundIcon icon={icon} />
      <h3 className="mt-4 text-[15px] font-semibold text-white">{title}</h3>
      <p className="mt-2 text-[13px] leading-[1.6] text-[#C1C7D3]">
        {description}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Page() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const { success, failure } = useFormRedirect();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SnapshotFormData>({ mode: "onChange" });

  const submit = async (data: SnapshotFormData) => {
    setLoading(true);
    try {
      const response = await certInFiuCryptoCompliance({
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
    <main className="min-h-screen overflow-hidden bg-[#060D1B] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_45%_25%,#14306A_0%,#0B1630_40%,#070D1C_75%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#3A4A6E_1px,transparent_1px)] [background-size:16px_16px]"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[0.8fr_1.1fr] lg:gap-10 lg:px-8 lg:pb-20">
          <div className="col-span-full">
            <InsightBreadcrumb currentPage="Crypto & VDA Audit" />
          </div>

          {/* Left column */}
          <div className="flex flex-col">
            <h1 className="text-[28px] font-semibold leading-[1.3] text-white sm:text-[38px] lg:text-[42px]">
              How CERT-In, FIU-IND &amp; PMLA Compliance Are Transforming
              India&apos;s Digital Asset Security Landscape
            </h1>

            <div className="mt-10 space-y-4 lg:max-w-[365px]">
              {heroCards.map((c) => (
                <div
                  key={c.title}
                  className="rounded-[14px] bg-white/[0.06] px-5 py-5 backdrop-blur-sm"
                >
                  <h3 className="text-[15px] font-semibold text-white sm:text-[16px]">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-justify text-[13px] leading-[1.6] text-[#C9CED8] sm:text-[14px]">
                    {c.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-[14px] bg-white/[0.06] px-5 py-5 backdrop-blur-sm lg:max-w-[485px]">
              <h3 className="text-[15px] font-semibold text-white sm:text-[16px]">
                CERT-In mandates (high level)
              </h3>
              <ul className="mt-2 list-disc space-y-0.5 pl-5 text-[14px] leading-[1.7] text-[#C9CED8] sm:text-[16px]">
                {heroMandates.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Snapshot form */}
          <div
            id="quote-form"
            className="h-fit rounded-[23px] border border-white/5 bg-[#202123] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-9"
          >
            <h2 className="text-[18px] font-semibold leading-snug text-white sm:text-[22px]">
              Request a Snapshot - Crypto &amp; VDA Audit
            </h2>
            <p className="mt-2 text-[14px] text-[#D9D9D9] sm:text-[18px]">
              Get a CERT-In &amp; FIU-IND compliance gap summary.
            </p>

            <form
              className="mt-8 space-y-6"
              onSubmit={handleSubmit(submit)}
              noValidate
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-8">
                <div>
                  <label htmlFor="work-email" className={labelClassName}>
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
                    className={`${fieldClassName} ${errors.email ? errorBorder : ""}`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="company-name" className={labelClassName}>
                    Company Name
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
                    className={`${fieldClassName} ${errors.companyname ? errorBorder : ""}`}
                  />
                  {errors.companyname && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.companyname.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className={labelClassName}>
                    Phone / WhatsApp number{" "}
                    <span className="text-[#EF5555]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91...."
                    autoComplete="tel"
                    {...register("phoneNumber", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^\+?[0-9\s-]{7,}$/,
                        message: "Enter a valid phone number",
                      },
                    })}
                    className={`${fieldClassName} ${errors.phoneNumber ? errorBorder : ""}`}
                  />
                  {errors.phoneNumber && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.phoneNumber.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="need" className={labelClassName}>
                    Select requirement
                  </label>
                  <div className="relative">
                    <select
                      id="need"
                      defaultValue=""
                      {...register("need", {
                        required: "Please select a requirement",
                      })}
                      className={`${fieldClassName} appearance-none pr-10 ${errors.need ? errorBorder : ""}`}
                    >
                      <option value="" disabled>
                        Select your primary need *
                      </option>
                      {requirementOptions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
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
                <label htmlFor="short-message" className={labelClassName}>
                  Short Message
                </label>
                <textarea
                  id="short-message"
                  rows={2}
                  {...register("message")}
                  className={`${fieldClassName} h-auto min-h-[54px] resize-y py-3`}
                />
              </div>

              <Turnstile
                ref={turnstileRef}
                siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                onSuccess={(token) => setTurnstileToken(token)}
                onExpire={() => setTurnstileToken("")}
                onError={() => setTurnstileToken("")}
              />

              <div>
                <div className="flex items-start gap-3">
                  <input
                    id="consent"
                    type="checkbox"
                    {...register("consent", {
                      required:
                        "Please accept the Terms of Use and Privacy Policy",
                    })}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#4D78C4]"
                  />
                  <label
                    htmlFor="consent"
                    className="text-[11px] leading-[1.9] text-[#C9CED8] sm:text-[12px]"
                  >
                    By clicking submit below, you agree to our Terms of Use and
                    Privacy Policy. Additionally, you consent to allow ISECURION
                    Technology &amp; Consulting Pvt. Ltd. to store and process
                    the personal information submitted above to provide you the
                    content requested.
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
                disabled={loading || !turnstileToken}
                className="flex h-12 w-full items-center justify-center gap-1.5 rounded-[10px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:h-[60px] sm:text-[18px]"
              >
                {loading ? "Submitting..." : "Request a Callback"}
                {!loading && <Icon icon="mdi:arrow-right" width={18} />}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <Section className="mt-14 sm:mt-20">
        <h2 className="text-white">Introduction</h2>
        <Body>
          India&apos;s digital asset ecosystem is evolving faster than ever.
          Crypto exchanges, Virtual Digital Asset (VDA) service providers,
          custodial wallet companies, NFT platforms, and blockchain-based
          financial systems are increasingly becoming targets of cyber fraud,
          hacks, and compliance violations. In response, the Government of
          India - through CERT-In, FIU-IND, and the Prevention of Money
          Laundering Act (PMLA 2002) - has strengthened security, reporting,
          and compliance requirements for all VDA-related businesses. Crypto
          exchanges and VDASP (Virtual Digital Asset Service Providers) must
          now undergo: CERT-In Empaneled Cybersecurity Audits (Mandatory);
          FIU-IND Compliance &amp; Reporting Audits (Mandatory); PMLA Alignment,
          AML/CFT Controls &amp; Transaction Monitoring Audits. These
          regulations are no longer optional. They define the minimum
          acceptable security and compliance posture for operating in
          India&apos;s digital asset sector. In this insight, we explain what
          these audits involve, why they matter, and how ISECURION - a CERT-In
          Empaneled Auditor - helps crypto &amp; VDA firms stay compliant,
          secure, and audit-ready.
        </Body>
      </Section>

      {/* WHY MANDATORY */}
      <Section className="mt-10">
        <h2 className="max-w-[1060px] text-white">
          Why Cyber + FIU Compliance Has Become Mandatory for Indian Crypto
          Exchanges
        </h2>
        <Body>
          Rising cyber threats and evolving regulatory mandates are reshaping
          India&apos;s digital asset security landscape.
        </Body>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <BulletPanel
            icon="mdi:shield-key-outline"
            title="Surge in Cyber Theft Targeting Crypto Platforms"
            intro="Crypto-related cybercrime in India has risen significantly:"
            points={[
              "Account takeovers",
              "Phishing & social engineering",
              "API manipulation",
              "Wallet breaches",
              "Insider threats",
              "Compromised private keys",
            ]}
            note="Hackers exploit weak authentication, poor segregation of duties, and insecure wallet infrastructure."
          />
          <BulletPanel
            icon="mdi:bank-outline"
            title="FIU-IND's Mandatory PMLA Compliance for VDAs"
            intro="FIU-IND mandates full compliance with:"
            points={[
              "PMLA 2002",
              "KYC / CDD / KYB",
              "STR / CTR / NTR reporting",
              "Suspicious transaction flagging",
              "Transaction Monitoring Systems (TMS)",
              "Data retention norms",
            ]}
            note="Mandatory for all crypto entities registered as Reporting Entities under FIU-IND."
          />
        </div>
      </Section>

      {/* CERT-IN MANDATES */}
      <Section className="mt-10">
        <h2 className="text-white">CERT-In&apos;s Cybersecurity Mandates</h2>
        <Body>
          Mandatory requirements enforced by the Government of India for all
          Crypto &amp; VDA platforms.
        </Body>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <BulletPanel
            icon="mdi:shield-key-outline"
            title="CERT-In's Cybersecurity Mandates"
            points={[
              "100% coverage of critical systems",
              "Sample-based testing for non-critical systems",
              "Regular periodic security audits",
              "Log retention for 180 days",
              "Incident reporting within strict timelines",
            ]}
            note="Only CERT-In empaneled auditors are authorized to perform these audits."
          />
          <BulletPanel
            icon="mdi:web"
            title="National Security & Financial System Risks"
            intro="Crypto platforms store:"
            points={[
              "Sensitive identity information",
              "Cross-border remittance data",
              "High-value digital assets",
            ]}
            note="A single security breach can trigger serious economic and national-level risks."
          />
        </div>
      </Section>

      {/* WHAT AUDITS COVER */}
      <Section className="mt-10">
        <h2 className="max-w-[820px] text-white">
          What CERT-In + FIU-IND Audits Cover for Crypto &amp; VDA Companies
        </h2>
        <Body>
          A unified security &amp; compliance audit approach for regulated VDA,
          exchange, custody &amp; Web3 environments.
        </Body>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            {
              icon: "mdi:shield-key-outline",
              title: "CERT-In Cybersecurity Controls",
              items: auditCover.certIn,
            },
            {
              icon: "mdi:web",
              title: "FIU-IND / PMLA Compliance Controls",
              items: auditCover.fiu,
            },
          ].map((panel) => (
            <div
              key={panel.title}
              className="flex h-full gap-4 rounded-2xl border border-[#1C2537] bg-[#0D1320] px-6 py-6 transition-colors duration-300 hover:border-[#2B3954]"
            >
              <RoundIcon icon={panel.icon} />
              <div className="min-w-0 flex-1 pt-3">
                <h3 className="text-[15px] font-semibold text-white">
                  {panel.title}
                </h3>
                <ul className="mt-4 list-disc space-y-1 pl-4 text-[13px] leading-[1.95] text-[#C1C7D3] sm:text-[15px]">
                  {panel.items.map((it) => (
                    <li key={it.label}>
                      <strong className="font-semibold text-white">
                        {it.label}
                      </strong>{" "}
                      {it.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* WHY CRITICAL */}
      <Section className="mt-10">
        <h2 className="text-white">Why These Audits Are Critical</h2>
        <Body>
          CERT-In + FIU-IND compliance is not just a regulatory requirement —
          it is foundational to the long-term safety, trust, and resilience of
          crypto &amp; VDA ecosystems.
        </Body>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyCritical.map((w) => (
            <IconTile key={w.title} {...w} />
          ))}
        </div>
      </Section>

      {/* HOW WE SUPPORT */}
      <Section className="mt-10">
        <h2 className="max-w-[760px] text-white">
          How ISECURION Supports CERT-In + FIU Compliance
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {support.map((s) => (
            <div
              key={s.title}
              className="h-full rounded-lg border border-[#141B2A] px-6 py-6 transition-colors duration-300 hover:border-[#2B3954]"
            >
              <span className="flex h-[54px] w-[54px] items-center justify-center rounded-[8px] bg-[#EEF3FF] text-[#2563EB]">
                <Icon icon={s.icon} width={24} />
              </span>
              <h3 className="mt-6 text-[15px] font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-[13px] leading-[1.6] text-[#C1C7D3]">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* CONCLUSION */}
      <Section className="mt-10">
        <h2 className="text-white">Conclusion</h2>
        <Body>
          India&apos;s crypto and VDA landscape is entering a new era of
          regulated maturity. CERT-In&apos;s cyber audit requirements -
          combined with FIU-IND&apos;s strict anti-money laundering controls -
          ensure that digital asset platforms operate responsibly, securely,
          and transparently. ISECURION, as a CERT-In empaneled auditor with
          deep VDA experience, helps exchanges and crypto businesses achieve
          complete regulatory compliance while strengthening their cyber
          defense posture.
        </Body>
      </Section>

      {/* FAQ */}
      <FAQSection
        variant="insight"
        title={<>Frequently Asked Questions: Crypto Exchanges &amp; VDA Providers</>}
        faqs={faqs}
      />

      {/* CTA */}
      <section className="mt-16 rounded-t-[40px] bg-[#111827]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="max-w-[820px] text-[24px] font-semibold leading-[1.35] text-white sm:text-[42px]">
            Ready to Secure &amp; Comply Your Crypto Platform?
          </h2>
          <p className="mt-5 max-w-[1080px] text-[14px] leading-[1.8] text-[#C9CED8] sm:text-[18px]">
            Get CERT-In Cyber Audit + FIU-IND / PMLA compliance support from
            India&apos;s trusted experts.
          </p>
          <Link
            href={CONTACT_URL}
            className="mt-10 inline-flex items-center gap-2 rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-8 py-3.5 text-[14px] font-medium text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[15px]"
          >
            Speak to a CERT-In Expert Now
            <Icon icon="mdi:arrow-right" width={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Page;
