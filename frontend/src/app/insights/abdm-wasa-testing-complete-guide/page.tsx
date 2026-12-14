"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

const CONTACT_URL = "/company/contact";
const PHONE_BLR = { label: "+91- 8861201570", href: "tel:+918861201570" };
const PHONE_KOL = { label: "+91- 9830554255", href: "tel:+919830554255" };

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const participants = [
  {
    label: "Health Information Provider (HIP):",
    text: "hospitals, clinics, labs and their software (HMIS, EHR/EMR, LIMS) that create health records and share them when a patient consents.",
  },
  {
    label: "Health Information User (HIU):",
    text: "insurers, doctors, healthcare platforms and other apps that request and consume patient records with the patient's consent.",
  },
  {
    label: "PHR / Health Locker apps:",
    text: "patient-facing apps where individuals manage their ABHA, consents and records.",
  },
  {
    label: "Registry and claims participants:",
    text: "systems that connect to professional and facility registries or to digital claims exchange, depending on the integration.",
  },
];

const wasaVsVapt = [
  {
    activity: "WASA (security assessment)",
    answers:
      "Can the application and its ABDM flows be attacked or abused? Is patient data protected?",
    who: "CERT-In empanelled security auditor",
  },
  {
    activity: "VAPT",
    answers:
      "Broader vulnerability assessment and penetration testing, which can include infrastructure and network. A WASA uses VAPT techniques scoped to the application.",
    who: "Security auditor",
  },
  {
    activity: "Functional testing",
    answers: "Does each ABDM flow work as NHA specifies?",
    who: "Your development / QA team",
  },
];

type Milestone = {
  badge: string;
  title: string;
  description: string;
  focus: string[];
};

const milestones: Milestone[] = [
  {
    badge: "M1",
    title: "ABHA - the Identity Layer",
    description:
      "M1 lets your application create, verify and use ABHA numbers and addresses, typically during patient registration or login.",
    focus: [
      "OTP generation, delivery and verification: brute force, bypass and rate limiting",
      "Account and ABHA enumeration through error messages or response differences",
      "Exposure of Aadhaar-linked or demographic data in responses, logs and storage",
      "Token and session handling after ABHA login; insecure storage of client secrets",
    ],
  },
  {
    badge: "M2",
    title: "Health Information Provider (HIP)",
    description:
      "M2 lets your application link a patient's records to their ABHA and share health data (as FHIR bundles) when consent is granted.",
    focus: [
      "Insecure direct object references on care contexts and patient records",
      "Unauthorised or spoofed linking requests",
      "Callback and webhook endpoints: SSRF, replay and spoofed notifications",
      "Health record transfer: payload encryption, malformed bundles, XML entity attacks",
      "Authorisation checks on data push and on any consent-dependent action",
    ],
  },
  {
    badge: "M3",
    title: "Health Information User (HIU)",
    description:
      "M3 lets your application request records from other providers through the consent flow and display them.",
    focus: [
      "Consent request and artefact handling: forgery, replay and purpose-scope violations",
      "Fetching or displaying records without a valid, unexpired consent",
      "Key exchange and decryption handling for received data",
      "Secure storage, access control and logging of the records you receive",
    ],
  },
  {
    badge: "M4",
    title: "Extended Integrations",
    description:
      "M4 covers additional ABDM integrations beyond the core identity, provider and user flows - such as connecting to healthcare professional and health facility registries, or digital claims exchange. The exact scope depends on your platform and on NHA's current definition, so confirm it for your integration.",
    focus: [
      "API authentication, authorisation and credential handling toward registries and exchanges",
      "Exposure of professional, facility and claims data",
      "Input validation and business-logic abuse on submission and lookup APIs",
    ],
  },
  {
    badge: "+",
    title: "Other Tracks: PHR, Health Locker & Integrated Programs",
    description:
      "Patient-facing PHR and Health Locker apps, Scan & Share flows, notification subscriptions and programme integrations follow their own tracks.",
    focus: [
      "Patient consent management: bypass, expired consent abuse",
      "Mobile app security: local data storage, deep links, certificate pinning",
      "Notification subscription flows and data leakage across apps",
    ],
  },
];

const milestoneNeeds = [
  {
    product: "Hospital / clinic software (HMIS, EHR / EMR)",
    milestones: "M1 + M2 (often with registry integrations)",
    emphasis: "ABHA flows, care context linking, record push, callbacks",
  },
  {
    product: "Diagnostic lab / LIMS",
    milestones: "M1 + M2",
    emphasis: "Report sharing, IDOR on patient reports, FHIR payloads",
  },
  {
    product: "Insurer, analytics or referral platform",
    milestones: "M1 + M3",
    emphasis: "Consent artefacts, record fetch, storage of received data",
  },
  {
    product: "Telemedicine / pharmacy app",
    milestones: "M1 + M2, and M3 if it views external records",
    emphasis: "Prescription push, consent, mobile app security",
  },
  {
    product: "PHR / Health Locker app",
    milestones: "PHR track, usually with M1 and M3 elements",
    emphasis: "Patient consent management, mobile security, Scan & Share",
  },
  {
    product: "Full platform",
    milestones: "M1, M2, M3 and extended integrations (M4)",
    emphasis: "All of the above, plus end-to-end data-flow review",
  },
];

const baseline = [
  {
    label: "OWASP Top 10:",
    text: "injection, broken authentication, sensitive data exposure, broken access control, security misconfiguration, XSS, insecure deserialisation and more.",
  },
  {
    label: "Authentication and session management:",
    text: "token handling, session expiry, refresh flows, protection against hijacking and replay.",
  },
  {
    label: "Data protection:",
    text: "TLS configuration, encryption of health data in transit and at rest, key management.",
  },
  {
    label: "API security:",
    text: "rate limiting, IDOR, mass assignment, parameter tampering, business-logic abuse.",
  },
  {
    label: "Mobile applications (if applicable):",
    text: "local storage, deep link handling, certificate pinning, reverse-engineering resistance, ABHA SDK implementation.",
  },
  {
    label: "Documentation review:",
    text: "security policies, data handling procedures and technical controls against NHA's compliance requirements.",
  },
];

const abdmTests = [
  {
    milestone: "M1",
    area: "ABHA creation, verification, login",
    tests: "OTP bypass, enumeration, data leakage, token replay",
  },
  {
    milestone: "M2",
    area: "Care context linking, record push, callbacks",
    tests:
      "IDOR, spoofed linking, SSRF via callback URLs, malformed FHIR / XML entity attacks",
  },
  {
    milestone: "M3",
    area: "Consent request, record fetch, storage",
    tests:
      "Consent forgery and replay, access without valid consent, key handling",
  },
  {
    milestone: "M4",
    area: "Registry and claims integrations",
    tests: "API authentication, credential handling, data exposure",
  },
  {
    milestone: "PHR / Locker",
    area: "Consent management, Scan & Share, notifications",
    tests: "Consent bypass, deep link hijacking, local storage leakage",
  },
];

const vulnerabilities = [
  {
    icon: "mdi:account-lock",
    title: "IDOR on patient data",
    description:
      "Changing a patient, care context or report identifier returns another patient's data because ownership is not checked on the server.",
  },
  {
    icon: "mdi:key",
    title: "Weak OTP handling",
    description:
      "No rate limiting, predictable or reusable OTPs, and responses that reveal whether an account exists.",
  },
  {
    icon: "mdi:shield-off",
    title: "Consent not enforced server-side",
    description:
      "Records are returned without checking that a valid, unexpired consent with the right purpose exists.",
  },
  {
    icon: "mdi:safe",
    title: "Hard-coded or exposed secrets",
    description:
      "Gateway client secrets and tokens embedded in mobile apps, front-end code, repositories or logs.",
  },
  {
    icon: "mdi:lan",
    title: "SSRF via callback URLs",
    description:
      "Webhook or callback endpoints that fetch attacker-supplied URLs, or accept unauthenticated notifications.",
  },
  {
    icon: "mdi:file-code",
    title: "Unsafe FHIR / XML parsing",
    description:
      "Malformed bundles that trigger entity expansion, injection or crashes, and payloads accepted without schema checks.",
  },
  {
    icon: "mdi:lock-open-variant",
    title: "Weak TLS and unencrypted storage",
    description:
      "Outdated protocols, missing certificate pinning in mobile apps, and health records stored unencrypted.",
  },
  {
    icon: "mdi:bug",
    title: "Verbose errors and logging of health data",
    description:
      "Stack traces in responses and patient identifiers or record content written to application logs.",
  },
  {
    icon: "mdi:speedometer",
    title: "Missing rate limits and business-logic gaps",
    description:
      "Bulk enumeration, repeated consent requests and workflow steps that can be skipped or replayed.",
  },
];

const processSteps = [
  {
    title: "Scoping and onboarding",
    description:
      "Share your architecture, the milestones you implement, your role (HIP / HIU / PHR), tech stack and the test environment. The auditor builds an API inventory and agrees the scope, schedule and test credentials with you.",
  },
  {
    title: "Integration and architecture security review",
    description:
      "The auditor reviews how you handle tokens, secrets, FHIR payloads and consent logic, to spot design-level weaknesses before active testing starts.",
  },
  {
    title: "Security testing",
    description:
      "OWASP Top 10 testing plus ABDM-specific API tests for each milestone in scope, with mobile and infrastructure checks in parallel where applicable. Testing is done in a non-production environment with test data.",
  },
  {
    title: "Reporting and remediation",
    description:
      "You receive findings with evidence, CVSS risk ratings and step-by-step fixes. Critical and high findings must be resolved before the final report is issued; good auditors support your developers during this phase.",
  },
  {
    title: "Re-testing and closure",
    description:
      "Every fix is re-tested to confirm it works and has not introduced new issues. A closure letter documents the remediated findings.",
  },
  {
    title: "Final WASA report and NHA submission pack",
    description:
      "The auditor issues the signed WASA report and the supporting documents, which you submit to NHA.",
  },
];

const readiness = [
  {
    label: "Environment ready:",
    text: "a stable test environment with test data and working credentials for the ABDM gateway.",
  },
  {
    label: "Scope documented:",
    text: "list of milestones, roles, APIs, user roles and any mobile apps in scope.",
  },
  {
    label: "Secrets managed:",
    text: "no client secrets or tokens in code, repositories, app binaries or logs.",
  },
  {
    label: "Access control enforced on the server:",
    text: "every patient, care context and record request checks ownership and consent.",
  },
  {
    label: "OTP and login protected:",
    text: "rate limits, lockouts, expiry and uniform error messages.",
  },
  {
    label: "Transport and storage secured:",
    text: "modern TLS, certificate pinning for mobile, encrypted storage of health data.",
  },
  {
    label: "Callbacks authenticated:",
    text: "webhook endpoints validate the sender and block internal-address fetches.",
  },
  {
    label: "Input validated:",
    text: "FHIR and XML payloads checked against schema and parsed safely.",
  },
  {
    label: "Logging reviewed:",
    text: "no patient identifiers or record content in logs; verbose errors disabled.",
  },
  {
    label: "Developers available:",
    text: "a named contact who can fix findings during the remediation window.",
  },
  {
    label: "Policies in place:",
    text: "security policy, data handling procedure and incident response plan ready for documentation review.",
  },
];

const costDrivers = [
  { label: "Number of milestones in scope", text: " (M1 only, M1 + M2, all milestones)." },
  { label: "Size of the application", text: ": number of APIs, user roles and modules." },
  { label: "Mobile apps:", text: " Android and iOS apps add testing effort." },
  { label: "Re-testing rounds:", text: " more findings usually mean more re-test effort." },
  { label: "Timeline:", text: " fast-track schedules are priced differently from standard ones." },
];

const chooseAuditor = [
  {
    label: "Are they CERT-In empanelled?",
    text: "NHA accepts WASA reports from CERT-In empanelled auditors. Ask for proof of current empanelment.",
  },
  {
    label: "Do they know ABDM?",
    text: "Look for hands-on experience with ABDM APIs, FHIR and consent flows, not just generic web testing.",
  },
  {
    label: "Is the scope clear?",
    text: "The proposal should state which milestones and which apps are covered, and what is excluded (for example functional testing).",
  },
  {
    label: "Do they support remediation?",
    text: "Developer-friendly guidance and re-testing are included, not billed as surprises.",
  },
  {
    label: "Will the report be NHA-ready?",
    text: "Ask for a sample structure and what the submission pack contains.",
  },
  {
    label: "How do they protect your data?",
    text: "Your code, test data and findings should be handled under a certified ISMS and a confidentiality agreement.",
  },
];

const deliverables = [
  {
    icon: "mdi:file-chart",
    title: "WASA audit report",
    description:
      "Signed report covering results for every milestone in scope, in NHA submission format.",
  },
  {
    icon: "mdi:clipboard-list",
    title: "Milestone-wise evidence",
    description:
      "Screenshots and request / response evidence organised by milestone.",
  },
  {
    icon: "mdi:alert",
    title: "Vulnerability report",
    description: "Every finding with CVSS rating, impact and remediation steps.",
  },
  {
    icon: "mdi:tools",
    title: "Remediation support",
    description: "Developer-level guidance and calls to help close findings quickly.",
  },
  {
    icon: "mdi:check-all",
    title: "Re-test report and closure letter",
    description: "Confirmation that fixes work and findings are closed.",
  },
  {
    icon: "mdi:folder-open",
    title: "NHA submission pack",
    description:
      "Report, evidence, closure letter and auditor certificate in one package.",
  },
];

const faqs = [
    {
        question: "What is the difference between ABDM WASA and VAPT?",
        answer: (
            <>
                WASA is a web application security assessment focused on the application and its ABDM integration, and it produces the report submitted to NHA. VAPT is a broader term that can also include infrastructure and network testing. In practice an ABDM WASA engagement uses VAPT techniques but is scoped to the application, its APIs and the ABDM flows you implement.
            </>
        ),
    },
    {
        question: "Do I need WASA for every ABDM milestone?",
        answer: (
            <>
                The security assessment should cover every milestone your application implements. Teams that certify M1 first and add M2, M3 or M4 later typically need the new flows assessed as they are added. Confirm the exact requirement for your integration with NHA.
            </>
        ),
    },
    {
        question: "Is WASA done on the sandbox or on production?",
        answer: (
            <>
                Security testing is performed in a non-production environment with test data so that no real patient data is exposed. Your auditor will confirm the environment and credentials during scoping.
            </>
        ),
    },
    {
        question: "Does a WASA auditor also run functional tests?",
        answer: (
            <>
                ISECURION does not provide functional testing. Functional validation of ABDM flows against NHA test cases stays with your development and QA team. Our scope is the WASA security assessment.
            </>
        ),
    },
    {
        question: "How long does an ABDM WASA take?",
        answer: (
            <>
                Typically two to four weeks for a standard application, including testing, reporting, remediation support and re-testing. Larger platforms with several milestones or many findings can take longer.
            </>
        ),
    },
    {
        question: "What happens if critical vulnerabilities are found?",
        answer: (
            <>
                Critical and high findings should be fixed and re-tested before the final WASA report is issued for NHA submission. Your auditor provides remediation guidance, re-tests the fixes and issues a closure letter.
            </>
        ),
    },
];

/* Outlined squares scattered over the hero, as in the design. */
const heroSquares = [
  "left-[1%] top-[18%]",
  "left-[1%] top-[62%]",
  "left-[8%] top-[62%]",
  "left-[8%] top-[78%]",
  "left-[15%] top-[33%]",
  "left-[22%] top-[48%]",
  "left-[29%] top-[18%]",
  "left-[29%] top-[78%]",
  "left-[39%] top-[33%]",
  "left-[43%] top-[18%]",
  "left-[57%] top-[48%]",
  "left-[64%] top-[18%]",
  "left-[72%] top-[62%]",
  "left-[79%] top-[48%]",
  "left-[79%] top-[78%]",
  "left-[86%] top-[62%]",
  "left-[93%] top-[33%]",
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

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

const bodyText = "text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]";

function SectionHeader({
  title,
  intro,
  titleClassName = "max-w-[820px]",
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

function SubHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[17px] font-semibold text-[#D5DAE3] sm:text-[20px]">
      {children}
    </h3>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-white">{children}</strong>;
}

function LabelList({
  items,
  className = "",
}: {
  items: { label: string; text: string }[];
  className?: string;
}) {
  return (
    <ul className={`list-disc space-y-1.5 pl-6 ${bodyText} ${className}`}>
      {items.map((item) => (
        <li key={item.label}>
          <Strong>{item.label}</Strong> {item.text}
        </li>
      ))}
    </ul>
  );
}

function CheckList({ items }: { items: { label: string; text: string }[] }) {
  return (
    <ul className="mt-7 max-w-[980px] space-y-3.5">
      {items.map((item) => (
        <li
          key={item.label}
          className="flex gap-2.5 text-[13px] leading-[1.75] text-[#C1C7D3] sm:text-[15px]"
        >
          <Icon
            icon="mdi:check-circle"
            width={18}
            className="mt-[3px] shrink-0 text-[#10B981]"
          />
          <span>
            <strong className="font-semibold text-[#E5E7EB]">{item.label}</strong>{" "}
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

function KeyTakeaways({ items }: { items: string[] }) {
  return (
    <div className="mt-14 rounded-xl border-l-4 border-[#10B981] bg-gradient-to-r from-[#E9FBFB] to-[#F0FDF4] px-6 py-6">
      <p className="flex items-center gap-1.5 text-[15px] font-semibold text-[#047857]">
        <Icon icon="mdi:lightbulb" width={18} />
        Key Takeaways
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[13px] leading-[1.6] text-[#1F2937] sm:text-[15px]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** Simple dark data table with column separators. */
function DataTable({
  headers,
  rows,
  colClasses,
}: {
  headers: string[];
  rows: string[][];
  colClasses: string[];
}) {
  return (
    <div className="mt-10 overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead>
          <tr className="bg-[#111A2E]">
            {headers.map((h, i) => (
              <th
                key={h}
                className={`border-x border-[#1C2537] px-5 py-6 text-[15px] font-semibold text-white sm:text-[17px] ${colClasses[i]}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="bg-[#0A0F1F]">
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={`border-x border-[#1C2537] px-5 py-5 align-middle text-[14px] leading-[1.6] sm:text-[17px] ${
                    i === 0
                      ? "font-semibold text-[#E5E7EB]"
                      : "text-[#C1C7D3]"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function IconCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="h-full rounded-2xl border border-[#1C2537] px-6 py-6 transition-colors duration-300 ">
      <Icon icon={icon} width={28} className="text-[#1E88E5]" />
      <h3 className="mt-3 text-[16px] font-semibold leading-snug text-white sm:text-[18px]">
        {title}
      </h3>
      <p className="mt-2.5 text-[14px] leading-[1.75] text-[#B6BDCB] sm:text-[16px]">
        {description}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060D1B] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_20%,#102049_0%,#0B1328_45%,#070D1C_100%)]">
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
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 lg:px-8 lg:pb-36">
          <InsightBreadcrumb currentPage="ABDM WASA Testing: The Complete Guide" />
          <h1 className="mx-auto mt-14 max-w-[880px] text-center text-[26px] font-medium leading-[1.35] text-white sm:text-[36px] lg:text-[40px]">
            ABDM WASA Testing: The Complete Guide to M1, M2, M3 &amp; M4
            Security Assessment
          </h1>
          <p className="mx-auto mt-5 max-w-[1060px] text-center text-[14px] leading-[1.75] text-[#C1C7D3] sm:text-[18px]">
            Everything a digital health team needs to know about the Web
            Application Security Assessment (WASA) required for ABDM - what it
            is, who needs it, what auditors test at each milestone, how the
            process works, and how to get ready.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href={CONTACT_URL}
              className="rounded-md bg-white px-5 py-3 text-[14px] font-medium text-[#111827] transition hover:bg-[#E5E7EB] sm:text-[15px]"
            >
              Get WASA Testing Quote
            </Link>
            <a
              href={PHONE_BLR.href}
              className="inline-flex items-center gap-2 rounded-md border border-[#3A4255] px-6 py-3 text-[14px] font-medium text-white transition hover:border-[#5A6478] sm:text-[15px]"
            >
              <Icon icon="mdi:phone-in-talk-outline" width={16} />
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* ABDM IN BRIEF */}
      <Section className="mt-10">
        <SectionHeader title="ABDM in Brief and Who Participates" />
        <div className={`mt-6 max-w-[1170px] space-y-7 ${bodyText}`}>
          <p>
            The Ayushman Bharat Digital Mission (ABDM), run by the National
            Health Authority (NHA), is India&apos;s programme to build an
            interoperable digital health infrastructure. Citizens get an ABHA
            (Ayushman Bharat Health Account) number and address, and can choose
            to link and share health records between hospitals, labs,
            pharmacies, insurers and their own health apps - always through
            consent.
          </p>
          <p>Software and services connect to this network in one or more roles:</p>
        </div>
        <LabelList items={participants} className="mt-6 max-w-[1170px]" />
        <p className={`mt-7 max-w-[1170px] ${bodyText}`}>
          Because these systems exchange some of the most sensitive personal
          data there is, NHA expects the applications that connect to ABDM to
          demonstrate sound security before they reach the production
          environment. That is the purpose of the WASA.
        </p>
        <KeyTakeaways
          items={[
            "ABDM runs on consent: records move only when the patient approves.",
            "Every role (HIP, HIU, PHR) exposes APIs that handle sensitive health data.",
            "Security assessment is what proves those APIs and flows cannot be abused.",
          ]}
        />
      </Section>

      {/* WHAT IS ABDM WASA */}
      <Section className="mt-10">
        <SectionHeader title="What Is ABDM WASA?" />
        <p className={`mt-6 max-w-[1170px] ${bodyText}`}>
          WASA stands for <Strong>Web Application Security Assessment.</Strong>{" "}
          In the ABDM context it is a security audit of your application and
          its ABDM integration, performed by a{" "}
          <Strong>CERT-In empanelled auditor,</Strong> and documented in a
          report that you submit to NHA as part of the compliance process. A
          successful WASA is a precondition for going live on the ABDM
          production environment.
        </p>
        <div className="mt-10">
          <SubHeading>WASA vs. VAPT vs. functional testing</SubHeading>
        </div>
        <DataTable
          headers={["Activity", "What it answers", "Who typically does it"]}
          colClasses={["w-[19%]", "w-[60%]", "w-[21%]"]}
          rows={wasaVsVapt.map((r) => [r.activity, r.answers, r.who])}
        />
      </Section>

      {/* MILESTONES */}
      <Section className="mt-10">
        <SectionHeader
          title="ABDM Milestones and Their Security Focus"
          titleClassName="max-w-[900px]"
          intro="ABDM integration is organised into milestones, each adding a capability to your application. The security assessment follows the same structure: for every milestone you implement, the auditor tests the flows and APIs that milestone introduces, on top of a common application baseline."
        />
        <div className="mt-12 space-y-7">
          {milestones.map((m) => (
            <div
              key={m.badge}
              className="rounded-2xl border border-[#1C2537] bg-[#080D1F] px-6 py-7 sm:px-8"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-[60px] w-[66px] shrink-0 items-center justify-center rounded-xl bg-[#10B981] text-[22px] font-bold text-white">
                  {m.badge === "+" ? (
                    <Icon icon="mdi:plus" width={30} />
                  ) : (
                    m.badge
                  )}
                </span>
                <h3 className="text-[18px] font-semibold text-white sm:text-[22px]">
                  {m.title}
                </h3>
              </div>
              <p className="mt-5 text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[18px]">
                {m.description}
              </p>
              <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0EA5E9] sm:text-[15px]">
                Security Focus
              </p>
              <ul className="mt-4 list-disc space-y-3 pl-6 text-[14px] leading-[1.6] text-[#C1C7D3] sm:text-[18px]">
                {m.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <KeyTakeaways
          items={[
            "Each milestone adds new APIs and new attack surface.",
            "The WASA should cover every milestone your application implements - not only the first.",
            "Security design done well at M1 (tokens, secrets, logging) carries through to later milestones.",
          ]}
        />
      </Section>

      {/* WHICH MILESTONES */}
      <Section className="mt-10">
        <SectionHeader
          title="Which Milestones Does Your Application Need?"
          intro="The milestones you implement depend on the role your product plays. The table below shows the typical pattern. Treat it as a planning guide and confirm the exact requirement for your product with NHA."
        />
        <DataTable
          headers={[
            "Product type",
            "Typical milestones",
            "Security assessment emphasis",
          ]}
          colClasses={["w-[32%]", "w-[29%]", "w-[39%]"]}
          rows={milestoneNeeds.map((r) => [r.product, r.milestones, r.emphasis])}
        />
        <p className={`mt-12 max-w-[1170px] ${bodyText}`}>
          Many teams certify the first milestones, go live, and add the next
          ones later. Plan for the security assessment to follow each addition
          - a single auditor who knows your application already makes that
          faster.
        </p>
      </Section>

      {/* WHAT A WASA AUDITOR TESTS */}
      <Section className="mt-10">
        <SectionHeader
          title="What a WASA Auditor Tests"
          intro="A thorough ABDM WASA combines a standard application baseline with ABDM-specific tests for each milestone in scope."
        />
        <p className={`mt-7 ${bodyText}`}>Application baseline (all milestones)</p>
        <LabelList
          items={baseline}
          className="mt-2 max-w-[1170px] !leading-[2.1]"
        />
        <div className="mt-16">
          <SubHeading>ABDM-specific tests (per milestone in scope)</SubHeading>
        </div>
        <DataTable
          headers={["Milestone", "Flow / area", "Example security tests"]}
          colClasses={["w-[13%]", "w-[34%]", "w-[53%]"]}
          rows={abdmTests.map((r) => [r.milestone, r.area, r.tests])}
        />
      </Section>

      {/* COMMON VULNERABILITIES */}
      <Section className="mt-10">
        <SectionHeader
          title="Common Vulnerabilities in ABDM Applications"
          titleClassName="max-w-[700px]"
          intro="These are the issues that most often show up when digital health applications are assessed. Fixing them before the audit saves a full remediation cycle."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {vulnerabilities.map((v) => (
            <IconCard key={v.title} {...v} />
          ))}
        </div>
      </Section>

      {/* PROCESS */}
      <Section className="mt-10">
        <SectionHeader title="The WASA Process, Step by Step" />
        <ol className="mt-12 max-w-[1130px] space-y-6">
          {processSteps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#0EA5E9] text-[14px] font-semibold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[15px] font-semibold text-white sm:text-[16px]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.75] text-[#C1C7D3] sm:text-[15px]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* READINESS CHECKLIST */}
      <Section className="mt-10">
        <SectionHeader
          title="Readiness Checklist Before You Book the Audit"
          intro="Work through this list first. Each item you close now is one fewer finding in the report."
        />
        <CheckList items={readiness} />
      </Section>

      {/* TIMELINE AND COST */}
      <Section className="mt-10">
        <SectionHeader title="Timeline and Cost Factors" />
        <div className={`mt-6 max-w-[1170px] ${bodyText}`}>
          <p>How long does it take?</p>
          <p>
            A standard application usually takes 2 to 4 weeks end to end:
            scoping, testing, reporting, remediation support and re-testing.
            Platforms with several milestones, many integrations or a large
            number of findings can take longer. Fast-track options exist for
            tight go-live dates, but the remediation time you need depends
            mostly on how quickly your team can fix findings.
          </p>
          <p className="mt-7">What drives cost?</p>
        </div>
        <ul className={`mt-2 list-disc space-y-1 pl-6 ${bodyText}`}>
          {costDrivers.map((c) => (
            <li key={c.label}>
              <Strong>{c.label}</Strong>
              {c.text}
            </li>
          ))}
        </ul>
        <p className={`mt-10 ${bodyText}`}>
          Because scope varies so much, reputable auditors quote after a short
          scoping call rather than from a fixed price list.
        </p>
      </Section>

      {/* CHOOSING AN AUDITOR */}
      <Section className="mt-10">
        <SectionHeader
          title="How to Choose a WASA Auditor"
          intro="Use these questions to compare providers:"
        />
        <CheckList items={chooseAuditor} />
      </Section>

      {/* DELIVERABLES */}
      <Section className="mt-10">
        <SectionHeader title="What You Should Receive" />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((d) => (
            <IconCard key={d.title} {...d} />
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <div className="pb-10">
        <FAQSection
          variant="insight"
          title="Frequently Asked Questions:"
          faqs={faqs}
        />
      </div>

      {/* CTA */}
      <section className="mt-16 rounded-t-[40px] bg-[black]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="max-w-[900px] text-[24px] font-semibold leading-[1.35] text-white sm:text-[42px]">
            Ready to Start Your ABDM WASA?
          </h2>
          <p className="mt-5 max-w-[1040px] text-[14px] leading-[1.75] text-[#C9CED8] sm:text-[18px]">
            Talk to ISECURION - CERT-In empanelled, ISO 27001:2022 certified -
            about the milestones you are certifying and get a scoped quote
            within 24 hours.
          </p>
          <p className="mt-4 text-[14px] leading-[1.75] text-[#C9CED8] sm:text-[18px]">
            Serving digital health companies in Bangalore, Mumbai, Delhi,
            Hyderabad, Chennai, Kolkata and across India.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={CONTACT_URL}
              className="inline-flex items-center gap-2 rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-7 py-3.5 text-[14px] font-medium text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[15px]"
            >
              Get My WASA Quote
              <Icon icon="mdi:arrow-right" width={16} />
            </Link>
            {[
              { city: "Bangalore", ...PHONE_BLR },
              { city: "Kolkata", ...PHONE_KOL },
            ].map((p) => (
              <a
                key={p.city}
                href={p.href}
                className="inline-flex items-center gap-2 rounded-md border border-[#2E3546] px-5 py-3.5 text-[14px] font-medium text-white transition sm:text-[15px]"
              >
                <Icon icon="mdi:phone-in-talk-outline" width={16} />
                Call India ({p.city}): {p.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Page;
