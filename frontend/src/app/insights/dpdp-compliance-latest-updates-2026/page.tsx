"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";

const DPDP_SERVICE = "/services/dpdp-compliance";

const timeline = [
  {
    date: "November 13, 2025",
    title: "DPDP Rules, 2025 Notified",
    text: "The Ministry of Electronics and Information Technology (MeitY) notified the DPDP Rules, operationalising the Act with specific obligations around consent notices, security safeguards (Rule 6), breach reporting (Rule 7), data retention, and Consent Managers. The Data Protection Board was established in law the same day, and the definitions, Board provisions and rule-making powers of the Act came into force. The substantive obligations were scheduled for 18 months later.",
  },
  {
    date: "January 2026",
    title: "MeitY Consults on a Shorter Timeline",
    text: "MeitY held stakeholder discussions in January 2026 on cutting the compliance period from 18 months to 12, and on enforcing certain Significant Data Fiduciary provisions sooner. In the reports we reviewed (October 2026) no notification had changed the commencement dates, so the May 2027 schedule still applies.",
  },
  {
    date: "May 2026",
    title: "Data Protection Board of India Staffing Begins",
    text: "MeitY invited applications for the Chairperson and four Members of the DPBI - the independent body empowered to inquire into data breaches, issue remediation directions, and impose monetary penalties. As of October 2026 reports, no appointments had been announced, and the Union told the Kerala High Court that the Board was yet to be made functional.",
  },
  {
    date: "October 2026",
    title: "Removal of Difficulties Order (S.O. 5458(E))",
    text: "MeitY issued an order under Section 43(1) of the Act adjusting wording in Sections 9(1) and 10(2)(c)(ii). It does not change when those sections commence, so it is a drafting clarification rather than a timeline change.",
  },
  {
    date: "November 13, 2026",
    title: "Consent Manager Provisions Commence",
    text: "Rule 4 (registration and obligations of Consent Managers), Section 6(9) and Section 27(1)(d) came into effect, and the Board's portal began accepting Consent Manager applications. This date does not start the main duties for data fiduciaries. Organisations that rely on consent-based processing should plan for integration with registered Consent Managers as they appear, and we had not found a registered Consent Manager in the reports we reviewed.",
  },
  {
    date: "May 13, 2027",
    title: "Main Compliance Obligations Take Effect",
    text: "This is the date (some sources count 14 May) from which data fiduciaries, Significant Data Fiduciaries (SDFs), and data processors are expected to meet obligations across notice and consent, security safeguards, breach intimation, children's data, DPIAs and audits, and when Board penalties become enforceable. Organisations that begin readiness work only in early 2027 will be working against a compressed and high-risk timeline.",
  },
];

const rule6 = [
  "Encryption of personal data, and masking or pseudonymisation of identifiers",
  "Access controls so only people who need the data can reach it",
  "Logging and monitoring to detect unauthorised access",
  "Backup and recovery so processing can continue after a compromise",
  "Logs retained for at least one year",
  "Processors bound by the same safeguards through contract terms",
];

const rule7: ReactNode[] = [
  "Notify each affected data principal without delay, in plain language",
  "Give the Board an initial intimation without delay",
  <>
    Send the Board a detailed report within{" "}
    <strong className="font-semibold text-white">72 hours</strong> of becoming
    aware, with more time possible on written request
  </>,
  "Keep a documented incident timeline from detection onward",
  "Align with CERT-In's separate 6-hour incident reporting",
];

const whyMatters = [
  {
    title: "From Law to Live Enforcement",
    text: "The Act and Rules are in force and the Board is in place in law. Once it is functional, expect real inquiries, orders, and penalties from May 2027 - not just a statute on paper.",
    icon: "bi:bank",
    iconColor: "text-[#2F6BFF]",
  },
  {
    title: "Consent Becomes a Technical Problem",
    text: "Consent Manager interoperability requirements mean legal teams alone can no longer own DPDP compliance - engineering has to be involved.",
    icon: "fe:sitemap",
    iconColor: "text-[#21C6E8]",
  },
  {
    title: "The Grace Period Is Closing",
    text: "With main obligations scheduled for May 13, 2027, fewer than six months remain to build, test, and correct compliance systems before penalties apply.",
    icon: "bi:hourglass-split",
    iconColor: "text-[#F5B82E]",
  },
];

const scopeItems = [
  [
    "Digital personal data collected",
    "directly from individuals in India, in digital form",
  ],
  [
    "Personal data digitised",
    "from non-digital (offline/paper) sources after collection",
  ],
  [
    "Processing activities conducted within India,",
    "regardless of where the data fiduciary is headquartered",
  ],
  [
    "Processing outside India",
    "where it relates to offering goods or services to individuals in India - a key extraterritorial provision many overseas SaaS and e-commerce companies overlook",
  ],
];

const roles = [
  [
    "Data Fiduciary:",
    "Any entity that determines the purpose and means of processing personal data - the default category for most organisations collecting customer, user, or employee data.",
  ],
  [
    "Data Processor:",
    "An entity processing personal data on behalf of a data fiduciary, such as cloud hosting providers, payroll vendors, or CRM platforms.",
  ],
  [
    "Significant Data Fiduciary (SDF):",
    "A subset of data fiduciaries designated by the government based on data volume, sensitivity, or risk to data principals - subject to enhanced obligations including DPIAs, independent audits, and a mandatory Data Protection Officer.",
  ],
];

const obligationRows = [
  {
    name: "Consent & Notice",
    standard: "Mandatory",
    sdf: "Mandatory, with Consent Manager interoperability",
  },
  {
    name: "Data Protection Officer",
    standard:
      "Not required (a published contact person and grievance process are needed)",
    sdf: "Mandatory, based in India",
  },
  {
    name: "DPIA (Data Protection Impact Assessment)",
    standard: "Not required",
    sdf: "Mandatory, every 12 months",
  },
  {
    name: "Independent Audit",
    standard: "Not required",
    sdf: "Mandatory, every 12 months by an independent data auditor",
  },
  {
    name: "Algorithmic Software Due Diligence",
    standard: "Not required",
    sdf: "Mandatory",
  },
];

const deliverables = [
  {
    title: "Data Inventory & Records of Processing",
    text: "A complete map of what personal data you collect, where it's stored, who accesses it, and why.",
  },
  {
    title: "Privacy Notices & Consent Artefacts",
    text: "Specific, standalone, and readable notices, plus evidence of consent captured, timestamped, and withdrawable.",
  },
  {
    title: "Consent Manager Integration Readiness",
    text: "Technical documentation showing your systems can interoperate with registered Consent Managers now that the Consent Manager provisions have commenced.",
  },
  {
    title: "Retention & Deletion Policy",
    text: "Documented data lifecycle rules with defined retention periods and provable deletion or anonymisation processes.",
  },
  {
    title: "Breach Response & Notification Plan",
    text: "A tested workflow for detecting, assessing, and reporting breaches to affected data principals and the DPBI, including the 72-hour detailed report.",
  },
  {
    title: "Vendor & Data Processor Agreements",
    text: "Data Processing Agreements (DPAs) with every third party that touches personal data on your behalf.",
  },
  {
    title: "DPIA Reports (for SDFs)",
    text: "Data Protection Impact Assessments for high-risk processing activities, required for Significant Data Fiduciaries.",
  },
  {
    title: "Training & Audit Records",
    text: "Evidence of employee awareness training and internal audit findings, tracked and remediated over time.",
  },
];

const helpPhases = [
  {
    title: "DPDP Readiness Assessment",
    text: "Applicability analysis, gap assessment, and a prioritised roadmap benchmarked against the DPDP Act and Rules, 2025.",
  },
  {
    title: "Data Discovery & Mapping",
    text: "Full inventory of personal data flows across systems, vendors, and geographies.",
  },
  {
    title: "Policy & Consent Framework Design",
    text: "Privacy notices, consent architecture, and retention policies aligned to Consent Manager interoperability requirements.",
  },
  {
    title: "Security Safeguards Implementation",
    text: "Encryption, access control, and monitoring measures proportionate to your data volume and risk profile.",
  },
  {
    title: "DPIA & SDF Readiness",
    text: "Impact assessments and audit preparation for organisations approaching or designated as Significant Data Fiduciaries.",
  },
  {
    title: "Continuous Compliance Monitoring",
    text: "Ongoing tracking of DPBI guidance, Rules amendments, and periodic reassessment as enforcement matures.",
  },
];

const roadmap = [
  {
    title: "Readiness Assessment",
    text: "Applicability analysis, data inventory, and a gap assessment benchmarked against DPDP Act and Rules requirements.",
  },
  {
    title: "Policy & Governance Framework",
    text: "Privacy policy development, consent framework design, and retention and deletion policies.",
  },
  {
    title: "Technical & Operational Controls",
    text: "Consent management systems, Consent Manager API compatibility, security controls, and breach response workflows.",
  },
  {
    title: "Training & Awareness",
    text: "Role-based employee training programmes so DPDP obligations are understood beyond the compliance team.",
  },
  {
    title: "Continuous Monitoring & Audit",
    text: "Periodic reassessment, internal audits, and tracking of DPBI guidance and Rules amendments as enforcement matures through 2026 and 2027.",
  },
];

const doThis = [
  {
    icon: "bi:search",
    text: "Complete a data inventory and map every processing activity against DPDP requirements.",
  },
  {
    icon: "fluent:document-edit-24-filled",
    text: "Rewrite consent notices to be specific, standalone, and free of bundled legal jargon.",
  },
  {
    icon: "fluent:person-shield-24-filled",
    text: "Appoint a grievance officer, and a DPO if you qualify as a Significant Data Fiduciary.",
  },
  {
    icon: "bi:plug-fill",
    text: "Test system compatibility with the Consent Manager framework as registered Consent Managers appear.",
  },
  {
    icon: "mdi:history",
    text: "Set up central logging with at least one year of retention (Rule 6) & rehearse a breach playbook that meets the 72-hour Board report.",
  },
];

const avoidThis = [
  {
    icon: "bi:hourglass-split",
    text: "Waiting until the May 2027 deadline to start testing your compliance systems.",
  },
  {
    icon: "mdi:file-cancel",
    text: "Burying consent language inside generic terms and conditions.",
  },
  {
    icon: "bi:globe",
    text: "Assuming offshoring or outsourcing data processing exempts you from the Act.",
  },
  {
    icon: "mdi:human-child",
    text: "Overlooking children's data and parental-consent requirements in your platforms.",
  },
  {
    icon: "mdi:calendar-remove",
    text: "Planning around a shorter or longer timeline. No change to the 13 May 2027 date has been notified, so build to that date.",
  },
];

const challenges = [
  {
    title: "Incomplete Data Visibility",
    text: "Most organisations still lack a single, accurate inventory of where personal data lives across cloud, on-prem, and vendor systems.",
  },
  {
    title: "Legacy Consent Systems",
    text: "Older platforms weren't built for granular, withdrawable consent or Consent Manager interoperability.",
  },
  {
    title: "Sprawling Vendor Ecosystems",
    text: "Every SaaS tool, payroll processor, and analytics vendor is a potential data processor requiring its own DPA.",
  },
  {
    title: "Internal Expertise Gaps",
    text: 'Legal, security, and engineering teams often interpret "compliant" differently without a shared DPDP playbook.',
  },
  {
    title: "Manual Rights Fulfilment",
    text: "Handling access, correction, and erasure requests manually doesn't scale once the Board is actively receiving complaints.",
  },
];

const industries = [
  {
    title: "BFSI & Fintech",
    items: [
      "Encryption and access controls for financial data at rest and in transit",
      "Comprehensive audit trails for regulator review",
      "Vendor risk management across payment processors",
      "Breach notification readiness against tight timelines",
    ],
  },
  {
    title: "Healthcare & Healthtech",
    items: [
      "Strict access controls for sensitive medical records",
      "Consent workflows aligned to clinical processes",
      "Secure storage and transmission of health data",
      "Patient rights and grievance management",
    ],
  },
  {
    title: "SaaS & Technology",
    items: [
      "Privacy-by-design and privacy-by-default architecture",
      "Embedded, API-ready consent management",
      "Cross-border data transfer governance",
      "Alignment with global frameworks like GDPR",
    ],
  },
  {
    title: "E-commerce",
    items: [
      "Transparent notices at the point of collection",
      "Secure payment and order data handling",
      "Self-service rights-management portals",
      "Retention policies for customer data",
    ],
  },
  {
    title: "EdTech Platforms",
    items: [
      "Enhanced protection for children's data",
      "Parental consent mechanisms where applicable",
      "Age-appropriate privacy notices and interfaces",
      "Educational data security controls",
    ],
  },
  {
    title: "Startups & MSMEs",
    items: [
      "Cost-effective, scalable compliance frameworks",
      "Investor due-diligence readiness",
      "Foundations for responsible data practices as you scale",
      "Phased implementation matched to growth stage",
    ],
  },
];

const faqs = [
  {
    question: "What is the latest update on DPDP Act compliance (November 2026)?",
    answer:
      "On November 13, 2026 the Consent Manager provisions commenced: Rule 4, Section 6(9) and Section 27(1)(d) came into effect and the Board's portal began accepting Consent Manager applications. In October 2026 MeitY also issued a Removal of Difficulties Order (S.O. 5458(E)) clarifying wording in Sections 9(1) and 10(2)(c)(ii) without changing commencement dates. The main obligations for data fiduciaries remain scheduled for May 13, 2027.",
  },
  {
    question: "When will the DPDP Act be fully enforced in India?",
    answer:
      "The main compliance obligations - notice and consent, security safeguards, breach intimation, children's data, DPIAs and audits - take effect on May 13, 2027 (some sources count 14 May), which is also when Board penalties become enforceable. MeitY consulted in January 2026 on shortening the timeline, but no notification has changed the commencement dates, so organisations should build to the May 2027 date.",
  },
  {
    question: "Has the Data Protection Board of India been formed and is it functioning?",
    answer:
      "The Board was established in law on November 13, 2025. MeitY invited applications for the Chairperson and four Members in May 2026, but as of October 2026 reports no appointments had been announced, and the Union told the Kerala High Court that the Board was yet to be made functional. Once it is functional, it can inquire into breaches, issue remediation directions and impose monetary penalties.",
  },
  {
    question: "What is the Consent Manager framework and is it live?",
    answer:
      "A Consent Manager is a registered entity that lets data principals give, manage, review and withdraw consent through an interoperable platform. The provisions governing Consent Managers commenced on November 13, 2026 and the Board's portal is accepting applications, but we had not found a registered Consent Manager in the reports we reviewed. Organisations relying on consent-based processing should prepare their systems to integrate as registered Consent Managers appear.",
  },
  {
    question: "What should we do now to be ready for 13 May 2027?",
    answer:
      "Complete a data inventory and map every processing activity, rewrite consent notices to be specific and standalone, appoint a grievance officer (and a DPO if you are a Significant Data Fiduciary), test compatibility with the Consent Manager framework, set up central logging with at least one year of retention, and rehearse a breach playbook that meets the 72-hour Board report. Treat 2026 as a build-and-test year rather than waiting for the deadline.",
  },
  {
    question: "Who needs to comply with the latest DPDP Rules?",
    answer:
      "Any data fiduciary or data processor handling digital personal data of individuals in India, including data digitised from paper sources. The Act also applies to processing outside India where it relates to offering goods or services to individuals in India. Scope is not limited to tech companies - BFSI institutions, hospitals, schools, retailers, HR platforms and government contractors are all covered.",
  },
  {
    question: "What are the penalties under the DPDP Act?",
    answer:
      "The Act introduces graded penalties of up to ₹250 crore per violation, imposed by the Data Protection Board of India. Penalties become enforceable from May 13, 2027, once the main obligations take effect and the Board is functional.",
  },
  {
    question: "What security safeguards does Rule 6 require?",
    answer:
      "Rule 6 requires reasonable security safeguards including encryption, masking or pseudonymisation of personal data, access controls, logging and monitoring to detect unauthorised access, backup and recovery for continuity after a compromise, retention of logs for at least one year, and contract terms that bind data processors to the same safeguards.",
  },
  {
    question: "What is the breach notification timeline under Rule 7?",
    answer:
      "Each affected data principal must be notified without delay in plain language, and the Board must receive an initial intimation without delay, followed by a detailed report within 72 hours of becoming aware of the breach (more time may be allowed on written request). This runs alongside CERT-In's separate 6-hour incident reporting requirement, so both clocks need to be built into your incident response.",
  },
  {
    question: "What deliverables are required to demonstrate DPDP compliance?",
    answer:
      "Core deliverables include a data inventory and records of processing, privacy notices and consent artefacts, Consent Manager integration readiness documentation, a retention and deletion policy, a tested breach response and notification plan, vendor and data processor agreements, DPIA reports for Significant Data Fiduciaries, and training and audit records.",
  },
  {
    question: "How is a Significant Data Fiduciary determined, and what extra duties apply?",
    answer:
      "The government designates Significant Data Fiduciaries based on factors such as the volume and sensitivity of personal data processed and the risk to data principals. SDFs must appoint a Data Protection Officer based in India, conduct a DPIA and an independent audit every 12 months, carry out due diligence on algorithmic software, and may face additional cross-border transfer restrictions that the government notifies.",
  },
  {
    question: "Does DPDP allow cross-border data transfers?",
    answer:
      "Yes. The DPDP Act generally permits transfers of personal data outside India, except to countries or territories the government restricts by notification. Significant Data Fiduciaries may face additional restrictions on specified data, and sector regulators such as RBI may impose stricter localisation requirements, so transfers should be mapped and governed as part of your compliance programme.",
  },
  {
    question: "How can ISECURION help with DPDP compliance readiness, and where?",
    answer:
      "ISECURION runs readiness assessments, data discovery, policy and consent framework design, security safeguards implementation, DPIA and SDF readiness, and continuous compliance monitoring. We have offices in Bengaluru (headquarters), Mumbai, Noida, Kolkata and Ahmedabad, and serve every other major Indian city through remote assessments combined with on-site audits.",
  },
];

const sectionClass = "mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8";
const h2Class =
  "max-w-[880px] text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]";
const leadClass =
  "mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]";
const linkClass = "text-[#2F7BFF] underline underline-offset-2 hover:text-[#6EA2FF]";

function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050B16] text-white">
      {/* HERO */}
      <section className="relative bg-[#071120]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#12467A]/20 blur-[100px]"
        />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
          <InsightBreadcrumb currentPage="DPDP Compliance Latest Updates 2026" />
          <h1 className="mt-8 text-[28px] font-semibold leading-[1.3] text-white sm:text-[36px] 2xl:text-[42px]">
            DPDP Compliance Latest Updates 2026: Scope, Deliverables & How
            ISECURION Helps
          </h1>
          <p className="mt-5 max-w-[880px] text-[13px] leading-[1.8] text-[#C1CBDA] sm:text-[15px] 2xl:text-[18px]">
            Tracking the Digital Personal Data Protection Act&apos;s move from
            legislation to active enforcement - what changed, what it means for
            your organisation, and the exact deliverables you need to be
            compliant.
          </p>
        </div>
      </section>

      <div className="bg-[#060D1B]">
        {/* WHERE DPDP STANDS */}
        <section className={sectionClass}>
          <h2 className={h2Class}>Where DPDP Compliance Stands in 2026</h2>
          <div className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            <p>
              The{" "}
              <strong className="font-semibold text-white">
                Digital Personal Data Protection Act (DPDP Act), 2023
              </strong>{" "}
              has moved well past its early &quot;wait and watch&quot; phase.
              With the{" "}
              <strong className="font-semibold text-white">
                DPDP Rules, 2025
              </strong>{" "}
              notified on November 13, 2025, and the{" "}
              <strong className="font-semibold text-white">
                Data Protection Board of India (DPBI)
              </strong>{" "}
              established in law but still to be made functional, the months
              before May 2027 are when organisations must convert policy intent
              into operating reality. This is no longer a distant compliance
              obligation - it is a live regulatory framework with a defined
              enforcement timeline, real penalties of up to{" "}
              <strong className="font-semibold text-white">₹250 crore</strong>{" "}
              per violation, and a named authority responsible for investigating
              breaches.
            </p>
            <p>
              This insight page is a running reference on the{" "}
              <strong className="font-semibold text-white">
                latest DPDP compliance updates,
              </strong>{" "}
              what each development means in practice, the exact{" "}
              <strong className="font-semibold text-white">scope</strong> of what
              the Act covers, the{" "}
              <strong className="font-semibold text-white">deliverables</strong>{" "}
              your organisation needs to demonstrate compliance, and how{" "}
              <strong className="font-semibold text-white">ISECURION</strong>{" "}
              supports Indian businesses through readiness assessments, policy
              development, consent architecture, and audit preparation. For our
              complete service offering, visit our dedicated{" "}
              <Link href={DPDP_SERVICE} className={linkClass}>
                DPDP Compliance service page.
              </Link>
            </p>
            <p>
              What makes 2026 different from the previous two years of &quot;wait
              and see&quot; is sequencing. Earlier, organisations could reasonably
              argue that key details - how Consent Managers would work, who would
              sit on the Board, what audit evidence regulators would actually
              expect - were still undefined. That ambiguity is closing fast. Each
              update below removes one more excuse for delay, and each one adds a
              specific, dated obligation that a compliance programme needs to
              account for.
            </p>
          </div>
        </section>

        {/* TIMELINE */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Latest DPDP Compliance Updates <br className="hidden sm:block" />
            (2025-2027)
          </h2>
          <p className={leadClass}>
            Six milestones define the current DPDP compliance timeline. Each one
            changes what &quot;compliant&quot; actually requires of a data
            fiduciary.
          </p>
          <ol className="mt-10 space-y-10">
            {timeline.map((item) => (
              <li key={item.title} className="relative pl-6">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-full w-[3px] rounded-full bg-[#1F6BFF]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-[6px] top-[5px] h-[15px] w-[15px] rounded-full border-[3px] border-[#1F6BFF] bg-white"
                />
                <h3 className="text-[15px] font-semibold text-white sm:text-[18px] 2xl:text-[20px]">
                  {item.date} - {item.title}
                </h3>
                <p className="mt-2 max-w-[1120px] text-[12px] leading-[1.7] text-[#C2C9D6] sm:text-[14px] 2xl:text-[16px]">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* RULE 6 & 7 */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Rule 6 and Rule 7 in Plain Terms: Security Safeguards and Breach
            Reporting
          </h2>
          <p className={leadClass}>
            The DPDP Rules turned two broad Act requirements into specific,
            testable duties. Both start with the main obligations on May 13,
            2027, but the controls behind them take months to build.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              { title: "Rule 6 - Reasonable Security Safeguards", items: rule6 },
              { title: "Rule 7 - Personal Data Breach Intimation", items: rule7 },
            ].map((card) => (
              <article
                key={card.title}
                className="rounded-[8px] border border-[#1A2534] bg-[#0D1522] p-5 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-px w-[35px] shrink-0 bg-[#0FEADB]"
                  />
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0FEADB] sm:text-[13px]">
                    {card.title}
                  </h3>
                </div>
                <ul className="mt-6 space-y-3">
                  {card.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-[12px] font-medium leading-[1.7] text-[#D7DCE5] sm:text-[14px] 2xl:text-[15px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-white"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-10 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            See how ISECURION maps each measure to technical controls and testing
            in the{" "}
            <Link href={`${DPDP_SERVICE}#security-controls`} className={linkClass}>
              DPDP security controls table
            </Link>
            , or review the{" "}
            <Link href={DPDP_SERVICE} className={linkClass}>
              current status on our service page
            </Link>
            . Breach playbooks are built with our{" "}
            <Link
              href="/services/managed-security-services"
              className={linkClass}
            >
              incident response team
            </Link>
            , and the controls are tested through{" "}
            <Link
              href="/services/vulnerability-assessment-penetration-testing"
              className={linkClass}
            >
              VAPT.
            </Link>
          </p>
        </section>

        {/* WHY IT MATTERS */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Why These DPDP Updates Matter for Your Organisation
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {whyMatters.map((card) => (
              <article
                key={card.title}
                className="rounded-[8px] bg-[#0E1522] py-6 pr-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="border-l-[3px] border-[#0FEADB] pl-6 text-[14px] font-medium leading-[1.5] text-white sm:text-[17px]">
                    {card.title}
                  </h3>
                  <Icon
                    icon={card.icon}
                    aria-hidden="true"
                    className={`shrink-0 text-[24px] ${card.iconColor}`}
                  />
                </div>
                <p className="mt-4 pl-6 text-[12px] leading-[1.75] text-[#C2C7D0] sm:text-[14px]">
                  {card.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* SCOPE */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Scope of DPDP Compliance: What the Act Actually Covers
          </h2>
          <p className={leadClass}>
            One of the most common gaps we see at ISECURION is organisations
            underestimating how broadly the DPDP Act applies.{" "}
            <strong className="font-semibold text-white">
              The scope of DPDP compliance
            </strong>{" "}
            extends to:
          </p>
          <ul className="mt-6 space-y-5">
            {scopeItems.map(([lead, rest]) => (
              <li
                key={lead}
                className="flex gap-3 text-[12px] font-medium leading-[1.7] text-[#C2C9D6] sm:text-[14px] 2xl:text-[15px]"
              >
                <span
                  aria-hidden="true"
                  className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-white"
                />
                <p>
                  <strong className="font-semibold text-white">{lead}</strong>{" "}
                  {rest}
                </p>
              </li>
            ))}
          </ul>

          <h3 className="mt-14 text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[32px] 2xl:text-[38px]">
            Who Falls Within Scope
          </h3>
          <div className="mt-6 space-y-5">
            {roles.map(([role, text]) => (
              <p
                key={role}
                className="text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[14px] 2xl:text-[15px]"
              >
                <strong className="font-semibold text-white">{role}</strong>{" "}
                {text}
              </p>
            ))}
          </div>
          <p className="mt-10 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Importantly, scope is not limited to &quot;tech companies.&quot; Any
            BFSI institution, hospital, school, retailer, HR platform, or
            government contractor that processes digital personal data of Indian
            residents sits inside this compliance perimeter - a point that
            becomes especially relevant as DPBI enforcement activity ramps up
            through 2026 and into 2027.
          </p>

          {/* Obligations: mobile cards */}
          <div className="mt-8 space-y-3 lg:hidden">
            {obligationRows.map((row) => (
              <article
                key={row.name}
                className="rounded-md border border-[#172333] bg-[#090B21] p-4"
              >
                <h4 className="text-[14px] font-semibold leading-[1.4] text-white">
                  {row.name}
                </h4>
                <div className="mt-3 space-y-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AEB8D0]">
                      Standard Data Fiduciary
                    </p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-[#C2C9D6]">
                      {row.standard}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AEB8D0]">
                      Significant Data Fiduciary (SDF)
                    </p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-[#C2C9D6]">
                      {row.sdf}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Obligations: desktop table */}
          <div className="mt-8 hidden overflow-x-auto border border-[#2A3550] lg:block">
            <table className="w-full min-w-[690px] border-collapse text-left">
              <thead className="bg-[#7B6CF0] text-[#0B0E1F]">
                <tr>
                  <th className="w-[29%] border-r border-[#2A3550] px-3 py-3 text-[14px] font-semibold 2xl:text-[16px]">
                    Obligation
                  </th>
                  <th className="w-[34%] border-r border-[#2A3550] px-3 py-3 text-[14px] font-semibold 2xl:text-[16px]">
                    Standard Data Fiduciary
                  </th>
                  <th className="w-[37%] px-3 py-3 text-[14px] font-semibold 2xl:text-[16px]">
                    Significant Data Fiduciary (SDF)
                  </th>
                </tr>
              </thead>
              <tbody className="bg-[#090B21]">
                {obligationRows.map((row) => (
                  <tr key={row.name} className="align-top">
                    <th className="border-r border-[#2A3550] px-3 py-2.5 text-[14px] font-semibold leading-[1.7] text-[#D7DCE5] 2xl:text-[16px]">
                      {row.name}
                    </th>
                    <td className="border-r border-[#2A3550] px-3 py-2.5 text-[14px] leading-[1.7] text-[#C2C9D6] 2xl:text-[16px]">
                      {row.standard}
                    </td>
                    <td className="px-3 py-2.5 text-[14px] leading-[1.7] text-[#C2C9D6] 2xl:text-[16px]">
                      {row.sdf}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-10 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            This distinction matters more now than at any earlier point - once
            the Board is functional, SDF designation carries the realistic
            prospect of an actual audit, not just a theoretical obligation. SDFs
            may also face additional cross-border transfer restrictions that the
            government notifies.
          </p>
        </section>

        {/* HOW THIS DIFFERS */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            How This Differs From India&apos;s Earlier Data Protection Approach
          </h2>
          <div className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            <p>
              Before the DPDP Act, India&apos;s primary data protection framework
              was the{" "}
              <strong className="font-semibold text-white">IT Act, 2000</strong>{" "}
              and the{" "}
              <strong className="font-semibold text-white">
                SPDI Rules, 2011
              </strong>
              , which applied narrowly to &quot;sensitive personal data&quot; and
              offered limited enforcement teeth. Complaints were handled through
              general adjudication mechanisms rather than a dedicated regulator,
              and penalties were comparatively modest and rarely enforced at
              scale.
            </p>
            <p>
              The DPDP Act changes this in three structural ways that are
              becoming visible only now, as 2026 developments unfold. First, it
              covers{" "}
              <strong className="font-semibold text-white">
                all digital personal data
              </strong>
              , not just a narrow &quot;sensitive&quot; category. Second, it
              creates a{" "}
              <strong className="font-semibold text-white">
                dedicated enforcement body
              </strong>{" "}
              - the Data Protection Board of India - with the power to
              investigate and penalise, rather than relying on courts or sector
              regulators. Third, it introduces{" "}
              <strong className="font-semibold text-white">
                graded, substantial penalties
              </strong>{" "}
              of up to ₹250 crore per violation, a figure designed to make
              non-compliance a board-level risk rather than a line item.
              Organisations that treated the SPDI Rules as a low-priority
              checkbox exercise should not make the same assumption about the
              DPDP Act - the compliance bar, the enforcement mechanism, and the
              financial exposure have all changed materially.
            </p>
          </div>
        </section>

        {/* DELIVERABLES */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Deliverables Required to Demonstrate DPDP Compliance
          </h2>
          <p className={leadClass}>
            Regulators and auditors don&apos;t assess intentions - they assess
            documented evidence. These are the core deliverables every data
            fiduciary should be able to produce on request.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {deliverables.map((item) => (
              <article
                key={item.title}
                className="rounded-[16px] border border-[#1B2940] bg-[#070D1A] p-6 sm:p-[30px]"
              >
                <h3 className="text-[15px] font-bold tracking-[-0.01em] text-white sm:text-[18px]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[12px] leading-[1.75] text-[#9AA6CB] sm:text-[15px]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* HOW ISECURION HELPS */}
        <section className={sectionClass}>
          <h2 className={h2Class}>How ISECURION Helps With DPDP Compliance</h2>
          <p className={leadClass}>
            ISECURION works with startups, enterprises, BFSI institutions,
            healthcare providers, SaaS platforms, and e-commerce businesses to
            convert DPDP obligations into a practical, auditable compliance
            programme. Our approach is built around the same milestones shaping
            the current regulatory timeline:
          </p>
          <ol className="relative mt-14">
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[18px] top-0 w-px bg-[#2A3A4A] md:left-1/2"
            />
            {helpPhases.map((phase, index) => {
              const left = index % 2 === 0;
              const num = String(index + 1).padStart(2, "0");
              return (
                <li
                  key={phase.title}
                  className="relative grid pb-12 pl-14 last:pb-0 md:grid-cols-2 md:pl-0"
                >
                  <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center border border-[#1F8F84] bg-[#060D1B] text-[11px] text-[#0FEADB] md:left-1/2 md:-translate-x-1/2">
                    {num}
                  </span>
                  <div
                    className={
                      left
                        ? "md:pr-14 md:text-right"
                        : "md:col-start-2 md:pl-10"
                    }
                  >
                    <p className="text-[12px] tracking-[0.2em] text-[#0FEADB] sm:text-[15px]">
                      Phase {num}
                    </p>
                    <h3 className="mt-2 text-[17px] font-medium text-white sm:text-[22px]">
                      {phase.title}
                    </h3>
                    <p className="mt-2 text-[12px] leading-[1.75] text-[#C2C9D6] sm:text-[15px]">
                      {phase.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-16 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Every engagement is scoped around your actual data footprint, not a
            generic template - because a five-person startup and a Significant
            Data Fiduciary handling millions of records need very different
            compliance programmes. For the full breakdown of engagement models,
            timelines, and pricing approach, visit our{" "}
            <Link
              href={DPDP_SERVICE}
              className={`${linkClass} font-semibold`}
            >
              DPDP Compliance service page.
            </Link>
          </p>
        </section>

        {/* 5-PHASE ROADMAP */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            ISECURION&apos;s 5-Phase DPDP Compliance Roadmap
          </h2>
          <p className={leadClass}>
            Rather than a single audit event, DPDP readiness is best approached
            as a structured programme. Here&apos;s how we sequence it for clients
            preparing ahead of the May 13, 2027 deadline.
          </p>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {roadmap.map((step, index) => (
              <li key={step.title} className="flex flex-col">
                <div className="flex items-center gap-5">
                  <span className="text-[16px] font-semibold tracking-[0.2em] text-[#2F7BFF]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {index < roadmap.length - 1 && (
                    <Icon
                      icon="mdi:arrow-right"
                      aria-hidden="true"
                      className="text-[22px] text-[#9AA6B8]"
                    />
                  )}
                </div>
                <h3 className="mt-6 max-w-[200px] text-[15px] font-medium leading-[1.6] text-white sm:text-[16px]">
                  {step.title}
                </h3>
                <p className="mt-3 flex-1 text-[12px] leading-[1.8] text-[#C2C9D6] sm:text-[13px]">
                  {step.text}
                </p>
                <span className="mt-6 inline-flex w-fit rounded-[4px] border border-[#2A3550] bg-[#141B2A] px-4 py-1 text-[12px] text-white sm:text-[13px]">
                  Phase {index + 1}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* ACTION PLAN */}
        <section className={sectionClass}>
          <h2 className={h2Class}>2026 DPDP Action Plan: What to Do Now</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-6">
            {[
              {
                heading: "Do This",
                headingIcon: "bi:check-circle-fill",
                color: "text-[#2DB87A]",
                bg: "bg-[#0C1F24]",
                items: doThis,
              },
              {
                heading: "Avoid This",
                headingIcon: "bi:x-circle",
                color: "text-[#F0384A]",
                bg: "bg-[#1C1222]",
                items: avoidThis,
              },
            ].map((col) => (
              <div key={col.heading}>
                <h3
                  className={`flex items-center gap-2 text-[18px] font-semibold sm:text-[21px] ${col.color}`}
                >
                  <Icon icon={col.headingIcon} aria-hidden="true" />
                  {col.heading}
                </h3>
                <ul className="mt-5 space-y-4">
                  {col.items.map((item) => (
                    <li
                      key={item.text}
                      className={`flex min-h-[80px] items-center gap-6 rounded-[4px] px-6 py-4 ${col.bg}`}
                    >
                      <Icon
                        icon={item.icon}
                        aria-hidden="true"
                        className={`shrink-0 text-[26px] ${col.color}`}
                      />
                      <span className="text-[12px] leading-[1.7] text-[#D7DCE5] sm:text-[15px]">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CHALLENGES */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            Common DPDP Compliance Challenges We See in 2026
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {challenges.map((card) => (
              <article
                key={card.title}
                className="rounded-[8px] bg-[#0E1522] py-6 pr-6"
              >
                <h3 className="border-l-[3px] border-[#0FEADB] pl-6 text-[14px] font-medium leading-[1.5] text-white sm:text-[17px]">
                  {card.title}
                </h3>
                <p className="mt-4 pl-6 text-[12px] leading-[1.75] text-[#C2C7D0] sm:text-[14px]">
                  {card.text}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-12 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            ISECURION&apos;s structured approach addresses each of these gaps
            with practical frameworks rather than generic templates - details are
            available on our{" "}
            <Link href={DPDP_SERVICE} className={linkClass}>
              DPDP Compliance service page.
            </Link>
          </p>
        </section>

        {/* INDUSTRY RELEVANCE */}
        <section className={sectionClass}>
          <h2 className={h2Class}>Industry Relevance: Who Feels This First</h2>
          <p className={leadClass}>
            The DPDP Act applies horizontally across sectors, but some industries
            face nearer-term exposure given the sensitivity or volume of data
            they process.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <article
                key={industry.title}
                className="rounded-[8px] border border-[#1A2534] bg-[#0D1522] p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-px w-[35px] shrink-0 bg-[#168A88]"
                  />
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0FEADB] sm:text-[13px]">
                    {industry.title}
                  </h3>
                </div>
                <ul className="mt-6 space-y-4">
                  {industry.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#C2C7D0] sm:text-[14px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[3px] flex size-[15px] shrink-0 items-center justify-center rounded-full bg-[#A4C75F] text-[10px] font-bold leading-none text-[#0D1522]"
                      >
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-12 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Regardless of sector, the common thread is the same: organisations
            that treat 2026 as a build-and-test year will meet 2027 enforcement
            with confidence rather than a scramble.
          </p>
        </section>

        {/* CTA BOX */}
        <section className={sectionClass}>
          <div className="rounded-[10px] bg-[#1A1F29] px-5 py-10 text-center sm:px-12 sm:py-14">
            <h2 className="text-[20px] font-medium text-white sm:text-[32px]">
              Get Ahead of DPDP Enforcement With ISECURION
            </h2>
            <p className="mx-auto mt-6 max-w-[1020px] text-[13px] leading-[1.9] text-[#D1D1D1] sm:text-[16px]">
              Consent Manager provisions commenced on November 13, 2026, the Data
              Protection Board is still being made functional, and the main
              compliance obligations are scheduled for May 13, 2027. The distance
              between &quot;aware of DPDP&quot; and &quot;audit-ready for
              DPDP&quot; is closing fast - and closing it early is far cheaper
              than closing it under regulatory pressure.
            </p>
            <p className="mx-auto mt-8 max-w-[1020px] text-[13px] leading-[1.9] text-[#D1D1D1] sm:text-[16px]">
              <strong className="font-semibold text-white">
                ISECURION&apos;s
              </strong>{" "}
              DPDP compliance consulting services help organisations across
              Bengaluru, Mumbai, Delhi NCR (Noida, Gurugram), Pune, Hyderabad,
              Chennai, Kolkata, Ahmedabad and every other major Indian city build
              practical, scalable, and audit-ready data protection programmes.
            </p>
            <Link
              href={DPDP_SERVICE}
              className="mt-10 inline-flex items-center gap-2 rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-6 py-3.5 text-[13px] font-medium text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[15px]"
            >
              <Icon icon="bi:lock-fill" aria-hidden="true" className="text-[#E9B949]" />
              Explore Our DPDP Compliance Services
            </Link>
          </div>
        </section>

        {/* LOCATIONS */}
        <section className={sectionClass}>
          <h2 className={h2Class}>
            DPDP Compliance Support in Bengaluru, Mumbai, Delhi NCR, Kolkata,
            Pune, Ahmedabad & Across India
          </h2>
          <p className={leadClass}>
            ISECURION has offices in Bengaluru (headquarters), Mumbai, Noida,
            Kolkata and Ahmedabad, and serves every other major city through
            remote assessments combined with on-site audits. The DPDP timeline is
            the same everywhere, but the risk profile differs by city and sector
            - from SaaS and global capability centres in Bengaluru to banks and
            fintech in Mumbai, IT services and e-commerce in Delhi NCR, and
            healthcare, manufacturing and BFSI in Kolkata and Ahmedabad.
          </p>
        </section>

        {/* FAQ */}
        <section className={`${sectionClass} pb-16 sm:pb-24`}>
          <h2 className={h2Class}>
            Frequently Asked Questions:
            <br />
            DPDP Compliance Updates
          </h2>
          <div className="mt-10 space-y-[22px]">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-[6px] border border-[#17252E] bg-[#070D1A]"
              >
                <summary className="flex min-h-[76px] cursor-pointer list-none items-stretch justify-between text-[12px] font-medium text-[#E4E9F1] marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 flex-1 items-center px-4 py-3 text-[13px] font-medium sm:px-6 sm:text-[17px] 2xl:text-[18px]">
                    {faq.question}
                  </span>
                  <span className="flex w-12 shrink-0 items-center justify-center bg-[#191F2A] text-[24px] font-light text-[#D8DBE1] sm:w-[88px]">
                    <span className="text-[28px] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="border-t border-[#17252E] px-4 py-4 text-[13px] leading-[1.7] text-[#AAB5C5] sm:px-6 sm:text-[14px] 2xl:text-[16px]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Page;
