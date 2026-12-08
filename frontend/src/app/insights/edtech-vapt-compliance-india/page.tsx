import React from "react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { Icon } from "@iconify/react";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";
import herobackgroundimage from "../../../assets/insights/edtech-vapt-compliance-india/Overlay-Blur.png";

const edtechCards = [
  {
    title: "Bangalore: The EdTech Capital of India",
    icon: "bi:building",
    intro:
      "Bangalore is home to some of India's largest EdTech platforms and SaaS-based education providers serving millions of students globally:",
    items: [
      "Cloud-hosted learning platforms",
      "AI-based assessment tools",
      "Video streaming infrastructure",
      "Payment processing systems",
      "Large-scale user databases",
    ],
    noteLabel: "Reality:",
    note: "While digital growth drives scale and efficiency, it also expands the attack surface significantly.",
  },
  {
    title: "The New Digital Campus Model",
    icon: "akar-icons:laptop-device",
    intro:
      "Modern educational institutions rely on interconnected digital systems:",
    items: [
      "Learning Management Systems (LMS)",
      "Student Information Systems (SIS)",
      "Online examination platforms",
      "Digital attendance systems",
      "Fee payment gateways",
      "Faculty collaboration portals",
      "Mobile learning applications",
      "Research databases",
    ],
    noteLabel: "Challenge:",
    note: "Each digital integration introduces new vulnerabilities if not properly tested and secured.",
  },
];
export const riskFactors = [
  {
    title: "Massive Sensitive Data Volume",
    description:
      "Student PII, Aadhaar numbers, academic records, financial transactions, health information, parent details, research IP, and examination question banks.",
  },
  {
    title: "Distributed User Base",
    description:
      "Students, faculty, administrative staff, external vendors, parents, and alumni - each category increases potential entry points.",
  },
  {
    title: "Legacy Infrastructure",
    description:
      "Many institutions operate outdated systems with unpatched software, weak encryption, poor access controls, and outdated firewall rules.",
  },
  {
    title: "High-Risk Periods",
    description:
      "Online examinations, admission cycles, results publication, and fee payment deadlines create vulnerability windows for DDoS and ransomware attacks.",
  },
];
export const threats = [
  {
    title: "Ransomware Attacks",
    description:
      "Encryption of critical academic data, examination systems, and institutional databases with ransom demands during peak academic periods.",
  },
  {
    title: "Phishing & Social Engineering",
    description:
      "Targeted credential theft campaigns exploiting students and faculty who often lack cybersecurity awareness.",
  },
  {
    title: "Cloud Data Leakage",
    description:
      "Misconfigured cloud storage exposing student records, academic data, and institutional information publicly.",
  },
  {
    title: "Insider Threats",
    description:
      "Accidental data sharing or malicious behavior by employees with privileged access to sensitive systems.",
  },
  {
    title: "DDoS Attacks",
    description:
      "Distributed denial of service targeting examination portals and admission systems during critical periods.",
  },
  {
    title: "Identity Theft & Fraud",
    description:
      "Exploitation of student data for identity fraud, fake certifications, and financial crimes.",
  },
];
const whyEdtech = [
  {
    title: "Vulnerability Assessment (VA)",
    icon: "bx:search-alt",
    intro:
      "Vulnerability Assessment systematically identifies security weaknesses across:",
    items: [
      "Learning Management Systems (Moodle, Canvas, Blackboard)",
      "Student Information Systems and portals",
      "Mobile learning applications (Android & iOS)",
      "APIs and integrations (payment, video, analytics)",
      "Cloud infrastructure (AWS, Azure, GCP)",
      "Campus networks and servers",
      "Examination and assessment platforms",
    ],

    note: "VA helps educational institutions understand where they are exposed before attackers exploit those gaps during critical academic periods.",
  },
  {
    title: "Penetration Testing (PT)",
    icon: "charm:octagon-warning",
    intro:
      "Penetration Testing simulates real-world attacks by ethically exploiting vulnerabilities to determine:",
    items: [
      "Whether unauthorized access to student data is possible",
      "If grade manipulation can occur",
      "How attackers could disrupt examinations",
      "Whether payment systems can be compromised",
      "The real business impact of security flaws",
    ],

    note: "For educational institutions, PT is essential for accreditation, enterprise partnerships, and demonstrating data protection compliance to students and parents.",
  },
];
export const testingServices = [
  {
    heading: "Web Application Penetration Testing",
    items: [
      "Student portals and dashboards",
      "LMS platforms (Moodle, Canvas, custom)",
      "Admission and enrollment systems",
      "Faculty and admin interfaces",
      "Alumni portals",
    ],
    noteLabel: "Common risks:",
    note: "SQL injection, XSS, broken authentication, insecure session management, privilege escalation",
  },
  {
    heading: "Mobile App Security Testing",
    items: [
      "Android and iOS learning apps",
      "Student engagement applications",
      "Mobile examination platforms",
      "Parent communication apps",
    ],
    noteLabel: "Testing includes:",
    note: "Insecure data storage, reverse engineering risks, API security, encryption validation",
  },
  {
    heading: "API & Integration Security Testing",
    items: [
      "Payment gateway integrations",
      "Video conferencing APIs (Zoom, Teams)",
      "CRM and marketing tool connections",
      "Analytics platform integrations",
      "Third-party content providers",
    ],
    noteLabel: "Risks addressed:",
    note: "Broken authorization, data exposure, rate limiting failures, injection attacks",
  },
  {
    heading: "Cloud Security Assessment",
    items: [
      "AWS, Azure, or GCP infrastructure",
      "Cloud-hosted LMS platforms",
      "SaaS-based educational tools",
      "Cloud storage for academic data",
    ],
    noteLabel: "Focus areas:",
    note: "IAM misconfigurations, storage security, encryption gaps, publicly exposed databases",
  },
  {
    heading: "Network & Campus Infrastructure VAPT",
    items: [
      "Internal network segmentation",
      "External perimeter defenses",
      "Wi-Fi security audits",
      "Server hardening assessment",
      "VPN and remote access security",
    ],
    noteLabel: "Identifies:",
    note: "Firewall misconfigurations, open ports, weak passwords, lateral movement risks",
  },
  {
    heading: "Online Examination Platform Security",
    items: [
      "Exam proctoring systems",
      "Question bank security",
      "Answer submission integrity",
      "Anti-cheating mechanisms",
      "Result tampering prevention",
    ],
    noteLabel: "Prevents:",
    note: "Grade manipulation, exam disruption, question leak, unauthorized access during examinations",
  },
];
export const complianceCards = [
  {
    title: "IT Act 2000 & Reasonable Security Practices",
    icon: "bi:shield-lock",
    intro:
      "The Information Technology Act mandates implementation of reasonable security practices for organizations handling sensitive personal data, including:",
    lists: [
      {
        items: [
          "Security policies and procedures",
          "Access control mechanisms",
          "Data encryption standards",
          "Regular security audits",
          "Incident response protocols",
        ],
      },
    ],
    footer:
      "Applicability: All educational institutions storing student data electronically must comply.",
  },
  {
    title: "Digital Personal Data Protection (DPDP) Act",
    icon: "bi:shield-lock",
    intro:
      "India's DPDP Act establishes requirements for handling personal data, particularly important for educational institutions:",
    lists: [
      {
        items: [
          "Lawful processing of student data",
          "Purpose limitation and data minimization",
          "Parental consent for minor data",
          "Data breach notification obligations",
          "Rights to access and erasure",
        ],
      },
    ],
    footer:
      "Impact: Non-compliance can result in significant penalties and reputational damage.",
  },
  {
    title: "ISO 27001 for Educational Institutions",
    icon: "cil:badge",
    intro:
      "ISO 27001 establishes an Information Security Management System (ISMS) and provides:",
    lists: [
      {
        items: [
          "Structured security governance framework",
          "Risk-based approach to security",
          "Systematic control implementation",
          "Continuous improvement processes",
          "Third-party validated compliance",
        ],
      },
    ],
    footer:
      "Benefits: Enhanced institutional credibility, improved governance, competitive advantage for partnerships.",
  },
  {
    title: "SOC 2 Compliance",
    icon: "streamline-flex:hierarchy-2",
    intro:
      "SOC 2 is essential for SaaS-based EdTech platforms, particularly those serving:",
    lists: [
      {
        items: [
          "International markets",
          "Enterprise educational clients",
          "Government institutions",
        ],
      },
      {
        label: "Focus areas:",
        items: [
          "Security controls and monitoring",
          "System availability and uptime",
          "Data confidentiality protection",
          "Privacy compliance for student data",
        ],
      },
    ],
  },
  {
    title: "PCI DSS Compliance",
    icon: "akar-icons:wallet",
    intro:
      "Mandatory for educational institutions and EdTech platforms processing online fee payments or tuition transactions through credit/debit cards.",
    lists: [
      {
        label: "Requirements include:",
        twoColumns: true,
        items: [
          "Secure network architecture",
          "Cardholder data protection",
          "Vulnerability management programs",
          "Strong access control measures",
          "Regular security testing",
          "Information security policies",
        ],
      },
    ],
  },
];

export const vaptMethodologies = [
  {
    heading: "Black Box Testing",
    intro:
      "Simulates external attackers with no internal knowledge of systems.",
    items: [
      "Tests from student/public perspective",
      "No access to source code or architecture",
      "Identifies externally visible vulnerabilities",
      "Mimics real-world attack scenarios",
      "Best for public-facing portals and LMS",
    ],
  },
  {
    heading: "Grey Box Testing",
    intro:
      "Tests authenticated user scenarios including student, faculty, and admin roles.",
    items: [
      "Partial system knowledge provided",
      "Tests as different user types",
      "Validates role-based access controls",
      "Identifies privilege escalation risks",
      "Best for insider threat simulation",
    ],
  },
  {
    heading: "White Box Testing",
    intro:
      "Comprehensive testing with full system visibility for compliance and certification.",
    items: [
      "Complete access to source code",
      "Architecture and design documentation",
      "Deep vulnerability analysis",
      "Code-level security assessment",
      "Best for ISO 27001 and SOC 2 audits",
    ],
  },
];

export const edtechSupport = [
  {
    title: "Comprehensive VAPT Programs",
    description:
      "Web, mobile, API, cloud, network, and examination platform testing tailored for education sector.",
  },
  {
    title: "ISO 27001 & SOC 2 Implementation",
    description:
      "Complete certification support from gap analysis to audit readiness.",
  },
  {
    title: "DPDP & PCI DSS Compliance",
    description:
      "Student data protection and payment security compliance expertise.",
  },
  {
    title: "Cloud Security Audits",
    description:
      "Specialized testing for AWS, Azure, and GCP educational infrastructure.",
  },
  {
    title: "Security Awareness Training",
    description:
      "Faculty and staff cybersecurity education programs and phishing simulations.",
  },
  {
    title: "Audit-Ready Reporting",
    description:
      "Comprehensive documentation and re-testing for accreditation compliance.",
  },
];

export const edtechChallenges = [
  {
    title: "Frequent Partner Audits",
    description:
      "Regular security assessments from schools, universities, and enterprise clients.",
  },
  {
    title: "Rapid Product Development",
    description:
      "Fast innovation cycles requiring security without slowing time-to-market.",
  },
  {
    title: "Enterprise Sales Requirements",
    description: "Stringent security compliance for institutional procurement.",
  },
  {
    title: "Investor Expectations",
    description: "Security maturity scrutiny during funding rounds.",
  },
];

export const partnerBenefits = [
  "Faster audit and compliance readiness",
  "Education-specific risk prioritization",
  "Practical remediation guidance for development teams",
  "Support for regulatory compliance (DPDP, ISO 27001, SOC 2)",
];

const faqs = [
  {
    question:
      "What is VAPT and why is it important for educational institutions?",
    answer:
      "Vulnerability Assessment and Penetration Testing (VAPT) helps educational institutions identify and address security weaknesses before attackers exploit them. Since schools, universities, and EdTech platforms handle sensitive student data, academic records, and financial information, VAPT is critical to prevent data breaches, ransomware attacks, and regulatory violations.",
  },
  {
    question: "Is VAPT mandatory for educational institutions in India?",
    answer:
      "While not universally mandatory, VAPT is strongly recommended under the IT Act 2000's Reasonable Security Practices rules and increasingly required by the DPDP Act for organizations handling personal data. Educational institutions seeking ISO 27001 or SOC 2 certification must conduct regular VAPT. Many accreditation bodies and enterprise partners also require security testing.",
  },
  {
    question: "How often should educational institutions conduct VAPT?",
    answer:
      "Educational institutions should perform VAPT at least annually, before major examination periods, after significant system updates or new feature deployments, before accreditation audits, and when onboarding new enterprise or institutional partners.",
  },
  {
    question: "What types of systems require VAPT in educational environments?",
    answer:
      "Educational institutions should test Learning Management Systems (LMS), Student Information Systems, online examination platforms, mobile learning apps, payment processing systems, campus networks, cloud infrastructure, APIs and integrations, faculty portals, and alumni platforms.",
  },
  {
    question: "Why is API security testing critical for EdTech platforms?",
    answer:
      "EdTech platforms rely heavily on APIs for payment processing, video conferencing integration, analytics, CRM connectivity, and third-party content delivery. Weak API security can lead to unauthorized student data access, grade manipulation, or system disruption. API penetration testing validates authentication, authorization, rate limiting, and data exposure controls.",
  },
  {
    question:
      "What are common security vulnerabilities in Learning Management Systems?",
    answer:
      "Common LMS vulnerabilities include broken access control allowing students to access other users' data, SQL injection enabling database compromise, cross-site scripting (XSS) attacks, insecure session management, weak password policies, business logic flaws in grading systems, and insufficient input validation.",
  },
  {
    question:
      "Does cloud-based educational infrastructure require separate security testing?",
    answer:
      "Yes. Cloud environments require specialized security testing due to shared responsibility models and unique configuration risks. Cloud security audits identify misconfigurations in storage buckets, excessive IAM permissions, unencrypted databases, insecure CI/CD pipelines, and network segmentation issues specific to AWS, Azure, or GCP deployments.",
  },
  {
    question: "What compliance standards apply to EdTech companies in India?",
    answer:
      "EdTech companies must comply with the IT Act 2000 (Reasonable Security Practices), Digital Personal Data Protection Act (DPDP), ISO 27001 for information security management, SOC 2 for SaaS platforms serving enterprise clients, and PCI DSS if processing payment card data for fee collection.",
  },
  {
    question: "Is ISO 27001 certification necessary for small EdTech startups?",
    answer:
      "While not legally mandatory, ISO 27001 certification significantly helps EdTech startups win enterprise and institutional clients, pass vendor security assessments, build investor confidence, and demonstrate systematic security governance. Many schools and universities require ISO 27001 from their technology vendors.",
  },
  {
    question:
      "How does VAPT protect against ransomware attacks on educational institutions?",
    answer:
      "VAPT identifies exploitable vulnerabilities that ransomware attackers typically leverage - unpatched systems, weak access controls, poor network segmentation, and inadequate backup procedures. By discovering and remediating these weaknesses proactively, institutions significantly reduce their ransomware attack surface and improve incident response readiness.",
  },
  {
    question:
      "What is the difference between vulnerability assessment and penetration testing?",
    answer:
      "Vulnerability assessment systematically identifies potential security weaknesses using automated and manual techniques. Penetration testing actively exploits those weaknesses to demonstrate real-world impact and assess the effectiveness of security controls. VAPT combines both approaches for comprehensive security evaluation.",
  },
  {
    question:
      "How long does a typical VAPT engagement take for an educational platform?",
    answer:
      "VAPT timelines vary based on scope: 2-3 weeks for small educational applications, 3-4 weeks for medium LMS platforms, and 4-6 weeks for large, complex EdTech ecosystems with multiple applications, APIs, and integrations. Timeline depends on application complexity, number of user roles, and testing depth required.",
  },
  {
    question: "Will VAPT disrupt live educational systems and examinations?",
    answer:
      "Professional VAPT providers use controlled testing methodologies designed to minimize disruption. Testing can be scheduled during low-usage periods, performed in staging environments, or conducted with careful production safeguards. Institutions should plan VAPT outside critical examination periods to ensure uninterrupted academic operations.",
  },
  {
    question:
      "Does ISECURION provide security awareness training for faculty and staff?",
    answer:
      "Yes. ISECURION offers comprehensive security awareness programs for educational institutions including phishing simulation campaigns, cybersecurity hygiene workshops for faculty and administrative staff, student data protection training, and incident response readiness sessions tailored for educational environments.",
  },
  {
    question:
      "Why should educational institutions in Bangalore choose ISECURION for VAPT & compliance?",
    answer:
      "ISECURION offers specialized EdTech and education sector expertise, deep understanding of student data protection requirements, Bangalore-based presence with pan-India service delivery, compliance-aligned reporting for accreditation, end-to-end support from VAPT to ISO 27001/SOC 2 certification, and practical remediation guidance for development and IT teams.",
  },
];

function EdtechVaptComplianceIndia() {
  return (
    <div className="bg-[#060D1B]">
      {/* hero section  */}
      <section
        className="w-full py-16 "
        style={{ backgroundImage: `url(${herobackgroundimage.src})` }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-4 text-center">
          <InsightBreadcrumb currentPage="EdTech & Academic Institution VAPT" />
          <h1 className="max-w-4xl mx-auto text-[#FFFFFF]">
            VAPT & Compliance Services for EdTech & Academic Institutions in
            India: Complete Cybersecurity Guide for Digital Education
          </h1>
        </div>
      </section>
      {/* Introduction: The Security Imperative for EdTech and Academic Institutions  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Introduction: The Security Imperative for EdTech and Academic
                Institutions
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                India's education ecosystem has transformed dramatically over
                the past decade. From fast-scaling EdTech startups in Bangalore
                to established universities across India adopting cloud-based
                systems, digital platforms now power admissions, examinations,
                grading, payments, and classroom collaboration.
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                With this digital expansion comes an unavoidable reality -
                cybersecurity risks have increased exponentially.
              </p>
            </div>
          </Animation>
          <Animation>
            <div className="mt-6">
              <p className="sectionDescription text-[#D1D1D1]">
                Educational institutions are now among the most targeted sectors
                for cybercrime:
              </p>
              <ul className="text-sm sm:text-base font-normal list-disc space-y-2 ml-8 mt-4 text-[#D1D1D1]">
                <li>Ransomware attacks encrypting critical academic data</li>
                <li>Phishing campaigns targeting students and faculty</li>
                <li>Data breaches exposing sensitive student information</li>
                <li>API exploitation in learning management systems</li>
                <li>Cloud misconfigurations leaking institutional data</li>
                <li>Insider threats from distributed user bases</li>
              </ul>
            </div>
          </Animation>
          <Animation>
            <p className="sectionDescription text-[#D1D1D1] mt-6">
              For institutions operating in Bangalore, Karnataka, and across
              India, ensuring cybersecurity and regulatory compliance is no
              longer optional - it is foundational to institutional credibility,
              operational continuity, and stakeholder trust.
            </p>
          </Animation>
          <Animation>
            <p className="sectionDescription mt-6 text-[#D1D1D1]">
              <span className="text-[#FFFFFF] font-bold">ISECURION:</span>{" "}
              specializes in EdTech-focused VAPT and compliance services,
              helping educational organizations identify vulnerabilities,
              validate security controls, and achieve audit-ready compliance for
              learning management systems, student portals, and digital campus
              infrastructure.
            </p>
          </Animation>
        </div>
      </section>
      {/* The Digital Expansion of Education in India  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="text-[#FEFEFE]">
              The Digital Expansion of Education in India
            </h2>
          </Animation>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-10">
            {edtechCards.map((card, index) => (
              <AnimatedCard
                key={card.title}
                delay={index * 0.15}
                className=" rounded-2xl border border-[#E5E5E51C] bg-[#0E1623] p-6 sm:p-8"
              >
                {/* Icon circle */}
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
                    <Icon icon={card.icon} className="h-5 w-5 text-[#0F66EA]" />
                  </div>
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-white sm:text-base">
                      {card.title}
                    </h3>
                    <p className="mb-5 text-sm font-normal leading-relaxed text-[#D1D1D1]">
                      {card.intro}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="ml-3 sm:ml-12">
                  <ul className="mb-5 flex flex-col gap-3">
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

                  <p className="text-sm leading-relaxed text-[#D1D1D1]">
                    <span className="font-semibold text-white">
                      {card.noteLabel}
                    </span>{" "}
                    {card.note}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Why Educational Institutions Are Prime Targets for Cybercriminals  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <h2 className="text-[#FEFEFE]">
            Why Educational Institutions Are Prime Targets for Cybercriminals
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-10">
            {riskFactors.map((item, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={item.title}
                className="rounded-2xl border border-[#96A5FF29] bg-[#060D1B] p-6 sm:p-8"
              >
                <h3 className="mb-3 text-base sm:text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base font-normal text-[#9AA6CB] leading-relaxed ">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="px-3 py-4 rounded-xl bg-[#FBBF2412] border-l-4 border-[#C8912A] flex items-center gap-4 mt-10">
              <span>
                <Icon
                  icon="bi:exclamation-triangle-fill"
                  className="text-[#FBBF24] text-2xl"
                />
              </span>
              <p className="sectionDescription text-[#D1D1D1] ">
                <span className="text-[#FFFFFF] font-semibold">
                  Critical Impact:
                </span>{" "}
                Educational data breaches can result in student identity theft,
                institutional reputation damage, regulatory penalties,
                operational disruption during critical academic periods, and
                loss of accreditation or partnerships.
              </p>
            </div>
          </Animation>
        </div>
      </section>
      {/* Understanding the EdTech & Academic Institution Cyber Threat Landscape */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-3xl text-[#FEFEFE]">
              Understanding the EdTech & Academic Institution Cyber Threat
              Landscape
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Educational platforms attract cybercriminals due to valuable data
              assets and often-weak security postures. Understanding these
              specific threats is essential for effective security planning.
            </p>
          </div>
          <div className="mt-10">
            <h3 className="text-lg sm:text-xl font-medium text-[#FEFEFE]">
              Common Attack Objectives in Education Sector
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-6">
              {threats.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#96A5FF29] bg-[#060D1B] p-6 sm:p-8"
                >
                  <h3 className="mb-3 text-base sm:text-lg  font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base font-normal leading-relaxed text-[#9AA6CB]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-8 sectionDescription text-[#D1D1D1]">
            Effective VAPT programs must address these education-specific attack
            vectors through comprehensive testing that goes beyond automated
            scanning to identify{" "}
            <span className="font-semibold text-[#FFFFFF]">
              context-specific vulnerabilities
            </span>{" "}
            in learning platforms and campus infrastructure.
          </p>
        </div>
      </section>
      {/* What Is VAPT and Why EdTech & Academic Institutions Need It */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="max-w-3xl text-[#FEFEFE]">
              What Is VAPT and Why EdTech & Academic Institutions Need It
            </h2>
          </Animation>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-10">
            {whyEdtech.map((card, index) => (
              <AnimatedCard
                key={card.title}
                delay={index * 0.15}
                className=" rounded-2xl border border-[#E5E5E51C] bg-[#0E1623] p-6 sm:p-8"
              >
                <div className="flex gap-4">
                  {/* Icon circle */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
                    <Icon icon={card.icon} className="h-5 w-5 text-[#0F66EA]" />
                  </div>
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-white sm:text-base">
                      {card.title}
                    </h3>
                    <p className="mb-5 text-sm font-normal leading-relaxed text-[#D1D1D1]">
                      {card.intro}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="min-w-0 ml-3 sm:ml-10">
                  <ul className="mb-5 flex flex-col gap-3">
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

                  <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                    {card.note}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="space-y-3 rounded-lg mt-8  p-6 bg-[#22D3EE12] border-l-4 border-[#0FEADB] ">
              <p className="text-base font-semibold text-[#FFFFFF]">
                Why Automated Scans Are Not Enough for Educational Platforms
              </p>
              <p className="sectionDescriptio text-[#D1D1D1]">
                Educational attacks often involve business logic abuse (grade
                manipulation, enrollment fraud), complex authentication bypass,
                API authorization flaws in integrations, and multi-stage attacks
                combining social engineering with technical exploitation. These
                cannot be detected by automated tools alone. Manual, expert-led
                VAPT is required to uncover real-world attack scenarios specific
                to educational environments.
              </p>
            </div>
          </Animation>
        </div>
      </section>
      {/* Types of VAPT Required for Educational Institutions  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="text-[#FEFEFE]">
              Types of VAPT Required for Educational Institutions
            </h2>
          </Animation>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-10">
            {testingServices.map((card, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={card.heading}
                className="rounded-lg border border-white/10 bg-[#0D1521] p-6 sm:p-8"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-8 shrink-0 bg-[#2F6BFF]" />
                  <h3 className="text-sm sm:text-base font-medium uppercase tracking-[3px] text-[#0F66EA]">
                    {card.heading}
                  </h3>
                </div>

                <ul className="mb-6 flex flex-col gap-2">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className="text-base font-semibold flex items-center gap-3  text-[#D1D1D1]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/80" />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="text-sm font-semibold leading-relaxed text-[#D1D1D1]">
                  <span className=" text-[#FFFFFF]">{card.noteLabel}</span>{" "}
                  {card.note}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Regulatory & Compliance Requirements for Educational Institutions in India  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="max-w-4xl text-[#FEFEFE]">
              Regulatory & Compliance Requirements for Educational Institutions
              in India
            </h2>
          </Animation>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-10">
            {complianceCards.map((card, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={card.title}
                className="rounded-2xl border border-[#E5E5E51C] bg-[#0E1623] p-6 sm:p-8 md:[&:last-child:nth-child(odd)]:col-span-2"
              >
                {/* Header */}
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
                    <Icon icon={card.icon} className="h-5 w-5 text-[#2F6BFF]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#FFFFFF]">
                    {card.title}
                  </h3>
                </div>

                <p className="mb-5 text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  {card.intro}
                </p>

                {/* Lists */}
                <div className="flex flex-col gap-5">
                  {card.lists.map((list, i) => (
                    <div key={i}>
                      {list.label && (
                        <p className="mb-3 text-sm text-[#D1D1D1]">
                          {list.label}
                        </p>
                      )}
                      <ul
                        className={`grid gap-2.5 ${
                          list.twoColumns ? "sm:grid-cols-2" : "grid-cols-1"
                        }`}
                      >
                        {list.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-3 text-sm text-[#D1D1D1]"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D1D1D1]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Footer note */}
                {card.footer && (
                  <div className="mt-6">
                    <span className="mb-3 block h-0.5 w-12 bg-[#3C5CFF]" />
                    <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                      {card.footer}
                    </p>
                  </div>
                )}
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* VAPT Methodologies for Educational Platforms  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <h2 className="text-[#FEFEFE]">
            VAPT Methodologies for Educational Platforms
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-10">
            {vaptMethodologies.map((card, index) => (
              <AnimatedCard
                key={card.heading}
                delay={index * 0.15}
                className="rounded-lg border border-[#18242F] bg-[#0E1623] p-6 sm:p-8"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-8 shrink-0 bg-[#0FEADB]" />
                  <h3 className="text-sm sm:text-base font-medium uppercase tracking-[0.2em] text-[#0FEADB]">
                    {card.heading}
                  </h3>
                </div>

                <p className="mb-8 text-sm font-semibold leading-relaxed text-white">
                  {card.intro}
                </p>

                <ul className="flex flex-col gap-2.5">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm font-semibold text-[#D1D1D1]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D1D1D1]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* How ISECURION Supports EdTech & Academic Institutions  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE] max-w-3xl">
                How ISECURION Supports EdTech & Academic Institutions
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION provides end-to-end VAPT and compliance services for
                educational institutions in Bangalore and across India:
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-10">
            {edtechSupport.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="relative rounded-xl bg-[#66666614] border border-[#0B15301F] p-5 sm:p-6"
              >
                <span className="absolute left-0 h-6 w-0.5 shrink-0 rounded-tr-2xl rounded-br-2xl bg-[#0FEADB]" />
                <div className="mb-4 flex items-center gap-3">
                  <h3 className="text-base sm:text-lg font-medium text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base font-normal leading-relaxed text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE] max-w-3xl">
                Why EdTech Companies in Bangalore Need Specialized Security
                Partners
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Educational technology companies in Bangalore face unique
                challenges:
              </p>
            </div>
          </Animation>

          {/* Challenge cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {edtechChallenges.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#96A5FF29] bg-[#060D1B] p-6 sm:p-8"
              >
                <h3 className="mb-3 text-base sm:text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base font-normal leading-relaxed text-white/60">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>

          {/* Closing list */}
          <div className="mt-10">
            <p className="mb-5 text-base sm:text-lg font-normal text-[#D1D1D1] ">
              A specialized EdTech cybersecurity partner ensures:
            </p>
            <ul className="flex flex-col gap-1.5">
              {partnerBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="text-sm font-semibold text-white sm:text-base"
                >
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FAQSection
        variant="insight"
        // eyebrow="FAQ'S"
        title="Frequently Asked Questions:  VAPT & Compliance for EdTech & Academic Institutions"
        faqs={faqs}
      />

      <InsightCTA
        heading="Secure Digital Learning Starts with VAPT & Compliance"
        paragraph="📍 Serving Bangalore & Pan-India | 🔐 Specialists in EdTech & Academic Institution Cybersecurity"
        buttons={[
          {
            href: "/company/contact",
            content: "Contact Us Today ",
          },
        ]}
      />
    </div>
  );
}

export default EdtechVaptComplianceIndia;
