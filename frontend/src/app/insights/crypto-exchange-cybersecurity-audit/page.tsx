"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

const CONTACT_URL = "/company/contact";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

type Item = { title: string; description: string };

const whyEnforcing: Item[] = [
  {
    title: "Protecting Investors",
    description:
      "Millions of users trust exchanges with their wallets, KYC information, and personal data.",
  },
  {
    title: "Preventing Financial Crimes",
    description:
      "Weak cybersecurity allows criminals to launder money, commit fraud, or manipulate markets.",
  },
  {
    title: "Global Compliance Standards",
    description:
      "Aligning with frameworks like SOC 2, ISO 27001, and GDPR ensures credibility.",
  },
  {
    title: "Promoting Market Stability",
    description:
      "Secured exchanges prevent systemic risks that could affect the wider financial system.",
  },
];

const risks: Item[] = [
  {
    title: "Wallet Breaches",
    description:
      "Hot wallets connected to the internet are susceptible to hacks and require advanced security.",
  },
  {
    title: "Platform Vulnerabilities",
    description:
      "Bugs in trading engines, web, or mobile apps can be exploited by attackers.",
  },
  {
    title: "API Exploits",
    description:
      "Unsecured APIs allow unauthorized trades or data access if not properly tested.",
  },
  {
    title: "Smart Contract Flaws",
    description:
      "DeFi applications and blockchain protocols may contain exploitable coding vulnerabilities.",
  },
  {
    title: "Phishing & Social Engineering",
    description:
      "Attackers trick employees or users into disclosing credentials to gain access.",
  },
  {
    title: "Insider Threats",
    description:
      "Disgruntled employees or contractors misusing access without proper monitoring.",
  },
  {
    title: "Cloud Misconfigurations",
    description:
      "Improperly secured cloud infrastructure can leak sensitive exchange and user data.",
  },
  {
    title: "Regulatory Non-Compliance",
    description:
      "Failure to meet audit standards results in heavy penalties or license suspension.",
  },
];

const auditCovers: Item[] = [
  {
    title: "SOC 2 Compliance",
    description:
      "Evaluates systems based on Security, Availability, Processing Integrity, Confidentiality, and Privacy.",
  },
  {
    title: "ISO 27001 Certification",
    description:
      "Establishes a formal Information Security Management System (ISMS).",
  },
  {
    title: "VAPT Services",
    description:
      "Identifies vulnerabilities through penetration testing of platforms, APIs, and infrastructure.",
  },
  {
    title: "Blockchain Security Audits",
    description:
      "Reviews smart contract code and blockchain applications for potential flaws.",
  },
  {
    title: "Data Privacy Compliance",
    description:
      "Ensures adherence to GDPR, India's Data Protection Bill, and other regulations.",
  },
  {
    title: "Regulatory Alignment",
    description:
      "Conforms to RBI, SEBI, FIU, and CERT-In guidelines for the financial sector.",
  },
];

const howWeHelp: Item[] = [
  {
    title: "End-to-End VAPT Services",
    description:
      "Penetration testing for web/mobile apps, APIs, wallets, and networks.",
  },
  {
    title: "SOC 2 & ISO 27001 Consulting",
    description:
      "Gap analysis, policy creation, control implementation, and audit preparation.",
  },
  {
    title: "Blockchain Security Audits",
    description:
      "Reviewing smart contracts, consensus mechanisms, and DeFi protocols.",
  },
  {
    title: "Regulatory Compliance Mapping",
    description: "Aligning systems with RBI, SEBI, FIU, and global standards.",
  },
  {
    title: "Incident Response Planning",
    description:
      "Developing robust detection, containment, and recovery strategies.",
  },
  {
    title: "Continuous Security Monitoring",
    description:
      "24/7 monitoring for anomalies, breaches, and suspicious activities.",
  },
  {
    title: "Employee Awareness Programs",
    description:
      "Training staff to detect phishing, social engineering, and insider threats.",
  },
];

const benefits: Item[] = [
  {
    title: "Investor Confidence",
    description:
      "Institutional and retail investors are reassured by certified security practices.",
  },
  {
    title: "Customer Trust",
    description:
      "Users are far more likely to choose and stay with secure and compliant exchanges.",
  },
  {
    title: "Global Expansion",
    description:
      "Compliance opens doors to international partnerships and banking services.",
  },
  {
    title: "Risk Reduction",
    description:
      "Proactively prevents hacks, fraud, financial loss, and insider threats.",
  },
  {
    title: "Competitive Advantage",
    description:
      "Differentiates secure exchanges from less-regulated competitors in a crowded market.",
  },
];

const futureRegulation = [
  "Increase mandatory audit frequency.",
  "Expand coverage to DeFi protocols and NFT marketplaces.",
  "Demand continuous monitoring and real-time threat reporting.",
  "Encourage SOC 2, ISO 27001, and VAPT as standard security practices.",
];

const faqs = [
  {
    question: "Why are cybersecurity audits mandatory for crypto exchanges?",
    answer:
      "Crypto exchanges hold user funds, wallet keys and KYC data, which makes them high-value targets. Regulators require audits to protect investors, prevent money laundering and fraud, and make sure exchanges can detect, report and recover from cyber incidents without destabilising the wider financial system.",
  },
  {
    question: "What is a VAPT service?",
    answer:
      "Vulnerability Assessment and Penetration Testing (VAPT) combines automated scanning with manual, attacker-style testing of your web and mobile apps, APIs, wallets, cloud and network infrastructure. It identifies exploitable weaknesses and gives you a prioritised remediation report.",
  },
  {
    question: "How does SOC 2 help crypto exchanges?",
    answer:
      "A SOC 2 report gives banks, institutional investors and partners independent assurance that your exchange has effective controls for security, availability, processing integrity, confidentiality and privacy. It shortens due-diligence cycles and strengthens trust with users.",
  },
  {
    question: "How long does a SOC 2 audit take?",
    answer:
      "A SOC 2 Type I assessment typically takes a few weeks once controls are in place. A Type II audit assesses controls over an observation period, usually 3 to 12 months. Readiness work beforehand depends on your current security maturity.",
  },
  {
    question: "Does ISECURION perform blockchain security audits?",
    answer:
      "Yes. ISECURION reviews smart contract code, consensus mechanisms, DeFi protocols and blockchain applications to find logic flaws, re-entrancy issues, access-control weaknesses and other vulnerabilities before attackers can exploit them.",
  },
  {
    question: "Are ISO 27001 and SOC 2 required together?",
    answer:
      "Not necessarily. ISO 27001 certifies a formal Information Security Management System, while SOC 2 is an attestation report on your controls. Many exchanges pursue both because they overlap heavily and different customers or regions prefer one or the other.",
  },
  {
    question: "What are the most common crypto exchange vulnerabilities?",
    answer:
      "Common issues include hot wallet compromise, insecure APIs, flaws in trading engines and web or mobile apps, smart contract bugs, phishing and social engineering, insider misuse of access, and cloud misconfigurations that expose sensitive data.",
  },
  {
    question: "How often should exchanges conduct VAPT?",
    answer:
      "At a minimum annually, and after any major release, infrastructure change or security incident. Many exchanges run quarterly or continuous testing because their platforms change frequently and are under constant attack.",
  },
  {
    question: "Can small exchanges afford these audits?",
    answer:
      "Yes. ISECURION scopes engagements to the size and risk profile of the platform and can phase the work, starting with the most critical assets. The cost of an audit is small compared with the losses and penalties that follow a breach.",
  },
  {
    question: "Does ISECURION provide continuous monitoring?",
    answer:
      "Yes. ISECURION offers 24/7 security monitoring to detect anomalies, breaches and suspicious activity, helping exchanges respond quickly and stay audit-ready throughout the year.",
  },
  {
    question: "How do audits improve investor confidence?",
    answer:
      "Independent audits show that an exchange's security controls have been tested and verified by a third party. Investors see lower operational and regulatory risk, which makes them more willing to commit capital to the platform.",
  },
  {
    question: "Do audits cover mobile apps?",
    answer:
      "Yes. A comprehensive audit includes Android and iOS app testing, covering insecure storage, weak authentication, API communication, reverse engineering and other mobile-specific risks.",
  },
  {
    question: "Can ISECURION help with RBI compliance?",
    answer:
      "ISECURION helps map your security controls to applicable RBI, SEBI, FIU-IND and CERT-In guidelines, identifies gaps and supports remediation so your exchange can meet the requirements relevant to its operations.",
  },
  {
    question: "Are DeFi platforms also included in audits?",
    answer:
      "Yes. DeFi protocols can be audited for smart contract vulnerabilities, oracle manipulation, governance risks and front-end or API weaknesses, and regulators are expected to extend coverage to DeFi over time.",
  },
  {
    question: "Does GDPR apply to Indian exchanges?",
    answer:
      "GDPR can apply to an Indian exchange if it offers services to, or monitors the behaviour of, individuals in the EU. Indian exchanges must also comply with India's Digital Personal Data Protection Act for the personal data they process.",
  },
  {
    question: "What is included in a remediation plan?",
    answer:
      "A remediation plan lists each finding with its severity, business impact, recommended fix, owner and target date. ISECURION also supports retesting to confirm that vulnerabilities have been closed.",
  },
  {
    question: "Does SOC 2 include penetration testing?",
    answer:
      "SOC 2 does not explicitly mandate penetration testing, but auditors commonly expect evidence of regular vulnerability management and penetration testing to show that security controls are operating effectively.",
  },
  {
    question: "Can audits prevent insider threats?",
    answer:
      "Audits cannot eliminate insider risk, but they test access controls, segregation of duties, logging and monitoring, which makes misuse far harder to carry out and far easier to detect.",
  },
  {
    question: "Is ISECURION compliant with global standards?",
    answer:
      "ISECURION is a CERT-In empanelled organisation that follows internationally recognised methodologies and frameworks such as ISO 27001, SOC 2, OWASP and NIST in its assessments.",
  },
  {
    question: "How can exchanges maintain long-term compliance?",
    answer:
      "By treating compliance as a continuous programme: regular VAPT, continuous monitoring, periodic internal audits, updated policies, employee awareness training and tracking regulatory changes, with a partner like ISECURION supporting each step.",
  },
];

/* Outlined squares scattered over the hero, as in the design. */
const heroSquares = [
  "left-[1%] top-[18%]",
  "left-[1%] top-[56%]",
  "left-[8%] top-[56%]",
  "left-[15%] top-[33%]",
  "left-[22%] top-[44%]",
  "left-[29%] top-[18%]",
  "left-[29%] top-[70%]",
  "left-[36%] top-[33%]",
  "left-[36%] top-[56%]",
  "left-[43%] top-[18%]",
  "left-[57%] top-[44%]",
  "left-[64%] top-[18%]",
  "left-[71%] top-[56%]",
  "left-[79%] top-[44%]",
  "left-[79%] top-[70%]",
  "left-[86%] top-[56%]",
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

function SectionHeader({
  title,
  intro,
  titleClassName = "max-w-[760px]",
}: {
  title: ReactNode;
  intro?: ReactNode;
  titleClassName?: string;
}) {
  return (
    <>
      <h2 className={`text-white ${titleClassName}`}>{title}</h2>
      {intro && (
        <p className="mt-5 max-w-[1160px] text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
          {intro}
        </p>
      )}
    </>
  );
}

function BlueLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-semibold text-[#2F7BF6] transition-colors hover:text-[#5B97FF]"
    >
      {children}
    </Link>
  );
}

/** Card with a short teal bar on the left edge of the title. */
function AccentCard({ title, description }: Item) {
  return (
    <div className="h-full rounded-lg bg-[#0E1422] px-6 py-6 transition-colors duration-300 hover:bg-[#121A2C] sm:pb-14">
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

function AccentGrid({ items }: { items: Item[] }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <AccentCard key={item.title} {...item} />
      ))}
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
          className="h-full rounded-2xl border border-[#1C2537] px-7 py-7 transition-colors duration-300 hover:border-[#2B3954] sm:pb-12"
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

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060D1B] text-white">
      {/* HERO / INTRODUCTION */}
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
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-24">
          <InsightBreadcrumb currentPage="Government Makes Cybersecurity Audits Mandatory for Crypto Exchanges" />
          <h1 className="mt-14 text-center text-[28px] font-medium leading-[1.3] text-white sm:text-[38px]">
            Introduction
          </h1>
          <div className="mx-auto mt-6 max-w-[1180px] space-y-6 text-center text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[18px]">
            <p>
              The cryptocurrency industry has transformed from a niche hobby to
              a <BlueLink href="#future">multi-billion-dollar ecosystem.</BlueLink>{" "}
              From crypto exchanges handling Bitcoin, Ethereum, and stablecoins
              to decentralized finance (DeFi) platforms and blockchain-based
              innovations, the market is booming. With this growth, however,
              comes heightened regulatory scrutiny and cybersecurity risks.
            </p>
            <p>
              Recognizing the rising threats, the government has now made{" "}
              <BlueLink href="#why-enforcing">
                cybersecurity audits mandatory for crypto exchanges.
              </BlueLink>{" "}
              This requirement is aimed at protecting investors, securing
              sensitive user data, and ensuring the integrity of the digital
              financial system. For exchanges, this is not just a regulatory
              hurdle - it&apos;s a critical step in building trust, ensuring
              compliance, and safeguarding assets.
            </p>
            <p>
              <BlueLink href="/">ISECURION,</BlueLink> a leading cybersecurity
              partner, specializes in helping crypto exchanges navigate these
              new requirements. From SOC 2 readiness to VAPT services and
              blockchain security audits, ISECURION ensures that crypto
              platforms remain secure, compliant, and audit-ready.
            </p>
          </div>
        </div>
      </section>

      {/* WHY GOVERNMENTS ARE ENFORCING */}
      <Section className="mt-10">
        <div id="why-enforcing" className="scroll-mt-28" />
        <SectionHeader
          title="Why Governments Are Enforcing Cybersecurity Audits"
          titleClassName="max-w-[680px]"
          intro="The mandate for cybersecurity audits comes after a series of high-profile exchange breaches and frauds, aiming to create a safer digital financial ecosystem."
        />
        <AccentGrid items={whyEnforcing} />
      </Section>

      {/* RISKS */}
      <Section className="mt-10">
        <SectionHeader
          title="Cybersecurity Risks Facing Crypto Exchanges"
          titleClassName="max-w-[700px]"
          intro="Crypto exchanges operate at the intersection of finance and technology, making them prime targets for cyber attacks."
        />
        <AccentGrid items={risks} />
      </Section>

      {/* WHAT AN AUDIT COVERS */}
      <Section className="mt-10">
        <SectionHeader
          title="What a Comprehensive Cybersecurity Audit Covers"
          titleClassName="max-w-[780px]"
          intro="A proper cybersecurity audit for a crypto exchange is comprehensive, covering technology, processes, and compliance."
        />
        <OutlineGrid items={auditCovers} />
      </Section>

      {/* HOW ISECURION HELPS */}
      <Section className="mt-10">
        <SectionHeader
          title="How ISECURION Helps Crypto Exchanges"
          titleClassName="max-w-[620px]"
          intro="ISECURION offers tailored, end-to-end solutions for crypto platforms to achieve audit readiness and robust security."
        />
        <AccentGrid items={howWeHelp} />
      </Section>

      {/* BENEFITS */}
      <Section className="mt-10">
        <SectionHeader
          title="Benefits of Mandatory Cybersecurity Audits"
          titleClassName="max-w-[740px]"
          intro="While some exchanges see audits as burdensome, they actually provide multiple strategic advantages."
        />
        <AccentGrid items={benefits} />
      </Section>

      {/* FUTURE OF REGULATION */}
      <Section className="mt-10">
        <div id="future" className="scroll-mt-28" />
        <SectionHeader
          title="Future of Crypto Regulation in India"
          titleClassName="max-w-[900px]"
          intro="The Indian government is actively defining crypto compliance frameworks. Upcoming regulations are likely to:"
        />
        <ul className="mt-5 list-disc space-y-1.5 pl-5 text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
          {futureRegulation.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-8 text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
          Crypto exchanges that proactively implement cybersecurity audits
          with ISECURION&apos;s solutions will be ahead of the curve.
        </p>
      </Section>

      {/* FAQ */}
      <div className="pb-10">
        <FAQSection
          variant="insight"
          title="Frequently Asked Questions:"
          faqs={faqs}
        />
      </div>

      {/* CONCLUSION / CTA */}
      <section className="mt-16 rounded-t-[40px] bg-[#111827]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="max-w-[900px] text-[24px] font-semibold leading-[1.35] text-white sm:text-[42px]">
            Conclusion: Secure Your Exchange Today
          </h2>
          <div className="mt-5 max-w-[1080px] space-y-1 text-[14px] leading-[1.75] text-[#C9CED8] sm:text-[18px]">
            <p>
              Partner with ISECURION for end-to-end cybersecurity audit
              services, including VAPT, SOC 2 consulting, ISO 27001 readiness,
              and blockchain security audits.
            </p>
            <p>
              Contact ISECURION today to secure your crypto exchange, pass
              audits with confidence, and build a future-proof compliance
              strategy.
            </p>
          </div>
          <Link
            href={CONTACT_URL}
            className="mt-8 inline-flex items-center gap-2 rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-6 py-3.5 text-[14px] font-medium text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[15px]"
          >
            Contact ISECURION Now
            <Icon icon="mdi:arrow-right" width={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Page;
