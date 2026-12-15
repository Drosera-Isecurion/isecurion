import React from "react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import backgroundimage from "../../../assets/insights/vaptservicesindia/backgroundimage.svg";
import Link from "next/link";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";
import { Icon } from "@iconify/react";

const trustCriteria = [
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
    description:
      "Complies with privacy regulations and protects personal data.",
  },
];
const auditChecklist = [
  {
    title: "Define Audit Scope",
    description:
      "Select systems, applications, and processes for Type I or Type II audit.",
  },
  {
    title: "Conduct Readiness Assessment",
    description:
      "Identify gaps and remediate issues before formal SOC 2 audit.",
  },
  {
    title: "Implement Controls",
    description:
      "Deploy security policies, procedures, and operational controls.",
  },
  {
    title: "Documentation & Evidence",
    description:
      "Maintain logs, access records, and incident documentation for SOC 2 readiness.",
  },
  {
    title: "Internal Review",
    description:
      "Test control effectiveness and verify remediation measures before audit.",
  },
  {
    title: "External SOC 2 Audit",
    description: "Engage auditors for Type I or Type II SOC 2 certification.",
  },
  {
    title: "Continuous Monitoring",
    description: "Maintain SOC 2 controls to ensure ongoing compliance.",
  },
  {
    title: "Periodic SOC 2 Reviews",
    description: "Regularly review SOC 2 audit reports and compliance metrics.",
  },
  {
    title: "Staff Training",
    description:
      "Ensure employees understand SOC 2 controls, privacy, and confidentiality obligations.",
  },
  {
    title: "Final SOC 2 Report",
    description:
      "Prepare and submit SOC 2 report for stakeholders, highlighting Type I or Type II audit results.",
  },
];

const howIsecurionhelpSoc2 = [
  {
    title: "Expert SOC 2 Audit Services",
    description:
      "Our team guides you through Type I and Type II SOC 2 audits, ensuring all trust service criteria are met.",
  },
  {
    title: "Readiness & Gap Assessment",
    description:
      "We perform a detailed readiness assessment to identify gaps and remediate issues before the official audit.",
  },
  {
    title: "Implementation & Continuous Monitoring",
    description:
      "ISECURION helps implement controls, monitor operations, and maintain ongoing SOC 2 compliance for long-term trust.",
  },
  {
    title: "Documentation & Reporting",
    description:
      "We assist in preparing and maintaining comprehensive documentation and SOC 2 audit reports for stakeholders.",
  },
  {
    title: "Training & Awareness",
    description:
      "ISECURION provides employee training programs to ensure staff understand SOC 2 controls, privacy, and security obligations.",
  },
];

const faqs = [
  {
    question: "What is SOC 2 compliance?",
    answer:
      "SOC 2 compliance ensures that an organization’s systems are secure, available, and maintain data integrity, confidentiality, and privacy.",
  },
  {
    question: "What is the difference between SOC 2 Type I and Type II?",
    answer:
      "Type I evaluates the design of controls at a specific point in time, while Type II assesses the operational effectiveness of those controls over a period (typically 3–12 months).",
  },
  {
    question: "How long does a SOC 2 audit take?",
    answer:
      "Type I audits can take a few weeks, whereas Type II audits typically take 3–12 months depending on the scope and size of your organization.",
  },
  {
    question: "Who needs SOC 2 compliance?",
    answer:
      "SaaS companies, cloud providers, and IT service organizations that handle client data often require SOC 2 compliance to assure their customers.",
  },
  {
    question: "What are the SOC 2 trust service principles?",
    answer:
      "Security, Availability, Processing Integrity, Confidentiality, and Privacy are the five SOC 2 trust service principles evaluated during an audit.",
  },
  {
    question: "How can we prepare for SOC 2 certification?",
    answer:
      "Conduct a readiness assessment, implement necessary controls, document evidence, and conduct internal reviews before engaging auditors.",
  },
  {
    question: "Is SOC 2 compliance mandatory in India?",
    answer:
      "SOC 2 is not mandatory by law in India but is increasingly required by international clients and partners to assure data security and trust.",
  },
  {
    question: "How often should SOC 2 audits be conducted?",
    answer:
      "Annual SOC 2 audits are recommended to maintain Type II compliance and demonstrate ongoing operational effectiveness.",
  },
  {
    question: "Can SOC 2 compliance improve customer trust?",
    answer:
      "Yes, achieving SOC 2 compliance reassures clients and partners that your organization securely manages their data.",
  },
  {
    question: "What documentation is required for SOC 2 audit?",
    answer:
      "Policies, procedures, system logs, access controls, incident reports, and evidence of control operations are required for SOC 2 audits.",
  },
];

function Soc2ComplianceAuditServicesIndia() {
  return (
    <div className="bg-[#060D1B]">
      {/* hero section  */}
      <section
        className="w-full py-16 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundimage.src})` }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-4 text-center">
          <InsightBreadcrumb currentPage="SOC 2 Compliance Audit Services" />

          <h1 className="text-[#FFFFFF]">
            SOC 2 Compliance Audit Services in India
          </h1>

          <p className="text-[#D1D1D1]">
            Ensure your organization meets SOC 2 Type I and Type II compliance
            standards with expert guidance.
          </p>

          <Link
            href="/services/soc-2-compliance"
            className="inline-block mt-6 text-[15px] font-medium rounded-[10px] px-6 py-3 bg-[#FFFFFF] text-[#31435C]"
          >
            Request a SOC 2 Audit
          </Link>
        </div>
      </section>
      {/* descriptions  */}
      <section className="w-full py-10">
        <Animation>
          <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-5">
            <p className="sectionDescription text-[#D1D1D1]">
              <span className="font-semibold text-[#FFFFFF]">
                SOC 2 compliance
              </span>{" "}
              is essential for businesses that handle sensitive client data,
              especially SaaS, cloud, and IT service providers. It assures your
              customers and partners that your systems are secure, available,
              and operating with integrity.
            </p>
            <p className="sectionDescription text-[#D1D1D1]">
              Our SOC 2 audit services cover both{" "}
              <span className="font-semibold text-[#FFFFFF]">Type I</span>{" "}
              (design review) and{" "}
              <span className="font-semibold text-[#FFFFFF]">Type II</span>{" "}
              (operational effectiveness over time), helping your organization
              meet audit requirements and maintain continuous compliance.
            </p>
          </div>
        </Animation>
      </section>

      {/* SOC 2 Trust Service Criteria  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">SOC 2 Trust Service Criteria</h2>
              <p className="sectionDescription text-[#D1D1D1]">
                SOC 2 compliance is built on five key trust service principles:
              </p>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trustCriteria.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="relative rounded-lg bg-[#66666614] border border-[#0B15301F] p-6 sm:p-8"
              >
                <div className="absolute left-0  h-6 w-0.5 shrink-0 bg-[#0FEADB] rounded-tr-2xl rounded-br-2xl" />
                <div className="mb-4 flex items-center gap-3">
                  <h3 className="text-base font-medium text-white sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* SOC 2 Compliance Audit Checklist  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="text-[#FEFEFE]">SOC 2 Compliance Audit Checklist</h2>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {auditChecklist.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#96A5FF29] bg-[#060D1B] p-6 sm:p-8"
              >
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-[15px] font-normal leading-relaxed text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* How ISECURION Can Help with SOC 2 Compliance  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">
                How ISECURION Can Help with SOC 2 Compliance
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Expert guidance to achieve SOC 2 Type I and Type II compliance
                efficiently.
              </p>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {howIsecurionhelpSoc2.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="relative rounded-lg bg-[#66666614] border border-[#0B15301F] p-6 sm:p-8"
              >
                <div className="absolute left-0  h-6 w-0.5 shrink-0 bg-[#0FEADB] rounded-tr-2xl rounded-br-2xl" />
                <div className="mb-4 flex items-center gap-3">
                  <h3 className="text-base font-medium text-white sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        variant="insight"
        // eyebrow="FAQ'S"
        title="Frequently Asked Questions: VAPT, Compliance & Incident Response in the UAE"
        faqs={faqs}
      />

      <InsightCTA
        heading="Start Your SOC 2 Compliance Journey Today"
        paragraph="Achieve SOC 2 Type I or Type II certification with expert guidance and maintain trust with your clients."
        buttons={[
          {
            href: "/services/soc-2-compliance",
            content: (
              <>
                Request a SOC 2 Audit
                <Icon icon="ep:right" width={20} aria-hidden="true" />
              </>
            ),
          },
        ]}
      />
    </div>
  );
}

export default Soc2ComplianceAuditServicesIndia;
