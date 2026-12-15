"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

const SOC2_URL = "/services/soc-2-compliance";
const VAPT_URL = "/services/vulnerability-assessment-penetration-testing";

type Item = { title: string; description: string };

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const targets: Item[] = [
  {
    title: "Data Exposure",
    description:
      "Sensitive datasets used for training AI models can be targeted for theft.",
  },
  {
    title: "API Vulnerabilities",
    description:
      "Open or poorly secured APIs can allow unauthorized access.",
  },
  {
    title: "Cloud Misconfigurations",
    description: "Multi-cloud and hybrid architectures increase risk.",
  },
  {
    title: "Intellectual Property Theft",
    description: "Proprietary AI models and algorithms are highly valuable.",
  },
  {
    title: "Regulatory Non-Compliance",
    description:
      "Enterprise clients demand SOC 2 compliance and evidence of penetration testing.",
  },
];

const trustCriteria: Item[] = [
  {
    title: "Security",
    description: "Protects against unauthorized access and breaches.",
  },
  {
    title: "Availability",
    description: "Ensures your systems remain operational and reliable.",
  },
  {
    title: "Processing Integrity",
    description: "Guarantees accurate and authorized processing of data.",
  },
  {
    title: "Confidentiality",
    description: "Ensures sensitive information is protected at all times.",
  },
  {
    title: "Privacy",
    description: "Complies with privacy regulations and protects personal data.",
  },
];

const soc2Benefits: Item[] = [
  {
    title: "Builds Client Trust",
    description: "Demonstrates security maturity to customers and partners.",
  },
  {
    title: "Unlocks Enterprise Contracts",
    description: "SOC 2 certification enables engagement with large clients.",
  },
  {
    title: "Reduces Legal & Regulatory Risks",
    description: "Mitigates potential compliance issues and fines.",
  },
  {
    title: "Internal Governance",
    description: "Provides frameworks for managing risk effectively.",
  },
  {
    title: "Enhances Market Credibility",
    description: "Strengthens reputation in competitive AI and SaaS sectors.",
  },
];

const vaptServices: Item[] = [
  {
    title: "Web & Mobile App Pen Testing",
    description:
      "Identify vulnerabilities in web and mobile applications before exploitation.",
  },
  {
    title: "API Penetration Testing",
    description:
      "Secure APIs powering AI/ML platforms against unauthorized access.",
  },
  {
    title: "Cloud Infrastructure Security",
    description:
      "Assess cloud configurations and prevent misconfigurations and breaches.",
  },
  {
    title: "Network Security Testing",
    description:
      "Identify network vulnerabilities to mitigate internal and external threats.",
  },
  {
    title: "Configuration Reviews",
    description:
      "Evaluate system configurations and provide remediation guidance.",
  },
];

const vaptBenefits: Item[] = [
  {
    title: "Prevents Data Breaches",
    description:
      "Protect AI datasets and sensitive information from cyberattacks.",
  },
  {
    title: "Validates SOC 2 Controls",
    description:
      "Ensures technical safeguards meet compliance requirements.",
  },
  {
    title: "Protects Intellectual Property",
    description:
      "Safeguards AI models, algorithms, and proprietary innovations.",
  },
  {
    title: "Mitigates Cyber Risks",
    description:
      "Defend against ransomware, insider threats, and malicious actors.",
  },
  {
    title: "Builds Client Confidence",
    description: "Reassures investors and customers about platform security.",
  },
];

const holistic = [
  {
    label: "SOC 2 Compliance",
    color: "#2F7BF6",
    description:
      "Provides the framework, policies, and trust criteria for safeguarding customer data.",
    points: [
      "Security, availability, confidentiality",
      "Policy-driven risk management",
      "Trusted by enterprise clients",
    ],
  },
  {
    label: "VAPT Services",
    color: "#E5484D",
    description:
      "Tests the practical implementation of security controls in real-world attack scenarios.",
    points: [
      "Web, API, and cloud testing",
      "Identifies vulnerabilities proactively",
      "Strengthens security posture",
    ],
  },
];

const challenges: Item[] = [
  {
    title: "Budget Constraints",
    description: "Limited budgets for compliance and security initiatives.",
  },
  {
    title: "Rapid Growth",
    description: "Fast scaling leaves gaps in processes and governance.",
  },
  {
    title: "Cloud Complexity",
    description: "Multi-cloud environments add compliance challenges.",
  },
  {
    title: "Global Compliance",
    description: "Different frameworks across US, EU, India & APAC.",
  },
  {
    title: "Talent Shortages",
    description:
      "Shortage of skilled cybersecurity & compliance experts.",
  },
];

const howWeHelp: Item[] = [
  {
    title: "SOC 2 Readiness",
    description: "Gap analysis, mapping controls & audit preparation.",
  },
  {
    title: "Policy & Controls",
    description:
      "Security policies, access controls & incident response.",
  },
  {
    title: "VAPT Services",
    description: "Pen testing for apps, APIs, cloud & networks.",
  },
  {
    title: "Audit Support",
    description:
      "Work with certified auditors for smooth SOC 2 success.",
  },
  {
    title: "Continuous Monitoring",
    description: "Ongoing compliance checks & periodic VAPT.",
  },
];

const regions = [
  {
    region: "United States:",
    text: "SOC 2 is widely recognized as a standard for SaaS vendors and AI startups serving enterprise clients.",
  },
  {
    region: "Europe:",
    text: "GDPR compliance combined with SOC 2 boosts trust for AI SaaS platforms.",
  },
  {
    region: "India:",
    text: "CERT-In regulations emphasize cybersecurity practices, making SOC 2 and VAPT essential for local AI enterprises.",
  },
  {
    region: "Middle East & APAC:",
    text: "Enterprises increasingly require SOC 2 and evidence of penetration testing before engaging vendors.",
  },
];

const roadmap: Item[] = [
  {
    title: "Discovery",
    description:
      "Understand business processes, data flows, and compliance needs.",
  },
  {
    title: "Gap Analysis",
    description: "Compare current security posture to SOC 2 requirements.",
  },
  {
    title: "Remediation",
    description:
      "Implement missing controls, policies, and technical safeguards.",
  },
  {
    title: "VAPT Execution",
    description:
      "Conduct penetration tests for apps, APIs, and cloud infrastructure.",
  },
  {
    title: "Audit Preparation",
    description: "Compile evidence and documentation for SOC 2 audit.",
  },
  {
    title: "Audit Support",
    description:
      "Collaborate with certified auditors for SOC 2 certification.",
  },
  {
    title: "Continuous Monitoring",
    description:
      "Maintain compliance with periodic VAPT, policy updates, and advisory services.",
  },
];

const faqs = [
    {
        question: "1. Why is SOC 2 compliance critical for AI-driven companies?",
        answer: (
            <>
                SOC 2 compliance demonstrates that your AI SaaS business follows
                strict data security and privacy practices, building trust with
                clients and investors.
            </>
        ),
    },
    {
        question: "2. How do VAPT services help AI startups?",
        answer: (
            <>
                VAPT services identify vulnerabilities in your applications,
                APIs, and cloud infrastructure, preventing breaches and
                supporting SOC 2 compliance.
            </>
        ),
    },
    {
        question: "3. Can SOC 2 and VAPT be implemented together for AI platforms?",
        answer: (
            <>
                Yes. VAPT complements SOC 2 by validating security controls,
                ensuring AI companies are audit-ready.
            </>
        ),
    },
    {
        question: "4. How long does SOC 2 compliance take for AI startups?",
        answer: (
            <>
                Usually completed within 2 months, with ISECURION expediting
                SOC 2 readiness through customized consulting services.
            </>
        ),
    },
    {
        question: "5. Does ISECURION provide both SOC 2 and VAPT services?",
        answer: (
            <>
                Yes, offering end-to-end SOC 2 compliance solutions and VAPT
                services for AI-driven businesses.
            </>
        ),
    },
    {
        question: "6. How often should AI startups conduct VAPT?",
        answer: (
            <>
                At least annually or after major releases and system changes.
            </>
        ),
    },
    {
        question: "7. Which AI companies need SOC 2 compliance?",
        answer: (
            <>
                All AI-driven startups, SaaS businesses, and machine learning
                platforms handling sensitive data.
            </>
        ),
    },
    {
        question: "8. Does SOC 2 include penetration testing?",
        answer: (
            <>
                Yes, as part of the SOC 2 Security Trust Principle.
            </>
        ),
    },
    {
        question: "9. How do SOC 2 audits affect AI SaaS businesses?",
        answer: (
            <>
                Audits validate security, availability, confidentiality,
                processing integrity, and privacy controls, enabling
                enterprise engagement.
            </>
        ),
    },
    {
        question: "10. Can small AI startups afford SOC 2 compliance and VAPT services?",
        answer: (
            <>
                ISECURION offers scalable solutions suitable for startups with
                limited budgets.
            </>
        ),
    },
    {
        question: "11. What types of vulnerabilities do AI startups face?",
        answer: (
            <>
                API security gaps, cloud misconfigurations, unpatched systems,
                and weak access controls are common.
            </>
        ),
    },
    {
        question: "12. Is SOC 2 mandatory for AI SaaS businesses?",
        answer: (
            <>
                Not legally, but enterprise clients and investors increasingly
                require it.
            </>
        ),
    },
    {
        question: "13. How do AI startups benefit from penetration testing?",
        answer: (
            <>
                Ensures apps, APIs, and ML models are secure, reducing risk of
                breaches and IP theft.
            </>
        ),
    },
    {
        question: "14. What industries benefit most from SOC 2 and VAPT?",
        answer: (
            <>
                AI SaaS, fintech, healthcare AI, edtech, and enterprise ML
                platforms.
            </>
        ),
    },
    {
        question: "15. How does ISECURION tailor SOC 2 for AI companies?",
        answer: (
            <>
                We map Trust Service Criteria to AI data flows, apps, and
                cloud infrastructure.
            </>
        ),
    },
    {
        question: "16. Can VAPT help AI companies comply with international regulations?",
        answer: (
            <>
                Yes. VAPT supports SOC 2, GDPR, ISO 27001, and other compliance
                standards.
            </>
        ),
    },
    {
        question: "17. What is the difference between SOC 2 readiness and SOC 2 audit?",
        answer: (
            <>
                Readiness assesses gaps and prepares the company; audit is the
                official certification process.
            </>
        ),
    },
    {
        question: "18. How does SOC 2 improve investor confidence?",
        answer: (
            <>
                It shows your AI startup maintains robust data security
                practices.
            </>
        ),
    },
    {
        question: "19. What components are covered in ISECURION’s VAPT for AI platforms?",
        answer: (
            <>
                Application security testing, API penetration testing, cloud
                and network assessment, and configuration review.
            </>
        ),
    },
    {
        question: "20. How do AI startups maintain continuous SOC 2 compliance?",
        answer: (
            <>
                Regular VAPT, security monitoring, policy updates, and advisory
                services from ISECURION ensure ongoing compliance.
            </>
        ),
    },
];

/* Outlined squares scattered over the hero, as in the design. */
const heroSquares = [
  "left-[1%] top-[18%]",
  "left-[15%] top-[30%]",
  "left-[22%] top-[58%]",
  "left-[29%] top-[18%]",
  "left-[36%] top-[30%]",
  "left-[36%] top-[58%]",
  "left-[43%] top-[18%]",
  "left-[57%] top-[58%]",
  "left-[64%] top-[18%]",
  "left-[79%] top-[58%]",
  "left-[93%] top-[30%]",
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

function SectionTitle({
  children,
  className = "max-w-[900px]",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <h2 className={`text-white ${className}`}>{children}</h2>;
}

function Body({
  children,
  className = "mt-5",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`max-w-[1160px] text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[17px] ${className}`}
    >
      {children}
    </p>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-white">{children}</strong>;
}

function UnderlineLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-semibold text-[#2F7BF6] underline underline-offset-2 transition-colors hover:text-[#5B97FF]"
    >
      {children}
    </Link>
  );
}

/** Card with a short teal bar on the left edge of the title. */
function AccentCard({ title, description }: Item) {
  return (
    <div className="h-full rounded-lg bg-[#0E1422] px-6 py-6 transition-colors duration-300  sm:pb-14">
      <div className="relative">
        <span className="absolute -left-6 top-0.5 h-5 w-[2px] bg-[#19D3D3]" />
        <h3 className="text-[16px] font-medium leading-snug text-white sm:text-[18px]">
          {title}
        </h3>
      </div>
      <p className="mt-4 text-[13px] leading-[1.75] text-[#B6BDCB] sm:text-[15px]">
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
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-20">
          <div className="flex justify-center">
            <InsightBreadcrumb currentPage="SOC 2 Compliance & VAPT for AI Companies" />
          </div>
          <h1 className="mx-auto mt-8 max-w-[900px] text-center text-[26px] font-medium leading-[1.4] text-white sm:text-[36px] lg:text-[42px]">
            SOC 2 Compliance &amp; VAPT Services for AI-Driven Companies
          </h1>
          <p className="mx-auto mt-4 max-w-[900px] text-center text-[14px] leading-[1.75] text-[#C1C7D3] sm:text-[18px]">
            How ISECURION Secures AI Startups and SaaS Platforms
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <Section className="mt-14 sm:mt-20">
        <SectionTitle>Introduction</SectionTitle>
        <div className="mt-5 max-w-[1160px] space-y-7 text-[14px] leading-[1.85] text-[#C1C7D3] sm:text-[17px]">
          <p>
            Artificial Intelligence (AI) is transforming industries globally.
            From <Strong>AI-powered SaaS platforms</Strong> to{" "}
            <Strong>machine learning startups</Strong> and{" "}
            <Strong>deep learning innovators,</Strong> AI companies are rapidly
            scaling to serve enterprise clients worldwide. However, with
            accelerated growth comes <Strong>cybersecurity risks,</Strong>{" "}
            regulatory scrutiny, and <Strong>compliance pressures.</Strong>
          </p>
          <p>
            For AI-driven companies, establishing{" "}
            <Strong>trust, security, and compliance</Strong> is critical.{" "}
            <UnderlineLink href={SOC2_URL}>
              Achieving SOC 2 compliance
            </UnderlineLink>{" "}
            and performing regular{" "}
            <UnderlineLink href={VAPT_URL}>
              Vulnerability Assessment and Penetration Testing (VAPT)
            </UnderlineLink>{" "}
            are essential steps for protecting sensitive data, winning
            enterprise clients, and maintaining investor confidence.
          </p>
          <p>
            ISECURION is a trusted cybersecurity partner that helps AI startups
            and SaaS businesses navigate the complex landscape of SOC 2
            compliance and VAPT services. This guide explains why AI-driven
            companies need SOC 2 and VAPT, the challenges they face, and how
            ISECURION helps them secure their platforms and prepare for audits.
          </p>
        </div>
      </Section>

      {/* HIGH-VALUE TARGETS */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[840px]">
          Why AI-Driven Companies Are High-Value Targets
        </SectionTitle>
        <Body>
          AI companies handle sensitive data and rely on complex
          infrastructures, making them prime targets for cybercriminals.
        </Body>
        <AccentGrid items={targets} />
        <Body className="mt-12">
          Without proper SOC 2 compliance and VAPT services, AI startups risk
          losing deals, damaging reputation, and facing potential legal
          consequences.
        </Body>
      </Section>

      {/* WHAT IS SOC 2 */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[920px]">
          What is SOC 2 Compliance and Why It Matters for AI Companies
        </SectionTitle>
        <Body>
          SOC 2 (System and Organization Controls 2) is an auditing standard
          developed by the American Institute of Certified Public Accountants
          (AICPA). It evaluates how an organization protects and manages
          customer data based on five Trust Service Criteria (TSC):
        </Body>
        <AccentGrid items={trustCriteria} />
        <Body className="mt-12">
          For AI-driven companies, SOC 2 compliance is a trust signal.
          Enterprise clients, investors, and global partners increasingly
          require SOC 2 certification before engaging with AI SaaS startups and
          machine learning platforms.
        </Body>
      </Section>

      {/* SOC 2 BENEFITS */}
      <Section className="mt-10">
        <SectionTitle>Benefits of SOC 2 Compliance for AI Startups</SectionTitle>
        <AccentGrid items={soc2Benefits} />
        <Body className="mt-12">
          ISECURION specializes in{" "}
          <Strong>
            SOC 2 readiness assessments, gap analysis, and audit preparation
          </Strong>{" "}
          for AI-driven businesses, helping them achieve certification
          efficiently.
        </Body>
      </Section>

      {/* VAPT SERVICES */}
      <Section className="mt-10">
        <SectionTitle>VAPT Services - Strengthening AI Security</SectionTitle>
        <Body>
          While SOC 2 focuses on policies and controls, AI companies must
          validate technical security measures. Vulnerability Assessment and
          Penetration Testing (VAPT) identifies weaknesses before attackers can
          exploit them.
        </Body>
        <AccentGrid items={vaptServices} />
      </Section>

      {/* VAPT BENEFITS */}
      <Section>
        <SectionTitle>VAPT Services - Strengthening AI Security</SectionTitle>
        <AccentGrid items={vaptBenefits} />
        <Body className="mt-12">
          ISECURION provides <Strong>customized VAPT services</Strong> for AI
          startups, SaaS platforms, and emerging machine learning companies,
          ensuring robust security aligned with compliance requirements.
        </Body>
      </Section>

      {/* HOLISTIC */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[800px]">
          SOC 2 Compliance and VAPT - A Holistic Approach
        </SectionTitle>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {holistic.map((h) => (
            <div
              key={h.label}
              className="rounded-lg border border-[#1C2537] bg-[#0E1422] px-7 py-8 transition-colors duration-300 "
            >
              <p
                className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.2em] sm:text-[15px]"
                style={{ color: h.color }}
              >
                <span
                  className="h-px w-9"
                  style={{ backgroundColor: h.color }}
                />
                {h.label}
              </p>
              <p className="mt-7 text-[14px] leading-[1.75] text-[#C1C7D3] sm:text-[17px]">
                {h.description}
              </p>
              <ul className="mt-6 list-disc space-y-2 pl-7 text-[14px] text-[#C1C7D3] marker:text-[#C1C7D3] sm:text-[17px]">
                {h.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex gap-3 rounded-lg border border-[#13263A] border-l-[3px] border-l-[#19D3D3] bg-[#0A1B2A] px-6 py-6">
          <Icon
            icon="mdi:lightbulb"
            width={20}
            className="mt-[3px] shrink-0 text-[#19D3D3]"
          />
          <p className="text-[13px] leading-[1.8] text-[#C1C7D3] sm:text-[15px]">
            <Strong>Together, SOC 2 + VAPT</Strong> provide a complete security
            and compliance strategy for AI startups and SaaS businesses.
            ISECURION&apos;s integrated solutions ensure your platforms are{" "}
            <Strong>audit-ready and resilient against threats.</Strong>
          </p>
        </div>
      </Section>

      {/* CHALLENGES */}
      <Section className="mt-10">
        <SectionTitle>Common Challenges AI Companies Face</SectionTitle>
        <AccentGrid items={challenges} />
      </Section>

      {/* HOW WE HELP */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[840px]">
          How ISECURION Helps AI Startups &amp; SaaS Platforms
        </SectionTitle>
        <AccentGrid items={howWeHelp} />
      </Section>

      {/* GLOBAL LANDSCAPE */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[1000px]">
          Global Compliance Landscape for AI Companies
        </SectionTitle>
        <ul className="mt-8 max-w-[1160px] list-disc space-y-1.5 pl-7 text-[14px] leading-[1.75] text-[#C1C7D3] marker:text-white sm:text-[17px]">
          {regions.map((r) => (
            <li key={r.region}>
              <Strong>{r.region}</Strong> {r.text}
            </li>
          ))}
        </ul>
        <Body className="mt-6">
          For AI startups with global ambitions,{" "}
          <Strong>SOC 2 compliance</Strong> and{" "}
          <Strong>VAPT services are critical</Strong> for expansion and client
          acquisition.
        </Body>
      </Section>

      {/* ROADMAP */}
      <Section className="mt-10">
        <SectionTitle className="max-w-[1000px]">
          Roadmap to SOC 2 Compliance &amp; VAPT Success
        </SectionTitle>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
          {roadmap.map((r) => (
            <div
              key={r.title}
              className="h-full rounded-2xl border border-[#1C2537] px-7 py-7 transition-colors duration-300  sm:pb-14"
            >
              <h3 className="text-[17px] font-bold text-white sm:text-[19px]">
                {r.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.7] text-[#8C97B5] sm:text-[16px]">
                {r.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <div className="pb-10">
        <FAQSection
          variant="insight"
          title={
            <>
              Frequently Asked Questions: SOC&nbsp;2 Compliance &amp; VAPT for
              AI Startups &amp; SaaS Platforms
            </>
          }
          faqs={faqs}
        />
      </div>
    </main>
  );
}

export default Page;
