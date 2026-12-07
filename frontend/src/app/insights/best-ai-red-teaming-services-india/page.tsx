"use client";
import { useRef, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import InsightCTA from "../../../components/ui/InsightCTA";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { bestAiRedTeamingServices } from "../../../services/api/contact";
import { toast } from "react-toastify";
import Link from "next/link";

interface ContactFormData {
  email: string;
  companyname: string;
  phoneNumber: string;
  need: string;
  region?: string;
  turnstileToken: string;
  conset: boolean;
}

const reasons = [
  "What AI red teaming is, and how it differs from VAPT and traditional red teaming",
  "The four testing pillars - supply chain, LLM/agent, deepfake vishing, recon benchmarking",
  "Global regulatory context across NIST AI RMF, EU AI Act, GDPR, CERT-In/DPDP, and APAC frameworks",
  "A full engagement methodology: scoping through executive reporting",
  "Industry-specific guidance for BFSI, healthcare, SaaS, government, and MLOps teams",
  "A vendor-evaluation checklist and the real cost drivers behind AI red teaming pricing",
];

const traditionalTestingGaps = [
  {
    title: "Behavior, Not Just Code",
    description:
      "An LLM-powered app can be free of classic coding flaws and still be trivially manipulated, because the vulnerability lives in how the model interprets natural language - not in its source code.",
  },
  {
    title: "A New Privilege Boundary",
    description:
      'When an agent has tool access, the question isn\'t "can an attacker get in?" but "can an attacker convince the agent, through conversation alone, to misuse access it already has?"',
  },
  {
    title: "Models & Datasets in the Supply Chain",
    description:
      "Very few security teams have provenance controls for models and datasets the way they do for open-source packages - and traditional red teams rarely have the ML pipeline expertise to test for it.",
  },
  {
    title: "Deepfakes Break an Old Assumption",
    description:
      'Voice cloning collapses impersonation from "requires skill and effort" to "requires a short public audio sample." Most finance teams have never tested whether staff would fall for it.',
  },
  {
    title: "Detection Wasn't Tuned for This",
    description:
      "Thousands of automated, short-lived actions against a model pipeline can look like background noise rather than an attack - because nobody has tuned detection for that shape of activity yet.",
  },
  {
    title: "Complementary, Not a Replacement",
    description:
      "Network, application, and human-focused testing remain foundational. AI red teaming closes the blind spot exactly where the business is investing most heavily - its AI systems.",
  },
];

const disciplineComparisonRows = [
  {
    dimension: "Primary Question",
    penetrationTesting:
      "Are there known, exploitable vulnerabilities in this system?",
    traditionalRedTeam:
      "Can a motivated attacker achieve a specific business-impact goal?",
    aiRedTeaming:
      "Can an attacker exploit AI-native behavior, permissions, or trust to achieve a goal?",
  },
  {
    dimension: "Scope",
    penetrationTesting: "Defined systems, applications, or network segments",
    traditionalRedTeam: "Full-scope: network, people, physical, digital",
    aiRedTeaming:
      "LLM products, AI agents, ML pipelines, AI-enabled social engineering",
  },
  {
    dimension: "Typical Techniques",
    penetrationTesting:
      "Vulnerability scanning, exploitation of known CVEs, misconfigurations",
    traditionalRedTeam:
      "Phishing, exploitation, lateral movement, privilege escalation",
    aiRedTeaming:
      "Prompt injection, jailbreaks, tool-call hijacking, model/dataset poisoning, deepfake vishing",
  },
  {
    dimension: "Skillset Required",
    penetrationTesting: "Application and network security testers",
    traditionalRedTeam: "Offensive security specialists, social engineers",
    aiRedTeaming:
      "AI/ML security specialists, LLM red teamers, voice-cloning-aware social engineers",
  },
  {
    dimension: "Typical Duration",
    penetrationTesting: "1-3 weeks depending on scope",
    traditionalRedTeam: "2-4 weeks",
    aiRedTeaming: "3-5 weeks depending on module count",
  },
  {
    dimension: "Where It Fits",
    penetrationTesting: "Foundational, recurring (often annual)",
    traditionalRedTeam: "Periodic, full-scope validation",
    aiRedTeaming:
      "Add-on module, often alongside an existing VAPT/RTaaS retainer",
  },
];

const regulatoryRegions = [
  {
    name: "India",
    description:
      "CERT-In guidelines mandate regular security testing and incident reporting for regulated entities, while the Digital Personal Data Protection (DPDP) Act increasingly shapes how AI systems processing personal data must be governed and tested. NHA's ABDM framework layers additional AI-adjacent testing requirements onto digital health platforms specifically.",
  },
  {
    name: "United States",
    description:
      "The NIST AI Risk Management Framework has become the de facto reference architecture for enterprise AI governance, and several states have enacted or proposed AI-specific disclosure and testing obligations. Financial regulators increasingly expect institutions to demonstrate they have tested AI systems used in credit, fraud, and customer-facing decisions.",
  },
  {
    name: "European Union",
    description:
      "The EU AI Act introduces risk-tiered obligations for AI systems, with the highest-risk categories requiring documented risk assessments, testing, and ongoing monitoring. GDPR continues to apply in parallel wherever AI systems process personal data, making DPIAs and AI red teaming natural companions.",
  },
  {
    name: "United Kingdom",
    description:
      "The UK has taken a principles-based, sector-led approach rather than a single AI-specific statute, meaning expectations are increasingly set by sector regulators (financial services, healthcare) who reference testing and assurance as core components of AI governance.",
  },
  {
    name: "GCC (UAE, Saudi Arabia, Qatar)",
    description:
      "National AI strategies across the UAE and Saudi Arabia are increasingly paired with cybersecurity authority guidance referencing AI system testing, particularly for government-adjacent and critical infrastructure entities building generative AI capability at pace.",
  },
  {
    name: "Singapore & Australia",
    description:
      "Singapore's Model AI Governance Framework and testing toolkits are among the most operationally detailed globally, explicitly encouraging AI red teaming. Australia's AI Ethics Principles and Australian Cyber Security Centre guidance increasingly reference adversarial testing as good practice, especially in financial and critical infrastructure sectors.",
  },
];

const engagementPhases = [
  {
    phase: "Phase 01",
    title: "SCOPING & RULES OF ENGAGEMENT",
    description:
      "Target systems, staging-versus-production boundaries, legal sign-off for any social engineering or deepfake elements, and escalation contacts are defined up front, adapted to the client's local legal and data protection framework. No credible engagement begins without signed rules of engagement.",
  },
  {
    phase: "Phase 02",
    title: "RECONNAISSANCE",
    description:
      "Passive and active reconnaissance, including AI-specific footprint mapping: public model repository exposure, exposed inference endpoints, and references to the client's ML pipeline in CI/CD configuration.",
  },
  {
    phase: "Phase 03",
    title: "MODULE EXECUTION",
    description:
      "The agreed pillar(s) are executed - supply chain compromise attempts, LLM/agent red teaming, deepfake vishing calls, or recon benchmarking - coordinated remotely or on-site depending on the engagement.",
  },
  {
    phase: "Phase 04",
    title: "DETECTION VALIDATION",
    description:
      "Coordination with the client's blue team (or a pure red team exercise, per preference) to establish whether each simulated attack was actually caught, and how quickly.",
  },
  {
    phase: "Phase 05",
    title: "GAP REPORTING & REMEDIATION SUPPORT",
    description:
      "Functional and security findings are documented with clear evidence, severity ratings, and concrete, developer-friendly remediation guidance mapped to the client's specific AI stack.",
  },
  {
    phase: "Phase 06",
    title: "RETEST & EXECUTIVE REPORT",
    description:
      "An optional but strongly recommended retest validates remediation was effective. The final deliverable includes a full attack narrative, pass/fail matrix, detection-gap report, and a board-ready executive summary.",
  },
];

const industrySectorCards = [
  {
    title: "Banking, Financial Services & Insurance (BFSI)",
    icon: "solar:banknote-outline",
    primaryRiskPillar:
      "Deepfake vishing / BEC simulation, LLM/agent red teaming for customer-facing copilots",
    description:
      "Banks and insurers across India, the GCC, and the EU are among the fastest adopters of AI-powered customer service, fraud detection, and underwriting copilots - and simultaneously the most attractive target for deepfake-enabled wire fraud. A single successful voice-cloning attack against a treasury team can cost more than an entire year's security testing budget.",
    focusTitle: "BFSI-Specific AI Red Teaming Focus:",
    focus: [
      {
        title: "Deepfake Vishing Simulation",
        description:
          "Tests whether treasury and finance staff follow out-of-band verification protocols under a cloned-voice wire transfer request",
      },
      {
        title: "LLM Copilot Guardrail Testing",
        description:
          "Prompt injection and jailbreak resistance for customer-facing chatbots and fraud-detection copilots",
      },
      {
        title: "Tool-Call Hijack Testing",
        description:
          "Validates whether an agent with payment or account-action access can be steered into unintended transactions",
      },
      {
        title: "Regulatory Alignment",
        description:
          "Findings mapped to NIST AI RMF (US), EU AI Act/GDPR (EU), CERT-In/DPDP (India), and GCC financial cybersecurity guidance",
      },
    ],
  },
  {
    title: "Healthcare & Digital Health Platforms",
    icon: "fluent-mdl2:health",
    primaryRiskPillar:
      "LLM/agent red teaming, AI supply chain testing for clinical ML pipelines",
    description:
      "Healthcare organizations increasingly deploy AI agents for triage, scheduling, and clinical documentation, often with access to protected health information. In markets like India, this overlaps directly with frameworks such as ABDM, where functional and security testing of digital health APIs is already mandatory - AI red teaming extends that same rigor to the AI layer sitting on top.",
    focusTitle: "Healthcare-Specific AI Red Teaming Focus:",
    focus: [
      {
        title: "Triage & Scheduling Agent Testing",
        description:
          "Excessive-agency testing for agents with patient data access and appointment/action authority",
      },
      {
        title: "Clinical Documentation LLM Testing",
        description:
          "Prompt injection resistance for AI scribes and clinical summarization tools",
      },
      {
        title: "ML Pipeline Provenance Checks",
        description:
          "Model/dataset integrity testing for diagnostic and clinical decision-support pipelines",
      },
      {
        title: "ABDM-Aligned Testing (India)",
        description:
          "Extends WASA-style functional and security rigor to the AI layer atop ABDM integrations",
      },
    ],
  },
  {
    title: "Technology & SaaS Companies",
    icon: "ant-design:cloud-filled",
    primaryRiskPillar:
      "LLM/agent red teaming, AI-accelerated recon benchmarking",
    description:
      "Companies shipping LLM-powered features directly to customers - copilots, chat support, AI search - carry direct product liability exposure if those features can be jailbroken or manipulated into leaking another customer's data. For SaaS companies selling into regulated industries, an AI red teaming report is becoming a standard part of enterprise security due diligence during the sales cycle.",
    focusTitle: "SaaS-Specific AI Red Teaming Focus:",
    focus: [
      {
        title: "Multi-Tenant Session Isolation Testing",
        description:
          "Verifies one customer's conversation context cannot leak into or influence another's session",
      },
      {
        title: "System Prompt Extraction Testing",
        description:
          "Checks whether confidential prompt engineering or internal instructions can be extracted",
      },
      {
        title: "Enterprise Sales Enablement",
        description:
          "A completed AI red team report supports security questionnaire responses and trust-center documentation",
      },
      {
        title: "Recon Benchmarking",
        description:
          "A quantified artifact showing exactly how much faster an AI-driven attacker finds issues than a manual pentester",
      },
    ],
  },
  {
    title: "Government & Public Sector",
    icon: "mdi:bank",
    primaryRiskPillar: "AI supply chain attack simulation",
    description:
      "Government agencies across every region in this guide are experimenting with AI agents for citizen services while facing the highest bar for public accountability if something goes wrong. AI supply chain testing is particularly relevant here, given how much public-sector AI development leans on open-source models and datasets pulled from public repositories.",
    focusTitle: "Government-Specific AI Red Teaming Focus:",
    focus: [
      {
        title: "Model/Dataset Provenance Testing",
        description:
          "Validates whether public-repository-sourced models and datasets are vetted before ingestion",
      },
      {
        title: "Citizen-Service Agent Testing",
        description:
          "Prompt injection and excessive-agency testing for public-facing AI agents",
      },
      {
        title: "Credential Scoping Review",
        description:
          "Tests whether ML pipeline processing workers hold least-privilege cloud/cluster credentials",
      },
      {
        title: "Detection Validation",
        description:
          "Confirms whether public-sector SOC monitoring catches AI-native attack patterns rather than treating them as noise",
      },
    ],
  },
  {
    title: "ML/MLOps & Platform Engineering Teams",
    icon: "mdi:server-network",
    primaryRiskPillar: "AI supply chain attack simulation",
    description:
      "Teams operating the training and inference infrastructure itself - regardless of industry - are the direct audience for the AI supply chain attack simulation pillar. Even organizations with no customer-facing AI product at all can carry significant internal risk if their model pipeline holds broad cloud credentials that a compromised processing node could pivot from.",
    focusTitle: "MLOps-Specific AI Red Teaming Focus:",
    focus: [
      {
        title: "Malicious Model/Dataset Injection Testing",
        description:
          "Attempts to introduce a compromised reference into the training or inference pipeline in a staging",
      },
      {
        title: "Lateral Movement Simulation",
        description:
          "Tests whether a compromised processing node can pivot into wider internal infrastructure",
      },
      {
        title: "Automated-Action Detection Testing",
        description:
          "Validates whether monitoring catches thousands of short-lived automated actions across sandboxes",
      },
      {
        title: "CI/CD Pipeline Footprint Mapping",
        description:
          "Reconnaissance of public model repository exposure and exposed inference endpoints tied to the pipeline",
      },
    ],
  },
];

const usLocations = [
  {
    title: "Recognized Credentials",
    text: "Does the provider hold a government-recognized red team empanelment (such as CERT-In in India) rather than relying solely on self-issued expertise claims?",
  },
  {
    title: "Dedicated AI/ML Specialists",
    text: "Is AI red teaming performed by testers with genuine ML and LLM security background, or a generalist web app tester given a prompt injection cheat sheet?",
  },
  {
    title: "Documented Legal Guardrails",
    text: "For deepfake vishing specifically, does the provider have a clear, written consent and retention process for voice/video content, adapted to your jurisdiction's law?",
  },
  {
    title: "Functional Testing, Not Just Narrative",
    text: "Does the methodology validate whether your approval gates and detection pipelines actually work - not just whether an attack is theoretically possible?",
  },
  {
    title: "Modular Scoping",
    text: "Can you engage a single relevant pillar, rather than being sold a one-size-fits-all package that doesn't match your actual AI footprint?",
  },
  {
    title: "Regional Delivery Capability",
    text: "If you operate across multiple regions, can the provider genuinely deliver - remotely or on-site - with rules of engagement adapted to each jurisdiction's data protection law?",
  },
];

const pricingCostDrivers = [
  {
    driver: "Number of modules in scope",
    explanation:
      "One pillar (e.g. LLM/agent red teaming alone) costs less than a full-suite engagement; most providers bundle discounts for multi-module scopes",
  },
  {
    driver: "Environment complexity",
    explanation:
      "The number of AI integrations, ML pipeline size, and agent tool integrations directly affect reconnaissance and execution time",
  },
  {
    driver: "Deepfake vishing scope",
    explanation:
      "Cloning a real executive's voice with documented consent, versus a generic synthetic persona, affects both cost and lead time",
  },
  {
    driver: "Detection validation depth",
    explanation:
      "Engagements coordinating closely with an internal blue team typically run longer than a pure red-team-only exercise",
  },
  {
    driver: "Retesting",
    explanation:
      "Whether a post-remediation retest is included or purchased separately is a meaningful line item to clarify up front",
  },
];

const isecurionDifferentiators = [
  {
    title: "CERT-In Empanelled Red Team",
    icon: "mdi:check-decagram",
    description:
      "Delivered by the same CERT-In empanelled team behind our existing Red Team Assessment and VAPT practice - not a separate, unaccountable unit.",
  },
  {
    title: "Dedicated AI/ML Specialists",
    icon: "mdi:robot-outline",
    description:
      "Supply chain and LLM/agent testing is handled by a distinct AI/ML security specialist role - not generalist testers repurposed for AI.",
  },
  {
    title: "Modular by Design",
    icon: "mdi:puzzle",
    description:
      "Engage a single pillar or the full suite, scoped to your actual AI footprint rather than a one-size-fits-all package.",
  },
  {
    title: "ISO 27001:2022 Certified",
    icon: "mdi:shield-check",
    description:
      "Our own ISMS is ISO 27001:2022 certified, so your confidential model code, prompts, and infrastructure access are handled securely throughout.",
  },
  {
    title: "Genuine Global Delivery",
    icon: "mdi:earth",
    description:
      "Offices in Bangalore and Kolkata, a US presence in Illinois, with engagements delivered - remotely or on-site - across the US, UK, Europe, GCC, Singapore, and Australia.",
  },
  {
    title: "Functional Plus Security Testing",
    icon: "mdi:format-list-bulleted",
    description:
      "We validate whether your AI controls work correctly and whether they hold up under attack - in one integrated engagement.",
  },
];

const faqs = [
  {
    question: "What is AI red teaming?",
    answer:
      "Definition: AI red teaming is a structured security testing practice that simulates real-world attacks against AI systems - large language models, AI agents, and machine learning pipelines - to uncover exploitable weaknesses before adversaries do.\n\nWhat It Covers: Prompt injection, jailbreak testing, tool-call hijacking, AI supply chain attacks, and AI-enabled social engineering such as deepfake vishing.\n\nWhy It's Different: It measures not just whether an attack is technically possible, but whether the organization's people, processes, and monitoring actually catch it.",
  },
  {
    question:
      "How is AI red teaming different from traditional red teaming or penetration testing?",
    answer:
      "Traditional Focus: Traditional red teaming and penetration testing focus on networks, applications, and human behavior - phishing, exploitation, lateral movement.\n\nAI Red Teaming Focus: Specifically targets AI-native attack surfaces - LLM guardrails, agentic tool-calling permissions, model and dataset integrity in ML pipelines, and AI-generated impersonation such as cloned voices.\n\nRelationship: The two disciplines are complementary rather than substitutes - most organizations run both.",
  },
  {
    question: "Which companies need AI red teaming services?",
    answer:
      "Any organization running an LLM-powered chatbot or copilot, an AI agent with tool or function-calling access, or an ML training and inference pipeline should consider AI red teaming.\n\nSectors Most Exposed: Banks, fintechs, insurers, healthcare providers, government agencies, SaaS companies, and any enterprise where a wire transfer or sensitive action depends on voice or video confirmation.",
  },
  {
    question: "Is AI red teaming available outside India?",
    answer:
      "Yes - Global Delivery: ISECURION delivers AI red teaming and AI-Augmented Red Team engagements to clients in India, the United States, the United Kingdom, the European Union, the GCC (UAE, Saudi Arabia, Qatar), Singapore, and Australia.\n\nEngagement Model: Remote engagement and on-site delivery, coordinated across time zones by a dedicated engagement lead.",
  },
  {
    question:
      "What regulatory frameworks does AI red teaming help with globally?",
    answer:
      "Depending on the region, AI red teaming findings support alignment with:\n\n- United States: NIST AI Risk Management Framework and emerging state-level AI laws\n- Europe: The EU AI Act and GDPR\n- United Kingdom: The UK's principles-based, sector-led AI governance approach\n- India: CERT-In guidelines and the DPDP Act\n- GCC: Emerging national AI governance frameworks\n- Singapore: The Model AI Governance Framework\n- Australia: AI Ethics Principles and ACSC guidance",
  },
  {
    question: "What are the main categories of AI red teaming testing?",
    answer:
      "Four Main Pillars:\n- AI supply chain attack simulation against ML pipelines\n- LLM and agent red teaming covering prompt injection and jailbreaks\n- Deepfake vishing and business email compromise simulation\n- AI-accelerated reconnaissance benchmarking comparing automated attacker speed against manual baselines",
  },
  {
    question: "How do I choose the best AI red teaming company?",
    answer:
      "Look for a provider with:\n- Recognized red team credentials such as CERT-In empanelment\n- Dedicated AI/ML security specialists rather than generalist testers\n- A methodology combining functional testing with attack simulation\n- Documented legal and ethical guardrails for deepfake and social engineering work\n- A track record across regulated industries in your region",
  },
  {
    question: "How much does AI red teaming cost?",
    answer:
      "Cost depends on which modules are in scope - AI supply chain testing, LLM/agent red teaming, deepfake vishing simulation, or recon benchmarking - and on the complexity of the environment being tested.\n\nMost providers price per module with bundling discounts for multi-module engagements; request a scoped quote for an accurate figure.",
  },
  {
    question: "How long does an AI red teaming engagement take?",
    answer:
      "A typical AI red teaming engagement runs three to five weeks, covering scoping and rules of engagement, reconnaissance, module execution, detection validation with the client's blue team, and a final reporting and remediation phase - regardless of the client's location.",
  },
  {
    question:
      "Can AI red teaming be added to an existing VAPT or red team retainer?",
    answer:
      "Yes. AI red teaming is typically offered as a modular add-on to an existing VAPT or Red Team as a Service (RTaaS) retainer, allowing organizations to extend an existing security testing program to cover AI-specific attack surfaces without starting a separate vendor relationship.",
  },
  {
    question: "Why choose ISECURION as our AI red teaming partner?",
    answer:
      "ISECURION Differentiators:\n- CERT-In empanelled red team - not a separate, unaccountable AI unit\n- Dedicated AI/ML security specialists, not generalist testers repurposed for AI\n- 500+ completed VAPT and compliance engagements globally\n- ISO 27001:2022 certified ISMS protecting your confidential model code and infrastructure access\n- Genuine global delivery across India, the US, UK, Europe, GCC, Singapore, and Australia\n- Modular scoping - engage one pillar or the full suite, matched to your actual AI footprint",
  },
];

const fieldClassName =
  "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-2.5 text-xs text-white outline-none placeholder:text-[#858585] focus:border-[#527FC5]";

function page() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    mode: "onSubmit",
  });
  // this is the api calling
  const submit = async (data: ContactFormData) => {
    setLoading(true);
    try {
      const response = await bestAiRedTeamingServices({
        ...data,
        turnstileToken,
      });
      if (response.status === 200) {
        toast.success(response.message);
        reset();
        setTurnstileToken("");
        turnstileRef.current?.reset();
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="min-h-screen overflow-hidden bg-[#050B16] text-white max-sm:[&_p]:leading-[1.7]">
      <section className="relative bg-[linear-gradient(to_bottom,#010513_0%,#3E1E1D_50%,#010513_100%)] bg-cover bg-center pb-10">
        <div className="mx-auto max-w-7xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#12467A]/20 blur-[100px]"
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-9 sm:px-6 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-8 lg:py-14">
            <div className="col-span-full">
              <InsightBreadcrumb currentPage="Best AI Red Teaming Services in India" />
            </div>
            <div className="flex flex-col">
              <h1>
                Traditional Red Teaming Wasn't Built to Test AI. That's the Gap.
              </h1>
              <p className="mt-3 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[440px]">
                A network penetration test doesn't tell you whether your
                customer support chatbot can be tricked into revealing another
                customer's data. A traditional red team engagement doesn't tell
                you whether your finance team would wire money on a cloned-voice
                instruction. ISECURION's AI-Augmented Red Team exists
                specifically to close that gap - with one accountable, CERT-In
                empanelled team, scoped module by module to your actual AI
                footprint.
              </p>

              <h3 className="mt-5 text-[14px] font-bold text-white sm:text-[17px] 2xl:text-[20px]">
                What This Comprehensive Guide Covers:
              </h3>
              <ul className="mt-4 space-y-3">
                {reasons.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#BEC8D6] sm:text-[14px]"
                  >
                    <span className="mt-1 flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-[#8DBA47] text-[8px] font-bold text-[#0B1005]">
                      ✓
                    </span>
                    {reason}
                  </li>
                ))}
              </ul>
            </div>

            <div
              id="quote-form"
              className="h-fit rounded-[23px] border border-white/5 bg-[#202123] p-4 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-6"
            >
              <h3 className="text-[16px] leading-[22px] font-semibold text-white sm:text-[18px] 2xl:text-[22px]">
                Get Your Free AI Red Team Scoping Call
              </h3>
              <p className="mt-3 text-[12px] font-medium leading-[32px] text-[#D9D9D9] sm:text-[13px] 2xl:text-[18px]">
                Get a tailored AI security scope within 24 hours.
              </p>

              <form className="mt-8 space-y-3" onSubmit={handleSubmit(submit)}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Work Email */}
                  <div>
                    <label
                      htmlFor="work-email"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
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
                      className={`${fieldClassName} ${
                        errors.email
                          ? "border border-[#EF5555] focus:border-[#EF5555]"
                          : ""
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label
                      htmlFor="company-name"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Company Name <span className="text-[#EF5555]">*</span>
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
                        validate: (value) =>
                          value.trim() !== "" || "Company name is required",
                      })}
                      className={`${fieldClassName} ${
                        errors.companyname
                          ? "border border-[#EF5555] focus:border-[#EF5555]"
                          : ""
                      }`}
                    />
                    {errors.companyname && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.companyname.message}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Phone / WhatsApp <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="phone"
                      placeholder="+91..."
                      type="tel"
                      {...register("phoneNumber", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^[0-9]+$/,
                          message: "Only numbers are allowed",
                        },
                        minLength: {
                          value: 7,
                          message: "Enter a valid phone number",
                        },
                      })}
                      className={`${fieldClassName} ${
                        errors.phoneNumber
                          ? "border border-[#EF5555] focus:border-[#EF5555]"
                          : ""
                      }`}
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.phoneNumber.message}
                      </p>
                    )}
                  </div>

                  {/* Primary AI Footprint */}
                  <div>
                    <label
                      htmlFor="need"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Primary AI Footprint{" "}
                      <span className="text-[#EF5555]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="need"
                        className={`${fieldClassName} appearance-none pr-10 ${
                          errors.need
                            ? "border border-[#EF5555] focus:border-[#EF5555]"
                            : ""
                        }`}
                        {...register("need", {
                          required: "Please select Primary AI Footprint",
                        })}
                      >
                        <option value="">Primary AI Footprint</option>
                        <option value="LLM-Powered Chatbot / Copilot">
                          LLM-Powered Chatbot / Copilot
                        </option>
                        <option value="AI Agent with Tool/Function-Calling Access">
                          AI Agent with Tool/Function-Calling Access
                        </option>
                        <option value="ML Training / Inference Pipeline">
                          ML Training / Inference Pipeline
                        </option>
                        <option value="Exposed to Deepfake Fraud Risk">
                          Exposed to Deepfake Fraud Risk
                        </option>
                        <option value="Full Suite - All Modules">
                          Full Suite - All Modules
                        </option>
                        <option value="Not Sure - Need a Consultation">
                          Not Sure - Need a Consultation
                        </option>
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

                  {/* Region */}
                  <div className="col-span-full">
                    <label
                      htmlFor="region"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Region <span className="text-[#EF5555]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="region"
                        className={`${fieldClassName} appearance-none pr-10 ${
                          errors.region
                            ? "border border-[#EF5555] focus:border-[#EF5555]"
                            : ""
                        }`}
                        {...register("region", {
                          required: "Please select your region",
                        })}
                      >
                        <option value="">Region</option>
                        <option value="India">India</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Europe">Europe</option>
                        <option value="UAE / Saudi Arabia / Qatar (GCC)">
                          UAE / Saudi Arabia / Qatar (GCC)
                        </option>
                        <option value="Singapore">Singapore</option>
                        <option value="Australia">Australia</option>
                        <option value="Other">Other</option>
                      </select>
                      <Icon
                        icon="mdi:chevron-down"
                        width={20}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
                      />
                    </div>
                    {errors.region && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.region.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Turnstile */}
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

                {/* Consent */}
                <div className="flex items-start gap-2 pt-2">
                  <input
                    id="consent"
                    type="checkbox"
                    {...register("conset", {
                      required:
                        "Please accept the Terms of Use and Privacy Policy",
                    })}
                    className={`mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4] ${
                      errors.conset ? "outline outline-1 outline-[#EF5555]" : ""
                    }`}
                  />
                  <div>
                    <label
                      htmlFor="consent"
                      className="text-[10px] leading-[1.6] text-[#AEB7C7] sm:text-[11px] 2xl:text-[12px]"
                    >
                      By clicking submit below, you agree to our Terms of Use
                      and Privacy Policy. You consent to ISECURION Technology &
                      Consulting Pvt. Ltd. storing and processing the
                      information submitted above to provide the requested
                      content.
                    </label>
                    {errors.conset && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.conset.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-8 flex h-11 sm:h-14 w-full items-center justify-center rounded-[10px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[15px] 2xl:text-[18px]"
                >
                  {loading ? "Submitting..." : "Get Your Free Scoping Call"}
                  {!loading && <span className="ml-1.5">→</span>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#060D1B] pt-10 sm:pt-20">
        <section className="border-y border-white/5 bg-[#091222]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              ["4", "Distinct AI Red Teaming Pillars Covered"],
              [
                "7",
                "Regions Served: India, US, EU, UK, GCC, Singapore, Australia",
              ],
              ["3-5 Wks", "Typical Engagement Duration"],
              ["500+", "Completed VAPT & Compliance Engagements"],
            ].map(([value, label], index) => (
              <div
                key={label}
                className={`px-3 py-2 text-center sm:px-5 ${
                  index > 1 ? "border-t border-white/10 lg:border-t-0" : ""
                }`}
              >
                <p
                  className={`text-[24px] text-left font-medium sm:text-[30px] 2xl:text-[42px] ${
                    [
                      "text-[#0F66EA]",
                      "text-[#C8912A]",
                      "text-[#3B9E6A]",
                      "text-[#E24B4A]",
                    ][index]
                  }`}
                >
                  {value}
                </p>
                <p className="mt-1 text-[11px] text-left text-[#B1B2B4] leading-[21px] sm:text-[12px]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[749px]">
            What is AI Red Teaming? Definition, Scope & Why It Matters
          </h2>
          <div className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            <p>
              AI red teaming is the practice of simulating realistic,
              goal-oriented attacks against AI systems and the processes built
              around them, in order to find exploitable weaknesses before real
              adversaries do. It borrows its name and much of its methodology
              from traditional red teaming - the discipline of emulating a
              motivated attacker rather than simply scanning for known
              vulnerabilities - but it is applied specifically to large language
              models (LLMs), AI agents, machine learning training and inference
              pipelines, and the human processes that increasingly rely on
              AI-generated or AI-verified content.
            </p>
            <p>
              Unlike a compliance checklist exercise, AI red teaming is
              adversarial by design. Testers adopt the mindset and techniques of
              a real attacker - attempting prompt injection, manipulating an
              agent's tool permissions, or cloning a voice to test a
              wire-transfer approval process - and then measure not just whether
              the attack technically succeeds, but whether the organization's
              people, processes, and monitoring actually catch it. That second
              half is often the more revealing part of the exercise: many
              organizations discover an attack was technically possible and that
              nobody knew it was happening until the red team said so.
            </p>
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[1038px]">
            Why US, EU, GCC & APAC Organizations Are Prioritizing AI Red Teaming
            Now
          </h2>
          <ul className="mt-7 list-disc space-y-3 pl-5 text-[13px] leading-6 text-[#BFC4CE] sm:mt-8 sm:space-y-4 sm:text-[15px] sm:leading-7">
            <li className="pl-0.5">
              <strong className="font-semibold text-[#F3F4F6]">
                Real-World Precedent:
              </strong>{" "}
              Documented AI supply chain compromises involving malicious
              models/datasets on public repositories, and indirect prompt
              injection hijacking AI browsing agents
            </li>
            <li className="pl-0.5">
              <strong className="font-semibold text-[#F3F4F6]">
                Deepfake Fraud Losses:
              </strong>{" "}
              Voice-cloning-enabled business email compromise has already cost
              global enterprises multi-million-dollar losses
            </li>
            <li className="pl-0.5">
              <strong className="font-semibold text-[#F3F4F6]">
                Regulatory Momentum:
              </strong>{" "}
              Regulators from Washington to Brussels to New Delhi are actively
              developing AI risk management expectations that reference
              adversarial testing
            </li>
            <li className="pl-0.5">
              <strong className="font-semibold text-[#F3F4F6]">
                Product Liability:
              </strong>{" "}
              SaaS companies shipping LLM features carry direct exposure if
              those features can be jailbroken or leak another customer&apos;s
              data
            </li>
            <li className="pl-0.5">
              <strong className="font-semibold text-[#F3F4F6]">
                Thin Vendor Market:
              </strong>{" "}
              Genuinely capable AI red teaming providers combining ML expertise,
              LLM red teaming, and consented social engineering are rare - most
              &quot;AI security testing&quot; offerings are a narrow slice
              rebranded
            </li>
          </ul>

          <aside className="mt-12 rounded-xl border-l-4 border-[#00D7D0] bg-[#071A29] px-5 py-6 sm:mt-16 sm:px-8 sm:py-8">
            <h3 className="text-[17px] font-semibold leading-6 text-[#0F66EA] sm:text-[20px] sm:leading-7">
              Three Overlapping Risk Categories AI Red Teaming Addresses
            </h3>
            <p className="mt-4 text-[13px] leading-6 text-[#BFC4CE] sm:text-[15px] sm:leading-7 2xl:text-[16px]">
              <strong className="font-semibold text-[#F3F4F6]">
                AI as the target:
              </strong>{" "}
              The AI system itself - a model, a dataset, a training pipeline -
              is what the attacker wants to compromise, steal, or poison.{" "}
              <strong className="font-semibold text-[#F3F4F6]">
                AI as the attack surface:
              </strong>{" "}
              The AI system is the entry point - a chatbot, copilot, or agent
              manipulated into unintended actions or data leakage.{" "}
              <strong className="font-semibold text-[#F3F4F6]">
                AI as the weapon:
              </strong>{" "}
              Generative AI is used by the attacker - a cloned voice, an
              AI-accelerated recon tool - against your organization&apos;s
              people and processes. A comprehensive engagement addresses all
              three, scoped to what&apos;s actually relevant to your
              environment.
            </p>
          </aside>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[869px]">
            Why Traditional Red Teaming & Penetration Testing Fall Short for AI
          </h2>

          <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Traditional red team assessments and penetration testing remain
            essential - nothing here suggests otherwise. But they were designed
            around a specific model of how systems fail: a network has a
            perimeter, an application has inputs and outputs, and a human can be
            phished. AI systems break several of the assumptions that model is
            built on.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-8 md:grid-cols-2 md:gap-5">
            {traditionalTestingGaps.map(({ title, description }) => (
              <article
                key={title}
                className="rounded-[19] border border-[#96A5FF29] bg-[#060D1B] p-5 sm:p-6"
              >
                <h3 className="text-[13px] font-semibold leading-5 text-white sm:text-[14px] 2xl:text-[19px]">
                  {title}
                </h3>
                <p className="mt-2 text-[12px] leading-5 text-[#9AA6CB] sm:text-[13px] sm:leading-[28px] 2xl:text-[16px]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[869px]">
            AI Red Teaming vs Red Team Assessment vs Penetration Testing
          </h2>

          <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            These three disciplines are often confused, and vendors aren't
            always precise about the distinctions. The table below reflects how
            ISECURION scopes each discipline in practice.
          </p>

          <div
            role="region"
            aria-label="Comparison of penetration testing, traditional red team assessments, and AI red teaming"
            tabIndex={0}
            className="mt-7 hidden overflow-x-auto rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8A7] lg:block"
          >
            <table className="w-full min-w-[820px] border-collapse text-left text-[12px] leading-5 sm:text-[14px] sm:leading-7 2xl:text-[16px]">
              <thead className="text-white">
                <tr>
                  <th
                    scope="col"
                    className="w-[150px] bg-gradient-to-r from-[#0764D3] to-[#00B8A7] px-4 py-3 font-semibold"
                  >
                    Dimension
                  </th>
                  <th
                    scope="col"
                    className="w-[28%] bg-gradient-to-r from-[#0764D3] to-[#00B8A7] px-4 py-3 font-semibold"
                  >
                    Penetration Testing / VAPT
                  </th>
                  <th
                    scope="col"
                    className="w-[28%] bg-gradient-to-r from-[#0764D3] to-[#00B8A7] px-4 py-3 font-semibold"
                  >
                    Traditional Red Team Assessment
                  </th>
                  <th
                    scope="col"
                    className="bg-gradient-to-r from-[#0764D3] to-[#00B8A7] px-4 py-3 font-semibold"
                  >
                    AI Red Teaming
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D2738] text-[#C3C7D0]">
                {disciplineComparisonRows.map((row) => (
                  <tr key={row.dimension}>
                    <th
                      scope="row"
                      className="px-4 py-3 font-semibold text-[#D6D9E0]"
                    >
                      {row.dimension}
                    </th>
                    <td className="px-4 py-3">{row.penetrationTesting}</td>
                    <td className="px-4 py-3">{row.traditionalRedTeam}</td>
                    <td className="px-4 py-3">{row.aiRedTeaming}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-7 space-y-4 lg:hidden">
            {disciplineComparisonRows.map((row) => (
              <article
                key={row.dimension}
                className="rounded-xl border border-[#19253A] bg-[#070F1F] p-4 sm:p-5"
              >
                <h3 className="text-[14px] font-semibold leading-5 text-white sm:text-[16px]">
                  {row.dimension}
                </h3>
                <dl className="mt-3 space-y-3">
                  {[
                    ["Penetration Testing / VAPT", row.penetrationTesting],
                    ["Traditional Red Team Assessment", row.traditionalRedTeam],
                    ["AI Red Teaming", row.aiRedTeaming],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="border-t border-[#1D2738] pt-3 first:border-0 first:pt-0"
                    >
                      <dt className="text-[11px] font-semibold leading-5 text-[#63CEC7] sm:text-[12px]">
                        {label}
                      </dt>
                      <dd className="mt-1 text-[13px] leading-6 text-[#C3C7D0] sm:text-[14px]">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <aside className="mt-10 flex gap-3 rounded-xl border-l-4 border-[#E3A51E] bg-[#191A1D] px-4 py-5 sm:mt-14 sm:gap-4 sm:px-5 sm:py-6">
            <Icon
              icon="mdi:alert"
              width={22}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#F4B72A]"
            />
            <p className="text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7 2xl:text-[18px]">
              <strong className="font-semibold text-white">
                The Practical Takeaway:
              </strong>{" "}
              These three disciplines are not competing for the same budget line
              - they are complementary layers. An organization with a mature
              VAPT and red team program that has never scoped AI-specific
              testing has a real, measurable gap, and it's usually the newest
              and fastest-growing part of its attack surface.
            </p>
          </aside>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[869px]">
            Global Regulatory Landscape Shaping AI Red Teaming
          </h2>
          <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            AI red teaming has moved from "interesting idea" to "board agenda
            item" quickly because regulators in every major market are actively
            developing AI risk management expectations, and testing is
            consistently part of the emerging picture. This is a practical
            orientation, not legal advice - organizations should consult
            qualified counsel for specific obligations.
          </p>
          <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-8 md:grid-cols-2">
            {regulatoryRegions.map(({ name, description }) => (
              <article
                key={name}
                className="rounded-[11px] border-t-4 border-t-[#006AFF] bg-[#0E1623] p-5 sm:p-6"
              >
                <h3 className="flex items-center gap-2 text-[17px] font-extrabold leading-6 text-[#006AFF] sm:text-[19px]">
                  <Icon
                    icon="mdi:flag"
                    width={20}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  {name}
                </h3>
                <p className="mt-3 text-[12px] leading-6 text-[#D1D1D1] sm:text-[14px] sm:leading-[26px] 2xl:text-[14px]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[749px]">
            Engagement Timeline: How the Best AI Red Teaming Programs Are Run
          </h2>
          <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Regardless of which pillars are in scope, a properly run AI red
            teaming engagement follows a consistent structure. Organizations
            evaluating providers should expect to see each of these phases
            explicitly, not compressed into a vague "we'll test your AI"
            proposal.
          </p>

          <ol className="relative mx-auto mt-14 w-full max-w-[920px] before:absolute before:bottom-8 before:left-[13px] before:top-0 before:w-px before:bg-[#164B4A] md:mt-16 md:before:bottom-0 md:before:left-1/2 md:before:-translate-x-1/2">
            {engagementPhases.map((item, index) => (
              <li
                key={item.phase}
                className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 pb-8 last:pb-0 md:min-h-[141px] md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] md:gap-x-0 md:pb-0"
              >
                <span className="z-10 col-start-1 row-start-1 flex h-[28px] w-[28px] items-center justify-center border border-[#087D76] bg-[#050B16] text-[13px] font-medium text-[#10C9C0] md:col-start-2 md:justify-self-center">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div
                  className={`col-start-2 row-start-1 ${
                    index % 2 === 0
                      ? "md:col-start-1 md:pr-7 md:text-right"
                      : "md:col-start-3 md:pl-7 md:text-left"
                  }`}
                >
                  <p className="text-[12px] font-semibold tracking-[0.12em] text-[#10C9C0] sm:text-[15px]">
                    {item.phase}
                  </p>
                  <h3 className="mt-1 text-[16px] font-medium leading-[1.35] text-[#F5F6FA] sm:text-[23px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-[1.65] text-[#B8BEC9] sm:text-[15px] sm:leading-[1.6]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <aside className="mt-10 rounded-xl border-l-4 border-[#0FEADB] bg-[#0E1623] px-5 py-5 sm:mt-12 sm:px-6 sm:py-6">
            <h3 className="flex items-center gap-2 text-[14px] font-semibold leading-6 text-[#0FEADB] sm:text-[19px]">
              <Icon
                icon="mdi:information"
                width={20}
                aria-hidden="true"
                className="shrink-0"
              />
              Functional Testing Is the Half Most Reports Skip
            </h3>
            <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
              A genuine AI red teaming engagement validates{" "}
              <strong className="font-semibold text-[#F3F4F6]">both</strong>{" "}
              whether an attack is technically possible{" "}
              <strong className="font-semibold text-[#F3F4F6]">and</strong>{" "}
              whether the organization&apos;s functional controls - approval
              gates, escalation workflows, provenance checks - actually work as
              designed. A report that only says &quot;we successfully jailbroke
              your chatbot&quot; without addressing whether your escalation
              process would have caught it is only telling half the story.
              Standard engagements run{" "}
              <strong className="font-semibold text-[#F3F4F6]">
                3-5 weeks
              </strong>{" "}
              end-to-end, regardless of the client&apos;s location.
            </p>
          </aside>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[749px]">
            Industry-Wise Coverage: Who Needs AI Red Teaming Most
          </h2>
          <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            While any organization with a live AI footprint carries some
            exposure, certain sectors face a materially higher and more urgent
            risk profile - both because of what they expose and the regulatory
            scrutiny they already sit under.
          </p>
          <div className="mt-7 space-y-5 sm:mt-8">
            {industrySectorCards.map((card) => (
              <article
                key={card.title}
                className="rounded-xl border-l-4 border-[#006AFF] bg-[#0E1623] p-5 sm:p-7"
              >
                <h3 className="flex items-start gap-2 text-[19px] font-bold leading-7 text-[#006AFF] sm:items-center sm:text-[24px] sm:leading-8">
                  <Icon
                    icon={card.icon}
                    width={24}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 sm:mt-0"
                  />
                  {card.title}
                </h3>
                <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
                  <strong className="font-semibold text-[#F3F4F6]">
                    Primary Risk Pillar:
                  </strong>{" "}
                  {card.primaryRiskPillar}
                </p>
                <p className="mt-4 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
                  {card.description}
                </p>
                <h4 className="mt-5 text-[15px] font-semibold leading-6 text-[#F3F4F6] sm:text-[18px]">
                  {card.focusTitle}
                </h4>
                <ul className="mt-3">
                  {card.focus.map((item, index) => (
                    <li
                      key={item.title}
                      className={`flex items-start gap-3 py-3 ${
                        index < card.focus.length - 1
                          ? "border-b border-[#263142]"
                          : ""
                      }`}
                    >
                      <Icon
                        icon="mdi:check-circle"
                        width={22}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[#10C9A8]"
                      />
                      <p className="text-[13px] leading-6 text-[#C3C7D0] sm:text-[15px] sm:leading-7">
                        <strong className="font-semibold text-[#F3F4F6]">
                          {item.title}:
                        </strong>{" "}
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[749px]">
            How to Choose the Best AI Red Teaming Company
          </h2>
          <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Because "AI red teaming" is a new and loosely defined market, buyers
            should apply real scrutiny before signing a statement of work. The
            following checklist reflects the questions worth asking any
            provider, including ISECURION.
          </p>

          <div className="mt-[42px] grid gap-x-[28px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-[42px]">
            {usLocations.map((location) => (
              <article
                key={location.title}
                className="relative min-h-[150px] rounded-[8px] border border-[#0B15301F] self-stretch p-4 sm:p-5 lg:p-[20px] bg-[#66666614]"
              >
                <h3 className="-ml-4 border-l-[3px] border-[#0FEADB] pl-4 text-[12px] font-medium leading-[1.4] text-white sm:-ml-5 sm:pl-5 sm:text-[15px] sm:leading-[27px] 2xl:text-[18px] lg:-ml-[20px] lg:pl-[20px]">
                  {location.title}
                </h3>
                <p className="mt-[18px] text-[12px] leading-[1.65] text-[#D1D1D1] sm:text-[13px] 2xl:text-[15px]">
                  {location.text}
                </p>
              </article>
            ))}
          </div>

          <aside className="mt-10 flex gap-3 rounded-xl border-l-4 border-[#E3A51E] bg-[#191A1D] px-4 py-5 sm:mt-14 sm:gap-4 sm:px-5 sm:py-6">
            <Icon
              icon="mdi:alert"
              width={22}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#F4B72A]"
            />
            <p className="text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7 2xl:text-[18px]">
              <strong className="font-semibold text-white">
                A Red Flag Worth Watching For:
              </strong>{" "}
              Any provider that proposes AI red teaming as a single
              undifferentiated line item, with no discussion of which of the
              four pillars actually applies to your environment, is likely
              offering a narrow, repackaged service rather than a genuine AI red
              teaming capability.
            </p>
          </aside>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[749px]">
            What AI Red Teaming Costs, and What Drives the Price
          </h2>

          <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Pricing for AI red teaming varies meaningfully by scope, and any
            provider quoting a fixed number without first understanding your AI
            footprint should be treated with some skepticism. The primary cost
            drivers are consistent across the market:
          </p>

          <div
            role="region"
            aria-label="AI red teaming cost drivers"
            tabIndex={0}
            className="mt-7 hidden overflow-x-auto rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8A7] lg:block"
          >
            <table className="w-full border-collapse text-left text-[13px] leading-6 sm:text-[14px] sm:leading-7 2xl:text-[16px]">
              <thead className="text-white">
                <tr>
                  <th
                    scope="col"
                    className="w-[210px] bg-gradient-to-r from-[#0764D3] to-[#00B8A7] px-4 py-3 font-semibold"
                  >
                    Cost Driver
                  </th>
                  <th
                    scope="col"
                    className="bg-gradient-to-r from-[#0764D3] to-[#00B8A7] px-4 py-3 font-semibold"
                  >
                    Why It Matters
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D2738] text-[#C3C7D0]">
                {pricingCostDrivers.map(({ driver, explanation }) => (
                  <tr key={driver}>
                    <th
                      scope="row"
                      className="px-4 py-3 font-semibold text-[#D6D9E0]"
                    >
                      {driver}
                    </th>
                    <td className="px-4 py-3">{explanation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-7 space-y-4 lg:hidden">
            {pricingCostDrivers.map(({ driver, explanation }) => (
              <article
                key={driver}
                className="rounded-xl border border-[#19253A] bg-[#0E1623] p-4 sm:p-5"
              >
                <h3 className="text-[14px] font-semibold leading-5 text-white sm:text-[16px]">
                  {driver}
                </h3>
                <p className="mt-2 text-[13px] leading-6 text-[#C3C7D0] sm:text-[14px]">
                  {explanation}
                </p>
              </article>
            ))}
          </div>

          <aside className="mt-10 rounded-xl border-l-4 border-[#0FEADB] bg-[#0E1623] px-5 py-5 sm:mt-12 sm:px-6 sm:py-6">
            <h3 className="text-[16px] font-semibold leading-6 text-[#0FEADB] sm:text-[19px]">
              General Orientation
            </h3>
            <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
              Standard AI red teaming engagements run{" "}
              <strong className="font-semibold text-white">
                three to five weeks
              </strong>{" "}
              end-to-end, covering scoping through final reporting - though the
              specific timeline and cost for your organization will depend on
              the factors above. The right approach is always to start with a
              scoping conversation rather than requesting a number in isolation.
            </p>
          </aside>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[749px]">
            Why Enterprises Choose ISECURION for AI Red Teaming
          </h2>

          <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            ISECURION built its{" "}
            <Link
              href="/services/ai-augmented-red-team"
              className="text-[#0F66EA] underline"
            >
              AI-Augmented Red Team
            </Link>{" "}
            service line specifically to close the gap this guide has described
            - and we believe it's currently the most differentiated addition to
            our RTaaS portfolio, in part because so few CERT-In empanelled firms
            anywhere are scoping this category with the depth it deserves.
          </p>
          <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-8 md:grid-cols-2 xl:grid-cols-3">
            {isecurionDifferentiators.map(({ title, icon, description }) => (
              <article
                key={title}
                className="h-full rounded-[11px] border-t-4 border-t-[#006AFF] bg-[#0E1623] p-5 sm:p-6"
              >
                <h3 className="flex items-start gap-2 text-[17px] font-bold leading-6 text-[#006AFF] sm:text-[19px]">
                  <Icon
                    icon={icon}
                    width={22}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  />
                  {title}
                </h3>
                <p className="mt-3 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-7">
                  {description}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-7 text-[13px] leading-6 text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            If your organization runs an LLM-powered product, an AI agent with
            tool access, or an ML training pipeline - anywhere in the world -
            the honest starting point is a scoping conversation, not a generic
            proposal. Read the full service scope on our{" "}
            <Link
              href="/services/ai-augmented-red-team"
              className="text-[#0F66EA] underline"
            >
              AI-Augmented Red Team
            </Link>{" "}
            services page, or use the form above to talk through your specific
            AI footprint.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[682px]">
            Frequently Asked Questions: AI Red Teaming Services
          </h2>
          <div className="mt-8 space-y-[15px]">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-[6px] border border-[#17252E] bg-[#070D1A]"
              >
                <summary className="flex min-h-[54px] cursor-pointer list-none items-stretch justify-between text-[12px] font-medium text-[#E4E9F1] marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 flex-1 items-center px-3 py-3 font-medium text-[13px] sm:px-4 sm:text-[15px] 2xl:text-[18px]">
                    {faq.question}
                  </span>
                  <span className="flex w-12 shrink-0 items-center justify-center bg-[#191F2A] text-[24px] font-light text-[#D8DBE1] sm:w-[58px]">
                    <span className="transition-transform group-open:rotate-45 text-[22px]">
                      +
                    </span>
                  </span>
                </summary>
                <p className="whitespace-pre-line border-t border-[#17252E] px-3 py-4 text-[13px] leading-[1.7] text-[#AAB5C5] sm:px-4 sm:text-[14px] 2xl:text-[16px]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <InsightCTA
        heading="Ready to Find Out Where Your AI Systems Are Actually Exposed?"
        paragraph="From LLM/agent red teaming to AI supply chain testing, deepfake vishing simulation, and AI-accelerated recon benchmarking - ISECURION's AI-Augmented Red Team helps you find the gaps before an attacker does, anywhere in the world."
        buttons={[
          {
            href: "/services/ai-augmented-red-team",
            content: <>View AI-Augmented Red Team Services</>,
          },
        ]}
      ></InsightCTA>
    </main>
  );
}

export default page;
