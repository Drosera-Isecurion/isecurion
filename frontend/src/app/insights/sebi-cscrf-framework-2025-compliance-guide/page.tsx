import React from "react";
import backgroundimage from "../../../assets/insights/vaptservicesindia/backgroundimage.svg";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import { Icon } from "@iconify/react";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";

const whatIsSebi = [
  {
    title: "Identify",
    icon: "akar-icons:search",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    span: "lg:col-span-3",
    description:
      "IT asset inventory, data classification, supply chain risk, and governance policy.",
  },
  {
    title: "Protect",
    icon: "bi:shield-check",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    span: "lg:col-span-3",
    description:
      "MFA, encryption, VAPT, patch management, and access control implementation.",
  },
  {
    title: "Detect",
    icon: "ant-design:eye-outlined",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    span: "lg:col-span-2",
    description:
      "24x7 SOC monitoring, SIEM, and 2-year security log retention.",
  },
  {
    title: "Respond",
    icon: "charm:lightning-bolt",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    span: "lg:col-span-2",
    description:
      "Incident response plan, SEBI breach notification, and annual drill evidence.",
  },
  {
    title: "Recover",
    icon: "bx:reset",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    span: "lg:col-span-2",
    description: "BCP, DRP, annual DR drills, and tested RTO/RPO targets.",
  },
];
const sebiEntities = [
  {
    title: "Stock Exchanges",
    icon: "lucide:building-2",
    iconColor: "text-[#1F6BFF]",
    description:
      "NSE, BSE and all SEBI recognized stock exchanges - highest tier (Qualified REs) with most stringent requirements.",
  },
  {
    title: "Clearing Corporations",
    icon: "lucide:landmark",
    iconColor: "text-[#2E9E6B]",
    description:
      "NSCCL, ICCL and all clearing entities - Market Infrastructure Institutions with enhanced compliance obligations.",
  },
  {
    title: "Depositories",
    icon: "lucide:vault",
    iconColor: "text-[#12D6F6]",
    description:
      "CDSL, NSDL and all depository participants managing demat accounts across India.",
  },
  {
    title: "Stock Brokers",
    icon: "lucide:chart-line",
    iconColor: "text-[#F5B400]",
    description:
      "All trading members and sub-brokers operating on SEBI recognized exchanges.",
  },
  {
    title: "Asset Management Companies",
    icon: "lucide:chart-pie",
    iconColor: "text-[#E5484D]",
    description:
      "AMCs managing mutual fund schemes and investor folios - covering trading, NAV, and investor data systems.",
  },
  {
    title: "Portfolio Managers & IAs",
    icon: "lucide:contact",
    iconColor: "text-[#8B95A7]",
    description:
      "SEBI registered PMS providers and investment advisers managing client portfolios and recommendations.",
  },
  {
    title: "RTAs & KRAs",
    icon: "lucide:file-user",
    iconColor: "text-[#1F6BFF]",
    description:
      "Registrar and Transfer Agents processing mutual fund transactions and KYC Registration Agencies managing investor KYC records.",
  },
  {
    title: "Research Analysts & Others",
    icon: "lucide:clipboard-list",
    iconColor: "text-[#2E9E6B]",
    description:
      "Research analysts, AIFs, venture capital funds, merchant bankers, and underwriters with SEBI registration.",
  },
];
const cscrfPillars = [
  {
    number: 1,
    title: "Identify - Know Your Assets and Risks",
    color: "#0D6EFD",
    description:
      "Comprehensive IT asset inventory (hardware, software, cloud, third-party), data classification policy, annual risk assessment, supply chain vendor risk register, and board-approved cybersecurity governance policy.",
  },
  {
    number: 2,
    title: "Protect - Implement Security Controls",
    color: "#198754",
    description:
      "MFA on all critical systems and privileged accounts, data encryption at rest and in transit, network segmentation, patch management, annual VAPT, security awareness training, and change management procedures.",
  },
  {
    number: 3,
    title: "Detect - Monitor Threats in Real Time",
    color: "#0DCAF0",
    description:
      "24x7 SOC monitoring or equivalent managed service, SIEM deployment with relevant use cases, security event log retention for minimum 2 years, anomaly detection rules, and defined alert escalation procedures.",
  },
  {
    number: 4,
    title: "Respond - Act During an Incident",
    color: "#FFC107",
    description:
      "Documented Incident Response Plan (IRP) with defined roles, SEBI breach notification procedures and timelines, annual tabletop exercises or simulation drills, and post-incident review processes.",
  },
  {
    number: 5,
    title: "Recover - Restore Operations After an Incident",
    color: "#DC3545",
    description:
      "Documented BCP and DRP, annual DR drills with results including actual vs target RTO/RPO, backup integrity testing, and alternate site or cloud failover capability where applicable. Untested recovery plans with no drill evidence do not satisfy CSCRF requirements.",
  },
];
const roadMap = [
  {
    phase: "Phase 01",
    heading: " Gap Assessment",
    description:
      "Assess current cybersecurity posture against all five CSCRF pillars. Identify control gaps, missing documentation, and evidence shortfalls before the formal audit begins.",
  },
  {
    phase: "Phase 02",
    heading: "Policy & Governance",
    description:
      "Develop or update board-approved cybersecurity policy, data classification framework, vendor risk register, and access management procedures aligned to SEBI requirements.",
  },
  {
    phase: "Phase 03",
    heading: "Technical Controls & VAPT",
    description:
      "Implement MFA, encryption, log management, and SIEM use cases. Conduct annual VAPT across trading platforms, web applications, APIs, and network infrastructure. Remediate critical and high findings.",
  },
  {
    phase: "Phase 04",
    heading: "IR & DR Testing",
    description:
      "Conduct incident response tabletop exercises and DR drills. Document actual RTO/RPO achieved. Update IRP and DRP based on test outcomes. Ensure SEBI notification procedures are operationally ready.",
  },
  {
    phase: "Phase 05",
    heading: "Annual CSCRF Audit & SEBI Submission",
    description:
      "Engage CERT-In empanelled auditor for the formal annual CSCRF audit. Compile complete evidence pack, obtain audit report, and submit to SEBI within the prescribed deadline.",
  },
];
const cscrfAuditEvidence = [
  {
    title: "Cybersecurity Governance Review",
    description:
      "Board-approved cybersecurity policy, IT security SOPs, asset inventory, risk assessment, and security awareness training records. Policies that exist on paper but are not implemented will not satisfy the auditor.",
  },
  {
    title: "Annual VAPT Results",
    description:
      "VAPT report covering trading platforms, web portals, mobile apps, APIs, and network infrastructure. Unresolved critical or high vulnerabilities from the previous cycle are a direct red flag.",
  },
  {
    title: "Access Controls & MFA",
    description:
      "MFA implementation on all critical systems - trading platforms, back-office, email, VPN, and cloud services. Access logs, privileged account inventories, and quarterly access review records.",
  },
  {
    title: "SOC Monitoring & Log Retention",
    description:
      "Evidence of 24×7 SOC monitoring, SIEM deployment with meaningful alert use cases, and 2-year security event log retention in tamper-evident format. The auditor assesses whether alerts are being generated and escalated - not just whether the SIEM is installed.",
  },
  {
    title: "Incident Response & DR Testing",
    description:
      "Documented IRP, evidence of last tabletop exercise or drill, and DR test results including achieved vs target RTO/RPO. Untested plans with no drill evidence do not satisfy CSCRF requirements.",
  },
  {
    title: "Third-Party Vendor Assessment",
    description:
      "Vendor list, security requirements in vendor contracts, security questionnaires or assessments conducted on critical third-party providers, and cloud service agreements with relevant security clauses.",
  },
  {
    title: "Encryption Implementation",
    description:
      "Encryption of investor data at rest in databases, backup tapes, and cloud storage. Encryption in transit for all external-facing systems. Backup encryption is a particularly common gap.",
  },
  {
    title: "Patch Management Records",
    description:
      "Evidence of a functioning patch management process - not just a policy. The auditor will look for patch deployment logs covering critical and high-severity vulnerability patches within defined timelines.",
  },
];
export const comparisonColumns = [
  { key: "aspect", label: "Aspect" },
  { key: "cscrf", label: "SEBI CSCRF" },
  { key: "iso", label: "ISO 27001" },
  { key: "certin", label: "CERT-In Guidelines" },
] as const;

export const comparisonRows = [
  {
    aspect: "Mandatory?",
    cscrf: "✅ Yes - all SEBI entities",
    iso: "❌ Voluntary",
    certin: "✅ Yes - incident reporting, empanelment",
  },
  {
    aspect: "Audit Frequency",
    cscrf: "Annual",
    iso: "3-year cycle + annual surveillance",
    certin: "As triggered (incidents, empanelment)",
  },
  {
    aspect: "Auditor Requirement",
    cscrf: "CERT-In empanelled only",
    iso: "Accredited certification body",
    certin: "CERT-In empanelled",
  },
  {
    aspect: "VAPT Required",
    cscrf: "✅ Annual mandatory",
    iso: "Recommended, not mandated",
    certin: "✅ Required for empanelled entities",
  },
  {
    aspect: "Log Retention",
    cscrf: "2 years minimum",
    iso: "Not specified (risk-based)",
    certin: "180 days minimum (2022 directions)",
  },
  {
    aspect: "Scope",
    cscrf: "SEBI-specific systems and data",
    iso: "Organization-wide ISMS",
    certin: "All digital infrastructure in India",
  },
];

export const commonGaps = [
  {
    title: "MFA Not on All Critical Systems",
    icon: "bi:key",
    color: "text-[#EF4444]",
    description:
      "MFA is implemented on the primary trading login but left missing on back-office systems, admin panels, cloud consoles, and email. CSCRF requires MFA across all critical and privileged access points.",
  },
  {
    title: "Log Retention Below 2 Years",
    icon: "bi:database-x",
    color: "text-[#FACC15]",
    description:
      "One of the most common and easily avoidable gaps. Entities retain logs for 90 or 180 days due to storage cost concerns, or without a tamper-evident mechanism. SEBI mandates 2-year minimum.",
  },
  {
    title: "Vendor Risk Not Formally Assessed",
    icon: "bi:diagram-3",
    color: "text-[#3B82F6]",
    description:
      "Cloud providers and third-party vendors touching investor data are within CSCRF scope. Most entities lack formal vendor security questionnaires, security clauses in contracts, or evidence of third-party assessments.",
  },
  {
    title: "IRP Exists on Paper Only",
    icon: "bi:file-earmark-x",
    color: "text-[#22D3EE]",
    description:
      "SEBI CSCRF requires a tested Incident Response Plan - not just a documented one. Many entities have a plan drafted years ago with no associated drill evidence or SEBI notification procedure test.",
  },
  {
    title: "SIEM Deployed But Not Configured",
    icon: "bi:eye-slash",
    color: "text-[#9CA3AF]",
    description:
      "Some entities have deployed a SIEM but have not configured meaningful use cases. Auditors assess whether alerts are being generated, triaged, and escalated - not just whether the tool is installed.",
  },
  {
    title: "Open VAPT Findings at Audit Time",
    icon: "bi:bug",
    color: "text-[#EF4444]",
    description:
      "Annual VAPT is mandatory. Some entities conduct VAPT but fail to remediate critical or high-severity findings before the CSCRF audit. An audit submitted with open critical vulnerabilities creates direct regulatory exposure.",
  },
];

const howtoChooseCertin = [
  {
    title: "Verify Active CERT-In Empanelment",
    description:
      "CERT-In maintains a public list of empanelled organizations. Confirm the auditor is actively empanelled before engagement - audits by non-empanelled parties are not accepted by SEBI.",
  },
  {
    title: "Confirm SEBI Sector Experience",
    description:
      "CSCRF has SEBI-specific requirements - trading system security, SEBI breach notification timelines - that a general-purpose auditor may not know. Ask for references from other SEBI regulated entities they have audited.",
  },
  {
    title: "Look for In-House VAPT Capability",
    description:
      "Annual VAPT is a CSCRF requirement. An auditor that conducts VAPT in-house gives you an integrated and efficient audit process - findings directly inform the CSCRF audit report, reducing evidence gaps and turnaround time.",
  },
  {
    title: "Ask About Deliverables",
    description:
      "Your auditor should deliver a CSCRF audit report, gap analysis, risk register, remediation roadmap, and a SEBI submission-ready evidence pack. If the proposed deliverables don't include all of these, the engagement may be incomplete.",
  },
  {
    title: "Assess Remediation Support",
    description:
      "A good CSCRF auditor provides remediation guidance and can re-test critical findings before the final report - giving you the best chance of a clean SEBI submission, not just a list of findings to deal with alone.",
  },
  {
    title: "Engage Early Before Your Deadline",
    description:
      "SEBI audit submission deadlines are fixed. Engaging your auditor 2–3 months before the deadline allows time for a pre-audit gap assessment, remediation, and a complete formal audit without rushing.",
  },
];

export const cscrfServices = [
  {
    title: "CSCRF Gap Assessment",
    icon: "bi:clipboard-check",
    color: "text-[#0D6EFD]",
    description:
      "Comprehensive review of all five CSCRF pillars, identifying control gaps, documentation shortfalls, and evidence requirements before the formal audit.",
  },
  {
    title: "Annual VAPT",
    icon: "bi:bug",
    color: "text-[#DC3545]",
    description:
      "In-house VAPT covering trading platforms, web applications, mobile apps, APIs, and network infrastructure - SEBI CSCRF compliant and directly integrated with audit deliverables.",
  },
  {
    title: "Policy & Documentation",
    icon: "bi:file-earmark-text",
    color: "text-[#0DCAF0]",
    description:
      "Development of cybersecurity policies, IRP, DRP, vendor security questionnaires, and all documentation required for a SEBI submission-ready evidence pack.",
  },
  {
    title: "CSCRF Audit & Report",
    icon: "bi:shield-check",
    color: "text-[#198754]",
    description:
      "Formal annual CSCRF audit by CERT-In empanelled auditors, with audit report, executive summary, risk register, and SEBI submission-ready compliance evidence pack.",
  },
  {
    title: "IR & DR Testing Support",
    icon: "bi:lightning-charge",
    color: "text-[#FFC107]",
    description:
      "Facilitation of incident response tabletop exercises and DR drills with documented results - producing the evidence your auditor needs for IRP and BCP/DRP compliance.",
  },
  {
    title: "Ongoing Advisory",
    icon: "bi:lightning-charge",
    color: "text-[#6C757D]",
    description:
      "Year-round compliance advisory, SEBI circular monitoring, remediation tracking, and readiness support - so you are never caught unprepared when audit time arrives.",
  },
];

const faqs = [
  {
    question: "What is SEBI CSCRF?",
    answer:
      "SEBI's Cybersecurity and Cyber Resilience Framework (CSCRF) is a mandatory regulatory framework for all SEBI registered entities, requiring them to implement cybersecurity controls across five pillars - Identify, Protect, Detect, Respond, and Recover - and undergo an annual audit by a CERT-In empanelled auditor.",
  },
  {
    question: "Is the SEBI CSCRF audit mandatory every year?",
    answer:
      "Yes. SEBI mandates an annual cybersecurity audit for all regulated entities under the CSCRF. The audit must be conducted by a CERT-In empanelled auditor and the report submitted to SEBI within the prescribed deadline. Missing the annual audit creates direct regulatory risk including adverse inspection observations.",
  },
  {
    question: "Who must comply with SEBI CSCRF?",
    answer:
      "All SEBI registered entities must comply, including stock exchanges, clearing corporations, depositories, stock brokers, asset management companies (AMCs), portfolio managers, investment advisers, registrar and transfer agents (RTAs), and KYC registration agencies (KRAs). There are no exemptions based on firm size or registration vintage.",
  },
  {
    question: "What are the five pillars of SEBI CSCRF?",
    answer:
      "The five pillars are: (1) Identify - asset inventory and risk assessment; (2) Protect - access controls, MFA, encryption, and VAPT; (3) Detect - SOC monitoring, SIEM, and log management; (4) Respond - incident response and SEBI breach notification; and (5) Recover - business continuity, disaster recovery, and annual DR drills.",
  },
  {
    question: "Can ISO 27001 certification replace the SEBI CSCRF audit?",
    answer:
      "No. ISO 27001 is a voluntary international standard and does not substitute the mandatory annual SEBI CSCRF audit. However, ISO 27001 certification provides significant control overlap - particularly in governance, risk management, access control, and incident management - which substantially reduces CSCRF audit effort. ISECURION can align both assessments to maximize efficiency.",
  },
  {
    question: "What is the log retention requirement under SEBI CSCRF?",
    answer:
      "SEBI mandates a minimum log retention period of two years. Security event logs, system logs, and audit trails must be retained in a tamper-evident, audit-ready format. This is one of the most commonly failed requirements in CSCRF audits - many entities retain logs for only 90 or 180 days due to storage cost concerns.",
  },
  {
    question: "Is annual VAPT mandatory under SEBI CSCRF?",
    answer:
      "Yes. Annual vulnerability assessment and penetration testing (VAPT) is mandatory. The VAPT must cover trading platforms, web applications, APIs, mobile apps, and network infrastructure. Critical and high-severity findings must be remediated before the CSCRF audit report is finalized - submitting with open critical vulnerabilities creates direct regulatory exposure.",
  },
  {
    question: "Who can conduct a SEBI CSCRF audit?",
    answer:
      "Only CERT-In empanelled organizations are authorized to conduct SEBI CSCRF audits. CERT-In maintains a public directory of empanelled organizations at cert-in.org.in. The auditor must also be independent - entities cannot use auditors with a conflict of interest.",
  },
  {
    question: "Are third-party vendors included in the CSCRF audit scope?",
    answer:
      "Yes. Any vendor, cloud provider, or technology partner that processes SEBI-regulated market data or interfaces with your trading and back-office infrastructure is within the CSCRF audit scope. You need evidence of vendor security assessments, security clauses in contracts, and ongoing vendor risk monitoring.",
  },
  {
    question: "How long does a SEBI CSCRF audit typically take?",
    answer:
      "Duration depends on the size and complexity of the entity. A stock broker or AMC with standard infrastructure typically requires 3–4 weeks including gap assessment, VAPT, documentation review, and report preparation. A stock exchange or large depository may require 6–8 weeks. ISECURION provides a scoping estimate after the initial discovery call.",
  },
];

function SebiCascrfFremework2025() {
  return (
    <div className="bg-[#060D1B]">
      {/* hero section  */}
      <section
        className="w-full bg-cover bg-center bg-no-repeat py-16 "
        style={{ backgroundImage: `url(${backgroundimage.src})` }}
      >
        <div className="mx-auto max-w-7xl space-y-4 px-6 text-center sm:px-10">
          <InsightBreadcrumb currentPage="SEBI CSCRF Framework 2025 Compliance Guide" />

          <h1 className="mx-auto max-w-3xl text-[#FFFFFF]">
            SEBI CSCRF Framework 2025 : Complete Compliance Guide for Stock
            Brokers, Depositories & AMCs
          </h1>
        </div>
      </section>
      {/* Introduction to SEBI CSCRF  */}
      <Animation>
        <section className="w-full py-14">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-4">
            <h2 className="text-[#FEFEFE]">Introduction to SEBI CSCRF</h2>
            <p className="sectionDescription text-[#D1D1D1]">
              India's capital markets process trillions of rupees in daily
              transactions. Stock exchanges, brokers, depositories, and fund
              managers operate systems where a single cybersecurity failure can
              cascade into market disruption, investor data breaches, and loss
              of public confidence in the financial system. SEBI recognized this
              risk and progressively strengthened its cybersecurity requirements
              - culminating in the comprehensive{" "}
              <span className="text-[#FFFFFF]">
                Cybersecurity and Cyber Resilience Framework (CSCRF).
              </span>
            </p>
            <p className="sectionDescription text-[#D1D1D1]">
              The <span className="text-[#FFFFFF]">SEBI CSCRF</span> is a
              mandatory regulatory framework for all SEBI registered entities,
              consolidating earlier cybersecurity circulars into a single
              structured framework built around five internationally recognized
              pillars: Identify, Protect, Detect, Respond, and Recover. Every
              regulated entity - from large stock exchanges to individual
              portfolio managers - must demonstrate compliance through an annual
              audit conducted by a CERT-In empanelled auditor.
            </p>
            <p className="sectionDescription text-[#D1D1D1]">
              Non-compliance exposes organizations to regulatory penalties,
              adverse observations during SEBI inspections, and operational
              restrictions. This guide explains{" "}
              <span className="text-[#FFFFFF]">
                SEBI CSCRF compliance in India
              </span>{" "}
              - who must comply, what the framework requires, what auditors
              check, common gaps, and how to choose the right CERT-In empanelled
              partner.
            </p>
            <p className="sectionDescription text-[#D1D1D1]">
              ISECURION is a CERT-In empanelled and ISO 27001:2022 certified
              cybersecurity firm with proven CSCRF audit experience across stock
              brokers, AMCs, depositories, RTAs, and other SEBI regulated
              entities across India.
            </p>
          </div>
        </section>
      </Animation>
      {/* What is SEBI CSCRF?  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">What is SEBI CSCRF?</h2>
              <p className="sectionDescription text-[#D1D1D1]">
                SEBI's Cybersecurity and Cyber Resilience Framework (CSCRF) is a
                mandatory compliance framework requiring all SEBI regulated
                entities to implement cybersecurity controls, undergo annual
                audits, and demonstrate continuous improvement in their cyber
                resilience posture.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 mt-10">
            {whatIsSebi.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className={`${item.span} p-6 rounded-2xl border border-[#96A5FF29] bg-linear-to-b from-[#FFFFFF0B] to-[#FFFFFF04]  `}
              >
                <div
                  className={`flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-gradient-to-br ${item.gradient}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-5 text-base sm:text-lg font-bold  text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base font-normal leading-[26px] text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Why SEBI CSCRF Compliance is Mandatory  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">
                Why SEBI CSCRF Compliance is Mandatory
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                The CSCRF is not a guideline - it is a mandatory regulatory
                requirement for every entity registered with SEBI. The framework
                was introduced to address the growing cyber risk to India's
                capital markets infrastructure, protect investor data and funds,
                and align India's securities sector with global cybersecurity
                best practices.
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                SEBI inspections of regulated entities now include cybersecurity
                compliance as a standard review area. Entities that have not
                completed their annual CSCRF audit, or that have unresolved
                material gaps, face regulatory action including adverse
                inspection observations shared with their board, increased
                scrutiny in subsequent inspection cycles, and in serious cases,
                operational restrictions.
              </p>
            </div>
          </Animation>
          <Animation>
            <div className="mt-10 px-6 py-5 space-y-4 bg-[#0E1623] border border-[#18242F] rounded-lg">
              <h3 className="tracking-[3px] text-base font-semibold uppercase text-[#0FEADB]">
                Key Facts About SEBI CSCRF
              </h3>
              <p className="sectionDescription text-[#D1D1D1]">
                <span className="font-semibold text-[#FFFFFF]">
                  Annual Audit:
                </span>
                The CSCRF requires an annual cybersecurity audit by a CERT-In
                empanelled auditor. Missing the annual audit creates direct
                regulatory risk.
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                <span className="text-[#FFFFFF]">VAPT Mandatory:</span>The CSCRF
                Annual Vulnerability Assessment and Penetration Testing (VAPT)
                of all trading platforms, web applications, APIs, and network
                infrastructure is mandatory.
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                <span className="text-[#FFFFFF]">Log Retention:</span>Security
                event logs must be retained for a minimum of two years in a
                tamper-evident, audit-ready format - one of the most commonly
                failed requirements in CSCRF audits.
              </p>
            </div>
          </Animation>
        </div>
      </section>
      {/* Who Must Comply with SEBI CSCRF?  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <h2 className="text-[#FEFEFE]">Who Must Comply with SEBI CSCRF?</h2>
          <div className="flex flex-wrap justify-center gap-5 mt-10">
            {sebiEntities.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="flex w-full flex-col items-center rounded-xl border border-white/10 bg-white/[0.02] px-6 py-8 text-center sm:w-[calc(50%-10px)] lg:w-[calc((100%-40px)/3)]"
              >
                <Icon
                  icon={item.icon}
                  className={`h-9 w-9 ${item.iconColor}`}
                />
                <h3 className="mt-4 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <div className="mt-8 px-6 py-4 rounded-xl bg-[#FBBF2412] border-l-4 border-[#C8912A]">
            <p className="text-base font-semibold text-[#D1D1D1]">
              <span className="text-[#FFFFFF]">
                No Exemptions Based on Size:
              </span>{" "}
              If your organization holds any SEBI registration, CSCRF compliance
              - including the annual cybersecurity audit - is mandatory. There
              are no exemptions based on firm size, assets under management, or
              registration vintage.
            </p>
          </div>
        </div>
      </section>
      {/* The Five CSCRF Pillars - Mapped to SEBI Requirements  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE] max-w-2xl">
                The Five CSCRF Pillars - Mapped to SEBI Requirements
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                The CSCRF is structured around five pillars drawn from the NIST
                Cybersecurity Framework, adapted for India's capital markets
                context. Each pillar maps to specific controls and evidence your
                CERT-In auditor will assess during the annual review.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {cscrfPillars.map((item) => (
              <article
                key={item.number}
                className={`rounded-lg bg-[#00000042] p-5 sm:p-6 ${
                  item.number === 5 ? "md:col-span-2" : ""
                }`}
              >
                <h3 className="flex items-center gap-2 text-sm sm:text-base font-semibold text-[#FFFFFF]">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-[#07111F]"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.number}
                  </span>
                  {item.title}
                </h3>

                <p className="mt-3 text-[13px] sm:text-sm font-normal leading-6 text-[#D1D1D1]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* CSCRF Compliance Roadmap for Regulated Entities  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <h2 className="text-[#FEFEFE] max-w-2xl">
            CSCRF Compliance Roadmap for Regulated Entities
          </h2>
          <div className="relative mt-10">
            {/* Timeline line */}
            <div className="absolute top-0 bottom-0 left-[17px] w-[1px] bg-linear-to-b from-[#0FEADB] to-[#263028] sm:left-1/2 sm:-translate-x-1/2" />

            <div className="relative flex flex-col gap-5">
              {roadMap.map((item, index) => {
                const isLeft = index % 2 === 0;
                const phase = String(index + 1).padStart(2, "0");

                return (
                  <AnimatedCard
                    key={index}
                    delay={index * 0.15}
                    className="relative grid min-h-[135px] grid-cols-[36px_minmax(0,1fr)] gap-x-4 sm:grid-cols-2"
                  >
                    {/* Number */}
                    <div className="absolute left-0 top-1 z-10 flex h-[36px] w-[36px] items-center justify-center ring-[0.5px] ring-[#C6FF3D7D] text-[11.52px] font-normal text-[#0FEADB] bg-[#0A0D0B] border border-[#0FEADB] sm:left-1/2 sm:-translate-x-1/2">
                      {phase}
                    </div>

                    {/* Left card */}
                    <div
                      className={`col-start-2 flex flex-col ${
                        isLeft
                          ? "items-start pl-0 text-left sm:col-start-1 sm:items-end sm:pr-10 sm:text-right"
                          : "hidden sm:col-start-1 sm:block sm:invisible"
                      }`}
                    >
                      {isLeft && (
                        <div className="space-y-3">
                          <p className="text-[15px] font-normal tracking-[2px] text-[#0FEADB]">
                            Phase {phase}
                          </p>

                          <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                            {item.heading}
                          </h3>

                          <p className="text-sm sm:text-[15px] font-normal max-w-md leading-[25px] text-[#D1D1D1]">
                            {item.description}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Right card */}
                    <div
                      className={`col-start-2 flex flex-col justify-start ${
                        !isLeft
                          ? "items-start pl-0 text-left sm:col-start-2 sm:pl-10"
                          : "hidden sm:col-start-2 sm:block sm:invisible"
                      }`}
                    >
                      {!isLeft && (
                        <div className="space-y-3">
                          <p className="text-[15px] font-normal tracking-[2px] text-[#0FEADB]">
                            Phase {phase}
                          </p>

                          <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                            {item.heading}
                          </h3>

                          <p className="text-sm sm:text-[15px] font-normal max-w-md leading-[25px] text-[#D1D1D1]">
                            {item.description}
                          </p>
                        </div>
                      )}
                    </div>
                  </AnimatedCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      {/* What a SEBI CSCRF Audit Involves - What the Auditor Checks  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE] max-w-2xl">
                What a SEBI CSCRF Audit Involves - What the Auditor Checks
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                A CSCRF audit is not a paper review - it combines documentation
                assessment, technical testing, and control validation.
                Understanding what your auditor will examine helps you prepare
                effectively and avoid surprises at submission time.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {cscrfAuditEvidence.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-lg border border-[#DEE2E621]  p-5"
              >
                <div className="mb-3 flex items-center gap-2">
                  <Icon
                    icon="bi:check-circle"
                    className="h-4 w-4 shrink-0 text-[#2ECC71]"
                  />
                  <h3 className="text-base font-semibold text-[#FFFFFF]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1] ">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* CSCRF vs ISO 27001 vs CERT-In Guidelines - Overlap and What You Can Reuse  */}
      <section className="w-full py-14">
        <Animation>
          <div className="max-w-7xl mx-auto px-6 sm:px-10">
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE] max-w-3xl">
                CSCRF vs ISO 27001 vs CERT-In Guidelines - Overlap and What You
                Can Reuse
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                A common question from regulated entities is whether existing
                ISO 27001 certification or CERT-In compliance reduces CSCRF
                audit effort. The answer is yes - significantly - but neither
                eliminates the mandatory annual CSCRF audit.
              </p>
            </div>
            <div className="hidden overflow-hidden rounded-lg md:block mt-10">
              <table className="w-full table-fixed border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#3B9E6A]">
                    {comparisonColumns.map((col) => (
                      <th
                        key={col.key}
                        className="border-r border-white/10 px-4 py-3 font-semibold text-[#000000] last:border-r-0"
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-[#152329]">
                  {comparisonRows.map((row) => (
                    <tr key={row.aspect} className="align-top">
                      <td className="border-r border-[#DEE2E624] px-4 py-4 font-semibold text-white">
                        {row.aspect}
                      </td>
                      <td className="border-r border-[#DEE2E624] px-4 py-4 text-white/70">
                        {row.cscrf}
                      </td>
                      <td className="border-r border-[#DEE2E624] px-4 py-4 text-white/70">
                        {row.iso}
                      </td>
                      <td className="px-4 py-4 text-white/70">{row.certin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile: cards */}
            <div className="flex flex-col gap-4 md:hidden">
              {comparisonRows.map((row) => (
                <div
                  key={row.aspect}
                  className="overflow-hidden rounded-lg border border-white/10 bg-[#14222A]"
                >
                  <h3 className="bg-[#3A9D6E] px-4 py-3 text-sm font-semibold text-white">
                    {row.aspect}
                  </h3>
                  <dl className="divide-y divide-white/10">
                    {comparisonColumns.slice(1).map((col) => (
                      <div key={col.key} className="px-4 py-3">
                        <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#3A9D6E]">
                          {col.label}
                        </dt>
                        <dd className="text-sm text-white/70">
                          {row[col.key]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <p className="sectionDescription text-[#D1D1D1] mt-5">
              <span className="font-semibold text-[#FFFFFF]">
                {" "}
                What ISO 27001 gives you toward CSCRF:
              </span>{" "}
              A certified ISMS means your governance, risk assessment, access
              controls, incident management, and BCP are already documented and
              externally validated - significantly reducing the documentation
              gap-finding phase and giving auditors confidence in your control
              environment.
            </p>
            <p className="sectionDescription text-[#D1D1D1] mt-5">
              <span className="font-semibold text-[#FFFFFF]">
                {" "}
                What neither replaces:
              </span>{" "}
              The mandatory annual CSCRF audit itself, SEBI-specific incident
              reporting obligations, and SEBI-mandated minimum controls such as
              24x7 SOC monitoring and 2-year log retention must still be
              demonstrated regardless of ISO 27001 status.
            </p>
          </div>
        </Animation>
      </section>
      {/* Common CSCRF Compliance Gaps in Indian Regulated Entities */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE] max-w-2xl">
                Common CSCRF Compliance Gaps in Indian Regulated Entities
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Based on CSCRF audit experience across stock brokers, AMCs, and
                other SEBI regulated entities, the following gaps appear most
                frequently - and are most likely to generate adverse
                observations in SEBI inspections.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-10">
            {commonGaps.map((gap, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={gap.title}
                className="flex flex-col items-center rounded-md border border-[#FFFFFF2E] bg-[#060D1B] px-6 py-8 text-center"
              >
                <Icon
                  icon={gap.icon}
                  className={`mb-5 h-10 w-10 ${gap.color}`}
                />
                <h3 className="mb-3 text-base sm:text-lg  font-semibold text-white">
                  {gap.title}
                </h3>
                <p className="text-sm sm:text-base font-normal leading-relaxed text-[#D1D1D1] ">
                  {gap.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* How to Choose a CERT-In Empanelled Auditor for SEBI CSCRF  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE] max-w-2xl">
                How to Choose a CERT-In Empanelled Auditor for SEBI CSCRF
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Not all CERT-In empanelled auditors are equal in their
                understanding of SEBI's regulatory requirements. When selecting
                an auditor for your CSCRF audit, look for the following:
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {howtoChooseCertin.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-lg border border-[#DEE2E621]  p-5"
              >
                <div className="mb-3 flex items-center gap-2">
                  <Icon
                    icon="bi:check-circle"
                    className="h-4 w-4 shrink-0 text-[#2ECC71]"
                  />
                  <h3 className="text-base font-semibold text-[#FFFFFF]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1] ">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* How ISECURION Helps with SEBI CSCRF Compliance  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div>
              <h2 className="text-[#FEFEFE]">
                How ISECURION Helps with SEBI CSCRF Compliance
              </h2>
            </div>
          </Animation>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-10">
            {cscrfServices.map((service, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={service.title}
                className="flex flex-col items-center rounded-lg border border-[#8997BA26] bg-[#06091B] px-6 py-7 text-center"
              >
                <Icon
                  icon={service.icon}
                  className={`mb-4 h-9 w-9 ${service.color}`}
                />
                <h3 className="mb-3 text-base sm:text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base font-normal leading-relaxed text-[#D1D1D1] ">
                  {service.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <p className="sectionDescription text-[#D1D1D1] mt-8">
            ISECURION is a CERT-In empanelled and ISO 27001:2022 certified
            cybersecurity firm with proven CSCRF audit experience across SEBI
            regulated entities in Bengaluru, Mumbai, Delhi, Kolkata, and across
            India.
          </p>
        </div>
      </section>
      {/* faq  */}
      <FAQSection
        variant="insight"
        // eyebrow="FAQ'S"
        title="Frequently Asked Questions: SEBI CSCRF"
        faqs={faqs}
      />
      <InsightCTA
        heading="Start Your SEBI CSCRF Audit with ISECURION"
        paragraph="SEBI's CSCRF is actively enforced. Whether you are a stock broker, AMC, depository, or portfolio manager, your annual cybersecurity audit deadline is not optional. ISECURION provides end-to-end CSCRF compliance - from gap assessment and VAPT to the final SEBI submission-ready evidence pack."
        buttons={[
          {
            href: "/company/contact",
            content: <>🔒 View CSCRF Audit Services </>,
          },
        ]}
      />
    </div>
  );
}

export default SebiCascrfFremework2025;
