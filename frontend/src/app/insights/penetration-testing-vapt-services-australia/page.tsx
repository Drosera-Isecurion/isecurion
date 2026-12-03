"use client";
import React, { useRef, useState } from "react";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import InsightCTA from "../../../components/ui/InsightCTA";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { penetrationTestingVaptServicesAustralia } from "../../../services/api/contact";
import Link from "next/link";

interface ContactFormData {
  email: string;
  companyname?: string;
  phonenumber: string;
  testing: string;
  need: string;
  territory: string;
  turnstileToken: string;
  consent: boolean;
}
const reasons = [
  "Banks, insurers and super funds answering to APRA",
  "Critical infrastructure operators and their suppliers",
  "SaaS and fintech firms selling to banks and government",
  "Health, education & professional services holding personal data",
  "Teams lifting maturity against the Essential Eight",
  "Companies building AI features that touch customer data",
];

const sectorCards = [
  {
    icon: "bi:bank",
    gradient: "from-[#4B3BFF] to-[#2F6BFF]",
    title: "Banking, insurance & superannuation",
    description:
      "APRA-regulated entities need to show that control testing is systematic and independent, and that suppliers are held to the same standard.",
    points: [
      "Customer-facing apps, APIs and payment journeys",
      "Third-party and fourth-party exposure checks",
      "Evidence suited to CPS 234 and CPS 230 reviews",
      "Findings summarised for board risk committees",
    ],
  },
  {
    icon: "bi:lightning-fill",
    gradient: "from-[#2F6BFF] to-[#0E7FB8]",
    title: "Energy, water & critical infrastructure",
    description:
      "Operators must manage cyber hazards across enterprise and operational systems, and suppliers are pulled into the same programme.",
    points: [
      "Internet-facing and remote access testing",
      "Segmentation between corporate and control environments",
      "Supplier and portal security checks",
      "Material that feeds your risk management programme",
    ],
  },
  {
    icon: "bi:cloud-fill",
    gradient: "from-[#0E7C86] to-[#2F6BFF]",
    title: "SaaS, fintech & government suppliers",
    description:
      "Selling to banks and agencies means long security reviews. A current, well-scoped report shortens them.",
    points: [
      "Multi-tenant isolation and API authorisation",
      "AI features and MCP servers",
      "Pipeline and secrets review",
      "Support for customer and IRAP-related conversations",
    ],
  },
  {
    icon: "bi:heart-pulse-fill",
    gradient: "from-[#7C3AED] to-[#C026D3]",
    title: "Health, education & professional services",
    description:
      "Large stores of personal and sensitive information make these organisations a steady target and a Privacy Act priority.",
    points: [
      "Patient, student and client portals",
      "Phishing and social engineering exercises",
      "Cloud and file-sharing configuration review",
      "Breach-readiness evidence for the NDB scheme",
    ],
  },
];

const testPreparation = [
  {
    title: "Before kick-off",
    points: [
      "List the systems that hold sensitive data or support critical operations",
      "Prepare test accounts for each user role and any API documentation",
      "Name an escalation contact who can pause testing if needed",
      "Check supplier and cloud platform testing policies",
    ],
  },
  {
    title: "When the report lands",
    points: [
      "Share the board summary with risk and audit committees",
      "Assign each finding an owner and a due date",
      "Book the retest while engineers still have context",
      "File the final report with your CPS 234, SOCI or customer evidence",
    ],
  },
];

const serviceAreas = [
  "Australia-wide",
  "Sydney",
  "Melbourne",
  "Brisbane",
  "Perth",
  "Adelaide",
  "Canberra",
  "Gold Coast",
  "Newcastle",
  "Hobart",
  "Darwin",
];

const standardsRows = [
  {
    name: "APRA CPS 234",
    expectation:
      "Board accountability for information security, capabilitymatched to threats, systematic testing of control effectiveness, third-party coverage",
    reaches:
      "Independent evidence that controls work, including at suppliers that hold your data",
  },
  {
    name: "APRA CPS 230",
    expectation:
      "Operational risk and resilience, critical operations, tolerance levels and oversight of material service providers, in force from 1 July 2025",
    reaches: "Shows technology behind critical operations can withstand attack",
  },
  {
    name: "SOCI Act",
    expectation:
      "Critical infrastructure risk management programme and incident reporting for covered assets",
    reaches:
      "Tests the cyber hazard controls in your programme and your suppliers",
  },
  {
    name: "Privacy Act (APP 11)",
    expectation:
      "Reasonable steps to protect personal information and the Notifiable Data Breaches scheme",
    reaches: "Shows security safeguards were tested before an incident",
  },
  {
    name: "Essential Eight and ASD Essentials",
    expectation:
      "Baseline mitigation strategies and maturity ratings, with ASD Essentials introduced as an evolution",
    reaches:
      "Checks whether controls hold against a real attacker, beyond a maturity score",
  },
  {
    name: "ISO 27001 and SOC 2",
    expectation:
      "Evidence of vulnerability management for certification and customer assurance",
    reaches: "Supplies the independent test results auditors ask for",
  },
];

const relatedServices = [
  {
    icon: "bi:database-lock",
    gradient: "from-[#855BFF] to-[#386DFF]",
    iconColor: "text-white",
    title: "Could someone reach customer data through our web app or API?",
    text: "We test authentication, authorisation between users and tenants, business logic and injection across web and API layers.",
  },
  {
    icon: "ant-design:cloud-outlined",
    gradient: "from-[#2587FF] to-[#21C6E8]",
    iconColor: "text-white",
    title: "If one cloud credential leaks, how far can an attacker go?",
    text: "We review identities, permissions, storage and network paths across AWS, Azure or Google Cloud, then try to turn weaknesses into access.",
  },
  {
    icon: "bi-hdd-network",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    iconColor: "text-[#17220A]",
    title: "What can an outsider see and reach from the internet?",
    text: "We test external hosts, remote access, VPNs and mail, then check how an intruder with a foothold could move inside.",
  },
  {
    icon: "bi-phone",
    gradient: "from-[#FFB52E] to-[#F05D9E]",
    iconColor: "text-white",
    title: "Is our mobile app safe in the hands of a curious customer?",
    text: "We assess iOS and Android builds against OWASP MASVS, including local storage transport security and the services behind the app.",
  },
  {
    icon: "bi:envelope-exclamation-fill",
    gradient: "from-[#E958B8] to-[#8055F4]",
    iconColor: "text-white",
    title: "Would our staff spot a convincing attack?",
    text: "Phishing, phone and physical scenarios show how people respond and where training should focus.",
  },
  {
    icon: "bi-bullseye",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    iconColor: "text-white",
    title: "Would we notice a patient, well-resourced attacker?",
    text: "A red team exercise checks whether you would detect and respond to a skilled adversary across people, process and technology.",
  },
  {
    icon: "bi-code-slash",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    iconColor: "text-white",
    title: "Is there a design flaw testing from outside cannot see?",
    text: "Secure code review examines logic and architecture, which suits major releases, acquisitions and critical systems.",
  },
  {
    icon: "bi-wifi",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    iconColor: "text-[#17220A]",
    title: "Can someone cross from guest Wi-Fi into the corporate network?",
    text: "We test wireless encryption, rogue access points and segmentation, and review thick clients that store data locally.",
  },
  {
    icon: "bi-robot",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    iconColor: "text-white",
    title:
      "Can our AI feature be tricked into leaking data or acting unsafely?",
    text: "We test LLM applications, retrieval pipelines and MCP servers for prompt injection, tool abuse and over-broad permissions.",
  },
];

const relatedServiceCards = [
  {
    icon: "bi:bug-fill",
    gradient: "from-[#855BFF] to-[#386DFF]",
    iconColor: "text-white",
    title: "Vulnerability Assessment & Penetration Testing",
    text: "Full VAPT service overview and approach",
  },
  {
    icon: "bi:award-fill",
    gradient: "from-[#80B941] to-[#A4CE4D]",
    iconColor: "text-[#17220A]",
    title: "SOC 2 Compliance",
    text: "Readiness and audit support for service firms",
  },
  {
    icon: "bi:life-preserver",
    gradient: "from-[#FFB52E] to-[#F05D9E]",
    iconColor: "text-white",
    title: "Incident Response & DFIR",
    text: "Contain, investigate and recover from incidents",
  },
  {
    icon: "bi:patch-check-fill",
    gradient: "from-[#2587FF] to-[#21C6E8]",
    iconColor: "text-white",
    title: "ISO 27001 Consulting",
    text: "Implementation, gap assessment and certification support",
  },
  {
    icon: "bi:activity",
    gradient: "from-[#E958B8] to-[#8055F4]",
    iconColor: "text-white",
    title: "Managed Security Services (MSSP)",
    text: "24/7 monitoring and response",
  },
  {
    icon: "bi:person-badge-fill",
    gradient: "from-[#7758FF] to-[#3D6EFF]",
    iconColor: "text-white",
    title: "vCISO Services",
    text: "Security leadership and board reporting on demand",
  },
  {
    icon: "bi:envelope-exclamation-fill",
    gradient: "from-[#2587FF] to-[#21C6E8]",
    iconColor: "text-white",
    title: "Phishing Simulation",
    text: "Measure how staff respond to realistic lures",
  },
  {
    icon: "bi:book-fill",
    gradient: "from-[#80B941] to-[#A4CE4D]",
    iconColor: "text-[#17220A]",
    title: "Guide: Phishing Simulation",
    text: "Phishing types and how to prevent them",
  },
];

const engagementPhases = [
  {
    phase: "Phase 01",
    title: "Brief and authorise",
    description:
      "A scoping call at a time that suits your day settles targets, test accounts, windows, contacts and data handling. You sign authorisation before anything starts.",
  },
  {
    phase: "Phase 02",
    title: "Test",
    description:
      "Testers work through the agreed scope by hand with supporting tools. A critical finding is raised with your team straight away, not saved for the report.",
  },
  {
    phase: "Phase 03",
    title: "Report and walk through",
    description:
      "You receive a board-level summary and a technical report with evidence, reproduction steps, CVSS-based ratings and fix guidance. A live readout lets engineers ask questions.",
  },
  {
    phase: "Phase 04",
    title: "Retest and close",
    description:
      "After your team fixes the issues, we retest and update the report so every finding shows as open or closed, ready for regulators, auditors and customers.",
  },
];

const faqs = [
  {
    question: "Is penetration testing mandatory in Australia?",
    answer:
      "Australia has no blanket rule that every organisation must be penetration tested, yet several regimes make it difficult to avoid. APRA CPS 234 expects regulated entities to test the effectiveness of their information security controls through a systematic testing programme. Critical infrastructure operators must maintain a risk management programme under the SOCI Act, the Privacy Act expects reasonable steps to protect personal information, and customers and insurers increasingly ask for test reports. Confirm which apply to you with your advisers.",
  },
  {
    question: "What does APRA CPS 234 expect?",
    answer:
      "CPS 234 makes the board responsible for information security, expects capability proportionate to the threats you face, requires controls to be tested for effectiveness by suitably independent specialists, and extends to third parties that hold your information. It also requires notifying APRA within 72 hours of a material information security incident and within 10 business days of becoming aware of a material control weakness.",
  },
  {
    question: "How does CPS 230 affect penetration testing?",
    answer:
      "CPS 230 deals with operational risk management and resilience, including critical operations, tolerance levels and material service providers, and it took effect on 1 July 2025. It does not name penetration testing, but testing evidence helps show that technology supporting critical operations can withstand attack. Service providers feel it through contract requirements from their APRA-regulated customers.",
  },
  {
    question: "What is happening with the Essential Eight?",
    answer:
      "ASD has introduced ASD Essentials, a risk-based framework that evolves the Essential Eight, and reportedly it keeps both on its website during a transition with no mandatory changeover date set. Essential Eight maturity ratings do not convert to Essentials ratings, so organisations will need to be reassessed. Penetration testing complements either model by showing whether controls hold up against a real attacker. Check ASD's current guidance.",
  },
  {
    question: "Do we have to report a ransomware payment?",
    answer:
      "Under the Cyber Security Act 2024, businesses with annual turnover above A$3 million and entities responsible for critical infrastructure assets must report a ransomware or cyber extortion payment to the Australian Signals Directorate within 72 hours of making the payment or becoming aware that one was made. The obligation has applied since 30 May 2025, and there is no minimum payment threshold.",
  },
  {
    question: "What does the Notifiable Data Breaches scheme require?",
    answer:
      "If you suspect an eligible data breach you must assess it within 30 days, and if it is likely to cause serious harm you must notify the Information Commissioner and affected individuals as soon as practicable. A draft Privacy Amendment (Personal Data Protection) Bill 2026 proposes a 72-hour deadline for notifying the Commissioner, but it is a draft, so check its status.",
  },
  {
    question: "What is the difference between CREST and IRAP?",
    answer:
      "CREST looks at the testing company: its method, its handling of client data and its people. IRAP looks at a system: ASD-endorsed assessors check cloud and government environments against the Information Security Manual. They answer different questions. When a government customer needs IRAP, raise it at scoping and we will confirm what testing support we can give.",
  },
  {
    question: "Can an India-based team test Australian systems?",
    answer:
      "Frequently, though it depends on the contract and on how the data is classified, and some government or regulated work limits offshore access. Our team works from Bengaluru, about 4.5 to 5.5 hours behind eastern Australia, and books calls within your day. We record data location, access method and personnel terms before testing and will tell you directly if a contract does not allow offshore delivery.",
  },
  {
    question: "What affects the duration and cost of a test?",
    answer:
      "Typical application and API tests run two to three weeks from start to final report, with bigger estates taking longer. The price depends on the number of applications, user roles, APIs, hosts or cloud accounts, how deep you want to go and whether a retest is included. After a short scoping call we send a quote, and a yearly programme works out cheaper per test than separate projects.",
  },
];
const getFieldClassName = (hasError: boolean) =>
  `${fieldClassName} ${hasError ? "!border-red-500" : ""}`;
const fieldClassName =
  "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-2.5 text-[13px] font-normal text-white outline-none placeholder:text-[#D1D1D1] focus:border-[#527FC5]";

function page() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);

  const {
    handleSubmit,
    reset,
    register,
    formState: { errors },
  } = useForm<ContactFormData>({ mode: "onChange" });

  // this is the api calling
  const submit = async (data: ContactFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }

    setLoading(true);
    try {
      const response = await penetrationTestingVaptServicesAustralia({
        ...data,
        turnstileToken,
      });
      if (response.status === 200) {
        toast.success(response.message);
        reset();
        setTurnstileToken("");
        turnstileRef.current?.reset();
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#050B16] text-white">
      <section className="relative bg-[#071120]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#12467A]/20 blur-[100px]"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-9 sm:px-6 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-8 lg:py-14">
          <div className="col-span-full">
            <InsightBreadcrumb currentPage="Penetration Testing Services in Australia" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-[28px] font-semibold leading-[1.2] text-white sm:text-[34px] 2xl:text-[40px] lg:max-w-[440px]">
              Penetration Testing Services in Australia
            </h1>
            <p className="mt-3 text-[13px] leading-[1.7] text-[#C1CBDA] sm:text-[15px] 2xl:text-[18px] lg:max-w-[440px]">
              CREST-accredited testing for Australian organisations answering to
              APRA, the SOCI Act, the Privacy Act and demanding customers
            </p>

            <h2 className="mt-5 text-[15px] font-bold text-white sm:text-[17px] 2xl:text-[20px]">
              Regulator-Ready Reports, Delivered Within Your Business Day
            </h2>
            <p className="mt-1 text-[13px] leading-[1.7] text-[#B9C3D2] sm:text-[15px] 2xl:text-[18px] lg:max-w-[440px]">
              Directors and regulators across Australia want cyber resilience
              demonstrated, not described. ISECURION tests web applications,
              APIs, mobile apps, cloud estates and networks, and writes up the
              results in a form that risk, audit and engineering teams can all
              work from.
            </p>

            <p className="mt-1 text-[13px] leading-[1.7] text-[#B9C3D2] sm:text-[15px] 2xl:text-[18px] lg:max-w-[440px]">
              Experienced consultants run every test hands-on, with automation
              and AI widening what they can cover. ISECURION holds CREST
              accreditation for penetration testing and is CERT-In empanelled.
              The wider VAPT services page has more detail.
            </p>

            <h3 className="mt-5 text-[14px] font-bold text-white sm:text-[17px] 2xl:text-[20px]">
              Who engages us in Australia:
            </h3>
            <ul className="mt-2 space-y-3">
              {reasons.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#BEC8D6] sm:text-[14px]"
                >
                  <span className="mt-1 flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-[#8DBA47] text-[8px] font-bold text-[#0B1005]">
                    ✓
                  </span>
                  {reason}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-[12px] leading-[1.7] text-[#B9C3D2] sm:text-[15px] 2xl:text-[18px] lg:max-w-[440px]">
              Eastern Australia is about 4.5 to 5.5 hours ahead of our Bengaluru
              team, so calls and readouts are booked during your working hours.
              Where data sits, how we connect and who is on the team are put in
              writing before work begins.
            </p>
            <div className="mt-8 rounded-md border-l-2 border-[#19D6DE] bg-[#0B1718] p-3 text-[12px] leading-[1.7] text-[#DCE5E7] sm:text-[13px] 2xl:text-[14px] lg:max-w-[440px]">
              <span className="font-semibold text-white">
                Preparing for a CPS 234 review or a customer audit?
              </span>{" "}
              Tell us the deadline and the systems involved. We will return a
              scope, a schedule and a retest plan.
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <Link
                href="/company/contact"
                className="inline-flex min-h-9 items-center rounded-md bg-white px-3 py-2.5 text-[12px] font-semibold text-[#17263B] transition hover:bg-[#DCE8F7] sm:text-[14px] 2xl:text-[15px]"
              >
                Request a scoping call <span className="ml-1">→</span>
              </Link>
              <Link
                href="/services/vulnerability-assessment-penetration-testing"
                className="inline-flex min-h-9 items-center rounded-md border border-white/15 px-3 py-2.5 text-[12px] text-white transition hover:bg-white/10 sm:text-[14px] 2xl:text-[15px]"
              >
                Explore VAPT services
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <span className="mr-1 text-[10px] text-[#AEB7C7] sm:text-[12px] 2xl:text-[13px]">
                Serving teams in:
              </span>
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-[#34435E] bg-[#10182A] px-2 py-1.5 text-[10px] leading-4 text-[#D4DCEC] sm:text-[11px] 2xl:text-[12px]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div
            id="quote-form"
            className="h-fit rounded-xl border border-white/5 bg-[#171B22] p-4 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-5"
          >
            <h2 className="text-[16px] font-semibold text-white sm:text-[18px] 2xl:text-[22px]">
              Request a Penetration Testing Proposal
            </h2>
            <p className="mt-1 text-[12px] leading-5 text-[#BCC4D1] sm:text-[13px] 2xl:text-[15px]">
              Tell us what you need and when. We reply within one working day.
            </p>
            <form
              className="mt-8 space-y-3"
              noValidate
              onSubmit={handleSubmit(submit)}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                {/* Work Email */}
                <div>
                  <label
                    htmlFor="work-email"
                    className="mb-1.5 block text-[12px] text-[#E1E4EA] sm:text-[13px] 2xl:text-[15px]"
                  >
                    Work Email <span className="text-[#EF5555]">*</span>
                  </label>

                  <input
                    id="work-email"
                    type="email"
                    placeholder="youremail@gmail.com"
                    autoComplete="email"
                    className={getFieldClassName(!!errors.email)}
                    {...register("email", {
                      required: "Work email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address",
                      },
                    })}
                  />

                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Company Name */}
                <div>
                  <label
                    htmlFor="company-name"
                    className="mb-1.5 block text-[12px] text-[#E1E4EA] sm:text-[13px] 2xl:text-[15px]"
                  >
                    Company Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="company-name"
                    type="text"
                    placeholder="Company name"
                    autoComplete="organization"
                    className={getFieldClassName(!!errors.companyname)}
                    {...register("companyname", {
                      required: "Company name is required",
                      pattern: {
                        value: /^[a-zA-Z0-9\s&.,'-]+$/,
                        message: "Please enter a valid company name",
                      },
                    })}
                  />

                  {errors.companyname && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.companyname.message}
                    </p>
                  )}
                </div>

                {/* Phone / WhatsApp number */}
                <div>
                  <label
                    htmlFor="phone-number"
                    className="mb-1.5 block text-[12px] text-[#E1E4EA] sm:text-[13px] 2xl:text-[15px]"
                  >
                    Phone / WhatsApp number{" "}
                    <span className="text-[#EF5555]">*</span>
                  </label>

                  <input
                    id="phone-number"
                    type="tel"
                    placeholder="+91..."
                    autoComplete="tel"
                    className={getFieldClassName(!!errors.phonenumber)}
                    {...register("phonenumber", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^[0-9]+$/,
                        message: "Only numbers are allowed",
                      },
                      minLength: {
                        value: 7,
                        message: "Enter a valid phone number",
                      },
                    })}
                  />

                  {errors.phonenumber && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.phonenumber.message}
                    </p>
                  )}
                </div>

                {/* State or territory */}
                <div>
                  <label
                    htmlFor="state-territory"
                    className="mb-1.5 block text-[12px] text-[#E1E4EA] sm:text-[13px] 2xl:text-[15px]"
                  >
                    State or territory
                  </label>

                  <div className="relative">
                    <select
                      id="state-territory"
                      defaultValue=""
                      className={`${getFieldClassName(!!errors.territory)} appearance-none pr-10`}
                      {...register("territory", {
                        required: "Please select your state or territory",
                      })}
                    >
                      <option value="" disabled>
                        State or territory
                      </option>
                      <option value="New South Wales">New South Wales</option>
                      <option value="Victoria">Victoria</option>
                      <option value="Queensland">Queensland</option>
                      <option value="Western Australia">
                        Western Australia
                      </option>
                      <option value="South Australia">South Australia</option>
                      <option value="Tasmania">Tasmania</option>
                      <option value="Australian Capital Territory">
                        Australian Capital Territory
                      </option>
                      <option value="Northern Territory">
                        Northern Territory
                      </option>
                    </select>

                    <Icon
                      icon="mdi:chevron-down"
                      width={20}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
                    />
                  </div>

                  {errors.territory && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.territory.message}
                    </p>
                  )}
                </div>

                {/* What is driving the test? */}
                <div>
                  <label
                    htmlFor="driving-test"
                    className="mb-1.5 block text-[12px] text-[#E1E4EA] sm:text-[13px] 2xl:text-[15px]"
                  >
                    What is driving the test ?{" "}
                    <span className="text-[#EF5555]">*</span>
                  </label>

                  <div className="relative">
                    <select
                      id="driving-test"
                      defaultValue=""
                      className={`${getFieldClassName(!!errors.need)} appearance-none pr-10`}
                      {...register("need", {
                        required: "Please select what is driving the test",
                      })}
                    >
                      <option value="" disabled>
                        What is driving the test
                      </option>
                      <option value="APRA CPS 234 / CPS 230">
                        APRA CPS 234 / CPS 230
                      </option>
                      <option value="SOCI Act / critical infrastructure">
                        SOCI Act / critical infrastructure
                      </option>
                      <option value="Privacy Act / data breach readiness">
                        Privacy Act / data breach readiness
                      </option>
                      <option value="Essential Eight / ASD Essentials">
                        Essential Eight / ASD Essentials
                      </option>
                      <option value="IRAP / government customer">
                        IRAP / government customer
                      </option>
                      <option value="ISO 27001 or SOC 2">
                        ISO 27001 or SOC 2
                      </option>
                      <option value="Customer or insurer request">
                        Customer or insurer request
                      </option>
                      <option value="Pre-launch / general security">
                        Pre-launch / general security
                      </option>
                    </select>

                    <Icon
                      icon="mdi:chevron-down"
                      width={20}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
                    />
                  </div>

                  {errors.need && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.need.message}
                    </p>
                  )}
                </div>

                {/* Type of testing required */}
                <div>
                  <label
                    htmlFor="type-test"
                    className="mb-1.5 block text-[12px] text-[#E1E4EA] sm:text-[13px] 2xl:text-[15px]"
                  >
                    Type of testing required{" "}
                    <span className="text-[#EF5555]">*</span>
                  </label>

                  <div className="relative">
                    <select
                      id="type-test"
                      defaultValue=""
                      className={`${getFieldClassName(!!errors.testing)} appearance-none pr-10`}
                      {...register("testing", {
                        required: "Please select the type of testing required",
                      })}
                    >
                      <option value="">Type of testing required</option>
                      <option value="Web application">Web application</option>
                      <option value="API">API</option>
                      <option value="Mobile application">
                        Mobile application
                      </option>
                      <option value="Internal / external infrastructure">
                        Internal / external infrastructure
                      </option>
                      <option value="Cloud">Cloud</option>
                      <option value="Red team">Red team</option>
                      <option value="AI application or MCP server">
                        AI application or MCP server
                      </option>
                      <option value="Multiple services / not sure yet">
                        Multiple services / not sure yet
                      </option>
                    </select>

                    <Icon
                      icon="mdi:chevron-down"
                      width={20}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
                    />
                  </div>

                  {errors.testing && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.testing.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Cloudflare Turnstile */}
              <div className="flex items-center gap-3">
                <Turnstile
                  ref={turnstileRef}
                  siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                  onSuccess={(token) => setTurnstileToken(token)}
                  onExpire={() => setTurnstileToken("")}
                  onError={() => setTurnstileToken("")}
                />
              </div>

              {/* Consent */}
              <div className="flex items-start gap-2 pt-2">
                <input
                  id="consent"
                  type="checkbox"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
                  {...register("consent", {
                    required:
                      "Please accept the Terms of Use and Privacy Policy",
                  })}
                />

                <div>
                  <label
                    htmlFor="consent"
                    className="text-[10px] leading-[1.6] text-[#AEB7C7] sm:text-[11px] 2xl:text-[12px]"
                  >
                    By clicking submit below, you agree to our Terms of Use and
                    Privacy Policy. Additionally, you consent to allow ISECURION
                    Technology & Consulting Pvt. Ltd. to store and process the
                    personal information submitted above to provide you the
                    content requested.
                  </label>

                  {errors.consent && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.consent.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className={`mt-8 flex h-14 w-full items-center justify-center rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 sm:text-[15px] 2xl:text-[18px]`}
              >
                {loading ? (
                  <>
                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Request a Scoping Call <span className="ml-1.5">→</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      <div className="bg-[#060D1B]">
        <section className="border-y border-white/5 bg-[#091222]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              [
                "72 Hrs",
                "APRA Notice of a Material Information Security Incident",
              ],
              ["12 Hrs", "SOCI Report for a Significant-Impact Incident"],
              ["72 Hrs", "Ransomware Payment Report to ASD"],
              ["30 Days", "NDB Scheme Assessment Window"],
            ].map(([value, label], index) => (
              <div
                key={label}
                className={`px-3 py-2 text-center sm:px-5 ${
                  index > 1 ? "border-t border-white/10 lg:border-t-0" : ""
                }`}
              >
                <p
                  className={`text-[24px] text-left font-medium sm:text-[30px] 2xl:text-[42px] ${
                    [
                      "text-[#0F66EA]",
                      "text-[#C8912A]",
                      "text-[#3B9E6A]",
                      "text-[#E24B4A]",
                    ][index]
                  }`}
                >
                  {value}
                </p>
                <p className="mt-1 text-[11px] text-left text-[#B1B2B4] leading-[1.5] sm:text-[12px]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[716px] text-[20px] font-medium sm:leading-[57px] tracking-[-0.02em] text-white sm:text-[32px] 2xl:text-[38px]">
            Why Australian Organisations Commission Penetration Tests
          </h2>
          <div className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            <p>
              In a penetration test, a consultant is given permission to attack
              your systems the way a criminal would. The aim is to learn which
              weaknesses can truly be exploited, what they would expose, and
              what to repair first.
            </p>
            <p>
              Australia has built up its cyber obligations in layers. The
              prudential regulator, APRA, sets information security and
              operational resilience standards for banks, insurers and super
              funds. The Security of Critical Infrastructure Act reaches energy,
              water, communications, health, transport and other sectors. The
              Privacy Act and the Notifiable Data Breaches scheme apply to many
              organisations that hold personal information, and the Cyber
              Security Act 2024 added ransomware payment reporting. Customers,
              insurers and government buyers then add their own requirements on
              top.
            </p>
            <p>
              The common thread is proof. A regulator or buyer wants to see that
              controls were tested by someone independent, that serious issues
              were fixed, and that the board knew about both. A scan export
              rarely does that job. A human-led penetration test with a retest
              does.
            </p>
          </div>
          <div className="mt-8 flex items-start gap-3 rounded-md border-l-2 border-[#D9A441] bg-[#17191F] px-4 py-4 text-[12px] leading-[1.7] text-[#D7DCE5] sm:text-[14px] 2xl:text-[16px]">
            <Icon
              icon="bi:exclamation-triangle-fill"
              width={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#D9A441]"
            />
            <p>
              <strong className="font-semibold text-white">
                Permission is the starting point.
              </strong>{" "}
              Probing systems without consent can fall foul of Australian
              computer offence laws. We agree scope and rules of engagement in
              writing first, and we read your cloud host's testing policy.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[692px] text-[20px] font-medium sm:leading-[57px] tracking-[-0.02em] text-white sm:text-[32px] 2xl:text-[38px]">
            What CREST Accreditation Means for an Australian Buyer
          </h2>
          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            CREST is an international non-profit that audits testing firms for
            method, client data protection and tester development. ISECURION
            holds CREST accreditation for penetration testing, and CREST can
            confirm it.
          </p>

          <div className="mt-8 rounded-md border border-[#18242F] p-4 pt-5 sm:p-6 sm:pt-[20px]">
            <div className="mb-[18px] flex items-center gap-3">
              <span className="h-px w-[35px] shrink-0 bg-[#0FEADB]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0FEADB] sm:text-[12px] 2xl:text-[14px]">
                Why It Matters in a Vendor Review
              </p>
            </div>
            <ul className="space-y-[8px] text-[12px] leading-[1.6] text-[#AEB8C8] sm:text-[14px] sm:leading-[1.6] 2xl:text-[15px]">
              {[
                [
                  "Independent scrutiny of our method",
                  "a third party has examined how we plan, run and report tests",
                ],
                [
                  "A credential you can verify",
                  "your procurement or risk team can confirm it with the issuing body",
                ],
                [
                  "A precise scope",
                  " accreditation covers penetration testing, and we describe it as granted",
                ],
                [
                  "Reviewed deliverables",
                  "a second tester reviews each report before release",
                ],
                ["See it first", "request a sanitised sample report"],
              ].map(([title, text]) => (
                <li key={title} className="flex items-center gap-[10px]">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-white" />
                  <p>
                    <strong className="font-semibold text-white">
                      {title}
                    </strong>{" "}
                    <span>- {text}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-[38px] rounded-md border-l-[3px] border-[#32C7D0] bg-[#0A191F] px-[14px] py-[13px] text-[12px] leading-[26px] text-[#C8D1E0] sm:text-[13px] 2xl:text-[14px]">
            <strong className="font-semibold text-white">
              CREST and IRAP serve different purposes.
            </strong>{" "}
            IRAP, run by the Australian Signals Directorate, has endorsed
            assessors evaluate cloud and government systems against the
            Information Security Manual. If a government buyer needs IRAP,
            mention it when we scope and we will state in writing how we can
            contribute.
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[620px] text-[20px] font-medium sm:leading-[57px] tracking-[-0.02em] text-white sm:text-[32px] 2xl:text-[38px]">
            How Australian Frameworks Connect to Testing
          </h2>
          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Few of these name a penetration test outright, but each creates a
            reason to run one. Use the table to see which framework your test
            report needs to support.
          </p>
          <div className="mt-8 space-y-3 lg:hidden">
            {standardsRows.map((row) => (
              <article
                key={row.name}
                className="rounded-md border border-[#172333] bg-[#090B21] p-4"
              >
                <h3 className="text-[14px] font-semibold leading-[1.4] text-white">
                  {row.name}
                </h3>
                <div className="mt-3 space-y-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AEB8D0]">
                      What it asks of you
                    </p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-[#9AA6CB]">
                      {row.expectation}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AEB8D0]">
                      How testing helps
                    </p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-[#9AA6CB]">
                      {row.reaches}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 hidden overflow-x-auto rounded-md border border-[#172333] lg:block">
            <table className="w-full min-w-[690px] border-collapse text-left">
              <thead className="bg-[#7C5CFF29] text-[#ECE8FF]">
                <tr>
                  <th className="w-[18%] px-3 py-3 text-[11px] font-semibold sm:px-4 sm:py-[14px] sm:text-[14px] 2xl:px-[24px] 2xl:text-[17px]">
                    Framework
                  </th>
                  <th className="w-[58%] px-3 py-3 text-[11px] font-semibold sm:px-3 sm:py-[14px] sm:text-[14px] 2xl:px-[13px] 2xl:text-[17px]">
                    What it asks of you
                  </th>
                  <th className="w-[24%] px-3 py-3 text-[11px] font-semibold sm:px-3 sm:py-[14px] sm:text-[14px] 2xl:px-[13px] 2xl:text-[17px]">
                    How testing helps
                  </th>
                </tr>
              </thead>
              <tbody>
                {standardsRows.map((row) => (
                  <tr
                    key={row.name}
                    className="border-t border-[#192536] bg-[#090B21] align-top even:bg-[#090B21]"
                  >
                    <th className="px-3 py-3 text-[12px] font-semibold leading-[1.5] text-white sm:px-5 sm:py-4 sm:text-[15px] sm:leading-[1.7] 2xl:px-[24px] 2xl:py-[18px] 2xl:text-[19px] 2xl:leading-[31px]">
                      {row.name}
                    </th>
                    <td className="px-3 py-3 text-[12px] leading-[1.5] text-[#9AA6CB] sm:px-3 sm:py-4 sm:text-[15px] sm:leading-[1.7] 2xl:px-[13px] 2xl:py-[14px] 2xl:text-[19px] 2xl:leading-[31px]">
                      {row.expectation}
                    </td>
                    <td className="px-3 py-3 text-[12px] leading-[1.5] text-[#9AA6CB] sm:px-3 sm:py-4 sm:text-[15px] sm:leading-[1.7] 2xl:px-[13px] 2xl:py-[14px] 2xl:text-[19px] 2xl:leading-[31px]">
                      {row.reaches}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-md border-l-[3px] border-[#32C7D0] bg-[#0A191F] px-[14px] py-[13px] text-[12px] leading-[1.7] text-[#C8D1E0] sm:text-[13px] 2xl:text-[14px]">
            <p>
              <strong className="font-semibold text-white">
                One test, several audiences.
              </strong>{" "}
              If you serve APRA-regulated customers, expect their third-party
              risk teams to ask for the same report your own auditors want.
              Scope it once so it answers both.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[692px] text-[20px] font-medium sm:leading-[57px] text-[#FEFEFE] sm:text-[32px] 2xl:text-[38px]">
            Questions a Penetration Test Answers
          </h2>
          <p className="mx-auto mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Executives rarely ask for a test type. They ask a question. Here are
            the ones we hear most often, and what we test to answer them.
          </p>
          <div className="mt-11 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {relatedServices.map((service) => (
              <article
                key={service.title}
                className="rounded-[16px] border border-[#1B2940] bg-[#070D1A] p-4 sm:p-5 lg:p-6"
              >
                <span
                  className={`flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-gradient-to-br ${service.gradient}`}
                >
                  <Icon
                    icon={service.icon}
                    className={`text-[22px] ${service.iconColor}`}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-4 text-[14px] font-extrabold leading-[1.4] text-white sm:text-[16px] 2xl:text-[19px]">
                  {service.title}
                </h3>
                <p className="mt-2 text-[12px] leading-[1.65] text-[#9AA6CB] sm:text-[14px] 2xl:text-[16px]">
                  {service.text}
                </p>
              </article>
            ))}
          </div>

          <p className="mx-auto max-w-[1094px] mt-10 text-center text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px]">
            Test depth is your call: black box imitates an outsider with no
            inside knowledge, grey box adds test accounts and documentation and
            fits most applications, and white box adds architecture and source
            code for maximum depth.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[692px] text-[20px] font-medium sm:leading-[57px] text-[#FEFEFE] sm:text-[32px] 2xl:text-[38px]">
            How We Run an Engagement With Australian Clients
          </h2>

          <ol className="relative mx-auto mt-14 w-full max-w-[920px] before:absolute before:bottom-8 before:left-[13px] before:top-0 before:w-px before:bg-[#164B4A] md:mt-16 md:before:bottom-0 md:before:left-1/2 md:before:-translate-x-1/2">
            {engagementPhases.map((item, index) => (
              <li
                key={item.phase}
                className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 pb-8 last:pb-0 md:min-h-[141px] md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] md:gap-x-0 md:pb-0"
              >
                <span className="z-10 col-start-1 row-start-1 flex h-[28px] w-[28px] items-center justify-center border border-[#087D76] bg-[#050B16] text-[13px] font-medium text-[#10C9C0] md:col-start-2 md:justify-self-center">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div
                  className={`col-start-2 row-start-1 ${
                    index % 2 === 0
                      ? "md:col-start-1 md:pr-7 md:text-right"
                      : "md:col-start-3 md:pl-7 md:text-left"
                  }`}
                >
                  <p className="text-[12px] font-semibold tracking-[0.12em] text-[#10C9C0] sm:text-[15px]">
                    {item.phase}
                  </p>
                  <h3 className="mt-1 text-[16px] font-medium leading-[1.35] text-[#F5F6FA] sm:text-[23px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-[1.65] text-[#B8BEC9] sm:text-[15px] sm:leading-[1.6]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[620px] text-[20px] font-medium sm:leading-[57px] tracking-[-0.02em] text-white sm:text-[32px] 2xl:text-[38px]">
            Where AI Fits in Our Testing
          </h2>

          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            We use AI where it saves time on repetitive work and leave the
            judgement calls to people.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {[
              {
                label: "MAPPING",
                title: "Faster discovery",
                description:
                  "AI helps chart large applications, parameters and technologies so more of the surface gets covered inside the same window.",
              },
              {
                label: "TRIAGE",
                title: "Less noise",
                description:
                  "Related scanner results are grouped and test ideas suggested, then a tester confirms or discards each one by hand.",
              },
              {
                label: "REPORTING",
                title: "Clearer write-ups",
                description:
                  "AI drafts evidence notes and remediation steps. A senior tester edits them and signs off the final report.",
              },
            ].map((item) => (
              <article
                key={item.label}
                className="rounded-[16px] border border-[#1B2940] bg-[#0C1422] p-5 sm:p-6"
              >
                <p className="text-[10px] font-semibold tracking-[0.12em] text-[#22D3EE] sm:text-[13px]">
                  {item.label}
                </p>
                <h3 className="mt-2 text-[15px] font-bold leading-[1.4] text-white sm:text-[19px]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[12px] leading-[1.75] text-[#9AA6CB] sm:text-[16px]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-[10px] border-l-[3px] border-[#10D6D0] bg-[#22D3EE12] px-4 py-5 text-[12px] leading-[1.7] text-[#E0E7EE] sm:py-6 sm:text-[16px]">
            <p>
              <strong className="font-semibold text-white">Our limits:</strong>{" "}
              No finding is reported on AI output alone, AI activity stays
              inside the agreed scope, and any use of AI tools with your data is
              agreed in writing first. If you are shipping AI features yourself,
              we test those as well.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[620px] text-[20px] font-medium sm:leading-[57px] tracking-[-0.02em] text-white sm:text-[32px] 2xl:text-[38px]">
            Reporting Duties at a Glance
          </h2>

          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Each regime has its own trigger and its own clock, and one incident
            can start several of them. Treat this as planning guidance and
            confirm the current rules with your advisers.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {[
              {
                period: "72 hrs",
                icon: "bi:bank",
                title: "APRA-regulated entities",
                description:
                  "Notify APRA within 72 hours of a material information security incident, and within 10 business days of becoming aware of a material control weakness.",
                source: "Source: CPS 234",
              },
              {
                period: "12 / 72 hrs",
                icon: "bi:lightning-charge-fill",
                title: "Critical infrastructure",
                description:
                  "Report a cyber incident with significant impact within 12 hours and one with relevant impact within 72 hours, to the Australian Cyber Security Centre, with a written follow-up if the first report was oral.",
                source: "Source: SOCI Act",
              },
              {
                period: "72 hrs",
                icon: "bi:currency-dollar",
                title: "Ransomware payments",
                description:
                  "Report a ransomware or extortion payment to ASD within 72 hours of paying or becoming aware of the payment. Applies to critical infrastructure entities and businesses above A$3 million turnover.",
                source: "Source: Cyber Security Act 2024, from 30 May 2025",
              },
              {
                period: "30 days",
                icon: "bi:lock-fill",
                title: "Eligible data breaches",
                description:
                  "Assess a suspected breach within 30 days, and notify the Information Commissioner and affected people as soon as practicable if serious harm is likely.",
                source: "Source: Privacy Act, NDB scheme",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-[14px] border border-[#1B2940] bg-[#0C1422] p-5 sm:p-6"
              >
                <h3 className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#22D3EE] sm:text-[34px]">
                  {item.period}
                </h3>
                <div className="mt-1 flex flex-row items-center gap-2">
                  <Icon
                    icon={item.icon}
                    className="shrink-0 text-[18px] text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <h4 className="text-[13px] font-semibold leading-[1.4] text-white sm:text-[19px]">
                    {item.title}
                  </h4>
                </div>
                <p className="mt-2 text-[12px] leading-[1.7] text-[#9AA6CB] sm:text-[16px]">
                  {item.description}
                </p>
                <p className="mt-3 text-[10px] italic leading-[1.5] text-[#7F8BB5] sm:text-[14px]">
                  {item.source}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-9 flex items-start gap-2.5 rounded-[9px] border-l-[3px] border-[#C8912A] bg-[#FBBF2412] px-3 py-4 text-[12px] leading-[1.65] text-[#D6D8DD] sm:px-4 sm:py-4 sm:text-[16px]">
            <Icon
              icon="bi:exclamation-triangle-fill"
              className="mt-0.5 shrink-0 text-[23px] text-[#FBBF24]"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-white">
                On the watch list:
              </strong>{" "}
              A draft Privacy Amendment (Personal Data Protection) Bill 2026
              proposes a 72-hour deadline for notifying the Commissioner. It is
              a consultation draft, so check its status before you plan around
              it.
            </p>
          </div>

          <div className="mt-6 rounded-[9px] border-l-[3px] border-[#0FEADB] bg-[#22D3EE12] px-3 py-5 text-[12px] leading-[1.7] text-[#D1D9E1] sm:px-4 sm:py-6 sm:text-[16px]">
            <p>
              <strong className="font-semibold text-white">
                Dealing with an incident right now?
              </strong>{" "}
              Our{" "}
              <a
                href="/services/vciso"
                className="text-[#168BFF] underline decoration-[#168BFF]/60 underline-offset-2 hover:text-[#63B3FF]"
              >
                incident response and DFIR team
              </a>{" "}
              can help, and our{" "}
              <a
                href="/services/managed-security-services"
                className="text-[#168BFF] underline decoration-[#168BFF]/60 underline-offset-2 hover:text-[#63B3FF]"
              >
                managed security service
              </a>{" "}
              watches your environment around the clock.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[620px] text-[20px] font-medium sm:leading-[57px] tracking-[-0.02em] text-white sm:text-[32px] 2xl:text-[38px]">
            Sectors We Test For in Australia
          </h2>
          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Each sector arrives with a different regulator, a different risk and
            a different kind of audience for the report.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {sectorCards.map((sector) => (
              <article
                key={sector.title}
                className="overflow-hidden rounded-[16px] border border-[#1B2940] bg-[#0C1422]"
              >
                <div
                  className={`flex min-h-[52px] items-center gap-2.5 bg-gradient-to-r ${sector.gradient} px-4 py-3.5 sm:px-5`}
                >
                  <Icon
                    icon={sector.icon}
                    className="shrink-0 text-[18px] text-white"
                    aria-hidden="true"
                  />
                  <h3 className="text-[13px] font-bold leading-[1.4] text-white sm:text-[18px]">
                    {sector.title}
                  </h3>
                </div>

                <div className="p-4 sm:px-5 sm:py-5">
                  <p className="text-[12px] leading-[1.7] text-[#9AA6CB] sm:text-[16px]">
                    {sector.description}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {sector.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[12px] leading-[1.6] text-[#C3CCE6] sm:text-[16px]"
                      >
                        <Icon
                          icon="bi:check-circle-fill"
                          className="mt-0.5 shrink-0 sm:text-[16px] text-[#A4C75F]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[620px] text-[20px] font-medium sm:leading-[57px] tracking-[-0.02em] text-white sm:text-[32px] 2xl:text-[38px]">
            Get the Most From Your Test
          </h2>
          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            A little preparation shortens the engagement and sharpens the
            report.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            {testPreparation.map((group) => (
              <article
                key={group.title}
                className="rounded-[9px] border border-[#1B2635] bg-[#0F1724] p-5 sm:p-6"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-[2px] w-[31px] shrink-0 bg-[#12C9C0]"
                  />
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#12D6CE] sm:text-[14px]">
                    {group.title}
                  </h3>
                </div>
                <ul className="mt-5 list-disc space-y-3 pl-5 marker:text-white">
                  {group.points.map((point) => (
                    <li
                      key={point}
                      className="pl-0 text-[12px] font-medium leading-[1.6] text-[#F0F2F7] sm:text-[15px]"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-[140px]">
          <h2 className="text-center text-[20px] font-medium sm:leading-[57px] tracking-[-0.02em] text-white sm:text-[32px] 2xl:text-[38px]">
            Where We Work
          </h2>
          <p className="mt-2 mx-auto max-w-[984px] text-center space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            We support organisations across every state and territory, including
            Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra, the Gold
            Coast, Newcastle, Hobart and Darwin. Testing is delivered remotely,
            and we join workshops, readouts and tabletop exercises by video.
          </p>

          <ul
            aria-label="Australian service areas"
            className="mt-9 flex flex-wrap items-center justify-center gap-2"
          >
            {serviceAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-[#34416A] bg-[#111A35] px-3 py-1.5 text-[10px] leading-4 text-[#D4DCEC] sm:text-[13px]"
              >
                {area}
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[692px] text-[20px] font-medium sm:leading-[57px] text-[#FEFEFE] sm:text-[32px] 2xl:text-[38px]">
            Related ISECURION Services
          </h2>
          <p className="mx-auto mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Testing usually sits alongside monitoring, response and governance
            work. These are the services Australian clients most often combine
            with it.
          </p>
          <div className="mt-11 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {relatedServiceCards.map((service) => (
              <article
                key={service.title}
                className="rounded-[16px] border border-[#1B2940] bg-[#0C1422] p-4 sm:p-5 lg:p-6"
              >
                <span
                  className={`flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-gradient-to-br ${service.gradient}`}
                >
                  <Icon
                    icon={service.icon}
                    className={`text-[22px] ${service.iconColor}`}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-4 text-[14px] font-extrabold leading-[1.4] text-white sm:text-[16px] 2xl:text-[19px]">
                  {service.title}
                </h3>
                <p className="mt-2 text-[12px] leading-[1.65] text-[#9AA6CB] sm:text-[14px] 2xl:text-[16px]">
                  {service.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-[116px] sm:pt-20 lg:px-8">
          <h2 className="text-center text-[20px] font-medium tracking-[-0.02em] text-[#FEFEFE] sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]">
            For Australian Consultancies and MSPs
          </h2>
          <div className="mt-9 rounded-[16px] bg-black px-4 py-7 text-center sm:mt-[52px] sm:px-6 sm:py-8 lg:px-8">
            <h3 className="text-[16px] font-semibold leading-6 text-white sm:text-[17px] 2xl:text-[19px]">
              Need testing capacity without hiring?
            </h3>
            <p className="mx-auto mt-4 max-w-[1000px] text-[13px] leading-[1.7] text-[#D1D1D1] sm:mt-5 sm:text-[15px] 2xl:text-[15px]">
              We can supply extra testers or niche skills, writing up results in
              your format and under your name wherever client contracts permit.
            </p>
            <a
              href="#quote-form"
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-white px-5 text-[14px] font-medium text-[#31435C] transition-colors hover:bg-[#DCE8F7] sm:mt-8 sm:px-6 2xl:text-[15px]"
            >
              Talk to Us <span className="ml-1">→</span>
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="text-[20px] font-medium text-[#FEFEFE] sm:text-[30px] sm:leading-[57px] 2xl:text-[38px]">
            Frequently Asked Questions:
            <br />
            Penetration Testing in Australia
          </h2>
          <div className="mt-8 space-y-[15px]">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-[6px] border border-[#17252E] bg-[#070D1A]"
              >
                <summary className="flex min-h-[54px] cursor-pointer list-none items-stretch justify-between text-[12px] font-medium text-[#E4E9F1] marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 flex-1 items-center px-3 py-3 font-medium text-[13px] sm:px-4 sm:text-[15px] 2xl:text-[18px]">
                    {faq.question}
                  </span>
                  <span className="flex w-12 shrink-0 items-center justify-center bg-[#191F2A] text-[24px] font-light text-[#D8DBE1] sm:w-[58px]">
                    <span className="transition-transform group-open:rotate-45 text-[22px]">
                      +
                    </span>
                  </span>
                </summary>
                <p className="border-t border-[#17252E] px-3 py-4 text-[13px] leading-[1.7] text-[#AAB5C5] sm:px-4 sm:text-[14px] 2xl:text-[16px]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
      <InsightCTA
        heading="Put Your Australian Penetration Test on the Calendar"
        paragraph="Accredited by CREST for penetration testing, empanelled by CERT-In and certified to ISO 27001:2022. Give us your regulator, deadline and systems, and we will send back a scope and a timetable."
        buttons={[
          {
            href: "/company/contact",
            content: (
              <>
                Request a Scoping Call
                <Icon icon="ep:right" width={20} aria-hidden="true" />
              </>
            ),
          },
          {
            href: "/services/vulnerability-assessment-penetration-testing",
            content: "Explore VAPT services",
            className:
              "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
          },
          {
            href: "/company/contact",
            content: "Request a Sample Report",
            className:
              "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
          },
        ]}
      />
    </main>
  );
}

export default page;
