"use client";
import { Icon } from "@iconify/react";
import Link from "next/link";
import WordReveal, {
  AnimatedCard,
  Animation,
  LeftAnimation,
} from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useRef, useState } from "react";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import { useForm } from "react-hook-form";
import { fiuIndCryptoExchangeAudit } from "../../../services/api/contact";
interface ContactFormData {
  email: string;
  companyName: string;
  phone: string;
  message: string;
  turnstileToken: string;
  consent: boolean;
}

const fiuIndCompliance = [
  "CERT-In Empaneled Auditor",
  "FIU-IND / PMLA Expertise",
  "Wallet & Key Management",
  "FINnet Reporting Tests",
];

const whyCscrfCompliance = [
  {
    icon: "boxicons:check-shield",
    heading: "CERT-In Empaneled Audits",
    description:
      "Conducted by CERT-In empanelled auditors to meet mandatory cybersecurity compliance guidelines applicable to Indian crypto exchanges and VDA platforms.",
  },
  {
    icon: "hugeicons:legal-01",
    heading: "FIU-IND & PMLA Compliance",
    description:
      "Review AML/CFT policies, KYC/KYB, CDD, STR/CTR obligations and FINnet readiness in line with FIU-IND requirements for VDA providers.",
  },
  {
    icon: "akar-icons:wallet",
    heading: "Wallet & Blockchain Security",
    description:
      "Assess wallet security, private key protection, HSMs, multi-signature controls, blockchain nodes, APIs and transaction monitoring.",
  },
];

const whoWeHelp = [
  {
    icon: "iconoven:crypto-coin",
    heading: "Crypto Exchanges",
    description:
      "Centralized, hybrid, peer-to-peer or matching engine trading platforms operating within India or serving Indian customers.",
  },
  {
    icon: "akar-icons:wallet",
    heading: "Custodial Wallets",
    description:
      "Hot, warm and cold wallet providers, self-custody infrastructure operators, and institutional crypto custody platforms.",
  },
  {
    icon: "ci:image-01",
    heading: "NFT Marketplaces & Launchpads",
    description:
      "NFT trading platforms, token launchpads, collectors' marketplaces, & token sale ecosystems operating within the VDA ecosystem.",
  },
  {
    icon: "fe:sitemap",
    heading: "VDA Service Providers (VDASPs)",
    description:
      "FIU-IND reporting entities, brokers, on-ramp/off-ramp providers and crypto payment services.",
  },
  {
    icon: "coolicons:settings-round",
    heading: "DeFi Integrators & API Platforms",
    description:
      "Blockchain APIs, node operators, oracle systems and Web3 infrastructure providers.",
  },
  {
    icon: "streamline:industry-innovation-and-infrastructure",
    heading: "Web3 Startups",
    description:
      "Startups and service providers building blockchain and digital asset solutions for India's VDA ecosystem.",
  },
];

const certInItems = [
  {
    icon: "ph:tree-structure-bold",
    title: "Infrastructure & Cloud",
    description:
      "Architecture, network segmentation, IAM, encryption and workload isolation.",
  },
  {
    icon: "icon-park-outline:api-app",
    title: "Application & API Security",
    description:
      "Web, mobile & API pentesting, OWASP Top 10, business logic abuse, trading engine security, session & authentication controls.",
  },
  {
    icon: "iconmind:mark-scheme-outline-regular",
    title: "Blockchain & Node Security",
    description:
      "Node hardening, RPC endpoint protection, mempool monitoring, chain reorg resilience & double-spend prevention.",
  },
  {
    icon: "akar-icons:wallet",
    title: "Wallet & Key Management",
    description:
      "HSM setups, multi-sig, MPC wallets, seed backup procedures, cold/warm/hot wallet segregation & access governance.",
  },
  {
    icon: "coolicons:logs-fill",
    title: "Monitoring & Logs",
    description:
      "SIEM, IDS/IPS, threat hunting, anomaly detection, CERT-In mandated 180-day log retention & forensic readiness.",
  },
  {
    icon: "boxicons:fingerprint",
    title: "Incident Response & Forensics",
    description:
      "CERT-In incident reporting processes, wallet compromise playbooks, chain-of-custody procedures & forensic evidence preservation.",
  },
];

const fiuIndItems = [
  {
    icon: "akar-icons:network",
    title: "FIU Registration",
    description:
      "Reporting entity validation, FIU-IND onboarding, FINnet 2.0 readiness & compliance documentation review.",
  },
  {
    icon: "boxicons:server",
    title: "AML/CFT Policy",
    description:
      "Alignment with PMLA obligations, risk scoring, sanctions screening (UNSC/OFAC), politically exposed person (PEP) checks.",
  },
  {
    icon: "iconmind:identity-outline-regular",
    title: "KYC / CDD / KYB",
    description:
      "User onboarding audits, identity verification, ongoing due diligence, enhanced due diligence (EDD) for high-risk profiles.",
  },
  {
    icon: "icon-park-outline:api-app",
    title: "Transaction Monitoring (TMS)",
    description:
      "Rule-based models, velocity checks, structuring detection, layering identification, suspicious behaviour patterns & automated alert workflows.",
  },
  {
    icon: "iconmind:mark-scheme-outline-regular",
    title: "STR/CTR/NTR",
    description:
      "Suspicious transaction reports, cash transaction reports, non-profit transaction reports, format compliance & test submissions via FINnet portal.",
  },
  {
    icon: "material-symbols:cast-for-education-outline",
    title: "Governance & Training",
    description:
      "Principal officer & designated director validation, AML/CFT training verification, periodic audit checks & governance scorecard.",
  },
];

const complianceColumns = [
  {
    label: "A. CERT-IN CYBERSECURITY AUDIT",
    description:
      "Assess application, infrastructure and wallet security against CERT-In requirements.",
    items: certInItems,
  },
  {
    label: "B. FIU-IND / PMLA / AML-CFT COMPLIANCE",
    description:
      "Review KYC, AML/CFT controls and reporting obligations against FIU-IND and PMLA requirements.",
    items: fiuIndItems,
  },
];

const methodologySteps = [
  {
    number: "01",
    step: "Step 01",
    title: "Discovery & Requirement Mapping",
    description:
      "Understand your platform architecture, business operations, KYC processes and applicable regulatory requirements.",
    side: "left",
  },
  {
    number: "02",
    step: "Step 02",
    title: "Evidence Collection",
    description:
      "Review policies, logs, configurations, access controls and FINnet reporting samples.",
    side: "right",
  },
  {
    number: "03",
    step: "Step 03",
    title: "Cybersecurity Assessment",
    description:
      "Conduct VAPT, configuration reviews and source code assessments for critical systems.",
    side: "left",
  },
  {
    number: "04",
    step: "Step 04",
    title: "AML/CFT & Transaction Monitoring Audit",
    description:
      "Rule set review, test alerts, STR/CTR/NTR workflow validation and KYC effectiveness checks.",
    side: "right",
  },
  {
    number: "05",
    step: "Step 05",
    title: "Gap Analysis & Remediation",
    description:
      "Prioritised remediation roadmap, architectural recommendations and policy updates.",
    side: "left",
  },
  {
    number: "06",
    step: "Step 06",
    title: "Final Report & Certification",
    description:
      "CERT-In compliant audit report, FIU-IND readiness summary and executive presentation.",
    side: "right",
  },
];

const whatSetsUsApart = [
  {
    icon: "iconmind:compliance-outline-regular",
    heading: "CERT-In Empaneled Auditor",
    description:
      "Authorized to perform mandatory CERT-In audits - assurance of compliance and credibility.",
  },
  {
    icon: "streamline:industry-innovation-and-infrastructure",
    heading: "Specialised Crypto & VDA Expertise",
    description:
      "Deep experience with exchanges, wallets, node ops and on-chain/off-chain integrations.",
  },
  {
    icon: "cuida:document-text-outline",
    heading: "Combined Cyber + AML Program",
    description:
      "One integrated audit across CERT-In, FIU-IND and PMLA for efficient remediation and reporting.",
  },
  {
    icon: "charm:lightning-bolt",
    heading: "Faster Turnaround",
    description:
      "Optimised engagement flow for crypto platforms - typically 2 to 3 weeks.",
  },
  {
    icon: "tabler:api-app",
    heading: "Source Code & API Coverage",
    description:
      "Manual + automated review for critical components like trading engines, AML modules and APIs.",
  },
  {
    icon: "coolicons:agent-round",
    heading: "vCISO & Post-audit Support",
    description:
      "Continuous advisory, remediation assistance and investor/bank due-diligence support.",
  },
];

const deliverables = [
  {
    number: "01",
    title: "Executive Report",
    description: "Board-ready summary, key findings and risk scorecard.",
  },
  {
    number: "02",
    title: "Technical Evidence Pack",
    description: "Logs, PoCs, timelines and forensic artifacts.",
  },
  {
    number: "03",
    title: "Remediation Roadmap",
    description: "Prioritised fixes with owners and timelines.",
  },
  {
    number: "04",
    title: "Final Certification",
    description: "CERT-In report alignment & FIU-IND readiness summary.",
  },
];
const fiuindfaqs = [
  {
    question:
      "Is CERT-In Cyber Audit mandatory for crypto exchanges and VDA providers?",
    answer:
      "Yes. CERT-In mandates cybersecurity audits for crypto exchanges and VDA service providers; only CERT-In empanelled auditors may perform these audits.",
  },
  {
    question: "Do I need FIU-IND registration as a crypto/VDA platform?",
    answer:
      "Yes. VDA service providers are required to register with FIU-IND as Reporting Entities and to maintain AML/CFT controls under the PMLA framework.",
  },
  {
    question: "How often should CERT-In & FIU audits be done?",
    answer:
      "CERT-In cyber audits are typically annual and required after major changes or incidents. FIU-IND assessments and AML reviews should be performed annually, with continuous monitoring for TMS/KYC processes.",
  },
  {
    question: "What reporting must be filed to FIU-IND?",
    answer:
      "Reporting includes Suspicious Transaction Reports (STR), Cash Transaction Reports (CTR), and other statutory reports via the FINnet portal as applicable. We help test and validate these flows.",
  },
  {
    question: "What systems are considered critical and need 100% coverage?",
    answer:
      "Critical systems include wallets (hot/warm/cold), trading engines, authentication/identity systems, blockchain nodes, APIs and KYC systems — CERT-In requires full assessment coverage of such systems.",
  },
  {
    question: "Do you assist in remediation and implementation?",
    answer:
      "Yes, we provide remediation roadmaps, technical guidance and hands-on implementation support where required, including forensic and incident response assistance.",
  },
  {
    question: "Can you test STR/CTR/NTR filings on the FINnet portal?",
    answer:
      "Yes. As part of FIU-IND readiness we perform test filings and workflow checks on the FINnet portal to verify reporting accuracy and timeliness.",
  },
  {
    question: "Do you offer vCISO and ongoing compliance monitoring?",
    answer:
      "Yes, we offer vCISO services, continuous compliance monitoring, periodic audits and control health checks to maintain regulatory posture.",
  },
  {
    question: "Can you help international exchanges entering India?",
    answer:
      "Absolutely. We support foreign exchanges and VDA providers with CERT-In audit preparation, FIU-IND alignment and local regulatory readiness for servicing Indian users.",
  },
  {
    question: "How do we start?",
    answer: (
      <>
        Contact ISECURION at{" "}
        <a href="mailto:info@isecurion.com" className="text-blue-600">
          info@isecurion.com
        </a>{" "}
        or submit the snapshot form. We'll schedule a discovery call, review the
        SOW and provide a timeline and scope tailored to your platform.
      </>
    ),
  },
];

function CertinCyberAuditFiuInd() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const { success, failure } = useFormRedirect();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ mode: "onChange" });

  const submit = async (data: ContactFormData) => {
    setLoading(true);
    try {
      if (!turnstileToken) {
        toast.error("Please complete CAPTCHA verification.");
        return;
      }
      const response = await fiuIndCryptoExchangeAudit({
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
      <section className="w-full py-16 bg-[#000000]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col items-start lg:flex-row gap-13">
          {/* left  */}
          <div className="w-full lg:flex-1 space-y-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <p
              className="text-sm sm:text-base font-semibold text-[#0F66EA]  animate-hero-reveal"
              style={{ animationDelay: "150ms" }}
            >
              CERT-In & FIU-IND COMPLIANCE
            </p>
            <h1
              className="text-[#FFFFFF] animate-hero-reveal"
              style={{ animationDelay: "300ms" }}
            >
              Secure Your Crypto Platform. Strengthen Regulatory Readiness.
            </h1>
            <p
              className="text-base sm:text-lg font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] animate-hero-reveal"
              style={{ animationDelay: "450ms" }}
            >
              End-to-end security, AML/CFT and governance for India’s digital
              asset ecosystem.
            </p>
            <p
              className="text-base sm:text-lg font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] animate-hero-reveal"
              style={{ animationDelay: "600ms" }}
            >
              ISECURION is a CERT-In empanelled auditor offering integrated
              cyber + FIU-IND (PMLA) compliance audits for exchanges, custodial
              wallets, NFT platforms and VDA service providers.
            </p>
            <div>
              <ul
                className="space-y-1 animate-hero-reveal mx-0"
                style={{ animationDelay: "750ms" }}
              >
                {fiuIndCompliance.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-[15px] font-normal text-[#D1D1D1]"
                  >
                    <span className="w-[6px] h-[6px] inline-flex bg-[#0F66EA]"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/company/contact"
              className="px-4 py-3.5  items-center gap-3 rounded-[10px] inline-flex text-[#31435C] bg-[#FFFFFF] animate-hero-reveal"
              style={{ animationDelay: "850ms" }}
            >
              Request Free Consultation{" "}
              <span>
                <Icon icon="akar-icons:arrow-right" />
              </span>
            </Link>
          </div>
          {/* right  */}
          <div className="w-full lg:flex-1 rounded-3xl px-6 py-5 bg-[#202123]">
            <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
              Request CERT-In & FIU-IND Readiness Check
            </h3>
            <p className="text-sm sm:text-base font-medium mt-2 text-[#D9D9D9]">
              High-level gap summary, timeline for CERT-In + FIU audits.
            </p>
            <form className="space-y-3 mt-5" onSubmit={handleSubmit(submit)}>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex flex-col gap-1.5 w-full">
                  <label
                    htmlFor=""
                    className="text-sm font-medium text-[#FEFEFE]"
                  >
                    Work Email <span className="text-[#E42F23]">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="youremail@gmail.com"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                    className={`text-[13px] font-normal px-3 py-3 outline-none rounded-[10px] text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D] ${errors.email ? "border border-red-500" : ""}`}
                  />
                  {errors.email && (
                    <p className="text-xs font-normal text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-1.5 w-full">
                  <label
                    htmlFor=""
                    className="text-sm font-medium text-[#FEFEFE]"
                  >
                    Company Name <span className="text-[#E42F23]">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Company name"
                    {...register("companyName", {
                      required: "Company Name is required",
                      pattern: {
                        value: /^[a-zA-Z0-9\s&.,'-]*$/,
                        message: "Please enter a valid company name",
                      },
                    })}
                    className={`text-[13px] font-normal px-3 py-3 outline-none rounded-[10px] text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D] ${errors.companyName ? "border border-red-500" : ""}`}
                  />
                  {errors.companyName && (
                    <p className="text-xs font-normal text-red-500">
                      {errors.companyName.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex flex-col gap-1.5 w-full">
                  <label
                    htmlFor=""
                    className="text-sm font-medium text-[#FEFEFE]"
                  >
                    Phone Number <span className="text-[#E42F23]">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+91..."
                    {...register("phone", {
                      required: "Phone Number is required",
                      pattern: {
                        value: /^\+?[0-9\s-]{7,}$/,
                        message: "Enter a valid phone number",
                      },
                    })}
                    className={`text-[13px] font-normal px-3 py-3 outline-none rounded-[10px] text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D] ${errors.phone ? "border border-red-500" : ""}`}
                  />
                  {errors.phone && (
                    <p className="text-xs font-normal text-red-500">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor=""
                  className="text-sm font-medium text-[#FEFEFE]"
                >
                  Message
                </label>
                <textarea
                  placeholder="Brief requirement (optional)"
                  {...register("message", {
                    pattern: {
                      value: /^[^<>]*$/,
                      message: "HTML tags are not allowed",
                    },
                  })}
                  className=" placeholder:text-[#D1D1D1] text-[13px] font-normal px-3 py-2 w-full outline-none rounded-[10px] bg-[#0A0303] text-white border border-[#262D3D]"
                ></textarea>
                {errors.message && (
                  <p className="text-xs font-normal text-red-500">
                    {errors.message.message}
                  </p>
                )}
              </div>
              <div className="">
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
                  className="text-[10px] leading-[1.6] text-[#D1D1D1] sm:text-[11px] 2xl:text-[12px]"
                >
                  By clicking submit below, you agree to our Terms of Use and
                  Privacy Policy. Additionally, you consent to allow ISECURION
                  Technology & Consulting Pvt. Ltd. to store and process the
                  personal information submitted above to provide you the
                  content requested.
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
                className={`mt-8 flex h-[51px] w-full items-center justify-center rounded-[7px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
              >
                {loading ? "Getting..." : "Get My Snapshot"} {""}
                <span className="ml-1.5 text-[18px] leading-none">
                  <Icon icon="mdi:arrow-right" />
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>
      {/* OVERVIEW  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 ">
          <div className="flex flex-col lg:flex-row gap-10 justify-between">
            {/* left  */}

            <div className="w-full lg:w-[50%]">
              <LeftAnimation>
                <div className="space-y-4 text-center lg:text-left">
                  <p className="text-sm sm:text-base font-semibold text-[#0F66EA] sectionheading">
                    OVERVIEW
                  </p>
                  <h2 className="text-[#FEFEFE]">
                    Security & Compliance for Crypto Exchanges and VDA Providers
                  </h2>
                  <p className="sectionDescription text-[#D1D1D1]">
                    India’s digital asset ecosystem is now under tighter
                    regulatory oversight. CERT-In and FIU-IND (under the
                    Prevention of Money Laundering Act - PMLA) require robust
                    cybersecurity, KYC/KYB, AML/CFT controls, and reporting
                    mechanisms for crypto exchanges, custodial wallet providers,
                    and Virtual Digital Asset (VDA) service providers.
                  </p>
                </div>
              </LeftAnimation>
            </div>

            {/* right  */}
            <div className="w-full lg:w-[40%]">
              <h3 className="text-sm sm:text-base font-semibold uppercase sectionheading text-[#0F66EA]">
                Why CSCRF Compliance Is Critical
              </h3>
              <div className="space-y-4 mt-5">
                {whyCscrfCompliance.map((item, index) => (
                  <AnimatedCard
                    delay={index * 0.15}
                    key={index}
                    className="flex gap-3"
                  >
                    <div className="w-[48px] h-[48px] flex items-center justify-center rounded-xl shrink-0 bg-[#8D8D8D57]">
                      <Icon
                        icon={item.icon}
                        className="text-2xl text-[#FFFFFF]"
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-sm  sm:text-[17px] font-medium text-[#FFFFFF]">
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
          </div>
          <Animation>
            <div className="mt-6 rounded-xl p-5 bg-[#22D3EE12] border-l-4 border-[#0F66EA]">
              <p className="text-sm sm:text-base font-normal leading-[25px] text-[#FFFFFF]">
                ISECURION provides an integrated compliance and cybersecurity
                program combining CERT-In security assessments with FIU-IND /
                PMLA compliance validation to help VDA companies operate
                securely and meet regulatory expectations.
              </p>
            </div>
          </Animation>
        </div>
      </section>
      {/* Who We Help  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold uppercase text-[#0F66EA] sectionheading">
                Who We Help
              </p>
              <h2 className="lg:max-w-3xl text-[#FFFFFF]">
                Designed for Every Organisation Handling Virtual Digital Assets
                (VDAs)
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Our assessments are designed for organisations handling virtual
                digital assets, customer funds and blockchain-based services.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-4">
            {whoWeHelp.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                className="relative p-5 space-y-2 rounded-lg bg-[#66666614] border border-[#0B15301F]"
              >
                <div className="absolute w-[2px] h-[23px] left-0 bg-[#0F66EA]"></div>
                <div className="flex justify-between">
                  <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                    {item.heading}
                  </h3>
                  <span>
                    <Icon
                      icon={item.icon}
                      className="text-2xl text-[#0F66EA]"
                    />
                  </span>
                </div>
                <p className="text-sm font-normal leading-[24px] text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center  lg:text-left">
              <p className="text-sm sm:text-base font-semibold text-[#0F66EA] uppercase sectionheading">
                Scope of Work
              </p>
              <h2 className="text-[#FFFFFF]">
                What We Assess - CERT-In + FIU-IND Dual Layer Audit
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Our assessment combines technical cybersecurity validation with
                FIU-IND and PMLA compliance reviews.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
            {complianceColumns.map((column, index) => (
              <AnimatedCard key={column.label} delay={index * 0.15}>
                <div className="h-full rounded-lg border border-[#18242F] bg-[#0E1623] p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-[#0F66EA]" />
                    <h3 className="text-xs sm:text-[13px] font-medium tracking-[0.15em] text-[#0F66EA] uppercase">
                      {column.label}
                    </h3>
                  </div>

                  <p className="mt-5 text-sm sm:text-base text-[#D1D1D1] leading-relaxed">
                    {column.description}
                  </p>

                  <div className="mt-6 flex flex-col gap-5">
                    {column.items.map((item, itemIndex) => (
                      <div key={item.title} className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg  bg-[#182331]">
                          <Icon
                            icon={item.icon}
                            className="h-5 w-5 text-[#D1D1D1]"
                          />
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-[15px] font-medium text-white">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-xs text-[#D1D1D1] leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* OUR APPROACH  */}
      <section className="relative w-full overflow-hidden bg-[#060D1B] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
          {/* Heading */}
          <Animation>
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.08em] text-[#0F66EA] sectionheading">
                OUR APPROACH
              </p>

              <WordReveal
                text="How We Execute: Step-by-Step"
                className="mx-auto mt-3 max-w-[840px] leading-[1.3] text-[#FEFEFE]"
              ></WordReveal>

              <p className="mx-auto mt-3 max-w-4xl sectionDescription text-[#D1D1D1] ">
                A structured process combining technical testing, compliance
                validation and actionable recommendations.
              </p>
            </div>
          </Animation>

          {/* Timeline */}
          <div className="relative mx-auto mt-10 max-w-5xl sm:mt-12 lg:mt-14">
            {/* Center line on tablet/desktop; left-side line on mobile */}
            <div className="absolute bottom-5 left-[14px] top-1 w-px bg-gradient-to-b from-[#0F66EA] to-[#263028] sm:left-1/2 sm:-translate-x-1/2" />

            <div className="relative space-y-8 sm:space-y-8 lg:space-y-9">
              {methodologySteps.map((item, index) => (
                <AnimatedCard
                  delay={index * 0.15}
                  key={item.number}
                  className="relative grid min-w-0 grid-cols-[30px_minmax(0,1fr)] gap-x-3 sm:grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)] sm:gap-x-0"
                >
                  {/* Left content */}

                  <div
                    className={`col-start-2 min-w-0 w-full sm:col-start-1 sm:row-start-1 ${
                      item.side === "left"
                        ? "sm:pr-7 sm:text-right lg:pr-8"
                        : "hidden sm:invisible sm:block sm:pl-7 lg:pl-8"
                    }`}
                  >
                    {item.side === "left" && (
                      <>
                        <p className="text-sm tracking-[0.12em] text-[#0F3AEA] sm:text-[14px]">
                          {item.step}
                        </p>
                        <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-3 sm:mt-5 w-full max-w-[455px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                          {item.description}
                        </p>
                      </>
                    )}
                  </div>

                  {/* Number marker */}
                  <div className="absolute left-0 top-0 z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center border border-[#0F3AEA]/60 bg-[#0A0D0B] text-[9px] font-normal text-[#0F3AEA] sm:relative sm:col-start-2 sm:row-start-1 sm:mx-auto sm:h-[36px] sm:w-[36px]">
                    {item.number}
                  </div>

                  {/* Right content */}

                  <div
                    className={`min-w-0 w-full sm:col-start-3 sm:row-start-1 ${
                      item.side === "right"
                        ? "col-start-2 sm:pl-5 sm:text-left lg:pl-4"
                        : "hidden sm:invisible sm:block sm:pr-5 lg:pr-0"
                    }`}
                  >
                    {item.side === "right" && (
                      <>
                        <p className="text-sm tracking-[0.12em] text-[#0F3AEA] sm:text-[14px]">
                          {item.step}
                        </p>
                        <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-3 sm:mt-5 w-full max-w-[485px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                          {item.description}
                        </p>
                      </>
                    )}
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center">
              <p className="text-sm sm:text-base font-semibold text-[#0F66EA] uppercase sectionheading">
                What Sets Us Apart
              </p>
              <h2 className="max-w-3xl mx-auto text-[#FFFFFF]">
                Beyond Security Testing. Towards Regulatory Confidence
              </h2>
              <p className="sectionDescription max-w-3xl mx-auto text-[#D1D1D1]">
                Our integrated cybersecurity and compliance expertise helps
                digital asset businesses address regulatory requirements,
                strengthen security controls and build long-term trust.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {whatSetsUsApart.map((item, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={index}
                className={`p-5 space-y-4 ${index === 0 ? "bg-[#060D1B]" : index === 1 ? "bg-[#08142D]" : index === 2 || index == 3 ? "bg-linear-to-b from-[#3B9E6A] to-[#000000A6]" : index === 4 ? "bg-[#071126]" : "bg-[#060D1B]"}`}
              >
                <Icon icon={item.icon} className="text-3xl text-[#FFFFFF]" />
                <h3 className="text-base sm:text-lg font-medium mt-10 text-[#FFFFFF]">
                  {item.heading}
                </h3>
                <p className="text-sm sm:text-base font-normal leading-[24px] text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-10">
          <div className=" flex-1">
            <LeftAnimation>
              <div className="space-y-4 text-center lg:text-left">
                <p className="text-sm sm:text-base font-semibold uppercase text-[#0F66EA] sectionheading">
                  Deliverables
                </p>
                <h2 className="text-[#FFFFFF]">What You Will Receive</h2>
                <p className="sectionDescription text-[#D1D1D1]">
                  A consolidated certification summary aligned with CERT-In
                  audit requirements and FIU-IND compliance expectations.
                </p>
              </div>
            </LeftAnimation>
          </div>
          <div className="pl-10 flex-1 border-l border-[#B1B1B114]">
            <div className="space-y-4">
              {deliverables.map((item, index) => (
                <AnimatedCard
                  delay={index * 0.15}
                  key={index}
                  className="flex items-start gap-5"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#0F66EA]">
                    {item.number}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base font-normal text-[#D1D1D1]">
                      {item.description}
                    </p>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQSection
        title={
          <>
            Frequently Asked Questions -
            <br className="hidden sm:block" />
            CERT-In & FIU-IND for VDA
          </>
        }
        description="Find clear answers to common questions about DPDP requirements, cybersecurity controls, penalties, compliance timelines, and how ISECURION can help."
        faqs={fiuindfaqs}
      />

      <InsightCTA
        heading="Prepare for CERT-In & FIU-IND Audits with ISECURION"
        paragraph="Book a free readiness discussion and receive a tailored SOW, effort estimate and timeline."
        buttons={[
          {
            href: "/company/contact",
            content: <>Schedule a Call </>,
          },
        ]}
      ></InsightCTA>
    </div>
  );
}

export default CertinCyberAuditFiuInd;
