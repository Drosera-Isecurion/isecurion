"use client";
import type { ReactNode } from "react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

type Item = { title: string; description: string };

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const whoMustComply = [
  "Banks & credit institutions",
  "Investment firms & insurance companies",
  "Payment & e-money institutions",
  "Crypto-asset service providers",
  "Fund managers & trading venues",
  "Third-party ICT service providers",
];

const whyMatters: Item[] = [
  {
    title: "Regulatory Mandate",
    description:
      "DORA compliance becomes legally enforceable from January 17, 2025 - non-compliance may result in penalties and business disruptions.",
  },
  {
    title: "Operational Resilience",
    description:
      "Builds stronger resistance to cyber incidents and operational failures.",
  },
  {
    title: "Trust & Transparency",
    description: "Enhances customer confidence and regulatory trust.",
  },
  {
    title: "Vendor Security",
    description:
      "Ensures supply chain resilience and accountability of ICT partners.",
  },
  {
    title: "Competitive Advantage",
    description:
      "Demonstrating DORA compliance positions firms as secure, reliable, and forward-looking in the market.",
  },
];

const workflow: Item[] = [
  {
    title: "Gap Assessment",
    description: "Analyze current ICT framework against DORA standards.",
  },
  {
    title: "Governance Setup",
    description:
      "Define roles, responsibilities, and escalation procedures.",
  },
  {
    title: "Policy Implementation",
    description: "Develop ICT risk, monitoring, and testing policies.",
  },
  {
    title: "Incident Response",
    description:
      "Set up reporting and remediation mechanisms for ICT incidents.",
  },
  {
    title: "Third-Party Oversight",
    description: "Monitor ICT vendors and ensure compliance contracts.",
  },
  {
    title: "Testing & Validation",
    description: "Conduct TLPT, resilience tests, and independent audits.",
  },
  {
    title: "Continuous Monitoring",
    description:
      "Track compliance and maintain audit readiness continuously.",
  },
];

const howWeHelp: Item[] = [
  {
    title: "DORA Readiness Assessment",
    description:
      "Evaluate your organization's current digital operational resilience against DORA requirements.",
  },
  {
    title: "ICT Risk Management Framework Development",
    description:
      "Develop policies and controls to manage ICT risks across your organization.",
  },
  {
    title: "Threat-Led Penetration Testing (TLPT)",
    description:
      "Simulate advanced cyber threats to evaluate your organization's resilience.",
  },
  {
    title: "Incident Response Planning & Testing",
    description:
      "Build, test, and refine processes for detecting and mitigating ICT incidents.",
  },
  {
    title: "Third-Party Vendor Risk Evaluation",
    description:
      "Assess ICT vendors for compliance, security, and operational reliability.",
  },
  {
    title: "Regulatory Reporting Support",
    description:
      "Assist in submitting required ICT incident reports and compliance documentation.",
  },
];

const faqs = [
  {
    question: "When does DORA come into effect?",
    answer:
      "DORA (Regulation (EU) 2022/2554) entered into force on January 16, 2023 and has applied in full since January 17, 2025. From that date, in-scope financial entities and their critical ICT providers are expected to meet all DORA requirements.",
  },
  {
    question: "Is DORA only for EU-based companies?",
    answer:
      "No. DORA applies to financial entities operating in the EU, but it also reaches non-EU firms that provide services within the EU financial ecosystem, including third-party ICT service providers supporting EU financial institutions. Indian and other non-EU technology vendors serving EU clients are often affected through contractual requirements.",
  },
  {
    question: "What happens if a firm fails to comply with DORA?",
    answer:
      "National competent authorities can issue remedial orders, impose administrative penalties and other measures, and publicly disclose breaches. Critical ICT third-party providers can face periodic penalty payments. Non-compliance can also lead to lost contracts, as financial entities must work only with ICT providers that meet DORA expectations.",
  },
  {
    question: "Which sectors are affected by DORA?",
    answer:
      "DORA covers more than 20 types of financial entities, including banks and credit institutions, investment firms, insurers and reinsurers, payment and e-money institutions, crypto-asset service providers, fund managers, trading venues, and the ICT third-party service providers that support them.",
  },
  {
    question: "Does DORA require TLPT testing?",
    answer:
      "Yes, for financial entities identified by their competent authorities as significant. These entities must carry out threat-led penetration testing (TLPT) at least every three years, aligned with the TIBER-EU framework. All in-scope entities must run a digital operational resilience testing programme proportionate to their size and risk.",
  },
  {
    question: "What is ICT risk management under DORA?",
    answer:
      "DORA requires a comprehensive, documented ICT risk management framework approved by the management body. It covers identifying ICT assets and risks, protection and prevention controls, detection of anomalies, response and recovery, backup and restoration, learning from incidents, and regular review of the framework.",
  },
  {
    question: "Are third-party vendors included under DORA?",
    answer:
      "Yes. Financial entities must manage ICT third-party risk, maintain a register of information on all ICT contracts, and include mandatory provisions in those contracts. Critical ICT third-party providers, such as major cloud providers, are directly overseen by the European Supervisory Authorities.",
  },
  {
    question: "Can DORA compliance be automated?",
    answer:
      "Parts of it can. Asset inventories, vulnerability management, monitoring, incident logging, vendor registers and compliance evidence collection can be supported by tools. Governance decisions, risk assessments, contract reviews and threat-led testing still require expert human judgment.",
  },
  {
    question: "How frequently should operational resilience testing occur?",
    answer:
      "DORA expects resilience testing of critical ICT systems and applications at least annually, including vulnerability assessments and scenario-based tests. Significant entities must also perform threat-led penetration testing at least every three years, or more often if the regulator requires it.",
  },
  {
    question: "Does DORA apply to cloud service providers?",
    answer:
      "Yes. Cloud providers serving EU financial entities fall under DORA's third-party risk requirements through their contracts with those entities. Cloud providers designated as critical ICT third-party providers are also subject to direct oversight by the European Supervisory Authorities.",
  },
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

/** Card with a short teal bar on the left edge of the title. */
function AccentCard({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`h-full rounded-lg bg-[#0E1422] px-6 py-6 transition-colors duration-300 hover:bg-[#121A2C] sm:pb-14 ${className}`}
    >
      <div className="relative">
        <span className="absolute -left-6 top-0.5 h-5 w-[2px] bg-[#19D3D3]" />
        <h3 className="text-[16px] font-medium leading-snug text-white sm:text-[18px]">
          {title}
        </h3>
      </div>
      <div className="mt-4 text-[13px] leading-[1.75] text-[#B6BDCB] sm:text-[15px]">
        {children}
      </div>
    </div>
  );
}

function AccentGrid({ items }: { items: Item[] }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <AccentCard key={item.title} title={item.title}>
          <p className="max-w-[320px]">{item.description}</p>
        </AccentCard>
      ))}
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
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#14171D_0%,#171B22_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(#4A5160_1px,transparent_1px)] [background-size:14px_14px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(#C1C7D3_1px,transparent_1px),linear-gradient(90deg,#C1C7D3_1px,transparent_1px)] [background-position:center] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-20">
          <div className="flex justify-center">
            <InsightBreadcrumb currentPage="EU Digital Resilience Act - DORA Compliance" />
          </div>
          <h1 className="mx-auto mt-8 max-w-[860px] text-center text-[26px] font-medium leading-[1.4] text-white sm:text-[36px] lg:text-[42px]">
            DORA Compliance: Ensuring EU Digital Operational Resilience
          </h1>
          <p className="mx-auto mt-5 max-w-[1080px] text-center text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
            In today&apos;s digital financial ecosystem, operational resilience
            is critical. The EU Digital Operational Resilience Act (DORA)
            ensures financial entities can withstand, respond to, and recover
            from ICT-related disruptions effectively. Organizations across the
            EU and those serving EU clients must adhere to strict ICT risk
            management and incident reporting standards.
          </p>
        </div>
      </section>

      {/* WHAT IS DORA */}
      <Section className="mt-14 sm:mt-20">
        <h2 className="max-w-[1000px] text-white">
          What is DORA Compliance &amp; Who Must Comply?
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <AccentCard title="DORA Overview">
            <p className="max-w-[520px]">
              DORA (Digital Operational Resilience Act) is an EU regulation
              (Regulation (EU) 2022/2554) effective Jan 16, 2023, with full
              compliance by Jan 17, 2025.
            </p>
          </AccentCard>
          <AccentCard title="Compliance Goal">
            <p className="max-w-[540px]">
              Harmonized regulatory framework for managing digital risks,
              covering ICT security, risk management, incident reporting, and
              third-party oversight.
            </p>
          </AccentCard>
          <AccentCard title="Who Must Comply">
            <p className="max-w-[500px]">
              All financial entities operating in the EU and non-EU firms
              offering services within the EU financial ecosystem.
            </p>
            <ul className="mt-5 list-disc space-y-1 pl-5">
              {whoMustComply.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </AccentCard>
        </div>
      </Section>

      {/* WHY IT MATTERS */}
      <Section className="mt-10">
        <h2 className="text-white">Why DORA Compliance Matters</h2>
        <AccentGrid items={whyMatters} />
      </Section>

      {/* WORKFLOW */}
      <Section className="mt-10">
        <h2 className="text-white">DORA Compliance Workflow</h2>
        <AccentGrid items={workflow} />
      </Section>

      {/* HOW WE HELP */}
      <Section className="mt-10">
        <h2 className="max-w-[820px] text-white">
          How ISECURION Helps You Achieve DORA Compliance
        </h2>
        <AccentGrid items={howWeHelp} />
      </Section>

      {/* CONCLUSION */}
      <Section className="mt-10">
        <h2 className="text-white">Conclusion</h2>
        <div className="mt-5 max-w-[1100px] space-y-7 text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[17px]">
          <p>
            The Digital Operational Resilience Act marks a significant evolution
            in cybersecurity regulation - emphasizing proactive risk management
            and digital resilience. As the January 2025 compliance deadline
            approaches, financial entities must act decisively to align with
            DORA&apos;s expectations.
          </p>
          <p>
            Partner with ISECURION to simplify your compliance journey,
            strengthen your cyber defense, and ensure uninterrupted business
            continuity.
          </p>
        </div>
      </Section>

      {/* FAQ */}
      <div className="pb-10">
        <FAQSection
          variant="insight"
          title={<>Frequently Asked Questions: DORA Compliance</>}
          faqs={faqs}
        />
      </div>
    </main>
  );
}

export default Page;
