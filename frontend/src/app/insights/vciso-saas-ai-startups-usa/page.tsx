"use client";
import React, { useRef, useState } from "react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import InsightCTA from "../../../components/ui/InsightCTA";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import { vcisoSaasAiStartupsUsa } from "../../../services/api/contact";
import FAQSection from "../../../components/sections/FAQSection";

interface ContactFormData {
  email: string;
  companyname?: string;
  phoneNumber: string;
  location: string;
  fundingStage: string;
  need: string;
  urgency?: string;
  consent: boolean;
}

const typicalRequests = [
  "An enterprise deal stuck in security review",
  "A 200-question security questionnaire backlog",
  "SOC 2 or ISO 27001 needed to close the next deals",
  "An AI data-use policy and governance story for buyers",
  "A penetration test summary buyers will accept",
  "Investor or M&A security due diligence",
];
const servingLabel = "Serving:";

const servingLocations = [
  "San Francisco Bay Area",
  "New York",
  "Seattle",
  "Austin",
  "Boston",
  "Los Angeles",
  "San Diego",
  "Chicago",
  "Denver",
  "Boulder",
  "Atlanta",
  "Washington, D.C.",
  "Northern Virginia",
  "Other US hubs",
];

const statsStrip = [
  {
    value: "500+",
    color: "text-[#0F66EA]",
    label: "VAPT and Compliance Engagements Completed Globally",
  },
  {
    value: "CREST",
    color: "text-[#C8912A]",
    label: "Accredited Company for Penetration Testing",
  },
  {
    value: "1-2 Wks",
    color: "text-[#3B9E6A]",
    label: "Typical vCISO Onboarding Time",
  },
  {
    value: "$250K+",
    color: "text-[#E24B4A]",
    label:
      "Typical Full-Time US CISO Total Compensation, Commonly Up to $400K+",
  },
];

const securityReviews = [
  {
    Icon: "jam:triangle-danger-f",
    heading: " Without security ownership",
    description:
      "Every questionnaire is a fire drill. Answers come from memory and differ between deals, evidence is missing, and the buyer's security team loses confidence. The deal slips a quarter, or goes to a competitor.",
  },
  {
    Icon: "andrsrxn:shield-warning",
    heading: "With a vCISO",
    description:
      "One accountable owner answers once, with evidence. A reviewed answer library, a SOC 2 path, a recent penetration test summary and a clear AI data-use policy turn most reviews into a short confirmation call.",
  },
];

interface EnterpriseRow {
  buyerAsk: string;
  whyItStalls: string;
  vcisoDelivers: string;
}

const enterpriseData: EnterpriseRow[] = [
  {
    buyerAsk: '"Send your SOC 2 Type II report."',
    whyItStalls: "Many startups have no report yet, or only a Type I",
    vcisoDelivers:
      "A scoped SOC 2 path, control implementation, evidence collection and auditor coordination, plus clear messaging for buyers while the report is in progress",
  },
  {
    buyerAsk: '"Complete our 200–question security questionnaire."',
    whyItStalls:
      "Engineers are pulled off the roadmap, and answers are inconsistent between deals",
    vcisoDelivers:
      "A reusable, reviewed answer library and trust documentation, so most questionnaires become a review rather than a rewrite",
  },
  {
    buyerAsk: '"Share your latest penetration test summary."',
    whyItStalls:
      "No recent independent test, or a report too technical to hand to a buyer",
    vcisoDelivers:
      "Scoped testing by our CREST accredited team, remediation tracking and a buyer-ready executive summary",
  },
  {
    buyerAsk:
      '"Is our data used to train your models? Which AI providers do you use?"',
    whyItStalls:
      "No written AI data-use policy, and sub-processors are not documented",
    vcisoDelivers:
      "An AI data-use and retention policy, provider and sub-processor risk review, and customer-data isolation documentation",
  },
  {
    buyerAsk:
      '"Do you support SSO, SCIM, audit logs, encryption and data residency?"',
    whyItStalls: "Product gaps surface late, in the middle of a deal",
    vcisoDelivers:
      "A security-requirements triage with product and engineering, so gaps are prioritised before buyers find them",
  },
  {
    buyerAsk:
      '"Who is your security lead? Show us your incident response plan."',
    whyItStalls: "No named owner and no tested plan",
    vcisoDelivers:
      "A named accountable executive, a written incident response plan and a tabletop exercise with your leadership team",
  },
  {
    buyerAsk: '"Sign our DPA and security addendum."',
    whyItStalls: "Legal negotiates security terms without technical input",
    vcisoDelivers:
      "Security-clause review alongside your counsel, so you only commit to controls you can evidence",
  },
];

const fundingStages = [
  {
    icon: "lucide:rocket",
    iconBg: "from-[#6366F1] to-[#8B5CF6]",
    iconGlow: "shadow-[0_0_20px_rgba(99,102,241,0.45)]",
    stage: "Pre-seed and Seed",
    title: "Don't lose the first pilots",
    description:
      "SSO and MFA everywhere, access and asset hygiene, baseline policies, a simple trust page and a starter questionnaire pack. Right-sized controls, not a full program.",
  },
  {
    icon: "lucide:chart-line",
    iconBg: "from-[#0EA5E9] to-[#2563EB]",
    iconGlow: "shadow-[0_0_20px_rgba(14,165,233,0.45)]",
    stage: "Series A",
    title: "Earn enterprise credibility",
    description:
      "SOC 2 Type I leading to Type II, a first independent penetration test, vendor risk, an incident response plan and a maintained questionnaire library.",
  },
  {
    icon: "lucide:network",
    iconBg: "from-[#84CC16] to-[#65A30D]",
    iconGlow: "shadow-[0_0_20px_rgba(132,204,22,0.4)]",
    stage: "Series B",
    title: "Scale security with sales",
    description:
      "Type II maintained, ISO 27001 if you sell internationally, AI governance readiness, board reporting and a security hiring plan.",
  },
  {
    icon: "lucide:building-2",
    iconBg: "from-[#FB923C] to-[#F472B6]",
    iconGlow: "shadow-[0_0_20px_rgba(251,146,60,0.45)]",
    stage: "Series C and beyond",
    title: "Withstand diligence",
    description:
      "Continuous monitoring, red team exercises, investor and M&A diligence support, IPO-ready governance and a handover to a full-time CISO.",
  },
];

const aiReviewCards = [
  {
    label: "Data",
    title: "Data handling and training",
    icon: "bi:database-lock",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    description: [
      {
        text: "Which customer data reaches a model, whether it is used for training, how long it is retained and how tenants are isolated.",
      },
    ],
  },
  {
    label: "Providers",
    title: "Model and provider risk",
    icon: "bi:diagram-3",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    description: [
      {
        text: "Third-party model APIs, sub-processor disclosure, contractual terms and a fallback if a provider changes policy.",
      },
    ],
  },
  {
    label: "Application",
    title: "LLM application security",
    icon: "bi:chat-square-text",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    description: [
      {
        text: "Prompt injection, insecure output handling, data leakage and excessive agency, tested against the ",
      },
      { text: "OWASP Top 10 for LLM Applications" },
      { text: ". See our " },
      { text: "LLM and AI application penetration testing" },
      { text: "." },
    ],
  },
  {
    label: "Agents",
    title: "Agents and MCP integrations",
    icon: "bi:tools",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    description: [
      {
        text: "Permission scoping, tool-call controls and logging for agentic features. See our ",
      },
      {
        text: "MCP and AI security testing",
        href: "/services/ai-mcp-security-services",
      },
      { text: "." },
    ],
  },
  {
    label: "Governance",
    title: "AI governance frameworks",
    icon: "bi:clipboard-check",
    gradient: "from-[#F472B6] to-[#7C5CFF]",
    description: [
      { text: "The " },
      { text: "NIST AI Risk Management Framework" },
      { text: " and " },
      { text: "ISO/IEC 42001", href: "/services/iso-42001-compliance" },
      { text: " readiness for an AI management system." },
    ],
  },
  {
    label: "Regions",
    title: "Rules in other markets",
    icon: "bi:globe",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    description: [
      {
        text: "If you sell into the EU, the EU AI Act may apply to some providers and deployers. Confirm applicability with your counsel.",
      },
    ],
  },
];
type FrameworkPart = { text: string; href?: string };

const buyerColumns = [
  { key: "when", label: "When buyers ask for it" },
  { key: "know", label: "What to know" },
] as const;

const buyerRows: {
  framework: FrameworkPart[];
  when: string;
  know: string;
}[] = [
  {
    framework: [{ text: "SOC 2", href: "/services/soc-2-compliance" }],
    when: "Most US enterprise deals",
    know: "Issued by an independent CPA firm, not by your vCISO. Type I is a point in time, and Type II covers an observation period of several months or more",
  },
  {
    framework: [{ text: "ISO 27001", href: "/services/iso-27001" }],
    when: "International buyers, EU and APAC customers, some large US enterprises",
    know: "A certified information security management system that overlaps heavily with SOC 2 controls",
  },
  {
    framework: [
      { text: "ISO/IEC 42001", href: "/services/iso-42001-compliance" },
      { text: " and NIST AI RMF" },
    ],
    when: "Buyers with AI governance teams, regulated industries",
    know: "Show a structured approach to AI risk, and increasingly appear in enterprise AI procurement questionnaires",
  },
  {
    framework: [{ text: "CCPA / CPRA and other state privacy laws" }],
    when: "When you handle residents' personal data in those states",
    know: "Applicability depends on thresholds and your role as business or service provider. Confirm with counsel",
  },
  {
    framework: [{ text: "GDPR" }],
    when: "EU customers or EU personal data",
    know: "Data processing agreements, sub-processor lists and transfer mechanisms are common buyer asks",
  },
  {
    framework: [{ text: "HIPAA, PCI DSS" }],
    when: "Health-data or payments products",
    know: "Added when your product touches regulated data, and scoped separately from the core program",
  },
];

const vcisoSteps = [
  {
    title: "Weeks 1–2: Triage and assess",
    description:
      "We review your open deals, buyer requirements and current controls, identify what is blocking revenue first, agree the framework strategy and name an accountable owner.",
  },
  {
    title: "Days 15–30: Unblock the pipeline",
    description:
      "We answer outstanding questionnaires, publish a first trust page, write the core policies and AI data-use statement, and brief your sales team on what they can say.",
  },
  {
    title: "Days 31–60: Build the foundation",
    description:
      "We implement priority controls with engineering, scope and book penetration testing, start SOC 2 or ISO 27001 readiness, and set up vendor risk and incident response.",
  },
  {
    title: "Days 61–90: Prove it",
    description:
      "You receive the first test results with a buyer-ready summary, run a tabletop exercise, finalise the audit scope and get the first leadership or investor security report.",
  },
  {
    title: "After 90 days: Sustain and certify",
    description:
      "Monthly governance, a maintained questionnaire library and trust page, audit support through SOC 2 Type II or ISO certification, and a handover plan if you hire a full-time security leader.",
  },
];

const comparisonColumns = [
  { key: "bestFor", label: "Best for" },
  { key: "cost", label: "Cost profile" },
  { key: "time", label: "Time to start" },
  { key: "limitation", label: "Main limitation" },
] as const;

const comparisonRows = [
  {
    option: "vCISO (fractional)",
    bestFor:
      "Seed to growth-stage startups that need executive security ownership and a path to enterprise readiness",
    cost: "Retainer or fixed-scope sprint, a fraction of a full-time hire",
    time: "Typically 1–2 weeks",
    limitation:
      "Part-time presence, so you need an internal owner for day-to-day engineering tasks",
  },
  {
    option: "Full-time CISO or head of security",
    bestFor: "Later-stage companies with a security team and budget",
    cost: "Typically $250,000–$400,000+ in total US compensation",
    time: "Several months to hire",
    limitation: "High fixed cost, and often premature before Series B",
  },
  {
    option: "GRC platform plus auditor",
    bestFor: "Automating evidence collection for an audit",
    cost: "Platform subscription plus audit fees",
    time: "Weeks",
    limitation:
      "Automates paperwork but does not provide strategy, risk judgment or buyer-facing ownership",
  },
  {
    option: "Penetration test only",
    bestFor: "A single buyer request for an independent test",
    cost: "Project fee",
    time: "Weeks",
    limitation:
      "One snapshot, with no program, no owner and no answer to the rest of the questionnaire",
  },
];

type CityPart = { text: string; href?: string };

const usCities: {
  label: string;
  title: string;
  icon: string;
  gradient: string;
  description: CityPart[];
}[] = [
  {
    label: "San Francisco, San Jose, Palo Alto",
    title: "San Francisco Bay Area",
    icon: "bi:lightning-charge-fill",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    description: [
      {
        text: "A dense concentration of AI and infrastructure startups. Buyers and investors often expect SOC 2 and a clear AI data-use story early. California privacy law (CCPA/CPRA) is the baseline many startups design to.",
      },
    ],
  },
  {
    label: "Manhattan, Brooklyn",
    title: "New York",
    icon: "bi:bar-chart-fill",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    description: [
      {
        text: "Fintech and financial-services buyers often pass security requirements down to vendors, shaped by rules such as NYDFS Part 500. See our ",
      },
      { text: "USA vCISO guide for regulated buyers" },
      { text: "." },
    ],
  },
  {
    label: "Seattle, Bellevue",
    title: "Seattle",
    icon: "bi:cloud",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    description: [
      {
        text: "A cloud and enterprise-software center, with enterprise buyers that run mature vendor-risk programs. Washington's My Health My Data Act matters if you handle consumer health data.",
      },
    ],
  },
  {
    label: "Austin, Dallas, Houston",
    title: "Austin and Texas",
    icon: "bi:brightness-high",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    description: [
      {
        text: "A fast-growing SaaS, AI and hardware scene. The Texas Data Privacy and Security Act applies to some businesses handling Texans' personal data, depending on size and role.",
      },
    ],
  },
  {
    label: "Boston, Cambridge",
    title: "Boston and Cambridge",
    icon: "bi:mortarboard-fill",
    gradient: "from-[#F472B6] to-[#7C5CFF]",
    description: [
      {
        text: "Healthtech, biotech, robotics and AI. HIPAA often applies, and Massachusetts has a written information security program regulation (201 CMR 17.00) for businesses handling residents' personal information.",
      },
    ],
  },
  {
    label: "Southern California",
    title: "Los Angeles and San Diego",
    icon: "bi:camera-video-fill",
    gradient: "from-[#6C5CFF] to-[#3B6BFF]",
    description: [
      {
        text: "Media, consumer, gaming, health tech and defense-adjacent startups. California privacy law applies broadly, and defense suppliers may face CMMC flow-down requirements.",
      },
    ],
  },
  {
    label: "Chicago, Schaumburg",
    title: "Chicago",
    icon: "bi:geo-alt-fill",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    description: [
      {
        text: "Fintech, trading, logistics and healthcare tech. Illinois' Biometric Information Privacy Act (BIPA) is a key consideration for products that handle biometric data. Our US office is in the Chicago area.",
      },
    ],
  },
  {
    label: "Front Range",
    title: "Denver and Boulder",
    icon: "bi:snow",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    description: [
      {
        text: "Cloud, aerospace and climate tech. The Colorado Privacy Act applies to some businesses handling Colorado residents' personal data, depending on thresholds.",
      },
    ],
  },
  {
    label: "Atlanta",
    title: "Atlanta",
    icon: "bi:credit-card-fill",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    description: [
      {
        text: "A fintech and payments hub. PCI DSS and bank-partner security reviews are common buyer requirements for payments-adjacent SaaS.",
      },
    ],
  },
  {
    label: "DC, Arlington, Reston",
    title: "Washington, D.C. and Northern Virginia",
    icon: "bi:bank",
    gradient: "from-[#F472B6] to-[#7C5CFF]",
    description: [
      {
        text: "Government and defense-adjacent buyers, with FedRAMP and CMMC expectations. Virginia's Consumer Data Protection Act may also apply.",
      },
    ],
  },
];

const deliverables = [
  {
    title: "Security questionnaire library",
    icon: "bi:journal-check",
    gradient: "from-[#6C5CFF] to-[#3B6BFF]",
    description:
      "Reviewed, consistent answers to common buyer questionnaires, so sales can respond quickly without pulling engineers off the roadmap.",
  },
  {
    title: "Trust center content",
    icon: "bi:globe",
    gradient: "from-[#1E9BFF] to-[#22D3EE]",
    description:
      "A public security page, summary of controls, sub-processor list and a security overview you can share under NDA.",
  },
  {
    title: "Policy and governance set",
    icon: "bi:file-earmark-text",
    gradient: "from-[#7CB82F] to-[#A3D44A]",
    description:
      "Practical, startup-sized policies mapped to SOC 2 and ISO 27001, written so your team can actually follow them.",
  },
  {
    title: "AI governance pack",
    icon: "bi:cpu",
    gradient: "from-[#FF8A3D] to-[#FFB347]",
    description:
      "An AI data-use and retention policy, provider risk review and a NIST AI RMF or ISO 42001 readiness roadmap.",
  },
  {
    title: "Buyer-ready pen test summary",
    icon: "bi:patch-check-fill",
    gradient: "from-[#C95CE0] to-[#8B5CF6]",
    description:
      "Penetration testing from our CREST accredited team, with a technical report for engineers and an executive summary for buyers.",
  },
  {
    title: "Leadership and investor reporting",
    icon: "bi:easel",
    gradient: "from-[#6C5CFF] to-[#3B6BFF]",
    description:
      "A clear security posture report for your board and investors, and diligence-ready documentation for funding rounds and M&A.",
  },
];

type WhyPart = { text: string; href?: string };

const whyChooseCards: {
  title: string;
  icon: string;
  gradient: string;
  description: WhyPart[];
}[] = [
  {
    title: "CREST accredited penetration testing",
    icon: "bi:patch-check-fill",
    gradient: "from-[#6C5CFF] to-[#3B6BFF]",
    description: [
      {
        text: "ISECURION is a CREST accredited company for penetration testing, so the testing buyers ask for sits inside the same engagement as your vCISO.",
      },
    ],
  },
  {
    title: "AI and LLM security depth",
    icon: "bi:cpu",
    gradient: "from-[#1E9BFF] to-[#22D3EE]",
    description: [
      { text: "Hands-on " },
      { text: "AI application testing" },
      {
        text: " and MCP security capability, so governance advice is backed by real testing.",
      },
    ],
  },
  {
    title: "Remote-first, all US time zones",
    icon: "bi:clock-fill",
    gradient: "from-[#7CB82F] to-[#A3D44A]",
    description: [
      {
        text: "Working sessions, deal calls and leadership briefings scheduled around your time zone, with on-site workshops arranged where needed.",
      },
    ],
  },
  {
    title: "A team, not a single consultant",
    icon: "bi:people-fill",
    gradient: "from-[#FF8A3D] to-[#FF5C8A]",
    description: [
      {
        text: "A bench of certified security professionals behind every vCISO, covering cloud, application security, GRC and incident response.",
      },
    ],
  },
  {
    title: "Practical, startup-sized programs",
    icon: "bi:tools",
    gradient: "from-[#C95CE0] to-[#8B5CF6]",
    description: [
      {
        text: "Controls sized to your stage and team, so you get audit-ready without building a bureaucracy you cannot staff.",
      },
    ],
  },
  {
    title: "One control set, many frameworks",
    icon: "bi:layers-fill",
    gradient: "from-[#6C5CFF] to-[#3B6BFF]",
    description: [
      {
        text: "SOC 2, ISO 27001, AI governance and privacy mapped once, so evidence is collected once.",
      },
    ],
  },
];

const offices = [
  {
    title: "ISECURION USA Office",
    icon: "bi:geo-alt-fill",
    address:
      "1014 N Plum Grove Road, Schaumburg, IL 60173, United States of America",
    email: "info@isecurion.com",
  },
  {
    title: "Corporate Office, Bengaluru",
    icon: "bi:building",
    address:
      "ISECURION Technology & Consulting Pvt. Ltd., 37, Judicial Layout 2nd Phase, Kanakapura Main Rd, Thalaghattapura, Bengaluru - 560109, Karnataka, India",
  },
];

const pricingRows = [
  {
    model: "Fixed-scope sprint",
    bestFor:
      "A specific blocker: a stalled deal, a questionnaire backlog, SOC 2 readiness",
    how: "Defined deliverables and timeline, then an optional move to a retainer",
  },
  {
    model: "Monthly retainer",
    bestFor: "Ongoing security leadership without a full-time hire",
    how: "A set level of advisory time each month, with surge capacity for audits and deals",
  },
  {
    model: "Interim head of security",
    bestFor: "Between hires, or while building toward a full-time CISO",
    how: "Higher weekly involvement, team leadership and a planned handover",
  },
];

const costDrivers = [
  {
    label: "Number of frameworks:",
    text: "SOC 2 only, or SOC 2 plus ISO 27001 and AI governance",
  },
  {
    label: "Buyer pressure:",
    text: "how many enterprise deals are waiting on security",
  },
  {
    label: "Product and data complexity:",
    text: "cloud footprint, data sensitivity and the depth of your AI features",
  },
  {
    label: "Add-on projects:",
    text: "penetration testing, AI red teaming, tabletop exercises and diligence support",
  },
  {
    label: "Hours per month:",
    text: "from a light cadence to near-embedded involvement",
  },
];
const faqs = [
  {
    question: "What does a vCISO do for a B2B SaaS or AI startup?",
    answer:
      "A virtual CISO (vCISO), also called a fractional CISO, is an experienced security executive who provides CISO-level strategy, governance and compliance leadership on a retainer or project basis instead of as a full-time employee. For a SaaS or AI startup, that usually means owning enterprise security reviews and questionnaires, leading the SOC 2 or ISO 27001 path, writing the AI data-use and governance policies, overseeing penetration testing, and reporting security posture to the board and investors.",
  },
  {
    question:
      "When should a startup hire a vCISO instead of a full-time head of security?",
    answer:
      "A vCISO usually makes sense from the first enterprise deals through Series B, when you need executive-level security ownership but not a full-time team. A full-time hire typically costs $250,000-$400,000 or more in total US compensation and takes months to recruit. Many startups move to a full-time security leader once security headcount, regulated data or board expectations justify it, and a good vCISO engagement includes a planned handover.",
  },
  {
    question:
      "How does a vCISO help us pass enterprise security reviews and questionnaires faster?",
    answer:
      "A vCISO builds a reviewed answer library, trust documentation and an evidence set once, then keeps it current. Instead of engineers rewriting answers for each buyer, most questionnaires become a review of existing, consistent answers. The vCISO also joins buyer security calls, triages product gaps such as SSO, audit logs and encryption, and advises on security terms in DPAs alongside your counsel.",
  },
  {
    question: "Do we need SOC 2 or ISO 27001 first?",
    answer:
      "For most US enterprise deals, SOC 2 is the first report buyers ask for. ISO 27001 matters more when you sell to international or EU customers. The two overlap heavily, so a vCISO maps them to one control set and usually sequences them to match your buyers. SOC 2 reports are issued by an independent CPA firm, not by the vCISO. Type I is a point-in-time report and Type II covers an observation period, typically several months or more.",
  },
  {
    question: "How does a vCISO handle AI-specific security and governance?",
    answer:
      "A vCISO writes the AI data-use and retention policy, documents which customer data reaches models and which providers are used, and reviews model and sub-processor risk. For governance it can align your program to the NIST AI Risk Management Framework and ISO/IEC 42001 readiness. ISECURION can also test LLM features, agents and MCP integrations against risks such as prompt injection and sensitive data leakage, using the OWASP Top 10 for LLM Applications as a reference. If you sell into the EU, confirm EU AI Act applicability with your counsel.",
  },
  {
    question: "Will a vCISO help with investor and M&A due diligence?",
    answer:
      "Yes. A vCISO prepares the security documentation investors and acquirers ask for, fixes obvious gaps before diligence starts, joins diligence calls and produces a clear security posture report. Doing this a quarter early usually avoids last-minute surprises during a funding round or acquisition.",
  },
  {
    question: "How much does a vCISO cost for a startup?",
    answer:
      "Cost depends on your stage, number of frameworks, buyer pressure, product complexity and the hours of leadership you need each month. Most startups choose a fixed-scope sprint for a specific blocker, a monthly retainer for ongoing leadership, or an interim head-of-security model. All of these cost a fraction of a full-time security executive. Contact ISECURION for a proposal sized to your stage and pipeline.",
  },
  {
    question:
      "Where is ISECURION based, and how do you work with teams in other US cities?",
    answer:
      "ISECURION has a US office in Schaumburg, Illinois (Chicago area), and its corporate office in Bengaluru, India. We do not have offices in San Francisco, New York, Seattle, Austin, Boston or the other tech hubs we serve. Engagements are remote-first, with working sessions, deal calls and leadership briefings scheduled across Pacific, Mountain, Central and Eastern time, and on-site workshops arranged where needed.",
  },
  {
    question:
      "Does penetration testing come with the engagement? What does CREST accreditation mean?",
    answer:
      "Penetration testing is scoped as part of the program, with your vCISO deciding what to test, when, and how to present results to buyers. ISECURION is a CREST accredited company for penetration testing. CREST is an international accreditation body for cybersecurity service providers, and accreditation means the testing services have been assessed against CREST standards for methodology, data handling and staff competence. You receive a technical report for engineers and a buyer-ready executive summary.",
  },
  {
    question: "How fast can we start?",
    answer:
      "ISECURION typically onboards a vCISO within one to two weeks. The first two weeks focus on your open deals and buyer requirements, so the work that unblocks revenue starts first. A first trust page, core policies and an AI data-use statement are usually in place within the first 30 days, depending on how quickly your team can review and act on them.",
  },
];

function VcsisoSassAiStartupInUs() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const { success, failure } = useFormRedirect();
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);

  const {
    handleSubmit,
    reset,
    register,
    formState: { errors },
  } = useForm<ContactFormData>({ mode: "onChange" });

  // this is the api calling
  const submit = async (data: ContactFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }

    setLoading(true);
    try {
      const response = await vcisoSaasAiStartupsUsa({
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
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1E45] via-[#0A1630] to-[#070D1A]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(#3B5BA8_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <InsightBreadcrumb currentPage="What Is CERT-In Empanelment" />
          <div className="mt-10 flex flex-col lg:flex-row gap-10 lg:gap-12 items-start">
            {/* Left */}
            <div className="w-full lg:w-1/2">
              <div>
                <h1 className="text-white">
                  vCISO Services for B2B SaaS and AI Startups in US Tech Hubs
                </h1>

                <p className="mt-6 sectionDescription text-[#D1D1D1]">
                  Prompt injection, RAG, agents and MCP servers attacked the way
                  a real adversary would, before your customers depend on them
                </p>

                <h3 className="mt-6 text-base sm:text-lg font-semibold text-[#FFFFFF]">
                  Your Product Isn't Losing Deals. Your Security Answers Are.
                </h3>

                <p className="mt-3 sectionDescription text-[#D1D1D1]">
                  Enterprise buyers now run a security review before they sign.
                  If you cannot produce a SOC 2 report, a recent penetration
                  test summary, a clear AI data-use policy and a named security
                  owner, the deal slips a quarter or goes to a competitor who
                  can. ISECURION gives your team that owner now, without the
                  cost and delay of hiring a full-time head of security.
                </p>

                <p className="mt-4 sectionDescription text-[#D1D1D1]">
                  ISECURION is a CREST-accredited company for penetration
                  testing and CERT-In empanelled. Our vCISO practice pairs
                  executive-level leadership with hands-on delivery, so
                  recommendations become implemented controls. For regulated
                  buyers, see our guide to vCISO services across the USA.
                </p>
              </div>

              <div className="mt-6">
                <ul className="space-y-3">
                  {typicalRequests.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Icon
                        icon="mdi:check-circle"
                        className="mt-1 w-6 h-6 shrink-0 text-[#A4C75F]"
                      />
                      <span className="sectionDescription text-[#9AA6CB]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/services/vciso"
                  className="text-[15px] font-medium flex items-center gap-4 px-4 py-3 rounded-[10px] w-fit text-[#31435C] bg-[#FFFFFF]"
                >
                  Talk to a vCISO
                  <Icon icon="akar-icons:arrow-right" />
                </Link>

                <button
                  onClick={() =>
                    document.getElementById("buyers")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    })
                  }
                  className="text-[15px] font-medium flex items-center gap-4 px-4 py-3 rounded-[10px] w-fit text-[#FFFFFF] border border-[#FFFFFF29]"
                >
                  See what buyers ask
                  <Icon icon="akar-icons:arrow-right" />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-8">
                <span className="text-sm font-semibold text-[#9AA7C0] sm:text-base">
                  {servingLabel}
                </span>

                {servingLocations.map((location) => (
                  <span
                    key={location}
                    className="rounded-full border border-[#2E3A6B] bg-[#14183A] px-5 py-2 text-sm font-medium text-white sm:text-base"
                  >
                    {location}
                  </span>
                ))}
              </div>
            </div>

            {/* Right */}
            <div className="w-full lg:w-1/2 rounded-3xl px-5 py-5 bg-[#202123]">
              <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
                Talk to a vCISO About Your Next Enterprise Deal
              </h3>
              <p className="text-sm sm:text-base font-medium mt-2 text-[#D9D9D9]">
                Tell us where you are stuck. We reply within one working day.
              </p>
              <form
                className="mt-7 space-y-5"
                onSubmit={handleSubmit(submit)}
                noValidate
              >
                {/* Work Email & Company Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block mb-2 text-sm text-white"
                    >
                      Work Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      placeholder="youremail@gmail.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                      {...register("email", {
                        required: "Work email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        },
                      })}
                      className={`w-full h-[43px] rounded-lg border bg-[#090304] px-3 text-sm text-white placeholder:text-[#A7A7A7] outline-none ${
                        errors.email
                          ? "border-[#EF5555] focus:border-[#EF5555]"
                          : "border-[#FFFFFF12] focus:border-[#0F66EA]"
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        role="alert"
                        className="mt-1 text-[11px] text-[#EF5555]"
                      >
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="companyname"
                      className="block mb-2 text-sm text-white"
                    >
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="companyname"
                      placeholder="Company name"
                      aria-invalid={!!errors.companyname}
                      aria-describedby={
                        errors.companyname ? "companyname-error" : undefined
                      }
                      {...register("companyname", {
                        required: "Company name is required",
                        pattern: {
                          value: /^[^<>]+$/,
                          message: "Enter a valid company name",
                        },
                      })}
                      className={`w-full h-[43px] rounded-lg border bg-[#090304] px-3 text-sm text-white placeholder:text-[#A7A7A7] outline-none ${
                        errors.companyname
                          ? "border-[#EF5555] focus:border-[#EF5555]"
                          : "border-[#FFFFFF12] focus:border-[#0F66EA]"
                      }`}
                    />
                    {errors.companyname && (
                      <p
                        id="companyname-error"
                        role="alert"
                        className="mt-1 text-[11px] text-[#EF5555]"
                      >
                        {errors.companyname.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="block mb-2 text-sm text-white"
                    >
                      Phone / WhatsApp number{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phoneNumber"
                      placeholder="+91....."
                      aria-invalid={!!errors.phoneNumber}
                      aria-describedby={
                        errors.phoneNumber ? "phoneNumber-error" : undefined
                      }
                      {...register("phoneNumber", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^\+?[0-9\s-]{7,15}$/,
                          message: "Enter a valid phone number",
                        },
                        validate: (value) =>
                          value.replace(/\D/g, "").length >= 7 ||
                          "Enter a valid phone number",
                      })}
                      className={`w-full h-[43px] rounded-lg border bg-[#090304] px-3 text-sm text-white placeholder:text-[#A7A7A7] outline-none ${
                        errors.phoneNumber
                          ? "border-[#EF5555] focus:border-[#EF5555]"
                          : "border-[#FFFFFF12] focus:border-[#0F66EA]"
                      }`}
                    />
                    {errors.phoneNumber && (
                      <p
                        id="phoneNumber-error"
                        role="alert"
                        className="mt-1 text-[11px] text-[#EF5555]"
                      >
                        {errors.phoneNumber.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="block mb-2 text-sm text-white"
                    >
                      Location <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="location"
                      defaultValue=""
                      aria-invalid={!!errors.location}
                      aria-describedby={
                        errors.location ? "location-error" : undefined
                      }
                      {...register("location", {
                        required: "Please select your location",
                      })}
                      className={`w-full h-[43px] rounded-lg border bg-[#090304] px-3 text-sm text-white outline-none ${
                        errors.location
                          ? "border-[#EF5555] focus:border-[#EF5555]"
                          : "border-[#FFFFFF12] focus:border-[#0F66EA]"
                      }`}
                    >
                      <option value="" disabled>
                        Country / region
                      </option>
                      <option value="United States">United States</option>
                      <option value="India">India</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Canada">Canada</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.location && (
                      <p
                        id="location-error"
                        role="alert"
                        className="mt-1 text-[11px] text-[#EF5555]"
                      >
                        {errors.location.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Funding Stage & Requirement */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fundingStage"
                      className="block mb-2 text-sm text-white"
                    >
                      Funding stage <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="fundingStage"
                      defaultValue=""
                      aria-invalid={!!errors.fundingStage}
                      aria-describedby={
                        errors.fundingStage ? "fundingStage-error" : undefined
                      }
                      {...register("fundingStage", {
                        required: "Please select your funding stage",
                      })}
                      className={`w-full h-[43px] rounded-lg border bg-[#090304] px-3 text-sm text-white outline-none ${
                        errors.fundingStage
                          ? "border-[#EF5555] focus:border-[#EF5555]"
                          : "border-[#FFFFFF12] focus:border-[#0F66EA]"
                      }`}
                    >
                      <option value="">Select Funding stage</option>
                      <option value="Bootstrapped">Bootstrapped</option>
                      <option value="Pre-seed">Pre-seed</option>
                      <option value="Seed">Seed</option>
                      <option value="Series A">Series A</option>
                      <option value="Series B">Series B</option>
                      <option value="Series C+">Series C+</option>
                    </select>
                    {errors.fundingStage && (
                      <p
                        id="fundingStage-error"
                        role="alert"
                        className="mt-1 text-[11px] text-[#EF5555]"
                      >
                        {errors.fundingStage.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="need"
                      className="block mb-2 text-sm text-white"
                    >
                      What do you need most?{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="need"
                      defaultValue=""
                      aria-invalid={!!errors.need}
                      aria-describedby={errors.need ? "need-error" : undefined}
                      {...register("need", {
                        required: "Please select what you need most",
                      })}
                      className={`w-full h-[43px] rounded-lg border bg-[#090304] px-3 text-sm text-white outline-none ${
                        errors.need
                          ? "border-[#EF5555] focus:border-[#EF5555]"
                          : "border-[#FFFFFF12] focus:border-[#0F66EA]"
                      }`}
                    >
                      <option value="">Select your need</option>
                      <option value="SOC 2 Readiness">SOC 2 Readiness</option>
                      <option value="Penetration Testing">
                        Penetration Testing
                      </option>
                      <option value="AI Security Assessment">
                        AI Security Assessment
                      </option>
                      <option value="Security Leadership">
                        Security Leadership
                      </option>
                      <option value="Enterprise Security Review">
                        Enterprise Security Review
                      </option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.need && (
                      <p
                        id="need-error"
                        role="alert"
                        className="mt-1 text-[11px] text-[#EF5555]"
                      >
                        {errors.need.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Urgency */}
                <div>
                  <label
                    htmlFor="urgency"
                    className="block mb-2 text-sm text-white"
                  >
                    How urgent is it?
                  </label>
                  <select
                    id="urgency"
                    {...register("urgency")}
                    defaultValue=""
                    className="w-full h-[43px] rounded-lg border border-[#FFFFFF12] bg-[#090304] px-3 text-sm text-white outline-none focus:border-[#0F66EA]"
                  >
                    <option value="" disabled>
                      How urgent is it?
                    </option>
                    <option value="Immediately">Immediately</option>
                    <option value="Within 30 days">Within 30 days</option>
                    <option value="Within 3 months">Within 3 months</option>
                    <option value="Just exploring">Just exploring</option>
                  </select>
                </div>

                {/* Captcha */}
                <Turnstile
                  ref={turnstileRef}
                  siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                  onSuccess={(token) => setTurnstileToken(token)}
                  onExpire={() => setTurnstileToken("")}
                  onError={() => setTurnstileToken("")}
                />

                {/* Consent */}
                <div className="flex items-start gap-3 pt-1">
                  <input
                    type="checkbox"
                    id="consent"
                    aria-invalid={!!errors.consent}
                    aria-describedby={
                      errors.consent ? "consent-error" : undefined
                    }
                    {...register("consent", {
                      required:
                        "Please accept the Terms of Use and Privacy Policy",
                    })}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#0F66EA]"
                  />
                  <div>
                    <label
                      htmlFor="consent"
                      className="text-[11px] leading-[18px] text-[#D1D1D1]"
                    >
                      By clicking submit below, you agree to our Terms of Use
                      and Privacy Policy. Additionally, you consent to allow
                      ISECURION Technology & Consulting Pvt. Ltd. to store and
                      process the personal information submitted above to
                      provide you the content requested.
                    </label>
                    {errors.consent && (
                      <p
                        id="consent-error"
                        role="alert"
                        className="mt-1 text-[11px] text-[#EF5555]"
                      >
                        {errors.consent.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="disabled:cursor-not-allowed disabled:opacity-60 flex w-full items-center justify-center gap-2 rounded-lg border border-[#5B9BFF] bg-gradient-to-r from-[#2864B8] to-[#24518F] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                >
                  {loading ? "Submitting..." : "Get My Free Consultation"}
                  {!loading && <Icon icon="akar-icons:arrow-right" />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* stats  */}
      <section className="py-2 border-t border-b border-[#13304F] bg-[#08152899] mt-10">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {statsStrip.map((stat, index) => (
              <AnimatedCard delay={index * 0.15} key={stat.value}>
                <p className={`text-3xl font-medium sm:text-4xl ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="mt-2 max-w-[200px] text-xs font-normal leading-relaxed text-[#B1B2B4] sm:text-sm">
                  {stat.label}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">
              Why Enterprise Security Reviews Stall Deals
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              The review usually arrives late in the sales cycle, lands on a
              founder or engineer with other work, and asks for evidence the
              company has never had to produce.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 mt-10">
            {securityReviews.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                className={`rounded-xl border border-[#FFFFFF1A] bg-[#0F1733] p-6 ${
                  index === 0
                    ? "border-l-2 border-l-[#FBBF24]"
                    : "border-l-2 border-l-[#A4C75F]"
                } border-t-[#96A5FF57] border-r-[#96A5FF57] border-b-[#96A5FF57]`}
              >
                <h3 className="flex items-center gap-3 text-base sm:text-lg font-semibold text-white">
                  <Icon
                    icon={item.Icon}
                    className="w-6 h-6 shrink-0 text-[#A4C75F]"
                  />
                  {item.heading}
                </h3>

                <p className="mt-3 text-base font-normal text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <p className="sectionDescription text-[#D1D1D1] mt-8">
            A virtual CISO (vCISO), also called a fractional CISO, part-time
            CISO or CISO as a service, is an experienced security executive who
            leads your strategy, governance, risk and compliance on a retainer
            or project basis instead of as a full-time employee. They work
            alongside your founders, engineers and sales team, and answer to
            your CEO and board.
          </p>
          <p className="sectionDescription text-[#D1D1D1] mt-6">
            For a startup, the case is usually made by the sales cycle it
            shortens, not by the compliance checkbox. A full-time security
            executive typically costs $250,000-$400,000 or more in total US
            compensation and takes months to recruit. A vCISO starts in one to
            two weeks.
          </p>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-3xl text-[#FEFEFE]">
              What Enterprise Buyers Ask For, and What a vCISO Delivers
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              These are the requests that most often hold up a SaaS or AI deal,
              and what changes once someone owns them.
            </p>
          </div>

          <div className="mx-auto max-w-[1080px] mt-10">
            {/* Mobile View: Stacked Cards (Visible below md breakpoint) */}
            <div className="flex flex-col gap-4 md:hidden">
              {enterpriseData.map((row, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-slate-800 bg-[#090e1a] p-5"
                >
                  <div className="mb-4 border-b border-[#151e30] pb-3.5">
                    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                      What the buyer asks
                    </span>
                    <p className="text-[15px] font-semibold leading-snug text-slate-50">
                      {row.buyerAsk}
                    </p>
                  </div>

                  <div className="mb-4">
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Why it stalls the deal
                    </span>
                    <p className="text-[13.5px] leading-[1.6] text-[#8896ab]">
                      {row.whyItStalls}
                    </p>
                  </div>

                  <div>
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      What a vCISO delivers
                    </span>
                    <p className="text-[13.5px] leading-[1.6] text-[#8896ab]">
                      {row.vcisoDelivers}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop View: Table (Visible from md breakpoint upwards) */}
            <div className="hidden overflow-hidden rounded-xl border border-slate-800 bg-[#090e1a] md:block">
              <table className="w-full border-collapse text-left">
                <thead className="bg-[#7C5CFF29]">
                  <tr>
                    <th className="w-[28%] border-b border-[#96A5FF57] px-6 py-[18px] text-[13.5px] font-semibold text-slate-100">
                      What the buyer asks
                    </th>
                    <th className="w-[28%] border-b border-[#96A5FF57] px-6 py-[18px] text-[13.5px] font-semibold text-slate-100">
                      Why it stalls the deal
                    </th>
                    <th className="w-[44%] border-b border-[#96A5FF57] px-6 py-[18px] text-[13.5px] font-semibold text-slate-100">
                      What a vCISO delivers
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#151e30]">
                  {enterpriseData.map((row, index) => (
                    <tr key={index}>
                      <td className="px-6 py-5 align-top text-[13.5px] font-semibold leading-[1.6] text-slate-50">
                        {row.buyerAsk}
                      </td>
                      <td className="px-6 py-5 align-top text-[13.5px] font-normal leading-[1.6] text-[#9AA6CB]">
                        {row.whyItStalls}
                      </td>
                      <td className="px-6 py-5 align-top text-[13.5px] font-normal leading-[1.6] text-[#9AA6CB]">
                        {row.vcisoDelivers}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-xl  text-white">
              What Security Looks Like at Each Funding Stage
            </h2>

            <p className="sectionDescription text-[#D1D1D1]">
              Over-engineering security too early wastes runway. Under-investing
              too late costs deals. This is how we typically size a vCISO
              program to your stage. Your actual scope depends on your buyers,
              data and product.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {fundingStages.map((item, index) => (
              <AnimatedCard key={item.title} delay={index * 0.15}>
                <div className="h-full rounded-2xl border border-[#96A5FF29] bg-linear-to-b from-[#FFFFFF0B] to-[#FFFFFF04] p-6">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.iconBg} ${item.iconGlow}`}
                  >
                    <Icon
                      icon={item.icon}
                      width={22}
                      height={22}
                      className="text-white"
                    />
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-wide text-[#22D3EE]">
                    {item.stage}
                  </p>

                  <h3 className="mt-2 text-base sm:text-lg font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-[#9AA6CB]">
                    {item.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* AI Startups: The Second, Newer Security Review  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-xl text-[#FEFEFE]">
              AI Startups: The Second, Newer Security Review
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              If your product uses language models, agents or customer data for
              AI features, enterprise buyers run a second review on top of the
              standard one. A vCISO gives you consistent, documented answers
              before you are asked.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {aiReviewCards.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#D1D1D124] bg-linear-to-b from-[#FFFFFF0B] to-[#FFFFFF04] p-6"
              >
                <div
                  className={`mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>

                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                  {item.label}
                </p>
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </h3>

                <p className="text-sm font-normal leading-relaxed text-[#9AA6CB]">
                  {item.description.map((part, i) =>
                    part.href ? (
                      <Link
                        key={i}
                        href={part.href}
                        className="text-[#6C9BFF] underline-offset-2 hover:underline"
                      >
                        {part.text}
                      </Link>
                    ) : (
                      <span key={i}>{part.text}</span>
                    ),
                  )}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <div className="mt-8 rounded-lg p-5 bg-[#081B2A] border-l-2 border-[#0FEADB]">
            <p className="text-sm sm:text-base font-normal text-[#D1D1D1]">
              <span className="flex items-center gap-3 font-bold text-[#0FEADB]">
                <Icon icon="ant-design:bulb-filled" className="text-2xl" />
                One story, told the same way to every buyer.
              </span>{" "}
              <br />
              The biggest AI-security risk in a sales cycle is inconsistency: a
              founder answers one way on a call, an engineer another in a
              questionnaire, and the website a third. A vCISO writes the policy
              once, backs it with evidence and keeps every answer aligned.
            </p>
          </div>
        </div>
      </section>

      {/* SOC 2, ISO 27001, ISO 42001 and Privacy: What Buyers Ask For  */}
      <section className="w-full py-14" id="buyers">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-2xl text-[#FEFEFE]">
              SOC 2, ISO 27001, ISO 42001 and Privacy: What Buyers Ask For
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              You do not need every framework. You need the ones your buyers ask
              for, mapped once to a single control set so evidence collected for
              one satisfies the others.
            </p>
          </div>

          {/* Desktop / tablet: table */}
          <div className="mt-10 hidden overflow-hidden rounded-2xl border border-[#D1D1D124] bg-[#060D1B] md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#14173A]">
                  <th className="w-[22%] px-6 py-4 font-semibold text-white">
                    Framework
                  </th>
                  {buyerColumns.map((col) => (
                    <th
                      key={col.key}
                      className="px-6 py-4 font-semibold text-white"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {buyerRows.map((row, index) => (
                  <tr
                    key={index}
                    className="border-t border-[#D1D1D124] align-top"
                  >
                    <td className="px-6 py-5 font-semibold text-white">
                      {row.framework.map((part, i) =>
                        part.href ? (
                          <Link
                            key={i}
                            href={part.href}
                            className="text-[#6C9BFF]"
                          >
                            {part.text}
                          </Link>
                        ) : (
                          <span key={i}>{part.text}</span>
                        ),
                      )}
                    </td>
                    <td className="px-6 py-5 leading-relaxed text-[#B8C0D4]">
                      {row.when}
                    </td>
                    <td className="px-6 py-5 leading-relaxed text-[#B8C0D4]">
                      {row.know}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: cards */}
          <div className="mt-10 flex flex-col gap-4 md:hidden">
            {buyerRows.map((row, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                className="overflow-hidden rounded-lg border border-[#D1D1D124] bg-[#060D1B]"
              >
                <h3 className="bg-[#14173A] px-4 py-3 text-sm font-semibold text-white">
                  {row.framework.map((part, i) =>
                    part.href ? (
                      <Link
                        key={i}
                        href={part.href}
                        className="text-[#6C9BFF] "
                      >
                        {part.text}
                      </Link>
                    ) : (
                      <span key={i}>{part.text}</span>
                    ),
                  )}
                </h3>
                <dl className="divide-y divide-[#D1D1D124]">
                  {buyerColumns.map((col) => (
                    <div key={col.key} className="px-4 py-3">
                      <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#0FEADB]">
                        {col.label}
                      </dt>
                      <dd className="text-sm text-[#D1D1D1]">{row[col.key]}</dd>
                    </div>
                  ))}
                </dl>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">
                The First 90 Days of a vCISO Engagement
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                A typical engagement for a startup with active enterprise deals.
                Timelines depend on your starting point and how quickly your
                team can act on recommendations.
              </p>
            </div>
          </Animation>

          <ol className="mt-10 flex flex-col gap-8">
            {vcisoSteps.map((step, index) => (
              <li key={step.title} className="relative pl-14">
                {index < vcisoSteps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-10 -bottom-8 w-px -translate-x-1/2 bg-[#2A3A55]"
                  />
                )}

                <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#3FD1B5] to-[#2FA37A] text-sm font-semibold text-[#06231F] shadow-[0_0_14px_rgba(63,209,181,0.5)]">
                  {index + 1}
                </span>

                <Animation>
                  <h3 className="mb-1 text-base font-semibold text-white sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                    {step.description}
                  </p>
                </Animation>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-2xl text-[#FEFEFE]">
              vCISO vs Full-Time Hire vs GRC Platform vs Pen-Test-Only
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Startups usually weigh a vCISO against three alternatives. Each
              solves a different part of the problem.
            </p>
          </div>

          {/* Desktop / tablet: table */}
          <div className="mt-10 hidden overflow-hidden rounded-2xl border border-[#D1D1D124] bg-[#060D1B] md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#14173A]">
                  <th className="px-5 py-4 font-semibold text-white">Option</th>
                  {comparisonColumns.map((col) => (
                    <th
                      key={col.key}
                      className="px-5 py-4 font-semibold text-white"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr
                    key={row.option}
                    className="border-t border-[#D1D1D124] align-top"
                  >
                    <td className="px-5 py-5 font-semibold text-white">
                      {row.option}
                    </td>
                    <td className="px-5 py-5 leading-relaxed text-[#B8C0D4]">
                      {row.bestFor}
                    </td>
                    <td className="px-5 py-5 leading-relaxed text-[#B8C0D4]">
                      {row.cost}
                    </td>
                    <td className="px-5 py-5 leading-relaxed text-[#B8C0D4]">
                      {row.time}
                    </td>
                    <td className="px-5 py-5 leading-relaxed text-[#B8C0D4]">
                      {row.limitation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: cards */}
          <div className="mt-10 flex flex-col gap-4 md:hidden">
            {comparisonRows.map((row, index) => (
              <AnimatedCard
                key={row.option}
                delay={index * 0.15}
                className="overflow-hidden rounded-lg border border-[#D1D1D124] bg-[#060D1B]"
              >
                <h3 className="bg-[#14173A] px-4 py-3 text-sm font-semibold text-white">
                  {row.option}
                </h3>
                <dl className="divide-y divide-[#D1D1D124]">
                  {comparisonColumns.map((col) => (
                    <div key={col.key} className="px-4 py-3">
                      <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#0FEADB]">
                        {col.label}
                      </dt>
                      <dd className="text-sm text-[#D1D1D1]">{row[col.key]}</dd>
                    </div>
                  ))}
                </dl>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* US Tech Hubs We Serve: What Differs by City  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">
              US Tech Hubs We Serve: What Differs by City
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Enterprise security expectations are broadly the same everywhere:
              SOC 2, a recent penetration test, a clear AI data-use policy and a
              named owner. What differs is who your buyers and investors are,
              and which state laws apply.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-10">
            {usCities.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#96A5FF29] bg-linear-to-b from-[#FFFFFF0B] to-[#FFFFFF04] p-6"
              >
                <div
                  className={`mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>

                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                  {item.label}
                </p>
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </h3>

                <p className="text-sm font-normal leading-relaxed text-[#9AA6CB]">
                  {item.description.map((part, i) =>
                    part.href ? (
                      <Link
                        key={i}
                        href={part.href}
                        className="text-[#8FB4FF] underline-offset-2 hover:underline"
                      >
                        {part.text}
                      </Link>
                    ) : (
                      <span key={i}>{part.text}</span>
                    ),
                  )}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <div className="w-full rounded-xl p-5 bg-[#FBBF2414] border-l-4 border-[#FBBF24] mt-10">
            <p className=" gap-2 text-sm sm:text-base font-normal text-[#C3CCE6]">
              <span className="flex shrink-0 items-center gap-2 font-semibold text-[#FFFFFF]">
                <Icon
                  icon="jam:triangle-danger-f"
                  className="text-2xl text-[#FBBF24]"
                />
                Confirm with your counsel.
              </span>
              State laws, thresholds and effective dates change, and
              applicability depends on your size, data and role. We serve these
              hubs remotely and have no offices in them, other than the
              Chicago-area US office.
            </p>
          </div>
          <p className="text-sm sm:text-base font-medium  mt-6 text-[#D1D1D1]">
            Not in a listed city? The same program works for startups anywhere
            in the US, including Miami, Raleigh-Durham, Pittsburgh, Salt Lake
            City, Minneapolis and Portland. Choose "{" "}
            <Link href="/company/contact" className="text-[#0F66EA]">
              Other US location
            </Link>
            " in the form and we will schedule around your time zone.
          </p>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">What You Walk Away With</h2>
            <p className="sectionDescription max-w-3xl text-[#D1D1D1]">
              Deliverables are scoped to your stage, but a SaaS or AI engagement
              typically produces assets your sales and engineering teams can use
              immediately.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#D1D1D124] bg-[#060D1B] p-6"
              >
                <div
                  className={`mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <h2 className="text-[#FEFEFE]">
            Why SaaS and AI Teams Choose ISECURION
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseCards.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#D1D1D124] bg-[#060D1B] p-6"
              >
                <div
                  className={`mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  {item.description.map((part, i) =>
                    part.href ? (
                      <Link
                        key={i}
                        href={part.href}
                        className="text-[#6C9BFF] underline-offset-2 hover:underline"
                      >
                        {part.text}
                      </Link>
                    ) : (
                      <span key={i}>{part.text}</span>
                    ),
                  )}
                </p>
              </AnimatedCard>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {offices.map((office, index) => (
              <AnimatedCard
                key={office.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#2E3A6B] border-l-4 border-l-[#A3D44A] bg-[#0E1230] p-6"
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <Icon
                    icon={office.icon}
                    className="h-4 w-4 shrink-0 text-[#A3D44A]"
                  />
                  <h3 className="text-base font-semibold text-white">
                    {office.title}
                  </h3>
                </div>
                <p className="text-sm font-normal leading-relaxed text-[#B8C0D4]">
                  {office.address}
                </p>
                {office.email && (
                  <a
                    href={`mailto:${office.email}`}
                    className="mt-1 inline-block text-sm text-[#6C9BFF] hover:underline"
                  >
                    {office.email}
                  </a>
                )}
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">Engagement Models and Pricing</h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Pricing depends on scope, stage and urgency rather than a flat
              rate. Most startups choose one of three models.
            </p>
          </div>

          {/* Desktop / tablet: table */}
          <div className="mt-10 hidden overflow-hidden rounded-2xl border border-[#D1D1D124] bg-[#060D1B] md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#14173A]">
                  <th className="px-6 py-4 font-semibold text-white">Model</th>
                  <th className="px-6 py-4 font-semibold text-white">
                    Best for
                  </th>
                  <th className="px-6 py-4 font-semibold text-white">
                    How it works
                  </th>
                </tr>
              </thead>
              <tbody>
                {pricingRows.map((row) => (
                  <tr
                    key={row.model}
                    className="border-t border-[#D1D1D124] align-middle"
                  >
                    <td className="px-6 py-5 font-semibold text-white">
                      {row.model}
                    </td>
                    <td className="px-6 py-5 leading-relaxed text-[#B8C0D4]">
                      {row.bestFor}
                    </td>
                    <td className="px-6 py-5 leading-relaxed text-[#B8C0D4]">
                      {row.how}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: cards */}
          <div className="mt-10 flex flex-col gap-4 md:hidden">
            {pricingRows.map((row, index) => (
              <AnimatedCard
                key={row.model}
                delay={index * 0.15}
                className="overflow-hidden rounded-lg border border-[#D1D1D124] bg-[#060D1B]"
              >
                <h3 className="bg-[#14173A] px-4 py-3 text-sm font-semibold text-white">
                  {row.model}
                </h3>
                <dl className="divide-y divide-[#D1D1D124]">
                  <div className="px-4 py-3">
                    <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#0FEADB]">
                      Best for
                    </dt>
                    <dd className="text-sm text-[#D1D1D1]">{row.bestFor}</dd>
                  </div>
                  <div className="px-4 py-3">
                    <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#0FEADB]">
                      How it works
                    </dt>
                    <dd className="text-sm text-[#D1D1D1]">{row.how}</dd>
                  </div>
                </dl>
              </AnimatedCard>
            ))}
          </div>

          {/* What drives cost */}
          <Animation>
            <div className="mt-8 rounded-2xl border border-[#D1D1D124] border-l-4 border-l-[#A3D44A] bg-[#0A1020] p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <Icon
                  icon="bi:currency-dollar"
                  className="h-4 w-4 shrink-0 text-[#A3D44A]"
                />
                <h3 className="text-base font-semibold text-white">
                  What drives cost
                </h3>
              </div>

              <ul className="flex flex-col gap-2.5">
                {costDrivers.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start gap-3 text-xs font-normal leading-relaxed text-[#D1D1D1] sm:text-sm"
                  >
                    <Icon
                      icon="bi:check-circle-fill"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#A3D44A]"
                    />
                    <span>
                      <strong className="font-semibold text-white">
                        {item.label}
                      </strong>{" "}
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Animation>

          {/* Callout */}
          <Animation>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border-l-4 border-l-[#22D3EE] bg-[#0A1D2A] p-5 sm:p-6">
              <Icon
                icon="bi:calendar-check"
                className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
              />
              <p className="max-w-2xl text-xs font-normal leading-relaxed text-[#D1D1D1] sm:text-sm">
                <strong className="font-semibold text-white">
                  Start before the deal is on the line.
                </strong>{" "}
                Teams that wait until a six-figure deal is stuck in security
                review pay more and move slower than teams that build the
                foundation a quarter earlier.{" "}
                <Link
                  href="/company/contact"
                  className="text-[#6C9BFF] hover:underline"
                >
                  Contact ISECURION
                </Link>{" "}
                for a proposal sized to your stage and pipeline.
              </p>
            </div>
          </Animation>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <h2 className="text-[#FEFEFE] text-center">
            Selling to Regulated US Buyers?
          </h2>
          <div className="rounded-3xl bg-gradient-to-r from-[#4B3BFF] to-[#2F6BFF] p-6 sm:p-8 space-y-4 text-center mt-10">
            <h3 className="text-lg md:text-xl font-bold text-[#FFFFFF]">
              Banks, insurers, healthcare and public companies ask more
            </h3>

            <p className="text-base font-normal text-[#E3EAFF]">
              If your buyers are regulated under NYDFS, HIPAA, the FTC
              Safeguards Rule or SEC rules, read our guide to vCISO services
              across the USA for how those requirements reach your vendors.
            </p>

            <Link
              href="/services/vciso"
              className="inline-flex items-center gap-2 p-3 rounded-[10px] text-[#31435C] bg-[#FFFFFF] text-sm font-medium hover:bg-[#E3EAFF] transition-colors"
            >
              Read the USA vCISO Guide
              <Icon icon="akar-icons:arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      <FAQSection
        variant="insight"
        // eyebrow="FAQ'S"
        title="Frequently Asked Questions: vCISO for SaaS and AI Startups"
        faqs={faqs}
      />

      <InsightCTA
        heading="Stop Letting Security Reviews Slow Your Pipeline"
        paragraph="Tell us which deals are waiting on security. We will propose a scope, name an accountable vCISO and start on what unblocks revenue first. ISECURION is CREST accredited, CERT-In empanelled and ISO 27001:2022 certified."
        buttons={[
          {
            href: "/company/contact",
            content: (
              <>
                Talk to a vCISO
                <Icon icon="ep:right" width={20} aria-hidden="true" />
              </>
            ),
          },
          {
            href: "/services/vciso",
            content: "Explore vCISO services",
            className:
              "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
          },
          {
            href: "/company/contact",
            content: "Contact Us",
            className:
              "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
          },
        ]}
      />
    </div>
  );
}

export default VcsisoSassAiStartupInUs;
