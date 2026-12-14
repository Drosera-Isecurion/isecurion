"use client";
import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";
import { useFormRedirect } from "../../../lib/formRedirect";
import { owaspGenaiSecurity } from "../../../services/api/contact";

const CONTACT_URL = "/company/contact";
const VAPT_URL = "/services/vulnerability-assessment-penetration-testing";

interface QuoteFormData {
  email: string;
  companyname: string;
  phoneNumber: string;
  need: string;
  message: string;
  consent: boolean;
}

type Item = { title: string; description: string };
type IconItem = Item & { icon: string };

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const serviceOptions = [
  "GenAI VAPT (LLM & Agentic Testing)",
  "GenAI Red Teaming",
  "OWASP-Aligned Threat Modeling",
  "GenAI Asset Discovery & Risk Profiling",
  "Secure DevSecOps for AI Pipelines",
  "Runtime Monitoring & Incident Response",
  "Compliance & Audit Readiness (ISO 42001)",
  "GenAI Security Training",
];

const resources: Item[] = [
  {
    title: "OWASP Top 10 for LLM Applications",
    description:
      "Prioritized list of the most critical security risks in LLM-powered applications, from prompt injection to insecure plugins.",
  },
  {
    title: "OWASP Top 10 for Agentic AI",
    description:
      "Specialized guidance for autonomous AI systems that can plan, reason, and take actions across multiple tools and APIs.",
  },
  {
    title: "GenAI Red Teaming Guide",
    description:
      "Practical methodology for adversarial testing of LLMs and AI agents to uncover vulnerabilities before attackers do.",
  },
  {
    title: "CISO Checklist for GenAI",
    description:
      "Executive-level governance framework for securing GenAI adoption across the enterprise.",
  },
];

const differences = [
  {
    label: "Natural language processing:",
    text: "Systems interpret human language, which attackers can manipulate through carefully crafted prompts.",
  },
  {
    label: "Dynamic content generation:",
    text: "Outputs are created in real-time based on context, making it difficult to predict or validate responses.",
  },
  {
    label: "Tool interaction:",
    text: "AI agents can execute API calls, query databases, and interact with external systems based on their reasoning.",
  },
  {
    label: "Context-based decisions:",
    text: "Decisions are made based on training data, system prompts, and user input - all potential attack vectors.",
  },
];

const securityGaps = [
  "No input validation on prompts",
  "Unfiltered model outputs",
  "Over-privileged AI identities",
  "Unvetted training data",
  "No runtime monitoring",
];

const topRisks = [
  {
    title: "Prompt Injection",
    description:
      "Malicious prompts override system instructions, bypass safety controls, manipulate outputs, or extract confidential data.",
    impact: "Data leakage, control bypass, unauthorized actions",
  },
  {
    title: "Sensitive Data Exposure",
    description:
      "AI systems handling proprietary or regulated data may unintentionally expose sensitive information through responses, logs, or training reuse.",
    impact: "Privacy violations, regulatory penalties, reputational damage",
  },
  {
    title: "Model Supply Chain Risks",
    description:
      "Compromised datasets, poisoned pre-trained models, or malicious dependencies can silently alter model behavior.",
    impact: "Backdoors, bias injection, long-term compromise",
  },
  {
    title: "Insecure Integrations",
    description:
      "Weak authentication or excessive permissions in connected APIs and systems can turn AI into a powerful attack vector.",
    impact: "Lateral movement, privilege escalation, data exfiltration",
  },
  {
    title: "Training Data Poisoning",
    description:
      "Malicious or biased data injected during training or fine-tuning embeds hidden behaviors into AI models.",
    impact: "Model integrity loss, persistent vulnerabilities",
  },
  {
    title: "Model Denial of Service (DoS)",
    description:
      "Resource-intensive prompts or abusive usage can exhaust compute capacity, degrading availability or causing outages.",
    impact: "Service disruption, financial loss, SLA violations",
  },
  {
    title: "Insecure Plugin & Extension Design",
    description:
      "Third-party plugins may introduce vulnerable dependencies, excessive permissions, or unsafe execution paths.",
    impact: "Remote code execution, system compromise",
  },
  {
    title: "Excessive Agency",
    description:
      "Overly autonomous AI systems may execute actions without human oversight or approval.",
    impact: "Unauthorized actions, compliance failures",
  },
  {
    title: "Overreliance on AI Outputs",
    description:
      "Blind trust in AI-generated responses can lead to decisions based on hallucinated or manipulated information.",
    impact: "Poor decisions, legal exposure, financial loss",
  },
  {
    title: "Model Theft",
    description:
      "Proprietary models can be extracted through inference abuse, repeated querying, or unauthorized access.",
    impact: "IP theft, loss of competitive advantage",
  },
];

const agenticRisks: IconItem[] = [
  {
    icon: "mdi:sitemap-outline",
    title: "Agent Behavior Hijacking",
    description:
      "Attackers manipulate agent reasoning to execute malicious multi-step workflows that achieve attacker objectives.",
  },
  {
    icon: "mdi:key-outline",
    title: "Identity & Privilege Abuse",
    description:
      "Service identities with excessive permissions enable agents to escalate privileges or impersonate trusted systems.",
  },
  {
    icon: "mdi:link-variant",
    title: "Tool Misuse",
    description:
      "Agents with access to powerful tools (APIs, databases, email) can be tricked into using them for unauthorized purposes.",
  },
];

const lifecycle: Item[] = [
  {
    title: "Governance & Inventory",
    description:
      "Identify all GenAI usage, document models and integrations, define acceptable use policies.",
  },
  {
    title: "Secure Design",
    description:
      "Threat model GenAI systems considering prompt manipulation, data leakage, and agent misuse scenarios.",
  },
  {
    title: "Secure Development",
    description:
      "Protect training pipelines, fine-tuning workflows, and model artifact management.",
  },
  {
    title: "Runtime Controls",
    description:
      "Enforce input validation, output filtering, policy enforcement, and least-privilege tool access.",
  },
  {
    title: "Testing & Red Teaming",
    description:
      "Challenge security assumptions through prompt injection testing, jailbreak testing, and agentic attack simulations.",
  },
  {
    title: "Monitoring & Response",
    description:
      "Log prompts, responses, and agent actions. Detect abnormal behavior and maintain incident response playbooks.",
  },
];

const phaseControls: Item[] = [
  {
    title: "Design Phase",
    description:
      "Use OWASP Top 10 as threat modeling foundation. Map data flows, identify trust boundaries, and document sensitive information handling.",
  },
  {
    title: "Development Phase",
    description:
      "Implement secure prompt templates, validate training data sources, use trusted model repositories, and apply least-privilege principles.",
  },
  {
    title: "Runtime Phase",
    description:
      "Deploy LLM firewalls, filter inputs/outputs, enforce rate limits, implement guardrails, and maintain audit logs.",
  },
  {
    title: "Operations Phase",
    description:
      "Monitor for anomalies, track model drift, maintain incident response procedures, and conduct regular security assessments.",
  },
];

const services = [
  {
    icon: "mdi:magnify",
    title: "GenAI Asset Discovery & Risk Profiling",
    description:
      "We identify all GenAI usage across your organization, including shadow AI and undocumented integrations. This discovery forms the foundation of your GenAI security program.",
    deliverables: "Comprehensive AI inventory, risk scoring, shadow AI report",
  },
  {
    icon: "mdi:sitemap-outline",
    title: "OWASP-Aligned Threat Modeling",
    description:
      "Structured GenAI risk assessments aligned with OWASP guidance. We map your specific use cases to the Top 10 risks and identify priority remediation areas.",
    deliverables: "Threat models, OWASP risk mapping, prioritized roadmap",
  },
  {
    icon: "mdi:bug-outline",
    title: "GenAI VAPT (LLM & Agentic Testing)",
    description:
      "Our GenAI vulnerability assessment and penetration testing goes beyond traditional testing with prompt injection testing, jailbreak attempts, output manipulation validation, API security testing, and agent workflow abuse simulations.",
    deliverables:
      "Technical findings, proof-of-concepts, remediation guidance",
  },
  {
    icon: "mdi:crosshairs-gps",
    title: "GenAI Red Teaming Services",
    description:
      "Realistic adversary simulation targeting your GenAI systems. We test multi-step agent attacks, tool misuse scenarios, identity abuse, and model behavior manipulation.",
    deliverables:
      "Attack scenarios, business impact analysis, detection recommendations",
  },
  {
    icon: "mdi:cog-outline",
    title: "Secure DevSecOps for AI Pipelines",
    description:
      "We integrate security into model training and fine-tuning pipelines, CI/CD workflows, and infrastructure-as-code for AI deployments to prevent insecure models from reaching production.",
    deliverables:
      "Secure pipeline architecture, automation scripts, policy templates",
  },
  {
    icon: "mdi:eye-outline",
    title: "Runtime Monitoring & Incident Response",
    description:
      "Implementation of runtime policy enforcement, AI-aware logging and telemetry, detection rules for abnormal AI behavior, and incident response playbooks specific to GenAI incidents.",
    deliverables: "Monitoring dashboard, detection rules, IR playbooks",
  },
  {
    icon: "mdi:clipboard-check-outline",
    title: "Compliance & Audit Readiness",
    description:
      "We map GenAI controls to ISO 27001, SOC 2, DPDP Act, and ISO 42001 (AI Management Systems) to ensure GenAI adoption doesn't introduce compliance blind spots.",
    deliverables: "Control mapping, gap analysis, compliance roadmap",
  },
  {
    icon: "mdi:account-group-outline",
    title: "GenAI Security Training",
    description:
      "Hands-on training for development teams, security teams, and executives on GenAI security best practices, prompt injection defense, and secure AI development.",
    deliverables: "Training materials, workshops, knowledge transfer sessions",
  },
];

const businessValue: IconItem[] = [
  {
    icon: "mdi:shield-key-outline",
    title: "Protect Sensitive Data",
    description:
      "Prevent data leakage and unauthorized access to proprietary information through AI systems.",
  },
  {
    icon: "mdi:currency-usd",
    title: "Avoid Costly Incidents",
    description:
      "Prevent security breaches, regulatory penalties, and reputational damage from AI vulnerabilities.",
  },
  {
    icon: "mdi:thumb-up-outline",
    title: "Build Customer Trust",
    description:
      "Demonstrate responsible AI deployment that protects customer data and privacy.",
  },
  {
    icon: "mdi:rocket-launch-outline",
    title: "Enable Safe Innovation",
    description:
      "Deploy AI capabilities faster with confidence in security controls and risk management.",
  },
];

const industries: IconItem[] = [
  {
    icon: "mdi:bank",
    title: "Banking & Financial Services",
    description:
      "GenAI security for banking focuses on protecting transaction data, preventing fraud through AI manipulation, and securing AI-powered financial advisory systems. Critical concerns include prompt injection attacks on chatbots handling account information and ensuring AI decisions comply with financial regulations.",
  },
  {
    icon: "mdi:heart-pulse",
    title: "Healthcare",
    description:
      "Healthcare GenAI security addresses PHI protection, securing AI diagnostic tools, and preventing manipulation of treatment recommendations. HIPAA compliance requires special attention to how patient data flows through AI systems and ensuring outputs don't inadvertently expose protected health information.",
  },
  {
    icon: "mdi:credit-card-outline",
    title: "Fintech & Payments",
    description:
      "Fintech GenAI security emphasizes API security for AI-powered services, preventing business logic abuse in AI recommendation engines, and securing autonomous trading or lending decision systems. Agent-based financial systems require robust guardrails to prevent unauthorized transactions.",
  },
  {
    icon: "mdi:office-building",
    title: "Government & Public Sector",
    description:
      "Government GenAI deployments require heightened security due to sensitive data handling and public accountability. Security focuses on preventing AI manipulation that could affect policy decisions, protecting citizen data, and ensuring transparent, auditable AI decision-making processes.",
  },
  {
    icon: "mdi:cart-outline",
    title: "E-Commerce & Retail",
    description:
      "Retail GenAI security addresses protecting customer data in recommendation systems, preventing manipulation of pricing or inventory AI, and securing conversational commerce chatbots. Special attention to preventing attackers from using AI to gain unauthorized discounts or access to customer information.",
  },
  {
    icon: "mdi:briefcase-outline",
    title: "Professional Services",
    description:
      "Professional services firms deploying GenAI for document analysis, client communications, and knowledge management must ensure client confidentiality, prevent cross-contamination of client data, and maintain attorney-client or similar professional privileges in AI interactions.",
  },
];

const timeline = [
  {
    phase: "Week 1: Discovery & Scoping",
    items: [
      "Identify GenAI systems and integrations",
      "Document data flows and trust boundaries",
      "Map to OWASP Top 10 risk categories",
      "Define testing scope and rules of engagement",
    ],
  },
  {
    phase: "Week 2-3: Active Testing",
    items: [
      "Prompt injection and jailbreak testing",
      "API and integration security testing",
      "Agent workflow abuse simulations",
      "Data leakage validation",
      "Model behavior analysis",
    ],
  },
  {
    phase: "Week 4: Reporting & Remediation",
    items: [
      "Detailed findings with proof-of-concepts",
      "Prioritized remediation roadmap",
      "Executive summary for leadership",
      "Technical debriefing with security team",
    ],
  },
  {
    phase: "Ongoing: Continuous Validation",
    items: [
      "Retesting after remediation",
      "Quarterly security assessments",
      "Continuous red teaming programs",
      "Security posture monitoring",
    ],
  },
];

const faqs = [
    {
        question: "1. What is the OWASP GenAI Security Project?",
        answer: (
            <>
                The OWASP GenAI Security Project is an open, community-led initiative focused on securing applications that use Large Language Models (LLMs) and autonomous AI agents. It provides resources like the Top 10 risks, red teaming guides, and security checklists specifically for GenAI systems.
            </>
        ),
    },
    {
        question: "2. Why do GenAI systems need specialized security?",
        answer: (
            <>
                GenAI systems behave differently from traditional applications - they generate probabilistic outputs, interact with multiple tools, and can act autonomously. These characteristics create unique risks like prompt injection, sensitive data leakage, agentic abuse, and model supply chain attacks that traditional security controls cannot fully address.
            </>
        ),
    },
    {
        question: "3. What are prompt injection attacks?",
        answer: (
            <>
                Prompt injection occurs when an attacker manipulates the input to a GenAI system to override its instructions, exfiltrate data, or produce malicious outputs. Without proper defenses, even trusted AI systems can be exploited through carefully crafted prompts that the model cannot distinguish from legitimate instructions.
            </>
        ),
    },
    {
        question: "4. How does ISECURION help secure GenAI systems?",
        answer: (
            <>
                ISECURION provides end-to-end GenAI security services including asset discovery and risk profiling, OWASP-aligned threat modeling, LLM and agentic VAPT, GenAI red teaming, secure AI DevSecOps integration, runtime monitoring and incident response, and compliance mapping for SOC 2, ISO 27001, and DPDP Act.
            </>
        ),
    },
    {
        question: "5. What is agentic AI and why is it riskier?",
        answer: (
            <>
                Agentic AI systems can plan and execute tasks autonomously. Unlike simple chatbots, they can call APIs, modify data, or chain actions together. This creates multi-step attack paths where a compromised agent can execute unauthorized operations while appearing legitimate, significantly increasing both impact and complexity of potential security incidents.
            </>
        ),
    },
    {
        question: "6. How does OWASP recommend securing GenAI?",
        answer: (
            <>
                OWASP recommends a lifecycle-based approach (LLMSecOps) including governance and inventory, secure design and threat modeling, secure development and data controls, runtime security controls, testing and red teaming, and monitoring and incident response.
            </>
        ),
    },
    {
        question: "7. How long does a GenAI security assessment take?",
        answer: (
            <>
                Depending on the size of the deployment, risk profile, and number of agents or models, ISECURION's GenAI VAPT and red teaming assessments typically take 2-4 weeks. This includes discovery, testing, remediation guidance, and reporting.
            </>
        ),
    },
    {
        question: "8. Can GenAI security help with compliance?",
        answer: (
            <>
                Yes. By implementing OWASP-aligned security controls, organizations can map GenAI systems to SOC 2, ISO 27001, ISO 42001, and DPDP Act requirements, ensuring secure AI adoption without introducing compliance gaps.
            </>
        ),
    },
    {
        question: "9. What are the business benefits of securing GenAI?",
        answer: (
            <>
                Securing GenAI protects sensitive data and intellectual property, reduces risk of regulatory penalties and brand damage, builds trust with customers and partners, and enables faster, safer AI innovation. Organizations that invest early gain competitive advantages through responsible AI deployment.
            </>
        ),
    },
    {
        question: "10. What is included in GenAI red teaming?",
        answer: (
            <>
                GenAI red teaming simulates real adversaries targeting your AI systems. It includes testing multi-step agent attacks, tool misuse scenarios, identity and privilege abuse, model behavior manipulation, and data exfiltration paths. The goal is to validate detection capabilities and identify business-impacting vulnerabilities before real attackers do.
            </>
        ),
    },
    {
        question: "11. How is GenAI VAPT different from traditional penetration testing?",
        answer: (
            <>
                GenAI VAPT focuses on AI-specific attack vectors like prompt injection, model behavior manipulation, training data poisoning, and agentic workflow abuse. Traditional penetration testing covers infrastructure and application vulnerabilities but doesn't address the unique behavioral risks of AI systems that operate on probabilities rather than deterministic code.
            </>
        ),
    },
    {
        question: "12. What industries benefit most from GenAI security assessments?",
        answer: (
            <>
                Banking, fintech, healthcare, government, and any industry handling sensitive data or operating under strict compliance requirements benefit significantly. However, any organization deploying customer-facing AI, internal AI copilots, or autonomous AI agents should conduct GenAI security assessments to manage risk effectively.
            </>
        ),
    },
    {
        question: "13. What is shadow AI and why is it dangerous?",
        answer: (
            <>
                Shadow AI refers to AI tools and systems deployed without IT or security oversight. Employees may use public AI services, integrate unsanctioned AI plugins, or deploy unauthorized AI agents, creating data leakage risks, compliance violations, and security blind spots that attackers can exploit.
            </>
        ),
    },
    {
        question: "14. How often should organizations conduct GenAI security assessments?",
        answer: (
            <>
                Initial assessments should be conducted before production deployment. Follow-up assessments are recommended quarterly or after major changes to AI systems, training data, or integrations. High-risk deployments benefit from continuous red teaming programs that provide ongoing validation.
            </>
        ),
    },
    {
        question: "15. What deliverables come from a GenAI security assessment?",
        answer: (
            <>
                Deliverables include an executive summary, detailed technical findings with proof-of-concepts, OWASP Top 10 risk mapping, prioritized remediation roadmap, detection recommendations for security teams, and compliance gap analysis. Some assessments also include remediation workshops to ensure findings are properly addressed.
            </>
        ),
    },
];

/* Outlined squares scattered over the hero, as in the design. */
const heroSquares = [
  "left-[1%] top-[14%]",
  "left-[1%] top-[36%]",
  "left-[8%] top-[36%]",
  "left-[29%] top-[14%]",
  "left-[36%] top-[25%]",
  "left-[43%] top-[14%]",
  "left-[64%] top-[14%]",
  "left-[79%] top-[36%]",
  "left-[93%] top-[25%]",
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

const fieldClassName =
  "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-3.5 text-[13px] text-white outline-none placeholder:text-[#858585] focus:border-[#527FC5]";
const errorBorder = "border-[#EF5555] focus:border-[#EF5555]";
const labelClassName =
  "mb-2 block text-[13px] font-medium text-[#FEFEFE] sm:text-[15px]";
const bodyText = "text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]";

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

function SectionHeader({
  title,
  intro,
  titleClassName = "max-w-[920px]",
}: {
  title: ReactNode;
  intro?: ReactNode;
  titleClassName?: string;
}) {
  return (
    <>
      <h2 className={`text-white ${titleClassName}`}>{title}</h2>
      {intro && <p className={`mt-5 max-w-[1170px] ${bodyText}`}>{intro}</p>}
    </>
  );
}

function SubTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-[Montserrat] text-[19px] font-medium text-white sm:text-[24px]">
      {children}
    </h3>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-white">{children}</strong>;
}

function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-12 flex gap-3 rounded-lg border-l-[3px] border-[#E8A317] bg-[#1A1B1E] px-5 py-5">
      <Icon
        icon="mdi:alert"
        width={22}
        className="mt-0.5 shrink-0 text-[#FACC15]"
      />
      <p className="text-[13px] leading-[1.75] text-[#C9CED8] sm:text-[15px]">
        <strong className="font-semibold text-white">{label}</strong>{" "}
        {children}
      </p>
    </div>
  );
}

/** Two-column grid of outlined cards. */
function OutlineGrid({ items }: { items: Item[] }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
      {items.map((item) => (
        <div
          key={item.title}
          className="h-full rounded-2xl border border-[#1C2537] px-7 py-7 transition-colors duration-300  sm:pb-12"
        >
          <h3 className="text-[17px] font-bold text-white sm:text-[19px]">
            {item.title}
          </h3>
          <p className="mt-2.5 text-[14px] leading-[1.7] text-[#8C97B5] sm:text-[16px]">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Card with a short teal bar on the left edge of the title. */
function AccentCard({ title, description }: Item) {
  return (
    <div className="h-full rounded-lg bg-[#0E1422] px-6 py-6 transition-colors duration-300 sm:pb-14">
      <div className="relative">
        <span className="absolute -left-6 top-0.5 h-5 w-[2px] bg-[#19D3D3]" />
        <h3 className="text-[16px] font-medium leading-snug text-white sm:text-[18px]">
          {title}
        </h3>
      </div>
      <p className="mt-4 max-w-[330px] text-[13px] leading-[1.75] text-[#B6BDCB] sm:text-[15px]">
        {description}
      </p>
    </div>
  );
}

function RoundIcon({ icon, size = 76 }: { icon: string; size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[#2563EB]"
      style={{ width: size, height: size }}
    >
      <Icon icon={icon} width={Math.round(size * 0.38)} />
    </span>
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
  } = useForm<QuoteFormData>({ mode: "onChange" });

  const submit = async (data: QuoteFormData) => {
    setLoading(true);
    try {
      const response = await owaspGenaiSecurity({ ...data, turnstileToken });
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
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_45%_40%_at_50%_0%,rgba(150,40,70,0.55)_0%,transparent_100%),radial-gradient(ellipse_at_35%_45%,#1A2560_0%,#0B1328_50%,#070D1C_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#3A4A6E_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(180deg,black_70%,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block"
        >
          {heroSquares.map((pos) => (
            <span
              key={pos}
              className={`absolute h-20 w-20 border border-[#2A3A8C]/60 ${pos}`}
            />
          ))}
        </div>
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[0.8fr_1.1fr] lg:gap-12 lg:px-8 lg:pb-28">
          <div className="col-span-full">
            <InsightBreadcrumb currentPage="OWASP GenAI Security Project Guide 2025" />
          </div>

          {/* Left column */}
          <div className="lg:pt-2">
            <h1 className="text-[28px] font-semibold leading-[1.35] text-white sm:text-[38px] lg:text-[42px]">
              OWASP GenAI Security Project 2025 Comprehensive Guide to LLM
              Security &amp; AI Red Teaming
            </h1>
            <p className="mt-8 max-w-[460px] text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[18px]">
              Generative AI is transforming business operations - but without
              proper security, it introduces unprecedented risks. The OWASP
              GenAI Security Project provides a comprehensive framework for
              securing Large Language Models (LLMs) and agentic AI systems
              against prompt injection, data leakage, and behavioral
              manipulation.
            </p>
          </div>

          {/* Quote form */}
          <div
            id="quote-form"
            className="h-fit rounded-[23px] border border-white/5 bg-[#202123] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-9"
          >
            <h2 className="text-[18px] font-semibold leading-snug text-white sm:text-[22px]">
              Get Your GenAI Security Quote
            </h2>
            <p className="mt-2 text-[14px] text-[#D9D9D9] sm:text-[18px]">
              Assess your AI security posture in 48 hours.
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
                    Select Service Type
                  </label>
                  <div className="relative">
                    <select
                      id="need"
                      defaultValue=""
                      {...register("need", {
                        required: "Please select a service type",
                      })}
                      className={`${fieldClassName} appearance-none pr-10 ${errors.need ? errorBorder : ""}`}
                    >
                      <option value="" disabled>
                        Select Service Type
                      </option>
                      {serviceOptions.map((o) => (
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

      {/* WHAT IS THE PROJECT */}
      <Section className="mt-6">
        <SectionHeader title="What Is the OWASP GenAI Security Project?" />
        <p className={`mt-6 max-w-[1170px] ${bodyText}`}>
          The <Strong>OWASP GenAI Security Project</Strong> is a
          community-driven initiative that addresses the unique security
          challenges of applications powered by Large Language Models and
          autonomous AI agents. Unlike traditional applications that follow
          deterministic code paths, GenAI systems interpret natural language,
          generate dynamic content, and make context-based decisions -
          creating entirely new attack surfaces.
        </p>
        <Callout label="Critical Insight:">
          Traditional security tools like web application firewalls and static
          code analysis only partially protect GenAI systems. Behavioral risks
          require specialized approaches.
        </Callout>
      </Section>

      {/* KEY RESOURCES */}
      <Section className="mt-10">
        <SectionHeader title="Key OWASP GenAI Resources" />
        <OutlineGrid items={resources} />
        <p className={`mt-12 max-w-[1170px] ${bodyText}`}>
          Throughout this guide, we reference{" "}
          <Strong>
            OWASP GenAI Security, LLM security assessment, GenAI VAPT, and AI
            red teaming
          </Strong>{" "}
          to ensure clarity for security leaders evaluating AI security
          programs.
        </p>
      </Section>

      {/* WHY DIFFERENT */}
      <Section className="mt-10">
        <SectionHeader title="Why GenAI Security Is Fundamentally Different" />
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-2xl bg-[#0B1120] px-6 py-8 shadow-[0_0_40px_rgba(30,60,140,0.08)] sm:px-7">
            <SubTitle>The Behavioral Risk Paradigm</SubTitle>
            <p className="mt-2 text-[14px] leading-[1.7] text-[#C1C7D3] sm:text-[17px]">
              For decades, cybersecurity focused on securing predictable
              systems with defined logic. GenAI systems operate on
              probabilities and context, not deterministic rules. This creates
              behavioral risks that traditional security controls cannot fully
              address.
            </p>
            <div className="mt-10">
              <SubTitle>How GenAI systems differ from traditional applications</SubTitle>
            </div>
            <ul className="mt-8 space-y-6">
              {differences.map((d) => (
                <li
                  key={d.label}
                  className="text-[14px] leading-[1.7] text-[#C1C7D3] sm:text-[17px]"
                >
                  <Icon
                    icon="mdi:check-circle-outline"
                    width={26}
                    className="mr-2 inline-block -translate-y-0.5 align-middle text-[#10B981]"
                  />
                  <strong className="font-semibold text-[#E5E7EB]">
                    {d.label}
                  </strong>{" "}
                  {d.text}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-lg border-l-[3px] border-[#E8A317] bg-[#1A1B1E] px-5 py-5 text-[14px] leading-[1.7] text-[#C9CED8] sm:text-[17px]">
              <strong className="font-semibold text-white">
                Real-world impact:
              </strong>{" "}
              A chatbot can be tricked into revealing confidential data. An AI
              agent can be influenced to misuse legitimate tools. A model can
              unintentionally memorize and expose sensitive training data.
            </div>
          </div>

          <div className="h-fit rounded-2xl bg-[#0B1120] px-6 py-8 shadow-[0_0_40px_rgba(30,60,140,0.08)] sm:px-7">
            <h3 className="text-[18px] font-medium text-[#E5E7EB] sm:text-[22px]">
              Common GenAI security gaps
            </h3>
            <ul className="mt-8 space-y-3">
              {securityGaps.map((g) => (
                <li
                  key={g}
                  className="flex items-center gap-2.5 text-[14px] text-[#C1C7D3] sm:text-[17px]"
                >
                  <Icon
                    icon="mdi:close-circle-outline"
                    width={28}
                    className="shrink-0 text-[#E11D48]"
                  />
                  {g}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex justify-center">
              <Link
                href={VAPT_URL}
                className="rounded-md bg-white px-9 py-3 text-[14px] font-medium text-[#1F2A44] transition hover:bg-[#E6EEFF] sm:text-[15px]"
              >
                Explore GenAI VAPT
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* TOP 10 RISKS */}
      <Section className="mt-10">
        <SectionHeader
          title="OWASP Top 10 GenAI Security Risks"
          intro={
            <>
              The <Strong>OWASP GenAI Security Project</Strong> identifies the
              most critical risks affecting Large Language Models (LLMs) and
              AI-driven applications. These risks are actively exploited in
              production environments and must be addressed before deploying
              GenAI systems at scale.
            </>
          }
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-6">
          {topRisks.map((r, i) => (
            <div
              key={r.title}
              className="h-full rounded-2xl border-l-[3px] border-[#2563EB] bg-[#080F20] px-6 py-6"
            >
              <p className="text-[13px] font-medium tracking-[0.08em] text-[#D5DAE3] sm:text-[14px]">
                LLM-{String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-[19px] font-medium text-white sm:text-[24px]">
                {r.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#C1C7D3] sm:text-[16px]">
                {r.description}
              </p>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#C1C7D3] sm:text-[16px]">
                <strong className="font-semibold text-[#E5E7EB]">Impact:</strong>{" "}
                {r.impact}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* AGENTIC AI */}
      <Section className="mt-10">
        <SectionHeader
          title="Agentic AI: Why the Risk Multiplies"
          intro={
            <>
              Traditional chatbots respond to queries.{" "}
              <Strong>Agentic AI systems actively plan and execute tasks</Strong>{" "}
              - they decide what to do next, choose tools, chain actions
              together, and operate with minimal human oversight. This autonomy
              dramatically increases both capability and risk.
            </>
          }
        />
        <Callout label="Key distinction:">
          A compromised agent can execute unauthorized API calls, modify data,
          or exfiltrate information using legitimate tools - all while
          appearing &quot;authorized&quot; to security systems.
        </Callout>
        <div className="mt-14">
          <SubTitle>OWASP Top Risks for Agentic AI Systems</SubTitle>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {agenticRisks.map((r) => (
            <div
              key={r.title}
              className="flex h-full flex-col items-center rounded-2xl border border-[#1C2537] px-6 py-6 text-center"
            >
              <RoundIcon icon={r.icon} />
              <h3 className="mt-5 text-[17px] font-medium text-white sm:text-[19px]">
                {r.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.6] text-[#C1C7D3] sm:text-[16px]">
                {r.description}
              </p>
            </div>
          ))}
        </div>
        <p className={`mt-12 max-w-[1170px] ${bodyText}`}>
          OWASP emphasizes that agentic systems require stronger governance,
          runtime policy enforcement, deep visibility into agent decisions, and
          continuous red teaming to ensure safe operation.
        </p>
      </Section>

      {/* LLMSECOPS */}
      <Section className="mt-10">
        <SectionHeader
          title="OWASP's Security Lifecycle for GenAI (LLMSecOps)"
          titleClassName="max-w-[760px]"
          intro="OWASP advocates a lifecycle-based approach called LLMSecOps - embedding security across every phase of GenAI development and operation."
        />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lifecycle.map((l) => (
            <AccentCard key={l.title} {...l} />
          ))}
        </div>
        <div className="mt-20">
          <SubTitle>Critical controls at each lifecycle stage</SubTitle>
        </div>
        <OutlineGrid items={phaseControls} />
      </Section>

      {/* HOW ISECURION SECURES */}
      <Section className="mt-10">
        <SectionHeader
          title="How ISECURION Secures GenAI Systems End-to-End"
          titleClassName="max-w-[640px]"
          intro="ISECURION brings together offensive security expertise, secure engineering, and compliance leadership to help organizations adopt GenAI safely. We integrate AI security into existing cybersecurity programs rather than treating it as a separate problem."
        />
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
          {services.map((s) => (
            <div
              key={s.title}
              className="h-full rounded-2xl bg-[#080F20] px-5 py-5 shadow-[0_0_40px_rgba(30,60,140,0.06)]"
            >
              <div className="flex justify-center">
                <RoundIcon icon={s.icon} />
              </div>
              <h3 className="mt-5 text-[19px] font-medium text-white sm:text-[24px]">
                {s.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#C1C7D3] sm:text-[17px]">
                {s.description}
              </p>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#C1C7D3] sm:text-[17px]">
                <strong className="font-semibold text-[#E5E7EB]">
                  Deliverables:
                </strong>{" "}
                {s.deliverables}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* BUSINESS VALUE */}
      <Section className="mt-10">
        <SectionHeader
          title="Business Value of GenAI Security"
          intro="Securing GenAI isn't about slowing innovation - it enables it. Organizations that invest early in GenAI security gain competitive advantages."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {businessValue.map((b) => (
            <div
              key={b.title}
              className="flex h-full flex-col items-center rounded-lg border border-[#1C2537] px-5 py-6 text-center"
            >
              <Icon icon={b.icon} width={34} className="text-[#2563EB]" />
              <h3 className="mt-4 text-[16px] font-semibold text-white sm:text-[19px]">
                {b.title}
              </h3>
              <p className="mt-4 text-[14px] leading-[1.6] text-[#C1C7D3] sm:text-[16px]">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* INDUSTRY USE CASES */}
      <Section className="mt-10">
        <SectionHeader title="Industry-Specific GenAI Security Use Cases" />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <div
              key={ind.title}
              className="h-full rounded-2xl border border-[#1C2537] bg-[#080D1C] px-5 pb-10 pt-5"
            >
              <div className="flex justify-center">
                <span className="flex h-[74px] w-[74px] items-center justify-center rounded-full bg-[#121B2D] text-[#2563EB]">
                  <Icon icon={ind.icon} width={30} />
                </span>
              </div>
              <h3 className="mt-6 text-[18px] font-medium text-white sm:text-[22px]">
                {ind.title}
              </h3>
              <p className="mt-6 text-[14px] leading-[1.7] text-[#C1C7D3] sm:text-[16px]">
                {ind.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* TIMELINE */}
      <Section className="mt-10">
        <SectionHeader
          title="GenAI Security Assessment Timeline & Process"
          intro="A typical ISECURION GenAI security assessment follows a structured approach that delivers actionable results within 2-4 weeks, depending on scope complexity."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {timeline.map((t) => (
            <div
              key={t.phase}
              className="h-full rounded-lg border border-[#1C2537] bg-[#0E1422] px-7 pb-10 pt-8"
            >
              <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#19D3C5] sm:text-[16px]">
                <span className="h-px w-9 bg-[#19D3C5]" />
                {t.phase}
              </p>
              <ul className="mt-5 list-disc space-y-1.5 pl-5 text-[14px] leading-[1.7] text-[#C1C7D3] sm:text-[17px]">
                {t.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <div className="pb-10">
        <FAQSection
          variant="insight"
          title="Frequently Asked Questions: OWASP GenAI Security"
          faqs={faqs}
        />
      </div>

      {/* CTA */}
      <section className="mt-16 rounded-t-[40px] bg-[black]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="max-w-[900px] text-[24px] font-semibold leading-[1.35] text-white sm:text-[42px]">
            Ready to secure your GenAI systems?
          </h2>
          <p className="mt-6 max-w-[1040px] text-[14px] leading-[1.75] text-[#C9CED8] sm:text-[18px]">
            Contact ISECURION to assess your AI security posture and implement
            OWASP-aligned GenAI security controls.
          </p>
          <Link
            href={CONTACT_URL}
            className="mt-12 inline-flex items-center gap-2 rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-7 py-3.5 text-[14px] font-medium text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[15px]"
          >
            Schedule GenAI Security Assessment
            <Icon icon="mdi:arrow-right" width={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Page;
