"use client";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useFormRedirect } from "../../../lib/formRedirect";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { uaeVaspComplianceAdvisory } from "../../../services/api/contact";
import {
  AnimatedCard,
  Animation,
  LeftAnimation,
} from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";

interface ContactFormData {
  email: string;
  companyname: string;
  regulator: string;
  consent: boolean;
  turnstileToken: string;
}

const regulators = [
  {
    icon: "boxicons:bank",
    code: "SCA",
    name: "Securities and Commodities Authority",
    jurisdiction: "UAE Mainland and non-financial Free Zones",
  },
  {
    icon: "boxicons:check-shield",
    code: "VARA",
    name: "Virtual Assets Regulatory Authority",
    jurisdiction: "Dubai (excluding DIFC)",
  },
  {
    icon: "boxicons:enterprise",
    code: "DFSA",
    name: "Dubai Financial Services Authority",
    jurisdiction: "Dubai International Financial Centre (DIFC)",
  },
  {
    icon: "boxicons:bank",
    code: "FSRA",
    name: "Financial Services Regulatory Authority",
    jurisdiction: "Abu Dhabi Global Market (ADGM)",
  },
];
const industryCards = [
  {
    icon: "lucide:arrow-left-right",
    title: "Centralized & Decentralized Crypto Exchanges",
    description: "Secure exchange platforms and trading infrastructure.",
  },
  {
    icon: "lucide:handshake",
    title: "Virtual Asset Brokers & OTC Trading Platforms",
    description: "Strengthen trading operations and transaction security.",
  },
  {
    icon: "lucide:lock-keyhole",
    title: "Digital Asset Custody & Wallet Service Providers",
    description: "Protect digital assets, wallets and private keys.",
  },
  {
    icon: "lucide:database",
    title: "Token Issuers, ICO/IEO Platforms & Blockchain Startups",
    description: "Secure token issuance and blockchain operations.",
  },
  {
    icon: "lucide:palette",
    title: "NFT Marketplaces & Web3 Platforms",
    description: "Safeguard digital asset platforms and user interactions.",
  },
  {
    icon: "lucide:wallet-cards",
    title: "Crypto Payment Gateways & Remittance Providers",
    description: "Secure digital payments and cross-border transactions.",
  },
];

const advisoryCards = [
  {
    icon: "lucide:clipboard-check",
    title: "Regulatory Applicability & Licensing Readiness Assessment",
    points: [
      "Identify the correct UAE regulator based on operations and location",
      "Map business activities to regulator-defined VASP categories",
      "Assess readiness against licensing requirements",
      "Reduce regulator objections and approval delays",
    ],
  },
  {
    icon: "lucide:landmark",
    title: "SCA VASP Compliance Advisory (UAE Mainland & Free Zones)",
    points: [
      "Federal UAE VASP regulatory alignment",
      "AML/CFT frameworks aligned with UAE AML Law and FATF guidance",
      "Governance, risk management, and internal controls",
      "Cybersecurity and infrastructure compliance",
    ],
  },
  {
    icon: "lucide:shield-check",
    title: "VARA Compliance Advisory (Dubai VASPs)",
    points: [
      "Align with VARA rulebooks and guidance",
      "Strengthen wallet security and private key management",
      "Establish incident response and breach notification processes",
      "Build audit-ready compliance documentation",
    ],
  },
  {
    icon: "lucide:landmark",
    title: "ADGM (FSRA) VASP Compliance Support",
    points: [
      "FSRA crypto framework gap assessments",
      "Custody, segregation of assets, and risk controls",
      "Technology governance and cloud security reviews",
      "Regulatory reporting and ongoing compliance readiness",
    ],
  },
  {
    icon: "lucide:building-2",
    title: "DIFC (DFSA) Digital Asset Compliance",
    points: [
      "DFSA digital asset and VASP compliance readiness",
      "Data protection and privacy alignment",
      "Secure technology architecture reviews",
      "Third-party and outsourcing risk assessments",
    ],
  },
  {
    icon: "lucide:shield-alert",
    title: "AML/CFT & Financial Crime Compliance for VASPs",
    points: [
      "Conduct AML/CFT risk assessments",
      "Design KYC, KYT, and transaction monitoring frameworks",
      "Implement sanctions screening and STR workflows",
      "Align with UAE AML Law and FATF Recommendations",
    ],
  },
  {
    icon: "lucide:wallet-cards",
    title: "Cybersecurity & Technology Risk Compliance",
    points: [
      "Wallet and private key security",
      "Infrastructure and cloud security controls",
      "Secure SDLC and DevSecOps practices",
      "Incident detection, response, and recovery",
    ],
  },
  {
    icon: "lucide:users",
    title: "Governance & Risk Management Framework",
    points: [
      "Board and management accountability structures",
      "Risk appetite and tolerance frameworks",
      "Internal audit and compliance functions",
      "Regulatory reporting mechanisms",
    ],
  },
  {
    icon: "lucide:scale",
    title: "Ongoing Compliance & Regulatory Advisory Support",
    points: [
      "Continuous regulatory monitoring and updates",
      "Periodic compliance health checks",
      "Regulator communication and liaison support",
      "Compliance training and awareness programs",
    ],
  },
];

const methodologySteps = [
  {
    number: "01",
    step: "Step 01",
    title: "Regulatory and Jurisdiction Scoping",
    description:
      "Identify applicable regulator and define compliance boundaries.",
    side: "left",
  },
  {
    number: "02",
    step: "Step 02",
    title: "Compliance and Risk Gap Assessment",
    description: "Evaluate current state against regulatory requirements.",
    side: "right",
  },
  {
    number: "03",
    step: "Step 03",
    title: "Cybersecurity and Technology Assurance",
    description:
      "Technical assessment of security controls and infrastructure.",
    side: "left",
  },
  {
    number: "04",
    step: "Step 04",
    title: "Policy and Framework Development",
    description: "Create regulator-aligned policies and procedures.",
    side: "right",
  },
  {
    number: "05",
    step: "Step 05",
    title: "Implementation Support",
    description: "Practical guidance for control implementation.",
    side: "left",
  },
  {
    number: "06",
    step: "Step 06",
    title: "Regulatory Readiness Validation",
    description: "Pre-submission validation and final readiness review",
    side: "right",
  },
  {
    number: "07",
    step: "Step 07",
    title: "Ongoing Compliance Advisory",
    description:
      "Continuous support for regulatory changes and ongoing obligations.",
    side: "left",
  },
];

const deliverables = [
  {
    number: "01",
    title: "UAE Regulatory Expertise",
    description: "Deep knowledge of SCA, VARA, DFSA and FSRA frameworks.",
  },
  {
    number: "02",
    title: "Cybersecurity-First Approach",
    description:
      "Security-led compliance strategies beyond template-based consulting.",
  },
  {
    number: "03",
    title: "Audit-Ready Documentation",
    description: "Regulator-aligned policies, evidence and compliance records.",
  },
  {
    number: "04",
    title: "Digital Asset Security Expertise",
    description:
      "Strong understanding of crypto custody, blockchain & Web3 risks.",
  },
  {
    number: "05",
    title: "End-to-End Compliance Support",
    description:
      "Guidance from initial readiness assessments to ongoing compliance.",
  },
  {
    number: "06",
    title: "Regulated Industry Experience",
    description: "Proven experience across regulated and high-risk sectors.",
  },
  {
    number: "07",
    title: "Security That Enables Growth",
    description:
      "Helping businesses operate securely and scale with confidence.",
  },
];
const faqs = [
  {
    question: "What is a Virtual Asset Service Provider (VASP) in the UAE?",
    answer:
      "A VASP is any entity providing services such as exchange, transfer, custody, brokerage, or issuance of virtual assets in the UAE, including crypto exchanges, wallet providers, custodians, and Web3 platforms.",
  },
  {
    question: "Which regulator applies to my VASP?",
    answer:
      "It depends on where you operate: SCA (Mainland/Free Zones), VARA (Dubai), DFSA (DIFC), or FSRA (ADGM). ISECURION helps identify the correct regulator based on your business operations and jurisdiction.",
  },
  {
    question: "Is SCA applicable to all VASPs?",
    answer:
      "No. SCA does not regulate VASPs in DIFC, ADGM, or VARA-licensed Dubai entities. Each financial free zone has its own regulator.",
  },
  {
    question: "Is AML/CFT compliance mandatory?",
    answer:
      "Yes. All UAE VASPs must comply with UAE AML/CFT laws and FATF standards. This includes KYC, transaction monitoring, sanctions screening, and suspicious transaction reporting.",
  },
  {
    question: "Are cybersecurity controls mandatory?",
    answer:
      "Yes. Regulators expect strong wallet security, infrastructure protection, incident response capabilities, and robust technology risk management frameworks.",
  },
  {
    question: "Can international VASPs operate in the UAE?",
    answer:
      "Yes, subject to local incorporation, obtaining the appropriate license from the relevant regulator, and demonstrating full compliance readiness.",
  },
  {
    question: "Does ISECURION assist with licensing?",
    answer:
      "ISECURION provides licensing readiness and compliance advisory services, not regulatory approvals. We prepare your organization to meet all regulatory requirements before submission.",
  },
  {
    question: "How long does compliance preparation take?",
    answer:
      "Typically 6-12 weeks, depending on jurisdiction, business complexity, existing controls, and the specific regulator's requirements.",
  },
  {
    question: "Is ongoing compliance required after licensing?",
    answer:
      "Yes. Continuous monitoring, periodic audits, regulatory reporting, and ongoing compliance maintenance are mandatory post-licensing requirements.",
  },
  {
    question: "Why should VASPs choose ISECURION?",
    answer:
      "Because we combine regulatory expertise, cybersecurity depth, and audit-ready execution under one trusted partner. We understand both the compliance requirements and the technical complexities of virtual asset operations.",
  },
  {
    question: "What is the difference between VARA and SCA?",
    answer:
      "VARA regulates virtual asset activities specifically in Dubai (excluding DIFC), while SCA regulates virtual assets in UAE Mainland and non-financial free zones. The regulatory frameworks and licensing processes differ between the two authorities.",
  },
  {
    question: "Do you assist with custody and wallet security assessments?",
    answer:
      "Yes. We conduct comprehensive assessments of custody solutions, private key management, wallet security architectures, and asset segregation controls to ensure regulatory compliance.",
  },
  {
    question:
      "What happens if my VASP operates across multiple jurisdictions in the UAE?",
    answer:
      "You may need to engage with multiple regulators. ISECURION helps you navigate multi-jurisdictional compliance requirements and develop coordinated compliance strategies.",
  },
  {
    question: "Do you provide incident response support for VASPs?",
    answer:
      "Yes. We help establish incident response frameworks, breach notification procedures, and forensic readiness aligned with UAE regulatory requirements.",
  },
  {
    question: "Can you help with VASP-to-VASP regulatory alignment?",
    answer:
      "Yes. We assist VASPs in establishing compliant relationships with other regulated VASPs, including due diligence, risk assessment, and secure data exchange protocols.",
  },
];

function UaeVaspComplianceAdvisory() {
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
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }
    setLoading(true);
    try {
      const response = await uaeVaspComplianceAdvisory({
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
      <section className="relative w-full py-16 overflow-hidden bg-[#000000]">
        <div className="absolute w-[450px] h-[450px] blur-[150px] bg-[#7D70F075]"></div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-10">
          <div className="flex-1 space-y-4 text-center lg:text-left">
            <p className="text-sm sm:text-base font-semibold text-[#7D70F0] sectionheading">
              SCA • VARA • DFSA • FSRA
            </p>
            <h1 className="text-[#FFFFFF]">
              UAE Virtual Asset Service Provider (VASP) Compliance & Regulatory
              Advisory
            </h1>
            <p className="text-base sm:text-lg font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] animate-hero-reveal ">
              ISECURION delivers end-to-end UAE VASP compliance and regulatory
              advisory services, enabling cryptocurrency exchanges, digital
              asset custodians, and Web3 platforms to operate confidently under
              SCA, VARA, ADGM FSRA, or DIFC DFSA regimes.
            </p>
            <Link
              href="/company/contact"
              className="text-[15px] font-medium px-3 py-3 items-center gap-3 inline-flex rounded-[10px] bg-[#FFFFFF] text-[#31435C] animate-hero-reveal"
              style={{ animationDelay: "700ms" }}
            >
              Request Free Consultation{" "}
              <span>
                <Icon icon="akar-icons:arrow-right" />
              </span>
            </Link>
          </div>
          <div className="w-full lg:flex-1 px-7 py-6 rounded-3xl bg-[#202123]">
            <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
              Request UAE VASP Consultation
            </h3>
            <p className="mt-3 text-sm sm:text-base font-medium  text-[#D9D9D9]">
              Discuss your UAE VASP compliance needs with us.
            </p>
            <form className="space-y-4 mt-5" onSubmit={handleSubmit(submit)}>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-full flex flex-col gap-1.5">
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
                    className={`text-[13px] font-normal text-white px-3 py-3  rounded-[10px] outline-none placeholder:text-[#D1D1D1]  bg-[#0A0303]  ${errors.email ? "border border-red-500" : "border border-[#262D3D]"}`}
                  />
                  {errors.email && (
                    <p className="text-xs font-normal text-[#E42F23]">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div className="w-full flex flex-col gap-1.5">
                  <label
                    htmlFor=""
                    className="text-sm font-medium text-[#FEFEFE]"
                  >
                    Company Name <span className="text-[#E42F23]">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Company name"
                    {...register("companyname", {
                      required: "Company Name is required",
                      pattern: {
                        value: /^[a-zA-Z0-9\s&.,'-]+$/,
                        message: "Please enter a valid company name",
                      },
                    })}
                    className={`text-[13px] font-normal text-white px-3 py-3  rounded-[10px] outline-none placeholder:text-[#D1D1D1]  bg-[#0A0303]  ${errors.companyname ? "border border-red-500" : "border border-[#262D3D]"}`}
                  />
                  {errors.companyname && (
                    <p className="text-xs font-normal text-[#E42F23]">
                      {errors.companyname.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor=""
                  className="text-sm font-medium text-[#FEFEFE]"
                >
                  UAE Regulator <span className="text-[#E42F23]">*</span>
                </label>
                <select
                  name=""
                  id=""
                  {...register("regulator", {
                    required: "Please select regulator",
                  })}
                  className={`text-[13px] font-normal text-white px-3 py-3  rounded-[10px] outline-none placeholder:text-[#D1D1D1]  bg-[#0A0303]  ${errors.regulator ? "border border-red-500" : "border border-[#262D3D]"}`}
                >
                  <option value="">Select UAE Regulator</option>
                  <option value="SCA (UAE Mainland/Free Zones)">
                    SCA (UAE Mainland/Free Zones)
                  </option>
                  <option value="VARA (Dubai)">VARA (Dubai)</option>
                  <option value="DFSA (DIFC)">DFSA (DIFC)</option>
                  <option value="FSRA (ADGM)">FSRA (ADGM)</option>
                  <option value="Not Sure / Need Guidance">
                    Not Sure / Need Guidance
                  </option>
                </select>
                {errors.regulator && (
                  <p className="text-xs font-normal text-[#E42F23]">
                    {errors.regulator.message}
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
                className={`mt-8 flex h-[51px] w-full items-center justify-center rounded-[7px] cursor-pointer border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
              >
                {loading ? "Requesting..." : "Request Consultation"} {""}
                <span className="ml-1.5 text-[18px] leading-none">
                  <Icon icon="mdi:arrow-right" />
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>
      {/* UNDERSTANDING UAE VASP COMPLIANCE  */}
      <section className="w-full py-14 text-center lg:text-left">
        <Animation>
          <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-4">
            <p className="text-sm sm:text-base font-semibold  text-[#7D70F0]">
              UNDERSTANDING UAE VASP COMPLIANCE
            </p>
            <h2 className="text-[#FEFEFE] max-w-3xl">
              Secure & Compliant Virtual Asset Operations in the UAE
            </h2>
            <p className="sectionDescription max-w-3xl text-[#D1D1D1]">
              The United Arab Emirates has emerged as a global hub for
              cryptocurrency exchanges, virtual asset platforms, Web3 companies,
              and digital asset custodians. While the regulatory environment is
              progressive and innovation-friendly, it is also highly structured,
              multi-regulator, and enforcement-driven.
            </p>
            <p className="sectionDescription max-w-3xl text-[#D1D1D1]">
              ISECURION provides end-to-end UAE VASP compliance and regulatory
              advisory services, enabling organizations to operate confidently
              under jurisdiction-specific regulatory frameworks with strict
              AML/CFT obligations, cybersecurity requirements, and governance
              expectations.
            </p>
          </div>
        </Animation>
      </section>

      {/* Regulatory Framework  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <p className="text-sm sm:text-base font-semibold text-[#7D70F0] uppercase text-center lg:text-left">
                Regulatory Framework
              </p>
              <h2 className="max-w-3xl text-white text-center lg:text-left">
                UAE VASP Regulatory Landscape - Who Regulates What?
              </h2>
              <p className="sectionDescription text-[#D1D1D1] text-center lg:text-left">
                Understanding the correct regulator is the first and most
                critical step in UAE VASP compliance.
              </p>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {regulators.map((item, index) => (
              <AnimatedCard key={item.code} delay={index * 0.15}>
                <div className="h-full rounded-lg border border-[#929BFF40] bg-[#00286921] p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#002A69]">
                    <Icon icon={item.icon} className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mt-5 text-base sm:text-lg font-semibold text-white">
                    {item.code}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-white leading-snug">
                    {item.name}
                  </p>
                  <p className="mt-3 text-sm font-normal  text-[#D1D1D1] leading-relaxed">
                    {item.jurisdiction}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>

          <Animation>
            <p className="mt-10 sectionDescription text-[#D1D1D1] text-center lg:text-left">
              <span className="font-semibold text-white">
                ISECURION conducts a jurisdiction and regulatory applicability
                assessment{" "}
              </span>
              to ensure you engage with the right authority from day one,
              avoiding delays, rework, or regulatory misalignment.
            </p>
          </Animation>
        </div>
      </section>

      {/* WHO WE HELP  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <p className="text-sm sm:text-base font-semibold text-[#7D70F0] sectionheading text-center lg:text-left">
                WHO WE HELP
              </p>
              <h2 className="text-[#FFFFFF] text-center lg:text-left">
                Supporting the UAE Digital Asset Ecosystem
              </h2>
              <p className="sectionDescription text-[#D1D1D1] text-center lg:text-left">
                Supporting businesses across the UAE's virtual asset ecosystem
                with tailored cybersecurity and regulatory compliance services.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-6 mt-10">
            {industryCards.map((card, index) => (
              <AnimatedCard key={card.title} delay={index * 0.15}>
                <div className="relative h-full rounded-lg border border-[#0B15301F] bg-[#66666614] p-6 sm:p-7">
                  <span className="absolute left-0 top-7 h-5 w-0.5 rounded-tr-2xl rounded-br-2xl bg-[#7D70F0]" />
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="max-w-[240px] text-base sm:text-lg font-semibold text-white ">
                      {card.title}
                    </h3>
                    <Icon
                      icon={card.icon}
                      className="h-6 w-6 shrink-0 text-[#7D70F0]"
                    />
                  </div>
                  <p className="mt-4 max-w-[280px] text-sm sm:text-base font-normal text-[#D1D1D1] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <p className="text-sm sm:text-base font-semibold uppercase text-[#7D70F0] sectionheading text-center lg:text-left">
              Our Services
            </p>
            <h2 className="text-[#FFFFFF] text-center lg:text-left">
              UAE VASP Compliance & Advisory Services
            </h2>
            <p className="sectionDescription text-[#D1D1D1] text-center lg:text-left">
              Comprehensive compliance lifecycle coverage from licensing
              readiness to ongoing regulatory support.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-5 mt-10">
            {advisoryCards.map((card, index) => (
              <AnimatedCard key={card.title} delay={index * 0.15}>
                <div className="h-full rounded-lg border border-[#18242F] bg-[#0E1623] p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className=" text-base sm:text-lg font-semibold text-white ">
                      {card.title}
                    </h3>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg  bg-[#182331]">
                      <Icon
                        icon={card.icon}
                        className="h-5 w-5 text-[#7D70F0]"
                      />
                    </div>
                  </div>

                  <ul className="mt-6 flex flex-col gap-3">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D1D1D1]" />
                        <span className="text-xs sm:text-sm font-normal text-[#D1D1D1] leading-relaxed">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach  */}
      <section className="relative w-full overflow-hidden bg-[#060D1B] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
          {/* Heading */}
          <Animation>
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.08em] text-[#7D70F0] sectionheading">
                Our Approach
              </p>

              <h2 className="text-[#FFFFFF]">
                Methodology - Built for Regulators and Real-World Operations
              </h2>

              <p className="mx-auto mt-3 max-w-4xl sectionDescription text-[#D1D1D1] ">
                Our approach goes beyond documentation - we focus on real-world
                security, regulator-aligned controls, and audit-ready
                compliance.
              </p>
            </div>
          </Animation>

          {/* Timeline */}
          <div className="relative mx-auto mt-10 max-w-5xl sm:mt-12 lg:mt-14">
            {/* Center line on tablet/desktop; left-side line on mobile */}
            <div className="absolute bottom-5 left-[14px] top-1 w-px bg-gradient-to-b from-[#7D70F0] to-[#263028] sm:left-1/2 sm:-translate-x-1/2" />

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
                        <p className="text-sm tracking-[0.12em] text-[#7D70F0] sm:text-[14px]">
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
                  <div className="absolute left-0 top-0 z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center border border-[#7D70F0] bg-[#0A0D0B] text-[9px] font-normal text-[#7D70F0] sm:relative sm:col-start-2 sm:row-start-1 sm:mx-auto sm:h-[36px] sm:w-[36px]">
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
                        <p className="text-sm tracking-[0.12em] text-[#7D70F0] sm:text-[14px]">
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

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-10">
          <div className=" flex-1">
            <LeftAnimation>
              <div className="space-y-4 text-center lg:text-left">
                <p className="text-sm sm:text-base font-semibold uppercase text-[#7D70F0] sectionheading">
                  Our Differentiators
                </p>
                <h2 className="text-[#FFFFFF]">
                  Why ISECURION - What Sets Us Apart
                </h2>
                <p className="sectionDescription text-[#D1D1D1]">
                  Combining regulatory expertise, cybersecurity depth and
                  practical implementation to help VASPs achieve compliance and
                  operate with confidence.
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
                  <span className="text-sm sm:text-base font-semibold text-[#7D70F0]">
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
            UAE VASP Compliance
          </>
        }
        description="Common questions about UAE VASP compliance, licensing, and regulatory requirements."
        faqs={faqs}
      />
      <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-t-[42px] pt-10">
            <div className="relative z-10 space-y-5">
              <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                Ready to Achieve UAE VASP Compliance?
              </h3>

              <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                Partner with ISECURION for regulator-aligned,
                cybersecurity-driven VASP compliance advisory services across
                SCA, VARA, DFSA, and FSRA frameworks.
              </p>

              <div className="flex flex-col gap-4 py-3 sm:flex-row">
                <Link href="/company/contact">
                  <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                    Schedule UAE VASP Consultation
                    <span>
                      <Icon icon="ep:right" width={20} />{" "}
                    </span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default UaeVaspComplianceAdvisory;
