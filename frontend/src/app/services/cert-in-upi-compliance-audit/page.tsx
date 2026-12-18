"use client";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import { certInUpiComplianceAudit } from "../../../services/api/contact";
import {
  AnimatedCard,
  Animation,
  LeftAnimation,
} from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";

interface ContactFormData {
  email: string;
  companyname: string;
  phoneNumber: string;
  organizationType: string;
  consent: boolean;
  turnstileToken: string;
}

const upiauditCompliance = [
  "CERT-In Empanelled",
  "Android & iOS Testing",
  "API Security Testing",
  "Fraud Prevention Audit",
];

const paymentSecurityItems = [
  {
    icon: "hugeicons:legal-01",
    title: "Regulatory Mandate",
    description:
      "Meet CERT-In, RBI and NPCI security requirements. Ensure payment systems follow applicable compliance directives.",
  },
  {
    icon: "iconmind:security-champion-outline-bold",
    title: "Financial Fraud Protection",
    description:
      "Identify vulnerabilities that enable phishing, account takeover and transaction fraud. Strengthen controls to prevent financial misuse.",
  },
  {
    icon: "akar-icons:data",
    title: "Data Security & Privacy",
    description:
      "Protect sensitive customer, financial and personal information. Strengthen encryption, access controls and monitoring.",
  },
  {
    icon: "fa7-regular:handshake-simple",
    title: "Business Continuity & Trust",
    description:
      "Maintain secure and reliable payment operations. Reduce disruptions and strengthen customer confidence.",
  },
  {
    icon: "akar-icons:bell",
    title: "Incident Preparedness",
    description:
      "Improve readiness through effective logging, monitoring and response processes. Support timely incident reporting and recovery.",
  },
];

const upiIndustryCards = [
  {
    icon: "boxicons:bank",
    title: "Banks & Financial Institutions",
    description:
      "Public, private, and cooperative banks operating UPI infrastructure, VPA management, and payment settlement systems.",
  },
  {
    icon: "eva:settings-2-outline",
    title: "Payment Service Providers (PSPs)",
    description:
      "Organizations providing UPI payment services, VPA issuance, and transaction routing across India's payment network.",
  },
  {
    icon: "charm:rocket",
    title: "Fintech Startups & Digital Payment Platforms",
    description:
      "Emerging fintech companies building UPI-based payment products, consumer apps, and B2B payment solutions.",
  },
  {
    icon: "ci:data",
    title: "Third-Party Application Providers (TPAPs)",
    description:
      "NPCI-approved TPAPs like PhonePe, Google Pay style platforms integrating with UPI infrastructure and PSP backends.",
  },
  {
    icon: "gg:arrows-exchange",
    title: "Payment Aggregators & Gateways",
    description:
      "RBI-licensed payment aggregators and gateways providing UPI collection and disbursement services to merchants.",
  },
  {
    icon: "akar-icons:wallet",
    title: "Wallet Providers, Neo-banks & API Providers",
    description:
      "Digital wallet operators, neo-banking platforms, and technology API providers supporting UPI integrations and payment flows.",
  },
];

const upiSecurityCards = [
  {
    icon: "lucide:network",
    title: "Governance, Risk & Compliance (GRC)",
    description:
      "Mapping CERT-In, RBI and NPCI requirements to your environment. Review of security policies, SOPs, and governance frameworks. Risk assessment and compliance gap identification.",
  },
  {
    icon: "lucide:smartphone",
    title: "UPI Application Security Testing",
    description:
      "Mobile application security testing for Android & iOS UPI apps. Web application security assessment. Secure coding practices, OWASP Top 10 validation, reverse engineering, and runtime security testing.",
  },
  {
    icon: "lucide:rocket",
    title: "API & Integration Security",
    description:
      "UPI API security testing covering authentication, authorization, and data validation. Secure communication validation (TLS, certificates). Third-party integration risk assessment for NPCI and banking APIs.",
  },
  {
    icon: "lucide:network",
    title: "Infrastructure & Network Security",
    description:
      "Server, database, and network configuration review. Firewall, IDS/IPS, and endpoint protection validation. Cloud security assessment (AWS, Azure, GCP). Patch management and vulnerability scanning.",
  },
  {
    icon: "lucide:lock-keyhole",
    title: "Data Protection & Encryption",
    description:
      "Encryption controls for data at rest and in transit. Key management practices including HSM and KMS evaluation. Data masking, tokenization, and privacy controls for UPI customer data.",
  },
  {
    icon: "lucide:fingerprint",
    title: "Identity & Access Management (IAM)",
    description:
      "Role-based access control (RBAC) validation. Privileged access monitoring. Multi-factor authentication (MFA) implementation review. Session management and authentication security for UPI admin systems.",
  },
  {
    icon: "lucide:shield-check",
    title: "Transaction Security & Fraud Prevention",
    description:
      "Transaction validation mechanism review. Fraud detection and anomaly monitoring assessment. Anti-phishing and anti-tampering controls evaluation. Secure payment workflow testing for UPI flows.",
  },
  {
    icon: "lucide:chart-line",
    title: "Logging, Monitoring & Incident Response",
    description:
      "SIEM integration and log correlation review. Incident detection and alerting mechanism assessment. CERT-In incident reporting readiness validation. Incident response plan review and tabletop assessment.",
  },
  {
    icon: "lucide:cloud",
    title: "Cloud & Third-Party Risk",
    description:
      "Cloud environment security assessment for AWS, Azure, and GCP hosting UPI workloads. Third-party vendor security review. Assessment of technology service providers and outsourced components in UPI stack.",
  },
];

const ourApproach = [
  {
    number: "01",
    step: "Step 01",
    title: "Requirement Mapping & Planning",
    description:
      "We align your UPI system architecture with CERT-In, RBI, and NPCI security requirements. We define the audit scope based on your platform type - whether you are a bank, TPAP, PSP, or payment aggregator - and establish the evidence collection plan and timeline.",
    side: "left",
  },
  {
    number: "02",
    step: "Step 02",
    title: "Gap Assessment",
    description:
      "We conduct a detailed evaluation to identify security gaps, misconfigurations, and compliance deficiencies across your UPI applications, APIs, infrastructure, and governance practices - giving you time to remediate before the formal compliance report is issued.",
    side: "right",
  },
  {
    number: "03",
    step: "Step 03",
    title: "Technical Security Testing (VAPT)",
    description:
      "Our experts perform comprehensive Vulnerability Assessment & Penetration Testing (VAPT) across UPI mobile applications (Android & iOS), web applications, APIs, and infrastructure. We include reverse engineering, runtime analysis, and API abuse testing specific to UPI payment flows.",
    side: "left",
  },
  {
    number: "04",
    step: "Step 04",
    title: "Risk Analysis & Prioritization",
    description:
      "All findings are categorized based on severity, exploitability, and business impact. Critical issues affecting transaction integrity or customer data are flagged for immediate remediation, enabling focused and efficient risk closure.",
    side: "right",
  },
  {
    number: "05",
    step: "Step 05",
    title: "Remediation Guidance",
    description:
      "We provide actionable, step-by-step recommendations to address vulnerabilities and achieve compliance. Our team works alongside your developers and IT teams to explain findings and accelerate remediation before the audit deadline.",
    side: "left",
  },
  {
    number: "06",
    step: "Step 06",
    title: "Re-Assessment & Validation",
    description:
      "Post-remediation, we re-test systems to ensure complete closure of identified risks and compliance alignment. A re-validation report confirms all critical issues have been addressed, enabling a clean final audit submission.",
    side: "right",
  },
];

const whatYouRecieve = [
  {
    heading: "Detailed CERT-In UPI Compliance Audit Report",
    description:
      "Comprehensive audit findings mapped to CERT-In, RBI, and NPCI requirements - with risk ratings and control effectiveness assessment formatted for regulatory submission.",
  },
  {
    heading: "Risk-Based Gap Analysis Report",
    description:
      "Prioritized identification of compliance gaps across your UPI platform with risk scoring and business impact assessment to guide remediation sequencing.",
  },
  {
    heading: "VAPT Report with Proof-of-Concept Findings",
    description:
      "Technical vulnerability assessment and penetration testing report with proof-of-concept evidence for each identified vulnerability across applications, APIs, and infrastructure.",
  },
  {
    heading: "Prioritized Remediation Roadmap",
    description:
      "Actionable, step-by-step remediation guidance with timelines and ownership mapping - enabling your team to close gaps efficiently before compliance deadlines.",
  },
  {
    heading: "Compliance Checklist (CERT-In, RBI & NPCI)",
    description:
      "Detailed compliance checklist mapped to CERT-In directives, RBI payment security guidelines, and NPCI security standards - showing pass/fail status for each control.",
  },
  {
    heading: "Executive Summary & Re-Validation Report",
    description:
      "CXO-level executive summary for board and regulatory submission, plus a post-remediation re-validation report confirming closure of all critical and high-severity findings.",
  },
];

const upiBenefitItems = [
  {
    icon: "lucide:smartphone",
    iconBg: "bg-[#0F66EA]",
    title: "Secure UPI Application Architecture",
    description:
      "Secure coding, encryption, and runtime protection for Android & iOS UPI apps",
  },
  {
    icon: "lucide:message-circle-code",
    iconBg: "bg-[#C99A2E]",
    title: "API & Backend Security",
    description:
      "Identify vulnerabilities in UPI APIs that could lead to data leakage or transaction manipulation.",
  },
  {
    icon: "lucide:lock-keyhole",
    iconBg: "bg-[#7C6CFF]",
    title: "Fraud Detection & Prevention",
    description:
      "Strengthen ability to detect and prevent real-time fraud, phishing, and account takeover.",
  },
  {
    icon: "lucide:shield-check",
    iconBg: "bg-[#7C6CFF]",
    title: "Identity & Access Controls",
    description:
      "Enforce robust IAM practices to prevent privilege misuse and unauthorized access.",
  },
  {
    icon: "lucide:lock",
    iconBg: "bg-[#0F66EA]",
    title: "Data Security & Encryption",
    description:
      "End-to-end protection of sensitive financial data aligned with RBI and CERT-In standards.",
  },
  {
    icon: "lucide:bell",
    iconBg: "bg-[#C99A2E]",
    title: "Incident Detection & Response",
    description:
      "Enhanced monitoring, alerting, and incident response capabilities to meet CERT-In mandates.",
  },
  {
    icon: "lucide:server",
    iconBg: "bg-[#7C6CFF]",
    title: "Infrastructure Hardening",
    description:
      "Secure servers, networks, and cloud environments against known and emerging threats.",
  },
  {
    icon: "lucide:cloud",
    iconBg: "bg-[#7C6CFF]",
    title: "Cloud Security Assessment",
    description:
      "Security assessment for UPI workloads on AWS, Azure, GCP, and hybrid cloud environments.",
  },
];

const leftColumnItems = [
  {
    icon: "fa6-solid:star-half-stroke",
    title: "CERT-In Empanelled Auditor",
    description:
      "ISECURION is CERT-In empanelled - authorized to conduct cybersecurity audits for organizations handling critical digital payment infrastructure in India.",
  },
  {
    icon: "boxicons:medal-star-alt",
    title: "ISO 27001:2022 Certified",
    description:
      "Our own security management system is certified, ensuring your sensitive payment platform data is handled with the highest standards of confidentiality and process rigour.",
  },
  {
    icon: "boxicons:factory",
    title: "Specialized UPI & Fintech Expertise",
    description:
      "Deep expertise in UPI, digital payments, and fintech security - understanding NPCI architecture, PSP integrations, and real-world payment attack patterns.",
  },
  {
    icon: "icon-park-outline:target-one",
    title: "Integrated Compliance + Offensive Security",
    description:
      "We combine governance and compliance review with real-world attack simulation - delivering both regulatory compliance and genuine security improvement.",
  },
];

const rightColumnItems = [
  {
    icon: "heroicons-outline:support",
    title: "End-to-End Support",
    description:
      "From gap assessment and remediation guidance to final audit report and compliance certification - we manage the entire CERT-In UPI compliance process for your organization.",
  },
  {
    icon: "boxicons:check-shield",
    title: "Technical Depth",
    description:
      "Our auditors are hands-on security professionals. VAPT, API security testing, mobile application security, and cloud security are core competencies - not outsourced functions.",
  },
  {
    icon: "bi:lightning-charge",
    title: "Scalable for All Sizes",
    description:
      "Whether you are a large bank or a fintech startup launching your first UPI product, our audit approach is customized to your platform size, architecture, and regulatory obligations.",
  },
  {
    icon: "iconmind:identity-outline-regular",
    title: "Proven Track Record",
    description:
      "A demonstrated track record in cybersecurity and compliance audits for digital payment organizations across India - with a dedicated team of certified security professionals.",
  },
];

const upiFaqs = [
  {
    question: "What is a CERT-In UPI Audit?",
    answer:
      "A CERT-In UPI Audit is a comprehensive security and compliance assessment to ensure your UPI systems meet CERT-In, RBI, and NPCI requirements. It covers application security, API testing, infrastructure security, identity and access management, data protection, transaction security, fraud prevention, and incident response readiness.",
  },
  {
    question: "Who needs a CERT-In UPI audit?",
    answer:
      "Banks, fintech companies, Payment Service Providers (PSPs), Third-Party Application Providers (TPAPs), payment aggregators, wallet providers, neo-banks, and any organization involved in UPI transactions or integrations needs to comply with CERT-In guidelines and should undergo a UPI security audit.",
  },
  {
    question: "Is CERT-In compliance mandatory for UPI platforms in India?",
    answer:
      "Yes. CERT-In guidelines are mandatory for organizations handling critical digital infrastructure and financial transactions in India. Non-compliance can result in penalties, forced audits, security risks, and reputational damage. RBI and NPCI also have their own security requirements that UPI ecosystem participants must meet.",
  },
  {
    question: "How often should we conduct the UPI security audit?",
    answer:
      "Typically once a year or after major system upgrades, new feature launches, or regulatory changes. CERT-In mandates periodic security assessments for organizations handling critical digital payment infrastructure. Early and regular audits help you identify and fix issues before they are exploited.",
  },
  {
    question: "What is included in the CERT-In UPI audit?",
    answer:
      "The audit covers UPI application security (Android & iOS), API and integration security, infrastructure and network security, data protection and encryption, identity and access management, transaction security and fraud prevention, logging and monitoring, incident response readiness, and cloud security assessment.",
  },
  {
    question: "Do you perform VAPT as part of the UPI audit?",
    answer:
      "Yes. ISECURION includes comprehensive VAPT covering UPI applications, APIs, and infrastructure as part of every CERT-In UPI compliance audit. Our VAPT covers OWASP Top 10, OWASP Mobile Top 10, API security testing, and network penetration testing specific to payment environments.",
  },
  {
    question: "Will you help fix the issues found during the audit?",
    answer:
      "Yes. ISECURION provides detailed, actionable remediation guidance for all identified findings. Our team works alongside your developers and IT staff to explain vulnerabilities, recommend fixes, and validate that remediation has been correctly implemented before the final compliance report is issued.",
  },
  {
    question: "How long does the UPI compliance audit take?",
    answer:
      "Usually 2 to 6 weeks depending on the complexity of your UPI platform, number of applications and APIs in scope, and infrastructure size. A fintech startup with a single UPI app typically requires 2–3 weeks; a large bank or PSP with complex multi-system integration may require 4–6 weeks. We provide a scoping estimate after the initial consultation.",
  },
  {
    question: "Do you support cloud environments in the UPI audit?",
    answer:
      "Yes. ISECURION audits UPI and payment workloads hosted on AWS, Azure, GCP, and hybrid cloud infrastructure. Cloud security assessment is a core part of our UPI compliance audit scope.",
  },
  {
    question: "Do you test mobile UPI applications?",
    answer:
      "Yes. ISECURION performs comprehensive Android and iOS security testing for UPI mobile applications, including static analysis, dynamic analysis, reverse engineering, runtime security testing, and OWASP Mobile Top 10 validation. We also assess UPI deep link security, PIN handling, and inter-app communication security.",
  },
  {
    question: "Is data confidentiality maintained during the audit?",
    answer:
      "Yes. ISECURION follows strict NDA, secure access controls, and data handling practices. As an ISO 27001:2022 certified organization, we have formal information security management processes governing how client data is handled, stored, and destroyed after the engagement.",
  },
  {
    question: "Can fintech startups opt for this UPI compliance audit?",
    answer:
      "Absolutely. ISECURION offers scalable UPI compliance audit solutions designed for fintech startups at every stage of growth. Whether you are launching your first UPI product or scaling an existing platform, we tailor the audit scope and deliverables to your current architecture and compliance needs.",
  },
  {
    question: "What happens if we fail compliance during the audit?",
    answer:
      "Non-compliance findings are treated as an opportunity for improvement. ISECURION provides a prioritized remediation roadmap and re-validation support to help you close all gaps. Our goal is to bring your organization to full compliance - not just to document failures. We provide remediation guidance and re-test to confirm closure before the final compliance certificate is issued.",
  },
  {
    question: "Does the UPI audit help prevent fraud?",
    answer:
      "Yes. A key component of the CERT-In UPI audit is transaction security and fraud prevention assessment. We evaluate your fraud detection rules, anomaly monitoring, anti-phishing controls, and transaction validation mechanisms - strengthening your ability to detect and prevent real-time payment fraud.",
  },
  {
    question: "How can we get started with ISECURION's UPI compliance audit?",
    answer: (
      <>
        Contact us today to schedule a free consultation and audit readiness
        assessment. Reach us at{" "}
        <a href="tel:+918861201570" className="text-[#0F66EA] hover:underline">
          +91-88612 01570
        </a>{" "}
        (Bangalore),{" "}
        <a href="tel:+919830554255" className="text-[#0F66EA] hover:underline">
          +91-98305 54255
        </a>{" "}
        (Kolkata), or{" "}
        <a
          href="mailto:info@isecurion.com"
          className="text-[#0F66EA] hover:underline"
        >
          info@isecurion.com
        </a>
        . You can also fill out the enquiry form on this page and our team will
        respond within 24 hours.
      </>
    ),
  },
];

const differentiatorColumns = [leftColumnItems, rightColumnItems];

function CertInUpiComplianceAudit() {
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
      const response = await certInUpiComplianceAudit({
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
      <section className="relative w-full py-14 sm:py-16 overflow-hidden bg-[#000000]">
        <div className="absolute w-[500px] h-[500px] rounded-full blur-[150px] bg-[#7D70F075]"></div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row items-start gap-10">
          <div className="flex-1 space-y-4 text-center lg:text-left">
            <p
              className="text-sm sm:text-base font-semibold uppercase text-[#7D70F0] sectionheading animate-hero-reveal"
              style={{ animationDelay: "150ms" }}
            >
              CERT-In Compliance • RBI Guidelines • NPCI Security Standards
            </p>
            <h1
              className="text-[#FFFFFF] animate-hero-reveal"
              style={{ animationDelay: "300ms" }}
            >
              CERT-In Audit for UPI Information Security Compliance Services in
              India
            </h1>
            <p
              className="text-base sm:text-lg font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] animate-hero-reveal"
              style={{ animationDelay: "450ms" }}
            >
              ISECURION offers comprehensive CERT-In Audit for UPI Information
              Security Compliance - helping banks, fintech companies, PSPs, and
              payment platforms meet CERT-In guidelines, RBI regulations, and
              NPCI security standards. Our audit framework evaluates your UPI
              applications, APIs, infrastructure, transaction systems, and data
              protection mechanisms for security, compliance, and cyber
              resilience.
            </p>
            <ul
              className="space-y-1 animate-hero-reveal mx-auto w-fit lg:w-full"
              style={{ animationDelay: "500ms" }}
            >
              {upiauditCompliance.map((item, index) => (
                <li
                  key={index}
                  className="text-sm font-normal flex items-center gap-3 text-[#D1D1D1]"
                >
                  <span className="w-[5px] h-[5px] inline-flex bg-[#7D70F0]"></span>{" "}
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="tel:+919830554255"
              style={{ animationDelay: "550ms" }}
              className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-white text-[15px] font-medium animate-hero-reveal border border-[#FFFFFF29]"
            >
              Talk to Us
            </Link>
          </div>
          <div className="w-full lg:flex-1 px-7 py-6 rounded-3xl bg-[#202123]">
            <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
              Request UPI Compliance Audit Consultation
            </h3>
            <p className="mt-3 text-sm sm:text-base font-medium  text-[#D9D9D9]">
              Get a customized quote for your UPI platform. We respond within 24
              hrs.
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
              <div className="w-full flex flex-col sm:flex-row gap-4">
                {/* Phone Number */}
                <div className="flex flex-1 min-w-0 flex-col gap-1.5">
                  <label
                    htmlFor="phoneNumber"
                    className="text-sm text-[#FEFEFE]"
                  >
                    Phone / WhatsApp number{" "}
                    <span className="text-[#E42F23]">*</span>
                  </label>

                  <input
                    id="phoneNumber"
                    type="tel"
                    placeholder="+91..."
                    {...register("phoneNumber", {
                      required: "Phone Number is required",
                      pattern: {
                        value: /^[0-9]+$/,
                        message: "Only numbers are allowed",
                      },
                    })}
                    className={`w-full text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border ${
                      errors.phoneNumber ? "border-red-500" : "border-[#262D3D]"
                    }`}
                  />

                  {errors.phoneNumber && (
                    <p className="text-xs font-normal text-red-500">
                      {errors.phoneNumber.message}
                    </p>
                  )}
                </div>

                {/* Organization Type */}
                <div className="flex flex-1 min-w-0 flex-col gap-1.5">
                  <label
                    htmlFor="organizationType"
                    className="text-sm font-medium text-[#FEFEFE]"
                  >
                    Organization Type <span className="text-[#E42F23]">*</span>
                  </label>

                  <select
                    id="organizationType"
                    {...register("organizationType", {
                      required: "Please select Organization Type",
                    })}
                    className={`w-full text-[13px] font-normal text-white px-3 py-3 rounded-[10px] outline-none bg-[#0A0303] ${
                      errors.organizationType
                        ? "border border-red-500"
                        : "border border-[#262D3D]"
                    }`}
                  >
                    <option value="">Select Organization Type</option>
                    <option value="Bank / Financial Institution">
                      Bank / Financial Institution
                    </option>
                    <option value="Payment Service Provider (PSP)">
                      Payment Service Provider (PSP)
                    </option>
                    <option value="Fintech Startup">Fintech Startup</option>
                    <option value="Third-Party Application Provider (TPAP)">
                      Third-Party Application Provider (TPAP)
                    </option>
                    <option value="Payment Aggregator / Gateway">
                      Payment Aggregator / Gateway
                    </option>
                    <option value="Wallet Provider / Neo-bank">
                      Wallet Provider / Neo-bank
                    </option>
                    <option value="Technology / API Provider">
                      Technology / API Provider
                    </option>
                    <option value="other">Other</option>
                  </select>

                  {errors.organizationType && (
                    <p className="text-xs font-normal text-[#E42F23]">
                      {errors.organizationType.message}
                    </p>
                  )}
                </div>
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
                {loading ? "Requesting...." : "Get My UPI Audit Quote "} {""}
                <span className="ml-1.5 text-[18px] leading-none">
                  <Icon icon="mdi:arrow-right" />
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Why UPI Security Compliance Matters  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-10 justify-between">
          {/* left  */}
          <div className="w-full lg:w-[50%] ">
            <LeftAnimation>
              <div className="space-y-4 text-center lg:text-left">
                <p className="text-sm sm:text-base font-semibold uppercase text-[#7D70F0] sectionheading">
                  Why UPI Security Compliance Matters
                </p>
                <h2 className="text-[#FEFEFE]">
                  Securing India's Real-Time Payment Backbone
                </h2>
                <p className="sectionDescription text-[#D1D1D1]">
                  India's UPI ecosystem processes billions of transactions
                  annually, making it one of the world's largest real-time
                  payment networks. With this scale comes significant cyber risk
                  - UPI platforms are prime targets for phishing, account
                  takeover, API abuse, transaction manipulation, and data
                  breaches. Ensuring robust information security, regulatory
                  compliance, and cyber resilience is no longer optional - it is
                  mandatory.
                </p>
                <p className="sectionDescription text-[#D1D1D1]">
                  ISECURION's{" "}
                  <span className="font-semibold text-[#FFFFFF]">
                    CERT-In Audit for UPI Information Security Compliance
                  </span>
                  is designed to help banks, fintech companies, and payment
                  service providers meet CERT-In guidelines, RBI regulations,
                  and NPCI security standards. Our comprehensive audit framework
                  evaluates your UPI applications, APIs, infrastructure,
                  transaction systems, and data protection mechanisms to ensure
                  they are secure, compliant, and resilient.
                </p>
              </div>
            </LeftAnimation>
          </div>
          {/* right  */}
          <div className="w-full lg:w-[40%]">
            <p className="text-sm sm:text-base font-semibold uppercase text-[#7D70F0] sectionheading">
              Why CERT-In UPI Compliance Is Critical
            </p>
            <div className="mt-8 space-y-4">
              {paymentSecurityItems.map((item, index) => (
                <AnimatedCard
                  delay={index * 0.15}
                  key={index}
                  className="flex gap-4"
                >
                  <div className="w-[48px] h-[48px] rounded-xl shrink-0 flex items-center justify-center  bg-[#8D8D8D57]">
                    <Icon
                      icon={item.icon}
                      className="text-2xl text-[#FFFFFF]"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-sm  sm:text-[17px] font-medium text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <p className="text-[13px] font-normal text-[#D1D1D1]">
                      {item.description}
                    </p>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE HELP  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold text-[#7D70F0]">
                WHO WE HELP
              </p>
              <h2 className="text-[#FFFFFF]">
                Built for the UPI Payment Ecosystem
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION supports a wide range of stakeholders across the UPI
                ecosystem - from large banks to emerging fintech startups.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7">
            {upiIndustryCards.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                className="relative rounded-lg px-5 py-3 space-y-3 bg-[#66666614]"
              >
                <div className="absolute left-0 w-[2px] h-[24px] bg-[#7D70F0] rounded-tr-2xl rounded-br-2xl"></div>
                <div className="flex justify-between">
                  <h3 className="text-base sm:text-lg font-medium max-w-[250px] text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <span>
                    <Icon
                      icon={item.icon}
                      className="text-2xl text-[#7D70F0]"
                    />
                  </span>
                </div>
                <p className="text-sm font-normal leading-[23px] text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <p className="mt-8 sectionDescription text-center lg:text-left text-[#D1D1D1]">
              Whether you are{" "}
              <span className="text-[#FFFFFF]">
                launching a new UPI platform
              </span>{" "}
              or <span className="text-[#FFFFFF]">scaling an existing one</span>
              , our audit services are tailored to your architecture, risk
              profile, and regulatory obligations.
            </p>
          </Animation>
        </div>
      </section>
      {/* Audit Coverage  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold uppercase text-[#7D70F0] sectionheading">
                Audit Coverage
              </p>
              <h2 className="text-[#FFFFFF]">
                Scope of Our CERT-In UPI Compliance Audit
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                End-to-end security and compliance coverage across all critical
                UPI domains - aligned with CERT-In, RBI, and NPCI requirements.
              </p>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-5">
            {upiSecurityCards.map((item, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={index}
                className="p-5 rounded-lg space-y-4 bg-[#0E1623] border border-[#18242F]"
              >
                <div className="flex justify-between ">
                  <h3 className="text-sm sm:text-[17px] font-medium max-w-[240px] text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <div className="w-[48px] w-[48px] flex items-center justify-center p-4  shrink-0 rounded-lg bg-[#182331]">
                    <Icon icon={item.icon} className="text-[#7D70F0]" />
                  </div>
                </div>
                <p className="text-sm font-normal leading-[25px] text-[#D1D1D1]">
                  {item.description}
                </p>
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

              <h2 className="text-[#FFFFFF]">CERT-In UPI Audit Methodology</h2>

              <p className="mx-auto mt-3 max-w-4xl sectionDescription text-[#D1D1D1] ">
                A structured, audit-ready methodology aligned with CERT-In and
                industry best practices - delivering compliance you can submit
                and security you can rely on.
              </p>
            </div>
          </Animation>

          {/* Timeline */}
          <div className="relative mx-auto mt-10 max-w-5xl sm:mt-12 lg:mt-14">
            {/* Center line on tablet/desktop; left-side line on mobile */}
            <div className="absolute bottom-5 left-[14px] top-1 w-px bg-gradient-to-b from-[#7D70F0] to-[#263028] sm:left-1/2 sm:-translate-x-1/2" />

            <div className="relative space-y-8 sm:space-y-8 lg:space-y-9">
              {ourApproach.map((item, index) => (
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

      {/* What You Receive  */}

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row justify-between gap-10">
          <div className="w-full lg:w-[40%]">
            <LeftAnimation>
              <div className="space-y-4 text-center lg:text-left">
                <p className="text-sm sm:text-base font-semibold uppercase text-[#7D70F0] sectionheading">
                  What You Receive
                </p>

                <h2 className="text-[#FFFFFF]">
                  Complete UPI Audit Deliverables
                </h2>
                <p className="sectionDescription text-[#D1D1D1]">
                  Comprehensive, regulator-ready documentation - everything your
                  organization needs for CERT-In compliance submission and
                  internal governance.
                </p>
              </div>
            </LeftAnimation>
          </div>
          <div className="w-full space-y-4 pl-5 sm:pl-10 border-l border-[#B1B1B114] lg:w-[50%]">
            {whatYouRecieve.map((item, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={index}
                className="flex items-start gap-4"
              >
                <span className="text-sm font-semibold text-[#7D70F0]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                    {item.heading}
                  </h3>
                  <p className="text-sm sm:text-base font-normal leading-[25px] text-[#D1D1D1]">
                    {item.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          {/* heading section  */}
          <Animation>
            <div className="flex flex-col lg:flex-row justify-between gap-10">
              {/* left  */}
              <div className="space-y-4 w-full text-center lg:text-left lg:w-[45%]">
                <p className="text-sm sm:text-base font-semibold text-[#7D70F0] sectionheading">
                  SECURITY FOCUS AREAS
                </p>
                <h2 className="text-[#FEFEFE]">
                  Key Security Areas We Strengthen
                </h2>
              </div>
              {/* right  */}
              <div className="w-full lg:w-[35%] text-center lg:text-left">
                <p className="sectionDescription text-[#D1D1D1]">
                  Comprehensive security improvements across all critical
                  components of your UPI platform.
                </p>
              </div>
            </div>
          </Animation>
          <div className="mt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ">
              {upiBenefitItems.map((item, index) => (
                <AnimatedCard key={item.title} delay={index * 0.15}>
                  <div className="h-full border-l border-[#0F66EA29] px-6 lg:px-5 mt-10">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-lg ${item.iconBg}`}
                    >
                      <Icon icon={item.icon} className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="mt-8 max-w-[240px] text-base sm:text-lg font-medium text-[#F5F0E8] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-[260px] text-sm text-[#D1D1D1D6] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold  text-[#7D70F0] uppercase sectionheading">
                Our Differentiators
              </p>
              <h2 className="lg:max-w-3xl text-white">
                Why Choose ISECURION for CERT-In UPI Compliance Audit
              </h2>
              <p className="sectionDescription text-[#D1D1D1] ">
                Banks, fintech companies, and payment platforms across India
                trust ISECURION for UPI security and compliance.
              </p>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {differentiatorColumns.map((column, index) => (
              <AnimatedCard key={column[0].title} delay={index * 0.15}>
                <div className="h-full rounded-lg border border-[#18242F] bg-[#0E1623] p-6 sm:p-8 flex flex-col gap-6">
                  {column.map((item) => (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#182331]">
                        <Icon
                          icon={item.icon}
                          className="h-5 w-5 text-[#D1D1D1]"
                        />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs font-normal text-[#D1D1D1] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        title={
          <>
            Frequently Asked Questions -
            <br className="hidden sm:block" />
            UPI Compliance Audit
          </>
        }
        description="Common questions from banks, fintech companies, and payment platforms about CERT-In UPI compliance audits."
        faqs={upiFaqs}
      />

      <InsightCTA
        heading="Ready to Secure Your UPI Platform?"
        paragraph="Partner with ISECURION - CERT-In empanelled, ISO 27001:2022 certified - for a UPI compliance audit that is comprehensive, regulator-ready, and genuinely security-improving."
        buttons={[
          {
            href: "/company/contact",
            content: (
              <>
                Schedule My UPI Audit
                <Icon icon="ep:right" width={20} aria-hidden="true" />
              </>
            ),
          },
          {
            href: "tel:+918861201570",
            content: (
              <>
                <Icon icon="bxs:phone-call" width={20} aria-hidden="true" />
                Call India (Bangalore): +91-8861201570
              </>
            ),
            className:
              "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
          },
          {
            href: "tel:+919830554255",
            content: (
              <>
                <Icon icon="bxs:phone-call" width={20} aria-hidden="true" />
                Call India (Kolkata): +91-9830554255
              </>
            ),
            className:
              "flex cursor-pointer items-center justify-center  rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
          },
        ]}
      />
    </div>
  );
}

export default CertInUpiComplianceAudit;
