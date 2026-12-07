"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

const VAPT_SERVICE = "/services/vulnerability-assessment-penetration-testing";
const ISO_SERVICE = "/services/iso-27001";
const SOC2_SERVICE = "/services/soc-2-compliance";
const RBI_SERVICE = "/services/rbi-security-audit";
const CSCRF_SERVICE = "/services/cscrf-audit";
const IRDA_SERVICE = "/services/irda-audit";

const linkClass = "text-[#1F6BFF] hover:text-[#6EA2FF]";

const certInHighlights = [
  { icon: "bi:bell-fill", title: "Advisories", text: "Early warnings on threats" },
  { icon: "bi:headset", title: "IR Support", text: "Coordinate incident response" },
  {
    icon: "bi:file-earmark-lock2-fill",
    title: "Compliance",
    text: "RBI / SEBI / UIDAI aligned",
  },
  { icon: "fa6-solid:handshake", title: "Trust", text: "Govt-recognized auditors" },
];

const advantages = [
  {
    icon: "fa6-solid:award",
    title: "Government Recognition",
    text: "Audits conducted by an officially recognized provider carry regulatory credibility.",
  },
  {
    icon: "fa6-solid:user-shield",
    title: "Assured Expertise",
    text: "Empanelment validates tools, methods, and team capabilities in VAPT & security audits.",
  },
  {
    icon: "fa6-solid:scale-balanced",
    title: "Regulatory Alignment",
    text: "Helps meet RBI, SEBI, IRDAI, UIDAI, and sectoral mandates faster and cleanly.",
  },
  {
    icon: "fa6-solid:diagram-project",
    title: "Project Eligibility",
    text: "Required for sensitive government and critical-infra engagements.",
  },
];

const whyChoose = [
  {
    icon: "bi:patch-check-fill",
    color: "text-[#1F6BFF]",
    title: "Trusted by Regulators",
    text: "CERT-In empanelment means our security assessments align with the highest standards mandated by the Indian government for vulnerability and penetration testing (VAPT).",
  },
  {
    icon: "fa6-solid:users",
    color: "text-[#1F9D55]",
    title: "Proven Expertise",
    text: "Our certified experts have decades of combined experience securing BFSI, FinTech, healthcare, startups, and critical infrastructure against evolving threats.",
  },
  {
    icon: "bi:shield-fill",
    color: "text-[#E24B4A]",
    title: "End-to-End Security",
    text: "From applications, cloud, APIs to enterprise networks - ISECURION delivers comprehensive security testing tailored to your business needs.",
  },
];

const partner: { title: string; text: ReactNode }[] = [
  {
    title: "Authorized CERT-In Audits",
    text: (
      <>
        End-to-end{" "}
        <Link href={VAPT_SERVICE} className={linkClass}>
          VAPT
        </Link>
        , configuration reviews, and remediation guidance.
      </>
    ),
  },
  {
    title: "Compliance Specialists",
    text: (
      <>
        Hands-on support for{" "}
        <Link href={ISO_SERVICE} className={linkClass}>
          ISO 27001
        </Link>
        ,{" "}
        <Link href={SOC2_SERVICE} className={linkClass}>
          SOC 2 Compliance
        </Link>
        ,{" "}
        <Link href={RBI_SERVICE} className={linkClass}>
          RBI
        </Link>
        , SEBI,{" "}
        <Link href={CSCRF_SERVICE} className={linkClass}>
          CSCRF
        </Link>
        , and{" "}
        <Link href={IRDA_SERVICE} className={linkClass}>
          IRDA
        </Link>{" "}
        compliance.
      </>
    ),
  },
  {
    title: "Penetration Testing Depth",
    text: "Application, network, cloud, mobile, IoT, and red team exercises tailored to your risk profile.",
  },
  {
    title: "Faster Time-to-Compliance",
    text: "Pragmatic fixes prioritized by severity and regulatory impact to accelerate closure.",
  },
];

const faqs = [
  {
    question: "What does CERT-In stand for?",
    answer:
      "CERT-In stands for the Computer Emergency Response Team - India. It is the national nodal agency under the Ministry of Electronics and Information Technology (MeitY) responsible for responding to cybersecurity incidents, issuing advisories and strengthening the security of India's cyberspace.",
  },
  {
    question: "Why is working with a CERT-In empanelled auditor important?",
    answer:
      "CERT-In empanelled auditors have been vetted for technical competency, process maturity and ethical practice. Their audit reports carry government recognition and regulatory credibility, and are often required by regulators such as RBI, SEBI, IRDAI and UIDAI, as well as for government and critical-infrastructure projects.",
  },
  {
    question: "Is a CERT-In empanelled audit mandatory for my organization?",
    answer:
      "It depends on your sector and regulators. Government departments, PSUs and many regulated entities in BFSI, fintech, telecom, insurance and healthcare are required or strongly expected to use CERT-In empanelled auditors. Even where it is not mandatory, it is widely accepted as a mark of assurance by customers, partners and auditors.",
  },
  {
    question: "What services do CERT-In empanelled companies provide?",
    answer:
      "CERT-In empanelled companies provide vulnerability assessment and penetration testing (VAPT) for web, mobile, network, cloud, API and IoT environments, configuration reviews, compliance audits, red team exercises, source code reviews and remediation guidance.",
  },
  {
    question: "Is ISECURION a CERT-In empanelled company?",
    answer:
      "Yes. ISECURION is a CERT-In empanelled cybersecurity firm, authorized to perform security audits and VAPT for organizations across government, BFSI, fintech, healthcare, startups and critical infrastructure.",
  },
  {
    question: "How often should we conduct VAPT or security audits?",
    answer:
      "Most organizations should conduct VAPT at least annually, and after any significant change such as a new application release, infrastructure change or migration. Many regulators require periodic audits, often annually or half-yearly, depending on the sector and the criticality of the systems.",
  },
  {
    question: "How can I start a CERT-In audit with ISECURION?",
    answer:
      "Contact ISECURION through the contact page or at info@isecurion.com. Our team will understand your scope and regulatory requirements, share a proposal, and schedule the assessment, followed by a detailed report and remediation support.",
  },
];

const sectionClass = "mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8";
const h2Class =
  "max-w-[780px] text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]";
const leadClass =
  "text-[13px] leading-[1.8] text-[#C2C9D6] sm:text-[16px] sm:leading-[31px] 2xl:text-[18px]";

function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070D1A] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#1A2238] to-[#1E2740]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(#5B6B90_1px,transparent_1px)] [background-size:16px_16px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20">
          <div className="flex justify-center">
            <InsightBreadcrumb currentPage="Certin Empanelled VAPT Providers" />
          </div>
          <div className="mt-12 flex flex-col items-center text-center">
            <span className="rounded-full bg-[#141A28] px-8 py-2.5 text-[12px] font-semibold text-white sm:text-[14px]">
              CERT-In Empanelled Cybersecurity
            </span>
            <h1 className="mt-6 max-w-[900px] text-[26px] font-semibold leading-[1.4] text-white sm:text-[40px] 2xl:text-[44px]">
              CERT-In Empanelled Auditor - Complete Guide &amp; How ISECURION
              Helps
            </h1>
            <p className="mt-5 max-w-[900px] text-[13px] leading-[1.8] text-[#C1CBDA] sm:text-[18px]">
              A clear breakdown of what CERT-In is, why it matters for
              businesses in India, and how partnering with a CERT-In empanelled
              company like ISECURION delivers trustworthy VAPT and compliance
              audits.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT IS CERT-IN */}
      <section className={`${sectionClass} sm:pt-24`}>
        <h2 className={h2Class}>What is CERT-In?</h2>
        <div className="mt-5 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="space-y-4">
            <p className={leadClass}>
              <strong className="font-semibold text-white">
                Computer Emergency Response Team - India (CERT-In)
              </strong>{" "}
              is the national nodal agency under MeitY, mandated to enhance the
              security of India&apos;s cyberspace. It publishes timely
              advisories, coordinates incident response, and maintains a list of
              empanelled cybersecurity auditors who are authorized to perform
              security assessments and{" "}
              <strong className="font-semibold text-white">
                penetration testing
              </strong>{" "}
              for organizations across sectors.
            </p>
            <p className={leadClass}>
              When you work with a{" "}
              <strong className="font-semibold text-white">
                CERT-In empanelled company
              </strong>
              , you&apos;re choosing a partner vetted for technical competency,
              process maturity, and ethical practice. For regulated
              industries-like{" "}
              <strong className="font-semibold text-white">
                BFSI, fintech, telecom, government, and healthcare
              </strong>
              -this is often a mandatory requirement.
            </p>
          </div>
          <div className="grid h-fit grid-cols-2 gap-4">
            {certInHighlights.map((h) => (
              <div
                key={h.title}
                className="flex flex-col items-center rounded-[4px] border border-dashed border-[#1E3A6A] px-3 py-7 text-center"
              >
                <Icon
                  icon={h.icon}
                  aria-hidden="true"
                  className="text-[24px] text-[#1F6BFF]"
                />
                <h3 className="mt-3 text-[15px] font-semibold text-white sm:text-[18px]">
                  {h.title}
                </h3>
                <p className="mt-1 text-[12px] text-[#C2C9D6] sm:text-[15px]">
                  {h.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KEY ADVANTAGES */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Key Advantages of a{" "}
          <span className="text-[#1F6BFF]">CERT-In Empanelled Auditor</span>
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a) => (
            <article
              key={a.title}
              className="flex flex-col items-center rounded-[8px] border border-[#13263A] bg-[#0A1A28] px-5 py-7 text-center"
            >
              <Icon
                icon={a.icon}
                aria-hidden="true"
                className="text-[34px] text-[#1F6BFF]"
              />
              <h3 className="mt-5 text-[18px] font-semibold leading-[1.3] text-white sm:text-[22px]">
                {a.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.75] text-[#C2C9D6] sm:text-[16px]">
                {a.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Why Choose a CERT-In Empanelled Partner?</h2>
        <p className={`${leadClass} mt-4`}>
          Working with a{" "}
          <strong className="font-semibold text-white">
            CERT-In empanelled company
          </strong>{" "}
          like <strong className="font-semibold text-white">ISECURION</strong>{" "}
          ensures you get trusted, government-recognized cybersecurity
          expertise. Here&apos;s why partnering with us makes all the
          difference:
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {whyChoose.map((w) => (
            <article
              key={w.title}
              className="rounded-[6px] bg-[#0E1522] py-6 pr-6"
            >
              <h3 className="flex items-center justify-between gap-3 border-l-2 border-[#19D3D3] pl-6 text-[16px] font-medium text-white sm:text-[19px]">
                {w.title}
                <Icon
                  icon={w.icon}
                  aria-hidden="true"
                  className={`shrink-0 text-[24px] ${w.color}`}
                />
              </h3>
              <p className="mt-5 pl-6 text-[13px] leading-[1.75] text-[#C2C9D6] sm:text-[15px]">
                {w.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ISECURION PARTNER */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          ISECURION: Your CERT-In Empanelled Security Partner
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {partner.map((p) => (
            <article
              key={p.title}
              className="rounded-[16px] border border-[#1C2638] bg-[#070C17] p-6 pb-12 sm:p-8 sm:pb-14"
            >
              <h3 className="text-[16px] font-semibold text-white sm:text-[20px]">
                {p.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.75] text-[#9AA6BD] sm:text-[16px]">
                {p.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <FAQSection
        variant="insight"
        title={
          <>
            Frequently Asked Questions:
            <br className="hidden sm:block" /> CERT-In
          </>
        }
        faqs={faqs}
      />
    </main>
  );
}

export default Page;
