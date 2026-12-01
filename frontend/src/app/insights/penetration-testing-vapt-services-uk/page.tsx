"use client";
import React, { useRef, useState } from "react";
import hero from "../../../assets/casestudies/Hero.svg";
import Link from "next/dist/client/link";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";

const usTeamsCall = [
  "Pre-launch testing of customer-facing apps and APIs",
  "Evidence for FCA, PRA, ICO and PCI DSS conversations",
  "Cloud and infrastructure testing before audits or renewals",
  "Supplier assurance for enterprise and public sector buyers",
  "Security testing of AI features and MCP servers",
  "Retesting to confirm that fixes really work",
];

const areasServed = [
  "United Kingdom",
  "London",
  "Manchester",
  "Birmingham",
  "Edinburgh",
  "Glasgow",
  "Leeds",
  "Bristol",
  "Cambridge",
  "Belfast",
  "Cardiff",
];

const statistics = [
  {
    number: "12",
    label: "Types of Penetration Testing Covered",
  },
  {
    number: "7",
    label: "Stage Methodology, Scoping to Retest",
  },
  {
    number: "72 Hrs",
    label: "UK GDPR Breach Notification Window",
  },
  {
    number: "4",
    label: "UK Assurance Schemes Explained",
  },
];

const rows = [
  {
    situation: "Launching an app that holds UK personal data",
    testing: "Web, mobile and API testing, grey box",
    why: "Shows security measures were tested before customers arrived",
  },
  {
    situation: "Bidding for enterprise or public sector work",
    testing:
      "Scoped application and infrastructure test; Cyber Essentials Plus pre-assessment",
    why: "Gives buyers an independent report and a smoother technical verification",
  },
  {
    situation: "FCA or PRA firm evidencing impact tolerances",
    testing:
      "Scenario-based attack testing of important business services, plus retest",
    why: "Supplies evidence for the self-assessment and board reporting",
  },
  {
    situation: "Taking card payments",
    testing: "PCI DSS-related application and segmentation testing",
    why: "Meets annual and change-driven testing expectations",
  },
  {
    situation: "Moving to AWS, Azure or Google Cloud",
    testing:
      "Cloud configuration and identity review with exploitation attempts",
    why: "Finds exposed storage, over-privileged roles and leaked secrets",
  },
  {
    situation: "Recovering from an incident or acquiring a company",
    testing: "Validation test of affected systems, or due diligence testing",
    why: "Confirms the weakness is closed or the risk is known",
  },
  {
    situation: "Building with LLMs or AI agents",
    testing: "AI and MCP security testing",
    why: "Tests prompt injection, tool abuse and data leakage",
  },
  {
    situation: "Strong basics, want to test detection",
    testing: "Red team or adversarial simulation",
    why: "Shows whether monitoring and response catch a determined attacker",
  },
];

const whatWeTest = [
  {
    heading: "Web applications and APIs",
    description:
      "Authentication, access control, business logic and injection across REST, GraphQL and SOAP services.",
    Icon: "fontisto:world-o",
    bgColor: "bg-gradient-to-r from-[#2F7BFF] to-[#7C5CFF]",
  },
  {
    heading: "Mobile apps",
    description:
      "iOS and Android apps measured against OWASP MASVS, including local storage, transport and backend calls.",
    Icon: "fontisto:world-o",
    bgColor: "bg-gradient-to-r from-[#2F7BFF] to-[#7C5CFF]",
  },
  {
    heading: "Networks and wireless",
    description:
      "Internet-facing hosts, internal networks, Active Directory and Wi-Fi tested for a way in and a way across.",
    Icon: "fontisto:world-o",
    bgColor: "bg-gradient-to-r from-[#2F7BFF] to-[#7C5CFF]",
  },
  {
    heading: "Cloud environments",
    description:
      "Identity, storage, network exposure and misconfiguration across AWS, Azure and Google Cloud.",
    Icon: "fontisto:world-o",
    bgColor: "bg-gradient-to-r from-[#2F7BFF] to-[#7C5CFF]",
  },
  {
    heading: "Cloud environments",
    description:
      "Identity, storage, network exposure and misconfiguration across AWS, Azure and Google Cloud.",
    Icon: "fontisto:world-o",
    bgColor: "bg-gradient-to-r from-[#2F7BFF] to-[#7C5CFF]",
  },
  {
    heading: "Thick clients",
    description:
      "Identity, storage, network exposure and misconfiguration across AWS, Azure and Google Cloud.",
    Icon: "fontisto:world-o",
    bgColor: "bg-gradient-to-r from-[#F472B6] to-[#7C5CFF]",
  },
  {
    heading: "Source code",
    description:
      "Secure code review for design and logic flaws that black-box testing can miss.",
    Icon: "fontisto:world-o",
    bgColor: "bg-gradient-to-r from-[#7C5CFF] to-[#2F7BFF]",
  },
  {
    heading: "People",
    description:
      "Phishing, phone and physical scenarios that show how staff react under pressure.",
    Icon: "fontisto:world-o",
    bgColor: "bg-gradient-to-r from-[#2F7BFF] to-[#22D3EE]",
  },
  {
    heading: "Adversary simulation",
    description:
      "Goal-led red team exercises that test detection and response across people, process and technology.",
    Icon: "fontisto:world-o",
    bgColor: "bg-gradient-to-r from-[#7CB342] to-[#A4C75F]",
  },
];
const approaches = [
  {
    approach: "Black box",
    provide: "Nothing beyond the target",
    usedFor: "Seeing what an anonymous outsider can reach",
  },
  {
    approach: "Grey box",
    provide: "Test accounts and API documentation",
    usedFor:
      "Most applications, because time goes on real flaws, not guesswork",
  },
  {
    approach: "White box",
    provide: "Architecture detail and source code",
    usedFor: "Critical financial systems and product security sign-off",
  },
];

const questionstoAsk = [
  {
    q: "Which accreditation do you hold, and what is its exact scope",
    a: "Then check it with the issuing body.",
  },
  {
    q: "Who will actually test my systems?",
    a: "Ask about qualifications and how much of the work is manual.",
  },
  {
    q: "Can I see a sanitised report?",
    a: "Ask about qualifications and how much of the work is manual.",
  },
  {
    q: "Can I see a sanitised report?",
    a: "Ask about qualifications and how much of the work is manual.",
  },
];

function PenetrationTestingUK() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <div className="min-h-screen w-full bg-[#060D1B]">
      {/* hero section  */}
      <section
        className="bg-cover bg-top bg-no-repeat py-20"
        style={{ backgroundImage: `url(${hero.src})` }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row items-start gap-10">
          {/* left side content  */}
          <div className="flex-1 space-y-4">
            <div className="flex w-fit items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-[10px] bg-[#0081F140]">
              <Link href="/" className="text-[#A2BFFF] ">
                Home
              </Link>
              <Icon
                icon="mdi:chevron-right"
                className="text-xl text-[#A2BFFF]"
              />
              <Link href="/insights" className="text-[#A2BFFF]">
                Insights
              </Link>
              <Icon icon="mdi:chevron-right" className="text-xl text-white" />
              <span className="text-[#FFFFFF]">UK Penetration Testing</span>
            </div>
            <h1 className="text-[#FFFFFF]">
              Penetration Testing Services in the UK
            </h1>
            <p className="sectionDescription text-[#D1D1D1]">
              CREST-accredited penetration testing for UK firms that must
              satisfy regulators, auditors and enterprise customers.
            </p>
            <p className="text-base sm:text-lg font-bold text-[#FFFFFF] ">
              People Find the Flaws. AI Helps Them Find More, Faster.
            </p>
            <p className="sectionDescription text-[#D1D1D1]">
              UK organisations call ISECURION when a regulator, a customer or an
              auditor wants proof that their systems can survive a real attack.
              We test web applications, APIs, mobile apps, cloud estates and
              networks, then give your engineers findings they can reproduce and
              fix.
            </p>
            <p className="sectionDescription text-[#D1D1D1]">
              Our testers work by hand, supported by tooling and AI, so results
              reflect how an attacker would really behave instead of what a
              scanner can list. ISECURION is a{" "}
              <span className="font-bold text-[#FFFFFF]">
                CREST-accredited company for penetration testing
              </span>
              , which gives your procurement and risk teams an independent
              credential to verify. See the wider VAPT services.
            </p>
            <div>
              <h3 className="text-sm  sm:text-lg font-bold text-[#FFFFFF]">
                Common reasons US teams call us:
              </h3>
              <ul className="space-y-1 mt-3">
                {usTeamsCall.map((item, index) => (
                  <li
                    key={index}
                    className="text-sm sm:text-base font-normal flex items-center gap-2 text-[#9AA6CB]"
                  >
                    <span>
                      <Icon
                        icon="mdi:check-circle"
                        className="text-[#A4C75F]"
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <p className="sectionDescription text-[#D1D1D1]">
              ISECURION delivers from Bengaluru and works with UK clients
              remotely. Scope, working hours, data handling and any cross-border
              transfer terms are fixed in writing before testing begins.
            </p>
            <div className="p-4 rounded-xl border-l-4 border-[#22D3EE] bg-[#22D3EE12]">
              <p className="text-sm font-semibold text-[#D1D1D1]">
                <span className="font-bold text-[#FFFFFF]">
                  Have a deadline or a customer questionnaire to answer?
                </span>{" "}
                Send us the scope or the customer's requirements and we will
                return a proposed approach and timeline.
              </p>
            </div>
            <div className="flex gap-3">
              <button className="text-[15px] font-medium flex items-center gap-2 py-3 px-4 rounded-lg  cursor-pointer bg-[#FFFFFF] text-[#31435C]">
                Request a scoping call{" "}
                <span>
                  <Icon icon="akar-icons:arrow-right" />
                </span>
              </button>
              <button className="text-[15px] font-medium  py-3 px-4 rounded-lg  cursor-pointer  text-[#FFFFFF] border border-[#FFFFFF29]">
                Explore VAPT services{" "}
              </button>
            </div>
            <div className="flex gap-3">
              <h3 className="text-sm font-bold whitespace-nowrap text-[#9AA6CB]">
                Areas served:
              </h3>
              <ul className="flex flex-wrap gap-3">
                {areasServed.map((item, index) => (
                  <li
                    key={index}
                    className="w-fit text-sm font-semibold px-3 py-1.5 rounded-[99px] text-[#DCE4FF] border border-[#96A5FF57] bg-[#090B21]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* right side content  */}
          <div className="w-full lg:flex-1 px-4 sm:px-8 py-6 rounded-3xl  bg-[#202123]">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-[#FFFFFF]">
                Request a Penetration Testing Proposal
              </h3>
              <p className="text-base font-medium text-[#D9D9D9]">
                Tell us what you need and when. We reply within one working day.
              </p>
            </div>
            <div className="mt-5">
              <form className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex flex-col gap-1.5 w-full">
                    <label
                      htmlFor="work-email"
                      className="text-sm font-medium text-[#FEFEFE]"
                    >
                      Work Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="youremail@gmail.com"
                      {...register("workEmail", { required: true })}
                      className={`text-sm font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.workEmail ? "border-red-500" : ""}`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 w-full">
                    <label
                      htmlFor="company"
                      className="text-sm font-medium text-[#FEFEFE]"
                    >
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="Company name"
                      className="text-sm font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1]"
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="text-sm font-medium text-[#FEFEFE]">
                      Phone / WhatsApp number {""}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+91...."
                      {...register("phone", { required: true })}
                      className={`text-sm font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.phone ? "border-red-500" : ""}`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 w-full">
                    <label
                      htmlFor="company"
                      className="text-sm font-medium text-[#FEFEFE]"
                    >
                      Type of testing required{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      {...register("testingType", { required: true })}
                      className={`text-sm font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.testingType ? "border-red-500" : ""}`}
                    >
                      <option value="">Type of testing required </option>
                      <option value="web">Web application</option>
                      <option value="api">API</option>
                      <option value="mobile">Mobile Application</option>
                      <option value="">
                        Internal / external infrastructure
                      </option>
                      <option value="">Cloud</option>
                      <option value="">Red team</option>
                      <option value="">AI application or MCP server</option>
                      <option value="">
                        Multiple services / not sure yets
                      </option>
                    </select>
                  </div>
                </div>
                <div className="">
                  <div className="flex flex-col gap-1.5 w-full">
                    <label
                      htmlFor="company"
                      className="text-sm font-medium text-[#FEFEFE]"
                    >
                      Country / region
                    </label>
                    <select
                      className={`text-sm font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.testingType ? "border-red-500" : ""}`}
                    >
                      <option value="">Select your Country / Region</option>
                      <option value="web">United Kingdom</option>
                      <option value="api">Ireland</option>
                      <option value="mobile">European Union</option>
                      <option value="">USA</option>
                      <option value="">India</option>
                      <option value="">Singapore</option>
                      <option value="">UAE / GCC</option>
                      <option value="">Other</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Turnstile
                    ref={turnstileRef}
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                    onSuccess={(token) => setTurnstileToken(token)}
                    onExpire={() => setTurnstileToken("")}
                    onError={() => setTurnstileToken("")}
                  />
                </div>
                <div className="flex gap-3">
                  <input
                    type="checkbox"
                    required
                    className="appearance-auto not-checked:appearance-none w-4 h-4 rounded-sm cursor-pointer shrink-0 text-white border-[1.4px] border-[#D1D1D1] bg-[#000C1C] "
                  />

                  <p className="text-[11px] font-medium text-[#D1D1D1] max-w-[500px]">
                    By clicking submit below, you agree to our Terms of Use and
                    Privacy Policy. Additionally, you consent to allow ISECURION
                    Technology & Consulting Pvt. Ltd. to store and process the
                    personal information submitted above to provide you the
                    content requested.
                  </p>
                </div>
                <button
                  type="submit"
                  className={`flex w-full items-center justify-center gap-2 rounded-[10px] border-[2px] border-[#3263B1] bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] py-3 text-base font-semibold text-white ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                >
                  <span>
                    {loading ? "Requesting..." : "Request a Scoping Call "}
                  </span>

                  <Icon
                    icon="at-icons:arrow-right"
                    className="h-[15px] w-[15px]"
                  />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* statistics  */}
      <section className="py-8 mt-20 bg-[#08152899] border-t border-b border-[#13304F]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
            {statistics.map((item, index) => (
              <div key={index} className="space-y-2">
                <h3
                  className={`text-2xl md:text-4xl font-medium ${index === 0 ? "text-[#0F66EA]" : index === 1 ? "text-[#C8912A]" : index === 2 ? "text-[#3B9E6A]" : "text-[#E24B4A]"}`}
                >
                  {item.number}
                </h3>
                <p className="text-sm font-normal text-[#B1B2B4]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* What Is Penetration Testing, and Why Do UK Organisations Need It?  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-3xl text-[#FEFEFE]">
              What Is Penetration Testing, and Why Do UK Organisations Need It?
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              A penetration test is a permissioned attack on your own systems.
              Testers behave like a capable adversary: they probe applications,
              networks, cloud accounts and sometimes staff, then record every
              route that worked and what it exposed. You receive proof, not
              speculation.
            </p>
            <p className="sectionDescription text-[#D1D1D1]">
              The UK has no single law that says every organisation must run
              penetration tests, but the pressure is real and comes from several
              directions. UK GDPR expects appropriate technical and
              organisational measures to protect personal data. Regulated firms
              answer to the FCA and PRA on operational resilience. Operators of
              essential services follow the NIS Regulations. Card-handling
              businesses follow PCI DSS, and enterprise and public sector
              customers ask for independent test reports and Cyber Essentials
              Plus evidence in procurement.
            </p>
            <p className="sectionDescription text-[#D1D1D1]">
              That is why a clean vulnerability scan rarely settles an auditor's
              question. Scans report known issues. They do not show which ones
              chain together, which ones the business cannot tolerate, or how a
              flaw in your own logic could be abused. Human-led penetration
              testing answers those questions.
            </p>
          </div>
          <div className="mt-5 px-4 py-5 flex items-start gap-4 rounded-xl bg-[#FBBF2412] border-l-4 border-[#C8912A]">
            <span>
              <Icon
                icon="bi:exclamation-triangle-fill"
                className="text-2xl text-[#FBBF24]"
              />
            </span>
            <p className="text-sm sm:text-base font-medium  leading-[25px] text-[#D1D1D1]">
              <span className="font-semibold text-[#FFFFFF]">
                Always authorise in writing.
              </span>{" "}
              Testing systems without permission can be an offence under the
              Computer Misuse Act 1990. Every ISECURION engagement starts with
              signed scope, rules of engagement and testing windows.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-3xl text-[#FEFEFE]">
              Why Choose a CREST-Accredited Penetration Testing Company?
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              CREST was founded in the UK to raise testing standards, and it
              assesses firms on process, data handling and tester skill.
              ISECURION is CREST accredited for penetration testing, so UK
              buyers can confirm our status with CREST directly.
            </p>
          </div>
          <div className="mt-5 px-4 py-5  gap-4 rounded-xl bg-[#22D3EE12] border-l-4 border-[#0FEADB]">
            <p className="text-sm sm:text-base font-medium  leading-[25px] text-[#D1D1D1]">
              <span className="font-semibold  text-[#FFFFFF]">
                Crest and CHECK are different.
              </span>{" "}
              CREST is an independent accreditation body. CHECK is a separate
              scheme run by the NCSC for IT health checks of government and some
              national infrastructure systems. Most commercial buyers do not
              need CHECK, but if your contract does, tell us at scoping and we
              will confirm in writing what we can and cannot deliver.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#060D1B] px-6 py-10 sm:px-10">
        <div className=" max-w-7xl  mx-auto  rounded-lg">
          <div className="space-y-4">
            <h2 className="max-w-3xl text-[#FEFEFE]">
              Which Penetration Test Fits Your Situation?
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Most UK buyers do not start with a test type. They start with a
              problem: a launch, a contract, a regulator or an audit. Use this
              table to see what usually solves it.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="mt-10 w-full min-w-[720px]  border-collapse text-left">
              <thead>
                <tr className="bg-[#12122E] text-base font-bold text-white">
                  <th className="px-4 py-4 sm:px-6">Your situation</th>
                  <th className="px-4 py-4 sm:px-6">
                    Testing that usually fits
                  </th>
                  <th className="px-4 py-4 sm:px-6">Why it helps</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.situation}
                    className="border-b border-[#96A5FF29] last:border-b-0"
                  >
                    <td className="w-[28%] px-4 py-4 align-top text-base font-bold leading-relaxed text-white sm:px-6">
                      {row.situation}
                    </td>
                    <td className="w-[36%] px-4 py-4 align-top text-base font-normal leading-relaxed text-[#9AA6CB] sm:px-6">
                      {row.testing}
                    </td>
                    <td className="w-[36%] px-4 py-4 align-top text-base font-normal leading-relaxed text-[#9AA6CB] sm:px-6">
                      {row.why}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-semibold text-center text-[#FFFFFF]">
              What We Test
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              {whatWeTest.map((item, index) => (
                <div
                  key={index}
                  className="space-y-2 px-6 py-4 rounded-2xl border border-[#96A5FF29]"
                >
                  <div
                    className={`w-[48px] h-[48px] flex items-center justify-center rounded-2xl ${item.bgColor}`}
                  >
                    <Icon
                      icon={item.Icon}
                      className="w-[20px] h-[20px] text-[#FFFFFF]"
                    />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
                    {item.heading}
                  </h3>
                  <p className="text-sm sm:text-base font-normal text-[#9AA6CB]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          {/* How Much Do You Tell Us Up Front?  */}
          <div className="mt-10">
            <h3 className="text-lg md:text-xl font-semibold text-center text-[#FFFFFF]">
              How Much Do You Tell Us Up Front?
            </h3>
            <div className="overflow-x-auto mt-8">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#1A1545] text-sm font-semibold text-white">
                    <th className="w-[20%] px-6 py-4">Approach</th>
                    <th className="w-[30%] px-6 py-4">What you provide</th>
                    <th className="w-[50%] px-6 py-4">Best used for</th>
                  </tr>
                </thead>
                <tbody>
                  {approaches.map((row) => (
                    <tr key={row.approach} className="border-t border-white/10">
                      <td className="px-6 py-5 text-sm font-semibold text-white">
                        {row.approach}
                      </td>
                      <td className="px-6 py-5 text-sm text-[#9AA3C0]">
                        {row.provide}
                      </td>
                      <td className="px-6 py-5 text-sm text-[#9AA3C0]">
                        {row.usedFor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {/* Questions to Ask Any UK Penetration Testing Supplier  */}
          <div className="mt-10">
            <h3>
              <span className="w-[35px] h-[1px] bg-[#0FEADB]"></span>
            </h3>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PenetrationTestingUK;
