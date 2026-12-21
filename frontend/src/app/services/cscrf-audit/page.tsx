"use client";
import React, { useRef, useState } from "react";
import { Icon } from "@iconify/react";
import WordReveal, {
  Animation,
  AnimatedCard,
  LeftAnimation,
  GradientIcon,
  RightAnimation,
} from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import IRDIA_CTA from "../../../components/sections/IRDIA_CTA";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import { cscrfAudit } from "../../../services/api/contact";
import Link from "next/link";
import { motion } from "framer-motion";

interface ContactFormData {
  email: string;
  companyName: string;
  phone: string;
  city: string;
  entitytype: string;
  turnstileToken: string;
  consent: boolean;
}

const objectives = [
  {
    icon: "hugeicons:legal-01",
    title: "Mandatory Regulatory Requirement",
    description:
      "Assess your security posture against applicable SEBI requirements.",
  },
  {
    icon: "at-icons:line-graph",
    title: "Protect Market Integrity",
    description:
      "Trading platforms, clearing systems, & demat accounts handle sensitive financial data demanding the highest security standards.",
  },
  {
    icon: "akar-icons:people-group",
    title: "Investor Confidence",
    description:
      "Strengthen controls around sensitive financial and personal information.",
  },
  {
    icon: "ci:triangle-warning",
    title: "Identify Vulnerabilities Before SEBI Does",
    description:
      "Identify vulnerabilities and improve detection and response capabilities.",
  },
  {
    icon: "ic:round-loop",
    title: "Operational Resilience",
    description:
      "CSCRF requirements for DR, BCP, and incident response ensure markets keep running even during cyber incidents.",
  },
];

const industriesWeServe = [
  {
    Icon: "fa7-solid:exchange",
    heading: "Stock Exchanges & Clearing Corporations",
    description:
      "NSE, BSE and clearing corporations, highest-criticality Qualified REs under CSCRF.",
  },
  {
    Icon: "boxicons:bank",
    heading: "Depositories",
    description:
      "CDSL, NSDL, and depository participants managing demat accounts and securities records across India.",
  },
  {
    Icon: "ic:round-business",
    heading: "RTAs, KRAs, Research Analysts & Others",
    description:
      "Registrars, KYC agencies, research analysts, merchant bankers & other SEBI intermediaries.",
  },
  {
    Icon: "icon-park-outline:preschool",
    heading: "Stock Brokers & Sub-Brokers",
    description:
      "Trading members across Mumbai, Delhi, Bangalore and Kolkata, processing millions of equity, F&O and currency orders.",
  },
  {
    Icon: "mdi:chart-pie-outline",
    heading: "Mutual Funds & AMCs",
    description:
      "Asset Management Companies in Mumbai, Bangalore, and Delhi managing investor folios, NAV systems, and fund operations.",
  },
  {
    Icon: "iconmind:security-champion-outline-bold",
    heading: "Portfolio Managers & Investment Advisers",
    description:
      "SEBI registered PMS and IA firms handling client portfolios & investment recommendations.",
  },
];

const pillars = [
  {
    icon: "bx:search-alt",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    label: "Pillar 1",
    title: "Identify",
    body: "Asset inventory, risk assessment, supply chain risk, and governance framework documentation. We evaluate whether your entity maintains a current, accurate view of all IT assets, data flows, and associated risks - a common gap for Bangalore and Mumbai-based stock brokers.",
  },
  {
    icon: "boxicons:check-shield",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    label: "Pillar 2",
    title: "Protect",
    body: "Access controls, MFA, data encryption, network segmentation, secure configuration, and security awareness. We validate protective controls are implemented and operating effectively across trading and back-office systems.",
  },
  {
    icon: "eva:eye-outline",
    gradient: "from-[#2F7BFF] to-[#F472B6]",
    label: "Pillar 3",
    title: "Detect",
    body: "24×7 SOC monitoring, SIEM integration, anomaly detection, and log management. We assess whether your entity can detect threats in real time and maintain audit-ready log retention (minimum 2 years as mandated by SEBI).",
  },
  {
    icon: "charm:lightning-bolt",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    label: "Pillar 4",
    title: "Respond",
    body: "Incident response plan, escalation procedures, SEBI breach notification process, and communication protocols. We verify your response playbook is documented, tested, and aligned with SEBI's reporting timelines.",
  },
  {
    icon: "glyphs:repeat-bold",
    gradient: "from-[#14656b] to-[#0E5B62]",
    label: "Pillar 5",
    title: "Recover",
    body: "Business continuity plan, disaster recovery testing, RTO/RPO validation, and backup integrity checks. We assess whether your entity can restore trading operations and investor services within SEBI-mandated recovery timelines.",
  },
  {
    icon: "fa7-regular:handshake",
    gradient: "from-[#0B2545] to-[#0E2B3A]",
    label: "",
    title: "Third-Party & Vendor Risk",
    body: "Assessment of technology vendors, cloud providers, and outsourced service providers. Any vendor processing SEBI-regulated data or interfacing with trading infrastructure must meet CSCRF security standards.",
  },
];

const securityDomains = [
  {
    title: "Governance & Policy Review",
    description:
      "Evaluate cybersecurity policy, IT security strategy, board-level accountability, and governance mechanisms aligned with SEBI CSCRF expectations.",
    icon: "iconmind:compliance-outline-regular",
    background: "bg-[#080D1B]",
  },
  {
    title: "Network & Infrastructure Security",
    description:
      "Assess firewalls, routers, network segmentation, DMZ architecture, VPNs, and cloud infrastructure supporting trading and back-office systems.",
    icon: "fe:sitemap",
    background: "bg-[#08142D]",
  },
  {
    title: "Identity & Access Management",
    description:
      "Review privileged access management, MFA implementation for critical systems, role-based access controls, and segregation of duties.",
    icon: "famicons:finger-print",
    background: "bg-gradient-to-b from-[#0F66EA] to-[#000000]",
  },
  {
    title: "Vulnerability Assessment & Penetration Testing (VAPT)",
    description:
      "Identify and validate weaknesses across applications, APIs and infrastructure.",
    icon: "akar-icons:bug",
    background: "bg-gradient-to-b from-[#0F66EA] to-[#000000]",
  },
  {
    title: "Data Security & Encryption",
    description:
      "Validate encryption of investor data, market data, and trade records at rest and in transit - including backup encryption and KYC data protection.",
    icon: "iconmind:broken-access-outline-bold",
    background: "bg-[#071126]",
  },
  {
    title: "SOC Monitoring & Log Management",
    description:
      "Assess 24×7 SOC readiness, SIEM deployment, alert management, and log retention - SEBI mandates minimum 2-year log retention for all regulated entities.",
    icon: "akar-icons:bell",
    background: "bg-[#080D1B]",
  },
  {
    title: "Business Continuity & Disaster Recovery",
    description:
      "Validate BCP documentation, DR drill records, RTO/RPO testing, and failover mechanisms for trading and investor services.",
    icon: "lucide:briefcase-business",
    background: "bg-[#080D1B]",
  },
  {
    title: "Third-Party & Vendor Risk Management",
    description:
      "Evaluate vendor security controls, technology service provider agreements, and CSCRF compliance of critical third parties and cloud providers.",
    icon: "fa7-regular:handshake-alt",
    background: "bg-[#08142D]",
  },
  {
    title: "SEBI Regulatory Mapping & Evidence Pack",
    description:
      "Map all findings to SEBI CSCRF requirements and prepare a SEBI submission-ready evidence pack, compliance certificate, and board-level report.",
    icon: "gravity-ui:list-timeline",
    background: "bg-gradient-to-b from-[#0F66EA] to-[#000000]",
  },
];

const methodologySteps = [
  {
    number: "01",
    step: "Step 01",
    title: "Scope Definition & Regulatory Mapping",
    description:
      "Understand your SEBI registration category, infrastructure, applicable requirements and audit scope.",
    side: "left",
  },
  {
    number: "02",
    step: "Step 02",
    title: "Gap Assessment Against CSCRF",
    description:
      "Evaluate existing policies, processes and controls against applicable framework requirements.",
    side: "right",
  },
  {
    number: "03",
    step: "Step 03",
    title: "Documentation & Policy Review",
    description:
      "Review cybersecurity policy, IT SOPs, incident response plans, BCP/DR documentation, vendor agreements, and access management records for SEBI CSCRF alignment.",
    side: "left",
  },
  {
    number: "04",
    step: "Step 04",
    title: "Technical Security Testing (VAPT)",
    description:
      "Conduct relevant VAPT and technical validation across applications, APIs, networks and infrastructure.",
    side: "right",
  },
  {
    number: "05",
    step: "Step 05",
    title: "Control Validation",
    description:
      "Verify that security controls are effective in practice - MFA functioning, encryption implemented, access reviews conducted, DR drills tested - not just documented in policies.",
    side: "left",
  },
  {
    number: "06",
    step: "Step 06",
    title: "Reporting & Remediation Guidance",
    description:
      "Deliver audit findings, risk observations and prioritised recommendations to support compliance readiness.",
    side: "right",
  },
];

const whatSetsUsApart = [
  {
    title: "CSCRF Audit Report",
    description:
      "CSCRF-aligned audit findings across all five pillars, with risk ratings and control assessments for SEBI submission.",
  },
  {
    title: "Executive Summary",
    description:
      "Board-ready overview of compliance posture, key risks, and remediation priorities - suitable for SEBI regulatory review.",
  },
  {
    title: "Gap Analysis & Remediation Roadmap",
    description:
      "Prioritized list of gaps with recommended controls, remediation steps, and timelines - actionable, not just a checklist.",
  },
  {
    title: "Risk Register",
    description:
      "Comprehensive register of identified vulnerabilities with risk ratings, likelihood, and business impact assessments.",
  },
  {
    title: "SEBI Compliance Evidence Pack",
    description:
      "SEBI-ready documentation, including VAPT reports, policy review evidence and audit certification by a CERT-In empanelled auditor.",
  },
  {
    title: "Remediation Support & Re-Audit",
    description:
      "Post-audit support to verify remediation actions and re-test controls before SEBI submission deadline - closing all critical gaps.",
  },
];

const whatYouReceive = [
  {
    heading: "CERT-In Empanelled Auditor",
    description:
      "ISECURION is officially CERT-In empanelled - the only category of auditor authorized by SEBI to conduct CSCRF cybersecurity audits in India.",
    Icon: "charm:certificate",
    bgColor: "#0F66EA",
  },
  {
    heading: "ISO 27001:2022 Certified",
    description:
      "Our own security management system is certified, giving you confidence in our audit processes and confidential data handling.",
    Icon: "flowbite:award-outline",
    bgColor: "#C8912A",
  },
  {
    heading: "Deep SEBI Sector Experience",
    description:
      "We have audited stock brokers, AMCs, RTAs, and other SEBI regulated entities across Bangalore, Mumbai, Kolkata, Delhi, and Chennai.",
    Icon: "streamline:industry-innovation-and-infrastructure",
    bgColor: "#3B9E6A",
  },
  {
    heading: "Actionable, Not Just Compliant",
    description:
      "We deliver practical remediation guidance and help you close gaps before SEBI deadlines - not just an audit checklist.",
    Icon: "fa7-regular:lightbulb",
    bgColor: "#7D70F0",
  },
  {
    heading: "End-to-End CSCRF Support",
    description:
      "From gap assessment and remediation to final audit report and SEBI submission pack - we manage the entire compliance process.",
    Icon: "boxicons:target",
    bgColor: "#0F66EA",
  },
  {
    heading: "Technical Depth",
    description:
      "Our auditors are hands-on security professionals - VAPT, SOC assessment, and cloud security testing are core competencies, not outsourced functions.",
    Icon: "boxicons:check-shield",
    bgColor: "#C8912A",
  },
  {
    heading: "Pan-India Coverage",
    description:
      "Physical offices in Bangalore (JP Nagar) and Kolkata (Salt Lake) with audit engagements across Mumbai, Delhi, Chennai, Hyderabad, and Pune.",
    Icon: "boxicons:location-pin",
    bgColor: "#3B9E6A",
  },
  {
    heading: "ISO 27001 + CSCRF Efficiency",
    description:
      "If you hold or are pursuing ISO 27001, we map CSCRF requirements to existing controls - reducing audit effort and evidence duplication.",
    Icon: "charm:tick-double",
    bgColor: "#7D70F0",
  },
];

const CSCRF_FAQs = [
  {
    question: "What is SEBI CSCRF and who does it apply to?",
    answer:
      "SEBI's Cybersecurity and Cyber Resilience Framework (CSCRF) is a regulatory framework applicable to all SEBI regulated entities - stock exchanges, clearing corporations, depositories, stock brokers, AMCs, portfolio managers, investment advisers, RTAs, and KRAs. It mandates annual cybersecurity audits by CERT-In empanelled auditors and establishes minimum security controls across five pillars: Identify, Protect, Detect, Respond, and Recover.",
  },
  {
    question: "Is the SEBI CSCRF cybersecurity audit mandatory?",
    answer:
      "Yes. SEBI mandates an annual cybersecurity audit for all regulated entities under the CSCRF. Non-compliance can result in regulatory penalties, adverse observations in SEBI inspections, and operational restrictions.",
  },
  {
    question: "Who can conduct a SEBI CSCRF audit in India?",
    answer:
      "Only CERT-In empanelled auditors with relevant cybersecurity experience are authorized to conduct SEBI CSCRF audits in India. ISECURION is CERT-In empanelled and ISO 27001:2022 certified, with offices in Bangalore and Kolkata and the capability to serve SEBI regulated entities in Mumbai, Delhi, Hyderabad, Chennai, Pune, and all major Indian cities.",
  },
  {
    question:
      "Does ISECURION provide SEBI CSCRF audit services in Bangalore, Mumbai, and Kolkata?",
    answer:
      "Yes. ISECURION provides SEBI CSCRF audit services across India with physical offices in Bangalore (JP Nagar, Karnataka) and Kolkata (Salt Lake, West Bengal). We serve SEBI regulated entities in Mumbai (including NSE/BSE trading members, AMCs, and depositories), Bangalore (fintech firms, AMCs, brokers), Kolkata (trading members, RTAs), Delhi/NCR (investment advisers, portfolio managers), Hyderabad, Chennai, Pune, and all other Indian cities.",
  },
  {
    question: "How much does a SEBI CSCRF audit cost?",
    answer:
      "CSCRF audit cost varies based on entity type, infrastructure size, and scope of VAPT. A lean stock broker with standard trading infrastructure will have a different scope than a large AMC or exchange. Contact ISECURION at +91-88612 01570 or info@isecurion.com for a customized quote. We provide transparent, competitive pricing for SEBI regulated entities of all sizes across India.",
  },
  {
    question:
      "What is the SEBI CSCRF audit deadline and what happens if we miss it?",
    answer:
      "SEBI mandates annual CSCRF audit submission. The specific deadline varies by entity category - stock exchanges and depositories have stricter timelines than smaller intermediaries. Missing the CSCRF audit deadline can result in regulatory penalties, adverse observations during SEBI inspections, and potential restrictions on operations. Contact ISECURION early to ensure your audit, gap closure, and SEBI submission are completed on time.",
  },
  {
    question: "What are the five pillars of the SEBI CSCRF?",
    answer:
      "The SEBI CSCRF is structured around five pillars: (1) Identify - asset and risk inventory; (2) Protect - security controls and access management; (3) Detect - monitoring and threat detection; (4) Respond - incident response and breach notification; and (5) Recover - business continuity and disaster recovery.",
  },
  {
    question: "Does the CSCRF audit include VAPT?",
    answer:
      "Yes. Annual vulnerability assessments and penetration tests (VAPT) are a mandatory component of SEBI's CSCRF requirements. ISECURION conducts VAPT of trading platforms, web applications, mobile apps, APIs, and network infrastructure as part of every CSCRF audit engagement.",
  },
  {
    question: "How is CSCRF different from ISO 27001?",
    answer:
      "ISO 27001 is a globally recognized voluntary information security management standard. SEBI CSCRF is a mandatory regulatory requirement specific to SEBI regulated entities in India, structured around five security pillars with SEBI-specific requirements for trading systems, market data, and investor data protection. ISO 27001 provides a strong foundation but does not substitute the mandatory annual CSCRF audit. ISECURION can align both assessments to reduce duplication of effort.",
  },
  {
    question: "Are third-party vendors included in the CSCRF audit scope?",
    answer:
      "Yes. Any vendor, cloud provider, or technology partner that processes SEBI-regulated data or interfaces with your trading infrastructure is within the CSCRF audit scope. We assess third-party risk management controls, vendor agreements, and the security posture of critical service providers.",
  },
  {
    question: "How long must logs be retained under SEBI CSCRF?",
    answer:
      "SEBI mandates retaining system and security event logs for a minimum of two years. During the audit, we verify that your SIEM and log management infrastructure meets this retention requirement and that logs are tamper-evident and audit-ready.",
  },
  {
    question: "What is the penalty for non-compliance with SEBI CSCRF?",
    answer:
      "Non-compliance with SEBI CSCRF can result in regulatory penalties, adverse observations during SEBI inspections, and operational restrictions. ISECURION's gap assessment approach identifies issues before the formal audit, giving you time to remediate and avoid regulatory consequences.",
  },
  {
    question: "What deliverables will we receive after the CSCRF audit?",
    answer:
      "ISECURION delivers a comprehensive CSCRF audit report, executive summary, gap analysis, risk register, remediation roadmap, and a SEBI submission-ready compliance evidence pack - including the VAPT report, policy review evidence, and audit certificate from a CERT-In empanelled auditor.",
  },
  {
    question: "How long does a CSCRF audit typically take?",
    answer:
      "Duration depends on entity size and complexity. A stock broker with standard trading infrastructure typically requires 3–4 weeks. A large AMC or exchange with complex infrastructure may require 6–8 weeks. We provide a scoping estimate after the initial consultation. Start early - don't wait until the deadline.",
  },
  {
    question:
      "Can ISECURION help with CSCRF gap assessment and audit readiness?",
    answer:
      "Yes. ISECURION offers a dedicated CSCRF gap assessment service that evaluates your current security posture against all CSCRF requirements before the formal audit. This gives you a clear view of gaps, prioritized remediation actions, and time to close issues before your SEBI submission deadline. Available for all SEBI entity types across Bangalore, Mumbai, Kolkata, and pan-India.",
  },
];

function page() {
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
      const response = await cscrfAudit({ ...data, turnstileToken });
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
      <section className="relative isolate overflow-hidden bg-black py-10 sm:py-12 lg:py-[55px]">
        <div className="relative z-10 mx-auto w-full max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-5 xl:gap-8">
            <Animation>
              <div className="flex flex-col justify-center lg:py-2 text-center md:text-left">
                {/* Eyebrow */}
                <p className="text-[13px] sm:text-base font-semibold uppercase leading-7 text-[#0F66EA] text-center lg:text-left ">
                  SEBI CSCRF AUDIT
                </p>

                {/* Heading */}
                <h1
                  className="mt-5 lg:max-w-[450px] font-semibold leading-[1.4] tracking-[-0.02em] text-white text-center lg:text-left animate-hero-reveal"
                  style={{ animationDelay: "600ms" }}
                >
                  SEBI CSCRF Cybersecurity Audit Services
                </h1>

                {/* Description */}
                <p
                  className="mt-4 lg:max-w-[500px] text-[15px] leading-[1.8] text-[#D9D9D9] sm:text-[16px] text-center lg:text-left animate-hero-reveal"
                  style={{ animationDelay: "850ms" }}
                >
                  ISECURION combines CERT-In empanelled expertise with hands-on
                  cybersecurity capabilities to help SEBI-regulated entities
                  assess controls, address security gaps and strengthen audit
                  readiness.
                </p>

                <ul className="mt-8 grid grid-cols gap-y-4">
                  {[
                    "CERT-In Empanelled",
                    "SEBI Sector Expertise",
                    "SEBI Submission-Ready",
                    "Pan-India Coverage",
                  ].map((item, index) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 1.6,
                        delay: index * 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-center justify-center lg:justify-start gap-3 text-sm sm:text-base font-normal tracking-[0.04em] leading-4.5 text-[#D1D1D1]"
                    >
                      <span className="mt-[5px] h-[6px] w-[6px] shrink-0 bg-[#0F66EA]" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="flex gap-5 mt-10 text-center lg:text-left">
                  <Link href="/company/contact">
                    <button
                      type="button"
                      className="inline-flex h-[45px] items-center justify-center rounded-lg bg-white px-5 text-[13px] font-semibold text-[#31435C] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f3f3f3]"
                    >
                      Request a CSCRF Audit{""}
                      <span className="ml-1.5 text-[17px] leading-none text-[#31435C]">
                        <Icon icon="mdi:arrow-right"></Icon>
                      </span>
                    </button>
                  </Link>
                  <Link href="tel:+918861201570" target="_blank">
                    <button
                      className=" text-[15px] font-medium px-4 py-3 flex items-center gap-3 rounded-[10px] cursor-pointer text-[#FFFFFF] border border-[#FFFFFF]/16 animate-hero-reveal"
                      style={{ animationDelay: "1200ms" }}
                    >
                      <span>
                        <Icon icon="flowbite:outgoing-call-outline" />
                      </span>
                      {""}
                      Talk to Us
                    </button>
                  </Link>
                </div>
              </div>
            </Animation>

            <div className="w-full rounded-[20px] bg-[#202123] p-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-[32px] lg:p-[30px] xl:p-[40px]">
              <div>
                <h2 className="text-[18px] font-medium leading-[1.3] text-white sm:text-[19px]">
                  Request CSCRF Audit Consultation
                </h2>

                <p className="mt-3 text-[14px] leading-[1.5] text-[#D9D9D9]">
                  Get a customized quote for your SEBI entity type and
                  infrastructure.
                </p>
              </div>

              {/* Form*/}
              <form className="mt-8" onSubmit={handleSubmit(submit)}>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="workEmail"
                      className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                    >
                      Work Email <span className="text-[#E42F23]">*</span>
                    </label>

                    <input
                      id="workEmail"
                      name="workEmail"
                      type="email"
                      placeholder="youremail@gmail.com"
                      className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-white outline-none placeholder:text-[#858585] ${errors.email ? "border border-red-500" : ""}`}
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        },
                      })}
                    />
                    {errors.email && (
                      <p className="text-xs font-normal mt-1 text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="companyName"
                      className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                    >
                      Company Name<span className="text-[#E42F23]">*</span>
                    </label>

                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      placeholder="Company name"
                      className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-white outline-none placeholder:text-[#858585] ${errors.companyName ? "border border-red-500" : ""}`}
                      {...register("companyName", {
                        required: "Company Name is required",
                        pattern: {
                          value: /^[a-zA-Z0-9\s&.,'-]*$/,
                          message: "Please enter a valid company name",
                        },
                      })}
                    />
                    {errors.companyName && (
                      <p className="text-xs font-normal mt-1 text-red-500">
                        {errors.companyName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                    >
                      Phone Number <span className="text-[#E42F23]">*</span>
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="mobile"
                      placeholder="+91..."
                      className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-white outline-none placeholder:text-[#858585] ${errors.phone ? "border border-red-500" : ""}`}
                      {...register("phone", {
                        required: "Phone Number is required",
                        pattern: {
                          value: /^\+?[0-9\s-]{7,}$/,
                          message: "Enter a valid phone number",
                        },
                      })}
                    />
                    {errors.phone && (
                      <p className="text-xs font-normal mt-1 text-red-500">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="city"
                      className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                    >
                      City <span className="text-[#E42F23]">*</span>
                    </label>

                    <select
                      name=""
                      id=""
                      {...register("city", { required: "City is required" })}
                      className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-[#858585] outline-none placeholder:text-[#858585] ${errors.city ? "border border-red-500" : ""}`}
                    >
                      <option value="">Select Your City</option>
                      <option value="Bangalore">Bangalore</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Kolkata">Kolkata</option>
                      <option value="Delhi / NCR">Delhi / NCR</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Chennai">Chennai</option>
                      <option value="Pune">Pune</option>
                      <option value="Ahmedabad">Ahmedabad</option>
                      <option value="Other City">Other City</option>
                    </select>
                    {errors.city && (
                      <p className="text-xs font-normal mt-1  text-red-500">
                        {errors.city.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="entityType"
                    className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                  >
                    SEBI Entity Type <span className="text-[#F04444]">*</span>
                  </label>

                  <div className="relative">
                    <select
                      id="entity"
                      name="entity"
                      defaultValue=""
                      aria-label="Select SEBI Entity Type"
                      {...register("entitytype", {
                        required: "SEBI Entity type is required",
                      })}
                      className={`h-[43px] w-full appearance-none rounded-[7px] border border-[#29292C] bg-[#090304] px-3 pr-10 text-[13px] text-[#858585] outline-none  ${errors.entitytype ? "border border-red-500" : ""}`}
                    >
                      <option value="">Select SEBI Entity Type</option>

                      <option value="Stock Exchange">Stock Exchange</option>
                      <option value="Clearing Corporation">
                        Clearing Corporation
                      </option>
                      <option value="Depository">Depository</option>
                      <option value="Stock Broker">Stock Broker</option>
                      <option value="Assest Management Company (AMC)">
                        Assest Management Company (AMC)
                      </option>
                      <option value="Portfolio Manager">
                        Portfolio Manager
                      </option>
                      <option value="Investment Adviser">
                        Investment Adviser
                      </option>
                      <option value="Registrar and Transfer Agent (RTA)">
                        Registrar and Transfer Agent (RTA)
                      </option>
                      <option value="KYC Registration Agency (KRA)">
                        KYC Registration Agency (KRA)
                      </option>
                      <option value="Research Analyst">Research Analyst</option>
                      <option value="Merchant Banker">Merchant Banker</option>
                      <option value="Other">Other SEBI Regulated Entity</option>
                    </select>
                    {errors.entitytype && (
                      <p className="text-xs font-normal mt-1 text-red-500">
                        {errors.entitytype.message}
                      </p>
                    )}

                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#777]">
                      <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                        <path
                          d="M1 1L7 7L13 1"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* CAPTCHA */}
                <div className="flex min-h-[65px] items-center gap-3 mt-7">
                  <div className="min-h-[65px] flex items-center">
                    <Turnstile
                      siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                      onSuccess={(token) => setTurnstileToken(token)}
                      onExpire={() => setTurnstileToken("")}
                      onError={() => setTurnstileToken("")}
                    />
                  </div>
                </div>
                {/* Consent */}
                <div className="mt-5 flex items-start gap-2.5">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    {...register("consent", {
                      required:
                        "Please accept the Terms of Use and Privacy Policy",
                    })}
                    className="mt-[2px] h-[14px] w-[14px] shrink-0 rounded-[2px] border border-[#A8A8A8] "
                  />

                  <label
                    htmlFor="consent"
                    className="text-[10px] leading-[1.7] text-[#BDBDBD] sm:text-[11px]"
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

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`mt-8 flex h-[51px] w-full items-center justify-center rounded-[7px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                >
                  {loading ? "Request sending" : "Get My CSCRF Audit Quote"}
                  <span className="ml-1.5 text-[18px] leading-none">
                    <Icon icon="mdi:arrow-right" />
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-t border-white/5 bg-[#060D1B] pt-16 text-white sm:pt-18 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <Animation>
            <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
              {/* LEFT COLUMN: OVERVIEW */}
              <div className="min-w-0">
                <p className="text-center text-[14px] font-semibold uppercase leading-[18px] tracking-[0.2px] text-[#0F66EA] sm:text-base lg:text-left">
                  WHY CSCRF MATTERS
                </p>

                <WordReveal
                  text="Protecting the Integrity of India's Capital Markets."
                  className="mx-auto mt-4 max-w-[570px] text-center text-[28px] font-medium leading-[1.3] tracking-[-0.02em] text-white sm:text-[34px] lg:text-left lg:mx-0 lg:text-[36px] xl:text-[40px]"
                ></WordReveal>

                <div className="mx-auto mt-[22px] max-w-[525px] space-y-5 text-center text-[15px] font-normal leading-[1.72] text-[#D1D1D1] sm:text-[16px] lg:text-left lg:mx-0 lg:text-[16px] xl:text-[17px]">
                  <Animation>
                    <p
                      className="animate-hero-reveal"
                      style={{ animationDelay: "700ms" }}
                    >
                      Financial market infrastructure depends on secure trading
                      platforms, reliable systems and the protection of
                      sensitive investor information. A cybersecurity incident
                      can affect not only an organisation but also the wider
                      financial ecosystem.
                    </p>
                  </Animation>

                  <Animation>
                    <p
                      className="animate-hero-reveal"
                      style={{ animationDelay: "800ms" }}
                    >
                      Our{" "}
                      <span className="text-white font-bold">
                        CERT-In empanelled auditors
                      </span>{" "}
                      work with stock brokers in Mumbai, AMCs in Bangalore and
                      Delhi, depositories in Mumbai and Kolkata, RTAs across
                      India - bringing consistent, thorough, and SEBI-aligned
                      audit methodology to every engagement. With offices in{" "}
                      <span className="text-white font-bold">Bangalore</span>{" "}
                      and <span className="text-white font-bold">Kolkata</span>,
                      we deliver on-site or remote CSCRF audits across India's
                      major financial centres.
                    </p>
                  </Animation>
                </div>
              </div>

              {/* RIGHT COLUMN: OBJECTIVES */}
              <div className="min-w-0">
                <p className="mb-7 text-center text-[14px] font-semibold uppercase leading-[18px] text-[#0F66EA] sm:text-base md:text-left">
                  Why CSCRF Compliance Is Critical
                </p>

                <div className="relative">
                  {objectives.map((step, index) => (
                    <AnimatedCard
                      key={index}
                      delay={index * 0.15}
                      className="relative z-10 flex min-w-0 items-start gap-3 pb-7 last:pb-0 sm:gap-5"
                    >
                      {/* ICON BADGE */}
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#8D8D8D57] text-[#A0AEC0]">
                        <Icon
                          icon={step.icon}
                          className="h-[22px] w-[22px] text-gray-300"
                        />
                      </div>

                      {/* TEXT CONTENT */}
                      <div className="min-w-0 pt-2">
                        <h3 className="text-[15px] font-medium leading-tight text-white sm:text-base">
                          {step.title}
                        </h3>

                        <p className="mt-1 max-w-[430px] text-[13px] leading-relaxed text-[#D1D1D1] sm:text-[14px]">
                          {step.description}
                        </p>
                      </div>
                    </AnimatedCard>
                  ))}
                </div>
              </div>
            </div>
          </Animation>
        </div>
      </section>

      <section className="relative w-full py-14 overflow-hidden bg-[#060D1B]">
        <Animation>
          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
            <div className="max-w-4xl space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold text-[#0F66EA] uppercase">
                Who Needs a CSCRF Audit?
              </p>
              <WordReveal
                text="Built for India's Securities Market Ecosystem."
                className="text-[#FFFFFF] max-w-[700px]"
              ></WordReveal>
              <Animation>
                <p className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] max-w-[780px]">
                  The framework applies to SEBI-regulated entities, with
                  requirements varying according to their category and
                  classification.
                </p>
              </Animation>
            </div>
            <div className="mt-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {industriesWeServe.map((item, index) => (
                  <AnimatedCard
                    delay={index * 0.15}
                    key={index}
                    className="relative flex flex-col justify-between p-5 space-y-4 rounded-lg bg-[#66666614] border border-[#0B15301F]"
                  >
                    <div className="absolute left-0 w-[2.5px] h-[23px] rounded-tr-2xl rounded-br-2xl bg-[#0F66EA]"></div>
                    <div className="flex items-center justify-between gap-8">
                      <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                        {item.heading}
                      </h3>
                      <span>
                        <Icon
                          icon={item.Icon}
                          className="w-[25px] h-[25px] text-[#0F66EA]"
                        />
                      </span>
                    </div>
                    <p className="text-[15px] font-normal leading-[24px] text-[#D1D1D1] max-w-[338px]">
                      {item.description}
                    </p>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </div>
        </Animation>
      </section>

      <Animation>
        <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-[16px] lg:pb-[60px]">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[18px]">
            {/* callout */}
            <div className="rounded-[10px] border-l-[4px] border-l-[#0F66EA] bg-[#22D3EE12] px-4.5 py-5 text-[14px] leading-[1.65] text-[#D1D1D1] sm:px-5 sm:text-[16px]">
              If your organization is{" "}
              <strong className="font-bold text-white">
                registered with SEBI in any capacity,
              </strong>{" "}
              an annual CSCRF cybersecurity audit is mandatory. ISECURION audits
              entities across all SEBI registration categories, from
              Mumbai&apos;s financial district to Bangalore&apos;s fintech
              ecosystem and Kolkata&apos;s trading community.
            </div>

            {/* heading */}
            <div className="mt-14 sm:mt-20 lg:mt-[108px]">
              <p className="text-center text-[14px] font-semibold uppercase leading-[18px] tracking-[0.2px] text-[#0F66EA] sm:text-base lg:text-left">
                Framework Overview
              </p>
              <h2 className="mt-4 text-white text-center lg:text-left">
                The Five Pillars of SEBI CSCRF
              </h2>
              <p className="lg:max-w-4xl leading-[1.7] text-[#D1D1D1] sectionDescription mt-4 text-center lg:text-left">
                ISECURION audits your cybersecurity posture across all five
                CSCRF pillars - ensuring complete framework coverage for SEBI
                compliance.
              </p>
            </div>

            {/* cards */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[48px] lg:grid-cols-3">
              {pillars.map((p, index) => (
                <AnimatedCard
                  delay={index * 0.15}
                  key={p.title}
                  className="rounded-[16px] border border-[#96A5FF29] bg-gradient-to-b from-[#FFFFFF0B] to-[#FFFFFF04] px-6 py-7"
                >
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <span
                      className={`flex h-[48px] w-[48px] items-center justify-center rounded-[9px] bg-gradient-to-br ${p.gradient}`}
                    >
                      <Icon
                        icon={p.icon}
                        className="h-[25px] w-[25px] text-white"
                        aria-hidden
                      />
                    </span>
                    {p.label && (
                      <span className="pt-1 text-[14px] sm:text-[15px] font-medium uppercase tracking-wide text-[#CAC9D1]">
                        {p.label}
                      </span>
                    )}
                  </div>
                  <h3 className="mb-3 text-[15px] sm:text-[17px] font-medium leading-snug text-white">
                    {p.title}
                  </h3>
                  <p className="text-[14px] leading-[1.75] text-[#D1D1D1] sm:text-[15px]">
                    {p.body}
                  </p>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </section>
      </Animation>

      <section className="bg-[#060D1B] py-14 text-white sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Section Heading */}
          <div className="mx-auto mb-10 max-w-6xl text-center sm:mb-12 lg:mb-14">
            <p className="mb-2 text-sm font-semibold uppercase text-[#0F66EA] sm:text-base">
              Audit Coverage
            </p>

            <WordReveal
              text="Evaluating the Controls That Protect Your Market Infrastructure."
              className="font-medium leading-tight tracking-tight text-white lg:max-w-3xl mx-auto text-center"
            ></WordReveal>

            <p
              className="mx-auto mt-4 max-w-[780px] text-[14px] leading-5 text-[#D1D1D1] sm:text-[17px] sm:leading-[26px] animate-hero-reveal"
              style={{ animationDelay: "700ms" }}
            >
              We assess the technical and governance controls that support your
              organisation's cybersecurity and operational resilience.
            </p>
          </div>

          {/* Security Domain Cards */}
          <div className="grid grid-cols-1 gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
            {securityDomains.map((domain, i) => (
              <AnimatedCard
                delay={i * 0.25}
                key={domain.title}
                className={`flex min-h-[220px] flex-col ${domain.background} p-5 transition-colors duration-300 sm:min-h-[230px] sm:p-6 lg:min-h-[234px] lg:px-[30px] lg:pb-14 lg:pt-12`}
              >
                <Icon
                  icon={domain.icon}
                  className="h-[32px] w-[32px] shrink-0 text-white"
                  aria-hidden="true"
                />

                <div className="pt-25">
                  <h3 className="text-base font-medium leading-7 text-white sm:text-lg">
                    {domain.title}
                  </h3>

                  <p className="mt-5 max-w-[300px] text-sm leading-[20px] text-[#D1D1D1] sm:text-base sm:leading-[25px]">
                    {domain.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden bg-[#060D1B] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Heading */}
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.08em] text-[#0F66EA]">
              OUR APPROACH
            </p>

            <WordReveal
              text="A Structured Path to CSCRF Compliance."
              className="mx-auto mt-3 max-w-[840px] leading-[1.3] text-[#FEFEFE]"
            ></WordReveal>

            <p className="mx-auto mt-3 max-w-4xl text-xs font-normal leading-[19px] text-[#D1D1D1] sm:text-[17px] sm:leading-[28px]">
              A systematic assessment process that moves from regulatory
              understanding to technical validation and actionable audit
              outcomes.
            </p>
          </div>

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
                        <p className="text-sm tracking-[0.12em] text-[#0F66EA] sm:text-[14px]">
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
                  <div className="absolute left-0 top-0 z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center border border-[#0F66EA] bg-[#0A0D0B] text-[9px] font-normal text-[#0F66EA] sm:relative sm:col-start-2 sm:row-start-1 sm:mx-auto sm:h-[36px] sm:w-[36px]">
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
                        <p className="text-sm tracking-[0.12em] text-[#0F66EA] sm:text-[14px]">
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

      <section className="w-full py-14 bg-[#060D1B]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row px-6 sm:px-10 gap-8 lg:gap-15">
          <div className="w-full space-y-4 text-center lg:sticky lg:top-24 lg:h-fit lg:w-1/2 lg:self-start lg:text-left">
            <LeftAnimation>
              <p className="mt-10 text-sm sm:text-base font-semibold text-[#0F66EA] uppercase">
                What You Receive
              </p>
              <h2 className="mt-2 font-medium leading-[40px] md:leading-[55px] text-[#FFFFFF] lg:max-w-[490px]">
                Complete CSCRF Audit Deliverables
              </h2>
              <p className="mt-4 text-base sm:text-lg font-normal leading-[25px] md:leading-[31px] text-[#D1D1D1] lg:max-w-[500px]">
                Everything your SEBI regulated entity needs for SEBI submission,
                board reporting, and ongoing compliance.
              </p>
            </LeftAnimation>
          </div>

          <div className="flex-1">
            <div className="relative mt-8">
              <div className="absolute top-0 bottom-0 border-l-[2px] border-[#B1B1B114] shadow-[inset_3px_0_4px_0_#FFFFFFCF]"></div>
              <div className="space-y-8 ">
                {whatSetsUsApart.map((item, index) => (
                  <AnimatedCard
                    key={index}
                    delay={index * 0.15}
                    className="flex gap-10"
                  >
                    <div className="relative w-0"></div>
                    <div className="flex gap-10 items-start">
                      <div>
                        <p className="text-base font-semibold text-[#0F66EA] tracking-[2px]">
                          {String(index + 1).padStart(2, "0")}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-lg text-[#FEFEFE]">{item.title}</h3>
                        <p className="text-sm leading-[23px] text-[#D1D1D1] max-w-[410px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full pt-4 pb-14  bg-[#060D1B]">
        <div className="max-w-7xl mx-auto px-6  overflow-hidden">
          {/* heading  */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10">
            <LeftAnimation>
              <div className="w-full lg:w-[500px] text-center lg:text-left space-y-4">
                <p className="mt-4 sm:mt-0 text-sm sm:text-base font-semibold text-[#0F66EA] uppercase">
                  Our Differentiators
                </p>
                <h2 className=" text-[#FEFEFE] lg:max-w-[428px]">
                  Why Choose ISECURION for SEBI CSCRF Audits
                </h2>
              </div>
            </LeftAnimation>
            <RightAnimation>
              <div className="w-full text-center lg:text-left">
                <p className="text-base sm:text-[17px] font-normal leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] max-w-[560px]">
                  India's capital market entities trust ISECURION - from
                  Mumbai's Dalal Street to Bangalore's fintech ecosystem and
                  Kolkata's trading community.
                </p>
              </div>
            </RightAnimation>
          </div>

          <div className="mt-20">
            <Animation>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {whatYouReceive.map((item, index) => (
                  <div
                    key={index}
                    className="space-y-3 pl-5 border-l border-[#0F66EA29]"
                  >
                    <div
                      className="w-[45px] h-[45px] flex items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${item.bgColor}` }}
                    >
                      <Icon
                        icon={item.Icon}
                        className="text-xl text-[#FFFFFF]"
                      />
                    </div>
                    <h3 className="mt-3 text-[15px] font-medium text-[#F5F0E8]">
                      {item.heading}
                    </h3>
                    <p className="text-[13px] font-normal leading-[22px] text-[#D1D1D1D6] max-w-full">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Animation>
          </div>
        </div>
      </section>
      <FAQSection
        title={
          <>
            Frequently Asked Questions -
            <br className="hidden sm:block" />
            SEBI CSCRF Audit
          </>
        }
        description="Common questions from SEBI regulated entities in Bangalore, Mumbai, Kolkata, and across India about CSCRF audit requirements."
        faqs={CSCRF_FAQs}
      />

      <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-t-[42px] pt-10">
            <div className="relative z-10 space-y-5">
              <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                Ready for Your SEBI CSCRF Audit?
              </h3>

              <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                Partner with ISECURION - CERT-In empanelled, ISO 27001:2022
                certified - for a CSCRF audit that is thorough, SEBI
                submission-ready, and genuinely improves your security posture.
              </p>

              <div className="flex flex-col gap-4 py-3 sm:flex-row">
                <Link href="/company/contact">
                  <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                    Schedule My CSCRF Audit
                    <span>
                      <Icon icon="ep:right" width={20} />{" "}
                    </span>
                  </button>
                </Link>
                <Link href="tel:+918861201570" target="_blank">
                  <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg px-5 py-3 text-base font-medium text-white border border-[#FFFFFF29]  transition-all duration-200 ">
                    <span>
                      <Icon icon="andrsrxn:phone-incoming" width={20} />{" "}
                    </span>
                    Call India (Bangalore): +91- 8861201570
                  </button>
                </Link>
                <Link href="tel:+919830554255" target="_blank">
                  <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg px-5 py-3 text-base font-medium text-white border border-[#FFFFFF29]  transition-all duration-200">
                    <span>
                      <Icon icon="andrsrxn:phone-incoming" width={20} />{" "}
                    </span>
                    Call India (Kolkata): +91- 9830554255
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

export default page;
