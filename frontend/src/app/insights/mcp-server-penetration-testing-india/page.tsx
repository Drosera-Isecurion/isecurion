"use client";
import React, { useRef, useState } from "react";
import WordReveal, {
  Animation,
  AnimatedCard,
  LeftAnimation,
  GradientIcon,
  RightAnimation,
} from "../../../components/ui/Animation";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import InsightCTA from "../../../components/ui/InsightCTA";
import { Icon } from "@iconify/react";
import Link from "next/link";
import heroBackground from "../../../assets/services/backgroundPattern.png";
import FAQSection from "../../../components/sections/FAQSection";
import SOC2_CTA from "../../../components/sections/SOC2_CTA";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { useFormRedirect } from "../../../lib/formRedirect";
import { mcpCompliance } from "../../../services/api/contact";

import { motion } from "framer-motion";

interface ContactFormData {
  email: string;
  companyname: string;
  phonenumber: string;
  organisation: string;
  need: string;
  consent: boolean;
  turnstileToken: string;
}

const GUIDE_ITEMS = [
  "What MCP is and why it changes your attack surface",
  "Eight MCP risks to test for, with real-world incidents",
  "How an MCP pentest differs from VAPT and LLM red teaming",
  "CERT-In, DPDP, RBI, SEBI and IRDAI context for India",
  "Global standards, markets and a pre-test hardening checklist",
];

const BUILT_FOR = [
  "Fintech & BFSI",
  "SaaS",
  "Healthtech",
  "Global capability centres",
  "AI startups",
  "IT services",
];

const STATS = [
  {
    value: "6 Hrs",
    label: "CERT-In Window to Report Listed Incidents",
    color: "text-[#0F66EA]",
  },
  {
    value: "May 2027",
    label: "DPDP Rules Core Duties Begin",
    color: "text-[#C8912A]",
  },
  {
    value: "3",
    label: "MCP Spec Revisions in 2025 Reshaping Auth",
    color: "text-[#3B9E6A]",
  },
  {
    value: "9.6",
    label: "CVSS of the mcp-remote Flaw (CVE-2025-6514)",
    color: "text-[#E24B4A]",
  },
];

const objectives = [
  {
    icon: "boxicons:check-shield",
    title: "They hold credentials and reach",
    description:
      "Servers connect to CRMs, code repositories, databases, cloud consoles and payment systems using real tokens.",
  },
  {
    icon: "akar-icons:people-group",
    title: "They trust model output",
    description:
      "Tool arguments come from a model that untrusted content can steer.",
  },
  {
    icon: "flowbite:lock-time-outline",
    title: "They multiply",
    description:
      "A typical agent connects several servers, so one weak or malicious server can influence how the model uses the others.",
  },
];

type Card = {
  icon: string;
  title: string;
  body: string;
  gradient: string;
};

const CARDS: Card[] = [
  {
    title: "Customer and auditor scrutiny",
    body: "Enterprise buyers, especially in the US, UK and EU, now add AI and agent questions to security questionnaires. An independent MCP pentest report answers them with evidence instead of assurances.",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    icon: "bi-clipboard2-check-fill",
  },
  {
    title: "Regulatory clocks",
    body: "CERT-In's six-hour reporting rule already applies to Indian entities, and the DPDP Rules begin imposing core duties from May 2027. An agent that leaks personal data through a tool call can trigger obligations under both.",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    icon: "bi-stopwatch-fill",
  },
  {
    title: "Prototype-to-production drift",
    body: "Many MCP servers start as templates, community packages or demos. They often reach production with the broad access they were given to make the demo work.",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    icon: "bi-rocket-takeoff-fill",
  },
];

const CARDS1 = [
  {
    title: "Access to Sensitive Credentials & Systems",
    body: "MCP servers often connect to databases, cloud environments, code repositories, internal APIs and enterprise applications using credentials, tokens or delegated permissions. Compromising these connections can expose sensitive information or provide access to critical business systems.",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    icon: "bi-clipboard2-check-fill",
  },
  {
    title: "Reliance on Model-Generated Inputs",
    body: "Tool invocations and arguments may be influenced by model-generated output. Malicious prompts, untrusted content or manipulated context can influence how tools are selected or invoked, potentially resulting in unintended actions or data access.",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    icon: "bi-stopwatch-fill",
  },
  {
    title: "Interconnected AI Ecosystems",
    body: "AI applications can interact with multiple MCP servers and external services within a single workflow. Weaknesses in one server, integration or permission boundary may create opportunities to affect other connected systems, increasing the potential impact of a compromise.",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    icon: "bi-rocket-takeoff-fill",
  },
];

const commonAttacks = [
  {
    title: "Prompt injection into tool calls",
    body: "Instructions hidden in content the model reads, such as a web page, ticket, PDF or email, can steer it into calling tools the user never intended.",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    icon: "bi-chat-left-dots-fill",
  },
  {
    title: "Excessive Tool Permissions",
    body: "Malicious instructions in tool descriptions or schemas are visible to the model but often not to the user. A server can also change its tools after approval.",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    icon: "bi-bug-fill",
  },
  {
    title: "Weak authentication & authorisation",
    body: "Authorisation is optional in the MCP specification, so many servers ship with none, with shared API keys, or with checks that cover the server but not each tool.",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    icon: "bi-person-lock",
  },
  {
    title: "Token misuse and confused deputy",
    body: "Accepting tokens issued for other services, passing client tokens through to downstream APIs or mishandling OAuth consent in proxy servers breaks core OAuth boundaries.",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    icon: "bi-key-fill",
  },
  {
    title: "Injection in tool code",
    body: "Tools that build shell commands, SQL queries, file paths or URLs from model-supplied arguments inherit classic flaws: command injection, SQL injection, path traversal and SSRF.",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    icon: "bi-terminal-fill",
  },
  {
    title: "Over-privileged tools and scope creep",
    body: "A tool that needs read access but holds write or admin rights turns a small mistake into a major incident, and scopes tend to grow over time.",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    icon: "bi-unlock-fill",
  },
  {
    title: "Cross-tenant and cross-server leakage",
    body: "Weak session or tenant isolation can expose one customer's data to another, and one server can shadow or manipulate the tools of another.",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    icon: "bi-people-fill",
  },
  {
    title: "Supply chain and local tooling",
    body: "Community servers, npm packages, desktop configs and debugging tools run with developer-level access. Several critical MCP flaws have been in the tooling, not the servers.",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    icon: "bi-box-seam-fill",
  },
];

const SERVERS = [
  {
    name: "MCP Server A",
    parts: "Tools · Resources · Prompts",
    description:
      "Connects the AI application to Database / API systems, enabling access to structured data, queries and external services.",
  },
  {
    name: "MCP Server B",
    parts: "Tools · Resources · Prompts",
    description:
      "Connects the AI application to Cloud / SaaS / Files environments, allowing interaction with cloud platforms, enterprise applications and file-based resources.",
  },
];

const INCIDENTS = [
  {
    when: "April 2025",
    case: "Tool poisoning research (Invariant Labs)",
    happened:
      "Researchers showed that instructions hidden in an MCP tool description could make a model leak data, including against a WhatsApp MCP server, while the user saw nothing unusual.",
    lesson: "Treat tool metadata as untrusted input",
  },
  {
    when: "June 2025",
    case: "MCP Inspector, CVE-2025-49596 (CVSS 9.4)",
    happened:
      "The debugging tool's proxy accepted unauthenticated requests, allowing code execution on a developer machine through a malicious web page. Fixed in version 0.14.1.",
    lesson: "Developer tooling is attack surface",
  },
  {
    when: "July 2025",
    case: "mcp-remote, CVE-2025-6514 (CVSS 9.6)",
    happened:
      "A crafted authorisation URL from an untrusted MCP server could run operating system commands on the client. Versions 0.0.5 to 0.1.15 were affected.",
    lesson: "Clients must treat servers as hostile",
  },
  {
    when: "2025",
    case: "Look-alike email MCP package",
    happened:
      "A malicious npm package posing as a legitimate email service MCP server was reported to leak sensitive data from the people who installed it.",
    lesson: "Vet and pin every package",
  },
  {
    when: "2025",
    case: "Asana MCP cross-organisation exposure",
    happened:
      "A tenant isolation flaw in a SaaS vendor's MCP feature was reported to expose data across organisations.",
    lesson: "Test tenant isolation explicitly",
  },
];

const versus = [
  {
    when: "Core question",
    case: "Can an attacker break the application or infrastructure?",
    happened: "Can an attacker make the model misbehave?",
    lesson: "Can an attacker make the model's tools do harm?",
  },
  {
    when: "Typical targets",
    case: "Web apps, APIs, networks, cloud",
    happened: "Chatbots, prompts, guardrails",
    lesson: "MCP servers, clients, tool schemas, OAuth flows, agent workflows",
  },
  {
    when: "Typical findings",
    case: "Injection, broken access control, misconfiguration",
    happened: "Jailbreaks, data leakage, unsafe outputs",
    lesson:
      "Tool abuse, token misuse, poisoned tools, cross-tenant exposure, agent-driven privilege escalation",
  },
  {
    when: "Use it when",
    case: "Always, for the surrounding stack",
    happened: "You care about model behaviour and safety",
    lesson: "An AI can call tools or reach your data",
  },
];

const methodologySteps = [
  {
    number: "01",
    step: "Phase 01",
    title: "Scope and architecture mapping",
    description:
      "We inventory hosts, clients, servers, tools, resources, transports and identities, and map where data and credentials flow. We also record which servers are first-party, third-party or community-built.",
    side: "left",
  },
  {
    number: "02",
    step: "Phase 02",
    title: "Threat modelling",
    description:
      "We identify trust boundaries and the combinations that matter most, such as an agent that can read private data, ingest untrusted content and send data outward. Tools are ranked by blast radius.",
    side: "right",
  },
  {
    number: "03",
    step: "Phase 03",
    title: "Authentication, authorisation and transport",
    description:
      "We test OAuth flows and token handling against the MCP authorisation model: audience validation, token passthrough, redirect URIs, consent, session management, scope enforcement and stdio launch behaviour.",
    side: "left",
  },
  {
    number: "04",
    step: "Phase 04",
    title: "Tool and input testing",
    description:
      "We attack every tool the way we would attack an API: command, SQL and template injection, path traversal, SSRF, unsafe deserialisation, schema abuse and missing rate limits.",
    side: "right",
  },
  {
    number: "05",
    step: "Phase 05",
    title: "Agent-level adversarial testing",
    description:
      "Using realistic agent configurations, we run indirect prompt injection through every data source, tool poisoning, cross-server shadowing, rug-pull simulation, data exfiltration through rendered content and attempts to bypass human approval steps.",
    side: "left",
  },
  {
    number: "06",
    step: "Phase 06",
    title: "Reporting, retest and evidence",
    description:
      "You receive risk-rated findings with proof-of-concept steps, fixes your developers can apply, a retest to confirm closure and evidence mapped to the OWASP, NIST AI RMF, ISO/IEC 42001 and Indian regulatory requirements you report against.",
    side: "right",
  },
];

const ROWS = [
  {
    instrument: "CERT-In Directions (28 April 2022)",
    why: "Listed cyber incidents must be reported within six hours of noticing them, and logs must be kept within India for a rolling 180 days. An agent-driven data leak can qualify.",
    prepare:
      "Tool-call logging, synchronised clocks, a response plan that names who reports",
  },
  {
    instrument: "DPDP Act 2023 and DPDP Rules 2025",
    why: "Data fiduciaries must apply reasonable security safeguards and notify breaches. The Rules were notified in November 2025, core obligations commence in May 2027, and the earlier SPDI Rules remain in force until then.",
    prepare:
      "A map of what each tool can read, least-privilege access, a breach playbook",
  },
  {
    instrument: "RBI (banks, NBFCs, payment entities)",
    why: "IT governance, outsourcing and cyber resilience expectations apply to AI integrations in regulated workflows. RBI FREE-AI Committee report, published in 2025, adds AI-specific governance expectations.",
    prepare:
      "Documented risk assessment and independent testing evidence for each AI integration",
  },
  {
    instrument: "SEBI CSCRF",
    why: "SEBI-regulated entities follow the Cybersecurity and Cyber Resilience Framework, which expects testing and audit evidence for systems in scope.",
    prepare:
      "Pentest reports and closure tracking that include AI tooling in scope",
  },
  {
    instrument: "IRDAI cyber security guidelines",
    why: "Insurers and intermediaries must govern and test systems that handle policyholder data, including newer AI integrations.",
    prepare: "The same evidence pattern: tested, tracked, retested",
  },
];

const industriesWeServe = [
  {
    Icon: "boxicons:bank",
    heading: "Fintech and BFSI",
    description:
      "Agents connected to customer, payment and lending systems, where a bad tool call carries financial and regulatory impact.",
  },
  {
    Icon: "iconmind:vpc-outline-regular",
    heading: "SaaS and Product Companies",
    description:
      "Customer-facing MCP servers and AI features that must prove tenant isolation to enterprise buyers.",
  },
  {
    Icon: "iconmind:medical-record-outline-regular",
    heading: "Healthtech",
    description:
      "Assistants that read patient or claims data, where DPDP safeguards and sector rules apply.",
  },
  {
    Icon: "ri:global-line",
    heading: "Global Capability Centres",
    description:
      "Internal AI tooling built in India for global parents, which must meet group security standards.",
  },
  {
    Icon: "ic:outline-business-center",
    heading: "IT services and Offshore Delivery",
    description:
      "Teams using agents and MCP servers on client code and environments, where a compromised developer tool becomes a client breach.",
  },
  {
    Icon: "energy-icons:ai-sparkle-20-bold",
    heading: "AI-First Startups",
    description:
      "Agent platforms and MCP marketplaces where security evidence supports funding and enterprise sales.",
  },
];

const globalStandards = [
  {
    title: "MCP specification",
    body: "Defines OAuth 2.1-based authorisation for HTTP transports, protected resource metadata, resource indicators and an explicit ban on token passthrough. Authorisation is optional, so verify it is actually implemented. Read the authorisation spec.",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    icon: "bi-diagram-3-fill",
  },
  {
    title: "OWASP projects",
    body: "The Top 10 for LLM Applications, the Top 10 for Agentic Applications (December 2025) and the MCP Top 10, which is still beta and works best as a reference list.",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    icon: "bi-bug-fill",
  },
  {
    title: "NIST AI RMF",
    body: "Govern, Map, Measure and Manage. MCP test results provide measurement evidence and feed risk treatment decisions.",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    icon: "bi-bullseye",
  },
  {
    title: "ISO/IEC 42001",
    body: (
      <>
        The AI management system standard. Pentest results support risk
        treatment and monitoring controls. See our{" "}
        <Link
          href="/services/iso-42001-compliance"
          className="text-[#0F66EA] hover:underline cursor-pointer"
        >
          {" "}
          ISO 42001 services.
        </Link>
      </>
    ),
    gradient: "from-[#FBBF24] to-[#F472B6]",
    icon: "bi-patch-check-fill",
  },
];

const globalMarkets = [
  {
    title: "United States",
    body: (
      <>
        Enterprise security reviews, SOC 2 and NIST AI RMF alignment drive most
        requests for AI integration evidence. See{" "}
        <Link
          href="/services/soc-2-compliance"
          className="text-[#0F66EA] underline"
        >
          SOC 2 compliance
        </Link>
        .
      </>
    ),
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    icon: "bi-flag-fill",
  },
  {
    title: "European Union and UK",
    body: (
      <>
        GDPR, DORA for financial entities and the EU AI Act's risk management
        expectations make independent testing evidence valuable. See{" "}
        <Link href="/services/gdpr" className="text-[#0F66EA] underline">
          GDPR
        </Link>{" "}
        and{" "}
        <Link
          href="/services/dora-compliance"
          className="text-[#0F66EA] underline"
        >
          DORA
        </Link>
        .
      </>
    ),
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    icon: "bi-globe-europe-africa",
  },
  {
    title: "Singapore",
    body: (
      <>
        MAS Technology Risk Management Guidelines expect regular testing of
        critical systems, which covers AI integrations connected to them. See
        our{" "}
        <Link
          href="/insights/mas-trm-compliance-services-singapore"
          className="text-[#0F66EA] underline"
        >
          {" "}
          MAS TRM guide.
        </Link>
      </>
    ),
    gradient: "from-[#7CB342] to-[#A4C75F]",
    icon: "bi-geo-alt-fill",
  },
  {
    title: "UAE and Middle East",
    body: (
      <>
        Financial and virtual asset regulators expect demonstrable security
        testing from technology providers. See{" "}
        <Link
          href="/services/uae-vasp-compliance-advisory"
          className="text-[#0F66EA] underline"
        >
          {" "}
          UAE VASP compliance.
        </Link>
      </>
    ),
    gradient: "from-[#FBBF24] to-[#F472B6]",
    icon: "bi-sun-fill",
  },
];

const faqs = [
  {
    question: "What is MCP server penetration testing?",
    answer:
      "MCP server penetration testing is a hands-on security assessment of Model Context Protocol servers, the clients that connect to them and the AI workflows around them. Testers try to abuse authentication, authorisation, tool inputs, tool descriptions and agent behaviour to show how an attacker could reach data or systems the AI is allowed to touch.",
  },
  {
    question:
      "How is an MCP pentest different from normal VAPT or LLM red teaming?",
    answer:
      "Traditional VAPT tests the application and infrastructure around a system. LLM red teaming tests model behaviour such as jailbreaks. An MCP pentest sits between them: it tests the tool layer that turns model output into real actions, including OAuth flows, tool permissions, injection in tool code, tool poisoning and cross-server trust. Most programmes need all three.",
  },
  {
    question: "Do Indian companies need an MCP server pentest?",
    answer:
      "Any Indian organisation that connects AI assistants or agents to internal data, SaaS tools or customer systems through MCP has a new privileged interface to protect. It matters most for fintech, BFSI, healthtech, SaaS and global capability centres, where customers, auditors and regulators ask for evidence that AI integrations were independently tested.",
  },
  {
    question: "Which Indian regulations are relevant to MCP security?",
    answer:
      "There is no MCP-specific law in India, but several obligations apply to the systems MCP connects. The CERT-In Directions of April 2022 require listed cyber incidents to be reported within six hours. The DPDP Act and Rules require reasonable security safeguards and breach notification, with core obligations commencing in May 2027. Sector regulators such as RBI, SEBI and IRDAI add their own technology and cyber resilience expectations. Confirm applicability with your legal and compliance advisers.",
  },
  {
    question: "Is ISECURION CREST accredited for penetration testing?",
    answer:
      "Yes. ISECURION is CREST accredited for penetration testing and is a CERT-In empanelled information security auditing organisation. MCP and AI security engagements are delivered under the same quality-assured, human-led methodology, with AI used to assist testers rather than replace them.",
  },
  {
    question: "What does the MCP specification say about security?",
    answer:
      "The MCP specification defines an authorisation model for HTTP transports based on OAuth 2.1 and treats MCP servers as OAuth resource servers. Its security best practices page covers confused deputy attacks, token passthrough, which it forbids, session hijacking and related risks. Authorisation is optional in the specification, so many servers ship without it, and the spec cannot guarantee that a particular server implements its controls correctly. That is what a pentest verifies.",
  },
  {
    question: "What are the most common MCP vulnerabilities?",
    answer:
      "Common findings include prompt injection that triggers unintended tool calls, tool poisoning through malicious tool descriptions, missing or weak authorisation on tools, token misuse, command or path injection in tool code, over-privileged tool scopes, cross-tenant data exposure and untrusted third-party servers or packages. Publicly reported cases include critical flaws in mcp-remote and the MCP Inspector.",
  },
  {
    question: "What is the OWASP MCP Top 10?",
    answer:
      "The OWASP MCP Top 10 is OWASP's first dedicated list of risks for Model Context Protocol implementations. It is still a beta project, so it works best as a reference alongside the OWASP Top 10 for LLM Applications and the OWASP Top 10 for Agentic Applications, not as a final standard.",
  },
  {
    question: "How long does an MCP server pentest take and what do I receive?",
    answer:
      "Timelines depend on the number of servers, tools, identities and integrations in scope, and standard AI security assessments typically take two to four weeks. You receive an executive summary, a technical report with proof-of-concept evidence, developer-friendly remediation guidance, a retest of fixes and evidence mapped to the frameworks you report against.",
  },
  {
    question: "Can you test MCP servers in production?",
    answer:
      "Yes, with agreed rules of engagement. We normally test against a staging environment with realistic data and permissions, and use carefully controlled, read-only or sandboxed actions when production testing is unavoidable, because an agent with live tool access can change real data.",
  },
];

const ourServices = [
  {
    heading: "Identity and access",
    list: [
      "Require authentication on every remote server, using OAuth 2.1 with per-client consent",
      "Validate token audience, and never pass client tokens through to downstream APIs",
      "Enforce authorisation per tool and per user, not only at the server edge",
    ],
  },
  {
    heading: "Tool design",
    list: [
      "Give each tool the least privilege it needs, and split read tools from write tools",
      "Validate and constrain every argument, using allow-lists for paths, hosts and commands",
      "Require human approval for destructive or high-value actions",
    ],
  },
  {
    heading: "Agent and prompt safety",
    list: [
      "Treat tool descriptions, schemas and outputs as untrusted input",
      "Pin and review server versions, and alert when tool definitions change",
      "Separate servers that read untrusted content from servers that can send data outward",
    ],
  },
  {
    heading: "Operations and supply chain",
    list: [
      "Log every tool call with user, parameters and result, and send the logs to your SIEM",
      "Run servers in sandboxes with scoped credentials and no shared secrets",
      "Keep an inventory of approved servers, and block unknown ones",
    ],
  },
];

const businessImpact = [
  {
    title: "Independent accreditation",
    description:
      "Is the provider CREST accredited for penetration testing, and CERT-In empanelled for audit work?",
  },
  {
    title: "MCP-specific method",
    description:
      "Can they show how they test OAuth flows, tool poisoning and cross-server risk, not only a generic web test?",
  },
  {
    title: "Manual depth",
    description:
      "Are findings human-validated with proof-of-concept evidence, rather than scanner output?",
  },
  {
    title: "Safe execution",
    description:
      "Will they agree rules of engagement for agents that have live tool access?",
  },
  {
    title: "Useful output",
    description:
      "Are fixes developer-friendly, is a retest included, and are findings mapped to the frameworks you report against?",
  },
  {
    title: "Data handling",
    description:
      "Where are your data and test evidence stored, and who can access them?",
  },
];

const relatedServices = [
  {
    title: "MCP Pentesting & AI Security",
    description: "Service scope, deliverables and FAQs",
    icon: "bi-diagram-3-fill",
    gradient: "from-[#7955F5] to-[#4169F5]",
  },
  {
    title: "AI-Augmented Red Team",
    description: "Human-led attack simulation boosted by AI",
    icon: "bi-bullseye",
    gradient: "from-[#3488F5] to-[#26C6DC]",
  },
  {
    title: "Vulnerability Assessment & Penetration Testing",
    description: "Web, API, mobile, cloud and network testing",
    icon: "bi-bug-fill",
    gradient: "from-[#8BC34A] to-[#A2CE65]",
  },
  {
    title: "DevSecOps",
    description: "Secure CI/CD and pipeline controls",
    icon: "bi-gear-wide-connected",
    gradient: "from-[#FFB344] to-[#EF6CA6]",
  },
  {
    title: "Cloud Security Assessment",
    description: "Secure the infrastructure behind your agents",
    icon: "bi-cloud-check-fill",
    gradient: "from-[#E75DB5] to-[#9255EB]",
  },
  {
    title: "Incident Response & DFIR",
    description: "Prepare for the six-hour CERT-In clock",
    icon: "bi-life-preserver",
    gradient: "from-[#7955F5] to-[#4169F5]",
  },
  {
    title: "ISO 42001 (AIMS)",
    description: "AI management system readiness",
    icon: "bi-patch-check-fill",
    gradient: "from-[#3488F5] to-[#26C6DC]",
  },
  {
    title: "DPDP Compliance",
    description: "Prepare for the May 2027 obligations",
    icon: "bi-shield-lock-fill",
    gradient: "from-[#7CB342] to-[#A4C75F]",
  },
];

const GRID2 =
  "md:grid md:grid-cols-[115px_minmax(0,1fr)_190px] md:gap-x-5 lg:grid-cols-[150px_minmax(0,1fr)_230px] lg:gap-x-10";

const GRID =
  "md:grid md:grid-cols-[62px_158px_minmax(0,1fr)_120px] md:gap-x-5 lg:grid-cols-[62px_170px_minmax(0,1fr)_130px] lg:gap-x-8";

function MobileLabel({ children }: { children: string }) {
  return (
    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#7d84a6] md:hidden">
      {children}
    </span>
  );
}

function CheckIcon() {
  return (
    <span className="mt-[2.5px] flex h-[15px] w-[14px] shrink-0 items-center justify-center rounded-full bg-[#A4C75F]">
      <svg viewBox="0 0 12 12" className="h-[8px] w-[8px]" fill="none">
        <path
          d="M2.5 6.2l2.2 2.2 4.8-4.8"
          stroke="#0f0c0c"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function McpPentestHero() {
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
    setLoading(true);
    try {
      const response = await mcpCompliance({ ...data, turnstileToken });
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
    <div className="bg-[#07101D]">
      <section
        className={`relative isolate overflow-hidden bg-black text-white`}
      >
        {/* blue glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[100px] top-[100px] z-0 h-[550px] w-[560px] rounded-full bg-[#0F66EA]/30 blur-[140px] lg:left-[100px]"
        />

        <div className="mx-auto w-full max-w-[1240px] px-5 pb-14 pt-8 sm:px-8 md:pb-16 lg:px-6">
          <div className="mb-10 md:mb-12">
            <InsightBreadcrumb currentPage="MCP Server Penetration Testing in India" />
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
            {/* ---------------- LEFT ---------------- */}
            <div className="min-w-0">
              <p className="mb-5 text-sm sm:text-base font-medium uppercase tracking-[0.02em] text-[#0F66EA]">
                Model Context Protocol • AI Agent Security
              </p>

              <h1
                className={`mb-5 text-[30px] font-semibold leading-[1.3] text-white sm:text-[44px] `}
              >
                MCP Server Penetration Testing in India
              </h1>

              <p className="mb-5 text-sm leading-[1.6] text-[#D1D1D1] lg:text-lg lg:max-w-[445px]">
                Securing Model Context Protocol servers that connect AI
                assistants and agents to files, databases, APIs and workflows.
              </p>

              <p className="mb-6 text-[14px] leading-[1.6] text-[#D1D1D1] lg:text-lg lg:max-w-[445px]">
                The Model Context Protocol (MCP) lets AI assistants and agents
                read files, query databases, call APIs and trigger workflows.
                Every MCP server is therefore a privileged interface that an AI
                model, and anyone who can influence what that model reads, can
                drive.
              </p>

              <p className="mb-3 text-[13px] sm:text-[15px] font-bold text-white">
                In this guide:
              </p>
              <ul className="mb-7 space-y-[9px]">
                {GUIDE_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] leading-[1.45] text-[#D1D1D1] lg:text-[15px]"
                  >
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* callout */}
              <div className="mb-9 rounded-[8px] border-l-[4px] border-l-[#22c8e6] bg-[#22D3EE12] px-4.5 py-4 text-[14px] leading-[1.6] text-[#D1D1D1] max-w-[420px]">
                <strong className="font-bold text-white">
                  Building or buying MCP servers right now?
                </strong>{" "}
                Tell us which servers, tools and data sources are in scope. We
                will propose a plan you can act on.
              </div>

              {/* CTA */}
              <div
                className="mt-6 text-center lg:text-left animate-hero-reveal"
                style={{ animationDelay: "780ms" }}
              >
                <Link href="/company/contact">
                  <button
                    type="button"
                    className="inline-flex h-[45px] items-center justify-center rounded-lg bg-white px-5 text-[13px] font-semibold text-[#31435C] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f3f3f3] cursor-pointer"
                  >
                    Request an MCP pentest quote {""}
                    <span className="ml-1.5 text-[17px] leading-none text-[#31435C]">
                      <Icon icon="mdi:arrow-right"></Icon>
                    </span>
                  </button>
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[13px] font-bold text-[#D1D1D1]">
                  Built for:
                </span>
                {BUILT_FOR.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#96A5FF57] bg-[#7C5CFF24] px-3 py-[7px] text-[13px] text-[#DCE4FF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* ---------------- RIGHT (FORM) ---------------- */}
            <div className="w-full rounded-[20px] bg-[#202123] p-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-[32px] lg:p-[30px] xl:p-[40px]">
              <div>
                <h2 className="text-[18px] font-medium leading-[1.3] text-white sm:text-[19px]">
                  Request an MCP Pentest Quote
                </h2>

                <p className="mt-3 text-[14px] leading-[1.5] text-[#D9D9D9]">
                  Tell us what you need. We reply within one working day.
                </p>
              </div>

              {/* Form*/}

              <form className="mt-8" onSubmit={handleSubmit(submit)} noValidate>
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
                      required
                      className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] font-normal text-white outline-none placeholder:text-[#D1D1D1] ${errors.email ? "border border-red-500" : "border-[1.14px] border-[#262D3D]"}`}
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        },
                      })}
                    />

                    {errors.email && (
                      <p className="text-sm font-normal text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="companyname"
                      className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                    >
                      Company Name <span className="text-[#E42F23]">*</span>
                    </label>

                    <input
                      id="companyname"
                      name="companyname"
                      type="text"
                      placeholder="Company name"
                      required
                      className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] font-normal text-white outline-none placeholder:text-[#D1D1D1] ${errors.companyname ? "border border-red-500" : ""}`}
                      {...register("companyname", {
                        required: "Company name is required",
                        pattern: {
                          value: /^[a-zA-Z0-9\s&.,'-]+$/,
                          message: "Please enter a valid company name",
                        },
                      })}
                    />

                    {errors.companyname && (
                      <p className="text-sm font-normal text-red-500">
                        {errors.companyname.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 mt-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                    >
                      Phone/WhatsApp Number{" "}
                      <span className="text-[#E42F23]">*</span>
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91.... "
                      required
                      className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] font-normal text-white outline-none placeholder:text-[#D1D1D1] ${errors.phonenumber ? "border border-red-500" : "border-[1.14px] border-[#262D3D]"}`}
                      {...register("phonenumber", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^[0-9]+$/,
                          message: "Only numbers are allowed",
                        },
                      })}
                    />

                    {errors.phonenumber && (
                      <p className="text-sm font-normal text-red-500">
                        {errors.phonenumber.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="country"
                      className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                    >
                      Type of Organisation{" "}
                      <span className="text-[#F04444]">*</span>
                    </label>

                    <div className="relative">
                      <select
                        id="organisation"
                        name="organisation"
                        required
                        aria-placeholder="Type of Organization"
                        className={`h-[43px] w-full appearance-none rounded-[7px] border border-[#29292C] bg-[#090304] px-3 pr-10 text-[13px] font-normal  outline-none text-[#D1D1D1] outline-none ${errors.organisation ? "border border-red-500" : "border-[1.14px] border-[#262D3D]"}`}
                        {...register("organisation", {
                          required: "Organization is required",
                        })}
                      >
                        <option value="">Type of Organisation</option>
                        <option value="Fintech / BFSI">Fintech / BFSI</option>
                        <option value="SaaS / product company">
                          SaaS / product company
                        </option>
                        <option value="AI startup">AI startup</option>
                        <option value="Healthtech / healthcare">
                          Healthtech / healthcare
                        </option>
                        <option value="Global capability centre / enterprise IT">
                          Global capability centre / enterprise IT
                        </option>
                        <option value="IT services provider">
                          IT services provider
                        </option>
                        <option value="Other">Other</option>
                      </select>

                      {/* Custom Dropdown Arrow */}
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#777]">
                        <svg
                          width="14"
                          height="8"
                          viewBox="0 0 14 8"
                          fill="none"
                        >
                          <path
                            d="M1 1L7 7L13 1"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>

                    {errors.organisation && (
                      <p className="text-sm font-normal text-red-500">
                        {errors.organisation.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="assessmentType"
                    className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                  >
                    What do you need? <span className="text-[#F04444]">*</span>
                  </label>

                  <div className="relative">
                    <select
                      id="need"
                      name="need"
                      required
                      className={`h-[43px] w-full appearance-none rounded-[7px] border border-[#29292C] bg-[#090304] px-3 pr-10 text-[13px] font-normal text-[#D1D1D1] outline-none ${errors.need ? "border border-red-500" : "border-[1.14px] border-[#262D3D]"}`}
                      {...register("need", {
                        required: "Your need is required",
                      })}
                    >
                      <option value="">What do you need?</option>

                      <option value="MCP server penetration test">
                        MCP server penetration test
                      </option>
                      <option value="MCP + AI agent / LLM security assessment">
                        MCP + AI agent / LLM security assessment
                      </option>
                      <option value="MCP security architecture review">
                        MCP security architecture review
                      </option>
                      <option value="AI-assisted penetration test">
                        AI-assisted penetration test
                      </option>
                      <option value="Retest of earlier findings">
                        Retest of earlier findings
                      </option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>

                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#777]">
                      <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                        <path
                          d="M1 1L7 7L13 1"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>

                  {errors.need && (
                    <p className="text-sm font-normal text-red-500">
                      {errors.need.message}
                    </p>
                  )}
                </div>

                {/* Captcha */}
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
                <div className="mt-5 flex flex-col gap-1.5">
                  <div className="flex items-start gap-2.5">
                    <input
                      id="consent"
                      type="checkbox"
                      required
                      {...register("consent", {
                        required:
                          "Please accept the Terms of Use and Privacy Policy",
                      })}
                      className={`mt-[2px] h-[14px] w-[14px] shrink-0 rounded-[2px] border border-[#A8A8A8] ${
                        errors.consent ? "border-red-500" : ""
                      }`}
                    />

                    <label
                      htmlFor="consent"
                      className="text-[10px] leading-[1.7] text-[#BDBDBD] sm:text-[11px]"
                    >
                      By clicking submit below, you agree to our Terms of Use
                      and Privacy Policy. Additionally, you consent to allow
                      ISECURION Technology & Consulting Pvt. Ltd. to store and
                      process the personal information submitted above to
                      provide you the content requested.
                    </label>
                  </div>

                  {errors.consent && (
                    <p className="text-sm font-normal text-red-500">
                      {errors.consent.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`mt-8 flex px-10 py-4 w-full items-center justify-center rounded-[7px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed" : "cursor-pointer"}`}
                >
                  {loading ? "Submitting..." : "Get My Free Gap Snapshot"} {""}
                  <span className="ml-1.5 text-[18px] leading-none">
                    <Icon icon="mdi:arrow-right" />
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className={`w-full bg-[#050B18] py-12 sm:py-16 lg:py-[63px]`}>
        <div className="w-full border-y border-[#13304F] bg-[#081528]/60">
          <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-8 lg:px-6 lg:py-[28px]">
            <dl className="grid grid-cols-1 gap-x-6 gap-y-8 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-x-14">
              {STATS.map((s) => (
                <div key={s.value} className="min-w-0 lg:pl-0">
                  <dt
                    className={`${s.color} mb-2 text-[40px] font-medium leading-[1.1] sm:text-[44px] xl:text-[46px]`}
                  >
                    {s.value}
                  </dt>
                  <dd className="max-w-[180px] text-[13px] font-light leading-[1.6] text-[#B1B2B4]">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="relative bg-[#050B18] pt-16 text-white sm:pt-18 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <Animation>
            <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
              {/* LEFT COLUMN: OVERVIEW */}
              <div className="min-w-0">
                <p className="text-[14px] font-semibold uppercase leading-[18px] tracking-[0.2px] text-[#0F66EA] sm:text-base ">
                  UNDERSTANDING MCP
                </p>

                <WordReveal
                  text="Understanding the Model Context Protocol (MCP)"
                  className="mt-4 max-w-[570px]  text-[28px] font-medium leading-[1.3] tracking-[-0.02em] text-white sm:text-[34px] lg:mx-0 lg:text-[36px] xl:text-[40px]"
                ></WordReveal>

                <div className="mt-[22px] max-w-[510px] space-y-5 text-[15px] font-normal leading-[1.72] text-[#D1D1D1] sm:text-[16px] lg:mx-0 lg:text-[16px] xl:text-[17px]">
                  <Animation>
                    <p
                      className="animate-hero-reveal"
                      style={{ animationDelay: "700ms" }}
                    >
                      The Model Context Protocol is an open standard that lets
                      AI applications connect to external tools and data in a
                      consistent way. A host such as an AI assistant, IDE or
                      agent runs an MCP client, which talks to one or more MCP
                      servers. Each server exposes tools the model can call,
                      resources it can read and prompts it can reuse. Servers
                      run either locally over stdio or remotely over HTTP.
                    </p>
                  </Animation>
                </div>
              </div>

              {/* RIGHT COLUMN: OBJECTIVES */}
              <div className="min-w-0">
                <p className="mb-7 text-center text-[14px] font-semibold uppercase leading-[18px] text-[#0F66EA] sm:text-base md:text-left">
                  Why MCP Servers Become High-Value Targets
                </p>

                <div className="relative">
                  {objectives.map((step, index) => (
                    <AnimatedCard
                      key={index}
                      delay={index * 0.15}
                      className="relative z-10 flex min-w-0 items-start gap-3 pb-7 last:pb-0 sm:gap-5"
                    >
                      {/* ICON BADGE */}
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#8D8D8D57] text-[#A0AEC0]">
                        <Icon
                          icon={step.icon}
                          className="h-[22px] w-[22px] text-gray-300"
                        />
                      </div>

                      {/* TEXT CONTENT */}
                      <div className="min-w-0 pt-2">
                        <h3 className="text-[15px] font-medium leading-tight text-white sm:text-base">
                          {step.title}
                        </h3>

                        <p className="mt-2.5 max-w-[400px] text-[13px] leading-relaxed text-[#D1D1D1] sm:text-[14px]">
                          {step.description}
                        </p>
                      </div>
                    </AnimatedCard>
                  ))}
                </div>
              </div>
            </div>
          </Animation>

          <div className="mt-14 rounded-[12px] border-l-[4px] border-l-[#22D3EE] bg-[#22D3EE12] px-6.5 py-5 text-[14px] sm:text-base leading-[1.6] text-[#FFFFFF] max-w-full">
            Think of an MCP server as an API gateway whose caller can be talked
            into things. Authentication tells you who is calling. It does not
            tell you whether the caller is being manipulated.
          </div>
        </div>
      </section>

      <section className="w-full bg-[#050B18] py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[31px]">
          <p className="mb-5 text-sm sm:text-base font-medium uppercase tracking-[0.01em] text-[#0F66EA]">
            Why MCP security matters now
          </p>

          <p className="mb-12 max-w-[1030px] text-[15px] sm:text-lg leading-[1.7] text-[#D1D1D1] sm:text-[16px] lg:mb-[62px]">
            India has one of the world&apos;s largest developer populations, a
            fast-growing base of AI-first startups and thousands of global
            capability centres building internal AI tooling for parent companies
            abroad. MCP makes it cheap to connect all of that to real systems.
            It also makes it cheap to connect them badly.
          </p>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
            {CARDS.map((c) => (
              <article
                key={c.title}
                className="rounded-[20px] border border-[#96A5FF29] bg-gradient-to-r from-[#FFFFFF0B] to-[#FFFFFF04] p-6 sm:px-7 sm:py-9"
              >
                <span
                  className={`mb-6 flex h-[50px] w-[50px] items-center justify-center rounded-[11px] bg-gradient-to-br ${c.gradient}`}
                >
                  <Icon
                    icon={c.icon}
                    className="h-[22px] w-[22px] text-white"
                    aria-hidden
                  />
                </span>
                <h3 className="mb-3 text-[17px] sm:text-[19px] font-medium leading-snug text-white">
                  {c.title}
                </h3>
                <p className="text-[14px] sm:text-base leading-[1.75] text-[#D1D1D1]">
                  {c.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-[12px] border-l-[3px] border-l-[#22D3EE] bg-[#0a1a26] px-4 py-5 text-[14px] leading-[1.6] text-white sm:px-[17px] sm:text-[15px] lg:mt-[60px]">
            Want the service view instead of the guide? See{" "}
            <Link href="/services/ai-mcp-security-services">
              <span className="text-[#0F66EA] cursor-pointer hover:underline">
                ISECURION&apos;s MCP server pentesting and AI security services
              </span>
            </Link>
            for scope, deliverables and FAQs.
          </div>
        </div>
      </section>

      <section className="w-full bg-[#050B18] py-12 sm:py-14 lg:py-[44px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[33px]">
          {/* heading */}
          <p className="mb-5 text-[12.5px] sm:text-base font-medium uppercase tracking-[0.01em] text-[#0F66EA]">
            Why MCP security matters now
          </p>

          <h2 className="mb-6 max-w-[470px] text-[30px] font-normal leading-[1.4] text-white sm:text-[34px] lg:text-[36px]">
            The Architecture Behind MCP
          </h2>

          <p className="text-[14.5px] leading-[1.75] text-[#D1D1D1] sm:text-[17px] max-w-[1024px]">
            MCP follows a client-server model, where AI applications connect to
            MCP servers to access tools, resources and prompts. This
            architecture enables flexibility, but also creates new trust
            boundaries.
          </p>

          {/* host */}
          <div className="mx-auto mt-14 max-w-[700px] text-center sm:mt-16 lg:mt-[80px]">
            <h3 className="mb-4 text-[19px] font-normal uppercase leading-snug text-white sm:text-[22px]">
              AI Application / MCP Host
            </h3>
            <p className="mb-5 text-[16px] leading-snug text-[#D1D1D1] sm:text-[18px]">
              AI Model · User Interaction · MCP Client
            </p>
            <p className="mx-auto max-w-[690px] text-[14px] leading-[1.75] text-[#D1D1D1] sm:text-[15px]">
              The AI application serves as the central interface where users
              interact with AI models and MCP clients coordinate access to
              external tools and resources.
            </p>
          </div>

          {/* servers */}
          <div className="mt-12 grid grid-cols-1 sm:mt-14 md:grid-cols-2 lg:mt-[62px]">
            {SERVERS.map((s, i) => (
              <div
                key={s.name}
                className={[
                  "min-w-0 py-8 md:py-0",
                  i === 0
                    ? "border-b border-[#1d2d36] md:border-b-0 md:border-r md:pr-8 lg:pr-12 lg:pl-9"
                    : "md:pl-8 lg:pl-[98px]",
                ].join(" ")}
              >
                <h4 className="mb-4 text-[19px] font-normal leading-snug text-white sm:text-[22px]">
                  {s.name}
                </h4>
                <p className="mb-5 text-[16px] leading-snug text-[#D1D1D1] sm:text-[18px]">
                  {s.parts}
                </p>
                <p className="text-[14px] leading-[1.9] text-[#D1D1D1] sm:text-[15px] lg:max-w-[400px]">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#050B18] py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[31px]">
          <p className="mb-5 text-sm sm:text-base font-medium uppercase tracking-[0.01em] text-[#0F66EA]">
            Why MCP Servers Are High-Value Targets
          </p>

          <h2 className="mb-6 max-w-[670px] text-[30px] font-normal leading-[1.4] text-white sm:text-[34px] lg:text-[36px]">
            Three properties that make MCP servers high-value targets
          </h2>

          <p className="mb-12 max-w-[1030px] text-[15px] sm:text-lg leading-[1.7] text-[#D1D1D1] sm:text-[16px] lg:mb-[62px]">
            MCP servers sit at the intersection of AI models, external tools,
            sensitive data and business systems. Their ability to execute
            actions, retrieve information and interact with connected services
            makes them an attractive target for attackers seeking to exploit
            trust relationships and gain access beyond the AI application
            itself.
          </p>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
            {CARDS1.map((c) => (
              <article
                key={c.title}
                className="rounded-[20px] border border-[#96A5FF29] bg-gradient-to-r from-[#FFFFFF0B] to-[#FFFFFF04] p-6 sm:px-7 sm:py-9"
              >
                <span
                  className={`mb-6 flex h-[50px] w-[50px] items-center justify-center rounded-[11px] bg-gradient-to-br ${c.gradient}`}
                >
                  <Icon
                    icon={c.icon}
                    className="h-[22px] w-[22px] text-white"
                    aria-hidden
                  />
                </span>
                <h3 className="mb-3 text-[17px] sm:text-[19px] font-medium leading-snug text-white">
                  {c.title}
                </h3>
                <p className="text-[14px] sm:text-base leading-[1.75] text-[#D1D1D1]">
                  {c.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#050B18] py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[31px]">
          <p className="mb-5 text-sm sm:text-base font-medium uppercase tracking-[0.01em] text-[#0F66EA]">
            Common MCP attack scenarios
          </p>

          <h2 className="mb-6 max-w-[670px] text-[30px] font-normal leading-[1.4] text-white sm:text-[34px] lg:text-[36px]">
            Key Vulnerabilities & Attack Scenarios
          </h2>

          <p className="mb-12 max-w-[1030px] text-[15px] sm:text-lg leading-[1.7] text-[#D1D1D1] sm:text-[16px] lg:mb-[62px]">
            MCP implementations can introduce security weaknesses across tool
            execution, authentication, data handling and integrations with
            external systems. When these weaknesses combine with excessive
            permissions, untrusted inputs or inadequate security controls,
            attackers may exploit MCP-enabled workflows to access sensitive
            data, manipulate operations or compromise connected environments.
          </p>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-[22px]">
            {commonAttacks.map((c) => (
              <article
                key={c.title}
                className="rounded-[20px] border border-[#96A5FF29] bg-gradient-to-r from-[#FFFFFF0B] to-[#FFFFFF04] p-6 sm:px-7 sm:py-9"
              >
                <span
                  className={`mb-6 flex h-[49px] w-[49px] items-center justify-center rounded-[11px] bg-gradient-to-br ${c.gradient}`}
                >
                  <Icon
                    icon={c.icon}
                    className="h-[22px] w-[22px] text-white"
                    aria-hidden
                  />
                </span>
                <h3 className="mb-3 text-[17px] sm:text-lg font-medium leading-snug text-white">
                  {c.title}
                </h3>
                <p className="text-[14px] sm:text-[15px] leading-[1.75] text-[#D1D1D1]">
                  {c.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#050B18] py-12 sm:py-14 lg:py-[44px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">
          <h2 className="mb-5 max-w-[560px] text-[28px] font-normal leading-[1.5] text-white sm:text-[32px] lg:text-[28px] xl:text-[30px]">
            What Real-World MCP Incidents Teach Us
          </h2>

          <p className="mb-10 max-w-[1100px] text:sm sm:text-[17px] leading-[1.7] text-[#D1D1D1] lg:mb-[48px]">
            MCP is young, yet public disclosures already show how these risks
            play out. Each case below led to a concrete lesson for how servers
            should be built and tested.
          </p>

          {/* table */}
          <div
            role="table"
            aria-label="Real-world MCP incidents"
            className="overflow-hidden rounded-[18px] border border-[#96A5FF29] bg-[#070b19] "
          >
            {/* header (desktop) */}
            <div
              role="row"
              className={`${GRID} hidden border-b border-[#96A5FF57] bg-[#7C5CFF29] px-[18px] py-[16px] text-sm sm:text-base font-semibold text-white md:grid`}
            >
              <div role="columnheader">When</div>
              <div role="columnheader">Case</div>
              <div role="columnheader">What happened</div>
              <div role="columnheader">Lesson</div>
            </div>

            {INCIDENTS.map((r) => (
              <div
                key={r.case}
                role="row"
                className={`${GRID} space-y-4 border-b border-[#171d30] px-5 py-5 last:border-b-0 md:space-y-0 md:px-[18px] md:py-[20px] md:last:border-b-0`}
              >
                <div role="cell">
                  <MobileLabel>When</MobileLabel>
                  <span className="text-sm sm:text-base font-semibold leading-[1.65] text-white">
                    {r.when}
                  </span>
                </div>
                <div role="cell">
                  <MobileLabel>Case</MobileLabel>
                  <span className="text-sm sm:text-base leading-[1.65] text-[#9AA6CB] lg:max-w-[198px]">
                    {r.case}
                  </span>
                </div>
                <div role="cell">
                  <MobileLabel>What happened</MobileLabel>
                  <span className="text-sm sm:text-base leading-[1.65] text-[#9AA6CB]">
                    {r.happened}
                  </span>
                </div>
                <div role="cell">
                  <MobileLabel>Lesson</MobileLabel>
                  <span className="text-sm sm:text-base leading-[1.65] text-[#9AA6CB]">
                    {r.lesson}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* note */}
          <div className="mt-9 rounded-[10px] border-l-[3px] border-l-[#C8912A] bg-[#22D3EE12] px-4.5 py-5 text-sm sm:text-base leading-[1.65] text-white lg:mt-[34px]">
            Disclosures move fast. Check current advisories for every MCP
            package, client and tool you run, and pin versions so a silent
            change cannot reach production. Details of the cases above are in
            public sources such as the NVD entry for CVE-2025-6514.
          </div>
        </div>
      </section>

      <section className="w-full bg-[#050B18] py-12 sm:py-14 lg:py-[44px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">
          <h2 className="mb-5 max-w-[560px] text-[28px] font-normal leading-[1.5] text-white sm:text-[32px] lg:text-[28px] xl:text-[30px]">
            MCP Pentest vs VAPT vs LLM Red Teaming
          </h2>

          <p className="mb-10 max-w-[1100px] text-sm leading-[1.7] text-[#D1D1D1] sm:text-[17px] lg:mb-[48px]">
            These three disciplines overlap, and each answers a different
            question. Knowing which one you need avoids paying for the wrong
            test.
          </p>

          {/* table */}
          <div
            role="table"
            aria-label="MCP pentest compared with VAPT and LLM red teaming"
            className="overflow-hidden rounded-[18px] border border-[#96A5FF29] bg-[#070b19]"
          >
            {/* header (laptop and up only) */}
            <div
              role="row"
              className="hidden border-b border-[#96A5FF57] bg-[#7C5CFF29] px-5 py-4 text-base font-semibold text-white lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,2fr)_minmax(0,2.5fr)] lg:gap-x-6 xl:gap-x-10"
            >
              <div role="columnheader"></div>
              <div role="columnheader">Traditional VAPT</div>
              <div role="columnheader">LLM red teaming</div>
              <div role="columnheader">MCP server pentest</div>
            </div>

            {versus.map((r) => (
              <div
                key={r.case}
                role="row"
                className="grid grid-cols-1 gap-4 border-b border-[#171d30] px-5 py-5 last:border-b-0 md:grid-cols-3 md:gap-x-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,2fr)_minmax(0,2.5fr)] lg:items-start lg:gap-x-6 lg:gap-y-0 xl:gap-x-10"
              >
                {/* row label: full width on tablet, first column on laptop */}
                <div
                  role="cell"
                  className="min-w-0 md:col-span-3 lg:col-span-1"
                >
                  <span className="block break-words text-base font-semibold leading-[1.65] text-white">
                    {r.when}
                  </span>
                </div>

                <div role="cell" className="min-w-0">
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#7d84a6] lg:hidden">
                    Traditional VAPT
                  </span>
                  <span className="block break-words text-sm leading-[1.65] text-[#9AA6CB] sm:text-base lg:text-[15px] xl:text-base">
                    {r.case}
                  </span>
                </div>

                <div role="cell" className="min-w-0">
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#7d84a6] lg:hidden">
                    LLM red teaming
                  </span>
                  <span className="block break-words text-sm leading-[1.65] text-[#9AA6CB] sm:text-base lg:text-[15px] xl:text-base">
                    {r.happened}
                  </span>
                </div>

                <div role="cell" className="min-w-0">
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#7d84a6] lg:hidden">
                    MCP server pentest
                  </span>
                  <span className="block break-words text-sm leading-[1.65] text-[#9AA6CB] sm:text-base lg:text-[15px] xl:text-base">
                    {r.lesson}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* note */}
          <div className="mt-9 rounded-[10px] border-l-[3px] border-l-[#0FEADB] bg-[#22D3EE12] px-[18px] py-5 text-sm leading-[1.65] text-white sm:text-base lg:mt-[34px]">
            Most production AI systems need all three. We scope them together
            through our MCP and AI security service, and bring in our
            AI-augmented red team and VAPT capabilities for the stack around the
            agent.
          </div>
        </div>
      </section>

      <section className="w-full bg-[#050B18] py-12 sm:py-14 lg:py-[40px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">
          <h2 className="mb-5 max-w-[540px] text-[28px] font-normal leading-[1.45] text-white sm:text-[30px] lg:text-[28px] xl:text-[30px]">
            Regulatory Context for MCP and AI Agents
          </h2>

          <p className="mb-9 max-w-[1090px] text-sm sm:text-base leading-[1.7] text-[#D1D1D1] lg:mb-[36px]">
            India has no MCP-specific regulation. The obligations that matter
            attach to the data, systems and incidents that MCP-connected agents
            touch. Confirm exact applicability with your legal and compliance
            advisers.
          </p>

          {/* table */}
          <div
            role="table"
            aria-label="Regulatory context for MCP and AI agents"
            className="overflow-hidden rounded-[18px] border border-[#96A5FF29] bg-[#070b19]"
          >
            {/* header (desktop) */}
            <div
              role="row"
              className={`${GRID2} hidden border-b border-[#96A5FF57] bg-[#7C5CFF29] px-[16px] py-[16px] text-sm sm:text-base font-semibold text-white md:grid`}
            >
              <div role="columnheader">Instrument</div>
              <div role="columnheader">Why it matters for MCP</div>
              <div role="columnheader">What to prepare</div>
            </div>

            {ROWS.map((r) => (
              <div
                key={r.instrument}
                role="row"
                className={`${GRID2} space-y-4 border-b border-[#171d30] px-5 py-5 last:border-b-0 md:space-y-0 md:px-[16px] md:py-[18px]`}
              >
                <div role="cell">
                  <MobileLabel>Instrument</MobileLabel>
                  <span className="text-sm sm:text-base font-semibold leading-[1.6] text-white">
                    {r.instrument}
                  </span>
                </div>
                <div role="cell">
                  <MobileLabel>Why it matters for MCP</MobileLabel>
                  <span className="text-sm sm:text-base leading-[1.6] text-[white]">
                    {r.why}
                  </span>
                </div>
                <div role="cell">
                  <MobileLabel>What to prepare</MobileLabel>
                  <span className="text-sm sm:text-base leading-[1.6] text-[white]">
                    {r.prepare}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* note */}
          <div className="mt-9 rounded-[10px] border-l-[3px] border-l-[#0FEADB] bg-[#22D3EE12] px-4 py-5 text-sm sm:text-base leading-[1.65] text-white lg:mt-[32px]">
            Feed one test into several audits. ISECURION supports these
            programmes through RBI compliance audits, SEBI CSCRF audits, IRDAI
            security audits, DPDP compliance and data localisation audits, so
            MCP testing evidence can support work you already do.
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden bg-[#050B18] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Heading */}
          <div className="max-w-5xl space-y-4 text-center lg:text-left">
            <p className="text-sm sm:text-base font-semibold text-[#0F66EA] uppercase">
              MCP Security Testing Methodology
            </p>
            <h2 className="text-[#FFFFFF] max-w-[700px]">
              How an MCP Server Penetration Test Works
            </h2>
            <p
              className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] opacity-0 animate-hero-reveal"
              style={{ animationDelay: "650ms" }}
            >
              A clear sequence keeps the work fast and the outputs usable. Each
              stage produces something your team can act on.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative mx-auto mt-10 max-w-5xl sm:mt-12 lg:mt-20">
            {/* Center line on tablet/desktop; left-side line on mobile */}
            <div className="absolute bottom-5 left-[14px] top-1 w-px bg-gradient-to-b from-[#0FEADB] to-[#263028] sm:left-1/2 sm:-translate-x-1/2" />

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
                        <p className="text-sm tracking-[0.12em] text-[#0FEADB] sm:text-[14px]">
                          {item.step}
                        </p>
                        <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-3 sm:mt-5 w-full max-w-[500px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                          {item.description}
                        </p>
                      </>
                    )}
                  </div>

                  {/* Number marker */}
                  <div className="absolute left-0 top-0 z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center border border-[#0FEADB]/60 bg-[#0A0D0B] text-[9px] font-normal text-[#0FEADB] sm:relative sm:col-start-2 sm:row-start-1 sm:mx-auto sm:h-[36px] sm:w-[36px]">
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
                        <p className="text-sm tracking-[0.12em] text-[#0FEADB] sm:text-[14px]">
                          {item.step}
                        </p>
                        <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-3 sm:mt-5 w-full max-w-[450px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                          {item.description}
                        </p>
                      </>
                    )}
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>

          <div className="flex gap-3 mt-9 rounded-[10px] border-l-[3px] border-l-[#22D3EE] bg-[#22D3EE12] px-4 py-5 text-sm sm:text-base leading-[1.65] text-white lg:mt-18">
            <span>
              <Icon
                icon="bi-person-check-fill"
                className="text-[#22D3EE] mt-1 w-5 h-5"
              />
            </span>
            Human-led, AI-assisted. We use AI to speed up reconnaissance,
            payload generation and attack path analysis. Every finding is
            manually validated, because exploit chains and business impact need
            human judgement.
          </div>
        </div>
      </section>

      <section className="relative w-full py-14 overflow-hidden bg-[#050B18]">
        <Animation>
          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
            <div className="max-w-6xl space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold text-[#0F66EA] ">
                Where MCP Security Matters Most
              </p>
              <h2 className="text-[#FFFFFF] max-w-[700px]">
                Built for Organisations Adopting Connected AI
              </h2>
              <Animation>
                <p className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] ">
                  Organisations deploying MCP servers across enterprise
                  applications, data platforms and business workflows need to
                  validate how AI-driven integrations access, process and
                  interact with critical systems.
                </p>
              </Animation>
            </div>
            <div className="mt-10 lg:mt-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {industriesWeServe.map((item, index) => (
                  <AnimatedCard
                    delay={index * 0.15}
                    key={index}
                    className="relative flex flex-col justify-between p-5 space-y-4 rounded-lg bg-[#66666614] border border-[#0B15301F]"
                  >
                    <div className="absolute left-0 w-[2.5px] h-[25px] rounded-tr-2xl rounded-br-2xl bg-[#0FEADB]"></div>
                    <div className="flex items-center justify-between gap-8">
                      <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                        {item.heading}
                      </h3>
                      <span>
                        <Icon
                          icon={item.Icon}
                          className="w-[25px] h-[25px] text-[#0FEADB]"
                        />
                      </span>
                    </div>
                    <p className="text-[15px] font-normal leading-[24px] text-[#D1D1D1] max-w-[305px]">
                      {item.description}
                    </p>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </div>
        </Animation>
      </section>

      <section className="w-full bg-[#050B18] py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[31px]">
          <p className="mb-5 text-sm sm:text-base font-medium uppercase tracking-[0.01em] text-[#0F66EA]">
            Global Standards & Regulatory Expectations
          </p>

          <h2 className="mb-6 max-w-[670px] text-[30px] font-normal leading-[1.4] text-white sm:text-[34px] lg:text-[36px]">
            MCP Security Beyond India: Global Standards and Markets
          </h2>

          <p className="mb-12 max-w-[980px] text-[15px] leading-[1.7] text-[#D1D1D1] sm:text-base lg:mb-[62px]">
            Most Indian teams ship to global customers, and the strongest MCP
            security guidance is global. Align to these references and your test
            evidence travels with you.
          </p>

          {/* GLOBAL STANDARDS CARDS */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-[22px]">
            {globalStandards.map((c) => (
              <article
                key={c.title}
                className="rounded-[20px] border border-[#96A5FF29] bg-gradient-to-r from-[#FFFFFF0B] to-[#FFFFFF04] p-6 sm:px-7 sm:py-9"
              >
                <span
                  className={`mb-6 flex h-[49px] w-[49px] items-center justify-center rounded-[11px] bg-gradient-to-br ${c.gradient}`}
                >
                  <Icon
                    icon={c.icon}
                    className="h-[22px] w-[22px] text-white"
                    aria-hidden
                  />
                </span>

                <h3 className="mb-3 text-[17px] font-medium leading-snug text-white sm:text-lg">
                  {c.title}
                </h3>

                <p className="text-[14px] leading-[1.75] text-[#D1D1D1] sm:text-[15px]">
                  {c.body}
                </p>
              </article>
            ))}
          </div>

          {/* CENTERED SUBHEADING */}
          <h3 className="my-12 text-center text-base font-semibold leading-relaxed text-white sm:mt-14 sm:text-lg ">
            Where Global Customers and Regulators Look
          </h3>

          {/* GLOBAL MARKETS CARDS */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-[22px]">
            {globalMarkets.map((c) => (
              <article
                key={c.title}
                className="rounded-[20px] border border-[#96A5FF29] bg-gradient-to-r from-[#FFFFFF0B] to-[#FFFFFF04] p-6 sm:px-7 sm:py-9"
              >
                <span
                  className={`mb-6 flex h-[49px] w-[49px] items-center justify-center rounded-[11px] bg-gradient-to-br ${c.gradient}`}
                >
                  <Icon
                    icon={c.icon}
                    className="h-[22px] w-[22px] text-white"
                    aria-hidden
                  />
                </span>

                <h3 className="mb-3 text-[17px] font-medium leading-snug text-white sm:text-lg">
                  {c.title}
                </h3>

                <p className="text-[14px] leading-[1.75] text-[#D1D1D1] sm:text-[15px]">
                  {c.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-14 bg-[#050B18]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          {/* heading  */}
          <div className=" lg:max-w-5xl space-y-4 text-center lg:text-left">
            <h2 className="text-[#FFFFFF] max-w-[650px]">
              Twelve Controls to Put in Place Before the Pentest
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Fixing the basics first makes a pentest more valuable, because
              testers can spend their time on the subtle chains instead of the
              obvious gaps.
            </p>
          </div>
          <div className="mt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
              {ourServices.map((service, index) => (
                <AnimatedCard
                  key={index}
                  delay={index * 0.12}
                  className="p-8 sm:py-10 rounded-[9px] bg-[#0E1623] border border-[#18242F]"
                >
                  <div className="flex">
                    <div className="space-y-4">
                      <h3
                        className={`text-sm font-semibold tracking-[2.5px] flex items-center  gap-2  uppercase ${index === 0 || index === 2 ? "text-[#0FEADB]" : "text-[#3B9E6A]"}`}
                      >
                        <span
                          className={`inline-block w-[35px] h-[1px] ${index === 0 || index === 2 ? "bg-[#0FEADB]" : "bg-[#3B9E6A]"}`}
                        ></span>{" "}
                        {service.heading}
                      </h3>
                    </div>
                  </div>
                  <div className="mt-6 ml-3">
                    <ul className="list-disc space-y-4 max-w-[500px]">
                      {service.list.map((item, listindex) => (
                        <motion.li
                          key={listindex}
                          initial={{ opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{
                            duration: 0.6,
                            delay: listindex * 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="text-[15px] font-normal text-[#D1D1D1]"
                        >
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#050B18] py-14 text-white sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Section Heading */}
          <div className="max-w-5xl space-y-4 text-center lg:text-left">
            <h2 className="text-[#FFFFFF] max-w-[700px]">
              How to Choose an MCP Pentest Provider
            </h2>
            <Animation>
              <p className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] ">
                MCP testing is new enough that credentials and method vary
                widely between vendors. Ask every provider the same six
                questions.
              </p>
            </Animation>
          </div>

          {/* Security Domain Cards */}
          <div className="mt-18 grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {businessImpact.map((domain, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={index}
                className={` relative bg-[#66666614] flex  flex-col p-5 transition-colors rounded-sm sm:p-6  `}
              >
                <div className="absolute left-0 w-[2px] h-[23px] rounded-tr-2xl rounded-br-2xl bg-[#0FEADB]"></div>
                <div className="space-y-4">
                  <h3 className="text-base font-medium leading-7 text-white sm:text-lg max-w-[230px]">
                    {domain.title}
                  </h3>

                  <p className="max-w-[330px] text-sm  text-[#D1D1D1] sm:text-base">
                    {domain.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED ISECURION SERVICES */}
      <section className="w-full bg-[#050B18] py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[31px]">
          {/* SECTION HEADER */}
          <div className="mb-10 space-y-4 sm:mb-12 lg:mb-[46px]">
            <h2 className="font-normal leading-[1.2] text-white ">
              Related ISECURION Services
            </h2>

            <p className="max-w-[900px] text-[15px] leading-[1.7] text-[#D1D1D1] sm:text-base lg:text-[18px]">
              MCP testing usually sits alongside application, cloud, response
              and compliance work.
            </p>
          </div>

          {/* SERVICES GRID */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[25px]">
            {relatedServices.map((service) => (
              <article
                key={service.title}
                className="flex lg:min-h-[250px] flex-col rounded-[20px] border border-[#96A5FF29] bg-[#080E1B]/20 p-6 transition-colors duration-300 hover:border-[#0F66EA66] sm:min-h-[260px] sm:p-7 lg:min-h-[280px] lg:p-8"
              >
                {/* ICON */}
                <span
                  className={`mb-5 flex h-[45px] w-[45px] lg:h-[45px] lg:w-[45px] shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br ${service.gradient}`}
                >
                  <Icon
                    icon={service.icon}
                    className="h-[20px] w-[20px] lg:h-[22px] lg:w-[22px] text-white"
                    aria-hidden
                  />
                </span>

                {/* TITLE */}
                <h3 className="mb-3 text-base sm:text-[18px] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[19px]">
                  {service.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-sm sm:text-[15px] leading-[1.75] text-[#D1D1D1] sm:text-[16px]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#050B18] py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[31px]">
          <p className="mb-5 text-sm sm:text-base font-medium uppercase tracking-[0.01em] text-[#0F66EA] uppercase">
            Conclusion
          </p>

          <p className="max-w-[1060px] text-[15px] sm:text-lg leading-[1.7] text-[#D1D1D1] sm:text-[16px]">
            The adoption of Model Context Protocol is expanding how AI systems
            interact with enterprise applications, data, tools and
            infrastructure. But every new connection introduces trust
            boundaries, permissions and potential attack paths that must be
            carefully evaluated.
          </p>

          <p className="my-4 max-w-[1030px] text-[15px] sm:text-lg leading-[1.7] text-[#D1D1D1] sm:text-[16px] lg:mb-[62px]">
            Securing MCP deployments requires a combination of structured
            security testing, least-privilege access, secure authentication,
            input validation, monitoring and continuous assessment. By
            identifying weaknesses across MCP servers and their connected
            ecosystems, organisations can reduce exposure, strengthen safeguards
            and deploy AI-driven workflows with greater confidence.
          </p>

          <div className="mt-10 rounded-[12px] border-l-[3px] border-l-[#22D3EE] bg-[#0a1a26] px-4 py-5 text-[14px] leading-[1.6] text-white sm:px-[17px] sm:text-[15px] lg:mt-[60px] max-w-[1050px]">
            As AI becomes more deeply integrated into business operations,
            securing the systems it connects to becomes just as important as
            securing the AI itself.
          </div>
        </div>
      </section>

      <FAQSection
        variant="insight"
        eyebrow="FAQ'S"
        title="Frequently Asked Questions: MCP Server Pentesting"
        faqs={faqs}
      />

      <InsightCTA
        heading="Ready to Test Your MCP Servers Like an Attacker Would?"
        paragraph="CREST accredited for penetration testing. CERT-In empanelled. Talk to us about scoping an MCP server pentest or a full AI security assessment, with evidence built for Indian and global audits."
        buttons={[
          {
            href: "/company/contact",
            content: (
              <>
                Request an MCP Pentest Quote
                <Icon icon="ep:right" width={20} aria-hidden="true" />
              </>
            ),
          },
          // {
          //   href: "/services/vulnerability-assessment-penetration-testing",
          //   content: "View MCP Pentesting Service",
          //   className:
          //     "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
          // },
        ]}
      />
    </div>
  );
}
