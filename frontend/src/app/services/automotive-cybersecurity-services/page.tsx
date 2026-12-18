"use client";
import { useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import { automotiveCybersecurityServices } from "../../../services/api/contact";
import {
  AnimatedCard,
  Animation,
  LeftAnimation,
  WordReveal,
} from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import Link from "next/link";

const serviceslist = [
  "ISO 21434 & AIS 189 Compliant",
  "TARA & CSMS Implementation",
  "AIS 190 / R156 SUMS Support",
  "TISAX Assessment Support",
  "Automotive Penetration Testing",
  "OEM, Supplier & EV Coverage",
];

interface ContactFormData {
  email: string;
  companyName: string;
  service: string;
  turnstileToken: string;
  consent: boolean;
}

const helpCards = [
  {
    title: "Automotive OEMs",
    icon: "boxicons:check-shield",
    description:
      "Vehicle manufacturers requiring full CSMS implementation, TARA, ISO 21434 compliance, and AIS 189 documentation for vehicle type approval in India and global markets.",
  },
  {
    title: "Tier-1 & Tier-2 Suppliers",
    icon: "boxicons:enterprise",
    description:
      "ECU, embedded systems, and vehicle software suppliers needing TISAX compliance, ISO 21434 cybersecurity engineering alignment, and supply chain security documentation for OEM contracts.",
  },
  {
    title: "Banks, NBFCs & FinTech Companies",
    icon: "boxicons:bank",
    description:
      "Meet regulatory cybersecurity requirements, support continuous monitoring and incident response, and deploy experienced L2/L3 professionals quickly for compliance initiatives.",
  },
  {
    title: "Startups & SaaS Companies",
    icon: "charm:rocket",
    description:
      "Access enterprise-grade cybersecurity talent, control costs during growth phases, and build security maturity without full-time hires or long-term commitments.",
  },
  {
    title: "Organizations Scaling SOC Operations",
    icon: "at-icons:line-graph",
    description:
      "Rapidly expand SOC teams to meet 24/7 monitoring requirements, handle increased alert volumes, and support threat hunting and incident response capabilities.",
  },
  {
    title: "Audit & Compliance Programs",
    icon: "iconmind:compliance-outline-bold",
    description:
      "Deploy compliance-focused professionals for ISO 27001, SOC 2, RBI, SEBI, CERT-IN audits, and regulatory assessments without disrupting core operations.",
  },
];

const scopeCards = [
  {
    title: "L1 - Cybersecurity Analysts Entry / Junior Level",
    points: [
      "SIEM alert monitoring and analysis",
      "SOC ticket management and documentation",
      "Basic incident triage and classification",
      "Log review and baseline analysis",
      "Supporting vulnerability assessments",
    ],
  },
  {
    title: "L2 - Cybersecurity Engineers Intermediate Level",
    level: "Intermediate Level",
    points: [
      "Incident investigation and validation",
      "Threat analysis and correlation",
      "Security tool configuration (SIEM, EDR, SOAR)",
      "Vulnerability analysis and remediation guidance",
      "Coordination with IT, cloud, and DevOps teams",
    ],
  },
  {
    title: "L3 - Senior Security Specialists Expert Level",
    level: "Expert Level",
    points: [
      "Advanced incident response and threat hunting",
      "Penetration testing and red-team support",
      "Security architecture and design reviews",
      "Compliance audits (ISO 27001, SOC 2, NIST)",
      "Mentoring L1 and L2 teams",
    ],
  },
];

function AutomotiveCyberSecurityServices() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const { success, failure } = useFormRedirect();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const submit = async (data: ContactFormData) => {
    setLoading(true);
    try {
      if (!turnstileToken) {
        toast.error("Please complete CAPTCHA verification.");
        return;
      }
      const response = await automotiveCybersecurityServices({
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
      <section className="relative w-full py-14 bg-[#000000]">
        <div className="absolute w-[500px] h-[500px] blur-[100px] rounded-full bg-[#0FEADB3D]"></div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 flex gap-13">
          <div className="flex-1 space-y-4">
            <p className="text-sm sm:text-base font-semibold uppercase text-[#0FEADB] sectionheading">
              ISO 21434 · AIS 189 · AIS 190 · TISAX · R155 · R156
            </p>
            <h1 className="text-[#FFFFFF]">
              Automotive Cybersecurity Services
            </h1>
            <p className="text-sm sm:text-[17px] font-medium leading-[27px] text-[#D1D1D1]">
              ISECURION delivers end-to-end automotive cybersecurity consulting
              for vehicle manufacturers, Tier-1 suppliers, and EV companies
              across India. We implement Cybersecurity Management Systems
              (CSMS), conduct TARA, support ISO 21434 and AIS 189 compliance,
              and perform automotive penetration testing - helping you achieve
              vehicle type approval and global market access.
            </p>
            <ul className="text-sm font-normal list-disc ml-5 space-y-2 text-[#D1D1D1]">
              {serviceslist.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="flex-1 rounded-[20px] bg-[#202123] px-7 py-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ">
            <div>
              <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                Request Automotive Cybersecurity Consultation
              </h3>

              <p className="mt-3 text-[15px] leading-[1.5] text-[#D9D9D9]">
                Get a tailored automotive security consultation.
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
                    Company Name <span className="text-[#E42F23]">*</span>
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
                        value: /^[a-zA-Z0-9\s&.,'-]+$/,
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

              <div className="mt-5 grid grid-cols-1 gap-5 ">
                <div>
                  <label
                    htmlFor="resourcelevel"
                    className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                  >
                    Select Service Area{" "}
                    <span className="text-[#E42F23]">*</span>
                  </label>

                  <select
                    name=""
                    id=""
                    {...register("service", {
                      required: "Select Service",
                    })}
                    className={`h-[43px] w-full  rounded-[7px] border border-[#29292C] bg-[#090304] px-3 pr-10 text-[13px] text-[#858585] outline-none ${errors.service ? "border border-red-500" : ""}`}
                  >
                    <option value="">Select Service Area</option>
                    <option value=" ISO 21434 Compliance Consulting">
                      ISO 21434 Compliance Consulting
                    </option>
                    <option value="AIS 189 CSMS Implementation">
                      AIS 189 CSMS Implementation
                    </option>
                    <option value="AIS 190 SUMS Implementation">
                      AIS 190 SUMS Implementation
                    </option>
                    <option value="TISAX Assessment Support">
                      TISAX Assessment Support
                    </option>
                    <option value="Chennai">
                      UNECE R155 / R156 Compliance
                    </option>
                    <option value="Automotive Penetration Testing">
                      Automotive Penetration Testing
                    </option>
                    <option value="TARA (Threat Analysis & Risk Assessment)">
                      TARA (Threat Analysis & Risk Assessment)
                    </option>
                    <option value="Secure SDLC for Automotive">
                      Secure SDLC for Automotive
                    </option>
                  </select>
                  {errors.service && (
                    <p className="text-xs font-normal mt-1 text-red-500">
                      {errors.service.message}
                    </p>
                  )}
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
                  type="checkbox"
                  {...register("consent", {
                    required:
                      "Please accept the Terms of Use and Privacy Policy",
                  })}
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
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
                <p className="mt-1 text-[11px] text-red-500">
                  {errors.consent.message}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                className={`mt-8 flex h-[51px] w-full items-center justify-center rounded-[7px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
              >
                {loading ? "Request sending" : "Get Quote "}
                <span className="ml-1.5 text-[18px] leading-none">
                  <Icon icon="mdi:arrow-right" />
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Automotive Cybersecurity - From Compliance to Production
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Modern vehicles are software-defined platforms with 70-100 ECUs,
                millions of lines of embedded code, and connectivity across
                cellular, Wi-Fi, V2X, and cloud services. This creates a complex
                attack surface that regulators worldwide have mandated must be
                managed through a formal Cybersecurity Management System (CSMS).
                ISECURION helps automotive organizations build, implement, and
                maintain CSMS frameworks aligned with ISO 21434, AIS 189, AIS
                190, TISAX, UNECE R155, and R156 - covering the full vehicle
                lifecycle from concept to decommissioning.
              </p>
            </div>
          </Animation>
          <Animation>
            <div className="flex gap-10 mt-10">
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-medium text-[#0FEADB]">
                  The Regulatory Challenge
                </h3>
                <p className="text-sm sm:text-base font-normal leading-[25px] text-[#D1D1D1]">
                  India's AIS 189 and AIS 190 are becoming mandatory for vehicle
                  type approval. Globally, UNECE R155 and R156 are required for
                  access to EU, Japanese, and Korean markets. ISO 21434 and
                  TISAX are demanded by OEMs from their entire supply chain.
                  Non-compliance means blocked market access and lost contracts.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-medium text-[#0FEADB]">
                  ISECURION's Approach
                </h3>
                <p className="text-sm sm:text-base font-normal leading-[25px] text-[#D1D1D1]">
                  We deliver structured, evidence-based automotive cybersecurity
                  consulting - from gap assessments and TARA through CSMS policy
                  development, secure SDLC integration, automotive penetration
                  testing, and homologation documentation - in a single
                  integrated engagement aligned to both Indian and global
                  frameworks.
                </p>
              </div>
            </div>
          </Animation>
          <Animation>
            <div className="mt-10 space-y-4">
              <h3 className="text-base sm:text-lg font-medium text-[#0FEADB]">
                Dual Framework Efficiency
              </h3>
              <p className="text-sm sm:text-base font-normal leading-[27px] text-[#D1D1D1]">
                Since AIS 189 aligns with ISO 21434 and UNECE R155, and AIS 190
                aligns with R156, our engagements are designed to satisfy both
                Indian and global requirements simultaneously - avoiding
                duplication of effort and reducing time-to-compliance for
                organizations targeting multiple markets.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <p className="text-sm sm:text-base font-semibold sectionheading uppercase text-[#0FEADB]">
                Who We Help
              </p>

              <h2 className="max-w-2xl text-[#FFFFFF]">
                Automotive Organizations Across the Ecosystem
              </h2>

              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION's automotive cybersecurity services address compliance
                and security needs across every tier of the automotive value
                chain.
              </p>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {helpCards.map((item, index) => (
              <AnimatedCard key={item.title} delay={index * 0.15}>
                <div className="relative h-full rounded-lg border border-[#0B15301F] bg-[#66666614] p-5">
                  <span className="absolute left-0 top-5 h-5 w-[2px] rounded-tr-2xl rounded-br-2xl bg-[#0FEADB]" />

                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-base sm:text-lg font-semibold max-w-[240px] text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <Icon
                      icon={item.icon}
                      className="shrink-0 text-2xl text-[#0FEADB]"
                    />
                  </div>

                  <p className="mt-4 text-sm font-normal leading-relaxed text-[#D1D1D1]">
                    {item.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Scope of Work  */}
      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <p className="text-sm sm:text-base font-semibold sectionheading uppercase text-[#0FEADB]">
                Scope of Work
              </p>

              <h2 className="max-w-2xl text-[#FFFFFF]">
                L1, L2 & L3 Cybersecurity Resources
              </h2>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {scopeCards.map((item, index) => (
              <AnimatedCard key={item.title} delay={index * 0.15}>
                <div className="h-full rounded-lg border border-[#18242F] bg-[#0E1623] p-5">
                  <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                    {item.title}
                  </h3>

                  <ul className="mt-5 space-y-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm font-normal leading-relaxed text-[#D1D1D1]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D1D1D1]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default AutomotiveCyberSecurityServices;
