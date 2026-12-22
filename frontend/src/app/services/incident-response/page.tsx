"use client";
import React, { useRef, useState } from "react";
import {
  AnimatedCard,
  Animation,
  LeftAnimation,
} from "../../../components/ui/Animation";
import { Icon } from "@iconify/react";
import FAQSection from "../../../components/sections/FAQSection";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useFormRedirect } from "../../../lib/formRedirect";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { incidentResponse } from "../../../services/api/contact";
interface ContactFormData {
  email: string;
  companyname: string;
  incidentType: string;
  consent: boolean;
  turnstileToken: string;
}

const devsecopsServices = [
  "Ransomware Response",
  "Cloud Breach Forensics",
  "BEC Investigation",
  "Regulatory-Ready Reports",
];

const breaches = [
  {
    heading: "Modern Attack Vectors",
    description:
      "Today's breaches involve ransomware with data exfiltration, business email compromise targeting finance teams, cloud misconfigurations, stolen credentials, lateral movement across hybrid environments, and persistence mechanisms that evade detection for extended periods.",
  },
  {
    heading: "Business Critical Response",
    description:
      "Without professional Incident Response, organizations face extended attacker dwell time, incomplete breach understanding, loss of forensic evidence, increased ransomware impact, regulatory penalties, reputational damage, and inability to meet breach notification timelines.",
  },
];

const industries = [
  {
    title: "Enterprises & Corporates",
    icon: "boxicons:enterprise",
    description:
      "Large organizations facing complex hybrid, cloud, and identity-based breaches requiring comprehensive forensic investigation and recovery guidance.",
  },
  {
    title: "NBFCs & Financial Institutions",
    icon: "boxicons:bank",
    description:
      "Incident Response aligned with RBI, SEBI, PCI DSS requirements, including fraud investigations, BEC response, and regulatory breach notification support.",
  },
  {
    title: "Healthcare & Life Sciences",
    icon: "boxicons:hospital",
    description:
      "Breach investigations involving PHI, PII, and critical patient systems with support for regulatory notification requirements and HIPAA compliance.",
  },
  {
    title: "SaaS & Cloud Companies",
    icon: "akar-icons:cloud-upload",
    description:
      "Cloud-native incident response, DevOps environment forensics, identity and API-driven investigations, and SaaS security incident analysis.",
  },
  {
    title: "Manufacturing & Industrial",
    icon: "boxicons:enterprise",
    description:
      "Response to incidents impacting operational technology, industrial control systems, production environments, and supply chain breaches.",
  },
  {
    title: "Legal, Risk & Compliance Teams",
    icon: "hugeicons:legal-01",
    description:
      "Forensic investigations designed for audit, litigation support, cyber insurance claims, regulatory scrutiny, and legal defensibility requirements.",
  },
];

const businessCritical = [
  {
    title: "Without Professional IR",
    icon: "at-icons:cross-in-circle",
    iconColor: "text-[#EF4444]",
    list: [
      "Extended attacker dwell time",
      "Incomplete or inaccurate breach understanding",
      "Loss of forensic evidence",
      "Increased ransomware and fraud impact",
      "Regulatory penalties and reputational damage",
      "Failed breach notification timelines",
    ],
  },
  {
    title: "With Expert IR Capability",
    icon: "mdi:check-circle",
    iconColor: "text-[#10B981]",
    list: [
      "Reduced incident impact and downtime",
      "Preserved forensic evidence for legal defensibility",
      "Met breach notification timelines",
      "Safe restoration of business operations",
      "Prevention of repeat attacks",
      "Regulatory compliance and audit readiness",
    ],
  },
];

const services = [
  {
    title: "Incident Validation & Breach Confirmation",
    icon: "mdi:text-box-search-outline",
    description:
      "Verification of alerts or suspicious activity and determination of true compromise versus false positives through rapid triage and initial assessment.",
  },
  {
    title: "Breach Scoping & Impact Assessment",
    icon: "mdi:chart-line",
    description:
      "Identification of affected systems, users, and identities with comprehensive assessment of data exposure and business impact analysis.",
  },
  {
    title: "Digital Forensics",
    icon: "mdi:fingerprint",
    description:
      "Endpoint forensics, email and collaboration platform analysis, identity and access log review, cloud and SaaS investigations, and network traffic analysis.",
  },
  {
    title: "Threat & Malware Analysis",
    icon: "mdi:bug-outline",
    description:
      "Ransomware and malware identification, fileless and memory-resident attack detection, persistence mechanism analysis, and backdoor discovery.",
  },
  {
    title: "Containment, Eradication & Recovery",
    icon: "mdi:shield-check-outline",
    description:
      "Isolation of compromised assets, removal of attacker persistence, secure system restoration guidance, and prevention of reinfection.",
  },
  {
    title: "Compliance & Regulatory Support",
    icon: "mdi:file-chart-outline",
    description:
      "Audit-ready documentation, breach notification support, evidence preservation for legal review, and regulatory reporting assistance.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Identification & Scoping",
    description:
      "Rapidly confirm incident, identify attack vectors, and define scope of compromise across systems, users, and data.",
  },
  {
    number: "02",
    title: "Containment",
    description:
      "Immediate actions to limit attacker activity while preserving forensic evidence critical for investigation and compliance.",
  },
  {
    number: "03",
    title: "Investigation & Analysis",
    description:
      "Deep forensic analysis to reconstruct attack timeline, identify root causes, and understand attacker behavior and objectives.",
  },
  {
    number: "04",
    title: "Eradication & Recovery",
    description:
      "Complete attacker removal, security gap remediation, and controlled secure system restoration to prevent reoccurrence.",
  },
  {
    number: "05",
    title: "Post-Incident Review",
    description:
      "Lessons learned documentation, security improvement recommendations, and compliance documentation delivery.",
  },
];
const whatYouRecieve = [
  {
    heading: "Executive Incident Summary",
    description:
      "Board-ready overview with business impact, risk assessment, and strategic recommendations.",
  },
  {
    heading: "Detailed DFIR Investigation Report",
    description:
      "Technical findings, forensic evidence, proof of compromise, and detailed analysis documentation.",
  },
  {
    heading: "Attack Timeline & Kill Chain",
    description:
      "Chronological reconstruction of attacker activities mapped to MITRE ATT&CK framework and kill chain stages.",
  },
  {
    heading: "Impact Assessment",
    description:
      "Comprehensive analysis of affected systems, compromised user accounts, and data exposure with business impact.",
  },
  {
    heading: "Indicators of Compromise",
    description:
      "IoCs including file hashes, IP addresses, domains, email addresses, and detection signatures for defensive measures.",
  },
  {
    heading: "Root Cause Analysis",
    description:
      "Identification of security gaps, misconfigurations, and vulnerabilities that enabled the breach.",
  },
  {
    heading: "Compliance Documentation",
    description:
      "Audit-ready documentation for regulators, breach notification templates, and evidence preservation records.",
  },
  {
    heading: "Remediation Roadmap",
    description:
      "Prioritized security improvement recommendations with implementation guidance and risk-based prioritization.",
  },
];

const serviceVectors = [
  {
    title: "Ransomware Incident Response",
    icon: "bx:lock",
    description:
      "Comprehensive ransomware response including containment, forensic analysis, data exfiltration assessment, ransom negotiation guidance, and secure recovery procedures.",
  },
  {
    title: "Business Email Compromise Response",
    icon: "boxicons:mail-open",
    description:
      "Specialized investigations into email and identity compromise, financial fraud tracing, attacker communications analysis, and regulatory-ready impact reporting.",
  },
  {
    title: "Restoration & Recovery Support",
    icon: "fe:loop",
    description:
      "Secure restoration of systems, backup validation, post-incident hardening to prevent reinfection, and business continuity guidance.",
  },
];

const whyIsecurion = [
  {
    icon: "fa7-regular:handshake-simple",
    iconBg: "bg-[#0F66EA]",
    title: "SOC-Independent Engagement",
    description:
      "Ad-hoc Incident Response without requiring long-term SOC or MDR contracts, enabling immediate expert assistance.",
  },
  {
    icon: "iconmind:security-champion-outline-bold",
    iconBg: "bg-[#C8912A]",
    title: "Senior DFIR Consultants",
    description:
      "Investigations led by experienced digital forensics and incident response professionals with proven expertise.",
  },
  {
    icon: "akar-icons:cloud-upload",
    iconBg: "bg-[#7D70F0]",
    title: "Cloud & Identity Expertise",
    description:
      "Strong expertise in email, identity, and cloud breaches across AWS, Azure, GCP, Microsoft 365, and Google Workspace.",
  },
  {
    icon: "coolicons:agent-round",
    iconBg: "bg-[#7D70F0]",
    title: "AI-Assisted Forensics",
    description:
      "AI-assisted forensic analysis for faster insights, pattern recognition, and comprehensive threat intelligence correlation.",
  },
  {
    icon: "bx:lock",
    iconBg: "bg-[#0F66EA]",
    title: "Regulatory-Ready Reporting",
    description:
      "Audit-ready documentation designed for RBI, SEBI, GDPR, and other regulatory compliance requirements.",
  },
  {
    icon: "struq:goal-draw",
    iconBg: "bg-[#C8912A]",
    title: "Business-Focused Approach",
    description:
      "Outcome-driven methodology balancing forensic rigor with business continuity and operational recovery priorities.",
  },
  {
    icon: "boxicons:medal-star-alt",
    iconBg: "bg-[#7D70F0]",
    title: "ISO 27001 Certified",
    description:
      "ISO 27001:2022 aligned organization with robust information security management practices and CERT-In empanelment.",
  },
  {
    icon: "fa7-regular:handshake-simple",
    iconBg: "bg-[#7D70F0]",
    title: "Trusted Partner",
    description:
      "Acting as a trusted partner during your most critical security incidents with confidentiality and professionalism.",
  },
];

const faqs = [
  {
    question: "What are Incident Response services in cybersecurity?",
    answer:
      "Incident Response services are structured activities designed to identify, contain, investigate, and recover from cybersecurity incidents such as data breaches, ransomware attacks, and business email compromise. At ISECURION, Incident Response includes digital forensics, breach assessment, root cause analysis, and remediation guidance to minimize operational, financial, and regulatory impact.",
  },
  {
    question: "How is Incident Response different from SOC or MDR?",
    answer:
      "SOC and MDR services focus on continuous monitoring, alerting, and threat detection, while Incident Response is a forensic-led, investigative engagement initiated after a suspected or confirmed breach. ISECURION's Incident Response services are SOC-independent and ad-hoc, delivering deep breach analysis, evidence preservation, and regulatory-ready reporting, not just alerts.",
  },
  {
    question: "Do you provide ad-hoc Incident Response services?",
    answer:
      "Yes. ISECURION provides ad-hoc, on-demand Incident Response services without requiring a long-term SOC or MDR contract. Organizations can engage us immediately during an active incident or when they suspect compromise and need expert forensic investigation.",
  },
  {
    question: "Can you handle ransomware and BEC incidents?",
    answer:
      "Yes. ISECURION specializes in responding to ransomware attacks and Business Email Compromise (BEC) incidents. Our services include containment, forensic investigation, impact assessment, attacker activity analysis, and recovery guidance to prevent reinfection and financial loss.",
  },
  {
    question: "Do you investigate cloud and identity breaches?",
    answer:
      "Yes. ISECURION conducts Incident Response investigations across cloud platforms (AWS, Azure, GCP), SaaS environments (Microsoft 365, Google Workspace), and identity systems. We analyze access logs, authentication events, and configurations to identify compromise and attacker behavior.",
  },
  {
    question: "Are your reports suitable for regulators and auditors?",
    answer:
      "Yes. All ISECURION Incident Response deliverables are audit-ready and defensible, designed for regulators, auditors, cyber insurance providers, and legal teams. Our reports clearly document breach scope, root cause, impact, and remediation actions.",
  },
  {
    question: "How quickly can ISECURION respond to an incident?",
    answer:
      "ISECURION supports rapid engagement for active or suspected incidents. Our initial response focuses on incident validation, compromise scoping, and containment guidance to limit further damage while preserving forensic evidence.",
  },
  {
    question: "Will Incident Response disrupt business operations?",
    answer:
      "We follow a minimally invasive, forensic-safe approach wherever possible. ISECURION balances investigation requirements with business continuity, ensuring response activities do not cause unnecessary disruption.",
  },
  {
    question: "Is Incident Response a one-time engagement?",
    answer:
      "Incident Response can be engaged as a one-time, ad-hoc service for a specific incident or as part of a retained Incident Response arrangement for ongoing readiness and faster response.",
  },
  {
    question: "How do we engage ISECURION during a cyber incident?",
    answer:
      "Organizations can contact ISECURION immediately to initiate Incident Response services. Our team will quickly assess the situation, define scope, and begin response activities to contain and investigate the incident.",
  },
];

function IncidentResponse() {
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
      const response = await incidentResponse({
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
      <section className="relative w-full py-14 flex items-center justify-center overflow-hidden bg-[#000000]">
        <div className="absolute left-40 w-[650px] h-[650px] rounded-full blur-[200px] z-10 pointer-events-none bg-[#C8912A30]"></div>
        <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-10">
          {/* left  */}
          <div className="w-full lg:flex-1 space-y-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <p
              className="text-sm sm:text-base font-semibold uppercase sectionheading text-[#C8912A] animate-hero-reveal"
              style={{ animationDelay: "150ms" }}
            >
              Incident Response - DFIR - Breach Investigation
            </p>
            <h1
              className="text-[#FFFFFF] animate-hero-reveal"
              style={{ animationDelay: "300ms" }}
            >
              Incident Response & Digital Forensics Services
            </h1>
            <p
              className="text-sm sm:text-[17px] font-medium leading-[26px] text-[#D1D1D1] animate-hero-reveal"
              style={{ animationDelay: "450ms" }}
            >
              ISECURION delivers comprehensive Incident Response and Digital
              Forensics & Incident Response (DFIR) services for ransomware
              attacks, business email compromise, data breaches, and cloud
              intrusions. Rapid scoping, forensic accuracy, and regulatory-ready
              outcomes.
            </p>

            <div>
              <ul
                className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-2 animate-hero-reveal"
                style={{ animationDelay: "600ms" }}
              >
                {devsecopsServices.map((item, index) => (
                  <li
                    key={index}
                    className="text-sm font-normal flex items-center gap-2 text-[#D1D1D1]"
                  >
                    <span className=" w-[6px] h-[6px] bg-[#C8912A]"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* right  */}
          <div className="w-full lg:flex-1 rounded-3xl px-8 py-4 bg-[#202123]">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-[#FFFFFF]">
                Request Incident Response Quote
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#D9D9D9]">
                Share your incident details for a rapid response assessment.
              </p>
            </div>
            <form
              action=""
              onSubmit={handleSubmit(submit)}
              className="mt-5 space-y-5"
            >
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
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-full flex flex-col gap-2 ">
                  <label
                    htmlFor=""
                    className="text-sm font-normal  text-[#FEFEFE]"
                  >
                    Incident Type <span className="text-[#E42F23]">*</span>
                  </label>
                  <select
                    {...register("incidentType", {
                      required: "Select Incident type",
                    })}
                    className={`text-[13px] font-normal  px-3 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.12px] border-[#262D3D] ${errors.incidentType ? "border border-red-500" : ""}`}
                  >
                    <option value="">Select Incident Type</option>
                    <option value="Ransomware Attack">Ransomware Attack</option>
                    <option value="Business Email Compromise (BEC)">
                      Business Email Compromise (BEC)
                    </option>
                    <option value="Data Breach Investigation">
                      Data Breach Investigation
                    </option>
                    <option value="Cloud Security Incident">
                      Cloud Security Incident
                    </option>
                    <option value="Identity-Based Attack">
                      Identity-Based Attack
                    </option>
                    <option value="Suspected Compromise">
                      Suspected Compromise
                    </option>
                    <option value="Comprehensive DFIR Services">
                      Comprehensive DFIR Services
                    </option>
                  </select>
                  {errors.incidentType && (
                    <p className="text-xs font-normal text-red-500">
                      {errors.incidentType.message}
                    </p>
                  )}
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
              <div className="flex gap-3">
                <input
                  id="consent"
                  type="checkbox"
                  {...register("consent", {
                    required:
                      "Please accept the Terms of Use and Privacy Policy",
                  })}
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
                />
                <p className="text-xs font-medium leading-[22px] text-[#D1D1D1]">
                  By clicking submit below, you agree to our Terms of Use and
                  Privacy Policy. Additionally, you consent to allow ISECURION
                  Technology & Consulting Pvt. Ltd. to store and process the
                  personal information submitted above to provide you the
                  content requested.
                </p>
              </div>
              {errors.consent && (
                <p className="mt-1 text-[11px] text-[#EF5555]">
                  {errors.consent.message}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className={`mt-8 flex px-3 py-3 h-[51px] w-full items-center justify-center rounded-[7px] cursor-pointer border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
              >
                {loading ? "Requesting...." : "Get Immediate Response "} {""}
                <span className="ml-1.5 text-[18px] leading-none">
                  <Icon icon="mdi:arrow-right" />
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Incident Response Built for Modern Breaches  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="text-center lg:text-left space-y-4">
              <h2 className="lg:max-w-3xl text-[#FEFEFE]">
                Incident Response Built for Modern Breaches
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Modern cyber incidents are complex, multi-stage, and often
                remain undetected for months. Attackers exploit identities,
                email systems, cloud services, and misconfigurations, bypassing
                traditional perimeter defenses and signature-based detection.
                ISECURION's Incident Response Services are designed to rapidly
                determine whether a breach has occurred, identify how attackers
                gained access, assess impact, stop active threats, and support
                regulatory obligations.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-13">
            {breaches.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                className="space-y-3 p-4 "
              >
                <h3 className="text-base sm:text-lg lg:text-xl font-medium text-[#C8912A]">
                  {item.heading}
                </h3>
                <p className="text-sm sm:text-base font-normal leading-[26px] text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="space-y-3 mt-10">
              <h3 className="text-base sm:text-lg lg:text-xl font-medium text-[#C8912A]">
                Forensic Excellence
              </h3>
              <p className="sectionDescription text-[#D1D1D1]">
                Unlike SOC or MDR services focused on continuous monitoring,
                ISECURION provides on-demand, independent, and deep forensic
                breach investigations led by experienced DFIR professionals with
                audit-ready deliverables designed for regulatory scrutiny.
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
              <p className="text-sm sm:text-base font-semibold uppercase text-[#C8912A] sectionheading">
                Who We Help
              </p>
              <h2 className="lg:max-w-3xl text-[#FFFFFF]">
                Organizations Requiring Expert Incident Response
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION supports organizations operating in high-risk,
                regulated, and data-sensitive environments across industries.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-6">
            {industries.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                className="relative space-y-3 rounded-lg p-4 bg-[#66666614] border border-[#0B15301F]"
              >
                <div className="absolute left-0 w-[2px] h-[24px] rounded-tr-2xl rounded-br-2xl bg-[#C8912A]"></div>
                <div className="flex justify-between">
                  <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <span>
                    <Icon
                      icon={item.icon}
                      className="text-2xl text-[#C8912A]"
                    />
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] font-normal leading-[24px] text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Business Critical  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center">
              <p className="text-sm sm:text-base font-semibold uppercase sectionheading text-[#C8912A]">
                Business Critical
              </p>
              <h2 className="text-[#FFFFFF]">
                Why Incident Response Is Non-Negotiable
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Professional Incident Response is a business, legal, and
                regulatory necessity
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-10">
            {businessCritical.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                className={`p-4 rounded-xl ${index === 0 ? "border-t-2 border-[#EF4444]" : "border-t-2 border-[#10B981]"}`}
              >
                <div className="flex items-center gap-5">
                  <div className="w-[40px] h-[40px] flex items-center justify-center rounded-lg bg-[#FEF2F2]">
                    <Icon
                      icon={item.icon}
                      className={`text-2xl ${item.iconColor}`}
                    />
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-[#FFFFFF]">
                    {item.title}
                  </h3>
                </div>
                <div className="space-y-1 ml-10 mt-5">
                  {item.list.map((listitem, listindex) => (
                    <li
                      key={listindex}
                      className="text-sm font-normal text-[#D1D1D1]"
                    >
                      {listitem}
                    </li>
                  ))}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Scope of Work */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold uppercase sectionheading text-[#C8912A] ">
                Scope of Work
              </p>
              <h2 className="text-[#FFFFFF]">
                Comprehensive Incident Response & DFIR
              </h2>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-6">
            {services.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                className="p-5 space-y-3 rounded-lg bg-[#0E1623] border border-[#18242F]"
              >
                <div className="flex justify-between">
                  <h3 className="text-sm sm:text-[17px] font-medium max-w-[240px] text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <div className="w-[48px] h-[48px] flex items-center justify-center rounded-xl  bg-[#182331]">
                    <Icon
                      icon={item.icon}
                      className="text-2xl text-[#C8912A]"
                    />
                  </div>
                </div>
                <p className="text-sm font-normal leading-[24px] text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Lifecycle  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="text-center lg:text-left space-y-4">
              <p className="text-sm sm:text-base font-semibold sectionheading uppercase text-[#C8912A]">
                Engagement Lifecycle
              </p>
              <h2 className="text-[#FFFFFF]">
                Forensic-First & Evidence-Driven Approach
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION follows structured Incident Response methodology
                aligned with global DFIR best practices
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((item, index) => (
              <AnimatedCard key={item.number} delay={index * 0.15}>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium tracking-widest text-[#C8912A]">
                    {item.number}
                  </span>
                  {index < processSteps.length - 1 && (
                    <Icon
                      icon="mdi:arrow-right"
                      className="text-xl text-[#F5F0E8A1]"
                    />
                  )}
                </div>

                <h3 className="mt-4 text-sm sm:text-base  font-medium text-[#F5F0E8]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* What You Receive  */}
      <section className="w-full py-14 relative ">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row justify-between gap-10">
          <div className="w-full lg:w-[40%] lg:sticky lg:top-24 lg:self-start lg:h-fit">
            <LeftAnimation>
              <div className="space-y-4 text-center lg:text-left">
                <p className="text-sm sm:text-base font-semibold uppercase text-[#C8912A] sectionheading">
                  What You Receive
                </p>

                <h2 className="text-[#FFFFFF]">
                  Clear, Defensible & Actionable Reports
                </h2>
                <p className="sectionDescription text-[#D1D1D1]">
                  High-quality deliverables designed for executives, security
                  teams, auditors, and regulators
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
                <span className="text-sm font-semibold text-[#C8912A]">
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

      {/* Service Vectors  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold uppercase text-[#C8912A] sectionheading">
                Service Vectors
              </p>
              <h2 className="text-[#FFFFFF]">
                Specialized Incident Response Capabilities
              </h2>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-6">
            {serviceVectors.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                className="p-5 space-y-3 rounded-lg bg-[#0E1623] border border-[#18242F]"
              >
                <div className="flex justify-between">
                  <h3 className="text-sm sm:text-[17px] font-medium max-w-[240px] text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <div className="w-[48px] h-[48px] flex items-center justify-center rounded-xl  bg-[#182331]">
                    <Icon
                      icon={item.icon}
                      className="text-2xl text-[#C8912A]"
                    />
                  </div>
                </div>
                <p className="text-sm font-normal leading-[24px] text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why ISECURION  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold uppercase text-[#C8912A] sectionheading">
                Why ISECURION
              </p>
              <h2 className="text-[#FEFEFE]">What Sets ISECURION Apart</h2>
            </div>
          </Animation>
          <div className="mt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ">
              {whyIsecurion.map((item, index) => (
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

      <FAQSection
        title={
          <>
            Frequently Asked Questions -
            <br className="hidden sm:block" />
            Incident Response & Digital Forensics
          </>
        }
        description="Understand our approach to breach investigation, ransomware response, forensic analysis, evidence preservation and recovery."
        faqs={faqs}
      />

      <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-t-[42px] pt-10">
            <div className="relative z-10 space-y-5">
              <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                Rapid Response When Minutes Matter
              </h3>

              <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                Contact ISECURION immediately for expert-led Incident Response
                and Digital Forensics services. Our team is ready to help you
                contain, investigate, and recover from cyber incidents.
              </p>

              <div className="flex flex-col gap-4 py-3 sm:flex-row">
                <Link href="/company/contact">
                  <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                    Request Emergency Response
                    <span>
                      <Icon icon="ep:right" width={20} />{" "}
                    </span>
                  </button>
                </Link>
                <Link href="tel:+918861201570" target="_self">
                  <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg px-5 py-3 text-base font-medium text-white border border-[#FFFFFF29]  transition-all duration-200 ">
                    <span>
                      <Icon icon="andrsrxn:phone-incoming" width={20} />{" "}
                    </span>
                    Call India (Bangalore): +91- 8861201570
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

export default IncidentResponse;
