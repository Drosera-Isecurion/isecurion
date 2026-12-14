"use client";
import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";
import { useFormRedirect } from "../../../lib/formRedirect";
import { whyMsspImportant } from "../../../services/api/contact";

const MSSP_URL = "/services/managed-security-services";

interface ConsultationFormData {
  email: string;
  companyname: string;
  phoneNumber: string;
  need: string;
  region: string;
  consent: boolean;
}

type IconItem = { icon: string; title: string; description: string };

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const needOptions = [
  "24/7 SOC Monitoring",
  "Threat Detection & Response",
  "Incident Response",
  "Vulnerability Management",
  "Compliance Reporting & Audit Support",
  "Cloud Security Monitoring",
  "vCISO & Security Advisory",
  "Not sure - need guidance",
];

const regionOptions = [
  "India",
  "UAE",
  "GCC (Saudi Arabia, Qatar, Bahrain, Kuwait, Oman)",
  "USA",
  "UK",
  "Singapore",
  "Australia",
  "Other",
];

const guideCovers = [
  "Why the 2026 threat landscape demands 24/7 managed security",
  "The core benefits of MSSP over building an in-house security team",
  "How MSSP directly supports compliance with ISO 27001, SOC 2, RBI, GDPR, and more",
  "Key industries that benefit most from managed security services",
  "How ISECURION's CERT-In empanelled MSSP protects businesses globally",
  "How to evaluate and choose the right MSSP partner for your organisation",
];

const regions = ["India", "UAE", "USA", "UK", "GCC", "Singapore", "Australia"];

const stats = [
  {
    value: "$10.5T",
    color: "text-[#1D6BF3]",
    label: "Projected Annual Global Cybercrime Cost (2026)",
  },
  {
    value: "3.4M",
    color: "text-[#D4A12A]",
    label: "Global Cybersecurity Talent Shortage",
  },
  {
    value: "$4.88M",
    color: "text-[#3FA56B]",
    label: "Average Cost of a Data Breach (2026)",
  },
  {
    value: "40-60%",
    color: "text-[#E5484D]",
    label: "Typical Security Cost Reduction with MSSP",
  },
];

const threats: IconItem[] = [
  {
    icon: "mdi:robot-outline",
    title: "AI-Powered Attacks",
    description:
      "Threat actors now use generative AI to craft highly convincing phishing emails, automate vulnerability discovery, and adapt malware in real time to evade detection. Traditional rule-based defences are simply not fast enough.",
  },
  {
    icon: "mdi:virus",
    title: "Ransomware-as-a-Service",
    description:
      "Ransomware has become a franchise industry. Criminal groups sell ready-made ransomware kits to less sophisticated attackers, dramatically expanding the threat actor pool targeting SMEs and enterprises alike.",
  },
  {
    icon: "mdi:sitemap",
    title: "Supply Chain Compromises",
    description:
      "Attackers increasingly target trusted software vendors and managed service providers to reach hundreds of downstream victims simultaneously - making third-party risk management a board-level priority.",
  },
  {
    icon: "mdi:cloud-off",
    title: "Cloud Misconfigurations",
    description:
      "As organisations accelerate cloud adoption, misconfigured S3 buckets, overprivileged IAM roles, and unmonitored cloud workloads have become the most common source of enterprise data breaches globally.",
  },
  {
    icon: "mdi:account-alert",
    title: "Insider Threats",
    description:
      "Deliberate and accidental insider threats continue to be among the costliest incidents. Without continuous behavioural monitoring, organisations often discover these breaches months after data has been exfiltrated.",
  },
  {
    icon: "mdi:shield-alert-outline",
    title: "Regulatory Enforcement Surge",
    description:
      "GDPR, DORA, DPDP, RBI, SEBI CSCRF, and MAS TRM enforcement has intensified globally. Regulators are actively penalising organisations that lack documented, continuous security monitoring programmes.",
  },
];

const coreServices = [
  { icon: "mdi:radar", label: "24/7 SOC Monitoring" },
  { icon: "mdi:bug", label: "Threat Detection & Response" },
  { icon: "mdi:fire", label: "Incident Response" },
  { icon: "mdi:magnify", label: "Vulnerability Management" },
  { icon: "mdi:file-document", label: "Compliance Reporting" },
  { icon: "mdi:cloud", label: "Cloud Security" },
  { icon: "mdi:crosshairs-gps", label: "Threat Hunting" },
  { icon: "mdi:lan", label: "SIEM & Log Management" },
];

const reasons: { title: string; intro: string; points: string[] }[] = [
  {
    title: "The Cybersecurity Skills Gap Is Insurmountable for Most Organisations",
    intro:
      "There are over 3.4 million unfilled cybersecurity positions globally. Hiring and retaining a qualified SOC team - including threat analysts, incident responders, cloud security engineers, and compliance specialists - requires significant investment in salaries, benefits, training, and tooling. Most organisations simply cannot compete for this talent at scale.",
    points: [
      "A single senior security analyst commands ₹25-50 LPA in India, $120,000-$180,000 in the USA or UK",
      "An effective 24/7 SOC requires a minimum of 8-12 analysts to cover all shifts",
      "MSSP gives you immediate access to an entire team of certified professionals at a fraction of the cost",
      "No recruitment risk, no retention risk, no knowledge-loss when staff leave",
    ],
  },
  {
    title: "24/7 Coverage Is No Longer Optional - Attacks Don't Work Business Hours",
    intro:
      "The majority of cyberattacks are deliberately timed to occur outside business hours - Friday evenings, weekends, and public holidays - precisely because most in-house security teams are not monitoring. By the time the incident is discovered Monday morning, the damage is done.",
    points: [
      "MSSP delivers round-the-clock monitoring with certified analysts watching your environment 24/7/365",
      "Threats are detected and contained in minutes, not hours or days",
      "Mean time to detect (MTTD) drops from an industry average of 200+ days to under 15 minutes with proper MSSP coverage",
      "SLA-backed response commitments ensure accountability - not best-effort monitoring",
    ],
  },
  {
    title: "The Technology Investment Required Is Prohibitive Without Scale",
    intro:
      "A properly equipped in-house SOC requires enterprise SIEM, XDR/EDR, SOAR automation, threat intelligence feeds, vulnerability management platforms, and cloud security tools. The licensing costs alone can run into crores annually before a single analyst is hired.",
    points: [
      "MSSP amortises technology costs across many clients - you get enterprise-grade tools at a fraction of the direct licensing cost",
      "No need to manage vendor relationships, renewals, and upgrades",
      "Immediate access to AI-powered analytics, MITRE ATT&CK-mapped detection rules, and proprietary threat intelligence",
      "Technology stack stays current without additional procurement cycles",
    ],
  },
  {
    title: "Regulatory Compliance Requires Continuous Security Evidence",
    intro:
      "ISO 27001, SOC 2, GDPR, RBI IT Framework, SEBI CSCRF, MAS TRM, DORA, and SAMA/NCA all require evidence of continuous security monitoring, documented incident response, log management, and vulnerability management. These are not annual checkbox exercises - they require year-round operational security programmes.",
    points: [
      "MSSP generates audit-ready evidence on an ongoing basis, not scrambled together before audit season",
      "Monthly compliance dashboards and reports keep your audit posture current",
      "Incident response documentation, log retention, and change records are maintained automatically",
      "Reduces audit preparation time by 60-70% for organisations with active MSSP engagements",
    ],
  },
  {
    title: "Threat Intelligence Must Be Global to Be Effective",
    intro:
      "A threat actor targeting a fintech company in Mumbai may be using infrastructure seen attacking a bank in Frankfurt last week. Without access to global threat intelligence, your in-house team is essentially operating blind to emerging campaigns until they hit you directly.",
    points: [
      "MSSP providers aggregate threat intelligence from thousands of global sources and incidents",
      "Emerging attack campaigns, new malware families, and fresh IOCs are incorporated into detection rules in real time",
      "Industry-specific threat briefings keep your team aware of campaigns targeting your sector",
      "ISECURION's MSSP leverages threat intelligence relevant to India, UAE, GCC, Singapore, UK, and USA threat landscapes simultaneously",
    ],
  },
  {
    title: "Incident Response Capability Cannot Be Built Overnight",
    intro:
      "When a breach occurs, the difference between a contained incident and a catastrophic data leak is having a practised incident response team with documented playbooks, forensic tools, and regulatory notification expertise ready to activate immediately.",
    points: [
      "MSSP provides on-call incident response capability as part of the service - no emergency retainer needed",
      "Pre-tested playbooks for ransomware, data exfiltration, insider threats, and cloud breaches",
      "Forensic evidence preservation with chain-of-custody for regulatory investigations",
      "Post-incident reporting and root cause analysis with actionable remediation guidance",
    ],
  },
  {
    title: "MSSP Delivers Measurable ROI - Not Just Risk Reduction",
    intro:
      "The business case for MSSP is increasingly straightforward: the average cost of a data breach ($4.88M) vastly exceeds the cost of an annual MSSP engagement. Beyond direct breach cost avoidance, MSSP delivers measurable returns across compliance, insurance, procurement, and board confidence.",
    points: [
      "Organisations with MSSP experience 40-60% lower total security spend vs. equivalent in-house teams",
      "Cyber insurance premiums reduce with documented 24/7 monitoring and incident response capability",
      "Enterprise and government procurement increasingly require demonstrable security posture - MSSP provides this",
      "Board and investor confidence increases with quarterly security reporting from an independent expert",
    ],
  },
];

type Verdict = "good" | "warn" | "bad";
const comparison: { factor: string; mssp: string; inHouse: string; verdict: Verdict }[] = [
  { factor: "Time to Protection", mssp: "Weeks - onboarding is rapid", inHouse: "12-18 months to build and staff", verdict: "warn" },
  { factor: "Annual Cost", mssp: "40-60% lower total cost", inHouse: "₹5-15 Cr+ per year (staff + tools)", verdict: "warn" },
  { factor: "24/7 Coverage", mssp: "Built-in, SLA-backed", inHouse: "Requires 3+ shifts, significant overtime", verdict: "bad" },
  { factor: "Talent Availability", mssp: "Immediate access to certified team", inHouse: "Severe shortage; high attrition risk", verdict: "bad" },
  { factor: "Threat Intelligence", mssp: "Global feeds from thousands of sources", inHouse: "Limited to subscribed feeds only", verdict: "warn" },
  { factor: "Technology Stack", mssp: "Enterprise SIEM/XDR/SOAR included", inHouse: "₹2-5 Cr+ annual licensing separately", verdict: "bad" },
  { factor: "Scalability", mssp: "Scales with business instantly", inHouse: "Requires new hires and procurement cycles", verdict: "warn" },
  { factor: "Compliance Support", mssp: "Audit-ready reports included", inHouse: "Requires additional compliance staff", verdict: "warn" },
  { factor: "Incident Response", mssp: "Included with practised playbooks", inHouse: "Requires separate IR retainer", verdict: "bad" },
];

const industries: IconItem[] = [
  {
    icon: "mdi:bank",
    title: "Banking, Financial Services & Fintech",
    description:
      "High-value targets for ransomware, fraud, and data theft. Regulatory requirements (RBI, SEBI CSCRF, DORA, MAS TRM) mandate continuous monitoring, log retention, and documented incident response.",
  },
  {
    icon: "mdi:heart-pulse",
    title: "Healthcare & Pharmaceuticals",
    description:
      "Patient data is among the most valuable on dark web markets. Healthcare breaches average $10.9M per incident. MSSP provides the continuous monitoring and access control oversight that legacy IT teams lack.",
  },
  {
    icon: "mdi:cart-outline",
    title: "E-Commerce & Retail",
    description:
      "High-volume payment data, large customer PII datasets, and complex supply chain integrations make retail a prime target. MSSP provides real-time fraud detection and PCI-DSS compliance support.",
  },
  {
    icon: "mdi:laptop",
    title: "IT, SaaS & Technology Companies",
    description:
      "SaaS platforms and IT service providers are supply chain attack vectors for hundreds of downstream clients. MSSP protects the platform and provides the security posture documentation enterprise clients increasingly require.",
  },
  {
    icon: "mdi:cog-outline",
    title: "Manufacturing & Industrial",
    description:
      "OT/IT convergence has dramatically expanded the attack surface. Ransomware targeting manufacturing operations can halt production lines - MSSP provides the 24/7 monitoring that most manufacturing IT teams cannot deliver alone.",
  },
  {
    icon: "mdi:office-building-cog",
    title: "Government & Public Sector",
    description:
      "Nation-state actors, hacktivists, and opportunistic criminals frequently target government entities. MSSP provides the continuous threat intelligence and incident response capability critical for public sector organisations.",
  },
];

const protects: IconItem[] = [
  {
    icon: "mdi:check-decagram",
    title: "CERT-In Empanelled & ISO 27001 Certified",
    description:
      "ISECURION is formally recognised by India's national cybersecurity authority - providing the government-backed assurance that enterprises and regulated entities require from their MSSP partner.",
  },
  {
    icon: "mdi:access-point",
    title: "24/7 SOC with <15 Minute Response",
    description:
      "Our Security Operations Centre operates round-the-clock, staffed by certified analysts (CEH, OSCP, CISSP) with SLA-backed P1 critical incident response in under 15 minutes.",
  },
  {
    icon: "mdi:chip",
    title: "AI-Powered Threat Detection",
    description:
      "Behavioural analytics, ML-driven anomaly detection, and MITRE ATT&CK-mapped detection rules across your network, endpoints, cloud, and applications - detecting what rule-based systems miss.",
  },
  {
    icon: "mdi:cloud-check",
    title: "Multi-Cloud Security (AWS, Azure, GCP)",
    description:
      "Full visibility into your cloud environments - detecting misconfigurations, IAM anomalies, data exfiltration patterns, and cloud-native attack techniques in real time.",
  },
  {
    icon: "mdi:file-check",
    title: "Compliance-Ready Reporting",
    description:
      "Monthly dashboards and audit-ready documentation aligned to ISO 27001, SOC 2, NIST CSF, RBI IT Framework, GDPR, SEBI CSCRF, MAS TRM, DORA, and SAMA/NCA - covering every major market we serve.",
  },
  {
    icon: "mdi:web",
    title: "Global Coverage - 10+ Countries",
    description:
      "Follow-the-sun SOC model delivering uninterrupted 24/7 coverage for enterprises in India (Bengaluru, Mumbai, Delhi, Hyderabad, Chennai, Pune), UAE, GCC, USA, UK, Singapore, and Australia.",
  },
];

const serviceScope: IconItem[] = [
  {
    icon: "mdi:eye-outline",
    title: "24/7 Security Operations Centre (SOC) Monitoring",
    description:
      "Continuous monitoring of networks, endpoints, servers, and cloud infrastructure. Certified analysts triage alerts, eliminate false positives, and escalate confirmed threats in real time.",
  },
  {
    icon: "mdi:bug",
    title: "Threat Detection & Response (TDR)",
    description:
      "AI-driven detection of malware, ransomware, phishing, insider threats, and APTs - backed by global threat intelligence and MITRE ATT&CK-mapped detection rules.",
  },
  {
    icon: "mdi:fire",
    title: "Incident Response (IR)",
    description:
      "SLA-backed triage, investigation, containment, eradication, and recovery - with post-incident root cause analysis and actionable recommendations to prevent recurrence.",
  },
  {
    icon: "mdi:shield-check-outline",
    title: "Vulnerability Management",
    description:
      "Continuous discovery, risk-based prioritisation, and remediation tracking of vulnerabilities across on-premises, cloud, and hybrid environments.",
  },
  {
    icon: "mdi:lan",
    title: "SIEM & Log Management",
    description:
      "Centralised log collection, correlation, and analysis using enterprise SIEM platforms with custom detection rules. Log retention managed to meet ISO 27001, SEBI CSCRF, GDPR, and RBI requirements.",
  },
  {
    icon: "mdi:cloud-outline",
    title: "Cloud Security Monitoring (AWS, Azure, GCP)",
    description:
      "Misconfiguration detection, IAM anomaly monitoring, data exfiltration alerting, and cloud-native threat detection across all major cloud platforms.",
  },
  {
    icon: "mdi:crosshairs-gps",
    title: "Proactive Threat Hunting",
    description:
      "Hypothesis-driven hunting for hidden adversaries and indicators of compromise (IOCs) that evade automated detection systems - going beyond reactive alert response.",
  },
  {
    icon: "mdi:chart-bar",
    title: "Compliance Reporting & Audit Support",
    description:
      "Monthly executive reports and audit-ready dashboards aligned to ISO 27001, SOC 2, NIST CSF, RBI, GDPR, SEBI CSCRF, MAS TRM, DORA, and SAMA/NCA frameworks.",
  },
  {
    icon: "mdi:account-tie",
    title: "vCISO & Security Advisory",
    description:
      "Strategic security advisory, policy development, and virtual CISO support - aligning your managed security programme with business objectives and board-level reporting requirements.",
  },
];

const criteria = [
  {
    title: "Credentials & Certifications",
    description:
      "Verify that the MSSP holds relevant government or industry certifications - CERT-In empanelment (India), ISO 27001 certification, and relevant team certifications (CEH, OSCP, CISSP, CISA). In India, CERT-In empanelment is the government-recognised standard.",
  },
  {
    title: "SOC Capability & Response SLAs",
    description:
      "Ask specifically about analyst-to-client ratios, shift coverage, escalation procedures, and documented SLAs for P1 critical incident response. A genuine 24/7 SOC should commit to sub-30-minute response for critical incidents.",
  },
  {
    title: "Technology Stack Transparency",
    description:
      "Your MSSP should be transparent about the SIEM, EDR/XDR, SOAR, and threat intelligence platforms they use. Proprietary black-box platforms with no visibility into detection rules are a red flag - you should have access to your own security data.",
  },
  {
    title: "Industry & Compliance Expertise",
    description:
      "Your MSSP should understand the regulatory framework applicable to your organisation - ISO 27001, SOC 2, RBI, GDPR, SEBI CSCRF, MAS TRM, or DORA. Generic security coverage without compliance-aligned reporting forces you to hire additional compliance staff.",
  },
  {
    title: "Scalability & Customisation",
    description:
      "Your MSSP engagement should adapt to your growth - new business units, geographic expansion, M&A activity, and cloud migration. One-size-fits-all packages that cannot be tailored to your specific environment are a false economy.",
  },
  {
    title: "Reporting & Visibility",
    description:
      "Your MSSP should provide regular, meaningful reporting - not just alert counts. Monthly executive reports, compliance dashboards, threat intelligence briefings, and quarterly strategic reviews give your leadership team the visibility they need.",
  },
];

const faqs = [
    {
        question: "1. What is a Managed Security Service Provider (MSSP)?",
        answer: (
            <>
                An MSSP delivers outsourced cybersecurity services including
                24/7 SOC monitoring, threat detection, incident response, and
                vulnerability management - acting as a dedicated extension of
                your internal security team, without the cost and complexity
                of building an in-house Security Operations Centre.
            </>
        ),
    },
    {
        question: "2. Why is MSSP particularly important in 2026?",
        answer: (
            <>
                The threat landscape in 2026 combines AI-powered attacks,
                ransomware-as-a-service, supply chain compromises, and stricter
                global regulatory enforcement - simultaneously. Most
                organisations lack the 24/7 staffing, enterprise technology,
                and global threat intelligence needed to defend against these
                threats alone. MSSP provides all of this as a managed service
                at significantly lower cost than building in-house capability.
            </>
        ),
    },
    {
        question:
            "3. How is MSSP different from a traditional IT security team?",
        answer: (
            <>
                An internal IT security team typically operates during business
                hours with limited tooling and coverage gaps. An MSSP provides
                24/7/365 monitoring by a dedicated team of certified security
                specialists, backed by enterprise-grade SIEM, XDR, SOAR, and
                global threat intelligence - delivering continuous protection
                that an in-house team of equivalent capability would cost
                significantly more to build and maintain.
            </>
        ),
    },
    {
        question:
            "4. Can ISECURION MSSP support compliance with ISO 27001, SOC 2, RBI, and GDPR?",
        answer: (
            <>
                Yes. ISECURION MSSP delivers compliance-aligned monitoring and
                audit-ready reporting for ISO 27001, SOC 2, NIST CSF, RBI IT
                Framework, DPDP, SEBI CSCRF, GDPR, MAS TRM, DORA, and SAMA/NCA
                frameworks. Our cross-framework reporting means a single MSSP
                engagement supports multiple compliance obligations
                simultaneously - reducing total compliance overhead
                significantly.
            </>
        ),
    },
    {
        question:
            "5. Is MSSP suitable for mid-sized businesses or only large enterprises?",
        answer: (
            <>
                MSSP is particularly well-suited for mid-sized businesses
                precisely because they face enterprise-level threats without
                the budget to build enterprise-level internal security teams.
                ISECURION offers scalable MSSP engagements designed for
                organisations of all sizes - from 200-person technology
                companies to large multinational corporations. The service
                scope is tailored to your specific environment, not a
                one-size-fits-all package.
            </>
        ),
    },
    {
        question:
            "6. How quickly can ISECURION onboard us onto their MSSP platform?",
        answer: (
            <>
                ISECURION's standard MSSP onboarding takes 2-4 weeks depending
                on the complexity of your environment. This includes
                integration of log sources, SIEM configuration, custom
                detection rule development, and playbook alignment to your
                specific risk profile. Basic monitoring coverage can be
                activated within the first week for urgent situations.
            </>
        ),
    },
    {
        question: "7. Does ISECURION MSSP serve companies outside India?",
        answer: (
            <>
                Yes. ISECURION delivers MSSP services across India (Bengaluru,
                Mumbai, Delhi NCR, Hyderabad, Chennai, Pune, Kolkata), UAE,
                GCC (Saudi Arabia, Qatar, Bahrain, Oman, Kuwait), USA, UK,
                Singapore, and Australia. Our follow-the-sun SOC model ensures
                24/7 coverage for clients in all time zones without service
                degradation.
            </>
        ),
    },
    {
        question: "8. Will MSSP disrupt our existing IT operations?",
        answer: (
            <>
                No. ISECURION MSSP integrates with your existing
                infrastructure - firewalls, endpoints, identity systems,
                cloud platforms, and ticketing tools - without disrupting
                operations. Our onboarding is designed to be minimally
                intrusive, with all integrations coordinated with your IT
                team before activation. MSSP enhances your existing team's
                capability; it does not replace or disrupt it.
            </>
        ),
    },
];

const markets: IconItem[] = [
  {
    icon: "mdi:office-building",
    title: "India - All Major Cities",
    description:
      "Serving enterprises in Bengaluru, Mumbai, Delhi NCR, Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, Noida, and Gurugram - with both on-site and remote delivery models.",
  },
  {
    icon: "mdi:white-balance-sunny",
    title: "UAE & GCC",
    description:
      "MSSP services aligned to SAMA, NCA ECC, and UAE cybersecurity regulatory requirements for enterprises in Dubai, Abu Dhabi, Riyadh, Doha, Bahrain, Kuwait, and Muscat.",
  },
  {
    icon: "mdi:earth",
    title: "USA & UK",
    description:
      "MSSP coverage for enterprises in New York, San Francisco, Chicago, London, and Manchester - with compliance support for NIST, SOC 2, GDPR, and sector-specific frameworks.",
  },
  {
    icon: "mdi:earth-box",
    title: "Singapore & Australia",
    description:
      "MAS TRM-aligned MSSP for Singapore-regulated entities and APRA-aware security coverage for Australian enterprises in Sydney, Melbourne, and Perth.",
  },
];

const heroSquares = [
  "left-[1%] top-[8%]",
  "left-[29%] top-[8%]",
  "left-[36%] top-[14%]",
  "left-[1%] top-[24%]",
  "left-[8%] top-[24%]",
  "left-[43%] top-[8%]",
  "left-[64%] top-[8%]",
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
  titleClassName = "max-w-[860px]",
}: {
  title: ReactNode;
  intro?: ReactNode;
  titleClassName?: string;
}) {
  return (
    <>
      <h2 className={`text-white ${titleClassName}`}>{title}</h2>
      {intro && <p className={`mt-6 max-w-[1170px] ${bodyText}`}>{intro}</p>}
    </>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-white">{children}</strong>;
}

function CenteredIconCard({ icon, title, description }: IconItem) {
  return (
    <div className="rounded-2xl border border-[#1C2537] bg-[#070C17] px-7 py-10 text-center">
      <Icon icon={icon} width={44} className="mx-auto text-[#1D6BF3]" />
      <h3 className="mt-6 !text-[24px] !font-medium !leading-[1.25] text-white sm:!text-[28px]">
        {title}
      </h3>
      <p className="mt-3 text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[17px]">
        {description}
      </p>
    </div>
  );
}

function NumberDot({ n }: { n: number }) {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0A66FF] text-[14px] font-medium text-white">
      {n}
    </span>
  );
}

const verdictIcon: Record<Verdict, { icon: string; className: string }> = {
  good: { icon: "mdi:check-circle", className: "text-[#22A06B]" },
  warn: { icon: "mdi:alert-circle", className: "text-[#F5B800]" },
  bad: { icon: "mdi:close-circle", className: "text-[#E5484D]" },
};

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
  } = useForm<ConsultationFormData>({ mode: "onChange" });

  const submit = async (data: ConsultationFormData) => {
    setLoading(true);
    try {
      const response = await whyMsspImportant({ ...data, turnstileToken });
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
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_22%_20%_at_45%_0%,rgba(170,130,50,0.5)_0%,transparent_100%),radial-gradient(ellipse_at_35%_20%,#16234F_0%,#0B1328_45%,#070D1C_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#3A4A6E_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(180deg,black_60%,transparent)]"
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
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[0.8fr_1.1fr] lg:gap-6 lg:px-8 lg:pb-28">
          <div className="col-span-full">
            <InsightBreadcrumb currentPage="Why MSSP Is Critical for Businesses in 2026" />
          </div>

          {/* Left column */}
          <div className="lg:pt-6">
            <h1 className="text-[28px] font-semibold leading-[1.35] text-white sm:text-[38px] lg:text-[42px]">
              The Cyber Threat Landscape Has Changed. Has Your Security
              Strategy Kept Up?
            </h1>
            <div className="mt-8 space-y-7 text-[14px] leading-[1.85] text-[#C9CED8] sm:text-[18px]">
              <p>
                In 2026, cybercrime is projected to cost the global economy
                over <Strong>$10.5 trillion annually.</Strong> Ransomware
                attacks now occur every 2 seconds. AI-powered phishing, supply
                chain compromises, and zero-day exploits are targeting
                businesses of every size - from fintech startups in Bengaluru
                to multinational enterprises in Dubai and New York.
              </p>
              <p>
                The question is no longer if your organisation will be
                targeted - it&apos;s when. And when that moment arrives, the
                difference between a minor incident and a catastrophic breach
                is whether you have a{" "}
                <Strong>Managed Security Service Provider (MSSP)</Strong>{" "}
                watching your environment 24 hours a day, 7 days a week.
              </p>
            </div>

            <h2 className="mt-12 !font-[Inter] !text-[17px] !font-semibold !leading-snug text-white sm:!text-[20px]">
              What This Comprehensive Guide Covers:
            </h2>
            <ul className="mt-6 space-y-4">
              {guideCovers.map((c) => (
                <li
                  key={c}
                  className="flex gap-2.5 text-[14px] leading-[1.75] text-[#D5DAE3] sm:text-[17px]"
                >
                  <Icon
                    icon="mdi:check-circle"
                    width={20}
                    className="mt-1 shrink-0 text-[#8BC34A]"
                  />
                  {c}
                </li>
              ))}
            </ul>

            <div className="mt-12 flex flex-wrap items-center gap-x-2.5 gap-y-3">
              <span className="mr-2 text-[14px] font-semibold text-white">
                Relevant for enterprises in:
              </span>
              {regions.map((r) => (
                <span
                  key={r}
                  className="rounded-full bg-[#E6F0FF] px-3.5 py-1.5 text-[13px] font-medium text-[#0B2A66] sm:text-[14px]"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>

          {/* Consultation form */}
          <div
            id="consultation-form"
            className="h-fit scroll-mt-24 rounded-[23px] border border-white/5 bg-[#202123] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-9 lg:mt-14"
          >
            <h2 className="!font-[Inter] !text-[18px] !font-semibold !leading-snug text-white sm:!text-[22px]">
              Get a Free MSSP Consultation
            </h2>
            <p className="mt-2 text-[14px] text-[#D9D9D9] sm:text-[18px]">
              Talk to our MSSP specialists. Response within 1 business day.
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
                    Select your primary need{" "}
                    <span className="text-[#EF5555]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="need"
                      defaultValue=""
                      {...register("need", {
                        required: "Please select your primary need",
                      })}
                      className={`${fieldClassName} appearance-none pr-10 ${errors.need ? errorBorder : ""}`}
                    >
                      <option value="" disabled>
                        Select your primary need
                      </option>
                      {needOptions.map((o) => (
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
                <label htmlFor="region" className={labelClassName}>
                  Select your country / region
                </label>
                <div className="relative">
                  <select
                    id="region"
                    defaultValue=""
                    {...register("region")}
                    className={`${fieldClassName} appearance-none pr-10`}
                  >
                    <option value="">Select your country / region</option>
                    {regionOptions.map((o) => (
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
                {loading ? "Submitting..." : "Get Free MSSP Consultation"}
                {!loading && <Icon icon="mdi:arrow-right" width={18} />}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="border-y border-[#1C2A44] bg-[#0B1526]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-14">
          {stats.map((s) => (
            <div key={s.value}>
              <p
                className={`font-[Montserrat] text-[30px] font-medium leading-none sm:text-[42px] ${s.color}`}
              >
                {s.value}
              </p>
              <p className="mt-2 max-w-[200px] text-[12px] leading-[1.6] text-[#A9B1C1] sm:text-[13px]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* THREAT LANDSCAPE */}
      <Section className="mt-16">
        <SectionHeader
          title="The 2026 Cyber Threat Landscape - Why Businesses Can No Longer Afford to Wait"
          intro="The cybersecurity landscape in 2026 looks nothing like it did five years ago. Threat actors are more organised, better funded, and increasingly powered by artificial intelligence. Traditional perimeter defences - firewalls, antivirus, and annual penetration tests - are no longer sufficient to protect a modern enterprise. Here is what every business leader needs to understand."
        />
        <div className="mt-16 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {threats.map((t) => (
            <CenteredIconCard key={t.title} {...t} />
          ))}
        </div>
        <div className="mt-14 rounded-xl border border-[#13303A] border-l-4 border-l-[#19D3D3] bg-[#081A26] px-6 py-6">
          <p className="flex items-center gap-2 text-[17px] font-semibold text-[#19D3D3] sm:text-[19px]">
            <Icon icon="mdi:lightbulb" width={22} />
            The Core Problem:
          </p>
          <p className="mt-3 text-[13px] leading-[1.9] text-[#C9CED8] sm:text-[15px]">
            Most mid-to-large enterprises face the full weight of this threat
            landscape without the staffing, tools, or round-the-clock coverage
            needed to detect and respond to attacks in time. The average dwell
            time - the period between initial compromise and detection -
            remains over 200 days for organisations without 24/7 monitoring. A
            Managed Security Service Provider (MSSP) closes this gap.
          </p>
        </div>
      </Section>

      {/* WHAT IS MSSP */}
      <Section className="mt-16">
        <SectionHeader title="What Is a Managed Security Service Provider (MSSP) and What Does It Do?" />
        <div className={`mt-6 max-w-[1170px] space-y-5 ${bodyText}`}>
          <p>
            A Managed Security Service Provider is an external cybersecurity
            organisation that assumes responsibility for continuous monitoring,
            threat detection, incident response, vulnerability management, and
            compliance reporting - acting as a dedicated extension of your
            internal IT and security team.
          </p>
          <p>
            Unlike a one-time security assessment or annual penetration test,
            MSSP is an <Strong>ongoing managed service</Strong> - your security
            operations, running continuously, staffed by certified
            professionals, backed by enterprise-grade technology, and governed
            by documented SLAs. Think of it as having a world-class Security
            Operations Centre (SOC) on retainer, without the capital
            expenditure of building one.
          </p>
        </div>

        <h3 className="mt-20 !font-[Montserrat] !text-[22px] !font-normal text-white sm:!text-[26px]">
          Core Services Delivered by a Modern MSSP in 2026
        </h3>
        <div className="mt-8 flex max-w-[800px] flex-wrap gap-x-2.5 gap-y-4">
          {coreServices.map((s) => (
            <span
              key={s.label}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0B47B8] px-4 py-2 text-[13px] font-medium text-white sm:text-[14px]"
            >
              <Icon icon={s.icon} width={15} />
              {s.label}
            </span>
          ))}
        </div>
        <p className={`mt-12 max-w-[1170px] ${bodyText}`}>
          A modern MSSP does not simply alert you to threats - it detects,
          triages, contains, and helps remediate them. The best MSSPs integrate
          with your existing tools (firewalls, endpoints, cloud environments,
          identity systems) and provide a single pane of glass view of your
          entire security posture, with regular reporting that keeps your
          leadership, compliance team, and board informed.
        </p>
      </Section>

      {/* 7 REASONS */}
      <Section className="mt-16">
        <SectionHeader
          title="7 Compelling Reasons Why MSSP Is Non-Negotiable for Businesses in 2026"
          intro="The decision to engage an MSSP is no longer a technical one - it is a strategic business decision. Here are seven reasons why forward-looking organisations across India, UAE, USA, UK, Singapore, and Australia are making the shift."
        />
        <div className="mt-14 space-y-8">
          {reasons.map((r, idx) => (
            <div
              key={r.title}
              className="rounded-l-[20px] border-l-4 border-[#1D6BF3] py-6 pl-5 pr-2 sm:pl-10 sm:pr-10"
            >
              <h3 className="flex items-start gap-3 !text-[19px] !font-semibold !leading-snug text-white sm:!text-[26px]">
                <span className="mt-0.5 sm:mt-1">
                  <NumberDot n={idx + 1} />
                </span>
                {r.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#C9CED8] sm:text-[19px]">
                {r.intro}
              </p>
              <ul className="mt-5 list-disc space-y-2.5 pl-7 text-[14px] leading-[1.7] text-[#D5DAE3] marker:text-white sm:text-[19px]">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* MSSP vs IN-HOUSE */}
      <Section className="mt-16">
        <SectionHeader
          title="MSSP vs In-House SOC - Which Is Right for Your Organisation?"
          intro="Building an in-house SOC is the right choice for a small number of very large organisations with specific regulatory, data sovereignty, or operational requirements. For the vast majority of enterprises, MSSP delivers superior outcomes at significantly lower cost and risk."
        />
        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[760px] border-x border-[#232A3A] text-left text-[15px] sm:text-[19px]">
            <thead>
              <tr className="text-[#D5DAE3]">
                <th className="border-r-2 border-[#232A3A] px-5 py-6 font-medium">
                  Factor
                </th>
                <th className="border-r-2 border-[#232A3A] px-5 py-6 font-medium">
                  MSSP ✅
                </th>
                <th className="px-5 py-6 font-medium">In-House SOC ⚠</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.factor}>
                  <td className="border-r-2 border-[#232A3A] px-5 py-4 text-[#D5DAE3]">
                    {row.factor}
                  </td>
                  <td className="border-r-2 border-[#232A3A] px-5 py-4 text-[#22A06B]">
                    <span className="flex items-center gap-2">
                      <Icon icon={verdictIcon.good.icon} width={21} className="shrink-0" />
                      {row.mssp}
                    </span>
                  </td>
                  <td
                    className={`px-5 py-4 ${
                      row.verdict === "bad" ? "text-[#E5484D]" : "text-[#F5B800]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon
                        icon={verdictIcon[row.verdict].icon}
                        width={21}
                        className="shrink-0"
                      />
                      {row.inHouse}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* INDUSTRIES */}
      <Section className="mt-20">
        <SectionHeader
          title="Which Industries Benefit Most from MSSP in 2026?"
          intro="While every organisation with digital infrastructure benefits from managed security, certain sectors face heightened threat exposure, stricter regulatory requirements, and greater reputational risk from breaches - making MSSP a critical operational investment."
        />
        <div className="mt-16 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((t) => (
            <CenteredIconCard key={t.title} {...t} />
          ))}
        </div>
      </Section>

      {/* HOW ISECURION PROTECTS */}
      <Section className="mt-16">
        <SectionHeader
          title="How ISECURION's CERT-In Empanelled MSSP Protects Your Business"
          intro={
            <>
              ISECURION is a{" "}
              <Strong>CERT-In Empanelled and ISO 27001:2022 certified</Strong>{" "}
              Managed Security Service Provider delivering enterprise-grade
              24/7 SOC coverage, AI-driven threat detection, and
              compliance-ready reporting to enterprises across India, UAE, USA,
              UK, GCC, Singapore, and Australia.
            </>
          }
        />
        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {protects.map((t) => (
            <CenteredIconCard key={t.title} {...t} />
          ))}
        </div>
      </Section>

      {/* SERVICE SCOPE */}
      <Section className="mt-16">
        <SectionHeader
          title="What ISECURION MSSP Delivers - Service Scope"
          intro="ISECURION's managed security programme is built around nine core service areas, each designed to address a specific layer of the modern enterprise threat surface:"
        />
        <ul className="mt-14 space-y-10 sm:px-6">
          {serviceScope.map((s) => (
            <li key={s.title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B5BD3] text-white">
                <Icon icon={s.icon} width={18} />
              </span>
              <div>
                <h3 className="!text-[16px] !font-semibold !leading-snug text-white">
                  {s.title}
                </h3>
                <p className="mt-1.5 max-w-[1060px] text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[15px]">
                  {s.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* CHOOSING AN MSSP */}
      <Section className="mt-16">
        <SectionHeader
          title="How to Choose the Right MSSP Partner - 6 Critical Evaluation Criteria"
          intro="Not all MSSPs are equal. Choosing the wrong partner can leave you with a false sense of security, inadequate coverage, and compliance gaps that only surface during an audit or a real incident. Use these six criteria to evaluate your options."
        />
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {criteria.map((c, idx) => (
            <div
              key={c.title}
              className="rounded-2xl border border-[#1C2537] bg-[#070C17] px-7 py-8 text-center"
            >
              <h3 className="flex items-center justify-center gap-2.5 !text-[21px] !font-medium !leading-snug text-[#1D6BF3] sm:!text-[26px]">
                <NumberDot n={idx + 1} />
                {c.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.85] text-[#C9CED8] sm:text-[19px]">
                {c.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <div className="pt-16">
        <FAQSection
          variant="insight"
          title="Frequently Asked Questions: MSSP in 2026"
          faqs={faqs}
        />
      </div>

      {/* MARKETS */}
      <Section className="mt-10">
        <SectionHeader
          title="ISECURION MSSP - Serving Enterprises Globally"
          titleClassName="max-w-[780px]"
          intro="With a follow-the-sun SOC model, ISECURION delivers uninterrupted 24/7 managed security to enterprises across major global business hubs."
        />
        <div className="mt-16 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {markets.map((m) => (
            <CenteredIconCard key={m.title} {...m} />
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="mt-16 rounded-t-[40px] bg-[black]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="max-w-[920px] text-[24px] font-semibold leading-[1.3] text-white sm:text-[42px]">
            Protect Your Business with ISECURION MSSP - Available 24/7, Across
            10+ Countries
          </h2>
          <p className="mt-6 max-w-[1200px] text-[14px] leading-[1.75] text-[#C9CED8] sm:text-[18px]">
            CERT-In empanelled. ISO 27001:2022 certified. &lt;15 minute critical
            response SLA. Serving India, UAE, USA, UK, GCC, Singapore &amp;
            Australia. Free consultation - proposal within 48 hours.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={MSSP_URL}
              className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-6 py-3.5 text-[14px] font-medium text-white shadow-[0_8px_24px_rgba(50,99,177,0.35)] transition hover:brightness-110 sm:text-[15px]"
            >
              Explore MSSP Services
              <Icon icon="mdi:arrow-right" width={16} />
            </Link>
            <Link
              href="/company/contact"
              className="inline-flex items-center rounded-md border border-[#3A4255] px-6 py-3.5 text-[14px] font-medium text-white transition hover:border-[#5A6478] sm:text-[15px]"
            >
              Get Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Page;
