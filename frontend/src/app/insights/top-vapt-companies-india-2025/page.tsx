import React from "react";
import backgroundimage from "../../../assets/insights/vaptservicesindia/backgroundimage.svg";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import Link from "next/link";
import { Icon } from "@iconify/react";
import FAQSection from "../../../components/sections/FAQSection";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";

const vaptExperts = [
  {
    title: "Manual + Automated Testing",
    description:
      "Combines deep manual testing with automation to ensure full coverage.",
  },
  {
    title: "CERT-In Empanelled",
    description:
      "Recognized by India's cybersecurity authority for authorized audits.",
  },
  {
    title: "Vulnytics Dashboard",
    description:
      "Visualize vulnerabilities, track remediation, and generate audit-ready reports.",
  },
  {
    title: "Compliance Ready",
    description: "Supports ISO 27001, SOC 2, RBI, SEBI, GDPR, UIDAI, and more.",
  },
  {
    title: "500+ Clients Served",
    description:
      "Trusted across fintech, BFSI, SaaS, healthcare, government, and more.",
  },
];

type ProviderCard = {
  title: string;
  intro: string;
  points: string[];
  outro: string;
};

const providers: ProviderCard[] = [
  {
    title: "2. Astra Security – Pentesting Made Simple",
    intro:
      "Astra Security is great for businesses looking for an all-in-one security dashboard. It combines automated scanning with expert-driven manual penetration testing.",
    points: [
      "Real-time vulnerability alerts",
      "CI/CD integrations",
      "Remediation workflows",
      "Compliance-ready reports (GDPR, ISO, PCI)",
    ],
    outro:
      "It's especially popular among e-commerce, SaaS, and small businesses that need effective security without heavy technical management.",
  },
  {
    title: "3. Secuneus – Offensive Security Experts",
    intro:
      "If you're looking for manual-first VAPT, red teaming, or real-world exploit simulation, Secuneus might be your match.",
    points: [
      "Internal/External Network Pentests",
      "Cloud and API Security Testing",
      "Red Team / Blue Team Exercises",
    ],
    outro:
      "Secuneus is ideal for companies that want to simulate how a real attacker would exploit them—and fix it fast.",
  },
  {
    title: "4. Kratikal – Compliance-Driven Pentesting",
    intro:
      "Kratikal isn't just a pentest provider—they're also compliance consultants. Their services are tailored for companies preparing for:",
    points: ["ISO 27001", "SOC 2", "RBI/SEBI guidelines", "GDPR audits"],
    outro:
      "They also offer phishing simulations and cybersecurity training for your team, making them great for organizations building a culture of security.",
  },
  {
    title: "5. Suma Soft - Enterprise-Grade VAPT",
    intro:
      "Suma Soft has been in the cybersecurity space for decades. Their strength lies in delivering enterprise-grade VAPT, along with:",
    points: [
      "24/7 Managed SOC Services",
      "Cloud Security Posture Management",
      "Custom audit support for BFSI, healthcare, and telecom",
    ],
    outro:
      "If you’re a large org looking for a mature security partner, Suma Soft is worth a look.",
  },
  {
    title: "6. SecureLayer7 - DevSecOps + Cloud Security",
    intro:
      "SecureLayer7 works closely with cloud-native and DevOps-driven companies. Their services go beyond VAPT:",
    points: [
      "Container & Kubernetes Security",
      "Secure Code Review",
      "DevSecOps Automation",
      "Purple Teaming (Red + Blue Collaboration)",
    ],
    outro:
      "They’re a solid choice if you’re integrating security into your CI/CD workflows and want proactive defense",
  },
  {
    title: "7. Entersoft Security - Fintech & Web3 Focus",
    intro:
      "If you’re in fintech, crypto, or Web3, Entersoft brings specialized knowledge that most providers don’t. Their services include:",
    points: [
      "Smart Contract Audits",
      "DeFi and Blockchain Security Testing",
      "Cloud & SaaS Pentesting",
      "PCI-DSS & SOC 2 Support",
    ],
    outro:
      "Their deep understanding of emerging technologies makes them a go-to for innovation-driven companies",
  },
  {
    title: "8. Indusface - App Security + Managed WAF",
    intro:
      "Indusface is known for combining application security testing with real-time protection through their AppTrana WAF platform. You get:",
    points: [
      "Continuous scanning",
      "Managed WAF",
      "DDoS mitigation",
      "Manual pentesting add-ons",
    ],
    outro:
      "This is great for companies that want proactive protection and not just post-hack cleanup.",
  },
  {
    title: "9. Network Intelligence India (NII)",
    intro:
      "NII brings a consulting-first approach to VAPT and cybersecurity. They help clients with:",
    points: [
      "Web, Network, Cloud Pentesting",
      "Forensics & Threat Hunting",
      "ISO 27001 / NIST / GDPR implementation",
      "GRC tools and dashboards",
    ],
    outro:
      "Their international presence and governance expertise make them perfect for large organizations with complex compliance needs.",
  },
  {
    title: "10. TAC Security – ESOF Platform",
    intro:
      "TAC Security’s strength lies in its platform: ESOF (Enterprise Security in One Framework). It brings together:",
    points: [
      "Vulnerability Management",
      "Risk-Based Prioritization",
      "Automated Compliance",
      "Asset Discovery & Reporting",
    ],
    outro:
      "It’s ideal for enterprises that want a central hub to monitor, manage, and improve security posture.",
  },
];
const chooseCriteria = [
  {
    emoji: "🧠",
    title: "Manual vs Automated",
    description:
      "Do they offer deep manual testing or rely only on automated scans?",
  },
  {
    emoji: "📋",
    title: "Compliance Readiness",
    description:
      "Can they support frameworks like ISO, SOC 2, PCI, SEBI, GDPR?",
  },
  {
    emoji: "👨‍💻",
    title: "Dedicated Team",
    description:
      "Do they assign experts with clear remediation plans and guidance?",
  },
  {
    emoji: "🏢",
    title: "Industry Knowledge",
    description:
      "Are they experienced in your sector (fintech, SaaS, healthcare, etc)?",
  },
];
const whyIsecurion = [
  {
    title: "End-to-End VAPT",
    description:
      "Manual + automated testing for web, mobile, APIs, networks & cloud.",
  },
  {
    title: "CERT-In Empanelled",
    description:
      "Government-recognized cybersecurity firm with official credentials.",
  },
  {
    title: "Full Compliance Coverage",
    description:
      "Support for ISO 27001, SOC 2, UIDAI, SEBI, RBI, GDPR, and more.",
  },
  {
    title: "Vulnytics Platform",
    description:
      "Dashboards, CVSS scoring, remediation tracking & audit-ready reports.",
  },
  {
    title: "500+ Clients",
    description:
      "Trusted by BFSI, fintech, SaaS, healthcare & government bodies.",
  },
  {
    title: "Tech + Compliance Expertise",
    description:
      "ISECURION understands both technical and regulatory security needs.",
  },
];
const faqs = [
  {
    question: "What is VAPT?",
    answer:
      "VAPT (Vulnerability Assessment and Penetration Testing) is a systematic process of identifying, evaluating, and mitigating security vulnerabilities in IT infrastructure.",
  },
  {
    question: "Why is penetration testing important for businesses?",
    answer:
      "Penetration testing helps identify security weaknesses before malicious hackers can exploit them, ensuring your digital assets remain secure.",
  },
  {
    question: "What types of penetration testing are offered?",
    answer:
      "We offer web application, mobile app, network, cloud, API, and IoT penetration testing, tailored to your business requirements.",
  },
  {
    question: "Are these companies CERT-In empanelled?",
    answer:
      "Some of the companies listed are CERT-In empanelled, including ISECURION. It's always recommended to verify empanelment for regulatory compliance.",
  },
  {
    question: "How often should VAPT be conducted?",
    answer:
      "At least once a year or after any major update to infrastructure or application. Frequent testing enhances ongoing protection.",
  },
  {
    question: "Do these companies provide reports with risk ratings?",
    answer:
      "Yes, professional VAPT providers deliver detailed reports highlighting vulnerabilities, their risk levels, and remediation recommendations.",
  },
  {
    question: "How do I choose the right VAPT company in India?",
    answer:
      "Evaluate certifications, client reviews, tools used, manual testing capabilities, and post-assessment support before selecting a vendor.",
  },
  {
    question:
      "What’s the difference between vulnerability assessment and penetration testing?",
    answer:
      "Vulnerability assessment scans for potential issues, while penetration testing attempts to exploit them to assess real-world risks.",
  },
  {
    question: "Do I need VAPT for ISO 27001 or SOC 2 certification?",
    answer:
      "Yes, VAPT is a key requirement in ISO 27001 and SOC 2 to demonstrate your commitment to proactive security practices.",
  },
  {
    question: "Are automated tools enough for penetration testing?",
    answer:
      "No. Automated tools can find common flaws, but manual testing is essential for identifying business logic vulnerabilities and complex attack vectors.",
  },
  {
    question: "Can startups afford professional VAPT services?",
    answer:
      "Many cybersecurity firms offer flexible pricing or startup-focused packages to make VAPT accessible and affordable.",
  },
  {
    question: "How long does a typical VAPT engagement take?",
    answer:
      "Depending on scope and complexity, VAPT engagements may take from a few days to a few weeks.",
  },
  {
    question: "Will I receive a certificate after testing?",
    answer:
      "Most VAPT providers issue a VAPT Certificate after remediation verification, useful for compliance and customer trust.",
  },
];
function TopVaptCompaniesIndia2025() {
  return (
    <div className="bg-[#060D1B]">
      {/* hero section  */}
      <section
        className="w-full bg-cover bg-center bg-no-repeat py-16 "
        style={{ backgroundImage: `url(${backgroundimage.src})` }}
      >
        <div className="mx-auto max-w-7xl space-y-4 px-6 text-center sm:px-10">
          <InsightBreadcrumb currentPage="Top 10 VAPT & Penetration Testing Companies" />

          <h1 className="mx-auto max-w-3xl text-[#FFFFFF]">
            Top 10 VAPT & Penetration Testing Companies in India [2025]
          </h1>

          <p className="sectionDescription text-[#D1D1D1]">
            Explore India’s most trusted cybersecurity firms for compliance,
            penetration testing, and vulnerability assessments.
          </p>
        </div>
      </section>
      {/* 1. ISECURION – Trusted VAPT Experts & Compliance Partner  */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="px-4 py-5 rounded-lg bg-[#0E1623]">
              <div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#0D6EFD]">
                  1. ISECURION – Trusted VAPT Experts & Compliance Partner
                </h3>
                <p className="text-base sm:text-lg font-bold text-[#D1D1D1]">
                  Website:
                  <Link href="/" className="font-normal text-[#0D6EFD]">
                    {" "}
                    https://isecurion.com
                  </Link>
                </p>
              </div>
              <p className="text-[#D1D1D1] sectionDescription mt-4">
                <span className="font-bold">ISECURION</span> is a CERT-In
                empanelled cybersecurity company delivering comprehensive {""}
                <span className="font-bold">
                  Vulnerability Assessment and Penetration Testing (VAPT)
                </span>{" "}
                services across India, the Middle East, and the USA. Their
                expertise covers not just pentesting, but also audit-readiness
                and regulatory compliance support for sectors like{" "}
                <span className="font-bold">
                  BFSI, fintech, SaaS, healthcare, telecom
                </span>
                , and government.
              </p>
              <p className="text-[#D1D1D1] sectionDescription mt-4">
                Whether you're a startup preparing for your first audit or an
                enterprise securing hybrid cloud infrastructure, ISECURION
                ensures you're protected from both known and emerging threats.
              </p>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-6 mt-8">
                {vaptExperts.map((item, index) => (
                  <div
                    key={index}
                    className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] rounded-md bg-[#051533] border-l-2 border-[#0FEADB] p-4"
                  >
                    <h3 className="text-base sm:text-lg font-semibold flex items-center gap-2 text-[#198754]">
                      <span>
                        <Icon icon="charm:circle-tick" />
                      </span>
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-base font-normal text-[#D1D1D1]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
              {/* Vulnytics – Real-Time VAPT & Compliance Platform  */}
              <div className="mt-6 px-4 py-5 rounded-lg border-l-4 border-[#0DCAF0]">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#0DCAF0]">
                  Vulnytics – Real-Time VAPT & Compliance Platform
                </h3>
                <p className="text-[17px] font-normal text-[#D1D1D1] mt-1">
                  ISECURION's proprietary platform, Vulnytics, empowers
                  organizations with real-time visibility, actionable insights,
                  and automated compliance workflows:
                </p>
                <ul className="text-[#D1D1D1] text-[15px] sm:text-[17px] font-normal list-disc ml-8 mt-5">
                  <li>
                    📊 Centralized asset-based dashboards with vulnerability
                    tracking
                  </li>
                  <li>
                    🎯 Integrated CVSS scoring and risk-based prioritization
                  </li>
                  <li>
                    📁 Audit-ready reporting for ISO 27001, SOC 2, SEBI, RBI,
                    UIDAI, GDPR
                  </li>
                  <li>
                    🔁 Workflow automation for remediation, re-testing, and SLA
                    compliance
                  </li>
                  <li>
                    📈 Mapping of technical findings to regulatory controls and
                    audit scopes
                  </li>
                </ul>
              </div>
              {/* 📋 Regulatory & Compliance Coverage by ISECURION  */}
              <div className="mt-6 px-4 py-5 rounded-lg border-l-4 border-[#0DCAF0]">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#6610F2]">
                  📋 Regulatory & Compliance Coverage by ISECURION
                </h3>
                <p className="text-[17px] font-normal text-[#D1D1D1] mt-1">
                  ISECURION helps organizations meet mandatory security and
                  privacy requirements defined by global and Indian standards.
                  Their regulatory team specializes in:
                </p>
                <ul className="text-[#D1D1D1] text-[15px] sm:text-[17px] font-normal list-disc ml-8 mt-5 space-y-2">
                  <li>
                    <span className="font-bold">ISO 27001:</span> ISMS audits,
                    implementation, and certification readiness
                  </li>
                  <li>
                    <span className="font-bold">SOC 2:</span> Type I & II
                    control audits for SaaS and cloud businesses
                  </li>
                  <li>
                    <span className="font-bold">UIDAI: </span>Aadhaar ecosystem
                    audits as per UIDAI guidelines
                  </li>
                  <li>
                    <span className="font-bold"> RBI/SEBI/IRDAI:</span>{" "}
                    Sector-specific audits for financial institutions
                  </li>
                  <li>
                    <span className="font-bold">GDPR: </span>European data
                    protection and privacy compliance
                  </li>
                  <li>
                    <span className="font-bold">Data Localization:</span>{" "}
                    Ensuring storage and access control within Indian borders
                  </li>
                  <li>
                    <span className="font-bold">CERT-In:</span> Vulnerability
                    reporting, incident handling, and CERT-In compliance
                  </li>
                </ul>
              </div>
            </div>
          </Animation>
          <div className="space-y-5 mt-4">
            {providers.map((item, index) => (
              <div key={index}>
                <Animation>
                  <article
                    key={item.title}
                    className="rounded-xl bg-[#0E1523] p-6 sm:p-8"
                  >
                    <h3 className="text-lg sm:text-xl md:text-2xl font-normal text-[#0D6EFD]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-7 text-[#D1D1D1]">
                      {item.intro}
                    </p>

                    <ul className="mt-4 list-disc space-y-1.5 pl-9 text-sm sm:text-base font-normal text-[#D1D1D1]">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    <p className="mt-4 text-sm sm:text-base font-normal leading-7 text-[#D1D1D1]">
                      {item.outro}
                    </p>
                  </article>
                </Animation>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* How to Choose the Right VAPT Company?  */}

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="text-[#FEFEFE]">
              How to Choose the Right VAPT Company?
            </h2>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {chooseCriteria.map((item, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={item.title}
                className="flex flex-col items-center rounded-md bg-[#0E1623] border border-[#00000013] px-6 py-8 text-center"
              >
                <span className="text-xl leading-none" aria-hidden="true">
                  {item.emoji}
                </span>
                <h3 className="mt-4 text-base sm:text-lg font-normal text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base font-normal leading-relaxed text-gray-300">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <p className="mt-10 text-center text-sm sm:text-base font-semibold text-[#198754]">
              ✅ If the answer is &quot;yes&quot; to all — you&apos;re on the
              right track!
            </p>
          </Animation>
        </div>
      </section>

      {/* Why So Many Companies Choose ISECURION  */}

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="text-[#FEFEFE]">
              Why So Many Companies Choose{" "}
              <span className="text-[#0F66EA]">ISECURION</span>
            </h2>
          </Animation>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyIsecurion.map((item, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={item.title}
                className="rounded-lg bg-[#0E1523] p-5"
              >
                <h3 className="text-base sm:text-lg font-normal text-[#0D6EFD]">
                  <span aria-hidden="true">✅</span> {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base font-normal leading-relaxed text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>

          <Animation>
            <div className="mt-16 rounded-xl bg-[#181E29] px-6 py-10 text-center">
              <h3 className="text-[#FEFEFE] font-xl sm:text-2xl md:text-3xl font-medium">
                Explore VAPT Services by ISECURION
              </h3>
              <p className="mt-5 sectionDescription text-[#D1D1D1]">
                Whether you&apos;re preparing for an audit, launching a product,
                or want proactive defense — we&apos;re here to help.
              </p>

              <p className="mt-6 text-sm sm:text-base text-white">
                <strong className="font-semibold">Email:</strong>{" "}
                <a
                  href="mailto:info@isecurion.com"
                  className="text-[#0F66EA] hover:underline"
                >
                  info@isecurion.com
                </a>
              </p>
              <p className="mt-3 text-sm sm:text-base text-white">
                <strong className="font-semibold">Visit:</strong>{" "}
                <Link
                  href="https://isecurion.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0F66EA] hover:underline"
                >
                  isecurion.com
                </Link>
              </p>
            </div>
          </Animation>
        </div>
      </section>

      <FAQSection
        variant="insight"
        // eyebrow="FAQ'S"
        title="Frequently Asked Questions: VAPT Services"
        faqs={faqs}
      />
    </div>
  );
}

export default TopVaptCompaniesIndia2025;
