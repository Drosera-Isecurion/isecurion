"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";
import { redTeanServices2025 } from "../../../services/api/contact";

interface QuoteFormData {
  email: string;
  companyName: string;
  assessment: string;
  consent: boolean;
  turnstileToken: string;
}

const assessmentOptions = [
  "Full-Scope Red Team Assessment",
  "External Attack Simulation",
  "Internal / Assumed Breach Red Team",
  "Cloud Red Team Assessment",
  "Social Engineering & Phishing",
  "Physical Red Teaming",
  "Purple Team Exercise",
  "Continuous Adversary Simulation",
];

const linkClass =
  "text-[#2F7BFF] underline underline-offset-2 hover:text-[#6EA2FF]";

const pillars = [
  {
    icon: "mdi:bullseye",
    title: "Goal-Oriented",
    text: "The Red Team assessment seeks outcomes, not just vulnerabilities.",
  },
  {
    icon: "mdi:account-group",
    title: "People & Process",
    text: "Includes social engineering and physical tests as part of the Red Team assessment.",
  },
  {
    icon: "mdi:chart-bar",
    title: "Measurable",
    text: "Maps outcomes to KPIs like MTTD and MTTR after the Red Team assessment.",
  },
];

const phases = [
  [
    "Scoping & ROE",
    "Define scope, off-limits systems, escalation contacts and legal authorizations for the Red Team assessment.",
  ],
  [
    "Recon & Threat Modeling",
    "Collect OSINT and model likely attacker personas for the Red Team assessment.",
  ],
  [
    "Initial Access",
    "Phishing, exploit chains, supply-chain vectors used carefully in the Red Team assessment.",
  ],
  [
    "Lateral Movement",
    "Privilege escalation and AD/cloud identity abuse during the Red Team assessment.",
  ],
  [
    "Persistence & Exfil",
    "Controlled persistence and simulated exfiltration to measure detection during the Red Team assessment.",
  ],
  [
    "Report & Purple Team",
    "Actionable remediation, MITRE ATT&CK mapping, and Purple Team follow-up post-Red Team assessment.",
  ],
];

const keyActivities = [
  [
    "Recon & Target Validation",
    "OSINT, subdomain enumeration, cloud tenant inventory, and third-party exposure checks that inform the Red Team assessment TTP selection.",
  ],
  [
    "Phishing Campaigns",
    "Spear-phishing and credential harvesting campaigns executed safely as part of a Red Team assessment to measure human risk.",
  ],
  [
    "Cloud Exploitation",
    "IAM abuse, excessive permissions, and lateral movement across cloud services included in a cloud-focused Red Team assessment.",
  ],
  [
    "Physical Tests & Pretexting",
    "When in scope, physical Red Teaming (tailgating, badge cloning, pretext visits) is run under strict ROE during the Red Team assessment.",
  ],
];

type AccentCard = { title: string; text: string; icon?: string };

const ttps: AccentCard[] = [
  {
    icon: "mdi:mailbox-outline",
    title: "Phishing & Credential Harvesting",
    text: "Spear-phishing and credential harvesting are frequent initial access vectors simulated during a Red Team assessment to test user awareness and detection rules.",
  },
  {
    icon: "mdi:cloud-upload",
    title: "Cloud Privilege Abuse",
    text: "Privilege escalation in cloud environments via misconfigured roles and service principals is commonly tested during Red Team cloud security assessment engagements.",
  },
  {
    icon: "mdi:account-cancel-outline",
    title: "Identity & Directory Attacks",
    text: "AD attacks such as Kerberoasting, NTLM relay, and abuse of privileged accounts are replicated during a Red Team assessment to test identity defenses.",
  },
  {
    icon: "mdi:cog-outline",
    title: "Supply Chain & Third-Party",
    text: "Red Team assessments can simulate third-party compromise or supply-chain threats to measure vendor-risk management effectiveness.",
  },
  {
    icon: "mdi:alert-outline",
    title: "Web & API Exploits",
    text: "Business-logic flaws, injection vectors, and API misuse are exploited in a controlled manner during the Red Team assessment to show data or account compromise scenarios.",
  },
  {
    icon: "mdi:shield-alert-outline",
    title: "Ransomware Emulation",
    text: "Ransomware-like behaviors (non-destructive) can be simulated during a Red Team assessment to test backups, recovery, and containment workflows.",
  },
];

const industries: AccentCard[] = [
  {
    title: "Banking & Financial Services",
    text: "A Red Team assessment for banks focuses on transaction flows, payment systems, and lateral movement risks inside payments infrastructure.",
  },
  {
    title: "Fintech",
    text: "Fintech Red Team assessments prioritize API business logic abuse, authentication bypass and real-time transaction integrity tests.",
  },
  {
    title: "Healthcare",
    text: "Healthcare Red Team assessment exercises test PHI exfiltration paths, medical device security, and ransomware readiness.",
  },
  {
    title: "Critical Infrastructure & OT",
    text: "OT Red Team assessments emulate nation-state TTPs and test segmentation barriers between IT and OT networks.",
  },
  {
    title: "Government & Defence",
    text: "High-fidelity adversary simulation helps agencies validate national security posture and sensitive system protections during a Red Team assessment.",
  },
  {
    title: "Retail & E-Commerce",
    text: "Commerce-focused Red Team assessments check payment flows, session security, and supply-chain dependencies that could lead to customer-impacting breaches.",
  },
];

const toolsReporting = [
  [
    "Frameworks & Mapping",
    "MITRE ATT&CK mapping is standard for Red Team assessments to ensure findings are actionable by detection engineering teams.",
  ],
  [
    "Reporting & Playbooks",
    "Deliverables include executive summaries, attack chains, PoC artifacts (safe), and Purple Team playbook sessions post-Red Team assessment.",
  ],
  [
    "Controlled Tooling",
    "Custom adversary simulation toolsets and carefully configured open-source tools (non-destructive) are used during Red Team assessment engagements.",
  ],
  [
    "Evidence & Validation",
    "Secure evidence capture and verification steps show the detection team what to hunt for and how to validate remediation after the Red Team assessment.",
  ],
];

const kpis = [
  [
    "Mean Time to Detect (MTTD)",
    "Measure baseline before Red Team assessment and target improvements after remediation.",
  ],
  [
    "Mean Time to Respond (MTTR)",
    "Validate IRP performance through tabletop exercises and live response during the Red Team assessment.",
  ],
  [
    "Critical Findings Closed",
    "Percentage of high-priority Red Team assessment findings remediated in a given period.",
  ],
  [
    "Detection Coverage",
    "Increase in MITRE-mapped coverage per Red Team assessment cycle.",
  ],
  [
    "Executive Risk Score",
    "Reduction in measured business risk after Red Team assessment and remediation.",
  ],
];

type TileCard = { icon: string; color?: string; text: string };

const roeItems: TileCard[] = [
  {
    icon: "mdi:map-marker",
    text: "List of in-scope networks, IPs, domains, cloud tenants",
  },
  {
    icon: "mdi:account-multiple",
    text: "People and roles eligible for social engineering tests",
  },
  {
    icon: "mdi:close-circle",
    color: "text-[#E24B4A]",
    text: "Off-limits systems and data (PII/PHI exclusions if required)",
  },
  { icon: "mdi:message-processing", text: "Escalation & communication plan" },
  { icon: "mdi:cog", text: "Production safety measures & rollback plans" },
];

const caseStudies = [
  [
    "Bank - API Transaction Logic Flaw",
    "During a Red Team assessment for a retail bank, testers found an exploitable API flow that allowed replayed transactions under certain retry conditions. The Red Team assessment produced a safe PoC and enabled the bank to implement transaction nonces and stronger server-side validation. Detection rules were added to the SIEM to flag similar patterns.",
  ],
  [
    "Fintech - Credential Misuse",
    "A fintech Red Team assessment discovered weak token rotation and session management that could be abused to initiate unauthorized transfers. The Red Team assessment led to immediate fixes, token expiry tightening, and enhanced monitoring for anomalous fund movement.",
  ],
  [
    "Healthcare - Backup & Recovery Deficiency",
    "In a healthcare Red Team assessment, simulated ransomware-style encryption in a lab highlighted that the organization's backup verification process had gaps. The remediation plan from the Red Team assessment included offline backup checks, verified restores, and a schedule for recovery drills.",
  ],
];

const vendorChecks: TileCard[] = [
  { icon: "mdi:badge-account", text: "Enterprise references in your industry" },
  {
    icon: "mdi:notebook-check-outline",
    text: "Sample reports and MITRE ATT&CK mapping examples",
  },
  {
    icon: "mdi:shield-half-full",
    text: "Clear rules of engagement and safety processes",
  },
  {
    icon: "mdi:sync",
    text: "Post-engagement Purple Teaming and remediation support",
  },
  {
    icon: "mdi:infinity",
    text: "Options for continuous adversary simulation or retainers",
  },
];

const pricingModels: AccentCard[] = [
  {
    title: "Fixed Price",
    text: "Best for well-defined scope & predictable budget for a single Red Team assessment.",
  },
  {
    title: "Retainer / Continuous",
    text: "Continuous adversary simulation for mature SOCs seeking ongoing Red Team assessment validation.",
  },
  {
    title: "Hybrid",
    text: "Fixed baseline + optional escalation add-ons for deeper exploit work during the Red Team assessment.",
  },
];
const faqs = [
  {
    question: "1. What is a Red Team assessment?",
    answer: (
      <>
        A Red Team assessment is a full-scope adversary simulation that
        emulates real-world attackers to test detection, response, and business
        impact. A Red Team assessment blends technical exploitation, social
        engineering, and physical security testing to provide realistic
        validation of security posture.
      </>
    ),
  },
  {
    question:
      "2. Red Team assessment vs penetration testing - what's the difference?",
    answer: (
      <>
        Penetration testing focuses on discovery and exploitation of
        vulnerabilities within a defined scope. A Red Team assessment uses
        stealth, persistence, and multi-vector approaches targeted at achieving
        business objectives to test detection and response beyond mere
        vulnerability enumeration.
      </>
    ),
  },
  {
    question: "3. What industries need a Red Team assessment?",
    answer: (
      <>
        High-risk and regulated industries like banking, fintech, healthcare,
        government, and critical infrastructure particularly benefit from Red
        Team assessment services. However, any enterprise seeking realistic
        validation of detection and response capabilities should consider a
        Red Team assessment.
      </>
    ),
  },
  {
    question: "4. Can Red Team assessments include social engineering?",
    answer: (
      <>
        Yes. Social engineering (spear-phishing, vishing, pretexting) is
        commonly included in Red Team assessment scopes to assess human risk
        and the effectiveness of security awareness programs.
      </>
    ),
  },
  {
    question:
      "5. Is a Red Team assessment safe to run against production?",
    answer: (
      <>
        When performed by experienced providers under a clear ROE and with
        safety controls, a Red Team assessment can be safely executed in
        production. The ROE specifies off-limits systems, escalation procedures,
        and rollback plans to prevent harm.
      </>
    ),
  },
  {
    question: "6. How long does a Red Team assessment take?",
    answer: (
      <>
        Durations vary: focused Red Team assessment engagements 2 to 4 weeks;
        full-scope enterprise Red Team assessment engagements 6 to 12 weeks;
        continuous adversary simulation is an ongoing model for mature
        programs.
      </>
    ),
  },
  {
    question: "7. What deliverables come from a Red Team assessment?",
    answer: (
      <>
        Deliverables typically include an executive summary, attack chains
        mapped to MITRE ATT&CK, prioritized remediation, detection gaps, PoC
        artifacts (safe), and a Purple Team remediation workshop to implement
        improvements after the Red Team assessment.
      </>
    ),
  },
  {
    question:
      "8. Will a Red Team assessment help with SOC 2, ISO 27001 or PCI DSS audits?",
    answer: (
      <>
        Yes. Evidence from Red Team assessment engagements can support audit
        readiness by demonstrating practical control effectiveness and SOC
        capabilities for auditors of SOC 2, ISO 27001, and PCI DSS.
      </>
    ),
  },
  {
    question: "9. How do you measure success for a Red Team assessment?",
    answer: (
      <>
        Measure improvements in MTTD, MTTR, number of critical findings
        closed, detection coverage based on MITRE ATT&CK mapping, and
        business-risk reduction after remediation from the Red Team assessment.
      </>
    ),
  },
  {
    question:
      "10. What is adversary simulation vs breach & attack simulation?",
    answer: (
      <>
        Adversary simulation (Red Team assessment) is a human-led exercise
        emulating specific threat actors. Breach and attack simulation often
        refers to automated, continuous tools that emulate common techniques;
        both are valuable components of a mature security program.
      </>
    ),
  },
  {
    question: "11. Are Red Team assessments legal?",
    answer: (
      <>
        Yes, when authorized by the organization and governed by contracts and
        ROE. Legal counsel should review high-risk tests and data privacy
        implications prior to a Red Team assessment.
      </>
    ),
  },
  {
    question:
      "12. What is included in a Red Team cloud security assessment?",
    answer: (
      <>
        A Red Team cloud security assessment targets IAM misconfigurations,
        insecure service principals, lateral movement across cloud services,
        and exfiltration pathways via cloud storage, all mapped to
        cloud-specific MITRE techniques.
      </>
    ),
  },
  {
    question:
      "13. Should I run Red Team assessment before or after VAPT?",
    answer: (
      <>
        Both are complementary: VAPT helps identify surface vulnerabilities
        that a Red Team assessment may leverage, while a Red Team assessment
        validates detection and response. Many organizations run VAPT first,
        then a Red Team assessment to measure real-world impact.
      </>
    ),
  },
  {
    question:
      "14. Do Red Team assessments include Purple Team sessions?",
    answer: (
      <>
        Yes, a recommended model includes a Purple Team remediation and
        detection tuning session after the Red Team assessment to operationalize
        detections discovered during the exercise.
      </>
    ),
  },
  {
    question:
      "15. What are realistic objectives for a Red Team assessment?",
    answer: (
      <>
        Examples: exfiltrate a subset of non-production data, escalate to a
        domain admin account, simulate fraud via an API abuse vector, or
        validate ransomware containment capabilities - objectives should
        align to business risk and be approved in scope for the Red Team
        assessment.
      </>
    ),
  },
  {
    question: "16. How much does a Red Team assessment cost?",
    answer: (
      <>
        Costs depend on scope, duration, and complexity. Expect higher costs
        for large enterprise environments, OT/ICS testing, or highly targeted
        nation-state emulation. Ask vendors for fixed-price and retainer
        options for Red Team assessment services.
      </>
    ),
  },
  {
    question:
      "17. What happens if the Red Team assessment causes an outage?",
    answer: (
      <>
        A robust ROE includes rollback plans and test windows. If an impact
        occurs, the Red Team must immediately execute the escalation process
        and remediate any unintended effects. Choose an experienced provider
        to minimize such risks during a Red Team assessment.
      </>
    ),
  },
  {
    question: "18. Can my internal team run a Red Team assessment?",
    answer: (
      <>
        Internal red teams can run assessments but independent third-party
        Red Team assessment vendors bring fresh adversary perspectives and
        impartial reporting. Many mature organizations combine internal and
        external Red Team assessment programs for continuous maturity.
      </>
    ),
  },
  {
    question:
      "19. What evidence should a Red Team assessment report contain?",
    answer: (
      <>
        Evidence should include redacted PoC artifacts, log excerpts showing
        attack paths, MITRE ATT&CK mapping, timestamps, and recommended
        detection content for SIEM to validate remediation after the Red Team
        assessment.
      </>
    ),
  },
  {
    question: "20. What are the next steps after a Red Team assessment?",
    answer: (
      <>
        Typical next steps: implement prioritized remediation tickets, run
        Purple Team detection tuning, conduct a retest or follow-up Red Team
        assessment, and consider continuous adversary simulation for ongoing
        validation.
      </>
    ),
  },
];

const sectionClass = "mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8";
const h2Class =
  "max-w-[920px] text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]";
const h3Class = "text-[20px] font-medium text-white sm:text-[24px]";
const leadClass =
  "mt-4 text-[13px] leading-[1.8] text-[#C2C9D6] sm:text-[16px] sm:leading-[31px] 2xl:text-[18px]";
const fieldClass =
  "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#0C0507] px-3.5 text-[14px] text-white outline-none placeholder:text-[#C2C2C2] focus:border-[#527FC5]";
const labelClass = "mb-2 block text-[14px] text-white sm:text-[16px]";

function AccentGrid({ cards }: { cards: AccentCard[] }) {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <article key={c.title} className="rounded-[6px] bg-[#0E1522] py-6 pr-6">
          <h3 className="flex items-center justify-between gap-3 border-l-2 border-[#19D3D3] pl-6 text-[16px] font-medium text-white sm:text-[18px]">
            {c.title}
            {c.icon && (
              <Icon
                icon={c.icon}
                aria-hidden="true"
                className="shrink-0 text-[30px] text-[#19D3D3]"
              />
            )}
          </h3>
          <p className="mt-5 pl-6 text-[13px] leading-[1.75] text-[#C2C9D6] sm:text-[15px]">
            {c.text}
          </p>
        </article>
      ))}
    </div>
  );
}

function OutlineGrid({ items }: { items: string[][] }) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2">
      {items.map(([title, text]) => (
        <article
          key={title}
          className="rounded-[16px] border border-[#1C2638] bg-[#070C17] p-6 pb-10 sm:p-8 sm:pb-10"
        >
          <h3 className="text-[16px] font-semibold text-white sm:text-[20px]">
            {title}
          </h3>
          <p className="mt-2 text-[13px] leading-[1.75] text-[#9AA6BD] sm:text-[16px]">
            {text}
          </p>
        </article>
      ))}
    </div>
  );
}

function TileGrid({ items }: { items: TileCard[] }) {
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => (
        <div
          key={t.text}
          className="flex flex-col items-center rounded-[6px] bg-[#1A1F2B] px-5 py-6 text-center"
        >
          <Icon
            icon={t.icon}
            aria-hidden="true"
            className={`text-[32px] ${t.color ?? "text-[#1F6BFF]"}`}
          />
          <p className="mt-3 max-w-[320px] text-[15px] font-semibold leading-[1.5] text-white sm:text-[18px]">
            {t.text}
          </p>
        </div>
      ))}
    </div>
  );
}

function Page() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const { success, failure } = useFormRedirect();
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteFormData>({ mode: "onChange" });

  const submit = async (data: QuoteFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }
    setLoading(true);
    try {
      const response = await redTeanServices2025({ ...data, turnstileToken });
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
    <main className="min-h-screen overflow-hidden bg-[#070D1A] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0A1633] via-[#162246] to-[#3A1E28]">
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
          <InsightBreadcrumb currentPage="Red Team Assessment Services - Adversary Simulation, Breach & Attack Testing" />
          <div className="mt-12 grid gap-10 lg:grid-cols-[0.75fr_1fr] lg:gap-14">
            <div>
              <h1 className="text-[28px] font-semibold leading-[1.4] text-white sm:text-[42px]">
                Red Team Assessment Services in 2025
                <br />
                Adversary Simulation, Breach &amp; Attack Playbook
              </h1>
              <p className="mt-8 text-[14px] leading-[1.9] text-[#C1CBDA] sm:text-[18px]">
                Red Team Assessment is the most realistic way to measure and
                improve cyber resilience.
                <br />A Red Team Assessment simulates skilled adversaries who
                combine technical exploitation with social engineering and
                physical testing to validate detection, response, and business
                impact. This guide will walk you through planning, executing,
                measuring, and getting ROI from enterprise Red Team Assessment
                services.
              </p>
              <Link
                href="/company/contact"
                className="mt-10 inline-block rounded-[6px] bg-white px-5 py-3 text-[14px] font-medium text-[#1C2A4A] transition hover:bg-[#E6EEFF] sm:text-[16px]"
              >
                Book a Red Team Assessment →
              </Link>
            </div>

            <div
              id="quote-form"
              className="h-fit scroll-mt-24 rounded-[20px] bg-[#202124] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-9"
            >
              <h2 className="text-[18px] font-semibold text-white sm:text-[22px]">
                Request a Red Team Quote
              </h2>
              <p className="mt-2 text-[13px] text-[#C9CED8] sm:text-[18px]">
                Get a customized assessment plan and timeline.
              </p>
              <form
                className="mt-8 space-y-6"
                onSubmit={handleSubmit(submit)}
                noValidate
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rt-email" className={labelClass}>
                      Work Email <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="rt-email"
                      type="email"
                      placeholder="youremail@company.com"
                      autoComplete="email"
                      {...register("email", {
                        required: "Work email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        },
                      })}
                      className={`${fieldClass} ${errors.email ? "border-[#EF5555]" : ""}`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="rt-company" className={labelClass}>
                      Company Name <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="rt-company"
                      type="text"
                      placeholder="Company name"
                      autoComplete="organization"
                      {...register("companyName", {
                        required: "Company name is required",
                        validate: (value) =>
                          value.trim() !== "" || "Company name is required",
                        pattern: {
                          value: /^[a-zA-Z0-9\s&.,'-]*$/,
                          message: "Please enter a valid company name",
                        },
                      })}
                      className={`${fieldClass} ${
                        errors.companyName
                          ? "!border-[#EF5555] focus:!border-[#EF5555]"
                          : ""
                      }`}
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.companyName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="rt-type" className={labelClass}>
                    Select Assessment Type{" "}
                    <span className="text-[#EF5555]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="rt-type"
                      defaultValue=""
                      {...register("assessment", {
                        required: "Assessment type is required",
                      })}
                      className={`${fieldClass} appearance-none pr-10 ${errors.assessment ? "border-[#EF5555]" : ""}`}
                    >
                      <option value="">Select Assessment Type</option>
                      {assessmentOptions.map((o) => (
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
                  {errors.assessment && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.assessment.message}
                    </p>
                  )}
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
                      id="rt-consent"
                      type="checkbox"
                      {...register("consent", {
                        required:
                          "Please accept the Terms of Use and Privacy Policy",
                      })}
                      className="mt-1 size-4 shrink-0 accent-[#4D78C4]"
                    />
                    <label
                      htmlFor="rt-consent"
                      className="text-[11px] leading-[1.7] text-[#C9CED8] sm:text-[12px]"
                    >
                      By clicking submit below, you agree to our Terms of Use
                      and Privacy Policy. Additionally, you consent to allow
                      ISECURION Technology &amp; Consulting Pvt. Ltd. to store
                      and process the personal information submitted above to
                      provide you the content requested.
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
                  disabled={loading}
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white transition hover:brightness-110 disabled:opacity-70 sm:text-[18px]"
                >
                  {loading ? "Submitting..." : "Get Quote →"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS */}
      <section className={`${sectionClass} sm:pt-24`}>
        <h2 className={h2Class}>What is a Red Team Assessment?</h2>
        <p className={leadClass}>
          A{" "}
          <strong className="font-semibold text-white">
            Red Team Assessment
          </strong>{" "}
          is a goal-oriented, full-scope adversary simulation where skilled
          offensive security operators emulate the tactics, techniques, and
          procedures of real threat actors. A Red Team assessment is distinct
          from traditional penetration testing because it focuses on achieving
          business-impact goals (e.g., data exfiltration, privilege escalation,
          espionage scenarios) rather than simply enumerating vulnerabilities.
        </p>
        <p className={leadClass}>
          A legitimate Red Team assessment combines human creativity, threat
          intelligence, and controlled tooling to produce a realistic
          measurement of detection and response capabilities. A well-run Red
          Team assessment shows whether your SOC and incident response
          procedures would detect and contain a real attack.
        </p>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="flex flex-col items-center text-center"
            >
              <span className="flex size-[70px] items-center justify-center rounded-full bg-[#121826]">
                <Icon
                  icon={p.icon}
                  aria-hidden="true"
                  className="text-[30px] text-white"
                />
              </span>
              <h3 className="mt-4 text-[19px] font-medium text-white sm:text-[22px]">
                {p.title}
              </h3>
              <p className="mt-2 max-w-[330px] text-[13px] leading-[1.7] text-[#C2C9D6] sm:text-[15px]">
                {p.text}
              </p>
            </div>
          ))}
        </div>
        <p className={`${leadClass} mt-14`}>
          Throughout this guide we repeatedly reference Red Team assessment, Red
          Team services, adversary simulation services, and related keywords to
          ensure clarity for CISOs evaluating enterprise testing options. If
          your procurement document calls for a Red Team assessment, this page
          describes what to expect from a vendor and how to measure success.
        </p>
      </section>

      {/* WHY RUN */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Why Run a Red Team Assessment?</h2>
        <p className={leadClass}>
          Organizations choose to commission a Red Team assessment for many
          reasons, including regulatory readiness, ransomware preparedness,
          M&amp;A risk validation, and SOC maturity assessment. A Red Team
          assessment provides evidence that controls and detection capabilities
          are effective against advanced adversaries.
        </p>
        <h3 className={`${h3Class} mt-10`}>
          Top reasons to run a Red Team assessment
        </h3>
        <ul className="mt-6 space-y-5">
          {[
            [
              "Validate detection:",
              "Confirm your SOC detects realistic attacks discovered during the Red Team assessment.",
            ],
            [
              "Test playbooks:",
              "Exercise incident response and IRP procedures as part of the Red Team assessment to find process gaps.",
            ],
            ["Prepare for compliance:", null],
            [
              "Quantify risk:",
              "Translate technical findings from the Red Team assessment into business impact for executives.",
            ],
          ].map(([lead, text]) => (
            <li
              key={lead}
              className="flex items-start gap-3 text-[13px] leading-[1.7] text-white sm:text-[16px]"
            >
              <Icon
                icon="mdi:check-circle-outline"
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[22px] text-[#1F9D55]"
              />
              <p>
                <strong className="font-semibold">{lead}</strong>{" "}
                {text ?? (
                  <>
                    Use Red Team assessment results to evidence control
                    effectiveness for{" "}
                    <Link
                      href="/services/soc-2-compliance"
                      className={linkClass}
                    >
                      SOC 2 Compliance
                    </Link>
                    ,{" "}
                    <Link href="/services/iso-27001" className={linkClass}>
                      ISO 27001
                    </Link>
                    , and PCI DSS audits.
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
        <p className={`${leadClass} mt-10`}>
          In short: a Red Team assessment gives leadership the confidence to
          make risk-informed decisions and helps security teams prioritize
          remediation based on business impact rather than raw CVSS scores.
        </p>
      </section>

      {/* METHODOLOGY */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Red Team Assessment - Methodology &amp; Detailed Process
        </h2>
        <p className={leadClass}>
          Below is a detailed Red Team assessment process flow you can use as a
          template when scoping your engagement or writing a statement of work.
          Each stage is designed to be measurable and defensible.
        </p>
        <ol className="relative mt-14">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[17px] top-0 w-px bg-[#2A3445] md:left-1/2"
          />
          {phases.map(([title, text], i) => {
            const num = String(i + 1).padStart(2, "0");
            const left = i % 2 === 0;
            return (
              <li
                key={title}
                className="relative grid grid-cols-[36px_1fr] gap-5 pb-12 md:grid-cols-[1fr_36px_1fr] md:gap-10"
              >
                <div
                  className={`${left ? "md:col-start-1 md:text-right" : "md:col-start-3"} col-start-2 row-start-1`}
                >
                  <p className="text-[13px] tracking-[0.12em] text-[#19D3B4] sm:text-[15px]">
                    Phase {num}
                  </p>
                  <h3 className="mt-2 text-[18px] font-medium text-white sm:text-[22px]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.75] text-[#B9C1CF] sm:text-[15px]">
                    {text}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="relative col-start-1 row-start-1 flex size-9 items-center justify-center border border-[#1F8F72] bg-[#071712] text-[11px] text-[#19D3B4] md:col-start-2"
                >
                  {num}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      {/* KEY ACTIVITIES */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Key activities during each Red Team assessment phase
        </h2>
        <OutlineGrid items={keyActivities} />
        <p className={`${leadClass} mt-10`}>
          Safety, legality, and minimal production impact are non-negotiable
          constraints that shape every aspect of a Red Team assessment. The ROE
          and strong communication channels protect business continuity while
          enabling realistic adversary simulation.
        </p>
      </section>

      {/* TTPs */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Tactics, Techniques &amp; Procedures (TTPs) Used in Red Team
          Assessments
        </h2>
        <p className={leadClass}>
          Red Team assessment operators emulate TTPs observed in the wild. These
          mapping of TTPs to MITRE ATT&amp;CK helps security teams prioritize
          detection engineering. Common techniques included in a Red Team
          assessment:
        </p>
        <AccentGrid cards={ttps} />
        <p className={`${leadClass} mt-10`}>
          Mapping these techniques to MITRE ATT&amp;CK during the Red Team
          assessment ensures detection engineering teams can close coverage gaps
          and prioritize remediation that reduces the likelihood of real-world
          breaches.
        </p>
      </section>

      {/* INDUSTRIES */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Industry-Specific Red Team Assessment Use Cases
        </h2>
        <AccentGrid cards={industries} />
        <p className={`${leadClass} mt-10`}>
          Each industry requires uniquely tailored scenarios for a Red Team
          assessment - from transaction replay tests for banking to offline
          backup validation for healthcare. Pick a Red Team assessment provider
          who understands your vertical risk profile.
        </p>
      </section>

      {/* TOOLS */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Tools, Frameworks &amp; Reporting in Red Team Assessments
        </h2>
        <p className={leadClass}>
          A high-quality Red Team assessment blends disciplined frameworks with
          careful tooling and clear reporting. Vendors should map every
          simulated action to MITRE ATT&amp;CK and provide detection guidance
          for SOC teams.
        </p>
        <OutlineGrid items={toolsReporting} />
      </section>

      {/* KPIs */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Measuring ROI &amp; KPIs for Red Team Assessment Programs
        </h2>
        <p className={leadClass}>
          To justify the cost of a Red Team assessment, measure technical and
          business KPIs both before and after the engagement. Track improvements
          in detection, response, and residual risk.
        </p>
        <OutlineGrid items={kpis} />
      </section>

      {/* IMPLEMENT */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          How to Implement a Red Team Assessment Program: Tactical Playbook
        </h2>
        <p className={leadClass}>
          Before any Red Team assessment, secure executive sponsorship, legal
          signoff, and an approved rules of engagement (ROE). The ROE documents
          in-scope targets, off-limits systems, acceptable techniques,
          escalation contacts and safety processes for the Red Team assessment.
        </p>
        <TileGrid items={roeItems} />

        <h2 className={`${h2Class} mt-20`}>Execution Guidelines</h2>
        <p className={leadClass}>
          Run the Red Team assessment in discreet phases, maintain a secure
          evidence repository, and ensure the SOC receives red-team-only
          telemetry for detection tuning during the Purple Team phase.
          Communicate responsibly to minimize business disruption.
        </p>

        <h2 className={`${h2Class} mt-12`}>Post-engagement</h2>
        <p className={leadClass}>
          Deliver a prioritized remediation plan, host a remediation workshop
          with the SOC and engineering teams, and schedule follow-up tests or
          continuous adversary simulation to ensure improvements remain in
          place.
        </p>
      </section>

      {/* CASE STUDIES */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Anonymized Case Studies - Real Business Outcomes from Red Team
          Assessments
        </h2>
        <div className="mt-12 space-y-10">
          {caseStudies.map(([title, text]) => (
            <div key={title}>
              <h3 className={h3Class}>{title}</h3>
              <p className={leadClass}>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SELECTING */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Selecting the Right Red Teaming Company</h2>
        <p className={leadClass}>
          When choosing a Red Teaming company for your Red Team assessment, look
          beyond marketing. Evaluate evidence of real engagements, ask for
          sanitized deliverables, confirm MITRE ATT&amp;CK mapping capability,
          and ensure the provider has safe ROE processes for production
          environments.
        </p>
        <TileGrid items={vendorChecks} />
        <p className={`${leadClass} mt-10`}>
          A thorough procurement process reduces risk and ensures your Red Team
          assessment drives lasting improvements.
        </p>
      </section>

      {/* PRICING */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Typical Pricing Models for Red Team Assessments
        </h2>
        <p className={leadClass}>
          Red Team assessment pricing depends on scope, complexity, and required
          delivery. Common models include fixed-price for clearly defined
          scopes, retainer/continuous models for ongoing adversary simulation,
          and hybrid models for baseline testing with optional escalation
          exercises.
        </p>
        <AccentGrid cards={pricingModels} />
        <p className={`${leadClass} mt-10`}>
          Always confirm what is in-scope and out-of-scope and validate safety
          controls and escalation mechanisms when budgeting a Red Team
          assessment engagement.
        </p>
      </section>

      <FAQSection
        variant="insight"
        title={
          <>
            Frequently Asked Questions:
            <br className="hidden sm:block" /> Red Team Assessment
          </>
        }
        faqs={faqs}
      />

      {/* CTA */}
      <section className="rounded-t-[40px] bg-[black]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="max-w-[860px] text-[24px] font-semibold leading-[1.35] text-white sm:text-[42px]">
            Ready to run a Red Team assessment for your organization?
          </h2>
          <p className="mt-4 text-[13px] leading-[1.8] text-[#C9CED8] sm:text-[18px]">
            Contact ISECURION to scope a Red Team assessment tailored to your
            risk profile, industry, and compliance needs.
          </p>
          <Link
            href="/company/contact"
            className="mt-10 inline-block rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-[14px] font-medium text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[16px]"
          >
            Request a Red Team Assessment →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Page;
