"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import { useFormRedirect } from "../../../lib/formRedirect";
import { aiPoweredCyberattacksOnIndianBanks } from "../../../services/api/contact";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";

interface AssessmentFormData {
  email: string;
  companyname: string;
  phoneNumber: string;
  organisationType: string;
  need: string;
  consent: boolean;
}

const servingLocations = [
  "Mumbai",
  "Delhi NCR",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Ahmedabad",
  "Noida",
  "Gurugram",
  "Pune",
];

const organisationTypes = [
  "Bank",
  "NBFC / digital lender",
  "Fintech",
  "Payment service provider",
  "Insurer",
  "Other",
];

const needOptions = [
  "AI-assisted red team",
  "API and payment security testing",
  "Banking VAPT",
  "SOC and MDR",
  "Incident response",
  "Not sure yet",
];

const advisories = [
  {
    id: "CIAD-2026-0046 (9 Oct)",
    flagged:
      "Abuse of payment and disbursement APIs in BFSI, with possible use of AI-assisted tooling",
  },
  {
    id: "CIAD-2026-0049 (15 Oct)",
    flagged:
      "AI agents used as attack vectors, cutting the time from access to impact",
  },
  {
    id: "CIAD-2026-0058 (4 Nov)",
    flagged:
      'The AI-assisted "Crafty Falcon" campaign, naming ARTEX, PentAGI, Cairn and CyberStrikeAI',
  },
  {
    id: "CIAD-2026-0062 (20 Nov)",
    flagged: "Agentic AI frameworks and abuse of business payment workflows",
  },
];

const aiChanges = [
  {
    title: "Attack surface discovery",
    icon: "bi:globe2",
    description:
      "Internet-facing assets, forgotten subdomains and test systems are mapped automatically.",
  },
  {
    title: "Vulnerable applications",
    icon: "bi:window-stack",
    description:
      "Exposed applications are identified and analysed for flaws at speed.",
  },
  {
    title: "Identity compromise",
    icon: "bi:person-fill-lock",
    description:
      "Leaked credentials and weak authentication are tried against logins and keys.",
  },
  {
    title: "API and cloud abuse",
    icon: "bi:diagram-3-fill",
    description:
      "Business logic gaps and cloud misconfigurations are probed and chained.",
  },
];

const attackSurfaces = [
  {
    surface: "Core banking applications",
    weakness: "Flat networks, unpatched components",
    test: "Segmentation and privilege paths",
  },
  {
    surface: "Internet and mobile banking",
    weakness: "Session and authorisation flaws",
    test: "Web and mobile VAPT",
  },
  {
    surface: "UPI and payment processing",
    weakness: "Weak limits, replay, payout logic abuse",
    test: "Transaction and approval flows",
  },
  {
    surface: "Banking APIs and third parties",
    weakness: "Broken object-level authorisation, static keys",
    test: "API security testing, partner access",
  },
  {
    surface: "Cloud and digital lending",
    weakness: "Public storage, over-broad roles",
    test: "Cloud configuration review",
  },
  {
    surface: "Active Directory, IAM, privileged access",
    weakness: "Excessive rights, missing MFA",
    test: "Identity and privilege assessment",
  },
  {
    surface: "Customer databases",
    weakness: "Poor access control and logging",
    test: "Data access and exfiltration detection",
  },
  {
    surface: "Chatbots and AI agents",
    weakness: "Prompt injection, over-privileged tools",
    test: "AI and LLM security testing",
  },
  {
    surface: "Staff and customers",
    weakness: "Phishing and impersonation",
    test: "Phishing simulation and awareness",
  },
];

const warningSigns = [
  {
    title: "Tiny test transfers",
    icon: "bi:cash-coin",
    description:
      "Very small payouts to new beneficiaries, followed by larger amounts.",
  },
  {
    title: "Bursts of API calls",
    icon: "bi:lightning-charge-fill",
    description:
      "Rapid, varied requests against login, account or payout endpoints.",
  },
  {
    title: "Off-hours activity",
    icon: "bi:clock-history",
    description:
      "Admin logins or bulk transactions at night, on weekends or on holidays.",
  },
  {
    title: "Changed records or approvals",
    icon: "bi:pencil-square",
    description:
      "Unexpected edits to beneficiary details, limits or approval chains.",
  },
];

const priorities = [
  {
    title: "AI-assisted red team assessments",
    icon: "bi:bullseye",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    description:
      "Simulate a real intruder chaining phishing, exposed apps and weak access to reach payment systems. Learn what your team detects.",
  },
  {
    title: "Banking API and payment testing",
    icon: "bi:credit-card-2-front-fill",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    description:
      "Check authorisation, payout limits, approval flows and replay protection across UPI, gateway and partner APIs.",
  },
  {
    title: "Attack surface monitoring",
    icon: "bi:radar",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    description:
      "Track internet-facing assets, forgotten test servers and leaked credentials before attackers find them.",
  },
  {
    title: "Identity and privileged access",
    icon: "bi:person-fill-lock",
    gradient: "from-[#C026D3] to-[#7C3AED]",
    description:
      "Review MFA, admin rights, service accounts and static keys in Active Directory and IAM.",
  },
  {
    title: "Cloud and infrastructure security",
    icon: "bi:cloud-fill",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    description:
      "Find public storage, over-broad roles, open ports and unpatched systems, then fix the riskiest first.",
  },
  {
    title: "AI and LLM security assessments",
    icon: "bi:robot",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    description:
      "Test chatbots and agents for prompt injection, data leakage and tools that can do more than they should.",
  },
  {
    title: "24×7 monitoring and detection",
    icon: "bi:activity",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    description:
      "Alert on test-sized transfers, API call bursts and unusual logins, including weekends and holidays.",
  },
  {
    title: "Incident response and forensics",
    icon: "bi:life-preserver",
    gradient: "from-[#C026D3] to-[#7C3AED]",
    description:
      "Rehearse containment, preserve evidence and be ready to report to CERT-In within six hours.",
  },
];

const startingPlan = [
  {
    when: "Week 1",
    action:
      "List internet-facing assets, rotate exposed keys and enforce MFA on privileged access",
  },
  {
    when: "Week 2",
    action: "Review payout limits, maker-checker approvals and alerting",
  },
  {
    when: "Weeks 3 and 4",
    action:
      "Test APIs and payment flows, fix critical findings and run an incident response exercise",
  },
];

const services = [
  {
    title: "AI-driven penetration testing and red teaming",
    icon: "bi:bullseye",
    description:
      "Human-led attack simulation, assisted by AI, that chains weaknesses the way an intruder would.",
  },
  {
    title: "Banking application and API security",
    icon: "bi:bank2",
    description:
      "Internet banking, mobile apps and APIs tested for broken authorisation and business logic abuse.",
  },
  {
    title: "Payment ecosystem security",
    icon: "bi:credit-card-2-front-fill",
    description:
      "UPI, payment gateway and payout flows: limits, approvals, replay and beneficiary tampering.",
  },
  {
    title: "Cloud and infrastructure security",
    icon: "bi:cloud-fill",
    description:
      "Misconfigurations, exposed services, excessive privileges and network paths.",
  },
  {
    title: "AI and LLM security testing",
    icon: "bi:robot",
    description:
      "Chatbots, agents and MCP servers tested for prompt injection and tool abuse.",
  },
  {
    title: "Managed SOC and MDR",
    icon: "bi:activity",
    description:
      "Monitoring and detection for unusual API calls, logins and payout patterns.",
  },
  {
    title: "Incident response and digital forensics",
    icon: "bi:life-preserver",
    description:
      "Containment, evidence handling, root cause analysis and reporting support.",
  },
  {
    title: "vCISO and compliance advisory",
    icon: "bi:shield-check",
    description:
      "Security leadership and audit readiness for RBI, SEBI, IRDAI and DPDP work.",
  },
];

const offices = [
  {
    city: "Bengaluru (Corporate Office)",
    address:
      "37, Judicial Layout 2nd Phase, Kanakapura Main Rd, Thalaghattapura, Bengaluru 560109, Karnataka",
    phone: "+91-88612-01570",
    email: "info@isecurion.com",
  },
  {
    city: "Mumbai",
    address:
      "Millennial POD, A-203, A Wing, Boomerang, Chandivali Farm Road, Andheri East, Mumbai 400072, Maharashtra",
    phone: "+91-83560-80559",
    email: "sales.mumbai@isecurion.com",
  },
  {
    city: "Kolkata",
    address:
      "Arch Square, 8th Floor, Unit 809, Tower 1, Salt Lake City, Sector V, Kolkata 700091, West Bengal",
    phone: "+91-98305-54255",
    email: "sales.kol@isecurion.com",
  },
  {
    city: "Ahmedabad",
    address:
      "GF-001 Mauryansh Elanza, Shyamal Cross Road, Near Parekh Hospital, Satellite, Ahmedabad 380015, Gujarat",
    phone: "+91-88612-01570",
  },
  {
    city: "Noida",
    address:
      "5006, 5th Floor, Nukleus Tower, Plot No. 29, Sector 142, Noida 201305, Uttar Pradesh",
    phone: "+91-88612-01570",
  },
  {
    city: "United States",
    address: "1014 N Plum Grove Road, Schaumburg, IL 60173",
    phone: "+91-88612-01570",
  },
];
const faqs = [
  {
    question: "Are AI-powered cyberattacks on Indian banks really happening?",
    answer:
      "Yes. CERT-In has issued advisories in October and November 2026 about attacks on financial organisations, including a campaign it calls Crafty Falcon that uses publicly available AI offensive tools.",
  },
  {
    question: "Does AI create new vulnerabilities in banking systems?",
    answer:
      "Mostly it speeds up finding and exploiting weaknesses that already exist, such as weak API authorisation, exposed credentials, excessive privileges and unpatched systems.",
  },
  {
    question: "Is annual VAPT enough for a bank or NBFC?",
    answer:
      "It remains necessary but may not be sufficient on its own. Add API and payment flow testing, attack surface monitoring, identity reviews, detection and incident response exercises.",
  },
  {
    question: "Is ISECURION CERT-In empanelled?",
    answer:
      "Yes. ISECURION is a CERT-In empanelled information security auditing organisation and is CREST accredited for penetration testing.",
  },
  {
    question: "Which cities does ISECURION serve?",
    answer:
      "ISECURION is based in Bengaluru and serves financial institutions in Mumbai, Delhi NCR, Bengaluru, Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, Noida, Gurugram and across India.",
  },
  {
    question: "What should we do if we suspect an attack?",
    answer:
      "Contain affected systems and keys, pause risky payouts, preserve logs and evidence, and report listed incidents to CERT-In within six hours of noticing them. Sector regulators may have their own reporting duties.",
  },
  {
    question: "Which banking systems should be tested first?",
    answer:
      "Start with internet-facing systems that can move money or expose customer data: payment and payout APIs, internet and mobile banking, and remote access.",
  },
  {
    question: "How often should banks run security testing?",
    answer:
      "Follow your regulator's required frequency as a minimum, and test again after major releases, new integrations or infrastructure changes.",
  },
];

const iconClassName =
  "flex h-10 w-10 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#7C5CFF] to-[#2F7BFF] text-white";

const fieldClassName = (hasError: boolean) =>
  `w-full h-[43px] rounded-lg border bg-[#090304] px-3 text-sm text-white placeholder:text-[#A7A7A7] outline-none ${
    hasError
      ? "border-[#EF5555] focus:border-[#EF5555]"
      : "border-[#FFFFFF12] focus:border-[#0F66EA]"
  }`;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-[11px] text-[#EF5555]">
      {message}
    </p>
  );
}

function AiPoweredCyberAttacksOnIndiaBanks() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const { success, failure } = useFormRedirect();
  const turnstileRef = useRef<TurnstileInstance>(null);

  const {
    handleSubmit,
    reset,
    register,
    formState: { errors },
  } = useForm<AssessmentFormData>({ mode: "onChange" });

  const submit = async (data: AssessmentFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }

    setLoading(true);
    try {
      const response = await aiPoweredCyberattacksOnIndianBanks({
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
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1E45] via-[#0A1630] to-[#070D1A]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(#3B5BA8_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:py-14">
          <div className="text-center lg:text-left">
            <InsightBreadcrumb currentPage="AI-Powered Cyberattacks on Indian Banks" />
            <div className="mt-10 flex flex-col items-start gap-10 lg:flex-row lg:gap-12">
              {/* Left */}
              <div className="w-full lg:w-1/2">
                <h1 className="text-center text-white lg:text-left">
                  AI-Powered Cyberattacks on Indian Banks: Is Your Financial
                  Institution Prepared for the Next Generation of Cyber Threats?
                </h1>

                <p className="sectionDescription mt-6 text-center lg:text-left text-[#D1D1D1]">
                  Attackers now use AI tools to find exposed systems, test
                  stolen credentials and abuse payment APIs far faster than a
                  manual intruder. A weakness that once sat unnoticed for months
                  can be found and used quickly.
                </p>

                <p className="sectionDescription mt-4 text-center lg:text-left text-[#D1D1D1]">
                  For banks, NBFCs, fintechs and payment service providers, an
                  annual assessment alone may not be enough. ISECURION, a
                  CERT-In empanelled auditing organisation, helps you find the
                  gaps, fix them and detect the attacks that try to use them.
                </p>

                <div className="mt-8 flex flex-wrap gap-4 items-center justify-center lg:justify-start">
                  <Link
                    href="/company/contact"
                    className="flex w-fit items-center gap-4 rounded-[10px] bg-[#FFFFFF] px-4 py-3 text-[15px] font-medium text-[#31435C]"
                  >
                    Request an Assessment
                    <Icon icon="akar-icons:arrow-right" aria-hidden="true" />
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById("attack-surface")
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        })
                    }
                    className="flex w-fit items-center gap-4 rounded-[10px] border border-[#FFFFFF29] px-4 py-3 text-[15px] font-medium text-[#FFFFFF]"
                  >
                    See the attack surface
                  </button>
                </div>
              </div>

              {/* Right */}
              <div className="w-full rounded-3xl bg-[#202123] px-5 py-5 lg:w-1/2">
                <h3 className="text-base font-semibold text-[#FFFFFF] sm:text-lg">
                  Request a BFSI Security Assessment
                </h3>
                <p className="mt-2 text-sm font-medium text-[#D9D9D9] sm:text-base">
                  Tell us where you are stuck. We reply within one working day.
                </p>
                <form
                  className="mt-7 space-y-5"
                  onSubmit={handleSubmit(submit)}
                  noValidate
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm text-white"
                      >
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        placeholder="youremail@gmail.com"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        {...register("email", {
                          required: "Work email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email address",
                          },
                        })}
                        className={fieldClassName(!!errors.email)}
                      />
                      <FieldError
                        id="email-error"
                        message={errors.email?.message}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="companyname"
                        className="mb-2 block text-sm text-white"
                      >
                        Company Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="companyname"
                        placeholder="Company name"
                        autoComplete="organization"
                        aria-invalid={!!errors.companyname}
                        aria-describedby={
                          errors.companyname ? "companyname-error" : undefined
                        }
                        {...register("companyname", {
                          required: "Company name is required",
                          validate: (value) =>
                            value.trim() !== "" || "Company name is required",
                          pattern: {
                            value: /^[^<>]+$/,
                            message: "Enter a valid company name",
                          },
                        })}
                        className={fieldClassName(!!errors.companyname)}
                      />
                      <FieldError
                        id="companyname-error"
                        message={errors.companyname?.message}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phoneNumber"
                        className="mb-2 block text-sm text-white"
                      >
                        Phone / WhatsApp number{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phoneNumber"
                        placeholder="+91....."
                        autoComplete="tel"
                        aria-invalid={!!errors.phoneNumber}
                        aria-describedby={
                          errors.phoneNumber ? "phoneNumber-error" : undefined
                        }
                        {...register("phoneNumber", {
                          required: "Phone number is required",
                          pattern: {
                            value: /^\+?[0-9\s-]{7,15}$/,
                            message: "Enter a valid phone number",
                          },
                          validate: (value) =>
                            value.replace(/\D/g, "").length >= 7 ||
                            "Enter a valid phone number",
                        })}
                        className={fieldClassName(!!errors.phoneNumber)}
                      />
                      <FieldError
                        id="phoneNumber-error"
                        message={errors.phoneNumber?.message}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="organisationType"
                        className="mb-2 block text-sm text-white"
                      >
                        Type of organisation{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="organisationType"
                        defaultValue=""
                        aria-invalid={!!errors.organisationType}
                        aria-describedby={
                          errors.organisationType
                            ? "organisationType-error"
                            : undefined
                        }
                        {...register("organisationType", {
                          required: "Please select your type of organisation",
                        })}
                        className={fieldClassName(!!errors.organisationType)}
                      >
                        <option value="">Type of organisation</option>
                        {organisationTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <FieldError
                        id="organisationType-error"
                        message={errors.organisationType?.message}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="need"
                      className="mb-2 block text-sm text-white"
                    >
                      What do you need? <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="need"
                      defaultValue=""
                      aria-invalid={!!errors.need}
                      aria-describedby={errors.need ? "need-error" : undefined}
                      {...register("need", {
                        required: "Please select what you need",
                      })}
                      className={fieldClassName(!!errors.need)}
                    >
                      <option value="">What do you need?</option>
                      {needOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <FieldError
                      id="need-error"
                      message={errors.need?.message}
                    />
                  </div>

                  <Turnstile
                    ref={turnstileRef}
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                    onSuccess={(token) => setTurnstileToken(token)}
                    onExpire={() => setTurnstileToken("")}
                    onError={() => setTurnstileToken("")}
                  />

                  <div className="flex items-start gap-3 pt-1">
                    <input
                      type="checkbox"
                      id="consent"
                      aria-invalid={!!errors.consent}
                      aria-describedby={
                        errors.consent ? "consent-error" : undefined
                      }
                      {...register("consent", {
                        required:
                          "Please accept the Terms of Use and Privacy Policy",
                      })}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#0F66EA]"
                    />
                    <div>
                      <label
                        htmlFor="consent"
                        className="text-[11px] leading-[18px] text-[#D1D1D1]"
                      >
                        By clicking submit below, you agree to our Terms of Use
                        and Privacy Policy. Additionally, you consent to allow
                        ISECURION Technology & Consulting Pvt. Ltd. to store and
                        process the personal information submitted above to
                        provide you the content requested.
                      </label>
                      <FieldError
                        id="consent-error"
                        message={errors.consent?.message}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#5B9BFF] bg-gradient-to-r from-[#2864B8] to-[#24518F] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Submitting..." : "Request a Quote"}
                    {!loading && (
                      <Icon icon="akar-icons:arrow-right" aria-hidden="true" />
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div>
            <ul className="mt-8 flex flex-wrap items-center gap-3">
              {servingLocations.map((location) => (
                <li
                  key={location}
                  className="rounded-full border border-[#2E3A6B] bg-[#14183A] px-4 py-1.5 text-sm font-medium text-white"
                >
                  {location}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CERT-In advisories */}
      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="mx-auto lg:max-w-2xl text-center text-[#FEFEFE] md:mx-0 lg:text-left">
              What Is Happening: CERT-In Advisories in 2026
            </h2>
            <p className="sectionDescription text-center lg:text-left  text-[#D1D1D1]">
              The warnings moved quickly from API abuse to AI agent campaigns
              and payment workflow manipulation.
            </p>
          </div>

          <Animation className="mt-10 overflow-hidden rounded-xl border border-[#151E30]">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#1A1A40] text-white">
                <tr>
                  <th
                    scope="col"
                    className="w-[40%] px-4 py-4 font-semibold sm:w-[26%] sm:px-6"
                  >
                    Advisory
                  </th>
                  <th scope="col" className="px-4 py-4 font-semibold sm:px-6">
                    What it flagged
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#151E30]">
                {advisories.map((row) => (
                  <tr key={row.id}>
                    <th
                      scope="row"
                      className="px-4 py-5 align-top font-semibold text-white sm:px-6"
                    >
                      {row.id}
                    </th>
                    <td className="px-4 py-5 align-top leading-relaxed text-[#9AA6CB] sm:px-6">
                      {row.flagged}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Animation>

          <Animation className="mt-10 rounded-xl border-l-4 border-l-[#14B8A6] bg-[#071C2A] p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-[#D1D1D1]">
              Reported patterns include tiny test transactions before larger
              transfers, and activity timed for weekends and holidays. Check
              that your monitoring covers both.
            </p>
          </Animation>
        </div>
      </section>

      {/* How AI changes attacks */}
      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className=" lg:max-w-2xl text-[#FEFEFE] ">
              How AI Is Changing Attacks on Financial Institutions
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              AI does not necessarily create new vulnerabilities. It speeds up
              the discovery and exploitation of weaknesses that already exist.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aiChanges.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#151E30] bg-[#0E1522] p-6"
              >
                <div className={iconClassName}>
                  <Icon icon={item.icon} width={20} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Attack surfaces */}
      <section id="attack-surface" className="w-full scroll-mt-24 py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className=" lg:max-w-2xl  text-[#FEFEFE] ">
              Banking Attack Surfaces: Where Indian Institutions Are Exposed
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Every channel, integration and identity is a possible way in. Use
              this map to check what your last assessment actually covered.
            </p>
          </div>

          {/* Desktop / tablet: table */}
          <Animation className="mt-10 hidden overflow-hidden rounded-xl border border-[#151E30] md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#1A1A40] text-white">
                <tr>
                  <th scope="col" className="w-[30%] px-6 py-4 font-semibold">
                    Attack surface
                  </th>
                  <th scope="col" className="w-[36%] px-6 py-4 font-semibold">
                    Typical weakness
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    What to test
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#151E30]">
                {attackSurfaces.map((row) => (
                  <tr key={row.surface}>
                    <th
                      scope="row"
                      className="px-6 py-5 align-top font-semibold text-white"
                    >
                      {row.surface}
                    </th>
                    <td className="px-6 py-5 align-top leading-relaxed text-[#9AA6CB]">
                      {row.weakness}
                    </td>
                    <td className="px-6 py-5 align-top leading-relaxed text-[#9AA6CB]">
                      {row.test}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Animation>

          {/* Mobile: cards */}
          <div className="mt-10 flex flex-col gap-4 md:hidden">
            {attackSurfaces.map((row) => (
              <div
                key={row.surface}
                className="overflow-hidden rounded-xl border border-[#151E30]"
              >
                <h3 className="bg-[#1A1A40] px-4 py-3 text-sm font-semibold text-white">
                  {row.surface}
                </h3>
                <dl className="divide-y divide-[#151E30]">
                  <div className="px-4 py-3">
                    <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#8FB0FF]">
                      Typical weakness
                    </dt>
                    <dd className="text-sm text-[#9AA6CB]">{row.weakness}</dd>
                  </div>
                  <div className="px-4 py-3">
                    <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#8FB0FF]">
                      What to test
                    </dt>
                    <dd className="text-sm text-[#9AA6CB]">{row.test}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warning signs */}
      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className=" lg:max-w-xl  text-[#FEFEFE]">
              Warning Signs Your Security Team Should Watch
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              None of these proves an attack on its own. Each deserves a quick
              investigation.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {warningSigns.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#151E30] bg-[#0E1522] p-6"
              >
                <div className={iconClassName}>
                  <Icon icon={item.icon} width={20} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Priorities */}
      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className=" text-[#FEFEFE] ">
              What Financial Institutions Should Do
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Eight priorities for banks, NBFCs and fintechs, so you can prevent
              attacks, spot them early and recover quickly.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {priorities.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={(index % 4) * 0.15}
                className="rounded-2xl border border-[#151E30] p-6"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-[10px] bg-gradient-to-br text-white ${item.gradient}`}
                >
                  <Icon icon={item.icon} width={20} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>

          <Animation className="mt-10 rounded-xl border-l-4 border-l-[#14B8A6] bg-[#071C2A] p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-[#D1D1D1]">
              <strong className="font-semibold text-white">
                Start with payouts this week.
              </strong>{" "}
              Require maker-checker approval, set daily limits, replace static
              API keys and alert on unusual bursts of API calls.
            </p>
          </Animation>
        </div>
      </section>

      {/* 30-day plan */}
      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className=" text-[#FEFEFE]">A 30-Day Starting Plan</h2>
            <p className="sectionDescription text-[#D1D1D1]">
              A practical order of work. Adjust it to your size and risk.
            </p>
          </div>

          <Animation className="mt-10 overflow-hidden rounded-xl border border-[#151E30]">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#1A1A40] text-white">
                <tr>
                  <th
                    scope="col"
                    className="w-[30%] px-4 py-4 font-semibold sm:w-[18%] sm:px-6"
                  >
                    When
                  </th>
                  <th scope="col" className="px-4 py-4 font-semibold sm:px-6">
                    What to do
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#151E30]">
                {startingPlan.map((row) => (
                  <tr key={row.when}>
                    <th
                      scope="row"
                      className="px-4 py-5 align-top font-semibold text-white sm:px-6"
                    >
                      {row.when}
                    </th>
                    <td className="px-4 py-5 align-top leading-relaxed text-[#9AA6CB] sm:px-6">
                      {row.action}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Animation>
        </div>
      </section>

      {/* Services */}
      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className=" lg:max-w-2xl  text-[#FEFEFE] ">
              How ISECURION Helps Financial Institutions
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Offensive security, defensive security and incident preparedness,
              from a CERT-In empanelled firm.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <AnimatedCard
                key={service.title}
                delay={(index % 4) * 0.15}
                className="rounded-2xl border border-[#151E30] p-6"
              >
                <div className={iconClassName}>
                  <Icon icon={service.icon} width={20} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#8FB0FF]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA6CB]">
                  {service.description}
                </p>
              </AnimatedCard>
            ))}
          </div>

          <Animation className="mt-10 rounded-xl border-l-4 border-l-[#14B8A6] bg-[#071C2A] p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-[#D1D1D1]">
              Regulatory work we support: RBI security audits, SEBI CSCRF
              audits, IRDAI audits and DPDP compliance. Listed cyber incidents
              must be reported to CERT-In within six hours.
            </p>
          </Animation>
        </div>
      </section>

      {/* Offices */}
      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className=" text-[#FEFEFE] ">Our Offices and Areas Served</h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Banking cybersecurity services from our Bengaluru headquarters and
              offices in Mumbai, Kolkata, Ahmedabad, Noida and the United
              States.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offices.map((office, index) => (
              <AnimatedCard
                key={office.city}
                delay={(index % 3) * 0.15}
                className="rounded-2xl border border-[#151E30] bg-[#0E1522] p-6"
              >
                <div className={iconClassName}>
                  <Icon icon="bi:geo-alt" width={20} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">
                  {office.city}
                </h3>
                <address className="mt-2 text-sm not-italic leading-relaxed text-[#9AA6CB]">
                  {office.address}
                  <a
                    href={`tel:${office.phone.replace(/-/g, "")}`}
                    className="block w-fit text-[#6C9BFF] hover:underline"
                  >
                    {office.phone}
                  </a>
                  {office.email && (
                    <a
                      href={`mailto:${office.email}`}
                      className="block w-fit text-[#6C9BFF] hover:underline"
                    >
                      {office.email}
                    </a>
                  )}
                </address>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        variant="insight"
        title="Frequently Asked Questions: AI cybersecurity for banks, NBFCs and fintechs."
        faqs={faqs}
      />

      <InsightCTA
        heading="Is Your Institution Prepared for AI-Driven Cyber Threats?"
        paragraph="The question is whether you can detect, withstand and respond to increasingly automated attacks."
        buttons={[
          {
            href: "/company/contact",
            content: "Contact ISECURION",
          },
        ]}
      />
    </div>
  );
}

export default AiPoweredCyberAttacksOnIndiaBanks;
