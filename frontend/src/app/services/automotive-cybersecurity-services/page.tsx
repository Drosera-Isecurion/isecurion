"use client";
import { useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import { automotiveCybersecurityServices } from "../../../services/api/contact";
import {
  AnimatedCard,
  Animation,
  LeftAnimation,
  WordReveal,
} from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import Link from "next/link";

const serviceslist = [
  "ISO 21434 & AIS 189 Compliant",
  "TARA & CSMS Implementation",
  "AIS 190 / R156 SUMS Support",
  "TISAX Assessment Support",
  "Automotive Penetration Testing",
  "OEM, Supplier & EV Coverage",
];

interface ContactFormData {
  email: string;
  companyName: string;
  service: string;
  turnstileToken: string;
  consent: boolean;
}

const helpCards = [
  {
    title: "Automotive OEMs",
    icon: "boxicons:check-shield",
    description:
      "Vehicle manufacturers requiring full CSMS implementation, TARA, ISO 21434 compliance, and AIS 189 documentation for vehicle type approval in India and global markets.",
  },
  {
    title: "Tier-1 & Tier-2 Suppliers",
    icon: "boxicons:enterprise",
    description:
      "ECU, embedded systems, and vehicle software suppliers needing TISAX compliance, ISO 21434 cybersecurity engineering alignment, and supply chain security documentation for OEM contracts.",
  },
  {
    title: "Electric Vehicle Manufacturers",
    icon: "boxicons:thunder",
    description:
      "EV startups and established EV manufacturers integrating connected technologies, OTA updates, charging infrastructure, and battery management systems requiring AIS 189 and AIS 190 compliance.",
  },
  {
    title: "Automotive Software Companies",
    icon: "boxicons:code-alt-filled",
    description:
      "Organizations developing automotive OS, AUTOSAR stacks, middleware, and connected vehicle applications that must demonstrate cybersecurity engineering to global OEM customers.",
  },
  {
    title: "ADAS & Autonomous Vehicle Firms",
    icon: "coolicons:agent-round",
    description:
      "Companies building advanced driver assistance systems, sensor fusion platforms, and autonomous driving software requiring comprehensive cybersecurity risk assessment and secure development practices.",
  },
  {
    title: "Connected Vehicle Platform Providers",
    icon: "akar-icons:cloud",
    description:
      "Telematics, fleet management, and remote diagnostics platform providers needing cloud security assessments, OTA security architecture, and V2X security evaluations.",
  },
];

const serviceCards = [
  {
    title: "ISO 21434 Compliance Consulting",
    subtitle: "Automotive Cybersecurity Engineering",
    points: [
      "Cybersecurity gap assessment against ISO 21434",
      "TARA (Threat Analysis and Risk Assessment)",
      "Cybersecurity goals and requirements definition",
      "Secure product development lifecycle integration",
      "Verification, validation, and evidence documentation",
    ],
  },
  {
    title: "AIS 189 CSMS Implementation",
    subtitle: "India's Mandatory Cybersecurity Standard",
    points: [
      "Cybersecurity governance framework development",
      "Risk management policies and procedures",
      "Vulnerability monitoring and disclosure processes",
      "Incident response plan for vehicle cybersecurity",
      "Homologation documentation preparation",
    ],
  },
  {
    title: "AIS 190 / R156 SUMS Implementation",
    subtitle: "Software Update Management System",
    points: [
      "OTA update security architecture review",
      "Software integrity validation mechanisms",
      "Cryptographic authentication of update packages",
      "Rollback and recovery control implementation",
      "Software version traceability documentation",
    ],
  },
  {
    title: "TISAX Assessment Support",
    subtitle: "Automotive Supply Chain Security",
    points: [
      "TISAX readiness gap assessment",
      "Information security controls implementation",
      "Prototype protection and IP security measures",
      "Pre-assessment preparation and mock audit",
      "Assessment body coordination support",
    ],
  },
  {
    title: "UNECE R155 Compliance Advisory",
    subtitle: "Global Type Approval Regulation",
    points: [
      "R155 gap assessment and readiness review",
      "CSMS alignment with UNECE requirements",
      "Supply chain cybersecurity governance",
      "Threat intelligence and monitoring processes",
      "Type approval authority documentation support",
    ],
  },
  {
    title: "Automotive Penetration Testing",
    subtitle: "Vehicle & System Security Testing",
    points: [
      "ECU and embedded system security testing",
      "Infotainment and telematics unit assessment",
      "CAN bus and in-vehicle network testing",
      "Mobile companion app penetration testing",
      "Cloud backend and OTA infrastructure testing",
    ],
  },
];

const methodologySteps = [
  {
    number: "01",
    step: "Step 01",
    title: "Gap Assessment",
    description:
      "Evaluate existing security practices, documentation, and processes against ISO 21434, AIS 189, AIS 190, and TISAX requirements to define scope and compliance gaps.",
    side: "left",
  },
  {
    number: "02",
    step: "Step 02",
    title: "TARA Execution",
    description:
      "Conduct structured Threat Analysis and Risk Assessment covering vehicle systems, ECUs, communication interfaces, and backend infrastructure to identify and prioritize cybersecurity risks.",
    side: "right",
  },
  {
    number: "03",
    step: "Step 03",
    title: "CSMS Development",
    description:
      "Develop cybersecurity governance policies, organizational roles, risk management procedures, vulnerability monitoring, and incident response processes aligned with regulatory requirements.",
    side: "left",
  },
  {
    number: "04",
    step: "Step 04",
    title: "Secure SDLC Integration",
    description:
      "Embed cybersecurity requirements, design reviews, threat modeling, and security testing gates into automotive software and hardware development workflows.",
    side: "right",
  },
  {
    number: "05",
    step: "Step 05",
    title: "Security Testing",
    description:
      "Perform automotive penetration testing on ECUs, infotainment, V2X, OTA, mobile apps, and cloud infrastructure to validate security controls and identify residual vulnerabilities.",
    side: "left",
  },
  {
    number: "06",
    step: "Step 06",
    title: "Compliance Documentation & Monitoring",
    description:
      "Prepare homologation-ready documentation for type approval authorities and establish ongoing vulnerability monitoring and CSMS maintenance processes post-production.",
    side: "right",
  },
];

const whatYouRecieve = [
  {
    heading: "Gap Assessment Report",
    description:
      "Detailed findings mapping current security posture against ISO 21434, AIS 189, AIS 190, TISAX, and UNECE R155/R156 requirements with prioritized remediation roadmap.",
  },
  {
    heading: "TARA Documentation",
    description:
      "Complete Threat Analysis and Risk Assessment documentation covering identified threats, attack paths, risk ratings, and cybersecurity goals for regulatory submission.",
  },
  {
    heading: "CSMS Policy Package",
    description:
      "Governance policies, risk management procedures, vulnerability monitoring processes, and incident response plans aligned with AIS 189 and ISO 21434 requirements.",
  },
  {
    heading: "Penetration Test Report",
    description:
      "Detailed automotive penetration testing findings with vulnerability evidence, risk ratings, remediation guidance, and executive summary for type approval documentation.",
  },
];

const whyIsecurion = [
  {
    title: "Automotive-Specific Expertise",
    description:
      "Not generic IT security. Our team combines automotive engineering knowledge with advanced cybersecurity expertise covering ECU security, CAN bus, automotive protocols, and vehicle architecture.",
    icon: "boxicons:car-bolt",
    background: "bg-[#060D1B]",
  },
  {
    title: "Multi-Framework Coverage",
    description:
      "Single integrated engagement covering ISO 21434, AIS 189, AIS 190, TISAX, UNECE R155, and R156 - eliminating duplication, reducing cost, and accelerating compliance timelines.",
    icon: "bx:layer",
    background: "bg-[#08142D]",
  },
  {
    title: "Pan-India Delivery",
    description:
      "Physical presence and delivery capability across Bangalore, Pune, Chennai, Hyderabad, Delhi NCR, Mumbai, and Ahmedabad - covering all major automotive manufacturing and R&D hubs.",
    icon: "akar-icons:location",
    background: "bg-gradient-to-b from-[#0FEADB] to-[#000000]",
  },
  {
    title: "Homologation-Ready Documentation",
    description:
      "All deliverables are structured for submission to type approval authorities. We understand what regulators expect and produce documentation that supports vehicle certification processes.",
    icon: "cuida:document-texts-outline",
    background: "bg-gradient-to-b from-[#0FEADB] to-[#000000]",
  },
  {
    title: "CERT-In Empanelled",
    description:
      "ISECURION is a CERT-In empanelled cybersecurity organization. Our automotive penetration testing reports and security assessments carry the credibility recognized by Indian regulatory bodies.",
    icon: "charm:certificate",
    background: "bg-[#071126]",
  },
  {
    title: "Long-Term Partnership",
    description:
      "Automotive cybersecurity is an ongoing requirement - not a one-time project. ISECURION supports continuous CSMS maintenance, post-production vulnerability monitoring, and annual compliance reviews.",
    icon: "fa7-regular:handshake-simple",
    background: "bg-[#080D1B]",
  },
];

const faqs = [
  {
    question: "What is ISO/SAE 21434 and why is it important?",
    answer:
      "ISO/SAE 21434 is the international standard for automotive cybersecurity engineering. It defines processes for managing cybersecurity risks across the vehicle lifecycle - from concept through decommissioning. It forms the technical foundation for AIS 189 compliance in India and UNECE R155 compliance in global markets, and is increasingly demanded by OEMs from their entire supply chain.",
  },
  {
    question: "What are AIS 189 and AIS 190 in India?",
    answer:
      "AIS 189 defines Cybersecurity Management System (CSMS) requirements for vehicles in India, covering governance, TARA, secure development, vulnerability monitoring, and incident response. AIS 190 establishes a Software Update Management System (SUMS) for secure OTA updates. Both are becoming mandatory for vehicle homologation (type approval) in India and align with UNECE R155 and R156 respectively.",
  },
  {
    question: "Who needs automotive cybersecurity compliance in India?",
    answer:
      "Compliance is required for automotive OEMs seeking type approval, Tier-1 and Tier-2 suppliers providing ECUs, software, and hardware components, EV manufacturers, automotive software companies, connected vehicle platform providers, ADAS and autonomous vehicle technology firms, and engineering service companies working with global OEMs who require TISAX or ISO 21434 alignment from their supply chain.",
  },
  {
    question: "What is TISAX and who needs it?",
    answer:
      "TISAX (Trusted Information Security Assessment Exchange) is an information security assessment framework for the automotive supply chain, ensuring secure handling of confidential OEM data, prototype information, and intellectual property. Global OEMs including European manufacturers require Tier-1 suppliers, engineering service providers, and software development partners in India to achieve TISAX compliance before sharing sensitive product information or receiving contracts.",
  },
  {
    question: "What is TARA in automotive cybersecurity?",
    answer:
      "TARA (Threat Analysis and Risk Assessment) is a structured methodology required by ISO 21434 and AIS 189 to identify, evaluate, and prioritize cybersecurity risks affecting vehicle systems and communication interfaces. It involves identifying assets, damage scenarios, threat scenarios, attack paths, and risk ratings - forming the basis for defining cybersecurity goals and selecting appropriate security controls for vehicle systems.",
  },
  {
    question: "How long does ISO 21434 or AIS 189 compliance take?",
    answer:
      "Timelines vary by organization maturity and scope. Typically a gap assessment takes 2-4 weeks. TARA execution requires 3-6 weeks depending on vehicle system complexity. CSMS framework development takes 6-12 weeks. Full compliance readiness including secure SDLC integration, penetration testing, and homologation documentation preparation typically requires 3-6 months for a complete program.",
  },
  {
    question: "Does ISECURION support automotive penetration testing?",
    answer:
      "Yes. ISECURION conducts comprehensive automotive penetration testing covering ECUs and embedded systems, infotainment and telematics units, CAN bus and in-vehicle network security, V2X communication interfaces, mobile companion applications, OTA update mechanisms, and cloud backend infrastructure supporting connected vehicle services - with findings structured for type approval documentation.",
  },
  {
    question: "What is UNECE R155 and R156?",
    answer:
      "UNECE R155 requires vehicle manufacturers to implement a CSMS managing cybersecurity risks across the vehicle lifecycle - mandatory for type approval in UNECE member markets including the EU, Japan, and South Korea. Without R155 compliance vehicles cannot be sold in these markets. UNECE R156 requires a Software Update Management System (SUMS) with secure OTA update controls, version traceability, and integrity validation - closely mirrored by India's AIS 190.",
  },
  {
    question:
      "Can ISECURION support both Indian and global compliance simultaneously?",
    answer:
      "Yes. Since AIS 189 aligns with ISO 21434 and UNECE R155, and AIS 190 aligns with UNECE R156, ISECURION designs engagements to satisfy both Indian and global requirements in a single integrated program - avoiding duplication of effort, reducing overall compliance cost, and accelerating time-to-approval for organizations targeting both domestic and international automotive markets.",
  },
  {
    question:
      "Which cities in India does ISECURION serve for automotive cybersecurity?",
    answer:
      'ISECURION serves automotive clients across all major automotive manufacturing and R&D hubs in India including Bangalore (automotive R&D, EV startups), Pune (OEMs and Tier-1 suppliers), Chennai (the "Detroit of India"), Hyderabad (automotive software and embedded systems), Delhi NCR (OEM headquarters and regulatory bodies), Mumbai (corporate headquarters), and Ahmedabad (emerging EV manufacturing hub).',
  },
];

function AutomotiveCyberSecurityServices() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const { success, failure } = useFormRedirect();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ mode: "onChange" });

  const submit = async (data: ContactFormData) => {
    setLoading(true);
    try {
      if (!turnstileToken) {
        toast.error("Please complete CAPTCHA verification.");
        return;
      }
      const response = await automotiveCybersecurityServices({
        ...data,
        turnstileToken,
      });
      if (response.status === 200) {
        success();
        reset();
        setTurnstileToken("");
        turnstileRef.current?.reset();
      } else {
        failure();
      }
    } catch {
      failure();
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="bg-[#060D1B]">
      {/* hero section  */}
      <section className="relative w-full py-14 overflow-hidden bg-[#000000]">
        <div className="absolute w-[500px] h-[500px] blur-[100px] rounded-full bg-[#0FEADB3D]"></div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-13">
          <div className="flex-1 space-y-4 text-center lg:text-left">
            <p
              className="text-sm sm:text-base font-semibold uppercase text-[#0FEADB] sectionheading animate-hero-reveal"
              style={{ animationDelay: "550px" }}
            >
              ISO 21434 · AIS 189 · AIS 190 · TISAX · R155 · R156
            </p>
            <h1
              className="text-[#FFFFFF] animate-hero-reveal"
              style={{ animationDelay: "550px" }}
            >
              Automotive Cybersecurity Services
            </h1>
            <p
              className="text-sm sm:text-[17px] font-medium leading-[27px] text-[#D1D1D1] animate-hero-reveal"
              style={{ animationDelay: "550px" }}
            >
              ISECURION delivers end-to-end automotive cybersecurity consulting
              for vehicle manufacturers, Tier-1 suppliers, and EV companies
              across India. We implement Cybersecurity Management Systems
              (CSMS), conduct TARA, support ISO 21434 and AIS 189 compliance,
              and perform automotive penetration testing - helping you achieve
              vehicle type approval and global market access.
            </p>
            <ul
              className="text-sm font-normal list-disc ml-5 space-y-2 text-[#D1D1D1] animate-hero-reveal"
              style={{ animationDelay: "550px" }}
            >
              {serviceslist.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="flex-1 rounded-[20px] bg-[#202123] px-7 py-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ">
            <div>
              <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                Request Automotive Cybersecurity Consultation
              </h3>

              <p className="mt-3 text-[15px] leading-[1.5] text-[#D9D9D9]">
                Get a tailored automotive security consultation.
              </p>
            </div>

            {/* Form*/}
            <form className="mt-8" onSubmit={handleSubmit(submit)}>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="workEmail"
                    className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                  >
                    Work Email <span className="text-[#E42F23]">*</span>
                  </label>

                  <input
                    id="workEmail"
                    name="workEmail"
                    type="email"
                    placeholder="youremail@gmail.com"
                    className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-white outline-none placeholder:text-[#858585] ${errors.email ? "border border-red-500" : ""}`}
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="text-xs font-normal mt-1 text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="companyName"
                    className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                  >
                    Company Name <span className="text-[#E42F23]">*</span>
                  </label>

                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    placeholder="Company name"
                    className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-white outline-none placeholder:text-[#858585] ${errors.companyName ? "border border-red-500" : ""}`}
                    {...register("companyName", {
                      required: "Company Name is required",
                      pattern: {
                        value: /^[a-zA-Z0-9\s&.,'-]+$/,
                        message: "Please enter a valid company name",
                      },
                    })}
                  />
                  {errors.companyName && (
                    <p className="text-xs font-normal mt-1 text-red-500">
                      {errors.companyName.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 ">
                <div>
                  <label
                    htmlFor="resourcelevel"
                    className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                  >
                    Select Service Area{" "}
                    <span className="text-[#E42F23]">*</span>
                  </label>

                  <select
                    name=""
                    id=""
                    {...register("service", {
                      required: "Select Service",
                    })}
                    className={`h-[43px] w-full  rounded-[7px] border border-[#29292C] bg-[#090304] px-3 pr-10 text-[13px] text-[#858585] outline-none ${errors.service ? "border border-red-500" : ""}`}
                  >
                    <option value="">Select Service Area</option>
                    <option value=" ISO 21434 Compliance Consulting">
                      ISO 21434 Compliance Consulting
                    </option>
                    <option value="AIS 189 CSMS Implementation">
                      AIS 189 CSMS Implementation
                    </option>
                    <option value="AIS 190 SUMS Implementation">
                      AIS 190 SUMS Implementation
                    </option>
                    <option value="TISAX Assessment Support">
                      TISAX Assessment Support
                    </option>
                    <option value="Chennai">
                      UNECE R155 / R156 Compliance
                    </option>
                    <option value="Automotive Penetration Testing">
                      Automotive Penetration Testing
                    </option>
                    <option value="TARA (Threat Analysis & Risk Assessment)">
                      TARA (Threat Analysis & Risk Assessment)
                    </option>
                    <option value="Secure SDLC for Automotive">
                      Secure SDLC for Automotive
                    </option>
                  </select>
                  {errors.service && (
                    <p className="text-xs font-normal mt-1 text-red-500">
                      {errors.service.message}
                    </p>
                  )}
                </div>
              </div>

              {/* CAPTCHA */}
              <div className="flex min-h-[65px] items-center gap-3 mt-7">
                <div className="min-h-[65px] flex items-center">
                  <Turnstile
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                    onSuccess={(token) => setTurnstileToken(token)}
                    onExpire={() => setTurnstileToken("")}
                    onError={() => setTurnstileToken("")}
                  />
                </div>
              </div>
              {/* Consent */}
              <div className="mt-5 flex items-start gap-2.5">
                <input
                  id="consent"
                  type="checkbox"
                  {...register("consent", {
                    required:
                      "Please accept the Terms of Use and Privacy Policy",
                  })}
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
                />

                <label
                  htmlFor="consent"
                  className="text-[10px] leading-[1.7] text-[#BDBDBD] sm:text-[11px]"
                >
                  By clicking submit below, you agree to our Terms of Use and
                  Privacy Policy. Additionally, you consent to allow ISECURION
                  Technology & Consulting Pvt. Ltd. to store and process the
                  personal information submitted above to provide you the
                  content requested.
                </label>
              </div>
              {errors.consent && (
                <p className="mt-1 text-[11px] text-red-500">
                  {errors.consent.message}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className={`mt-8 flex h-[51px] w-full items-center justify-center rounded-[7px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
              >
                {loading ? "Request sending" : "Get Quote "}
                <span className="ml-1.5 text-[18px] leading-none">
                  <Icon icon="mdi:arrow-right" />
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Automotive Cybersecurity - From Compliance to Production
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Modern vehicles are software-defined platforms with 70-100 ECUs,
                millions of lines of embedded code, and connectivity across
                cellular, Wi-Fi, V2X, and cloud services. This creates a complex
                attack surface that regulators worldwide have mandated must be
                managed through a formal Cybersecurity Management System (CSMS).
                ISECURION helps automotive organizations build, implement, and
                maintain CSMS frameworks aligned with ISO 21434, AIS 189, AIS
                190, TISAX, UNECE R155, and R156 - covering the full vehicle
                lifecycle from concept to decommissioning.
              </p>
            </div>
          </Animation>
          <Animation>
            <div className="flex flex-col md:flex-row gap-10 mt-10">
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-medium text-[#0FEADB]">
                  The Regulatory Challenge
                </h3>
                <p className="text-sm sm:text-base font-normal leading-[25px] text-[#D1D1D1]">
                  India's AIS 189 and AIS 190 are becoming mandatory for vehicle
                  type approval. Globally, UNECE R155 and R156 are required for
                  access to EU, Japanese, and Korean markets. ISO 21434 and
                  TISAX are demanded by OEMs from their entire supply chain.
                  Non-compliance means blocked market access and lost contracts.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-medium text-[#0FEADB]">
                  ISECURION's Approach
                </h3>
                <p className="text-sm sm:text-base font-normal leading-[25px] text-[#D1D1D1]">
                  We deliver structured, evidence-based automotive cybersecurity
                  consulting - from gap assessments and TARA through CSMS policy
                  development, secure SDLC integration, automotive penetration
                  testing, and homologation documentation - in a single
                  integrated engagement aligned to both Indian and global
                  frameworks.
                </p>
              </div>
            </div>
          </Animation>
          <Animation>
            <div className="mt-10 space-y-4">
              <h3 className="text-base sm:text-lg font-medium text-[#0FEADB]">
                Dual Framework Efficiency
              </h3>
              <p className="text-sm sm:text-base font-normal leading-[27px] text-[#D1D1D1]">
                Since AIS 189 aligns with ISO 21434 and UNECE R155, and AIS 190
                aligns with R156, our engagements are designed to satisfy both
                Indian and global requirements simultaneously - avoiding
                duplication of effort and reducing time-to-compliance for
                organizations targeting multiple markets.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold sectionheading uppercase text-[#0FEADB]">
                Who We Help
              </p>

              <h2 className="lg:max-w-2xl text-[#FFFFFF]">
                Automotive Organizations Across the Ecosystem
              </h2>

              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION's automotive cybersecurity services address compliance
                and security needs across every tier of the automotive value
                chain.
              </p>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {helpCards.map((item, index) => (
              <AnimatedCard key={item.title} delay={index * 0.15}>
                <div className="relative h-full rounded-lg border border-[#0B15301F] bg-[#66666614] p-5">
                  <span className="absolute left-0 top-5 h-5 w-[2px] rounded-tr-2xl rounded-br-2xl bg-[#0FEADB]" />

                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-base sm:text-lg font-semibold max-w-[240px] text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <Icon
                      icon={item.icon}
                      className="shrink-0 text-2xl text-[#0FEADB]"
                    />
                  </div>

                  <p className="mt-4 text-sm font-normal leading-relaxed text-[#D1D1D1]">
                    {item.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Scope of Work  */}
      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold sectionheading uppercase text-[#0FEADB]">
                Scope of Services
              </p>

              <h2 className="lg:max-w-2xl text-[#FFFFFF]">
                Automotive Cybersecurity Services We Deliver
              </h2>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCards.map((item, index) => (
              <AnimatedCard key={item.title} delay={index * 0.15}>
                <div className="h-full rounded-lg border border-[#0B15301F] bg-[#66666614] p-5">
                  <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#FFFFFF]">
                    {item.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm font-normal leading-relaxed text-[#D1D1D1]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D1D1D1]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden bg-[#060D1B] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
          {/* Heading */}
          <Animation>
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.08em] text-[#0FEADB] sectionheading">
                Our Approach
              </p>

              <h2 className="text-[#FFFFFF]">
                Structured Automotive Cybersecurity Engagement
              </h2>

              <p className="mx-auto mt-3 max-w-4xl sectionDescription text-[#D1D1D1] ">
                ISECURION follows a proven, phased approach aligned with ISO
                21434 and AIS 189 process requirements.
              </p>
            </div>
          </Animation>

          {/* Timeline */}
          <div className="relative mx-auto mt-10 max-w-5xl sm:mt-12 lg:mt-14">
            {/* Center line on tablet/desktop; left-side line on mobile */}
            <div className="absolute bottom-5 left-[14px] top-1 w-px bg-gradient-to-b from-[#0FEADB] to-[#263028] sm:left-1/2 sm:-translate-x-1/2" />

            <div className="relative space-y-8 sm:space-y-8 lg:space-y-9">
              {methodologySteps.map((item, index) => (
                <AnimatedCard
                  delay={index * 0.15}
                  key={item.number}
                  className="relative grid min-w-0 grid-cols-[30px_minmax(0,1fr)] gap-x-3 sm:grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)] sm:gap-x-0"
                >
                  {/* Left content */}

                  <div
                    className={`col-start-2 min-w-0 w-full sm:col-start-1 sm:row-start-1 ${
                      item.side === "left"
                        ? "sm:pr-7 sm:text-right lg:pr-8"
                        : "hidden sm:invisible sm:block sm:pl-7 lg:pl-8"
                    }`}
                  >
                    {item.side === "left" && (
                      <>
                        <p className="text-sm tracking-[0.12em] text-[#0FEADB] sm:text-[14px]">
                          {item.step}
                        </p>
                        <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-3 sm:mt-5 w-full max-w-[455px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                          {item.description}
                        </p>
                      </>
                    )}
                  </div>

                  {/* Number marker */}
                  <div className="absolute left-0 top-0 z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center border border-[#0FEADB] bg-[#0A0D0B] text-[9px] font-normal text-[#0FEADB] sm:relative sm:col-start-2 sm:row-start-1 sm:mx-auto sm:h-[36px] sm:w-[36px]">
                    {item.number}
                  </div>

                  {/* Right content */}

                  <div
                    className={`min-w-0 w-full sm:col-start-3 sm:row-start-1 ${
                      item.side === "right"
                        ? "col-start-2 sm:pl-5 sm:text-left lg:pl-4"
                        : "hidden sm:invisible sm:block sm:pr-5 lg:pr-0"
                    }`}
                  >
                    {item.side === "right" && (
                      <>
                        <p className="text-sm tracking-[0.12em] text-[#0FEADB] sm:text-[14px]">
                          {item.step}
                        </p>
                        <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-3 sm:mt-5 w-full max-w-[485px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                          {item.description}
                        </p>
                      </>
                    )}
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-14 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row justify-between gap-10">
          <div className="w-full lg:w-[40%] lg:sticky lg:top-24 lg:self-start lg:h-fi">
            <LeftAnimation>
              <div className="space-y-4 text-center lg:text-left">
                <p className="text-sm sm:text-base font-semibold uppercase text-[#0FEADB] sectionheading">
                  What You Receive
                </p>

                <h2 className="text-[#FFFFFF]">What Clients Receive</h2>
              </div>
            </LeftAnimation>
          </div>
          <div className="w-full space-y-4 pl-5 sm:pl-10 border-l border-[#B1B1B114] lg:w-[50%]">
            {whatYouRecieve.map((item, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={index}
                className="flex items-start gap-4"
              >
                <span className="text-sm font-semibold text-[#0FEADB]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                    {item.heading}
                  </h3>
                  <p className="text-sm sm:text-base font-normal leading-[25px] text-[#D1D1D1]">
                    {item.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#060D1B] py-14 text-white sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Section Heading */}
          <Animation>
            <div className="mx-auto mb-10 max-w-6xl text-center sm:mb-12 lg:mb-14 space-y-4">
              <p className="text-sm font-semibold uppercase text-[#0FEADB] sm:text-base sectionheading">
                WHY ISECURION
              </p>

              <WordReveal
                text="What Sets ISECURION Apart in Automotive Cybersecurity"
                className="font-medium leading-tight tracking-tight text-white lg:max-w-3xl mx-auto text-center"
              ></WordReveal>

              <p
                className="mx-auto lg:max-w-[900px]  sectionDescription text-[#D1D1D1]"
                style={{ animationDelay: "700ms" }}
              >
                Discover how our automotive-focused expertise, integrated
                compliance capabilities and nationwide delivery help strengthen
                vehicle security and ensure long-term regulatory readiness.
              </p>
            </div>
          </Animation>

          {/* Security Domain Cards */}
          <div className="grid grid-cols-1 gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
            {whyIsecurion.map((domain, i) => (
              <AnimatedCard
                delay={i * 0.25}
                key={domain.title}
                className={`flex min-h-[220px] flex-col ${domain.background} p-5 transition-colors duration-300 sm:min-h-[230px] sm:p-6 lg:min-h-[234px] lg:px-[30px] lg:pb-14 lg:pt-12`}
              >
                <Icon
                  icon={domain.icon}
                  className="h-[32px] w-[32px] shrink-0 text-white"
                  aria-hidden="true"
                />

                <div className="pt-12">
                  <h3 className="text-base font-medium leading-7 text-white sm:text-lg">
                    {domain.title}
                  </h3>

                  <p className="mt-5 max-w-[300px] text-sm leading-[20px] text-[#D1D1D1] sm:text-base sm:leading-[25px]">
                    {domain.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        title={
          <>
            Frequently Asked Questions -
            <br className="hidden sm:block" />
            Automotive Cybersecurity
          </>
        }
        description="Find answers to common questions about automotive cybersecurity, regulatory compliance, vehicle security assessments and ongoing protection."
        faqs={faqs}
      />

      <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-t-[42px] pt-10">
            <div className="relative z-10 space-y-5">
              <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                Achieve Automotive Cybersecurity Compliance with ISECURION
              </h3>

              <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                Partner with ISECURION for end-to-end automotive cybersecurity
                consulting - from gap assessment and TARA through CSMS
                implementation, penetration testing, and homologation
                documentation across India and global markets.
              </p>

              <div className="flex flex-col gap-4 py-3 sm:flex-row">
                <Link href="/company/contact">
                  <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                    Request a Consultation Today
                    <span>
                      <Icon icon="ep:right" width={20} />{" "}
                    </span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AutomotiveCyberSecurityServices;
