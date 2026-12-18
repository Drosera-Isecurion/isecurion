"use client";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import { aiSecurityServices } from "../../../services/api/contact";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";

interface ContactFormData {
  email: string;
  companyname: string;
  scope: string;
  consent: boolean;
  turnstileToken: string;
}

const ourAiSecurityFramework = [
  {
    icon: "coolicons:agent-round",
    title: "AI-Specific VAPT (1-2 Weeks)",
    description:
      "Test AI pipelines, APIs and cloud workloads for prompt injection, model poisoning and data leakage.",
  },
  {
    icon: "grommet-icons:shield-security",
    title: "SOC 2 Compliance in 1 Month",
    description:
      "Establish security policies, controls and evidence for SOC 2 readiness and audit support.",
  },
  {
    icon: "iconmind:security-champion-outline-bold",
    title: "Continuous Compliance & vCISO",
    description:
      "Ongoing compliance reviews, security strategy and risk oversight through dedicated vCISO support.",
  },
];

const whoWeHelp = [
  {
    icon: "charm:rocket",
    title: "AI Startups",
    description:
      "Startups building SaaS platforms, LLM apps, AI agents, ML pipelines, or API-based AI services.",
  },
  {
    icon: "fa7-regular:handshake",
    title: "VC-Funded AI Companies",
    description:
      "AI companies preparing for enterprise onboarding, investor due-diligence, or compliance requirements.",
  },
  {
    icon: "material-symbols:lab-profile-outline",
    title: "AI Research Labs",
    description:
      "Research labs working with sensitive datasets, training pipelines, and valuable model intellectual property.",
  },
  {
    icon: "eva:settings-2-outline",
    title: "AI & ML Product Companies",
    description:
      "Teams scaling AI products globally and requiring strong compliance frameworks like SOC, ISO, and GDPR.",
  },
  {
    icon: "icon-park-outline:api",
    title: "AI System Integrators",
    description:
      "Developers and integrators working across cloud, APIs, datasets, and multi-model architecture.",
  },
  {
    icon: "boxicons:enterprise",
    title: "Enterprises Using AI",
    description:
      "Large organizations deploying internal AI models requiring structured governance and audit-ready controls.",
  },
];

const whyItmatters = [
  {
    icon: "boxicons:sitemap",
    heading: "Global Scrutiny on Data & AI Pipelines",
    description:
      "Regulations now demand secure handling of training data, model outputs, and retention policies across AI workflows.",
  },
  {
    icon: "ci:triangle-warning",
    heading: "Growing AI Model Attacks",
    description:
      "Threats like prompt injection, jailbreaks, data poisoning, and model manipulation are rapidly increasing.",
  },
  {
    icon: "coolicons:database-lock-corner-round",
    heading: "SOC Compliance Required",
    description:
      "Most enterprise clients now request SOC 2 / SOC 1 readiness before onboarding AI vendors.",
  },
  {
    icon: "ant-design:cloud-server-outlined",
    heading: "Cloud & API Vulnerabilities",
    description:
      "Misconfigurations and insecure APIs expose inference endpoints, datasets, and model artifacts.",
  },
  {
    icon: "at-icons:line-graph",
    heading: "Investor Expectations",
    description:
      "VC and enterprise investors require strong security governance and continuous compliance updates.",
  },
  {
    icon: "grommet-icons:shield-security",
    heading: "Need for Continuous Compliance",
    description:
      "AI companies must maintain ongoing audits, monitoring, and governance to build trust with customers.",
  },
];

const scopeCards = [
  {
    label: "VAPT (1-2 WEEKS)",
    icon: "grommet-icons:shield-security",
    description:
      "Identify vulnerabilities across your AI products and supporting infrastructure.",
    points: [
      "Web, Mobile, API, Cloud & AI Pipeline Security Testing",
      "AI Threat Modelling, LLM Endpoint Testing, Prompt Injection Testing",
      "Model Security Testing (Jailbreak, Data Leakage, Poisoning Attempts)",
      "Full Remediation Support + Re-validation Testing",
    ],
  },
  {
    label: "SOC COMPLIANCE (1 MONTH)",
    icon: "coolicons:database-lock-corner-round",
    description:
      "Establish the policies, controls and evidence needed for SOC 2 readiness.",
    points: [
      "SOC 2 Type 1 & Type 2 Readiness Assessment",
      "Gap Analysis, Control Implementation & Mapping",
      "Security Policies, Procedures, Risk Assessment & Evidence Collection",
      "Audit Coordination & Support Until Certification",
    ],
  },
  {
    label: "REGULAR COMPLIANCE (PERIODIC)",
    icon: "ic:round-loop",
    description:
      "Maintain control effectiveness as your organisation and infrastructure evolve.",
    points: [
      "Monthly / Quarterly Compliance Audits",
      "Continuous Monitoring of SOC Controls & Cloud Configurations",
      "Evidence Maintenance, Log Review & Audit Preparation",
      "Risk Updates, Change Management & DevSecOps Alignment",
    ],
  },
  {
    label: "VCISO SERVICES",
    icon: "fe:document",
    description: "Bring strategic security leadership into your organisation.",
    points: [
      "Dedicated Virtual Chief Information Security Officer",
      "Security Governance, Compliance Roadmap & Strategic Risk Planning",
      "Cloud & Infrastructure Governance (AWS, Azure, GCP)",
      "AI Incident Response Guidance & Threat Management",
    ],
  },
];

const methodologySteps = [
  {
    number: "01",
    step: "Step 01",
    title: "Discovery & Scoping",
    description:
      "We assess AI architecture, model workflows, datasets, cloud setup, APIs, and SOC control applicability to map risks and finalize project scope.",
    side: "left",
  },
  {
    number: "02",
    step: "Step 02",
    title: "VAPT Execution (1-2 Weeks)",
    description:
      "Manual & automated security testing for LLM pipelines, APIs, cloud, and AI-specific vectors such as prompt injection, data poisoning, jailbreak attempts, and inference attacks.",
    side: "right",
  },
  {
    number: "03",
    step: "Step 03",
    title: "SOC Compliance Implementation (1 Month)",
    description:
      "Development of SOC policies, security controls, risk assessments, evidence repository, logging & monitoring enhancements, and audit readiness support.",
    side: "left",
  },
  {
    number: "04",
    step: "Step 04",
    title: "Continuous Compliance",
    description:
      "Monthly or quarterly audits, continuous monitoring, evidence maintenance, cloud posture reviews, and control effectiveness tracking.",
    side: "right",
  },
  {
    number: "05",
    step: "Step 05",
    title: "vCISO Involvement",
    description:
      "Ongoing governance via dedicated vCISO: incident handling, security reviews, strategic planning, reporting, and long-term audit readiness.",
    side: "left",
  },
];

const delivarables = [
  {
    heading: "VAPT Report",
    description:
      "Executive summary, risk ratings, and detailed technical findings.",
  },
  {
    heading: "AI Security Assessment Report",
    description:
      "Includes AI attack surface review, model risk analysis & pipeline security gaps.",
  },
  {
    heading: "SOC Readiness Report",
    description:
      "Gap findings, maturity level, compliance posture & improvement recommendations.",
  },
  {
    heading: "SOC Policies & Documentation",
    description:
      "Complete set of policies, procedures, checklists, and compliance documentation.",
  },
  {
    heading: "Risk Assessment & Gap Analysis",
    description:
      "Risk matrix, prioritization, threat modelling, and mitigation roadmap.",
  },
  {
    heading: "Compliance Tracker & Evidence Checklist",
    description: "Control-wise evidence mapping and audit readiness dashboard.",
  },
  {
    heading: "Monthly/Quarterly Compliance Reports",
    description:
      "Continuous compliance status, audit findings, security posture updates.",
  },
  {
    heading: "Security Roadmap (vCISO)",
    description:
      "Custom long-term roadmap aligned with your AI growth, infra, and compliance maturity.",
  },
  {
    heading: "Re-Testing Report",
    description:
      "Verification of fixes and updated findings after remediation.",
  },
  {
    heading: "VAPT Completion Certificate",
    description:
      "Official certificate confirming penetration testing completion for compliance & clients.",
  },
];

const aiSecurityfaqs = [
  {
    question: "Why do AI companies need VAPT?",
    answer:
      "AI systems rely on APIs, cloud infrastructure, and inference endpoints that are vulnerable to injection attacks, model poisoning, adversarial manipulation, and insecure integrations. VAPT ensures all these attack surfaces are identified, tested, and secured proactively.",
  },
  {
    question: "How long does the VAPT take?",
    answer: (
      <>
        A complete VAPT assessment usually takes <strong>1-2 weeks</strong>,
        depending on application complexity, number of APIs, cloud workloads,
        and AI model dependencies.
      </>
    ),
  },
  {
    question: "What is included in the SOC compliance support?",
    answer:
      "Our SOC compliance includes readiness assessment, policy setup, control implementation, evidence mapping, documentation, and full audit preparation assistance for SOC 2 Type I and Type II.",
  },
  {
    question: "Do you help with SOC 2 certification?",
    answer:
      "Yes. We guide your team through the entire SOC 2 certification lifecycle-from readiness, gap assessment, and remediation to coordination with external auditors and final audit support.",
  },
  {
    question: "What is the advantage of having a vCISO?",
    answer:
      "A vCISO provides expert-level cybersecurity strategy, governance, risk management, policy development, and incident response-at a significantly lower cost than hiring a full-time CISO.",
  },
  {
    question: "Is this package suitable for early-stage startups?",
    answer:
      "Yes. This package is optimized for Seed-stage, Series A, and growth-stage AI startups that require fast, scalable, and affordable security and compliance maturity.",
  },
  {
    question: "Do you cover cloud security for AI workloads?",
    answer:
      "Yes, we secure AWS, Azure, and GCP setups including model storage, inference pipelines, GPUs, container clusters, networking, zero trust, CI/CD pipelines, and IAM configurations.",
  },
  {
    question: "Will the package help with enterprise onboarding?",
    answer:
      "Yes. SOC 2 readiness, VAPT, and security governance are the top requirements for enterprise onboarding - our package speeds up the approval process significantly.",
  },
  {
    question: "Do you provide remediation support?",
    answer: (
      <>
        Yes. Our team provides developer-friendly remediation guidance and
        includes <strong>complimentary re-testing</strong> after fixes to
        validate closure of all vulnerabilities.
      </>
    ),
  },
  {
    question: "How do we get started?",
    answer: (
      <>
        Simply reach out to us through the{" "}
        <Link
          className="text-blue-500"
          href="https://isecurion.com/company/contact"
        >
          ISECURION Contact Us
        </Link>{" "}
        page. Our team will schedule a discovery call, understand your
        environment, and start onboarding.
      </>
    ),
  },
];

function AiSecurityServices() {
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
      const response = await aiSecurityServices({ ...data, turnstileToken });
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
        <div className="absolute w-[500px] h-[500px] rounded-full blur-[150px] bg-[#7D70F054]"></div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-13 flex flex-col lg:flex-row items-start gap-10">
          <div className="flex-1 space-y-4 text-center lg:text-left">
            <p
              className="text-sm sm:text-base font-semibold uppercase text-[#7D70F0] sectionheading animate-hero-reveal"
              style={{ animationDelay: "150ms" }}
            >
              AI Security & Compliance for Startups
            </p>
            <h1
              className="text-[#FFFFFF] animate-hero-reveal"
              style={{ animationDelay: "300ms" }}
            >
              Secure Your AI. Strengthen Trust. Scale with Confidence.
            </h1>
            <p
              className="text-base sm:text-lg font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] animate-hero-reveal"
              style={{ animationDelay: "450ms" }}
            >
              Protect AI products, models, APIs and cloud infrastructure with
              integrated security testing, SOC 2 readiness and continuous
              compliance support.
            </p>
            <p
              className="text-base sm:text-lg font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] animate-hero-reveal"
              style={{ animationDelay: "600ms" }}
            >
              ISECURION helps AI startups and technology companies identify
              vulnerabilities, establish security controls and build the
              governance needed to earn enterprise and investor confidence.
            </p>
            <Link
              href="/company/contact"
              className="text-[15px] font-medium px-3 py-3 items-center gap-3 inline-flex rounded-[10px] bg-[#FFFFFF] text-[#31435C] animate-hero-reveal"
              style={{ animationDelay: "700ms" }}
            >
              Book Free Consultation{" "}
              <span>
                <Icon icon="akar-icons:arrow-right" />
              </span>
            </Link>
          </div>
          <div className="w-full lg:flex-1 px-7 py-6 rounded-3xl bg-[#202123]">
            <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
              Request a Free AI Security Consultation
            </h3>
            <p className="mt-3 text-sm sm:text-base font-medium  text-[#D9D9D9]">
              Get a discovery session with roadmap and audit readiness plan.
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
                  Scope <span className="text-[#E42F23]">*</span>
                </label>
                <select
                  name=""
                  id=""
                  {...register("scope", { required: "Please select scope" })}
                  className={`text-[13px] font-normal text-white px-3 py-3  rounded-[10px] outline-none placeholder:text-[#D1D1D1]  bg-[#0A0303]  ${errors.scope ? "border border-red-500" : "border border-[#262D3D]"}`}
                >
                  <option value="">Complete AI Startup Security Package</option>
                  <option value="SOC Compliance (SOC 2 / SOC 1)">
                    SOC Compliance (SOC 2 / SOC 1)
                  </option>
                  <option value="vCISO Advisory & Governance">
                    vCISO Advisory & Governance
                  </option>
                  <option value="Regular Periodic Compliance">
                    Regular Periodic Compliance
                  </option>
                </select>
                {errors.scope && (
                  <p className="text-xs font-normal text-[#E42F23]">
                    {errors.scope.message}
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
                className={`mt-8 flex h-[51px] w-full items-center justify-center rounded-[7px] cursor-pointer border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed" : "cursor-pointer"}`}
              >
                {loading ? "Requesting..." : " Request Consultation"} {""}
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
        <Animation>
          <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-13">
            <div className="flex-1 space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold sectionheading text-[#7D70F0]">
                OVERVIEW
              </p>
              <h2 className="text-[#FEFEFE]">
                Security & Compliance Built for AI Innovation.
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                AI companies operate in one of the fastest-growing yet most
                highly scrutinized technology environments. With rising risks
                such as
                <span className="font-semibold text-[#FFFFFF]">
                  data leaks, AI model manipulation, prompt injection,
                  hallucination-related damages, cloud misconfigurations
                </span>{" "}
                and global compliance mandates, AI startups must establish
                strong security foundations from Day 1 to earn customer and
                investor trust.
              </p>
              <p className="sectionDescirption text-[#D1D1D1]">
                ISECURION’s AI Companies & Startups Security & Compliance
                Package integrates{" "}
                <span className="underline text-[#0F66EA]">
                  <Link href="/services/vulnerability-assessment-penetration-testing">
                    VAPT
                  </Link>
                </span>{" "}
                <span className="font-semibold text-[#FFFFFF]">
                  (1-2 weeks)
                </span>
                ,
                <span className="underline text-[#0F66EA]">
                  {" "}
                  <Link href="/services/soc-2-compliance">
                    SOC 2 Compliance
                  </Link>
                </span>{" "}
                <span className="font-semibold text-[#FFFFFF]">(1 month)</span>,
                Periodic Compliance Reviews, and{" "}
                <span className="underline text-[#0F66EA]">
                  <Link href="/services/vciso">vCISO governance</Link>
                </span>{" "}
                tailored specifically for AI-driven businesses, GenAI platforms,
                ML pipelines, API-based AI services, and data-centric SaaS
                products.
              </p>
            </div>
            <div className="flex-1">
              <p className="text-sm sm:text-base font-semibold text-[#7D70F0] sectionheading">
                OUR AI SECURITY FRAMEWORK
              </p>
              <div className="space-y-3 mt-8">
                {ourAiSecurityFramework.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-[48px] h-[48px] rounded-xl flex items-center justify-center shrink-0 bg-[#8D8D8D57]">
                      <Icon
                        icon={item.icon}
                        className="text-2xl text-[#FFFFFF]"
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                        {item.title}
                      </h3>
                      <p className="text-sm font-normal text-[#D1D1D1]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Animation>
      </section>

      {/* Who We Help  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold uppercase text-[#7D70F0]">
                Who We Help
              </p>
              <h2 className="max-w-3xl mx-auto lg:mx-0 text-[#FFFFFF]">
                Designed for AI Innovators & High-Growth Teams
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Our security and compliance services support organisations
                building, integrating and deploying AI solutions, from
                early-stage startups to enterprise technology teams.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-6">
            {whoWeHelp.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                className="relative p-4 rounded-lg space-y-3 bg-[#66666614] border border-[#0B15301F]"
              >
                <div className="absolute left-0 w-[2px] h-[23px] bg-[#7D70F0] rounded-tr-2xl rounded-br-2xl"></div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <span>
                    <Icon
                      icon={item.icon}
                      className="text-2xl text-[#7D70F0]"
                    />
                  </span>
                </div>
                <p className="text-sm sm:text-base font-normal text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/*Why It Matters */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center">
              <p className="text-sm sm:text-base font-semibold text-[#7D70F0] uppercase sectionheading">
                Why It Matters
              </p>
              <h2 className="max-w-3xl mx-auto text-[#FFFFFF]">
                AI Companies Face Unique Risks & Compliance Demands
              </h2>
              <p className="sectionDescription max-w-3xl mx-auto text-[#D1D1D1]">
                As AI adoption grows, organisations must address risks across
                the entire AI lifecycle, from data ingestion and model
                development to deployment and inference.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {whyItmatters.map((item, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={index}
                className={`p-5 space-y-4 ${index === 0 ? "bg-[#060D1B]" : index === 1 ? "bg-[#08142D]" : index === 2 || index == 3 ? "bg-linear-to-b from-[#7D70F0] to-[#000000A6]" : index === 4 ? "bg-[#071126]" : "bg-[#060D1B]"}`}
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

      {/* Scope of Work  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold uppercase text-[#7D70F0] sectionheading">
                Scope of Work
              </p>
              <h2 className="lg:max-w-3xl text-white ">
                End-to-End Security & Compliance for AI Companies
              </h2>
              <p className="sectionDescription text-[#D1D1D1] ">
                A coordinated programme covering technical security testing,
                compliance readiness and long-term security governance.
              </p>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {scopeCards.map((card, index) => (
              <AnimatedCard key={card.label} delay={index * 0.15}>
                <div className="h-full rounded-lg border border-[#18242F] bg-[#0E1623] p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="h-px w-6 bg-[#7D70F0]" />
                      <h3 className="text-sm font-semibold tracking-[0.15em] text-[#7D70F0] uppercase">
                        {card.label}
                      </h3>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg  bg-[#182331]">
                      <Icon
                        icon={card.icon}
                        className="h-5 w-5 text-[#D1D1D1]"
                      />
                    </div>
                  </div>

                  <p className="mt-5 max-w-[340px] text-sm sm:text-base font-normal text-[#D1D1D1] leading-relaxed">
                    {card.description}
                  </p>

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

      {/* How We Execute  */}
      <section className="relative w-full overflow-hidden bg-[#060D1B] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
          {/* Heading */}
          <Animation>
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.08em] text-[#7D70F0] sectionheading">
                How We Execute
              </p>

              <h2 className="text-[#FFFFFF]">
                From Security Assessment to Continuous Readiness.
              </h2>

              <p className="mx-auto mt-3 max-w-4xl sectionDescription text-[#D1D1D1] ">
                A structured engagement that moves from understanding your AI
                environment to strengthening controls and maintaining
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

      <section className="w-full py-14 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-10">
          <div className=" flex-1 lg:sticky lg:top-24 lg:self-start lg:h-fit text-center lg:text-left">
            <Animation>
              <div className="space-y-4">
                <p className="text-sm sm:text-base font-semibold uppercase sectionheading text-[#7D70F0]">
                  Deliverables
                </p>
                <h2 className="text-[#FFFFFF]">What You Will Receive</h2>
                <p className="sectionDescription text-[#D1D1D1]">
                  Clear technical findings, compliance documentation and
                  actionable guidance to strengthen your security programme.
                </p>
              </div>
            </Animation>
          </div>

          <div className="flex-1 pl-10 space-y-4 border-l border-[#B1B1B114]">
            {delivarables.map((item, index) => (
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
                  <p className="text-sm sm:text-base font-normal text-[#D1D1D1]">
                    {item.description}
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
            AI Security & Compliance Package
          </>
        }
        description="Everything AI startups, SaaS companies, and enterprises ask before beginning their AI Security + SOC + VAPT engagement."
        faqs={aiSecurityfaqs}
      />
    </div>
  );
}

export default AiSecurityServices;
