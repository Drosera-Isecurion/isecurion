"use client";
import { Icon } from "@iconify/react";
import {
  AnimatedCard,
  Animation,
  LeftAnimation,
  RightAnimation,
} from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";
import { useRef, useState } from "react";
import { useFormRedirect } from "../../../lib/formRedirect";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { devSecops } from "../../../services/api/contact";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";

interface ContactFormData {
  email: string;
  companyName: string;
  serviceType: string;
  region: string;
  turnstileToken: string;
  consent: boolean;
}

const devsecopsServices = [
  "CI/CD Pipeline Security",
  "Automated Security Testing",
  "Cloud & Container Hardening",
  "Continuous Compliance",
];

const understandingDevSecops = [
  {
    Icon: "boxicons:arrow-in-left-stroke-circle-half-filled",
    heading: "Shift-Left Security",
    description:
      "Identify vulnerabilities early, before they reach production.",
    bgColor: "#0F66EA",
  },
  {
    Icon: "iconmind:mcp-sampling-outline-bold",
    heading: "Automated Security Testing",
    description:
      "Integrate security checks directly into development and deployment pipelines.",
    bgColor: "#C8912A",
  },
  {
    Icon: "ant-design:cloud-sync-outlined",
    heading: "Cloud-Native Protection",
    description:
      "Strengthen cloud infrastructure, containers, APIs, and workloads.",
    bgColor: "#3B9E6A",
  },
  {
    Icon: "iconmind:compliance-outline-regular",
    heading: "Continuous Compliance",
    description:
      "Automate security controls and evidence collection to support audit readiness.",
    bgColor: "#7D70F0",
  },
];

const whoNeedsDevsecops = [
  {
    icon: "charm:rocket",
    heading: "Startups & SaaS Companies",
    description:
      "Secure rapid development cycles without slowing innovation - build security in from the first commit.",
  },
  {
    icon: "boxicons:bank",
    heading: "FinTech, BFSI & Payments",
    description:
      "Meet RBI, SEBI, FCA, MAS, APRA, PCI DSS, and financial regulatory DevSecOps requirements.",
  },
  {
    icon: "boxicons:hospital",
    heading: "Healthcare & Pharma",
    description:
      "HIPAA, GDPR, and clinical data protection for health-tech platforms and digital health systems.",
  },
  {
    icon: "ic:sharp-storefront",
    heading: "E-commerce & Digital Platforms",
    description:
      "Secure high-traffic, API-driven applications and microservices architectures at scale.",
  },
  {
    icon: "akar-icons:cloud-upload",
    heading: "Cloud-Native & DevOps Teams",
    description:
      "Embed security into Kubernetes, serverless, and cloud-native CI/CD without disrupting velocity.",
  },
  {
    icon: "boxicons:enterprise",
    heading: "Enterprises & Legacy Modernization",
    description:
      "Securely transform monoliths into modern cloud-native architectures with security built in at every layer.",
  },
];

const scopeOfWork = [
  {
    icon: "at-icons:line-graph",
    heading: "DevSecOps Maturity Assessment",
    description:
      "SDLC security posture evaluation, DevOps workflow gap analysis, toolchain coverage review, and a prioritised secure automation roadmap.",
  },
  {
    icon: "material-symbols:integration-instructions-outline",
    heading: "CI/CD Pipeline Security",
    description:
      "Harden Jenkins, GitHub Actions, GitLab CI, Azure DevOps, CircleCI, and AWS CodePipeline with secrets scanning, security gates, and supply-chain protection.",
  },
  {
    icon: "boxicons:check-shield",
    heading: "Cloud & Container Security",
    description:
      "Secure AWS, Azure, GCP, Kubernetes, Docker, serverless, and microservices environments - including CSPM, CWPP, and cloud IAM hardening.",
  },
  {
    icon: "akar-icons:bug",
    heading: "Automated Security Testing",
    description:
      "SAST, DAST, SCA, IAST, and API security testing embedded into CI/CD pipelines - with developer feedback loops and quality gates on every build.",
  },
  {
    icon: "bx:layer",
    heading: "Infrastructure as Code (IaC) Security",
    description:
      "Terraform, CloudFormation, Helm, and Ansible scanning with Checkov, tfsec, and Terrascan - prevent cloud misconfigurations before provisioning.",
  },
  {
    icon: "iconmind:compliance-outline-regular",
    heading: "Compliance Automation",
    description:
      "Continuous compliance for ISO 27001, SOC 2, PCI DSS, RBI, HIPAA, GDPR, DORA, PDPA, and NDB via policy-as-code and automated evidence collection.",
  },
  {
    icon: "akar-icons:key",
    heading: "Secrets & Identity Management",
    description:
      "HashiCorp Vault, AWS Secrets Manager, Azure Key Vault - centralised secrets handling, credential rotation, and access lifecycle management.",
  },
  {
    icon: "coolicons:agent-round",
    heading: "MLOps & AI Pipeline Security",
    description:
      "Secure ML pipelines, model registries, training data integrity, inference endpoint hardening, and AI supply-chain protection for AI-adopting teams.",
  },
  {
    icon: "garden:line-graph-square-stroke-20",
    heading: "SIEM & Runtime Monitoring",
    description:
      "SIEM integration, runtime threat detection, security dashboards, and alerting for cloud workloads and pipeline events.",
  },
];

const whatYouRecieve = [
  {
    heading: "DevSecOps Maturity Report",
    description:
      "Current-state assessment of SDLC security posture, DevOps readiness, and benchmark against industry peers.",
  },
  {
    heading: "Secure SDLC Roadmap",
    description:
      "Clear implementation roadmap aligned with your tools, teams, regulatory requirements, and risk profile.",
  },
  {
    heading: "CI/CD Security Integration",
    description:
      "Hardened pipelines with automated security checks, quality gates, and policy enforcement across all build and deploy stages.",
  },
  {
    heading: "Security Dashboards",
    description:
      "Centralised dashboards for vulnerability tracking, compliance coverage, risk status, and pipeline security health.",
  },
  {
    heading: "Secure Architecture Design",
    description:
      "Zero-trust aligned, cloud-native, scalable reference architecture for applications, APIs, and microservices.",
  },
  {
    heading: "Remediation Guides",
    description:
      "Developer-friendly fix guidance, CVSS-scored findings, and secure configuration hardening instructions.",
  },
  {
    heading: "Compliance Mapping",
    description:
      "Alignment with ISO 27001, SOC 2, PCI DSS, RBI, HIPAA, GDPR, DORA, PDPA, NDB, and regulatory frameworks.",
  },
  {
    heading: "Final Assessment Report",
    description:
      "Audit-ready documentation for regulatory reviews, customer security questionnaires, and certification processes.",
  },
];

const valueAdd = [
  {
    heading: "DevSecOps Strategy & Roadmap",
    description:
      "Long-term security transformation plans, secure-by-design architecture advisory, and risk-based investment prioritisation.",
  },
  {
    heading: "Engineering Enablement",
    description:
      "Hands-on secure coding workshops with development teams, DevSecOps culture building, & security champion programs.",
  },
  {
    heading: "Continuous Improvement",
    description:
      "Periodic reassessments, security posture tracking, threat intelligence updates, and advisory retainer services.",
  },
  {
    heading: "Audit & Regulatory Support",
    description:
      "Support during ISO 27001, SOC 2, PCI DSS, RBI, and customer security audits - evidence packages, walkthroughs, and Q&A support.",
  },
  {
    heading: "Flexible Engagement Models",
    description:
      "Project-based, subscription-driven, or DevSecOps Center of Excellence (CoE) models - tailored to your team and budget.",
  },
  {
    heading: "Metrics & KPIs",
    description:
      "Security posture measurement, risk reduction tracking, compliance coverage reporting, and executive-ready dashboards.",
  },
];

const upiBenefitItems = [
  {
    icon: "charm:certificate",
    iconBg: "bg-[#0F66EA]",
    title: "CERT-In Empanelled",
    description:
      "Recognised by India's national cybersecurity agency. Security professionals certified in CISSP, OSCP, CEH, AWS, Azure, and GCP security.",
  },
  {
    icon: "akar-icons:globe",
    iconBg: "bg-[#C8912A]",
    title: "300+ Enterprises Served",
    description:
      "Proven DevSecOps delivery across India, US, UK, UAE, GCC, Singapore, Australia, and 15+ other countries.",
  },
  {
    icon: "boxicons:message-bubble-code",
    iconBg: "bg-[#7D70F0]",
    title: "Hands-On Engineering",
    description:
      "Our experts actively implement security controls - not just advisory. Real pipeline integration, real hardening, real results.",
  },
  {
    icon: "boxicons:check-shield",
    iconBg: "bg-[#7D70F0]",
    title: "Audit-Ready Outputs",
    description:
      "Compliance-driven deliverables that satisfy auditors, regulators, enterprise procurement, and customer security reviews.",
  },
  {
    icon: "fluent-emoji-high-contrast:balance-scale",
    iconBg: "bg-[#0F66EA]",
    title: "Multi-Framework Expertise",
    description:
      "Deep alignment with ISO 27001, SOC 2, PCI DSS, NIST, CIS, OWASP, RBI, DORA, PDPA, and NDB frameworks.",
  },
  {
    icon: "bx:plug",
    iconBg: "bg-[#C8912A]",
    title: "Vendor Neutral",
    description:
      "Tool-agnostic services that work with any cloud provider, CI/CD platform, or technology stack your team uses.",
  },
  {
    icon: "boxicons:enterprise",
    iconBg: "bg-[#7D70F0]",
    title: "Cross-Industry Experience",
    description:
      "Proven track record across fintech, healthcare, SaaS, e-commerce, enterprise, and regulated sectors globally.",
  },
  {
    icon: "fa7-regular:handshake-simple",
    iconBg: "bg-[#7D70F0]",
    title: "Long-Term Partnership",
    description:
      "Ongoing advisory support, continuous assessment programs, and strategic DevSecOps maturity guidance - not one-time consulting.",
  },
];

const globalCoverage = [
  {
    title: "India",
    description:
      "Bengaluru, Mumbai, Delhi, Hyderabad, Chennai - RBI, SEBI, CERT-In, DPDP, and IT Act aligned DevSecOps.",
  },
  {
    title: "United States",
    description:
      "NIST, HIPAA, SOC 2, PCI DSS, CMMC, FedRAMP aligned DevSecOps for US enterprises and regulated sectors.",
  },
  {
    title: "United Kingdom",
    description:
      "NCSC, Cyber Essentials, ISO 27001, UK GDPR, and FCA-aligned DevSecOps for UK tech, fintech, and enterprise.",
  },
  {
    title: "European Union",
    description:
      "GDPR, NIS2, DORA, ENISA, and ISO 27001 DevSecOps compliance for EU enterprises across Germany, Netherlands, and beyond.",
  },
  {
    title: "UAE & GCC",
    description:
      "UAE NESA, SAMA, CITC, and DIFC-aligned DevSecOps for organisations in Dubai, Abu Dhabi, Riyadh, and across GCC.",
  },
  {
    title: "Singapore",
    description:
      "MAS TRM, PDPA, CSA Cyber Essentials, and IMDA-aligned DevSecOps for fintech, SaaS, and enterprise teams.",
  },
  {
    title: "Australia",
    description:
      "ASD Essential 8, NDB, APRA CPS 234, and ISO 27001 DevSecOps for Australian enterprises and regulated sectors.",
  },
  {
    title: "Global & Multi-Region",
    description:
      "Multi-region DevSecOps programs for multinational organisations with presence across multiple regulatory jurisdictions.",
  },
];

const devSecOpsFaqs = [
  {
    question: "What is DevSecOps?",
    answer:
      "DevSecOps integrates security into every phase of the software development lifecycle (SDLC) - design, coding, testing, deployment, and operations. It automates security checks across CI/CD pipelines, cloud infrastructure, containers, and APIs, ensuring applications are delivered securely without slowing engineering velocity.",
  },
  {
    question: "How is DevSecOps different from traditional security testing?",
    answer:
      "Traditional security testing happens at the end of development - DevSecOps embeds automated security controls at every stage: code commit, build, test, deploy, and runtime. This shifts security left, reduces remediation cost significantly, and prevents vulnerabilities from reaching production.",
  },
  {
    question: "How long does DevSecOps implementation take?",
    answer:
      "A typical DevSecOps implementation takes 4–8 weeks for initial pipeline integration and toolchain setup, depending on CI/CD complexity, cloud infrastructure, and organisational maturity. Full DevSecOps maturity - including compliance automation, advanced monitoring, and cultural transformation - is an ongoing journey.",
  },
  {
    question: "What DevSecOps tools do you integrate?",
    answer:
      "We integrate best-in-class tools including SAST (SonarQube, Semgrep, Checkmarx, CodeQL), DAST (OWASP ZAP, Burp Suite), SCA (Snyk, OWASP Dependency-Check), container security (Trivy, Aqua, Falco), IaC scanning (Checkov, tfsec, Terrascan), secrets management (HashiCorp Vault, AWS Secrets Manager, Azure Key Vault), and cloud security (Prisma Cloud, Wiz, AWS Security Hub).",
  },
  {
    question: "Do you support all major CI/CD platforms?",
    answer:
      "Yes. We support all major CI/CD platforms - GitHub Actions, GitLab CI/CD, Jenkins, Azure DevOps, CircleCI, Bitbucket Pipelines, AWS CodePipeline, Google Cloud Build, ArgoCD, Tekton, and Spinnaker.",
  },
  {
    question: "Can DevSecOps help with compliance in regulated industries?",
    answer:
      "Yes. We enable continuous compliance automation aligned with ISO 27001, SOC 2, PCI DSS, HIPAA, GDPR, RBI, SEBI, DORA, PDPA (Singapore), NDB (Australia), UAE NESA, SAMA, and other regulatory frameworks. Policy-as-code ensures controls are enforced automatically in every build and deployment.",
  },
  {
    question: "Do you provide cloud security as part of DevSecOps?",
    answer:
      "Yes. We secure AWS, Azure, and GCP environments comprehensively - including Kubernetes clusters, Docker containers, serverless workloads, cloud IAM hardening, CSPM, and IaC misconfiguration prevention.",
  },
  {
    question: "Will DevSecOps slow down deployment speed?",
    answer:
      "No. Our DevSecOps approach uses automation and parallel security gates that enable faster, safer releases. Security becomes an accelerator rather than a bottleneck - teams typically see improved deployment frequency after DevSecOps implementation.",
  },
  {
    question: "Do you provide ongoing support after implementation?",
    answer:
      "Yes. We offer continuous monitoring, CI/CD tool upgrades, compliance tracking, threat intelligence updates, periodic security reviews, and ongoing DevSecOps optimisation as part of our managed and advisory engagement models.",
  },
  {
    question: "Can DevSecOps work with legacy applications?",
    answer:
      "Yes. We integrate security controls into both modern cloud-native and legacy systems - including monolithic applications, on-premise deployments, and hybrid environments undergoing modernisation - with minimal disruption to existing workflows.",
  },
  {
    question: "What is IaC security in DevSecOps?",
    answer:
      "Infrastructure as Code (IaC) security involves automatically scanning Terraform, CloudFormation, Helm charts, Ansible playbooks, and Pulumi scripts for misconfigurations, insecure defaults, hardcoded secrets, and policy violations before cloud resources are provisioned.",
  },
  {
    question: "What industries and regions do you serve?",
    answer:
      "We serve SaaS, fintech, BFSI, healthcare, e-commerce, technology, and regulated sectors across India, United States, United Kingdom, EU, UAE, GCC, Singapore, Australia, and globally. Our services are aligned with the specific regulatory frameworks applicable in each geography.",
  },
  {
    question: "Is DevSecOps suitable for startups?",
    answer:
      "Yes. We scale DevSecOps engagements based on organisational maturity, budget, and risk profile - making services accessible to early-stage startups as well as large enterprises. We help startups build security in from the very first pipeline.",
  },
  {
    question: "What is shift-left security?",
    answer:
      "Shift-left security means moving security checks earlier in the development process - into design and coding phases - rather than only testing post-deployment. This reduces the cost of fixing vulnerabilities dramatically and prevents security issues from reaching live environments.",
  },
  {
    question: "Do you offer a DevSecOps Center of Excellence (CoE) model?",
    answer:
      "Yes. Beyond project-based engagements, we offer a DevSecOps CoE model where ISECURION acts as an embedded security partner - providing ongoing governance, toolchain management, developer training, compliance tracking, and continuous security optimisation.",
  },
];

function DevSecops() {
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
      const response = await devSecops({ ...data, turnstileToken });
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
              className="text-sm sm:text-base font-semibold sectionheading text-[#C8912A] animate-hero-reveal"
              style={{ animationDelay: "150ms" }}
            >
              DEVSECOPS & CI/CD SECURITY
            </p>
            <h1
              className="text-[#FFFFFF] animate-hero-reveal"
              style={{ animationDelay: "300ms" }}
            >
              Build Secure. Deploy Faster. Scale with Confidence.
            </h1>
            <p
              className="text-sm sm:text-[17px] font-medium leading-[26px] text-[#D1D1D1] animate-hero-reveal"
              style={{ animationDelay: "450ms" }}
            >
              Integrate security into every stage of your software development
              lifecycle with automated testing, secure pipelines, and
              cloud-native protection.
            </p>
            <p
              className="text-sm sm:text-[17px] font-medium leading-[26px] text-[#D1D1D1] animate-hero-reveal"
              style={{ animationDelay: "550ms" }}
            >
              ISECURION helps engineering teams identify vulnerabilities
              earlier, protect software supply chains, and accelerate secure
              releases without compromising development speed.
            </p>

            <div>
              <ul
                className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 animate-hero-reveal"
                style={{ animationDelay: "650ms" }}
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
          <div className="w-full lg:flex-1 rounded-3xl px-6 sm:px-8 py-4 bg-[#202123]">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-[#FFFFFF]">
                Request DevSecOps Assessment Quote
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#D9D9D9]">
                Get a tailored quote to secure your DevSecOps pipeline.
              </p>
            </div>
            <form onSubmit={handleSubmit(submit)} className="mt-5 space-y-5">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-full flex flex-col gap-2">
                  <label
                    htmlFor=""
                    className="text-sm font-normal  text-[#FEFEFE]"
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
                    className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.12px] border-[#262D3D] ${errors.email ? "border border-red-500" : ""}`}
                  />
                  {errors.email && (
                    <p className="text-xs font-normal text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div className="w-full flex flex-col gap-2">
                  <label
                    htmlFor=""
                    className="text-sm font-normal  text-[#FEFEFE]"
                  >
                    Company Name <span className="text-[#E42F23]">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Company name"
                    {...register("companyName", {
                      required: "Company Name is required",
                      pattern: {
                        value: /^[a-zA-Z0-9\s&.,'-]+$/,
                        message: "Please enter a valid company name",
                      },
                    })}
                    className={`text-[13px] font-normal  px-3 py-3  rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.12px] border-[#262D3D] ${errors.companyName ? "border border-red-500" : ""}`}
                  />
                  {errors.companyName && (
                    <p className="text-xs font-normal text-red-500">
                      {errors.companyName.message}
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
                    Service Type <span className="text-[#E42F23]">*</span>
                  </label>
                  <select
                    {...register("serviceType", {
                      required: "Select Service type",
                    })}
                    className={`text-[13px] font-normal  px-3 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.12px] border-[#262D3D] ${errors.serviceType ? "border border-red-500" : ""}`}
                  >
                    <option value="">Select Service Type</option>
                    <option value="devSecOps maturity assessment">
                      DevSecOps Maturity Assessment
                    </option>
                    <option value="CI/CD Pipeline Security">
                      CI/CD Pipeline Security
                    </option>
                    <option value="Cloud & Container Security">
                      Cloud & Container Security
                    </option>
                    <option value="IaC Security & Compliance Automation">
                      IaC Security & Compliance Automation
                    </option>
                    <option value="Full DevSecOps Implementation">
                      Full DevSecOps Implementation
                    </option>
                  </select>
                  {errors.serviceType && (
                    <p className="text-xs font-normal text-red-500">
                      {errors.serviceType.message}
                    </p>
                  )}
                </div>
                <div className="w-full flex flex-col gap-2 ">
                  <label
                    htmlFor=""
                    className="text-sm font-normal  text-[#FEFEFE]"
                  >
                    Region <span className="text-[#E24B4A]">*</span>
                  </label>
                  <select
                    name=""
                    id=""
                    {...register("region", { required: "Select Region" })}
                    className={`text-[13px] font-normal  px-3 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.12px] border-[#262D3D] ${errors.region ? "border border-red-500" : ""}`}
                  >
                    <option value="">Region</option>
                    <option value="India">India</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="UAE / GCC">UAE / GCC</option>
                    <option value="Singapore / APAC">Singapore / APAC</option>
                    <option value="Australia">Australia</option>
                    <option value="Europe (EU)">Europe (EU)</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.region && (
                    <p className="text-xs font-normal text-red-500">
                      {errors.region.message}
                    </p>
                  )}
                </div>
              </div>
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
              <div className="flex gap-3">
                <input
                  type="checkbox"
                  {...register("consent", {
                    required:
                      "Please accept the Terms of Use and Privacy Policy",
                  })}
                  className="text-[15px] font-normal border border-[#D1D1D1] bg-none"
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
                <p className="mt-1 text-[11px] text-red-500">
                  {errors.consent.message}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className={`mt-8 flex h-[51px] w-full items-center justify-center rounded-[7px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
              >
                {loading ? "Request sending" : "Get Quote"}
                <span className="ml-1.5 text-[18px] leading-none">
                  <Icon icon="mdi:arrow-right" />
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* UNDERSTANDING DEVSECOPS  */}
      <section className="w-full py-14 overflow-hidden bg-[#060D1B]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          {/* heading  */}
          <div className="flex flex-col lg:flex-row justify-between gap-10">
            <div className="w-full lg:w-[30%] ">
              <LeftAnimation>
                <div className="space-y-4 text-center lg:text-left">
                  <p className="text-sm sm:text-base font-semibold text-[#C8912A]">
                    UNDERSTANDING DEVSECOPS
                  </p>
                  <h2 className="text-[#FEFEFE]">
                    Security Built into{" "}
                    <span className="text-[#C8912A]">Every Stage </span> of
                    Development.
                  </h2>
                </div>
              </LeftAnimation>
            </div>
            <div className="w-full lg:w-[50%] ">
              <RightAnimation>
                <div className="space-y-4 text-center lg:text-left">
                  <p className="sectionDescription text-[#D1D1D1]">
                    DevSecOps integrates security practices and automated
                    controls throughout the software development lifecycle, from
                    code development and testing to deployment and operations.
                  </p>
                  <p className="sectionDescription text-[#D1D1D1]">
                    ISECURION helps organisations move beyond end-stage security
                    testing by embedding continuous security checks into
                    existing engineering workflows.
                  </p>
                </div>
              </RightAnimation>
            </div>
          </div>
          <div className="mt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {understandingDevSecops.map((item, index) => (
                <AnimatedCard
                  key={index}
                  delay={index * 0.15}
                  className="px-5 space-y-3 border-l-[1.3px] border-[#0F66EA29]"
                >
                  <div
                    className="w-[48px] h-[48px] flex items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${item.bgColor}` }}
                  >
                    <Icon
                      icon={item.Icon}
                      className="w-[25px] h-[25px] text-[#FFFFFF]"
                    />
                  </div>
                  <h3 className="text-base font-medium text-[#F5F0E8]">
                    {item.heading}
                  </h3>
                  <p className="text-sm font-normal text-[#D1D1D1D6]">
                    {item.description}
                  </p>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHO NEEDS DEVSECOPS?  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold text-[#C8912A]">
                WHO NEEDS DEVSECOPS?
              </p>
              <h2 className="lg:max-w-3xl text-[#FFFFFF]">
                Secure Development without Slowing Innovation.
              </h2>
              <p className="lg:max-w-3xl sectionDescription text-[#D1D1D1]">
                ISECURION works with organizations across the DevSecOps maturity
                spectrum - from startups securing their first pipeline to
                enterprises running global multi-cloud deployments.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-5">
            {whoNeedsDevsecops.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                className="relative rounded-lg p-5 space-y-4 bg-[#66666614] border border-[#0B15301F]"
              >
                <div className="absolute left-0 w-[2px] h-[23px] bg-[#C8912A] rounded-tr-2xl rounded-br-2xl"></div>
                <div className="flex justify-between">
                  <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                    {item.heading}
                  </h3>
                  <span>
                    <Icon
                      icon={item.icon}
                      className="text-2xl text-[#C8912A]"
                    />
                  </span>
                </div>
                <p className="text-sm font-normal leading-[23px] text-[#D1D1D1]">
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
              <p className="text-sm sm:text-base font-semibold uppercase text-[#C8912A] sectionheading">
                Scope of Work
              </p>
              <h2 className="text-[#FFFFFF]">
                End-to-End DevSecOps & Pipeline Security
              </h2>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-6">
            {scopeOfWork.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                className="p-5 space-y-3 rounded-lg bg-[#0E1623] border border-[#18242F]"
              >
                <div className="flex justify-between">
                  <h3 className="text-sm sm:text-[17px] font-medium max-w-[240px] text-[#FFFFFF]">
                    {item.heading}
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

      {/* OUR METHODOLOGY  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold text-[#C8912A] sectionheading">
                OUR METHODOLOGY
              </p>
              <h2 className="text-[#FFFFFF]">
                Structured, Automated & Risk-Based
              </h2>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-[18px]  sm:mt-10 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4">
            {/* Step 1 */}
            <AnimatedCard
              delay={0.1}
              className="flex min-h-[205px] flex-col bg-[#0B1220] px-5 py-6 sm:px-6 sm:py-7 lg:h-[280px] lg:px-6 lg:py-[26px]"
            >
              <p className="text-[42px] font-bold leading-none tracking-[-1px] text-[#C8912A] sm:text-[50px]">
                01
              </p>

              <div className="mt-6">
                <h3 className="text-[14px] font-semibold leading-[1.5] text-white sm:text-lg">
                  Assessment & Planning
                </h3>
                <p className="mt-4 text-sm leading-[18px] text-[#D1D1D1] sm:text-sm leading-[22px] max-w-[240px]">
                  SDLC and DevOps workflow review, security gap analysis,
                  toolchain evaluation, regulatory requirement mapping, and
                  automation roadmap.
                </p>
              </div>
            </AnimatedCard>

            {/* Step 2 */}
            <AnimatedCard
              delay={0.4}
              className="flex min-h-[205px] flex-col border-t border-[#252C3B] bg-[#0C2023] px-5 py-6 sm:border-l sm:px-6 sm:py-7 lg:min-h-[228px] lg:border-t-[11px] lg:border-t-[#202A32] lg:px-6 lg:py-[26px]"
            >
              <p className="text-[42px] font-bold leading-none tracking-[-1px] text-[#3B82F6] sm:text-[50px]">
                02
              </p>

              <div className="mt-6">
                <h3 className="text-[14px] font-semibold leading-[1.5] text-white sm:text-lg">
                  Toolchain Integration
                </h3>
                <p className="mt-4 text-sm leading-[18px] text-[#D1D1D1] sm:text-sm leading-[22px] lg:max-w-[240px]">
                  SAST, DAST, SCA, IaC, secrets scanning, and container security
                  tools integrated into existing CI/CD pipelines with minimal
                  disruption.
                </p>
              </div>
            </AnimatedCard>

            {/* Step 3 */}
            <AnimatedCard
              delay={0.8}
              className="flex min-h-[205px] flex-col border-t border-[#252C3B] bg-[#0F1424] px-5 py-6 sm:px-6 sm:py-7 lg:min-h-[228px] lg:border-l lg:px-6 lg:py-[26px]"
            >
              <p className="text-[42px] font-bold leading-none tracking-[-1px] text-[#C8912A] sm:text-[50px]">
                03
              </p>

              <div className="mt-6">
                <h3 className="text-[14px] font-semibold leading-[1.5] text-white sm:text-lg">
                  Automation & Implementation
                </h3>
                <p className="mt-4 text-sm leading-[18px] text-[#D1D1D1] sm:text-sm leading-[22px] max-w-[240px]">
                  Policy-as-code deployment, automated vulnerability reporting,
                  cloud security guardrails, and compliance control enforcement.
                </p>
              </div>
            </AnimatedCard>

            {/* Step 4 */}
            <AnimatedCard
              delay={1.1}
              className="flex min-h-[205px] flex-col border-t border-[#252C3B] bg-[#0C2023] px-5 py-6 sm:border-l sm:px-6 sm:py-7 lg:min-h-[228px] lg:border-t-[11px] lg:border-t-[#202A32] lg:px-6 lg:py-[26px]"
            >
              <p className="text-[42px] font-bold leading-none tracking-[-1px] text-[#EC4899] sm:text-[50px]">
                04
              </p>

              <div className="mt-6">
                <h3 className="text-[14px] font-semibold leading-[1.5] text-white sm:text-lg max-w-[200px]">
                  Testing & Validation
                </h3>
                <p className="mt-4 text-sm leading-[18px] text-[#D1D1D1] sm:text-sm leading-[22px]">
                  Penetration testing of pipelines, APIs, cloud, and
                  microservices - fix validation, security gate tuning, and
                  false-positive optimisation.
                </p>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* What You Receive  */}
      <section className="w-full py-14 relative ">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row justify-between gap-10">
          <div className="w-full lg:w-[40%] lg:sticky lg:top-24 lg:self-start lg:h-fi">
            <LeftAnimation>
              <div className="space-y-4 text-center lg:text-left">
                <p className="text-sm sm:text-base font-semibold uppercase text-[#C8912A] sectionheading">
                  What You Receive
                </p>

                <h2 className="text-[#FFFFFF]">
                  Clear, Actionable & Audit-Ready
                </h2>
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

      <section className="w-full py-14 bg-linear-to-b from-[#181E29] to-[#090B211C]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <p className="text-sm sm:text-base font-semibold  uppercase text-[#C8912A] sectionheading">
                Value Adds
              </p>
              <h2 className="text-[#FFFFFF]">
                Beyond Implementation. Building Lasting Security.
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                From DevSecOps strategy and engineering enablement to compliance
                support and continuous improvement, we help teams make security
                an integral part of their development lifecycle.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-7">
            {valueAdd.map((item, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={index}
                className="space-y-3"
              >
                <div className="w-[50px] h-[10px] rounded-lg bg-linear-to-r from-[#C8912A] to-[#6D758F]"></div>
                <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                  {item.heading}
                </h3>
                <p className="text-sm sm:text-base font-normal text-[#D1D1D1]">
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
              <p className="text-sm sm:text-base font-semibold uppercase text-[#C8912A]">
                Why ISECURION
              </p>
              <h2 className="text-[#FEFEFE]">A Trusted DevSecOps Partner</h2>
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
      {/* Global Coverage  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold uppercase text-[#C8912A]">
                Global Coverage
              </p>
              <h2 className="text-[#FFFFFF]">
                DevSecOps Services Across Key Markets
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION delivers DevSecOps consulting, implementation and
                managed services to enterprises worldwide - with regulatory
                alignment for each region.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-6">
            {globalCoverage.map((item, index) => (
              <AnimatedCard
                key={index * 0.15}
                className="relative p-4 space-y-3 rounded-xl bg-[#66666614] border border-[#0B15301F]"
              >
                <div className="absolute left-0 w-[2px] h-[24px] rounded-tr-2xl rounded-br-2xl bg-[#C8912A]"></div>
                <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="text-sm font-normal leading-[25px]  text-[#D1D1D1]">
                  {item.description}
                </p>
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
            DevSecOps
          </>
        }
        description="Common questions about DevSecOps implementation, CI/CD security, cloud security, and compliance - from teams across India, US, UK, EU, GCC, Singapore & Australia."
        faqs={devSecOpsFaqs}
      />

      <InsightCTA
        heading="Secure Your Pipelines, Cloud & Code with Confidence"
        paragraph="Partner with ISECURION for comprehensive DevSecOps implementation, CI/CD security, and compliance automation aligned with global standards."
        buttons={[
          {
            href: "/company/contact",
            content: (
              <>
                Get Started Today
                <Icon icon="ep:right" width={20} aria-hidden="true" />
              </>
            ),
          },
        ]}
      />
    </div>
  );
}

export default DevSecops;
