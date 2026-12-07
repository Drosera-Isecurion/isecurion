"use client";
import { useRef, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import InsightCTA from "../../../components/ui/InsightCTA";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { droseraphishing, usa } from "../../../services/api/contact";
import { toast } from "react-toastify";

interface ContactFormData {
  email: string;
  companyname: string;
  need: string;
  country?: string;
  turnstileToken: string;
  consent: boolean;
}

const reasons = [
  "Why human risk management has become a board-level priority",
  "How Drosera's three pillars - simulation, training, and LMS - work together",
  "The compliance frameworks Drosera helps organizations align to, globally",
  "Which industries and regions benefit most from a structured program",
  "How ISECURION supports organizations adopting Drosera",
];

const serviceAreas = [
  "India",
  "USA",
  "UK",
  "EU",
  "GCG",
  "Singapore",
  "Australia",
];

const targetIndustries = [
  {
    title: "BFSI",
    text: "Frequent target of business email compromise and credential theft, subject to strict regulatory expectations from bodies like the RBI, SAMA, and MAS.",
    icon: "boxicons:bank",
  },
  {
    title: "Healthcare",
    text: "Sensitive patient data makes healthcare organizations attractive targets, with compliance obligations under frameworks like HIPAA and GDPR.",
    icon: "iconmind:medical-record-outline-regular",
  },
  {
    title: "IT & Technology",
    text: "High-value intellectual property and privileged access make employees frequent targets of spear phishing.",
    icon: "lucide:briefcase-business",
  },
  {
    title: "Enterprises & MSMEs",
    text: "Increasingly expected to demonstrate active human risk management programs as part of ISO 27001 audits, SOC 2 assessments, and cyber insurance underwriting.",
    icon: "ri:global-line",
  },
];

const faqs = [
  {
    question: "What is Drosera and how does it work?",
    answer:
      "Drosera is a cybersecurity awareness and phishing simulation platform designed to strengthen the human layer of security. It works as a continuous loop: realistic phishing simulations are sent to employees, results are measured and scored, employees who need it are routed into targeted Security Awareness Training Content through an integrated LMS, and leadership gets real-time reporting on organizational human risk over time.",
  },
  {
    question: "How is Drosera different from a one-time phishing test?",
    answer:
      "A one-time phishing test only shows a snapshot of vulnerability at a single moment. Drosera is built for continuous, ongoing measurement - tracking click rates, reporting behavior, and risk scores across repeated campaigns over time, so organizations can prove whether their workforce is genuinely becoming more resilient rather than just completing a compliance exercise once a year.",
  },
  {
    question:
      "Does Drosera support compliance requirements like ISO 27001, RBI, DPDP, or GDPR?",
    answer:
      "Yes. Recurring phishing simulation and Security Awareness Training Content, backed by reporting and completion records, is commonly recognized as supporting evidence for frameworks such as ISO 27001, RBI cybersecurity guidelines, India's DPDP Act 2023, GDPR, and similar regional frameworks in the GCC, US, UK, Singapore, and Australia. ISECURION helps map Drosera's reporting output to the specific compliance framework your organization follows.",
  },
  {
    question:
      "Can Drosera simulate phishing attacks specific to my industry or region?",
    answer:
      "Yes. Drosera's template library and AI Template Creator allow security teams to build phishing scenarios relevant to their industry, region, and current threat trends - from finance-specific invoice fraud to region-specific impersonation tactics - rather than relying only on generic, one-size-fits-all templates.",
  },
  {
    question: "How is human risk measured on the Drosera platform?",
    answer:
      "Drosera measures human risk through metrics such as organization-wide risk score, phishing reporting rate, click-through rate before versus after training, department-level risk severity, and individual user risk profiles. These metrics are tracked over time so organizations can see whether risk is trending up or down across campaigns.",
  },
  {
    question:
      "Is Drosera suitable for small and mid-sized businesses, or only large enterprises?",
    answer:
      "Drosera is built as a centralized, scalable platform suitable for organizations of varying sizes - from mid-sized enterprises and MSMEs running their first structured awareness program to larger enterprises looking to consolidate multiple point tools into a single connected system.",
  },
  {
    question: "How does ISECURION support organizations using Drosera?",
    answer:
      "As a CERT-In empanelled and ISO 27001:2022 certified cybersecurity firm, ISECURION helps organizations design phishing simulation and awareness training programs using Drosera, interpret risk reporting for leadership and board communication, and align the program with applicable compliance frameworks - alongside ISECURION's broader portfolio of VAPT, Red Team, MSSP, and incident response services.",
  },
  {
    question: "Does ISECURION and Drosera serve companies outside India?",
    answer:
      "Yes. ISECURION delivers Drosera-powered phishing simulation and Security Awareness Training Content to organizations across India (Bengaluru, Mumbai, Delhi NCR, Hyderabad, Chennai, Pune, Kolkata), the UAE and wider GCC, the United States, United Kingdom, the European Union, Singapore, and Australia.",
  },
];

const fieldClassName =
  "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-2.5 text-xs text-white outline-none placeholder:text-[#858585] focus:border-[#527FC5]";

function page() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    mode: "onSubmit",
  });
  // this is the api calling
  const submit = async (data: ContactFormData) => {
    setLoading(true);
    try {
      const response = await droseraphishing({ ...data, turnstileToken });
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
    <main className="min-h-screen overflow-hidden bg-[#050B16] text-white max-sm:[&_p]:leading-[1.7]">
      <section className="relative bg-[#071120] bg-cover bg-center pb-10">
        <div className="mx-auto max-w-7xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#12467A]/20 blur-[100px]"
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-9 sm:px-6 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-8 lg:py-14">
            <div className="col-span-full">
              <InsightBreadcrumb currentPage="Drosera: Phishing Simulation & Security Awareness Training Content" />
            </div>
            <div className="flex flex-col">
              <h1>
                Your Network Can Be Flawless - and You Can Still Be Breached
                Through an Inbox.
              </h1>
              <p className="mt-3 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[440px]">
                Firewalls, EDR, and SIEM platforms defend your systems - but the
                overwhelming majority of successful cyberattacks still begin
                with a single employee clicking a link, opening an attachment,
                or entering credentials into a page that looked legitimate.
                Drosera is a cybersecurity awareness and phishing simulation
                platform, now part of ISECURION's portfolio, built specifically
                to close this gap.
              </p>
              <p className="mt-3 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[440px]">
                Drosera gives organizations across India, the US, UK, EU, GCC,
                Singapore, and Australia a centralized way to simulate
                real-world phishing attacks, deliver continuous Security
                Awareness Training Content, and measure human risk with
                precision - turning a once-a-year compliance checkbox into an
                ongoing, board-reportable risk reduction program.
              </p>

              <h3 className="mt-5 text-[14px] font-bold text-white sm:text-[17px] 2xl:text-[20px]">
                In this guide, you'll learn:
              </h3>
              <ul className="mt-4 space-y-3">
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
            </div>

            <div
              id="quote-form"
              className="h-fit rounded-[23px] border border-white/5 bg-[#202123] p-4 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-6"
            >
              <h3 className="text-[16px] leading-[22px] font-semibold text-white sm:text-[18px] 2xl:text-[22px]">
                See Drosera in Action
              </h3>
              <p className="mt-3 text-[12px] font-medium leading-[32px] text-[#D9D9D9] sm:text-[13px] 2xl:text-[18px]">
                Talk to ISECURION about tailored phishing simulations & security
                awareness.
              </p>

              <form className="mt-8 space-y-3" onSubmit={handleSubmit(submit)}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Work Email */}
                  <div>
                    <label
                      htmlFor="work-email"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Work Email <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="work-email"
                      type="email"
                      placeholder="youremail@gmail.com"
                      autoComplete="email"
                      {...register("email", {
                        required: "Work email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        },
                      })}
                      className={`${fieldClassName} ${
                        errors.email
                          ? "border border-[#EF5555] focus:border-[#EF5555]"
                          : ""
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label
                      htmlFor="company-name"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Company Name <span className="text-[#EF5555]">*</span>
                    </label>
                    <input
                      id="company-name"
                      type="text"
                      placeholder="Company name"
                      autoComplete="organization"
                      {...register("companyname", {
                        required: "Company name is required",
                        pattern: {
                          value: /^[a-zA-Z0-9\s&.,'-]+$/,
                          message: "Please enter a valid company name",
                        },
                        validate: (value) =>
                          value.trim() !== "" || "Company name is required",
                      })}
                      className={`${fieldClassName} ${
                        errors.companyname
                          ? "border border-[#EF5555] focus:border-[#EF5555]"
                          : ""
                      }`}
                    />
                    {errors.companyname && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.companyname.message}
                      </p>
                    )}
                  </div>

                  {/* What are you looking for? */}
                  <div>
                    <label
                      htmlFor="need"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      What are you looking for?{" "}
                      <span className="text-[#EF5555]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="need"
                        className={`${fieldClassName} appearance-none pr-10 ${
                          errors.need
                            ? "border border-[#EF5555] focus:border-[#EF5555]"
                            : ""
                        }`}
                        {...register("need", {
                          required: "Please select what you're looking for",
                        })}
                      >
                        <option value="">What are you looking for?</option>
                        <option value="phishing-simulation-program">
                          Phishing Simulation Program
                        </option>
                        <option value="security-awareness-training-content">
                          Security Awareness Training Content
                        </option>
                        <option value="security-awareness-lms">
                          Security Awareness LMS
                        </option>
                        <option value="full-human-risk-management-program">
                          Full Human Risk Management Program
                        </option>
                        <option value="general-consultation">
                          General Consultation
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
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.need.message}
                      </p>
                    )}
                  </div>

                  {/* Country */}
                  <div>
                    <label
                      htmlFor="country"
                      className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                    >
                      Country / region <span className="text-[#EF5555]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="country"
                        className={`${fieldClassName} appearance-none pr-10 ${
                          errors.country
                            ? "border border-[#EF5555] focus:border-[#EF5555]"
                            : ""
                        }`}
                        {...register("country", {
                          required: "Please select your country / region",
                        })}
                      >
                        <option value="">Select your country / region</option>
                        <option value="india">India</option>
                        <option value="uae-gcc">UAE / GCC</option>
                        <option value="usa">USA</option>
                        <option value="uk">UK</option>
                        <option value="european-union">European Union</option>
                        <option value="singapore">Singapore</option>
                        <option value="australia">Australia</option>
                        <option value="other">Other</option>
                      </select>
                      <Icon
                        icon="mdi:chevron-down"
                        width={20}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
                      />
                    </div>
                    {errors.country && (
                      <p className="mt-1 text-[11px] text-[#EF5555]">
                        {errors.country.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Turnstile */}
                <div className="mt-7">
                  <div className="flex items-center gap-3">
                    <Turnstile
                      ref={turnstileRef}
                      siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                      onSuccess={(token) => setTurnstileToken(token)}
                      onExpire={() => setTurnstileToken("")}
                      onError={() => setTurnstileToken("")}
                    />
                  </div>
                </div>

                {/* Consent */}
                <div className="flex items-start gap-2 pt-2">
                  <input
                    id="kw-consent"
                    type="checkbox"
                    {...register("consent", {
                      required:
                        "Please accept the Terms of Use and Privacy Policy",
                    })}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
                  />
                  <label
                    htmlFor="consent"
                    className="text-[10px] leading-[1.6] text-[#AEB7C7] sm:text-[11px] 2xl:text-[12px]"
                  >
                    By clicking submit below, you agree to our Terms of Use and
                    Privacy Policy. You consent to ISECURION Technology &
                    Consulting Pvt. Ltd. storing and processing the information
                    submitted above to provide the requested content.
                  </label>
                </div>
                {errors.consent && (
                  <p className="mt-1 text-[11px] text-[#EF5555]">
                    {errors.consent.message}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-8 flex h-11 sm:h-14 w-full items-center justify-center rounded-[10px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[15px] 2xl:text-[18px]"
                >
                  {loading ? "Submitting..." : "Request a Scoping Call"}
                  {!loading && <span className="ml-1.5">→</span>}
                </button>
              </form>
            </div>
          </div>

          <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="mr-1 text-[10px] font-bold leading-[17px] text-[#9AA6CB] sm:text-[12px] 2xl:text-[13px]">
                Relevant for enterprises in:
              </span>
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-[#34435E] bg-[#7C5CFF24]/14 bg px-3.5 py-2.5 text-[10px] leading-[17px] text-[#DCE4FF] sm:text-[11px] 2xl:text-[13px]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#060D1B] pt-10 sm:pt-20">
        <section className="border-y border-white/5 bg-[#091222]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              ["90%+", "Of Breaches Trace Back to a Human-Driven Entry Point"],
              ["Continuous", "Simulation Cycle vs. One-Time Annual Training"],
              [
                "3 Pillars",
                "Simulation, Training & LMS in One Connected Platform",
              ],
              ["10+", "Countries Where ISECURION Delivers Human Risk Programs"],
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
                <p className="mt-1 text-[11px] text-left text-[#B1B2B4] leading-[21px] sm:text-[12px]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[716px]">
            Why Human Risk Is the Next Frontier in Cybersecurity
          </h2>
          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            For decades, phishing was treated as a "solved" problem: spam
            filters catch most of it, employees sit through an annual training
            video, and email gateways handle the rest. But attackers have
            evolved considerably faster than most organizational defenses.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              [
                "AI-Generated Phishing",
                "Emails that mimic corporate tone, formatting, and even the writing style of specific executives - far harder to spot than the generic phishing of a few years ago.",
              ],
              [
                "Cloned Login Pages",
                "Pixel-perfect replicas of Microsoft 365, Google Workspace, or internal portals designed to harvest credentials in seconds.",
              ],
              [
                "Business Email Compromise",
                "Impersonation of vendors, executives, or finance teams to trigger fraudulent wire transfers and invoice payments.",
              ],
              [
                "Multi-Channel Social Engineering",
                "SMS phishing (smishing), voice phishing (vishing), and impersonation tactics that go well beyond the traditional inbox.",
              ],
            ].map(([title, description]) => (
              <article
                key={title}
                className="flex flex-col rounded-[10px] border border-[#96A5FF29] bg-[#060D1B] p-5 sm:p-6 lg:px-10 lg:py-8 2xl:p-10"
              >
                <h3 className="text-[14px] sm:leading-[24px] font-bold text-white sm:text-[16px] 2xl:text-[19px]">
                  {title}
                </h3>
                <p className="mt-3 text-[11px] leading-[22px] text-[#A9B0BF] sm:text-[14px] sm:leading-[30px] 2xl:text-[16px]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[716px]">
            From "Security Awareness" to "Human Risk Management"
          </h2>
          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            The industry has undergone a quiet but important shift in language.
            What used to be called "Security Awareness Training Content" is
            increasingly described as{" "}
            <span className="font-semibold text-white">
              human risk management (HRM)
            </span>{" "}
            - a discipline that treats employee behavior as a measurable,
            trackable risk surface, not unlike a vulnerability scan for your
            network. This is the philosophy Drosera is built around: not "did
            the employee watch a video," but "did their actual click-through
            rate improve, and can we prove it?"
          </p>
        </section>

        <div className="bg-gradient-to-r from-[#000000] to-[#082048] sm:pb-7">
          <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8 ">
            <h2>Inside Drosera - The Three Connected Pillars</h2>
            <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
              Drosera is built around three connected capabilities, each with
              its own dedicated space on the platform. Rather than three
              disconnected tools bolted together, they work as a single feedback
              loop - simulate, measure, train, and repeat.
            </p>

            <div className="mt-8 space-y-4">
              {[
                [
                  "PILLAR 1 - Phishing Simulation",
                  [
                    [
                      "Realistic, configurable campaigns",
                      " mimicking real-world scenarios - fake invoice approvals, CEO fraud, password resets, and login verification prompts",
                    ],
                    [
                      "Campaign health tracking",
                      " across running, scheduled, draft, and completed campaigns",
                    ],
                    [
                      "Risk severity scoring",
                      " (High, Medium, Low) based on real employee interaction data",
                    ],
                    [
                      "Department-level exposure visibility",
                      ", since finance, HR, and IT face genuinely different threats",
                    ],
                  ],
                  "#0FEADB",
                ],
                [
                  "PILLAR 2 - Multilingual Security Awareness Training",
                  [
                    [
                      "Enterprise-grade content, delivered into your existing LMS",
                      " - no need to migrate employees to a new platform",
                    ],
                    [
                      "Coverage of real threats and behaviours",
                      ", from phishing and social engineering to everyday security practices",
                    ],
                    [
                      "Behavior-driven assignment",
                      " - employees who click on a simulation get relevant, immediate content",
                    ],
                    [
                      "Continuous reinforcement",
                      ", treating awareness as an ongoing habit-building exercise rather than a once-a-year module",
                    ],
                  ],
                  "#7D70F0",
                ],
                [
                  "PILLAR 3 - Security Awareness LMS",
                  [
                    [
                      "Centralized curriculum management",
                      " rather than spreadsheets and disconnected email campaigns",
                    ],
                    [
                      "Completion tracking",
                      " tied directly to simulation results",
                    ],
                    [
                      "Executive-ready reporting",
                      " connecting the entire program into one operational layer",
                    ],
                  ],
                  "#3B9E6A",
                ],
              ].map(([title, items, color]) => (
                <article
                  key={title as string}
                  className="rounded-[10px] border-t bg-[#0E1623] px-5 py-7 sm:px-10 sm:py-8"
                  style={{ borderTopColor: color as string }}
                >
                  <h3
                    className="flex uppercase items-center gap-3 text-[11px] sm:leading-[18px] font-bold tracking-[2px] sm:text-[12px] 2xl:text-[14px] sm:leading-[20px]"
                    style={{ color: color as string }}
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-6 shrink-0 sm:w-8"
                      style={{ backgroundColor: color as string }}
                    />
                    <span>
                      {(title as string).split(" - ")[0]} -{" "}
                      <span
                        className="underline underline-offset-4"
                        style={{ textDecorationColor: color as string }}
                      >
                        {(title as string).split(" - ")[1]}
                      </span>
                    </span>
                  </h3>
                  <ul className="mt-5 space-y-3 text-[12px] leading-[21px] text-[#CDD3DF] sm:mt-5 sm:text-[13px] sm:leading-[24px] 2xl:text-[15px]">
                    {(items as [string, string][]).map(
                      ([boldText, description]) => (
                        <li key={boldText} className="flex items-start gap-3">
                          <span className="mt-[8px] h-[4px] w-[4px] shrink-0 rounded-full bg-[#C7CDD8]" />
                          <span>
                            <strong className="font-semibold text-[#E6EAF2]">
                              {boldText}
                            </strong>
                            {description}
                          </span>
                        </li>
                      ),
                    )}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-[116px] sm:pt-20 lg:px-8">
          <div className="mt-9 rounded-[16px] bg-black px-4 py-7 text-center sm:mt-[52px] sm:px-6 sm:py-8 lg:px-8">
            <h3 className="text-[16px] font-semibold leading-6 text-white sm:text-[17px] 2xl:text-[19px]">
              See All Three Pillars Working Together
            </h3>
            <p className="mx-auto mt-4 max-w-[1000px] text-[13px] leading-[1.7] text-[#D1D1D1] sm:mt-5 sm:text-[15px] 2xl:text-[15px]">
              Book a free Drosera demo to see how simulation, training, and LMS
              combine into one connected human risk management program.
            </p>
            <a
              href="#quote-form"
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-white px-5 text-[14px] font-medium text-[#31435C] transition-colors hover:bg-[#DCE8F7] sm:mt-8 sm:px-6 2xl:text-[15px]"
            >
              Book a Free Demo <span className="ml-1">→</span>
            </a>
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[779px]">
            What This Looks Like in Practice - The Simulate-Train-Measure Loop
          </h2>
          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            This loop is what separates a genuine human risk management program
            from a once-a-year compliance exercise.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 min-[480px]:grid-cols-2 sm:mt-12 lg:mt-20 lg:grid-cols-5 lg:gap-x-8">
            {[
              [
                "Simulate",
                "A phishing campaign is launched against a target group, department, or the entire organization, using realistic templates that reflect current attack trends.",
              ],
              [
                "Measure",
                "Every interaction is tracked: who clicked, who submitted credentials, who reported the email, and how quickly - aggregated into department-level and individual risk scores.",
              ],
              [
                "Train",
                "Employees who need it are automatically routed into relevant training content through the LMS, rather than everyone receiving the same generic module.",
              ],
              [
                "Report",
                "Leadership gets a clear, trackable view of organizational risk trending up or down over time, department by department, campaign by campaign.",
              ],
              [
                "Repeat",
                "The next simulation reflects what's been learned, targeting the areas - and the people - where risk is still concentrated.",
              ],
            ].map(([title, description], index) => (
              <article key={title} className="min-w-0">
                <div className="flex items-center gap:3 sm:gap-5">
                  <span className="text-[16px] sm:leading-6 font-semibold tracking-[4px] text-[#0FEADB] sm:text-[18px]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {index < 5 && (
                    <span
                      aria-hidden="true"
                      className="text-[18px] sm:text-[26px] sm:leading-6 font-light text-[#A7A7A7]"
                    >
                      →
                    </span>
                  )}
                </div>
                <h3 className="sm:mt-5 text-[16px] sm:leading-6 font-medium text-[#F5F0E8] sm:mt-6 sm:text-[17px]">
                  {title}
                </h3>
                <p className="mt-1 sm:mt-3 text-[13px] sm:leading-[1.8] text-[#D1D1D1] sm:text-[14px]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[749px]">
            Compliance Drivers - Why Regulators Worldwide Expect This Now
          </h2>
          <p className="mt-2 space-y-5 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            While the business case for reducing human risk goes well beyond
            compliance, most organizations first encounter this requirement
            through a regulatory or audit obligation. Here is how that plays out
            across major markets.
          </p>

          <div className="mt-8 space-y-5 sm:mt-10 sm:space-y-7">
            {[
              {
                title: "INDIA - RBI GUIDELINES & DPDP ACT 2023",
                description:
                  'RBI’s cybersecurity framework asks banks and NBFCs to run an ongoing staff awareness program - not a one-time session. India’s DPDP Act 2023 asks organizations to put "reasonable security safeguards" around personal data, and regular phishing simulation and training records are a practical way to show that.',
                color: "#C8912A",
              },
              {
                title: "EUROPEAN UNION - GDPR",
                description:
                  'GDPR’s "appropriate technical and organizational measures" requirement is regularly interpreted to include employee security awareness training, particularly for organizations handling personal data of EU residents.',
                color: "#0F66EA",
              },
              {
                title: "UAE & GCC - NESA, SAMA & Regional Frameworks",
                description:
                  "NESA-regulated entities in the UAE and SAMA-regulated financial institutions in Saudi Arabia increasingly require documented employee awareness programs as part of their cybersecurity control frameworks.",
                color: "#0FEADB",
              },
              {
                title: "United States & United Kingdom",
                description:
                  "Frameworks such as NIST CSF and SOC 2 in the US, and Cyber Essentials in the UK, commonly reference security awareness training as a foundational control - and cyber insurance underwriters increasingly ask for evidence of an active program before offering favorable premiums.",
                color: "#E24B4A",
              },
              {
                title: "Singapore & Australia",
                description:
                  "MAS TRM guidelines in Singapore and APRA-aligned expectations in Australia both reference ongoing staff awareness and training as part of a mature cybersecurity control environment for regulated entities.",
                color: "#C8912A",
              },
            ].map(({ title, description, color }) => (
              <article
                key={title}
                className="rounded-[10px] border border-[#1B2636] bg-[#0E1623] p-5 sm:px-7 sm:py-8 lg:px-[30px] lg:py-[38px]"
              >
                <h3
                  className="flex items-center uppercase gap-3 text-[11px] sm:leading-[16px] font-semibold tracking-[2px] sm:tracking-[3px] sm:text-[13px] "
                  style={{ color }}
                >
                  <span
                    aria-hidden="true"
                    className="h-px w-7 shrink-0 sm:w-9"
                    style={{ backgroundColor: color }}
                  />
                  {title}
                </h3>
                <p className="mt-5 text-[12px] sm:leading-[27px] font-medium text-[#D1D1D1] sm:mt-6 sm:text-[14px]  2xl:text-[15px]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2>Who Drosera Is Built For</h2>
          <p className="mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            While phishing simulation and Security Awareness Training Content
            are relevant to virtually every industry, certain sectors face
            disproportionate risk and disproportionate consequences from human
            error.
          </p>
          <div className="mt-[42px] grid gap-x-[28px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-[42px]">
            {targetIndustries.map((location) => (
              <article
                key={location.title}
                className="relative min-h-[150px] rounded-[8px] border border-[#0B15301F] self-stretch p-4 sm:p-5 lg:p-[20px] bg-[#66666614]"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="-ml-4 border-l-[3px] border-[#0FEADB] pl-4 text-[12px] font-medium leading-[1.4] text-white sm:-ml-5 sm:pl-5 sm:text-[15px] sm:leading-[27px] 2xl:text-[18px] lg:-ml-[20px] lg:pl-[20px]">
                    {location.title}
                  </h3>
                  <Icon
                    icon={location.icon}
                    className="mt-[-1px] shrink-0 text-[22px] text-[#0FEADB] sm:text-[25px] 2xl:text-[30px]"
                  />
                </div>
                <p className="mt-[18px] text-[12px] leading-[1.65] text-[#D1D1D1] sm:text-[13px] 2xl:text-[14px]">
                  {location.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[749px]">
            Why ISECURION Brought Drosera Into Its Portfolio
          </h2>
          <p className="mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            At ISECURION, our approach to cybersecurity has never been just
            about technical controls - it's about building resilient
            organizations, and resilience requires addressing the human element
            with the same rigor as network and application security.
          </p>
          <p className="mt-2 text-[13px] text-[#D1D1D1] sm:text-[15px] sm:leading-[31px] 2xl:text-[18px]">
            Adding Drosera to our portfolio reflects a simple belief:
            organizations shouldn't have to choose between checking a compliance
            box and genuinely reducing risk. A well-run phishing simulation and
            awareness program should do both - and it should give leadership
            real, defensible data to show for it.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {[
              [
                "CERT-In Empanelment",
                "ISECURION is formally recognised and empanelled by India's national cybersecurity authority, enabling us to help organizations align awareness programs with government-recognized standards.",
              ],
              [
                "ISO 27001:2022 Certification",
                "Our own operations are ISO 27001:2022 certified - meaning our internal processes and service delivery meet a rigorous international information security standard.",
              ],
              [
                "Global Reach - 10+ Countries",
                "ISECURION delivers human risk management programs across India, UAE, GCC, USA, UK, EU, Singapore, and Australia - with local compliance context for each region.",
              ],
              [
                "Part of a Complete Security Portfolio",
                "Drosera sits alongside ISECURION's VAPT, Red Team, MSSP, & vCISO services - so human risk reduction is one part of a coherent, end-to-end security program rather than an isolated tool.",
              ],
            ].map(([title, description]) => (
              <article
                key={title}
                className="rounded-[19px] border border-[#96A5FF29] bg-[#060D1B] p-5 sm:p-6 lg:p-[30px]"
              >
                <h3 className="text-[14px] sm:leading-[24px] font-bold text-white sm:text-[16px] 2xl:text-[19px]">
                  {title}
                </h3>
                <p className="mt-3 text-[11px] leading-[22px] text-[#A9B0BF] sm:text-[14px] sm:leading-[30px] 2xl:text-[16px]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[763px]">
            Frequently Asked Questions: Drosera & Human Risk Management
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

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="max-w-[763px]">
            ISECURION & Drosera - Serving Enterprises Across India and Globally
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {[
              [
                "India - All Major Cities",
                "Phishing simulation and security awareness programs across Bengaluru, Mumbai, Delhi NCR, Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, Noida, and Gurugram.",
              ],
              [
                "UAE & GCC",
                "Human risk programs aligned to SAMA, NESA, and regional cybersecurity frameworks for enterprises in Dubai, Abu Dhabi, Riyadh, Doha, Bahrain, Kuwait, and Muscat.",
              ],
              [
                "USA, UK & EU",
                "Security awareness programs for enterprises in New York, San Francisco, London, Manchester, and across the EU, with alignment to NIST, SOC 2, Cyber Essentials, and GDPR.",
              ],
              [
                "Singapore & Australia",
                "MAS TRM-aligned awareness programs for Singapore-regulated entities and APRA-aware training for Australian enterprises in Sydney, Melbourne, Perth, and Brisbane.",
              ],
            ].map(([title, description]) => (
              <article
                key={title}
                className="rounded-[19px] border border-[#96A5FF29] bg-[#060D1B] p-5 sm:p-6 lg:p-[30px]"
              >
                <h3 className="text-[14px] sm:leading-[24px] font-bold text-white sm:text-[16px] 2xl:text-[19px]">
                  {title}
                </h3>
                <p className="mt-3 text-[11px] leading-[22px] text-[#9AA6CB] sm:text-[14px] sm:leading-[30px] 2xl:text-[16px]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <InsightCTA
        heading="Turn Your Employees Into Your First Line of Defense"
        paragraph="CERT-In empanelled. ISO 27001:2022 certified. Drosera phishing simulation, Security Awareness Training Content & LMS - backed by ISECURION's full-lifecycle cybersecurity portfolio. Serving India, USA, UK, EU, GCC, Singapore & Australia."
        buttons={[
          {
            href: "/company/contact",
            content: <>Book a Free Drosera Demo</>,
          },
          {
            href: "/services/vulnerability-assessment-penetration-testing",
            content: "Explore Phishing Simulation Services",
            className:
              "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
          },
        ]}
      ></InsightCTA>
    </main>
  );
}

export default page;
