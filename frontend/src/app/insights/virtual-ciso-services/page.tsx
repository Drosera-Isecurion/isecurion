"use client";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

const regions = ["India", "USA", "Europe", "GCC", "Singapore", "Australia"];

const coverage = [
  {
    title: "India",
    cities: "Bengaluru, Mumbai, Kolkata, Delhi NCR, Hyderabad, Pune, Chennai",
    text: "Expertise in DPDP Act 2023, IT Act 2000, RBI guidelines, SEBI regulations, and sector-specific Indian compliance frameworks.",
  },
  {
    title: "USA",
    cities: "New York, San Francisco, Los Angeles, Chicago, Boston",
    text: "Deep understanding of NIST frameworks, SOC 2, HIPAA, CMMC, state privacy laws (CCPA, CPRA), and federal regulations.",
  },
  {
    title: "Europe",
    cities: "London, Frankfurt, Amsterdam, Paris, Dublin",
    text: "GDPR compliance expertise, NIS2 Directive, ISO 27001, UK GDPR, and country-specific data protection regulations.",
  },
  {
    title: "GCC Countries",
    cities: "Dubai, Abu Dhabi, Riyadh, Doha, Kuwait City",
    text: "UAE PDPL, Saudi PDPL, Qatar data protection law, critical infrastructure security, & regional compliance frameworks.",
  },
  {
    title: "Singapore",
    cities: "Financial District, Jurong, Changi Business Park",
    text: "PDPA compliance, MAS TRM guidelines, CSA Cybersecurity Code, IMDA frameworks, and ASEAN regional standards.",
  },
  {
    title: "Australia",
    cities: "Sydney, Melbourne, Brisbane, Perth, Canberra",
    text: "Privacy Act compliance, APRA CPS 234, Essential Eight, ISM guidelines, and Australian cybersecurity standards.",
  },
];

const coreObjectives = [
  "Establish clear ownership and accountability for cybersecurity risk",
  "Align cybersecurity initiatives with business strategy and risk appetite",
  "Reduce exposure to cyber threats and operational disruptions",
  "Support regulatory compliance and audit readiness across global jurisdictions",
  "Enable confident executive and board-level decision-making",
  "Navigate multi-region compliance requirements (GDPR, DPDP, PDPA, etc.)",
];

const comparisonRows = [
  ["Engagement Type", "Full-time executive", "Project-based", "Ongoing / Fractional"],
  ["Strategic Ownership", "High", "Limited", "High"],
  ["Cost Structure", "Fixed, high", "Variable", "Optimized, flexible"],
  ["Board Interaction", "Regular", "Rare", "Regular"],
  ["Compliance Oversight", "Comprehensive", "Partial", "Comprehensive"],
  ["Scalability", "Low", "Medium", "High"],
  ["Global Reach", "Limited", "Limited", "Multi-region expertise"],
];

const adoptionDrivers = [
  [
    "Escalating Cyber Threats",
    "Ransomware, phishing, supply chain attacks, and cloud misconfigurations require proactive, risk-based leadership across all regions.",
  ],
  [
    "Growing Regulatory Complexity",
    "GDPR, DPDP, CCPA, PDPA, and sector regulations require governance, documentation, and executive oversight - not just technical controls.",
  ],
  [
    "Global Talent Shortage",
    "Experienced CISOs are scarce and expensive worldwide. vCISO provides immediate senior expertise across time zones.",
  ],
  [
    "Cross-Border Operations",
    "Global expansion, M&A, and digital transformation require adaptable cybersecurity leadership with multi-region expertise.",
  ],
];

const scope = [
  [
    "Cybersecurity Strategy & Roadmap",
    "Define risk-based strategy aligned with business objectives, global compliance requirements, maturity assessment, and phased implementation roadmap.",
  ],
  [
    "Governance, Risk & Compliance",
    "Establish policies, risk assessments, multi-region regulatory alignment, audit readiness, and compliance documentation (GDPR, DPDP, SOC 2, ISO 27001).",
  ],
  [
    "Security Architecture Oversight",
    "Review network, endpoint, identity, cloud, and application security controls for effectiveness across global infrastructure.",
  ],
  [
    "Incident Response & Crisis Leadership",
    "24/7 preparedness planning, playbook development, and real-time coordination during security incidents across time zones.",
  ],
  [
    "Executive & Board Communication",
    "Translate cyber risk into business impact with clear metrics, narratives, and actionable recommendations for global stakeholders.",
  ],
  [
    "Vendor & Third-Party Risk Management",
    "Assess and manage security risks from vendors, suppliers, and third-party service providers across international supply chains.",
  ],
];

const engagementModels = [
  {
    icon: "bi:lightbulb",
    color: "text-[#2F7BFF]",
    title: "Advisory vCISO Model",
    text: "The vCISO focuses on strategy, governance, and executive guidance while internal teams manage execution.",
    bestFor:
      "Organizations with capable technical teams but no senior security leadership",
  },
  {
    icon: "bi:gear",
    color: "text-[#3B9E6A]",
    title: "Operational vCISO Model",
    text: "The vCISO plays a hands-on leadership role-driving the security program, coordinating global teams and vendors, managing compliance.",
    bestFor:
      "Organizations building or transforming their security function across multiple regions",
  },
  {
    icon: "bi:clock",
    color: "text-[#19C2D6]",
    title: "Fractional vCISO Model",
    text: "Leadership provided on a defined time basis each month (e.g., 20-40 hours). Balances cost efficiency with continuity across time zones.",
    bestFor: "Startups and mid-sized organizations with global operations",
  },
  {
    icon: "bi:person-check",
    color: "text-[#E3A72F]",
    title: "Interim vCISO Model",
    text: "Temporary leadership during transitions such as leadership changes, cross-border mergers, regulatory scrutiny, or post-incident recovery.",
    bestFor: "Transitions, M&A, or crisis situations",
  },
];

const modelRows = [
  ["Advisory vCISO", "Strategic oversight", "Mature internal teams"],
  ["Operational vCISO", "Strategy + execution", "Building global security programs"],
  ["Fractional vCISO", "Part-time leadership", "Startups and mid-sized firms"],
  ["Interim vCISO", "Temporary leadership", "Transitions or crises"],
];

const lifecycle = [
  [
    "Discovery & Baseline Assessment",
    "Understanding the business, reviewing controls, identifying risks, and clarifying regulatory obligations across operating regions.",
  ],
  [
    "Strategy & Roadmap Definition",
    "Developing a risk-based cybersecurity strategy aligned with business priorities, multi-region compliance, budgets, and timelines.",
  ],
  [
    "Governance & Program Execution",
    "Formalizing governance, implementing controls globally, and overseeing execution with continuous leadership involvement.",
  ],
  [
    "Continuous Improvement",
    "Monitoring emerging global threats, regulatory changes across jurisdictions, and business evolution to maintain relevance and resilience.",
  ],
  [
    "Transition or Scale",
    "Scaling the engagement globally or transitioning to internal leadership while preserving momentum and knowledge.",
  ],
];

const industries = [
  {
    title: "Startups & High-Growth Companies",
    items: [
      "Build security foundations early in development",
      "Support customer security due diligence globally",
      "Demonstrate maturity to international investors",
      "Scale security with global business growth",
    ],
  },
  {
    title: "SaaS & Technology Companies",
    items: [
      "Align security with product development lifecycle",
      "Protect customer data across regions",
      "Support SOC 2, ISO 27001, multi-region compliance",
      "Manage global multi-tenant security architecture",
    ],
  },
  {
    title: "Financial Services & FinTech",
    items: [
      "Strengthen governance across jurisdictions",
      "Support RBI, SEBI, MAS, FCA regulatory engagement",
      "Manage financial cyber risk and fraud prevention",
      "Global third-party risk management",
    ],
  },
  {
    title: "Healthcare & Life Sciences",
    items: [
      "Protect sensitive patient data and PHI globally",
      "Ensure operational continuity and patient safety",
      "Support HIPAA, GDPR, DPDP compliance",
      "Secure medical devices and IoT infrastructure",
    ],
  },
  {
    title: "Manufacturing & Industrial",
    items: [
      "Address IT-OT convergence and ICS security",
      "Manage global supply chain cyber risk",
      "Ensure operational resilience and safety",
      "Protect intellectual property across borders",
    ],
  },
  {
    title: "E-commerce & Retail",
    items: [
      "Secure payment processing and PCI DSS compliance",
      "Protect customer data across global markets",
      "Multi-region privacy law compliance (GDPR, CCPA)",
      "Third-party marketplace security oversight",
    ],
  },
];

const delivery = [
  [
    "Global Leadership Team",
    "Senior professionals with international experience, certifications (CISSP, CISM, CISA), and proven track records across continents.",
  ],
  [
    "Business-Aligned Approach",
    "Security strategy aligned with business goals, risk appetite, and growth objectives-not just compliance boxes.",
  ],
  [
    "Multi-Region Governance",
    "End-to-end governance frameworks covering policies, risk management, compliance across GDPR, DPDP, PDPA, and audit readiness.",
  ],
  [
    "24/7 Global Coverage",
    "Round-the-clock support across time zones for incident response, crisis management, and continuous monitoring.",
  ],
  [
    "Clear Communication",
    "Executive-level reporting, board presentations, and business-focused risk narratives tailored to regional stakeholders.",
  ],
  [
    "Cost-Effective Scalability",
    "Flexible engagement models that scale with your global needs and budget - from startups to multinational enterprises.",
  ],
];

const benefits = [
  {
    icon: "bi:cash",
    color: "text-[#1F9D55]",
    title: "Cost Efficiency",
    text: "Access senior leadership expertise at a fraction of full-time CISO costs. No recruitment, benefits, or overhead across multiple regions.",
  },
  {
    icon: "bi:lightning-charge",
    color: "text-[#F5B70A]",
    title: "Immediate Global Availability",
    text: "No lengthy hiring process. Start receiving strategic guidance and leadership within days across any geography.",
  },
  {
    icon: "bi:trophy",
    color: "text-[#1F6BFF]",
    title: "Deep Multi-Region Expertise",
    text: "Benefit from professionals with diverse international experience, certifications, and proven methodologies across continents.",
  },
  {
    icon: "bi:arrows-angle-expand",
    color: "text-[#19B5E6]",
    title: "Flexible Global Scalability",
    text: "Scale engagement up or down based on business needs, growth, or risk landscape changes across multiple markets.",
  },
  {
    icon: "bi:check-circle",
    color: "text-[#1F9D55]",
    title: "Objective Perspective",
    text: "External vCISO brings unbiased assessment, international best practices, and fresh strategic thinking.",
  },
  {
    icon: "bi:shield-check",
    color: "text-[#E24B4A]",
    title: "Enhanced Global Compliance",
    text: "Structured policies, documented processes, and accountability frameworks supporting audits across GDPR, DPDP, CCPA, PDPA.",
  },
];

const bestPractices = [
  [
    "Define Clear Global Objectives",
    "Establish specific goals for the engagement - multi-region compliance, risk reduction, program maturity, or incident preparedness.",
  ],
  [
    "Ensure Executive Support",
    "Secure visible support from CEO, board, and executive leadership to empower the vCISO's recommendations across all regions.",
  ],
  [
    "Provide Access and Transparency",
    "Grant necessary access to systems, teams, vendors, and documentation for comprehensive global assessment.",
  ],
  [
    "Establish Regular Communication",
    "Schedule consistent check-ins across time zones, status updates, and executive briefings to maintain alignment.",
  ],
  [
    "Align on Success Metrics",
    "Define measurable outcomes - risk reduction, compliance milestones, incident response times, or audit findings across regions.",
  ],
  [
    "Plan for Long-Term Partnership",
    "View vCISO as strategic partner, not short-term fix. Build trust and leverage cumulative knowledge over time.",
  ],
];

const faqs = [
  {
    question: "1. What is a Virtual CISO (vCISO) and what do they do?",
    answer: (
      <>
        A Virtual CISO is a senior cybersecurity executive who provides strategic leadership, governance, risk management, and compliance oversight on a flexible, part-time, or project basis. Unlike full-time CISOs, vCISOs offer the same expertise and accountability without the overhead of permanent employment. They develop security strategies, establish governance frameworks, manage regulatory compliance, coordinate incident response, communicate with boards and executives, and align cybersecurity initiatives with business objectives across global operations.
      </>
    ),
  },
  {
    question:
      "2. What problems do vCISO services solve for global organizations?",
    answer: (
      <>
        vCISO services solve critical challenges including lack of senior cybersecurity leadership, difficulty hiring and retaining full-time CISOs, budget constraints for executive-level security talent, need for multi-region compliance expertise (GDPR, DPDP, CCPA, PDPA), board and regulatory pressure for security accountability, rapid business growth requiring scalable security leadership, and complex cyber risk management across global operations. Organizations gain immediate access to experienced security executives without the cost and commitment of full-time hiring.
      </>
    ),
  },
  {
    question: "3. Who should consider hiring a Virtual CISO?",
    answer: (
      <>
        Organizations that should consider vCISO services include startups and high-growth companies needing security foundations, SMBs facing regulatory compliance requirements, enterprises undergoing digital transformation, companies expanding into new global markets, organizations preparing for SOC 2, ISO 27001, or other certifications, businesses experiencing security leadership transitions, firms facing increased cyber threats or recent incidents, and any organization requiring executive-level security expertise without full-time hiring costs. Both technology and non-technology sectors benefit from vCISO leadership.
      </>
    ),
  },
  {
    question:
      "4. Can vCISO services support multi-region compliance requirements?",
    answer: (
      <>
        Yes, absolutely. ISECURION vCISO services provide comprehensive support for multi-jurisdiction compliance including GDPR (Europe), DPDP Act 2023 (India), CCPA and CPRA (California, USA), HIPAA (USA healthcare), PDPA (Singapore), Privacy Act (Australia), UAE PDPL (GCC), SOC 2, ISO 27001, PCI DSS, and industry-specific regulations. Our vCISOs have deep expertise in navigating complex global regulatory landscapes, establishing unified governance frameworks that satisfy multiple jurisdictions, and maintaining continuous compliance across all operating regions.
      </>
    ),
  },
  {
    question:
      "5. How is a vCISO different from a security consultant or managed security service?",
    answer: (
      <>
        Security consultants typically provide project-based expertise for specific initiatives like risk assessments or policy development. Managed Security Service Providers (MSSPs) operate and monitor security tools like firewalls, SIEM, and endpoint protection. vCISOs provide ongoing strategic leadership, governance, executive accountability, board communication, program oversight, and business-aligned decision-making. Unlike consultants, vCISOs maintain continuous engagement and ownership. Unlike MSSPs, vCISOs focus on strategy and governance rather than technical operations. Many organizations use all three: vCISO for leadership, consultants for specialized projects, and MSSPs for security operations.
      </>
    ),
  },
  {
    question: "6. What are the different vCISO engagement models available?",
    answer: (
      <>
        ISECURION offers four primary vCISO engagement models: (1) Advisory vCISO - focuses on strategy, governance, and executive guidance while internal teams handle execution, ideal for organizations with capable security teams; (2) Operational vCISO - provides hands-on leadership including program execution, vendor coordination, and team management, best for building or transforming security programs; (3) Fractional vCISO - delivers defined monthly hours (typically 20-40 hours) balancing cost efficiency with consistent leadership; (4) Interim vCISO - offers temporary leadership during transitions, mergers, leadership changes, or crisis situations. All models are customizable to organizational needs.
      </>
    ),
  },
  {
    question:
      "7. Do you provide 24/7 support across different time zones?",
    answer: (
      <>
        Yes. ISECURION provides global coverage with support across India, USA, Europe, GCC, Singapore, and Australia time zones. Our vCISO services include incident response coordination, crisis management support, emergency escalation procedures, and continuous monitoring capabilities across all regions. While day-to-day strategic activities follow agreed schedules, we ensure availability for critical security incidents, breach response, regulatory notifications, and crisis situations requiring immediate executive leadership regardless of time zone.
      </>
    ),
  },
  {
    question:
      "8. What certifications and qualifications do ISECURION vCISO professionals hold?",
    answer: (
      <>
        ISECURION vCISO team members hold internationally recognized certifications including CISSP (Certified Information Systems Security Professional), CISM (Certified Information Security Manager), CISA (Certified Information Systems Auditor), CRISC (Certified in Risk and Information Systems Control), CEH (Certified Ethical Hacker), CGEIT, CCSP, and relevant compliance certifications like ISO 27001 Lead Auditor, GDPR Practitioner, and SOC 2 expertise. Our professionals bring 10+ years of hands-on cybersecurity experience across multiple industries and global regulatory environments.
      </>
    ),
  },
  {
    question:
      "9. How quickly can organizations realize value from vCISO services?",
    answer: (
      <>
        Organizations realize immediate value through improved clarity, executive visibility, and prioritized risk mitigation within the first 30 days. Quick wins include security posture assessments, board-ready risk reports, policy gap analysis, and compliance roadmaps. Measurable maturity improvements typically appear within 3-6 months through documented governance frameworks, implemented security controls, audit readiness, and reduced risk exposure. Long-term strategic value builds over 6-12 months through sustained program maturity, cultural transformation, continuous improvement, and demonstrated ROI on security investments.
      </>
    ),
  },
  {
    question:
      "10. How does a vCISO support incident response and crisis management?",
    answer: (
      <>
        vCISOs provide comprehensive incident response support including preparedness planning through incident response playbooks and runbooks, team training and tabletop exercises, communication templates and escalation procedures. During actual incidents, vCISOs coordinate executive leadership response, manage communications with legal, compliance, and public relations teams, guide technical remediation efforts, handle regulatory notification requirements, coordinate with external forensics and legal counsel, and maintain stakeholder communications. Post-incident, vCISOs lead root cause analysis, lessons learned sessions, and continuous improvement initiatives.
      </>
    ),
  },
  {
    question:
      "11. What deliverables can we expect from global vCISO services?",
    answer: (
      <>
        Standard vCISO deliverables include comprehensive cybersecurity strategy and multi-year roadmap, risk assessment reports and risk registers, security policies, standards, and procedures aligned with global frameworks, compliance gap analysis and remediation plans, board and executive presentations with risk metrics, incident response plans and playbooks, vendor and third-party risk assessments, security architecture reviews and recommendations, annual security program maturity assessments, budget and resource planning guidance, and monthly/quarterly program status reports. All deliverables are customized to organizational needs and regulatory requirements.
      </>
    ),
  },
  {
    question:
      "12. How does a vCISO interact with boards and executive leadership?",
    answer: (
      <>
        vCISOs provide regular board briefings (typically quarterly) covering cyber risk posture, strategic initiatives, compliance status, incident readiness, and emerging threat landscape. These presentations translate technical risks into business impact using clear metrics, financial implications, and actionable recommendations. vCISOs participate in board committee meetings (audit, risk, technology), provide executive coaching on cybersecurity topics, support board member cyber literacy programs, facilitate risk-based decision-making, and ensure board fiduciary duties for cybersecurity oversight are met. Communication is business-focused, avoiding technical jargon while maintaining accuracy and relevance.
      </>
    ),
  },
  {
    question:
      "13. Can a vCISO work with our existing IT and security teams?",
    answer: (
      <>
        Absolutely. vCISO services are designed to complement and empower existing teams rather than replace them. vCISOs provide strategic direction, governance frameworks, mentorship, skill development, and executive visibility that elevate internal team capabilities. They coordinate with IT, security staff, developers, operations teams, and vendors to drive cohesive program execution. Many organizations find that vCISO leadership helps retain and develop internal security talent by providing clear career paths, professional growth opportunities, and recognition of their contributions at the executive level.
      </>
    ),
  },
  {
    question:
      "14. What is the typical cost of vCISO services compared to a full-time CISO?",
    answer: (
      <>
        vCISO services typically cost 30-50% of a full-time CISO's total compensation when considering salary, benefits, bonuses, equity, recruitment fees, and overhead. Full-time CISOs in major markets command $200,000-$400,000+ annually plus benefits, while vCISO engagements range from $5,000-$25,000 monthly depending on scope, organization size, and complexity. Fractional models offer even greater cost efficiency for smaller organizations. Beyond direct cost savings, vCISOs provide immediate availability (no 3-6 month hiring process), diverse industry experience, no recruitment or onboarding costs, and scalable engagement that adjusts to business needs without employment complications.
      </>
    ),
  },
  {
    question:
      "15. Can vCISO services scale as our organization expands globally?",
    answer: (
      <>
        Yes, vCISO engagements are specifically designed to scale with organizational growth, geographic expansion, regulatory complexity, and evolving risk landscapes. As organizations grow from single-country operations to multi-region presence, vCISO scope adapts to address new compliance requirements (GDPR in Europe, PDPA in Singapore, state laws in USA), increased headcount and data volumes, additional vendors and third parties, more complex technical environments, and heightened regulatory scrutiny. Engagement hours, deliverables, and support levels flex to match organizational maturity and business velocity without renegotiating employment contracts or organizational restructuring.
      </>
    ),
  },
  {
    question: "16. How long does a typical vCISO engagement last?",
    answer: (
      <>
        vCISO engagements are typically ongoing with initial terms of 6-12 months, renewable based on business needs and outcomes. Many organizations maintain vCISO partnerships for multiple years as their permanent strategic cybersecurity leadership model, finding the flexibility and expertise more valuable than full-time hiring. Interim engagements for specific projects, transitions, or crisis situations may be shorter (3-6 months). There's no predetermined end date—organizations continue vCISO services as long as they derive value, with flexibility to adjust scope, increase/decrease hours, or transition to internal leadership when appropriate.
      </>
    ),
  },
  {
    question:
      "17. Are vCISO services suitable for small organizations and startups?",
    answer: (
      <>
        Yes, vCISO services are especially valuable for startups and small organizations where hiring a full-time CISO is financially impractical or operationally premature. Fractional vCISO models provide senior expertise within budget constraints while establishing security foundations that scale with growth. Early-stage companies benefit from building security into products and operations from day one, satisfying customer security questionnaires and due diligence, demonstrating maturity to investors and partners, achieving compliance certifications faster, and avoiding costly security redesigns later. Many startups begin with 10-20 hours monthly and scale as they grow.
      </>
    ),
  },
  {
    question:
      "18. How do you ensure confidentiality and data security during vCISO engagements?",
    answer: (
      <>
        ISECURION maintains strict confidentiality and data protection through comprehensive Non-Disclosure Agreements (NDAs), client data segregation and access controls, secure communication channels and encrypted data transmission, background-verified and security-cleared professionals, adherence to ISO 27001 information security standards, regular security awareness training for all team members, incident response procedures for data breaches, compliance with GDPR, DPDP, and regional data protection laws, and professional liability insurance. We treat all client information with the highest level of confidentiality and implement defense-in-depth security controls for our own operations.
      </>
    ),
  },
  {
    question:
      "19. What industries does ISECURION serve with vCISO services?",
    answer: (
      <>
        ISECURION provides industry-specialized vCISO services across technology and SaaS companies, financial services and fintech, healthcare and life sciences, e-commerce and retail, manufacturing and industrial operations, professional services and consulting, education and research institutions, government contractors and regulated entities, telecommunications and media, real estate and hospitality, non-profit organizations, and startups across all sectors. Our vCISOs bring deep understanding of sector-specific risks, regulatory requirements (HIPAA, PCI DSS, GLBA, etc.), compliance frameworks, threat landscapes, and business models unique to each industry.
      </>
    ),
  },
  {
    question: "20. Why choose ISECURION for Virtual CISO services?",
    answer: (
      <>
        ISECURION stands out through CERT-In empanelment and government recognition, proven track record across 500+ organizations globally, deep multi-region compliance expertise (India, USA, Europe, GCC, Singapore, Australia), senior professionals with 10+ years experience and leading certifications (CISSP, CISM, CISA), business-aligned approach focusing on outcomes not just compliance, comprehensive service portfolio combining vCISO with VAPT, compliance audits, and security operations, 24/7 global support across all time zones, industry-specific expertise across technology, finance, healthcare, and more, transparent engagement models with flexible pricing, and commitment to long-term partnership and sustained value delivery. We deliver measurable risk reduction and business resilience.
      </>
    ),
  },
];

const sectionClass = "mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8";
const h2Class =
  "max-w-[900px] text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]";
const leadClass =
  "mt-4 text-[13px] leading-[1.8] text-[#C2C9D6] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]";
const outlineCardClass =
  "rounded-[16px] border border-[#1C2638] bg-[#070C17] p-6 sm:p-8";
const outlineTitleClass =
  "text-[16px] font-semibold text-white sm:text-[19px] 2xl:text-[21px]";
const outlineTextClass =
  "mt-2 text-[13px] leading-[1.75] text-[#9AA6BD] sm:text-[15px]";
const tableHeadClass = "bg-[#C990EE] text-[#0B0B12]";

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <>
      <div className="mt-8 space-y-3 lg:hidden">
        {rows.map((row) => (
          <article
            key={row[0]}
            className="rounded-md border border-[#172333] bg-[#0A0D1E] p-4"
          >
            <h3 className="text-[14px] font-semibold text-white">{row[0]}</h3>
            <dl className="mt-3 space-y-2">
              {row.slice(1).map((cell, i) => (
                <div key={headers[i + 1]}>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C990EE]">
                    {headers[i + 1]}
                  </dt>
                  <dd className="mt-0.5 text-[12px] text-[#C2C9D6]">{cell}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <div className="mt-8 hidden overflow-x-auto lg:block">
        <table className="w-full border-collapse bg-[#0A0D1E] text-left">
          <thead className={tableHeadClass}>
            <tr>
              {headers.map((h) => (
                <th
                  key={h}
                  className="border-x border-[#9C9C9C] px-3 py-3 text-[16px] font-semibold 2xl:text-[18px]"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th
                      key={i}
                      className="border-x border-[#2A2F3F] px-3 py-3 text-[16px] font-semibold text-[#E4E9F1] 2xl:text-[18px]"
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={i}
                      className="border-x border-[#2A2F3F] px-3 py-3 text-[16px] text-[#C2C9D6] 2xl:text-[18px]"
                    >
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070D1A] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0A1A3A] via-[#08142B] to-[#070D1A]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(#3B5BA8_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8 lg:pb-28">
          <InsightBreadcrumb currentPage="Virtual CISO Services" />
          <h1 className="mt-8 max-w-[960px] text-[26px] font-medium leading-[1.35] text-white sm:text-[40px] 2xl:text-[46px]">
            Virtual CISO Services: Strategic Cybersecurity Leadership for Modern
            Organizations
          </h1>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {regions.map((r) => (
              <li
                key={r}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EEFF] px-3 py-1 text-[13px] font-medium text-[#1F4FB8] sm:text-[14px]"
              >
                <Icon icon="bi:globe" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY LEADERSHIP */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Why Cybersecurity Leadership Defines Business Resilience
        </h2>
        <p className={leadClass}>
          Cybersecurity is no longer limited to firewalls, antivirus tools, or
          isolated IT controls. It has become a fundamental business concern
          that directly impacts revenue, customer trust, regulatory standing,
          operational continuity, and long-term growth. As organizations across
          India, USA, Europe, GCC nations, Singapore, and Australia accelerate
          digital transformation-adopting cloud platforms, SaaS applications,
          remote work models, APIs, data-driven systems, and complex third-party
          ecosystems-the scope and impact of cyber risk have expanded
          dramatically.
        </p>
        <p className={leadClass}>
          Boards, regulators, investors, and customers now expect organizations
          to demonstrate clear ownership of cybersecurity risk. They want to
          know who is accountable, how risks are identified and prioritized, and
          whether leadership understands the business consequences of cyber
          incidents. In many organizations, this responsibility traditionally
          rests with a Chief Information Security Officer (CISO). However,
          hiring and retaining a full-time CISO is often impractical due to cost
          constraints, talent shortages, or rapidly changing business
          requirements.
        </p>
        <p className={leadClass}>
          This reality has led to the growing adoption of{" "}
          <strong className="font-semibold text-white">
            Virtual Chief Information Security Officer (vCISO) services
          </strong>
          . vCISO services provide experienced, executive-level cybersecurity
          leadership on a flexible and scalable basis. Rather than focusing
          solely on technology or compliance checklists, a vCISO aligns
          cybersecurity with business objectives, manages risk pragmatically,
          supports regulatory obligations, and guides organizations through
          incidents and change.
        </p>
        <p className={leadClass}>
          This comprehensive insight by{" "}
          <strong className="font-semibold text-white">ISECURION</strong>{" "}
          presents a complete and practical view of vCISO services - what they
          are, how they work, the value they deliver, and how they apply across
          industries globally. It is written for founders, CXOs, board members,
          compliance leaders, and IT decision-makers seeking clarity,
          confidence, and sustainable cybersecurity leadership.
        </p>
      </section>

      {/* GLOBAL COVERAGE */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Global Virtual CISO Services Coverage</h2>
        <p className={leadClass}>
          ISECURION delivers expert vCISO services across major global markets,
          understanding regional compliance requirements, threat landscapes, and
          business environments.
        </p>
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {coverage.map((c) => (
            <article
              key={c.title}
              className="rounded-[8px] bg-[#0E1522] p-5 pb-8"
            >
              <h3 className="flex items-center gap-2 text-[20px] font-semibold text-[#1F6BFF] sm:text-[22px]">
                <Icon icon="bi:flag" aria-hidden="true" className="shrink-0" />
                {c.title}
              </h3>
              <p className="mt-3 text-[13px] leading-[1.7] text-[#D1D6E0] sm:text-[15px]">
                {c.cities}
              </p>
              <p className="mt-2 text-[13px] leading-[1.7] text-[#C2C9D6] sm:text-[15px]">
                {c.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* WHAT IS VCISO */}
      <section className={sectionClass}>
        <h2 className={h2Class}>What Are Virtual CISO (vCISO) Services?</h2>
        <p className={leadClass}>
          <strong className="font-semibold text-white">
            A Virtual Chief Information Security Officer (vCISO)
          </strong>{" "}
          is a seasoned cybersecurity leader who performs the strategic,
          governance, and leadership responsibilities of a traditional CISO
          without being a permanent, full-time employee. vCISO services are
          delivered through structured, ongoing engagements that provide
          accountability, direction, and executive oversight for an
          organization&apos;s cybersecurity program.
        </p>
        <p className={leadClass}>
          Unlike ad-hoc consultants or purely technical service providers, a
          vCISO operates at the leadership level. The role goes beyond
          vulnerability identification or tool deployment. A vCISO translates
          cyber risk into business language, supports informed decision-making,
          and ensures that security initiatives are aligned with organizational
          priorities across diverse global regulatory environments.
        </p>
        <div className="mt-12 rounded-[10px] border border-[#10263A] bg-[#0A1A28] p-6 sm:p-7">
          <h3 className="flex items-center gap-2 text-[17px] font-bold text-white sm:text-[20px]">
            <Icon icon="mdi:bullseye" aria-hidden="true" />
            Core Objectives of vCISO Services
          </h3>
          <ul className="mt-4 list-disc space-y-1 pl-9 text-[13px] leading-[1.7] text-[#C2C9D6] sm:text-[15px]">
            {coreObjectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
        <p className={`${leadClass} mt-12`}>
          A vCISO acts as a trusted advisor, risk leader, and bridge between
          technical teams and business leadership, with deep understanding of
          regional threat landscapes and compliance obligations.
        </p>
      </section>

      {/* COMPARISON */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          vCISO vs Traditional CISO vs Security Consulting
        </h2>
        <p className={leadClass}>
          Organizations often struggle to decide whether they need a full-time
          CISO, a consultant, or a vCISO. The differences are practical rather
          than theoretical.
        </p>
        <DataTable
          headers={[
            "Aspect",
            "Traditional CISO",
            "Security Consultant",
            "vCISO Services",
          ]}
          rows={comparisonRows}
        />
        <p className={`${leadClass} mt-12`}>
          This balance of leadership depth, flexibility, cost efficiency, and
          global compliance expertise is why organizations across India, USA,
          Europe, GCC, Singapore, and Australia are adopting vCISO services as a
          long-term cybersecurity leadership model.
        </p>
      </section>

      {/* WHY ADOPTING */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Why Organizations Globally Are Adopting vCISO Services
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {adoptionDrivers.map(([title, text]) => (
            <article key={title} className={outlineCardClass}>
              <h3 className={outlineTitleClass}>{title}</h3>
              <p className={outlineTextClass}>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* SCOPE */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Comprehensive Scope of Virtual CISO (vCISO) Services
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {scope.map(([title, text]) => (
            <article key={title} className={outlineCardClass}>
              <h3 className={outlineTitleClass}>{title}</h3>
              <p className={outlineTextClass}>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Flexible vCISO Engagement Models</h2>
        <p className={leadClass}>
          Organizations engage vCISO services in different ways based on size,
          maturity, geographic spread, and risk exposure.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {engagementModels.map((m) => (
            <article key={m.title} className="rounded-[6px] bg-[#0B1019] p-4">
              <h3 className="flex items-center gap-2 text-[15px] font-semibold text-white sm:text-[16px]">
                <Icon
                  icon={m.icon}
                  aria-hidden="true"
                  className={`shrink-0 ${m.color}`}
                />
                {m.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.7] text-[#D1D6E0] sm:text-[14px]">
                {m.text}
              </p>
              <p className="mt-2 text-[13px] leading-[1.7] text-[#A9B2C3] sm:text-[14px]">
                <strong className="font-semibold text-[#D1D6E0]">
                  Best for:
                </strong>{" "}
                {m.bestFor}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <DataTable
            headers={[
              "Engagement Model",
              "Level of Involvement",
              "Best Suited For",
            ]}
            rows={modelRows}
          />
        </div>
      </section>

      {/* LIFECYCLE */}
      <section className={sectionClass}>
        <h2 className={h2Class}>vCISO Engagement Lifecycle</h2>
        <ol className="relative mt-12">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[17px] top-0 w-px bg-[#2A3445] md:left-1/2"
          />
          {lifecycle.map(([title, text], i) => {
            const num = String(i + 1).padStart(2, "0");
            const left = i % 2 === 0;
            return (
              <li
                key={title}
                className="relative grid grid-cols-[36px_1fr] gap-5 pb-12 md:grid-cols-[1fr_36px_1fr] md:gap-10"
              >
                <div
                  className={`${left ? "md:col-start-1 md:text-right" : "md:col-start-3"} col-start-2 row-start-1`}
                >
                  <p className="text-[13px] tracking-[0.12em] text-[#19D3B4] sm:text-[15px]">
                    Phase {num}
                  </p>
                  <h3 className="mt-2 text-[18px] font-medium text-white sm:text-[22px]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.75] text-[#B9C1CF] sm:text-[15px]">
                    {text}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="relative col-start-1 row-start-1 flex size-9 items-center justify-center border border-[#1F8F72] bg-[#071712] text-[11px] text-[#19D3B4] md:col-start-2"
                >
                  {num}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      {/* INDUSTRIES */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Industry-Specific vCISO Services Across Global Markets
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <article
              key={ind.title}
              className="rounded-[8px] bg-[#0E1522] py-6 pr-6"
            >
              <h3 className="border-l-2 border-[#19D3B4] pl-6 text-[16px] font-medium text-white sm:text-[18px]">
                {ind.title}
              </h3>
              <ul className="mt-5 list-disc space-y-1 pl-10 text-[13px] leading-[1.7] text-[#C2C9D6] sm:text-[15px]">
                {ind.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className={`${leadClass} mt-10`}>
          ISECURION provides industry-tailored vCISO services aligned with
          sector-specific risks, regulations, and business models across India,
          USA, Europe, GCC, Singapore, and Australia.
        </p>
      </section>

      {/* HOW ISECURION DELIVERS */}
      <section className={sectionClass}>
        <h2 className={h2Class}>How ISECURION Delivers Global vCISO Services</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {delivery.map(([title, text]) => (
            <article key={title} className={outlineCardClass}>
              <h3 className={outlineTitleClass}>{title}</h3>
              <p className={outlineTextClass}>{text}</p>
            </article>
          ))}
        </div>
        <p className={`${leadClass} mt-10`}>
          ISECURION&apos;s vCISO services combine strategic vision, governance
          expertise, and practical execution to deliver sustainable
          cybersecurity leadership across India, USA, Europe, GCC, Singapore,
          and Australia.
        </p>
      </section>

      {/* KEY BENEFITS */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Key Benefits of Virtual CISO Services</h2>
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <article
              key={b.title}
              className="flex flex-col items-center rounded-[6px] bg-[#0D1020] px-5 py-7 text-center"
            >
              <Icon
                icon={b.icon}
                aria-hidden="true"
                className={`text-[46px] ${b.color}`}
              />
              <h3 className="mt-4 text-[18px] font-semibold text-white sm:text-[22px]">
                {b.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.75] text-[#C2C9D6] sm:text-[15px]">
                {b.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* BEST PRACTICES */}
      <section className={sectionClass}>
        <h2 className={h2Class}>
          Best Practices for Successful Global vCISO Engagement
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {bestPractices.map(([title, text]) => (
            <article
              key={title}
              className="rounded-[6px] border border-[#2A3040] p-5"
            >
              <h3 className="flex items-center gap-2 text-[16px] font-semibold text-white sm:text-[18px]">
                <Icon
                  icon="bi:check-circle"
                  aria-hidden="true"
                  className="shrink-0 text-[#1F9D55]"
                />
                {title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.75] text-[#B9C1CF] sm:text-[15px]">
                {text}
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
            <br className="hidden sm:block" /> Virtual CISO Services
          </>
        }
        faqs={faqs}
      />
    </main>
  );
}

export default Page;
