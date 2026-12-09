import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import herobackground from "../../../assets/insights/aerospacebackground/aerospacebackground.png";
import { Icon } from "@iconify/react";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";

export const aerospaceRisks = [
  {
    title: "Safety-Critical Operations",
    icon: "bi:shield-exclamation",
    color: "text-[#EF4444]",
    description:
      "Cyber vulnerabilities in navigation, manufacturing controls, or operational networks create real-world physical safety risks.",
  },
  {
    title: "High-Value IP",
    icon: "bi:lock",
    color: "text-[#FACC15]",
    description:
      "Sensitive design data, engineering models, proprietary algorithms, and manufacturing processes are prime espionage targets.",
  },
  {
    title: "Complex Supply Chains",
    icon: "bi:diagram-3",
    color: "text-[#3B82F6]",
    description:
      "Multi-tier vendor ecosystems and technology partners create numerous integration points and exposure risks.",
  },
  {
    title: "Digital Transformation",
    icon: "bi:cloud-arrow-up",
    color: "text-[#22D3EE]",
    description:
      "Cloud platforms, connected production systems, embedded software, and remote access blur IT-OT boundaries.",
  },
];

export const aerospaceThreats = [
  {
    title: "Network Intrusion & Lateral Movement",
    description:
      "Attackers gain initial access and move laterally across aerospace networks to reach high-value targets.",
  },
  {
    title: "Application-Level Vulnerabilities",
    description:
      "Exploits in engineering portals, operational dashboards, APIs, and custom aerospace applications.",
  },
  {
    title: "Cloud Misconfigurations",
    description:
      "Exposed data, weak access controls, and insecure cloud workloads in aerospace engineering platforms.",
  },
  {
    title: "Weak Authentication & Access Controls",
    description:
      "Insufficient authentication mechanisms and privileged access management vulnerabilities.",
  },
  {
    title: "Firmware & Embedded System Exploits",
    description:
      "Vulnerabilities in avionics firmware, control systems, and embedded aerospace components.",
  },
  {
    title: "Social Engineering & Credential Compromise",
    description:
      "Targeted phishing campaigns and credential theft aimed at aerospace personnel with privileged access.",
  },
];

export const oversightCards = [
  {
    title: "Growing Cybersecurity Oversight",
    icon: "bi:clipboard-check",
    color: "text-[#0D6EFD]",
    intro:
      "Aerospace organizations operate under strict regulatory scrutiny. While safety standards have long been enforced, cybersecurity is now increasingly embedded into regulatory and contractual requirements.",
    listLabel: "Organizations must demonstrate:",
    items: [
      "Secure system design and architecture",
      "Risk-based security controls implementation",
      "Periodic security testing and validation",
      "Incident preparedness and response capability",
    ],
  },
  {
    title: "Cybersecurity Framework Alignment",
    icon: "bi:diagram-3",
    color: "text-[#198754]",
    intro:
      "Aerospace organizations typically align with multiple cybersecurity and governance frameworks covering:",
    items: [
      "Information security management systems",
      "Risk assessment and mitigation processes",
      "Secure software development lifecycles",
      "Supply-chain security requirements",
      "Incident reporting and response protocols",
      "Continuous monitoring and compliance validation",
    ],
  },
];
export const pentestValue = [
  {
    title: "Actual Exploitability",
    description:
      "Proof that vulnerabilities can be exploited in the specific aerospace environment",
  },
  {
    title: "Business & Safety Impact",
    description:
      "Understanding consequences to operations, safety systems, and mission integrity",
  },
  {
    title: "Privilege Escalation Scenarios",
    description:
      "Pathways attackers could use to gain elevated access to critical systems",
  },
  {
    title: "Chained Vulnerabilities",
    description: "Multiple weaknesses combined to achieve deeper compromise",
  },
];
export const vaptRequirements = [
  {
    requirement: "Embedded Systems & Firmware Testing",
    consideration:
      "Security assessment of avionics, control systems, sensors, and embedded aerospace components",
  },
  {
    requirement: "Restricted Testing Windows",
    consideration:
      "Testing scheduled during planned maintenance or non-critical periods to protect safety and operations",
  },
  {
    requirement: "Safety-Critical System Segmentation",
    consideration:
      "Clear boundaries between safety-critical and non-critical systems with appropriate testing protocols",
  },
  {
    requirement: "Secure Communication Protocols",
    consideration:
      "Testing aerospace-specific protocols, encrypted communications, and data exchange mechanisms",
  },
  {
    requirement: "Compliance-Aligned Reporting",
    consideration:
      "Documentation mapped to regulatory frameworks and audit requirements with executive summaries",
  },
  {
    requirement: "OT Environment Awareness",
    consideration:
      "Understanding operational technology constraints, production dependencies, and safety implications",
  },
];
export const complianceInfo = [
  {
    title: "Audit Readiness and Evidence",
    icon: "bi:journal-check",
    color: "text-[#0D6EFD]",
    intro:
      "Regulatory audits increasingly require demonstrable proof of cybersecurity effectiveness. VAPT provides:",
    items: [
      "Structured risk assessment reports",
      "Control validation evidence and test results",
      "Remediation tracking and closure verification",
      "Executive-level security posture summaries",
    ],
    footer:
      "This significantly simplifies audit preparation and certification processes for aerospace organizations.",
  },
  {
    title: "Continuous Compliance Requirements",
    icon: "bi:arrow-repeat",
    color: "text-[#198754]",
    intro:
      "Cybersecurity compliance is no longer a one-time exercise. Aerospace organizations must demonstrate ongoing security maturity through:",
    items: [
      "Periodic VAPT assessment cycles",
      "Change-based re-testing after system updates",
      "Continuous risk assessment programs",
      "Incident simulation and preparedness exercises",
    ],
    footer:
      "This creates demand for long-term cybersecurity partnerships rather than one-off assessments.",
  },
];
export const aerospaceChallenges = [
  {
    title: "Limited Internal Cybersecurity Expertise",
    icon: "bi:person-square",
    color: "text-[#FACC15]",
    description:
      "Shortage of aerospace-specialized cybersecurity professionals with OT and safety-critical systems knowledge",
  },
  {
    title: "Legacy Systems & Infrastructure",
    icon: "bi:pc-display",
    color: "text-[#D1D1D1]",
    description:
      "Older aerospace systems not designed with modern cybersecurity controls or secure-by-design principles",
  },
  {
    title: "Rapid Scaling Without Security-by-Design",
    icon: "bi:graph-up-arrow",
    color: "text-[#3B82F6]",
    description:
      "Fast growth in capabilities and operations outpacing security infrastructure development",
  },
  {
    title: "Compliance Pressure from Global Customers",
    icon: "bi:globe",
    color: "text-[#3B82F6]",
    description:
      "International aerospace partners and customers requiring rigorous cybersecurity assurance",
  },
];
export const aerospaceHub = {
  heading: "Bangalore as a Strategic Aerospace Hub",
  intro:
    "Bangalore hosts a dense concentration of aerospace engineering, research & development, manufacturing operations, and technology innovation centers. Organizations operating in this ecosystem include:",
  items: [
    "Aerospace R&D and engineering organizations",
    "Aircraft and component manufacturing facilities",
    "Avionics and embedded systems developers",
    "Unmanned aerial vehicle (UAV) and drone technology companies",
    "Space technology and satellite system providers",
    "Aerospace supply chain and logistics operations",
  ],
  closing:
    "While this concentration drives innovation and collaboration, it also increases exposure to cyber threats. Organizations must meet global cybersecurity expectations to remain competitive, secure contracts, and maintain customer trust.",
};

export const riskAreas = [
  {
    title: "Network & Infrastructure Security",
    icon: "bi:hdd-network",
    color: "text-[#3B82F6]",
    items: [
      "External attack surface exposure assessment",
      "Internal privilege escalation risks",
      "Remote access security validation",
      "Network segmentation effectiveness testing",
      "VPN and secure connectivity analysis",
    ],
  },
  {
    title: "Application & Platform Security",
    icon: "bi:window-desktop",
    color: "text-[#22C55E]",
    items: [
      "Engineering portal security testing",
      "Operational dashboard vulnerabilities",
      "API security and integration testing",
      "Cloud workload security assessment",
      "Web application penetration testing",
    ],
  },
  {
    title: "Embedded Systems & OT Security",
    icon: "bi:cpu",
    color: "text-[#FACC15]",
    items: [
      "Firmware vulnerability assessment",
      "Authentication and authorization testing",
      "Communication protocol weaknesses",
      "Unauthorized control path identification",
      "Industrial control system security",
    ],
  },
  {
    title: "Human-Centric Risks",
    icon: "bi:people-fill",
    color: "text-[#22D3EE]",
    items: [
      "Phishing susceptibility assessment",
      "Credential hygiene evaluation",
      "Privileged access misuse scenarios",
      "Social engineering testing",
      "Security awareness insights",
    ],
  },
];

function AerospaceVaptComplianceIndia() {
  return (
    <div className="bg-[#060D1B]">
      {/* hero section  */}
      <section
        className="relative bg-cover bg-center bg-no-repeat py-16 sm:py-20"
        style={{ backgroundImage: `url(${herobackground.src})` }}
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10 relative">
          <div className="space-y-4 text-center">
            <InsightBreadcrumb currentPage="Aerospace VAPT & Compliance" />
            <h1 className="mx-auto max-w-3xl text-[#FFFFFF]">
              VAPT &amp; Compliance in the Aerospace Industry: Securing
              Safety-Critical Systems in a Digital Era
            </h1>
          </div>
        </div>
      </section>
      {/* Introduction: Aerospace Cybersecurity in the Digital Transformation Era  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Introduction: Aerospace Cybersecurity in the Digital
                Transformation Era
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                The aerospace industry is experiencing unprecedented digital
                transformation. From cloud-based engineering platforms and
                connected manufacturing systems to embedded avionics and
                data-driven operations, technology now underpins every aspect of
                how aerospace organizations design, build, and operate complex
                systems.
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                While this digital evolution delivers remarkable efficiency and
                innovation, it simultaneously introduces a rapidly expanding
                cyber attack surface. For aerospace organizations, cybersecurity
                incidents transcend data loss or operational downtime - they
                directly threaten safety, regulatory compliance, intellectual
                property protection, and national security.
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                This is where{" "}
                <span className="text-[#FFFFFF] font-semibold">
                  Vulnerability Assessment & Penetration Testing (VAPT)
                </span>{" "}
                and{" "}
                <span className="text-[#FFFFFF] font-semibold">
                  cybersecurity compliance
                </span>{" "}
                become mission-critical capabilities. This comprehensive guide
                explores why aerospace companies in Bangalore, Mumbai, Delhi,
                and across India must prioritize VAPT and compliance, the unique
                cyber risks they face, and how structured cybersecurity programs
                enable resilience, safety assurance, and regulatory confidence.
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                <span className="text-[#FFFFFF] font-semibold">ISECURION</span>{" "}
                specializes in aerospace-focused VAPT and compliance services,
                helping organizations identify vulnerabilities, validate
                security controls, and achieve audit-ready compliance for
                safety-critical and regulated aerospace environments.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      {/* Why Aerospace Is a High-Risk Cybersecurity Industry  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="text-[#FEFEFE]">
              Why Aerospace Is a High-Risk Cybersecurity Industry
            </h2>
          </Animation>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-10">
            {aerospaceRisks.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="flex flex-col items-center rounded-lg border border-[#DADADA0A] bg-[#060D1B] px-6 py-8 text-center"
              >
                <Icon
                  icon={item.icon}
                  className={`mb-4 h-10 w-10 ${item.color}`}
                />
                <h3 className="mb-3 text-base sm:text-lg font-bold text-white ">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base font-normal leading-relaxed text-[#FFFFFF]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="mt-8 flex items-center gap-3 rounded-[10px] p-5 bg-[#FBBF2412] border-l-4 border-[#C8912A]">
              <span>
                <Icon
                  icon="bi:exclamation-triangle-fill"
                  className="text-[#FBBF24] text-2xl"
                />
              </span>
              <p className="sectionDescription text-[#D1D1D1]">
                <span className="text-[#FFFFFF]"> Critical Insight:</span>{" "}
                Unlike many industries, aerospace cybersecurity is not just
                about protecting information - it's about protecting lives,
                assets, and mission integrity. Continuous vulnerability testing
                is essential.
              </p>
            </div>
          </Animation>
        </div>
      </section>
      {/* Aerospace Cyber Threat Landscape  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">
                Aerospace Cyber Threat Landscape
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Aerospace organizations face sophisticated, targeted cyber
                threats designed to remain undetected for extended periods.
                Understanding these threats is essential for effective security
                planning.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-10">
            {aerospaceThreats.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-white/10 bg-[#060D1B] p-6 sm:p-8"
              >
                <h3 className="mb-3 text-base sm:text-lg font-bold text-white ">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#9AA6CB] ">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* IT-OT Convergence Risks in Aerospace  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-4">
          <h2 className="text-[#FEFEFE]">
            IT-OT Convergence Risks in Aerospace
          </h2>
          <p className="sectionDescription text-[#D1D1D1]">
            Manufacturing systems, testing platforms, and operational
            environments that were once air-gapped are now interconnected for
            efficiency and visibility. This IT-OT convergence introduces
            critical exposure:
          </p>
          <div className="space-y-1">
            <p className="sectionDescription text-[#D1D1D1]">
              <span className="font-semibold">
                Unauthorized access to operational systems:
              </span>{" "}
              Network pathways between IT and production environments
            </p>
            <p className="sectionDescription text-[#D1D1D1]">
              <span className="font-semibold">
                Disruption of production processes
              </span>{" "}
              Cyber attacks impacting aerospace manufacturing and assembly
              operations
            </p>
            <p className="sectionDescription text-[#D1D1D1]">
              <span className="font-semibold">
                Manipulation of sensor data and telemetry:
              </span>{" "}
              Tampering with critical measurement and control systems
            </p>
            <p className="sectionDescription text-[#D1D1D1]">
              <span className="font-semibold">Safety system compromise:</span>{" "}
              Risks to safety-critical control and monitoring systems
            </p>
          </div>
          <p className="sectionDescription text-[#D1D1D1]">
            Effective VAPT programs must include OT-aware testing methodologies
            that prioritize safety, availability, and operational continuity
            alongside security.
          </p>
        </div>
      </section>
      {/* Regulatory and Compliance Expectations in Aerospace  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="text-[#FEFEFE] max-w-4xl">
              Regulatory and Compliance Expectations in Aerospace
            </h2>
          </Animation>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-10">
            {oversightCards.map((card, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={card.title}
                className="rounded-2xl border border-[#DADADA0A] bg-[#060D1B] p-6 sm:p-8"
              >
                <Icon
                  icon={card.icon}
                  className={`mb-6 h-10 w-10 ${card.color}`}
                />

                <h3 className="mb-3 text-base sm:text-lg font-bold text-white">
                  {card.title}
                </h3>
                <p className="mb-5 text-sm sm:text-base font-normal leading-relaxed text-[#D1D1D1]">
                  {card.intro}
                </p>

                {card.listLabel && (
                  <p className="mb-3 text-sm font-semibold text-[#D1D1D1]">
                    {card.listLabel}
                  </p>
                )}

                <ul className="flex flex-col gap-2 ml-3 sm:ml-8">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm font-normal text-[#D1D1D1]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D1D1D1]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="bg-[#22D3EE12] border-l-4 border-[#0FEADB] rounded-[10px] p-5 space-y-2 mt-10">
              <p className="text-base font-semibold text-[#FFFFFF]">
                VAPT as Compliance Validation
              </p>
              <p className="text-[15px] font-normal text-[#D1D1D1]">
                VAPT acts as a technical validation mechanism, ensuring that
                documented security controls are effective in real-world attack
                scenarios. Failure to meet cybersecurity expectations can result
                in audit findings, contractual barriers, and operational delays.
              </p>
            </div>
          </Animation>
        </div>
      </section>
      {/* Role of VAPT in Aerospace Cybersecurity  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">
              Role of VAPT in Aerospace Cybersecurity
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Automated vulnerability scanning identifies known weaknesses based
              on signature databases and configuration checks. However, it does
              not demonstrate how an attacker could exploit these
              vulnerabilities in combination to achieve real business or safety
              impact.
            </p>
            <p className="sectionDescription text-[#D1D1D1]">
              <span className="text-[#FFFFFF]">
                Penetration testing goes significantly further
              </span>{" "}
              by simulating real-world attack paths and revealing:
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-10">
            {pentestValue.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="flex items-start gap-4 rounded-lg border border-white/10 bg-[#060D1B] px-5 py-4"
              >
                <Icon
                  icon="bi:check-circle-fill"
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#1F9D5C]"
                />
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/70">
                    {item.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Aerospace-Specific VAPT Requirements  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">
                Aerospace-Specific VAPT Requirements
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Effective VAPT for aerospace organizations must address unique
                industry considerations that generic penetration testing
                approaches often miss:
              </p>
            </div>
          </Animation>
          <Animation>
            <div className="hidden overflow-hidden md:block mt-10">
              <table className="w-full table-fixed border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#C98BEE] text-[#0A1020]">
                    <th className="w-[36%] border-r border-white/20 px-5 py-4 font-semibold">
                      VAPT Requirement
                    </th>
                    <th className="px-5 py-4 font-semibold">
                      Aerospace-Specific Consideration
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {vaptRequirements.map((row) => (
                    <tr key={row.requirement} className="align-top">
                      <td className="border-r border-white/20 px-5 py-3.5 font-semibold text-white/90">
                        {row.requirement}
                      </td>
                      <td className="px-5 py-3.5 text-white/70">
                        {row.consideration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Animation>

          {/* Mobile: cards */}
          <Animation>
            <div className="flex flex-col gap-4 md:hidden mt-10">
              {vaptRequirements.map((row) => (
                <div
                  key={row.requirement}
                  className="overflow-hidden rounded-lg border border-white/10 bg-[#060D1B]"
                >
                  <h3 className="bg-[#C98BEE] px-4 py-3 text-sm font-semibold text-[#0A1020]">
                    {row.requirement}
                  </h3>
                  <div className="px-4 py-3">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#C98BEE]">
                      Aerospace-Specific Consideration
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                      {row.consideration}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Animation>
        </div>
      </section>
      {/* VAPT as a Compliance Enabler for Aerospace Organizations  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <h2 className="text-[#FEFEFE] max-w-3xl">
            VAPT as a Compliance Enabler for Aerospace Organizations
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-10">
            {complianceInfo.map((card, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={card.title}
                className="rounded-2xl border border-[#D1D1D124] bg-[#060D1B] p-6 sm:p-8"
              >
                <Icon
                  icon={card.icon}
                  className={`mb-6 h-10 w-10 ${card.color}`}
                />

                <h3 className="mb-3 text-base sm:text-lg font-semibold text-white ">
                  {card.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-[#D1D1D1]">
                  {card.intro}
                </p>

                <ul className="mb-5 flex flex-col gap-2">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm font-normal flex items-center gap-3  text-[#D1D1D1]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D1D1D1]" />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  {card.footer}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Aerospace Cybersecurity Challenges in India */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">
              Aerospace Cybersecurity Challenges in India
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              India's aerospace ecosystem is expanding rapidly across
              engineering, manufacturing, unmanned aerial systems, satellite
              technology, and space exploration. However, many organizations
              face significant challenges:
            </p>
          </div>
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 mt-10">
            {aerospaceChallenges.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="bg-[#0B15301F] rounded-md p-5"
              >
                <div className="mb-2 flex items-center gap-2.5">
                  <Icon
                    icon={item.icon}
                    className={`h-4 w-4 shrink-0 ${item.color}`}
                  />
                  <h3 className="text-base  font-semibold text-[#D1D1D1] sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <p className="text-[#D1D1D1] sectionDescription mt-8">
            These factors make structured VAPT and compliance programs essential
            for Indian aerospace organizations to remain competitive and
            trusted.
          </p>
        </div>
      </section>

      {/* Bangalore as a Strategic Aerospace Hub */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-5">
            <h2 className="text-[#FEFEFE]">{aerospaceHub.heading}</h2>

            <p className="sectionDescription text-[#D1D1D1]">
              {aerospaceHub.intro}
            </p>

            <ul className="flex flex-col gap-2">
              {aerospaceHub.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-normal text-[#D1D1D1] sm:text-base"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D1D1D1]" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="sectionDescription text-[#D1D1D1]">
              {aerospaceHub.closing}
            </p>
          </div>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <h2 className="max-w-2xl text-[#FEFEFE]">
            Key Aerospace Cyber Risk Areas Addressed by VAPT
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {riskAreas.map((area, index) => (
              <AnimatedCard
                key={area.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#D1D1D124] bg-[#060D1B] p-6"
              >
                <Icon
                  icon={area.icon}
                  className={`mx-auto mb-5 h-8 w-8 ${area.color}`}
                />
                <h3 className="mb-5 text-center text-base font-semibold text-white sm:text-lg">
                  {area.title}
                </h3>

                <ul className="flex flex-col gap-2">
                  {area.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-xs font-normal leading-relaxed text-[#D1D1D1] sm:text-sm"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#D1D1D1]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </AnimatedCard>
            ))}
          </div>

          <p className="sectionDescription mt-10 text-[#D1D1D1]">
            Advanced VAPT programs integrate technical testing with social
            engineering assessments and security awareness insights for
            comprehensive aerospace risk coverage.
          </p>
        </div>
      </section>
    </div>
  );
}

export default AerospaceVaptComplianceIndia;
