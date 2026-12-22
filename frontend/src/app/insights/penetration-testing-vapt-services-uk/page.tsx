"use client";
import React, { useRef, useState } from "react";
import hero from "../../../assets/casestudies/Hero.svg";
import Link from "next/dist/client/link";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { AnimatedCard } from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import { penetrationTestingServiceUk } from "../../../services/api/contact";
import InsightCTA from "../../../components/ui/InsightCTA";

interface ContactFormData {
  email: string;
  companyname: string;
  phonenumber: string;
  testing: string;
  country: string;
  consent: boolean;
  turnstileToken: string;
}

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
    bgColor: "bg-gradient-to-r from-[#7C5CFF] to-[#2F7BFF]",
  },
  {
    heading: "Mobile apps",
    description:
      "iOS and Android apps measured against OWASP MASVS, including local storage, transport and backend calls.",
    Icon: "akar-icons:mobile-device",
    bgColor: "bg-gradient-to-r from-[#2F7BFF] to-[#22D3EE]",
  },
  {
    heading: "Networks and wireless",
    description:
      "Internet-facing hosts,internal networks, ActiveDirectory and Wi-Fi testedfor a way in and a way across.",
    Icon: "bi:hdd-network",
    bgColor: "bg-gradient-to-r from-[#7CB342] to-[#A4C75F]",
  },
  {
    heading: "Cloud environments",
    description:
      "Identity, storage, network exposure and misconfiguration across AWS, Azure and Google Cloud.",
    Icon: "akar-icons:cloud",
    bgColor: "bg-gradient-to-r from-[#FBBF24] to-[#F472B6]",
  },
  {
    heading: "Thick clients",
    description:
      "Desktop and trading clients checked for insecure local data, weak updates and misplaced client-side trust.",
    Icon: "iconmind:client-credentials-outline-regular",
    bgColor: "bg-gradient-to-r from-[#F472B6] to-[#7C5CFF]",
  },
  {
    heading: "Source code",
    description:
      "Secure code review for design and logic flaws that black-box testing can miss.",
    Icon: "andrsrxn:code-slash",
    bgColor: "bg-gradient-to-r from-[#7C5CFF] to-[#2F7BFF]",
  },
  {
    heading: "People",
    description:
      <><Link href="/services/phishing-simulation" className="text-[#8FB4FF] hover:underline">Phishing </Link>, phone and physical scenarios that show how staff react under pressure.</>,
    Icon: "clarity:email-line",
    bgColor: "bg-gradient-to-r from-[#2F7BFF] to-[#22D3EE]",
  },

  {
    heading: "Adversary simulation",
    description:
      "Goal-led red team exercises that test detection and response across people, process and technology.",
    Icon: "clarity:target-line",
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
  {
    q: "Can I see a sanitised report?",
    a: "Ask about qualifications and how much of the work is manual.",
  },
];

const methodologySteps = [
  {
    number: "01",
    step: "Phase 01",
    title: "Before Day One: Scope and Authorisation",
    description:
      "We agree targets, test accounts, testing windows, escalation contacts and data handling, and you sign written authorisation covering the work.",
    side: "left",
  },
  {
    number: "02",
    step: "Phase 02",
    title: "Days 1 to 2: Discovery",
    description:
      "Testers map endpoints, roles, technologies and trust boundaries, then plan attack paths around the features that matter most to your business.",
    side: "right",
  },
  {
    number: "03",
    step: "Phase 03",
    title: "Days 3 to 8: Active Testing",
    description:
      "Manual testing and tooling run side by side. Anything critical is raised with you immediately instead of waiting for the report.",
    side: "left",
  },
  {
    number: "04",
    step: "Phase 04",
    title: "Days 9 to 10: Analysis and Reporting",
    description:
      "Findings are validated, rated with CVSS in your business context, and written up with evidence, reproduction steps and fixes. A second tester reviews the report.",
    side: "right",
  },
  {
    number: "05",
    step: "Phase 05",
    title: "After delivery: Walkthrough and Retest",
    description:
      "We walk your engineers through each finding, support remediation questions, and retest fixes so the final report shows what is closed.",
    side: "left",
  },
];

const stages = [
  {
    stage: "Mapping the target",
    ai: "Speeds up discovery of endpoints, parameters and technologies",
    tester: "Decides what is in scope and which areas deserve depth",
  },
  {
    stage: "Sorting results",
    ai: "Groups related scanner output and suggests test cases",
    tester: "Removes false positives and verifies every finding by hand",
  },
  {
    stage: "Finding attack paths",
    ai: "Proposes ways small weaknesses might combine",
    tester: "Proves or disproves each path with controlled exploitation",
  },
  {
    stage: "Writing up",
    ai: "Drafts evidence notes and fix guidance",
    tester: "Edits, corrects and signs off the report",
  },
];

const frameworks = [
  {
    heading: "UK GDPR and Data Protection Act 2018",
    scope: "Any organisation that processes personal data of people in the UK",
    administeredby: "Information Commissioner's Office (ICO)",
    keyExpectations:
      "Appropriate technical and organisational security measures, regular testing of their effectiveness, and breach notification to the ICO",
    howWeHelp:
      "We test the systems that hold personal data and keep records showing your safeguards work.",
  },
  {
    heading: "NIS Regulations 2018",
    scope:
      "Operators of essential services and relevant digital service providers",
    administeredby: "Sector regulators and the ICO",
    keyExpectations:
      "Appropriate and proportionate security measures, incident notification and cooperation with the regulator",
    howWeHelp:
      "Independent testing and assurance for networks and systems that support essential services.",
  },
  {
    heading: "FCA and PRA operational resilience",
    scope:
      "Banks, building societies, insurers, investment firms and other in-scope financial firms",
    administeredby:
      "Financial Conduct Authority and Prudential Regulation Authority",
    keyExpectations:
      "Identify important business services, set impact tolerances and test that you can stay within them in severe but plausible scenarios",
    howWeHelp:
      "Penetration testing and attack scenarios that provide evidence for your self-assessment and board reporting.",
  },
  {
    heading: "PCI DSS",
    scope:
      "Government, some national infrastructure and firms selected by financial regulators",
    administeredby: "NCSC and the Bank of England",
    keyExpectations:
      "Testing delivered under scheme-specific rules, usually by approved or accredited providers",
    howWeHelp:
      "We explain which scheme your work needs, confirm in writing what we can deliver, and work with approved partners where required.",
  },
  {
    heading: "Cyber Essentials & Cyber Essentials Plus",
    scope:
      "UK organisations seeking a government-backed baseline, often required in public sector supply chains",
    administeredby:
      "NCSC scheme delivered through accreditation bodies and certifiers",
    keyExpectations:
      "Five technical control themes, with hands-on technical verification at the Plus level",
    howWeHelp:
      "Pre-assessment testing so you reach certification faster and with fewer surprises.",
  },
  {
    heading: "NCSC CHECK, CBEST and similar schemes",
    scope:
      "Government, some national infrastructure and firms selected by financial regulators",
    administeredby: "NCSC and the Bank of England",
    keyExpectations:
      "Testing delivered under scheme-specific rules, usually by approved or accredited providers",
    howWeHelp:
      "We explain which scheme your work needs, confirm in writing what we can deliver, and work with approved partners where required.",
  },
];

const complianceRows = [
  {
    framework: "UK GDPR and DPA 2018",
    appliesTo: "Organisations processing personal data",
    incidentReporting:
      "ICO within 72 hours of becoming aware of a notifiable breach, where feasible",
    testingExpectation: "Regular testing of security measures",
  },
  {
    framework: "NIS Regulations",
    appliesTo: "Operators of essential services; digital service providers",
    incidentReporting:
      "Notify the relevant regulator under the regulations; stricter windows proposed",
    testingExpectation: "Appropriate and proportionate measures",
  },
  {
    framework: "FCA and PRA resilience",
    appliesTo: "In-scope financial firms",
    incidentReporting:
      "Prompt notification to regulators in line with their rules",
    testingExpectation: "Scenario testing, including penetration tests",
  },
  {
    framework: "PCI DSS",
    appliesTo: "Card data environments",
    incidentReporting: "Per card brand and acquirer rules",
    testingExpectation: "Annual and after significant change",
  },
  {
    framework: "Cyber Essentials Plus",
    appliesTo: "Organisations seeking certification",
    incidentReporting: "Not applicable",
    testingExpectation: "Hands-on technical verification",
  },
];

const columns = [
  { key: "framework", label: "Framework" },
  { key: "appliesTo", label: "Applies to" },
  { key: "incidentReporting", label: "Incident reporting" },
  { key: "testingExpectation", label: "Testing expectation" },
] as const;

const incidentCards = [
  {
    heading: "UK GDPR personal data breach",
    points: [
      {
        label: "Window",
        text: "to the ICO without undue delay and, where feasible, within 72 hours of becoming aware",
      },
      {
        label: "Threshold",
        text: "unless the breach is unlikely to result in a risk to individuals",
      },
      {
        label: "Individuals",
        text: "told without undue delay where the risk to them is high",
      },
      {
        label: "Key point",
        text: "the 72 hours runs from awareness, so detection speed matters.",
      },
    ],
  },
  {
    heading: "NIS essential services",
    points: [
      {
        label: "Window",
        text: "set by the NIS Regulations and your sector regulator",
      },
      {
        label: "Recipient",
        text: "the relevant competent authority",
      },
      {
        label: "Applies to",
        text: "operators of essential services and certain digital service providers",
      },
      {
        label: "Key point",
        text: "reform is proposed, so watch for changes.",
      },
    ],
  },
  {
    heading: "Financial services firms",
    points: [
      {
        label: "Window",
        text: "prompt notification under FCA and PRA rules",
      },
      {
        label: "Recipient",
        text: "FCA and PRA",
      },
      {
        label: "Also",
        text: "operational resilience self-assessment and testing evidence",
      },
      {
        label: "Key point",
        text: "keep incident, tolerance and test records ready for supervisors.",
      },
    ],
  },
  {
    heading: "Payment card incidents",
    points: [
      {
        label: "Window",
        text: "defined in your acquirer agreement and card brand rules",
      },
      {
        label: "Recipient",
        text: "your acquirer, the card brands and, where required, a forensic investigator",
      },
      {
        label: "Key point",
        text: "PCI DSS also expects preserved evidence and a working incident response plan.",
      },
    ],
  },
];

const industries = [
  {
    title: "Financial services & fintech",
    icon: "mdi:bank",
    gradient: "from-[#4B3BFF] to-[#2F6BFF]",
    description:
      "Regulators expect firms to withstand severe but plausible disruption. We build tests around your important business services and the systems behind them.",
    points: [
      "Scenario-style attack testing of payment, onboarding and trading journeys",
      "Evidence formatted for your operational resilience self-assessment",
      "Third-party and API exposure checks",
      "Retests that close findings before supervisory reviews",
    ],
  },
  {
    title: "SaaS & technology companies",
    icon: "mdi:cloud",
    gradient: "from-[#2F6BFF] to-[#0E7FB8]",
    description:
      "Enterprise customers send long security questionnaires and ask for recent test reports. A well-scoped annual test shortens those deals.",
    points: [
      "Multi-tenant isolation and authorisation checks",
      "Tests of AI features, LLM integrations and MCP servers",
      "CI/CD pipeline and secrets review",
      "Reports you can share under NDA with prospects",
    ],
  },
  {
    title: "Retail & e-commerce",
    icon: "mdi:shopping",
    gradient: "from-[#0E7C86] to-[#2F6BFF]",
    description:
      "Checkout abuse, account takeover and downtime in peak trading are the risks that cost money fastest.",
    points: [
      "Basket, discount and payment logic abuse testing",
      "Account takeover and credential stuffing resilience",
      "Mobile app testing against OWASP MASVS",
      "PCI DSS-related segmentation checks",
    ],
  },
  {
    title: "Consultancies & MSPs",
    icon: "mdi:account-group",
    gradient: "from-[#7C3AED] to-[#C026D3]",
    description:
      "If you sell security or IT services but lack testing capacity, we can work behind your brand.",
    points: [
      "Reports to your template, where agreed",
      "Extra testers for busy periods",
      "One named project lead",
      "Scheme and licensing requirements confirmed in writing before work starts",
    ],
  },
];
const clientQuestions = [
  {
    ask: "Show us a recent independent test",
    hold: "An executive summary and technical report from a CREST-accredited company",
  },
  {
    ask: "Prove the issues were fixed",
    hold: "A retest report listing each finding as open or closed",
  },
  {
    ask: "How is our data handled?",
    hold: "Signed rules of engagement with data handling and transfer terms",
  },
  {
    ask: "Can you tie findings to our framework?",
    hold: "Findings referenced to UK GDPR, PCI DSS, Cyber Essentials Plus or resilience evidence on request",
  },
  {
    ask: "Can the board follow it?",
    hold: "A plain-language summary of risk and priorities",
  },
];
const relatedServices = [
  {
    title: "Vulnerability Assessment & Penetration Testing",
    description: "Full VAPT service overview and approach",
    icon: "mdi:bug",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
  },
  {
    title: "Phishing Simulation",
    description: "Test how your people respond to real attack techniques",
    icon: "mdi:email-alert",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
  },
  {
    title: "Incident Response & DFIR",
    description: "Contain, investigate and recover from security incidents",
    icon: "mdi:lifebuoy",
    gradient: "from-[#7CB342] to-[#A4C75F]",
  },
  {
    title: "Managed Security Services (MSSP)",
    description: "24/7 monitoring and response",
    icon: "mdi:pulse",
    gradient: "from-[#FBBF24] to-[#F472B6]",
  },
  {
    title: "vCISO Services",
    description: "Security leadership and governance on demand",
    icon: "mdi:card-account-details",
    gradient: "from-[#F472B6] to-[#7C5CFF]",
  },
  {
    title: "SOC 2 Compliance",
    description: "Readiness and audit support for SaaS and service firms",
    icon: "mdi:certificate",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
  },
  {
    title: "ISO 27001 Consulting",
    description: "Implementation, gap assessment and certification support",
    icon: "mdi:check-decagram",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
  },
  {
    title: "Guide: Phishing Simulation",
    description: "Types of phishing and how to prevent them",
    icon: "mdi:book-open-variant",
    gradient: "from-[#7CB342] to-[#A4C75F]",
  },
];
const faqs = [
  {
    question:
      " What does CREST accreditation tell me about a UK penetration testing provider?",
    answer:
      "CREST was founded in the UK as a not-for-profit body, and its accreditation shows that an independent assessor has examined how a company tests, handles data and develops its people. UK buyers and several schemes recognise it. ISECURION is CREST accredited for penetration testing. Check the accredited scope on CREST's website, and ask any supplier to show theirs",
  },
  {
    question: "2. Is penetration testing a legal requirement in the UK?",
    answer:
      "There is no single law that says every organisation must run penetration tests. The obligation usually comes from elsewhere: UK GDPR expects appropriate technical and organisational security measures, regulated firms face FCA and PRA expectations, operators of essential services follow the NIS Regulations, card-handling firms follow PCI DSS, and customer contracts often require independent test reports. Confirm which apply to you with your compliance team.",
  },
  {
    question: "3. What is the difference between CREST and CHECK?",
    answer:
      "CREST is an independent accreditation body that assesses testing companies. CHECK is a separate scheme run by the National Cyber Security Centre (NCSC) under which approved companies carry out IT health checks for government and some national infrastructure systems. Most commercial organisations do not need CHECK, but public sector and some infrastructure work may. Check which scheme your contract requires before you buy.",
  },
  {
    question: "4. Can ISECURION deliver work that requires NCSC CHECK?",
    answer:
      "CHECK is a separate NCSC scheme and our accreditation is CREST for penetration testing. If your engagement needs a CHECK company, tell us at scoping and we will confirm in writing what we can and cannot deliver, and, where appropriate, work with an approved partner.",
  },
  {
    question:
      "5. How fast must a UK organisation report a cyber incident or data breach?",
    answer:
      "Under UK GDPR, a notifiable personal data breach must be reported to the ICO without undue delay and, where feasible, within 72 hours of becoming aware of it. Operators of essential services under the NIS Regulations have their own reporting duties to their regulator. The Cyber Security and Resilience Bill proposes a 24-hour initial notification and a fuller 72-hour report for significant incidents once it takes effect. Confirm the current rules for your sector.",
  },
  {
    question: "6. Do the FCA and PRA expect penetration testing?",
    answer:
      "The FCA and PRA operational resilience rules expect firms to identify important business services, set impact tolerances and test that they can stay within them in severe but plausible scenarios. The FCA has said testing should mature beyond desk-based exercises toward methods such as penetration tests, failover tests and simulations, including third parties. Penetration testing is one of the clearest ways to produce that evidence.",
  },
  {
    question: "7. How long does a penetration test take, and how is it priced?",
    answer:
      "A focused application test often runs for about two weeks from kick-off to report, and larger estates take longer. Price depends on how many applications, APIs, hosts or cloud accounts are in scope, whether you want retesting, and how deep the test goes, so we quote after a short scoping call. Booking a yearly programme is usually cheaper per test than buying single projects.",
  },
  {
    question:
      "8. You are based in India. How do you handle UK data and working hours?",
    answer:
      "ISECURION delivers remotely from Bengaluru. Testing windows, rules of engagement, data handling and any cross-border transfer arrangements for UK personal data are agreed in writing before work starts, and we align our schedule with your testing windows. Written authorisation is always required, because unauthorised testing can be an offence under the Computer Misuse Act 1990.",
  },
  {
    question:
      "9. Can you deliver testing for UK consultancies and MSPs under their own brand?",
    answer:
      "Yes, where it suits the client and the contract. We can run engagements and write reports to your template, and the arrangements for contracting, client contact and any scheme requirements are agreed in writing first. Start the conversation through the partnership link on this page.",
  },
];

function PenetrationTestingUK() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const { success, failure } = useFormRedirect();
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);

  const {
    handleSubmit,
    reset,
    register,
    formState: { errors },
  } = useForm<ContactFormData>({
    mode: "onChange",
  });

  // this is the api calling
  const submit = async (data: ContactFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }

    setLoading(true);
    try {
      const response = await penetrationTestingServiceUk({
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
    <div className="min-h-screen w-full bg-[#060D1B]">
      {/* hero section  */}
      <section
        className="bg-cover bg-top bg-no-repeat py-20"
        style={{ backgroundImage: `url(${hero.src})` }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row items-start gap-10">
          {/* left side content  */}
          <div className="flex-1 space-y-4">
            <InsightBreadcrumb currentPage="UK Penetration Testing" />
            <h1 className="text-[#FFFFFF]">
              Penetration Testing Services in the UK
            </h1>
            <p className="text-center lg:text-left sectionDescription text-[#D1D1D1]">
              CREST-accredited penetration testing for UK firms that must
              satisfy regulators, auditors and enterprise customers.
            </p>
            <p className="text-base sm:text-lg font-bold text-center lg:text-left text-[#FFFFFF] ">
              People Find the Flaws. AI Helps Them Find More, Faster.
            </p>
            <p className="sectionDescription text-center lg:text-left text-[#D1D1D1]">
              UK organisations call ISECURION when a regulator, a customer or an
              auditor wants proof that their systems can survive a real attack.
              We test web applications, APIs, mobile apps, cloud estates and
              networks, then give your engineers findings they can reproduce and
              fix.
            </p>
            <p className="sectionDescription text-center lg:text-left text-[#D1D1D1]">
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
            <p className="sectionDescription text-center lg:text-left text-[#D1D1D1]">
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
            <div className="flex flex-col lg:flex-row justify-center lg:justify-start gap-3">
              <Link
                href="/company/contact"
                className="text-[15px] font-medium flex items-center justify-center gap-2 py-3 px-4 rounded-lg  cursor-pointer bg-[#FFFFFF] text-[#31435C]"
              >
                Request a scoping call{" "}
                <span>
                  <Icon icon="akar-icons:arrow-right" />
                </span>
              </Link>
              <Link
                href="/services/vulnerability-assessment-penetration-testing"
                className="text-[15px] font-medium  py-3 px-4 rounded-lg  cursor-pointer  text-[#FFFFFF] border border-[#FFFFFF29]"
              >
                Explore VAPT services{" "}
              </Link>
            </div>
            <div className="flex flex-col md:flex-row gap-3">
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
              <form
                className="space-y-4"
                onSubmit={handleSubmit(submit)}
                noValidate
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex flex-col gap-1.5 w-full">
                    <label
                      htmlFor="work-email"
                      className="text-sm font-medium text-[#FEFEFE]"
                    >
                      Work Email <span className="text-red-500">*</span>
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
                      className={`text-[13px] font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.email ? "border-red-500" : ""}`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label
                      htmlFor="company"
                      className="text-sm font-medium text-[#FEFEFE]"
                    >
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="company"
                      type="text"
                      placeholder="Company name"
                      autoComplete="organization"
                      {...register("companyname", {
                        required: "Company name is required",
                        pattern: {
                          value: /^[a-zA-Z0-9\s&.,'-]+$/,
                          message: "Please enter a valid company name",
                        },
                      })}
                      className={`text-[13px] font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.companyname ? "border-red-500" : ""}`}
                    />
                    {errors.companyname && (
                      <p className="text-xs text-red-500">
                        {errors.companyname.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex flex-col gap-1.5 w-full">
                    <label
                      htmlFor="phone"
                      className="text-sm font-medium text-[#FEFEFE]"
                    >
                      Phone / WhatsApp number{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+91...."
                      autoComplete="tel"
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
                      className={`text-[13px] font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.phonenumber ? "border-red-500" : ""}`}
                    />
                    {errors.phonenumber && (
                      <p className="text-xs text-red-500">
                        {errors.phonenumber.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label
                      htmlFor="testing"
                      className="text-sm font-medium text-[#FEFEFE]"
                    >
                      Type of testing required{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="testing"
                      defaultValue=""
                      {...register("testing", {
                        required: "Please select a testing type",
                      })}
                      className={`text-[13px] font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1] ${errors.testing ? "border-red-500" : ""}`}
                    >
                      <option value="" disabled>
                        Type of testing required
                      </option>
                      <option value="web">Web application</option>
                      <option value="api">API</option>
                      <option value="mobile">Mobile Application</option>
                      <option value="infrastructure">
                        Internal / external infrastructure
                      </option>
                      <option value="cloud">Cloud</option>
                      <option value="red-team">Red team</option>
                      <option value="ai-mcp">
                        AI application or MCP server
                      </option>
                      <option value="multiple">
                        Multiple services / not sure yet
                      </option>
                    </select>
                    {errors.testing && (
                      <p className="text-xs text-red-500">
                        {errors.testing.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex flex-col gap-1.5 w-full">
                    <label
                      htmlFor="country"
                      className="text-sm font-medium text-[#FEFEFE]"
                    >
                      Country / region
                    </label>
                    <select
                      id="country"
                      defaultValue=""
                      {...register("country")}
                      className="text-[13px] font-normal px-4 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.14px] border-[#262D3D] placeholder:text-[#D1D1D1]"
                    >
                      <option value="">Select your Country / Region</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Ireland">Ireland</option>
                      <option value="European Union">European Union</option>
                      <option value="USA">USA</option>
                      <option value="India">India</option>
                      <option value="Singapore">Singapore</option>
                      <option value="UAE / GCC">UAE / GCC</option>
                      <option value="Other">Other</option>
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

                <div className="flex flex-col gap-1.5">
                  <div className="flex gap-3">
                    <input
                      type="checkbox"
                      {...register("consent", {
                        required:
                          "Please accept the Terms of Use and Privacy Policy",
                      })}
                      className={`appearance-auto not-checked:appearance-none w-4 h-4 rounded-sm cursor-pointer shrink-0 text-white border-[1.4px] border-[#D1D1D1] bg-[#000C1C] ${
                        errors.consent ? "border-red-500" : ""
                      }`}
                    />

                    <p className="text-[11px] font-medium text-[#D1D1D1] max-w-[500px]">
                      By clicking submit below, you agree to our Terms of Use
                      and Privacy Policy. Additionally, you consent to allow
                      ISECURION Technology & Consulting Pvt. Ltd. to store and
                      process the personal information submitted above to
                      provide you the content requested.
                    </p>
                  </div>

                  {errors.consent && (
                    <p className="text-xs text-red-500">
                      {errors.consent.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`flex w-full items-center justify-center gap-2 rounded-[10px] border-[2px] border-[#3263B1] bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] py-3 text-base font-semibold text-white ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                >
                  <span>
                    {loading ? "Requesting..." : "Request a Scoping Call"}
                  </span>

                  {!loading && (
                    <Icon
                      icon="at-icons:arrow-right"
                      className="h-[15px] w-[15px]"
                    />
                  )}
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
        <div className=" max-w-7xl  mx-auto px-6 sm:px-10  rounded-lg">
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
          {/* Not sure where to start?  */}
          <div className="flex flex-col items-center  py-6 px-5 space-y-4 rounded-2xl bg-[#000000]">
            <h3 className="text-lg font-semibold text-[#FFFFFF]">
              Not sure where to start?
            </h3>
            <p className="text-[15px] font-normal text-center text-[#D1D1D1]">
              Describe your systems and the deadline you are working to. An
              engineer will suggest a sensible scope.
            </p>
            <Link
              href="/services/vulnerability-assessment-penetration-testing"
              className="flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#FFFFFF]"
            >
              Explore VAPT Services{" "}
              <span>
                <Icon icon="akar-icons:arrow-right" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* What a Typical UK Engagement Looks Like  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">
              What a Typical UK Engagement Looks Like
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              The timings below illustrate a focused web application and API
              test. Larger programmes take longer, and we confirm dates in the
              proposal.
            </p>
          </div>
          <div className="relative mx-auto mt-10 max-w-5xl sm:mt-12 lg:mt-20">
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
                        <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-[17px]">
                          {item.title}
                        </h3>
                        <p className="mt-3 sm:mt-5 w-full max-w-[500px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                          {item.description}
                        </p>
                      </>
                    )}
                  </div>

                  {/* Number marker */}
                  <div className="absolute left-0 top-0 z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center border border-[#0FEADB]/60 bg-[#0A0D0B] text-[9px] font-normal text-[#0FEADB] sm:relative sm:col-start-2 sm:row-start-1 sm:mx-auto sm:h-[36px] sm:w-[36px]">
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
                        <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-[17px]">
                          {item.title}
                        </h3>
                        <p className="mt-3 sm:mt-5 w-full max-w-[450px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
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

      {/* How We Use AI in Penetration Testing  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">
              How We Use AI in Penetration Testing
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              AI shortens the repetitive parts of a test, which leaves more of
              the engagement for the creative work that finds serious flaws. A
              tester always makes the final call.
            </p>
          </div>
          <div className="mt-10">
            {/* Mobile: cards */}
            <div className="space-y-4 md:hidden">
              {stages.map((row) => (
                <div
                  key={row.stage}
                  className="rounded-xl border border-[#96A5FF57] bg-[#7C5CFF29]/30 p-5"
                >
                  <h3 className="text-base font-bold text-white">
                    {row.stage}
                  </h3>

                  <div className="mt-4 space-y-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#96A5FF]">
                        Where AI helps
                      </p>
                      <p className="mt-1 text-base font-normal text-[#9AA3C0]">
                        {row.ai}
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#96A5FF]">
                        What the tester does
                      </p>
                      <p className="mt-1 text-base font-normal text-[#9AA3C0]">
                        {row.tester}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tablet and desktop: table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#96A5FF57] bg-[#7C5CFF29] text-base font-bold text-white">
                    <th className="w-[20%] px-6 py-4">Stage of the test</th>
                    <th className="w-[40%] px-6 py-4">Where AI helps</th>
                    <th className="w-[40%] px-6 py-4">What the tester does</th>
                  </tr>
                </thead>
                <tbody>
                  {stages.map((row) => (
                    <tr
                      key={row.stage}
                      className="border-b border-white/10 last:border-b-0"
                    >
                      <td className="px-6 py-5 align-top text-base font-bold text-white md:text-lg">
                        {row.stage}
                      </td>
                      <td className="px-6 py-5 align-top text-base font-normal text-[#9AA6CB]">
                        {row.ai}
                      </td>
                      <td className="px-6 py-5 align-top text-base font-normal text-[#9AA6CB]">
                        {row.tester}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="bg-[#22D3EE12] border-[#0FEADB] border-l-4 p-5 rounded-xl mt-5">
            <p className="text-sm sm:text-base font-semibold leading-[26px] text-[#D1D1D1]">
              <span className="text-[#FFFFFF]">Ground rules:</span>
              We never report a finding that rests only on AI output, AI-driven
              activity stays within the agreed scope, and data-handling terms
              for AI tooling are written down at scoping. Building an AI product
              yourself? We also test LLM applications and MCP servers for prompt
              injection, tool abuse and data leakage
            </p>
          </div>
        </div>
      </section>
      {/* UK Cybersecurity & Data Protection Frameworks Explained  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-3xl text-[#FEFEFE]">
              UK Cybersecurity & Data Protection Frameworks Explained
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              UK obligations come from data protection law, sector regulators,
              the NCSC and industry standards, and which ones bind you depends
              on your sector and the data you hold. Map them once to a single
              control set and testing plan instead of running a separate project
              for each.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {frameworks.map((item, index) => (
              <div
                key={index}
                className="space-y-3 px-6 py-8 rounded-[9px] bg-[#0E1623] border border-[#18242F]"
              >
                <h3 className="text-base font-semibold flex items-center gap-4 text-[#0FEADB]">
                  <span className="w-[35px] h-[1px] inline-flex bg-[#0FEADB]"></span>
                  {item.heading}
                </h3>
                <p className="mt-5 text-sm sm:text-base font-bold text-[#FFFFFF]">
                  Scope: <span className=" font-normal">{item.scope}</span>
                </p>
                <p className="text-sm sm:text-base font-bold text-[#FFFFFF]">
                  Administered by:{" "}
                  <span className=" font-normal">{item.administeredby}</span>
                </p>
                <p className="text-sm sm:text-base font-bold text-[#FFFFFF]">
                  Key expectations:{" "}
                  <span className=" font-normal">{item.keyExpectations}</span>
                </p>
                <p className="text-sm sm:text-base font-bold text-[#FFFFFF]">
                  How we help:{" "}
                  <span className=" font-normal">{item.howWeHelp}</span>
                </p>
              </div>
            ))}
          </div>
          {/* Framework Comparison Matrix  */}
          <div className="mt-10">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-center text-[#FFFFFF]">
              Framework Comparison Matrix
            </h3>
            <div className="mt-10 hidden md:block overflow-hidden rounded-2xl  ">
              <table className="w-full table-fixed border-collapse text-left">
                <thead>
                  <tr className="bg-[#7C5CFF29] border-b border-[#96A5FF57]">
                    {columns.map((col) => (
                      <th
                        key={col.key}
                        className="px-6 py-5 text-sm font-semibold text-white"
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {complianceRows.map((row) => (
                    <tr
                      key={row.framework}
                      className="border-b border-[#96A5FF29] align-top"
                    >
                      <td className="px-6 py-4 text-sm font-semibold leading-relaxed text-white">
                        {row.framework}
                      </td>
                      <td className="px-6 py-4 text-sm leading-relaxed text-white/60">
                        {row.appliesTo}
                      </td>
                      <td className="px-6 py-4 text-sm leading-relaxed text-white/60">
                        {row.incidentReporting}
                      </td>
                      <td className="px-6 py-4 text-sm leading-relaxed text-white/60">
                        {row.testingExpectation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile: cards */}
            <div className="mt-5 flex flex-col gap-4 md:hidden">
              {complianceRows.map((row) => (
                <div
                  key={row.framework}
                  className="rounded-2xl border border-white/10 bg-[#0A1224] p-5"
                >
                  <h3 className="mb-4  text-[#0FEADB]  text-base font-semibold ">
                    {row.framework}
                  </h3>

                  <dl className="flex flex-col gap-4">
                    {columns.slice(1).map((col) => (
                      <div key={col.key}>
                        <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-white">
                          {col.label}
                        </dt>
                        <dd className="text-sm leading-relaxed text-white/60">
                          {row[col.key]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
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
                One incident, several regulators:
              </span>{" "}
              a payments firm that loses card and personal data could owe the
              FCA a notification, the ICO a breach report and its acquirer an
              incident report at the same moment. Agree with your compliance and
              legal advisers which duties apply, and keep a single response plan
              that tracks every deadline.
            </p>
          </div>
        </div>
      </section>
      {/* Incident & Breach Reporting Timelines in the UK  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="max-w-3xl text-[#FEFEFE]">
              Incident & Breach Reporting Timelines in the UK
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Who you must tell, and how fast, depends on your regulator and
              sector, and the clocks start at different moments. Use the cards
              as orientation and check the current wording before relying on it.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-8">
            {incidentCards.map((card) => (
              <div
                key={card.heading}
                className="rounded-xl border border-[#18242F] bg-[#0E1623] p-6"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#0FEADB]" />
                  <h3 className="text-sm sm:text-base font-semibold uppercase tracking-[3px] text-[#0FEADB]">
                    {card.heading}
                  </h3>
                </div>

                <ul className="flex flex-col gap-3">
                  {card.points.map((point) => (
                    <li
                      key={point.label}
                      className="text-sm sm:text-base font-normal leading-relaxed text-[#FFFFFF]"
                    >
                      <span className="font-semibold text-white">
                        {point.label}:
                      </span>{" "}
                      {point.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-5 px-4 py-5 flex items-start gap-4 rounded-xl bg-[#22D3EE12] border-l-4 border-[#0FEADB]">
            <p className="text-sm sm:text-base font-medium  leading-[25px] text-[#D1D1D1]">
              <span className="font-semibold text-[#FFFFFF]">
                On the horizon: the Cyber Security and Resilience Bill: <br />
              </span>{" "}
              The Cyber Security and Resilience Bill is moving through
              Parliament and proposes to widen the NIS regime, bring in managed
              service providers and data centres, and require an initial
              incident notification within 24 hours and a fuller report within
              72 hours for significant incidents. Substantive duties depend on
              later secondary legislation, so check the Bill's current status
              before you plan around it.
            </p>
          </div>
          <div className="mt-8 px-10 py-5 rounded-lg bg-[#0E1623] border border-[#18242F]">
            <h3 className="flex items-center gap-4 text-sm font-semibold tracking-[3px] uppercase text-[#0FEADB]">
              <span className="inline-flex h-[1px] w-[33px] bg-[#0FEADB]"></span>
              Example: A Fintech Suffers an API Breach
            </h3>
            <ul className="list-disc mt-5 space-y-2">
              <li className="text-sm font-normal text-[#D1D1D1]">
                <span className="text-sm font-semibold text-[#FFFFFF]">
                  Immediately
                </span>
                - contain the incident, preserve evidence and start the breach
                assessment
              </li>
              <li className="text-sm font-normal text-[#D1D1D1]">
                <span className="text-sm font-semibold text-[#FFFFFF]">
                  Within 72 hours of awareness
                </span>
                - report to the ICO if the breach is notifiable
              </li>
              <li className="text-sm font-normal text-[#D1D1D1]">
                <span className="text-sm font-semibold text-[#FFFFFF]">
                  In parallel
                </span>
                -inform your regulators, acquirer and affected customers as
                required
              </li>
              <li className="text-sm font-normal text-[#D1D1D1]">
                <span className="text-sm font-semibold text-[#FFFFFF]">
                  Later
                </span>
                - targeted testing and a retest confirm the weakness is closed
              </li>
            </ul>
          </div>
          <div className="mt-5 px-4 py-5 flex items-start gap-4 rounded-xl bg-[#22D3EE12] border-l-4 border-[#0FEADB]">
            <p className="text-sm sm:text-base font-medium  leading-[25px] text-[#D1D1D1]">
              <span className="font-semibold text-[#FFFFFF]">
                Already dealing with an incident?
              </span>{" "}
              Our incident response and DFIR team can step in, and our managed
              security service provides round-the-clock monitoring.
            </p>
          </div>
        </div>
      </section>
      {/* Who We Test For in the UK  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">Who We Test For in the UK</h2>
            <p className="sectionDescription text-[#D1D1D1]">
              We work directly with regulated and fast-growing UK organisations,
              and behind the scenes with firms that resell security services.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {industries.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-2xl border border-[#96A5FF29] bg-[#0B1424]"
              >
                {/* Header */}
                <header
                  className={`flex items-center gap-3 bg-gradient-to-r ${item.gradient} px-6 py-4`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                  <h3 className="text-base font-semibold text-[#FFFFFF]">
                    {item.title}
                  </h3>
                </header>

                {/* Body */}
                <div className="p-6">
                  <p className="mb-5 text-sm sm:text-base  font-normal text-[#9AA6CB]">
                    {item.description}
                  </p>

                  <ul className="flex flex-col gap-3">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-base font-normal   text-[#C3CCE6]"
                      >
                        <Icon
                          icon="mdi:check-circle"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#A3C94A]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* What UK Buyers and Regulators Ask For  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">
              What UK Buyers and Regulators Ask For
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Whether the request comes from a customer, an auditor or a
              supervisor, it tends to be the same handful of questions. This is
              how we answer them.
            </p>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl bg-[#080F1F]">
            <div className="hidden grid-cols-[1fr_2fr] bg-[#7C5CFF29] px-6 py-5 border-b border-[#96A5FF57] text-sm sm:text-base font-semibold text-white md:grid">
              <span>They ask</span>
              <span>What you hold after working with us</span>
            </div>

            <ul className="divide-y divide-white/10">
              {clientQuestions.map((row) => (
                <li
                  key={row.ask}
                  className="grid grid-cols-1 gap-2 px-6 py-5 md:grid-cols-[1fr_2fr] md:gap-6"
                >
                  <div>
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#0FEADB] md:hidden">
                      They ask
                    </span>
                    <p className="text-sm font-semibold leading-relaxed text-white">
                      {row.ask}
                    </p>
                  </div>

                  <div>
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#0FEADB] md:hidden">
                      What you hold after working with us
                    </span>
                    <p className="text-base font-normal leading-relaxed text-white/60">
                      {row.hold}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-5 px-4 py-5 flex items-start gap-4 rounded-xl bg-[#22D3EE12] border-l-4 border-[#0FEADB]">
            <p className="text-sm sm:text-base font-medium  leading-[25px] text-[#D1D1D1]">
              <span className="font-semibold text-[#FFFFFF]">
                Get ready faster:
              </span>{" "}
              List the systems that hold personal or payment data, choose black,
              grey or white box, agree a testing window, and set aside
              engineering time for fixes and a retest
            </p>
          </div>
        </div>
      </section>
      {/* Areas Served  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center space-y-4">
            <h2 className="text-[#FEFEFE]">Areas Served</h2>
            <p className="sectionDescription max-w-4xl mx-auto text-[#D1D1D1]">
              We serve organisations across the United Kingdom, including
              London, the South East, Manchester and the North West, Birmingham
              and the Midlands, Edinburgh and Glasgow in Scotland, Leeds,
              Bristol, Cambridge, Belfast and Cardiff. Testing is delivered
              remotely, and we can join board sessions, workshops and tabletop
              exercises online or in person where needed.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            {areasServed.map((item, index) => (
              <div
                key={index}
                className="px-4 py-2 rounded-[99px] bg-[#7C5CFF24] border border-[#96A5FF57]"
              >
                <p className="text-sm font-semibold text-[#DCE4FF]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">Related ISECURION Services</h2>
            <p className="sectionDescription text-[#D1D1D1]">
              Most UK clients pair testing with monitoring, response, compliance
              or security leadership. These are the services they combine with
              it.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-10">
            {relatedServices.map((item, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-[#96A5FF29] p-6  bg-linear-to-b from-[#FFFFFF0B] to-[#FFFFFF04]"
              >
                <div
                  className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} shadow-lg`}
                >
                  <Icon icon={item.icon} className="h-6 w-6 text-white" />
                </div>

                <h3 className="mb-2 text-base sm:text-lg font-semibold  text-white">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base font-normal text-[#9AA6CB]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        variant="insight"
        eyebrow="FAQ'S"
        title="Frequently Asked Questions: Penetration Testing in the UK"
        faqs={faqs}
      />

      <InsightCTA
              heading="Get a UK Penetration Test Scoped This Week"
              paragraph="CREST accredited for penetration testing, CERT-In empanelled and ISO 27001:2022 certified. Tell us what you run and what you must prove, and we will propose a plan."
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
            ></InsightCTA>
    </div>
  );
}

export default PenetrationTestingUK;
