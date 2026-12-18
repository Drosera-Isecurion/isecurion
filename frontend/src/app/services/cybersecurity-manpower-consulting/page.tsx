"use client";
import { useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import { cyberSecurityManpowerConsulting } from "../../../services/api/contact";
import {
  AnimatedCard,
  Animation,
  LeftAnimation,
  WordReveal,
} from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import Link from "next/link";

interface ContactFormData {
  email: string;
  companyName: string;
  resourcelevel: string;
  turnstileToken: string;
  consent: boolean;
}

const cyberSecurityManpower = [
  "Zero Hiring Overhead",
  "Incident-Ready Professionals",
  "Flexible Deployment Models",
  "Compliance Framework Trained",
];

const helpCards = [
  {
    title: "Cybersecurity Companies & MSSPs",
    icon: "boxicons:check-shield",
    description:
      "Scale SOC operations rapidly, meet client SLAs and escalation requirements, and augment teams during high-demand periods without permanent hiring commitments.",
  },
  {
    title: "Enterprises & Mid-Sized Organizations",
    icon: "boxicons:enterprise",
    description:
      "Strengthen internal security teams, address skill gaps without permanent hiring, and support audits, incidents, and compliance programs with experienced professionals.",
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

const methodologySteps = [
  {
    number: "01",
    title: "Requirement Discovery",
    description:
      "Understand technical stack, risk profile, compliance needs, and required skill level through detailed stakeholder consultation.",
  },
  {
    number: "02",
    title: "Talent Screening & Mapping",
    description:
      "Match candidates based on technical expertise, industry exposure, tool and framework alignment, and cultural fit.",
  },
  {
    number: "03",
    title: "Deployment & Onboarding",
    description:
      "Resources are deployed as contractors while remaining on ISECURION's payroll with clear roles and responsibilities defined.",
  },
  {
    number: "04",
    title: "Governance & Performance",
    description:
      "Regular reviews, reporting, performance alignment, and continuous skill enhancement aligned with evolving cyber threats.",
  },
];

const whatYouRecieve = [
  {
    heading: "Dedicated Professionals",
    description:
      "Skilled cybersecurity resources deployed with clearly defined roles and escalation matrix integrated into your operations.",
  },
  {
    heading: "Activity Reports",
    description:
      "Regular activity and performance reports documenting security operations, incident handling, and compliance activities.",
  },
  {
    heading: "Incident Documentation",
    description:
      "Comprehensive incident response documentation including detection, analysis, containment, and remediation activities.",
  },
  {
    heading: "Audit-Ready Evidence",
    description:
      "Compliance documentation and logs supporting regulatory requirements, customer audits, and certification processes.",
  },
];

const whyIsecurion = [
  {
    title: "Cybersecurity-Focused",
    description:
      "Not generic IT staffing. All professionals are specifically trained in cybersecurity operations, frameworks, and incident response.",
    icon: "boxicons:check-shield",
    background: "bg-[#060D1B]",
  },
  {
    title: "Payroll & Compliance Ownership",
    description:
      "ISECURION manages all payroll, HR, and legal compliance responsibilities, reducing client exposure and administrative overhead.",
    icon: "ic:outline-business-center",
    background: "bg-[#08142D]",
  },
  {
    title: "Framework-Aligned Talent",
    description:
      "Professionals trained on ISO 27001, NIST, SOC 2, CERT-IN, RBI, and SEBI frameworks ensuring compliance readiness.",
    icon: "cuida:document-text-outline",
    background: "bg-gradient-to-b from-[#0FEADB] to-[#000000]",
  },
  {
    title: "Managed Governance Model",
    description:
      "Accountability beyond placement with performance monitoring, continuous training, and quality assurance throughout engagement.",
    icon: "at-icons:line-graph",
    background: "bg-gradient-to-b from-[#0FEADB] to-[#000000]",
  },
  {
    title: "Flexible Engagement Options",
    description:
      "Short-term, long-term, or project-based deployments with ability to scale resources rapidly during incidents or audits.",
    icon: "fe:loop",
    background: "bg-[#071126]",
  },
  {
    title: "Advisory + Manpower",
    description:
      "Unique ability to combine manpower consulting with cybersecurity advisory services for comprehensive security transformation.",
    icon: "fa7-regular:handshake-simple",
    background: "bg-[#080D1B]",
  },
];

const faqs = [
  {
    question: "Are resources employed by ISECURION?",
    answer:
      "Yes. All cybersecurity professionals remain on ISECURION's payroll, eliminating HR and legal overhead for clients.",
  },
  {
    question: "Is this cybersecurity staff augmentation or managed services?",
    answer:
      "This is manpower consulting and staff augmentation service, not a fully managed SOC. Resources work as an extension of your team.",
  },
  {
    question: "Can resources work remotely or on-site?",
    answer:
      "Yes. Remote, on-site, and hybrid deployment models are fully supported based on your operational requirements.",
  },
  {
    question: "Can we scale resources during incidents or audits?",
    answer:
      "Absolutely. Our flexible model supports rapid scaling to meet surge requirements during security incidents, audits, or compliance activities.",
  },
  {
    question: "Are resources trained on compliance frameworks?",
    answer:
      "Yes. All professionals receive training aligned with ISO 27001, SOC 2, NIST, CERT-IN, and other relevant compliance frameworks.",
  },
  {
    question: "Do you manage HR, payroll, and legal compliance?",
    answer:
      "Yes. ISECURION manages all HR, payroll, and legal compliance responsibilities. Clients face zero employment overhead.",
  },
  {
    question: "Can L3 resources assist with audits and architecture reviews?",
    answer:
      "Yes. Senior L3 experts support security audits, architecture reviews, compliance assessments, and strategic security initiatives.",
  },
  {
    question: "What cybersecurity roles can be deployed?",
    answer:
      "SOC analysts, incident response specialists, penetration testers, cloud security engineers, compliance professionals, security architects, and more.",
  },
  {
    question: "How quickly can resources be deployed?",
    answer:
      "Significantly faster than traditional hiring cycles. Deployment typically occurs within 1-2 weeks based on requirements and availability.",
  },
  {
    question: "Is this suitable for long-term engagements?",
    answer:
      "Yes. Both long-term strategic placements and short-term project-based deployments are fully supported.",
  },
];

function CybersecurityManpowerConsulting() {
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
      const response = await cyberSecurityManpowerConsulting({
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
      <section className="relative w-full py-14 overflow-hidden bg-[#000000]">
        <div className="absolute w-[500px] h-[500px] blur-[100px] rounded-full bg-[#0FEADB3D]"></div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-13">
          <div className="flex-1 space-y-4 text-center lg:text-left">
            <p
              className="text-sm sm:text-base font-semibold uppercase text-[#0FEADB] sectionheading animate-hero-reveal"
              style={{ animationDelay: "150ms" }}
            >
              Cybersecurity Manpower - SOC Staffing - L1/L2/L3 Resources
            </p>
            <h1
              className="text-[#FFFFFF] animate-hero-reveal"
              style={{ animationDelay: "300ms" }}
            >
              Cybersecurity Manpower Consulting Services (L1, L2 & L3)
            </h1>
            <p
              className="text-sm sm:text-[17px] font-medium leading-[27px] text-[#D1D1D1] animate-hero-reveal"
              style={{ animationDelay: "450ms" }}
            >
              ISECURION delivers managed cybersecurity staffing solutions with
              skilled L1, L2, and L3 security professionals deployed as contract
              resources on our payroll. Access incident-ready talent for SOC
              operations, VAPT, compliance, and security transformation without
              hiring risk.
            </p>
            <ul
              className="text-sm font-normal list-disc ml-5 space-y-2 text-[#D1D1D1] animate-hero-reveal"
              style={{ animationDelay: "600ms" }}
            >
              {cyberSecurityManpower.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="flex-1 rounded-[20px] bg-[#202123] px-7 py-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ">
            <div>
              <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                Request Cybersecurity Resource Quote
              </h3>

              <p className="mt-3 text-[15px] leading-[1.5] text-[#D9D9D9]">
                Share your staffing requirements to receive a tailored resource
                quote.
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
                    Select Resource Level{" "}
                    <span className="text-[#E42F23]">*</span>
                  </label>

                  <select
                    name=""
                    id=""
                    {...register("resourcelevel", {
                      required: "Select Resource Level",
                    })}
                    className={`h-[43px] w-full  rounded-[7px] border border-[#29292C] bg-[#090304] px-3 pr-10 text-[13px] text-[#858585] outline-none ${errors.resourcelevel ? "border border-red-500" : ""}`}
                  >
                    <option value="">Select Resource Level</option>
                    <option value="L1 - SOC Analysts">L1 - SOC Analysts</option>
                    <option value="L2 - Security Engineers">
                      L2 - Security Engineers
                    </option>
                    <option value=" L3 - Senior Security Specialists">
                      L3 - Senior Security Specialists
                    </option>
                    <option value="Mixed Team (L1 + L2)">
                      Mixed Team (L1 + L2)
                    </option>
                    <option value="Full SOC Staffing Solution">
                      Full SOC Staffing Solution
                    </option>
                  </select>
                  {errors.resourcelevel && (
                    <p className="text-xs font-normal mt-1 text-red-500">
                      {errors.resourcelevel.message}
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
                disabled={loading}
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
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="lg:max-w-3xl text-[#FEFEFE]">
                Managed Cybersecurity Manpower Without Hiring Risk
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                The global shortage of cybersecurity talent has made it
                increasingly difficult for organizations to hire, train, and
                retain qualified security professionals. Traditional recruitment
                models are slow, expensive, and introduce long-term employment
                risks. ISECURION's Cybersecurity Manpower Consulting Services
                solve this challenge by offering pre-vetted, trained, and
                deployment-ready cybersecurity professionals across multiple
                experience levels. We manage recruitment, vetting, payroll, HR
                compliance, continuous training, and performance governance
                while clients receive immediate access to cybersecurity
                expertise with operational flexibility and cost control.
              </p>
            </div>
          </Animation>
          <Animation>
            <div className="flex flex-col lg:flex-row gap-10 mt-10">
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-medium text-[#0FEADB]">
                  The Talent Challenge
                </h3>
                <p className="text-sm sm:text-base font-normal leading-[25px] text-[#D1D1D1]">
                  Organizations struggle to find qualified cybersecurity
                  professionals. Hiring cycles stretch for months, training
                  costs escalate, retention remains uncertain, and permanent
                  employment introduces financial and legal obligations that
                  limit operational flexibility.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-medium text-[#0FEADB]">
                  ISECURION's Solution
                </h3>
                <p className="text-sm sm:text-base font-normal leading-[25px] text-[#D1D1D1]">
                  Access pre-screened, framework-trained, and incident-ready
                  cybersecurity professionals deployed as contract resources on
                  ISECURION's payroll. Scale teams rapidly, meet compliance
                  requirements, and support security operations without the
                  complexity of direct hiring.
                </p>
              </div>
            </div>
          </Animation>
          <Animation>
            <div className="mt-10 space-y-4">
              <h3 className="text-base sm:text-lg font-medium text-[#0FEADB]">
                Incident-Ready Focus
              </h3>
              <p className="text-sm sm:text-base font-normal leading-[27px] text-[#D1D1D1]">
                All deployed professionals are trained in incident response
                workflows, SOC escalation procedures, and compliance frameworks
                including NIST, ISO 27001, CERT-IN, RBI, and SEBI to ensure
                organizations are prepared to respond effectively to cyber
                incidents.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold sectionheading uppercase text-[#0FEADB]">
                Who We Help
              </p>

              <h2 className="lg:max-w-2xl text-[#FFFFFF]">
                Organizations Seeking Flexible Security Talent
              </h2>

              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION's cybersecurity staffing and staff augmentation
                services address talent gaps across industries and
                organizational maturity levels.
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
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold sectionheading uppercase text-[#0FEADB]">
                Scope of Work
              </p>

              <h2 className=" text-[#FFFFFF]">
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

      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold sectionheading uppercase text-[#0FEADB]">
                Methodology
              </p>

              <h2 className="lg:max-w-3xl text-[#FFFFFF]">
                Structured Cybersecurity Resource Deployment
              </h2>

              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION follows a proven, repeatable manpower consulting
                methodology.
              </p>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {methodologySteps.map((item, index) => (
              <AnimatedCard key={item.number} delay={index * 0.15}>
                <div className="h-full">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium tracking-widest text-[#0FEADB]">
                      {item.number}
                    </span>
                    {index < methodologySteps.length - 1 && (
                      <Icon
                        icon="mdi:arrow-right"
                        className="text-xl text-[#D1D1D1]"
                      />
                    )}
                  </div>

                  <h3 className="mt-4 max-w-[180px] text-base sm:text-lg font-semibold text-[#F5F0E8]">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-[260px] text-sm font-normal leading-relaxed text-[#D1D1D1]">
                    {item.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-14 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row justify-between gap-10">
          <div className="w-full lg:w-[40%] lg:sticky lg:top-24 lg:self-start lg:h-fi">
            <LeftAnimation>
              <div className="space-y-4 text-center lg:text-left">
                <p className="text-sm sm:text-base font-semibold uppercase text-[#0FEADB] sectionheading">
                  What You Receive
                </p>

                <h2 className="text-[#FFFFFF]">What Clients Receive</h2>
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
                <span className="text-sm font-semibold text-[#0FEADB]">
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

      <section className="bg-[#060D1B] py-14 text-white sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Section Heading */}
          <Animation>
            <div className="mx-auto mb-10 max-w-6xl text-center sm:mb-12 lg:mb-14 space-y-4">
              <p className="text-sm font-semibold uppercase text-[#0FEADB] sm:text-base sectionheading">
                WHY ISECURION
              </p>

              <WordReveal
                text="Cybersecurity Talent. Managed with Accountability."
                className="font-medium leading-tight tracking-tight text-white lg:max-w-3xl mx-auto text-center"
              ></WordReveal>

              <p
                className="mx-auto lg:max-w-[900px]  sectionDescription text-[#D1D1D1]"
                style={{ animationDelay: "700ms" }}
              >
                Skilled security professionals, flexible deployment and
                end-to-end workforce management to strengthen your security
                operations.
              </p>
            </div>
          </Animation>

          {/* Security Domain Cards */}
          <div className="grid grid-cols-1 gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
            {whyIsecurion.map((domain, i) => (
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

                <div className="pt-12">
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

      <FAQSection
        title={
          <>
            Frequently Asked Questions -
            <br className="hidden sm:block" />
            Manpower Consulting
          </>
        }
        description="Find answers to common questions about cybersecurity staffing, resource deployment and engagement models."
        faqs={faqs}
      />
      <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-t-[42px] pt-10">
            <div className="relative z-10 space-y-5">
              <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                Deploy Cybersecurity Talent Without Hiring Risk
              </h3>

              <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                Partner with ISECURION for flexible, compliance-ready
                cybersecurity manpower solutions. Access L1, L2, and L3 security
                professionals on our payroll.
              </p>

              <div className="flex flex-col gap-4 py-3 sm:flex-row">
                <Link href="/company/contact">
                  <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                    Request Resources Today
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

export default CybersecurityManpowerConsulting;
