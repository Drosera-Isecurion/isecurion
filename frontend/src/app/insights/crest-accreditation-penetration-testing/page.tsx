"use client";
import Image from "next/image";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { useRef, useState } from "react";
import { toast } from "react-toastify";
import { useFormRedirect } from "../../../lib/formRedirect";
import { crestAccrediationPenetrationTesting } from "../../../services/api/contact";
import crestcertificate from "../../../assets/home/auditorcertifications/crestcertificate.png";
import crest from "../../../assets/home/auditorcertifications/crest.svg";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";

const youWillLearn = [
  "What CREST accreditation is and why it is important",
  "What makes ISECURION's penetration testing special",
  "The benefits for ISECURION customers",
  "How CREST is recognised globally",
  "Product security and AI application testing",
  "Which sectors and areas we serve, and how to verify accreditation",
];

interface ContactFormData {
  email: string;
  companyname: string;
  assementtype: string;
  consent: boolean;
  turnstileToken: string;
}

const crestPoints = [
  {
    title: "International Reach",
    icon: "lucide:globe",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    description:
      "CREST operates across multiple regions, giving buyers a common benchmark for assessing security testing providers worldwide.",
  },
  {
    title: "Company Accreditation",
    icon: "bi:building-check",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    description:
      "Member companies are assessed on their policies, processes, data handling and testing methodology, not just on technical skill.",
  },
  {
    title: "Professional Certification",
    icon: "bi:person-badge",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    description:
      "CREST examinations validate the hands-on knowledge and ability of individual penetration testers.",
  },
  {
    title: "Code of Conduct & Ethics",
    icon: "bi:journal-text",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    description:
      "Accredited members commit to a code of conduct and to handling client information and findings responsibly and confidentially.",
  },
];
const crestMeaningPoints = [
  {
    title: "Meaning",
    icon: "lucide:badge-check",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    description:
      "The company has been independently assessed against CREST's requirements for penetration testing and has been accepted as an accredited provider.",
  },
  {
    title: "Defined Methodology",
    icon: "lucide:network",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    description:
      "Testing follows a documented, repeatable approach, so results are consistent and defensible rather than dependent on one individual.",
  },
  {
    title: "Secure Handling of Data",
    icon: "lucide:lock",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    description:
      "Policies for protecting client information, test data and reports are part of what is assessed, not an afterthought.",
  },
  {
    title: "Ongoing Assurance",
    icon: "lucide:refresh-cw",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    description:
      "Accreditation is maintained through renewal and continued adherence to CREST standards, so quality is not a one-time event.",
  },
];
const crestBenefits = [
  {
    title: "Quality You Can Rely On",
    icon: "lucide:shield-check",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    span: "lg:col-span-3",
    description:
      "Independent assessment reduces the risk of shallow, scanner-only testing sold as a penetration test.",
  },
  {
    title: "Trust & Credibility",
    icon: "lucide:award",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    span: "lg:col-span-3",
    description:
      "Customers, partners, auditors and boards recognise the CREST name, which strengthens confidence in your assurance reports.",
  },
  {
    title: "Procurement & Tender Readiness",
    icon: "lucide:file-check",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    span: "lg:col-span-2",
    description:
      "Many international clients, tenders and security questionnaires ask for CREST accredited testing, so accreditation removes friction.",
  },
  {
    title: "Confidentiality & Ethics",
    icon: "lucide:user-lock",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    span: "lg:col-span-2",
    description:
      "You are giving a provider privileged access to your systems. A code of conduct and audited data-handling processes protect you.",
  },
  {
    title: "Consistency Across Engagements",
    icon: "lucide:trending-up",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    span: "lg:col-span-2",
    description:
      "A standard methodology means repeat tests are comparable year on year, helping you track genuine improvement.",
  },
];

const crestApproach = [
  {
    title: "Manual, Expert-Led Testing",
    icon: "lucide:bug",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    glow: "shadow-[0_0_24px_rgba(99,102,241,0.55)]",
    description:
      "Automated tools support our work, but business-logic flaws, chained exploits and authorisation bypasses are found by skilled testers.",
  },
  {
    title: "Risk-Based Prioritisation",
    icon: "lucide:target",
    gradient: "from-[#1E8CFF] to-[#22D3EE]",
    glow: "shadow-[0_0_24px_rgba(34,167,255,0.55)]",
    description:
      "Each finding is rated and mapped to business impact, so you fix what matters first instead of chasing a long, flat list.",
  },
  {
    title: "Clear, Actionable Reporting",
    icon: "lucide:clipboard-list",
    gradient: "from-[#84B92E] to-[#A3C844]",
    glow: "shadow-[0_0_24px_rgba(163,200,68,0.45)]",
    description:
      "Reports include reproducible evidence, severity scoring and step-by-step remediation guidance written for developers and for leadership.",
  },
  {
    title: "Re-Testing & Validation",
    icon: "lucide:badge-check",
    gradient: "from-[#FFB347] to-[#FF5E8A]",
    glow: "shadow-[0_0_24px_rgba(255,130,100,0.5)]",
    description:
      "After you fix issues, we re-test and issue a validation report, closing the loop from discovery to proof of remediation.",
  },
];
const services = [
  {
    title: "Web Application Penetration Testing",
    icon: "bi:window-sidebar",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    glow: "shadow-[0_0_24px_rgba(99,102,241,0.55)]",
    href: "/services/web-application-security-assessment",
    description:
      "Testing for injection, broken access control, authentication and session flaws, business-logic abuse and other issues, aligned to OWASP guidance.",
  },
  {
    title: "Mobile Application Testing",
    icon: "bi:phone",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    glow: "shadow-[0_0_24px_rgba(34,167,255,0.55)]",
    href: "/services/mobile-application-security",
    description:
      "Android and iOS assessments covering insecure storage, weak transport security, reverse engineering exposure and backend API abuse.",
  },
  // {
  //   title: "Network & Infrastructure Testing",
  //   icon: "bi:hdd-network",
  //   gradient: "from-[#7CB342] to-[#A4C75F]",
  //   glow: "shadow-[0_0_24px_rgba(163,200,68,0.45)]",
  //   href: "/services/network-infrastructure-testing",
  //   description:
  //     "Internal and external testing of servers, firewalls, segmentation and Active Directory to expose realistic attack paths.",
  // },
  // {
  //   title: "API Security Testing",
  //   icon: "bi:plugin",
  //   gradient: "from-[#FBBF24] to-[#F472B6]",
  //   glow: "shadow-[0_0_24px_rgba(255,130,100,0.5)]",
  //   href: "/services/api-security-testing",
  //   description:
  //     "Assessment of REST and GraphQL APIs for broken object-level authorisation, excessive data exposure and weak rate limiting.",
  // },
  {
    title: "Cloud & Container Security",
    icon: "bi:cloud",
    gradient: "from-[#F472B6] to-[#7C5CFF]",
    glow: "shadow-[0_0_24px_rgba(192,100,230,0.5)]",
    href: "/services/cloud-security-assessment",
    description:
      "Review of IAM, storage, network controls, Kubernetes and CI/CD pipelines across AWS, Azure and GCP environments.",
  },
  {
    title: "Red Team Assessments",
    icon: "bi:crosshair",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    glow: "shadow-[0_0_24px_rgba(99,102,241,0.55)]",
    href: "/services/red-team-assessment",
    description:
      "Goal-driven simulations of a determined adversary to test your people, process and detection capability together.",
  },
];
const crestValue = [
  {
    title: "Globally Recognised Reports",
    icon: "lucide:globe",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    glow: "shadow-[0_0_24px_rgba(99,102,241,0.55)]",
    description:
      "Overseas customers, partners and auditors know and trust the CREST name, which helps when you sell or operate internationally.",
  },
  {
    title: "Faster Vendor Due Diligence",
    icon: "lucide:gauge",
    gradient: "from-[#1E8CFF] to-[#22D3EE]",
    glow: "shadow-[0_0_24px_rgba(34,167,255,0.55)]",
    description:
      "Accredited testing answers a common line in customer security questionnaires, shortening sales and onboarding cycles.",
  },
  {
    title: "Safer Engagements",
    icon: "lucide:shield-check",
    gradient: "from-[#84B92E] to-[#A3C844]",
    glow: "shadow-[0_0_24px_rgba(163,200,68,0.45)]",
    description:
      "Controlled testing methods, authorised scope and secure handling of findings reduce operational and confidentiality risk.",
  },
  {
    title: "Skilled, Vetted Testers",
    icon: "lucide:users",
    gradient: "from-[#FFB347] to-[#FF5E8A]",
    glow: "shadow-[0_0_24px_rgba(255,130,100,0.5)]",
    description:
      "Your systems are tested by professionals working to a defined standard, with qualifications and conduct that can be relied on.",
  },
  {
    title: "Better Security Return",
    icon: "lucide:bar-chart-3",
    gradient: "from-[#FF6EC7] to-[#8B5CF6]",
    glow: "shadow-[0_0_24px_rgba(192,100,230,0.5)]",
    description:
      "Prioritised, validated findings help engineering teams spend effort on real risk and demonstrate improvement over time.",
  },
];
const crestRecognition = [
  {
    title: "Regulatory & Government Schemes",
    icon: "lucide:landmark",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    glow: "shadow-[0_0_24px_rgba(99,102,241,0.55)]",
    description:
      "CREST is referenced in a number of national and sector testing schemes, including intelligence-led testing frameworks for financial services and government assurance programmes.",
  },
  {
    title: "Enterprise Procurement",
    icon: "lucide:building-2",
    gradient: "from-[#1E8CFF] to-[#22D3EE]",
    glow: "shadow-[0_0_24px_rgba(34,167,255,0.55)]",
    description:
      "Global enterprises frequently require CREST accredited testing in supplier security requirements and tender documents.",
  },
  {
    title: "Alignment With Standards",
    icon: "lucide:network",
    gradient: "from-[#84B92E] to-[#A3C844]",
    glow: "shadow-[0_0_24px_rgba(163,200,68,0.45)]",
    description:
      "CREST-style testing complements frameworks such as ISO 27001, SOC 2 and PCI DSS, which expect regular, competent technical testing.",
  },
  {
    title: "Active Global Community",
    icon: "lucide:users",
    gradient: "from-[#FFB347] to-[#FF5E8A]",
    glow: "shadow-[0_0_24px_rgba(255,130,100,0.5)]",
    description:
      "CREST members form an international community that shares research, raises industry standards and supports skills development.",
  },
];
const methodologySteps = [
  {
    number: "01",
    step: "Phase 01",
    title: "Scope & Plan",
    description:
      "We agree targets, rules of engagement, timelines and testing windows so there are no surprises for your teams.",
    side: "left",
  },
  {
    number: "02",
    step: "Phase 02",
    title: "Test & Exploit",
    description:
      "Our testers combine automated discovery with manual exploitation to prove which weaknesses are genuinely exploitable.",
    side: "right",
  },
  {
    number: "03",
    step: "Phase 03",
    title: "Report & Brief",
    description:
      "You receive an executive summary and detailed technical findings, plus a walkthrough session with our testers.",
    side: "left",
  },
  {
    number: "04",
    step: "Phase 04",
    title: "Remediate",
    description:
      "We advise your developers and administrators on practical fixes and help prioritise the most important work.",
    side: "right",
  },
  {
    number: "05",
    step: "Phase 05",
    title: "Re-Test & Certify",
    description:
      "We validate that fixes work and issue a closure report you can share with customers, auditors and regulators.",
    side: "left",
  },
];
const sectors = [
  {
    sector: "Banking, NBFC & FinTech",
    icon: "bi:bank",
    need: "Internet banking, payments, APIs, regulator and PCI DSS expectations",
    helps:
      "Deep testing of payment flows and customer-facing platforms with evidence suited to audit and partner review.",
  },
  {
    sector: "SaaS & Technology",
    icon: "bi:cloud-check",
    need: "Enterprise customer questionnaires, SOC 2 and ISO 27001 programmes",
    helps:
      "Internationally recognised reports that speed up security reviews and enterprise deals.",
  },
  {
    sector: "Insurance & Capital Markets",
    icon: "bi:umbrella",
    need: "Policy, claims and trading platforms with regulatory scrutiny",
    helps:
      "Repeatable, consistent testing and clear remediation tracking across annual cycles.",
  },
  {
    sector: "Healthcare & Life Sciences",
    icon: "bi:heart-pulse",
    need: "Patient data protection and connected systems",
    helps:
      "Careful, confidentiality-focused testing of sensitive applications and integrations.",
  },
  {
    sector: "E-commerce & Retail",
    icon: "bi:cart3",
    need: "Web and mobile storefronts, customer accounts, payment pages",
    helps:
      "Testing of business-logic abuse, account takeover and checkout risks before peak seasons.",
  },
  {
    sector: "Government & Public Sector",
    icon: "bi:building",
    need: "Portals, e-governance and smart-city platforms",
    helps: (
      <>
        Pre-go-live assurance, alongside our{" "}
        <a className="text-[#9AA6CB] ">CERT-In empanelled</a> audit capability.
      </>
    ),
  },
  {
    sector: "Telecom, Manufacturing & Energy",
    icon: "bi:broadcast",
    need: "Large networks, IT/OT convergence and third-party connectivity",
    helps:
      "Network and infrastructure testing that reveals realistic lateral-movement and exposure paths.",
  },
];
const regions = [
  {
    title: "United States",
    icon: "lucide:flag",
    gradient: "from-[#22D3EE] to-[#2F7BFF]",
    glow: "shadow-[0_0_24px_rgba(34,167,255,0.55)]",
    description:
      "Penetration testing for SaaS, fintech, healthcare and enterprise teams supporting SOC 2, PCI DSS, HIPAA-aligned and customer security reviews.",
  },
  {
    title: "United Kingdom",
    icon: "lucide:flag",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    glow: "shadow-[0_0_24px_rgba(34,167,255,0.55)]",
    description:
      "CREST accredited testing for UK organisations and suppliers, where CREST is a well-known and often requested standard.",
  },
  {
    title: "Canada",
    icon: "lucide:flag",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    glow: "shadow-[0_0_24px_rgba(163,200,68,0.45)]",
    description:
      "Application, API, cloud and network testing for Canadian financial, technology, healthcare and public-sector organisations.",
  },
  {
    title: "Singapore & Malaysia",
    icon: "lucide:flag",
    gradient: "from-[#FBBF24] to-[#F472B6]",
    glow: "shadow-[0_0_24px_rgba(255,130,100,0.5)]",
    description:
      "Penetration testing for banks, fintech, e-commerce and technology companies across Southeast Asia.",
  },
  {
    title: "Japan & South Korea",
    icon: "lucide:flag",
    gradient: "from-[#F472B6] to-[#7C5CFF]",
    glow: "shadow-[0_0_24px_rgba(192,100,230,0.5)]",
    description:
      "Security testing for global and regional technology, manufacturing, gaming and financial organisations in North Asia.",
  },
  {
    title: "Australia & New Zealand",
    icon: "lucide:flag",
    gradient: "from-[#22D3EE] to-[#2F7BFF]",
    glow: "shadow-[0_0_24px_rgba(34,167,255,0.55)]",
    description:
      "Penetration testing for ANZ enterprises, government suppliers, SaaS providers and financial services firms.",
  },
  {
    title: "GCC & MENA",
    icon: "lucide:globe-2",
    gradient: "from-[#2F7BFF] to-[#22D3EE]",
    glow: "shadow-[0_0_24px_rgba(99,102,241,0.55)]",
    description:
      "Testing for organisations across the Gulf and wider Middle East and North Africa, including banking, telecom, energy and government programmes.",
  },
  {
    title: "APAC & Rest of World",
    icon: "lucide:globe",
    gradient: "from-[#7CB342] to-[#A4C75F]",
    glow: "shadow-[0_0_24px_rgba(163,200,68,0.45)]",
    description:
      "Wider Asia-Pacific coverage, plus India, with delivery tailored to local time zones, data-residency expectations and customer requirements.",
  },
];

const mythsAndRealities = [
  {
    myth: "A vulnerability scan is the same as a penetration test",
    reality:
      "Scans list potential weaknesses. A penetration test proves what an attacker can actually exploit, and CREST accreditation focuses on that expert-led, methodical approach.",
  },
  {
    myth: "CREST is only relevant for UK or European clients",
    reality:
      "CREST is an international body and its recognition is used by buyers across many regions, including North America, Asia-Pacific, Australia and New Zealand and the Middle East.",
  },
  {
    myth: "CREST accreditation replaces CERT-In empanelment",
    reality:
      "They serve different needs. CERT-In empanelment is aimed at Indian regulatory and government acceptance, while CREST provides international recognition. ISECURION holds both.",
  },
  {
    myth: "Accreditation is only for large enterprises",
    reality:
      "Startups and mid-sized firms benefit too, since a recognised report can unlock enterprise customers and shorten security reviews.",
  },
];

const comparison = [
  {
    question: "Independent assessment",
    accredited: "Company processes and methodology assessed by CREST",
    nonAccredited: "Self-declared; quality varies",
  },
  {
    question: "Recognition by international buyers",
    accredited: "Widely recognised and often requested",
    nonAccredited: "May need extra validation",
  },
  {
    question: "Code of conduct and data handling",
    accredited: "Committed and assessed",
    nonAccredited: "Not independently verified",
  },
  {
    question: "Consistency of methodology",
    accredited: "Documented and repeatable",
    nonAccredited: "Often depends on the individual tester",
  },
];
const verifySteps = [
  {
    title: "Check the CREST Directory",
    icon: "lucide:globe",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    glow: "shadow-[0_0_24px_rgba(99,102,241,0.55)]",
    description:
      "Search the official CREST website's member directory and confirm the company name and its accredited service areas.",
  },
  {
    title: "Confirm the Scope",
    icon: "lucide:file-text",
    gradient: "from-[#1E8CFF] to-[#22D3EE]",
    glow: "shadow-[0_0_24px_rgba(34,167,255,0.55)]",
    description:
      "Make sure penetration testing is listed for the provider, rather than assuming membership covers every service.",
  },
  {
    title: "Review a Sample Report",
    icon: "lucide:clipboard-check",
    gradient: "from-[#84B92E] to-[#A3C844]",
    glow: "shadow-[0_0_24px_rgba(163,200,68,0.45)]",
    description:
      "Ask for a redacted report and assess evidence quality, clarity and whether remediation advice is actionable.",
  },
  {
    title: "Ask About Your Testers",
    icon: "lucide:users",
    gradient: "from-[#FFB347] to-[#FF5E8A]",
    glow: "shadow-[0_0_24px_rgba(255,130,100,0.5)]",
    description:
      "Ask who will perform the test, their experience in your sector and the qualifications they hold.",
  },
];
const crestSummary = [
  {
    title: "CREST Is Independent Proof",
    icon: "lucide:lightbulb",
    gradient: "from-[#7C5CFF] to-[#2F7BFF]",
    glow: "shadow-[0_0_24px_rgba(99,102,241,0.55)]",
    description:
      "It shows a company's penetration testing meets an internationally recognised standard.",
  },
  {
    title: "Recognised Worldwide",
    icon: "lucide:globe",
    gradient: "from-[#1E8CFF] to-[#22D3EE]",
    glow: "shadow-[0_0_24px_rgba(34,167,255,0.55)]",
    description:
      "Global customers, regulators and enterprises know and trust the CREST name.",
  },
  {
    title: "ISECURION Is CREST Accredited",
    icon: "lucide:users",
    gradient: "from-[#84B92E] to-[#A3C844]",
    glow: "shadow-[0_0_24px_rgba(163,200,68,0.45)]",
    description:
      "We are CREST accredited for Penetration Testing, and CERT-In empanelled for Indian regulatory needs.",
  },
  {
    title: "Test, Prove, Improve",
    icon: "lucide:circle-check",
    gradient: "from-[#FFB347] to-[#FF5E8A]",
    glow: "shadow-[0_0_24px_rgba(255,130,100,0.5)]",
    description:
      "Accredited testing helps you find real weaknesses, fix them and demonstrate your security posture.",
  },
];
const faqs = [
  {
    question: "What is CREST?",
    answer:
      "CREST is an international, not-for-profit accreditation and certification body for the cybersecurity industry. It accredits companies and certifies individuals who provide technical security services such as penetration testing.",
  },
  {
    question: "Is ISECURION CREST accredited?",
    answer:
      "Yes. ISECURION is CREST accredited for Penetration Testing. You can confirm our status and accredited scope on the official CREST member directory.",
  },
  {
    question:
      "What is the difference between CREST accreditation and CERT-In empanelment?",
    answer:
      "CERT-In empanelment is the Government of India's recognition for information security auditors and is oriented to Indian regulatory and government acceptance. CREST is an international accreditation recognised by global buyers. ISECURION holds both. Read more about CERT-In empanelment.",
  },
  {
    question:
      "Why should I choose a CREST accredited company for penetration testing?",
    answer:
      "Accreditation gives independent assurance of competence, methodology, ethics and data handling. It also makes your reports easier to use with international customers, partners and auditors.",
  },
  {
    question: "What is the difference between VAPT and a penetration test?",
    answer:
      "A vulnerability assessment identifies and ranks potential weaknesses, usually with automated tooling. A penetration test goes further by manually exploiting weaknesses to show real impact. Our VAPT service combines both.",
  },
  {
    question: "Which systems can ISECURION test?",
    answer:
      "Web and mobile applications, APIs, networks and infrastructure, and cloud and container environments. We also run Red Team Assessments and perform Cloud Security Assessments.",
  },
  {
    question: "Will testing disrupt my production environment?",
    answer:
      "We use controlled methods and agree rules of engagement in advance. Intrusive tests can be run in staging environments or during agreed maintenance windows.",
  },
  {
    question: "Do you help with remediation and re-testing?",
    answer:
      "Yes. We provide remediation guidance, walk your teams through the findings and re-test fixes, then issue a validation report.",
  },
  {
    question: "How long does a penetration test take?",
    answer:
      "A focused web application test often takes one to two weeks, while larger multi-system or red team engagements take longer. We confirm timelines during scoping.",
  },
  {
    question: "Does penetration testing support SOC 2 and ISO 27001?",
    answer:
      "Yes. Regular penetration testing is an expected control in both. Explore our SOC 2 and ISO 27001 services.",
  },
  {
    question: "How much does a CREST accredited penetration test cost?",
    answer:
      "Cost depends on the number of applications and assets, their complexity and the depth of testing. Contact ISECURION for a tailored quote.",
  },
  {
    question: "Which countries and regions does ISECURION serve?",
    answer:
      "We deliver CREST accredited penetration testing to clients in the United States, United Kingdom, Singapore, Malaysia, Japan, South Korea, Australia, New Zealand, Canada, the GCC, MENA and the wider APAC region, as well as India. Delivery is remote-first, with on-site work where needed.",
  },
  {
    question: "How can I engage ISECURION?",
    answer:
      "Fill in the quote form at the top of this page or visit our Contact Us page. We will arrange a scoping discussion and send a proposal.",
  },
];

const gridCols = "md:grid md:grid-cols-[1.1fr_1.3fr_1.6fr] md:gap-8";

function CrestAccrediationPenetrationTesting() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const { success, failure } = useFormRedirect();
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({ mode: "onChange" });

  const submit = async (data: ContactFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }

    setLoading(true);
    try {
      const response = await crestAccrediationPenetrationTesting({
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
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 ">
          <div className="flex flex-col lg:flex-row items-start gap-10">
            {/* left side  */}
            <div className="space-y-4 flex-1 text-center lg:text-left flex flex-col items-center lg:items-start">
              <InsightBreadcrumb currentPage="CREST Accredited for Penetration Testing" />
              <h1 className=" text-[#FFFFFF]">
                ISECURION Is CREST Accredited for Penetration Testing: What It
                Means and Why It Matters
              </h1>
              <p className="sectionDescription text-[#D1D1D1]">
                When a business hands its applications, networks and cloud
                environments to an outside team to be attacked, it is trusting
                that team with its most sensitive weaknesses. The question every
                security and procurement leader should ask is: “How do I know
                this penetration testing company is genuinely competent, ethical
                and consistent?”
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                One of the strongest answers is CREST accreditation. CREST is an
                international, not-for-profit accreditation and certification
                body for the cybersecurity industry, and ISECURION is proud to
                be CREST accredited for Penetration Testing. It is independent,
                internationally recognised proof that our people, processes and
                methodology meet a demanding global standard.
              </p>
              <div className="mt-3">
                <ul className="space-y-1">
                  {youWillLearn.map((item, index) => (
                    <li
                      key={index}
                      className="text-sm sm:text-base font-normal text-[#9AA6CB]"
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          icon="mdi:check-circle"
                          className="text-[#A4C75F]"
                        />
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/company/contact">
                  <button className="text-[15px] font-medium flex items-center gap-3 px-4 py-3 rounded-[10px] cursor-pointer text-[#31435C] bg-[#FFFFFF]">
                    Get a Free Quote{" "}
                    <span>
                      <Icon icon="akar-icons:arrow-right" />
                    </span>
                  </button>
                </Link>
                <Link
                  href="/services/vulnerability-assessment-penetration-testing"
                  className="px-3 py-3 rounded-[10px] text-[#FFFFFF] border border-[#FFFFFF29]"
                >
                  Explore VAPT services
                </Link>
              </div>
            </div>
            {/* right side  */}
            <div className="w-full flex-1 rounded-3xl px-5 sm:px-8 py-3 sm:py-5 bg-[#202123]">
              <div>
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
                    Request a CREST Penetration Testing Quote
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-[#D9D9D9]">
                    Get a customised, internationally recognised penetration
                    testing plan.
                  </p>
                </div>
                <form
                  action=""
                  className="mt-5 space-y-4"
                  onSubmit={handleSubmit(submit)}
                >
                  <div className="flex flex-col md:flex-row gap-3">
                    <div className="w-full flex flex-col gap-1.5">
                      <label
                        htmlFor=""
                        className="text-sm font-medium text-[#FEFEFE]"
                      >
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="youremail@gmail.com"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Please enter a valid email address",
                          },
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-[#D1D1D1] placeholder:text-[#D1D1D1] border border-[#262D3D] bg-[#0A0303] ${errors.email ? "border border-red-500" : ""}`}
                      />
                      {errors.email && (
                        <p className="text-[13px] font-normal  text-red-500">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                    <div className="w-full flex flex-col gap-1.5">
                      <label
                        htmlFor=""
                        className="text-sm font-medium text-[#FEFEFE]"
                      >
                        Company Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Company name"
                        {...register("companyname", {
                          required: "Companyname is required",
                          pattern: {
                            value: /^[a-zA-Z0-9\s&.,'-]+$/,
                            message: "Please enter a valid company name",
                          },
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-[#D1D1D1] placeholder:text-[#D1D1D1] border border-[#262D3D] bg-[#0A0303] ${errors.companyname ? "border border-red-500" : ""}`}
                      />
                      {errors.companyname && (
                        <p className="text-[13px] font-normal text-red-500">
                          {errors.companyname.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="w-full flex flex-col gap-1.5">
                      <label
                        htmlFor=""
                        className="text-sm font-medium text-[#FEFEFE]"
                      >
                        Assessment type <span className="text-red-500">*</span>
                      </label>
                      <select
                        name=""
                        id=""
                        {...register("assementtype", {
                          required: "Assessment type is required",
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-[#D1D1D1] border border-[#262D3D] bg-[#0A0303] ${errors.assementtype ? "border border-red-500" : ""}`}
                      >
                        <option value="">Select Assessment type</option>
                        <option value=" Web Application Penetration Testing">
                          Web Application Penetration Testing
                        </option>
                        <option value="Mobile Application Penetration Testing">
                          Mobile Application Penetration Testing
                        </option>
                        <option value="Network / Infrastructure Penetration Testing">
                          Network / Infrastructure Penetration Testing
                        </option>
                        <option value="API Penetration Testing">
                          API Penetration Testing
                        </option>
                        <option value="Cloud & Container Security Testing">
                          Cloud & Container Security Testing
                        </option>
                        <option value="Red Team Assessment">
                          Red Team Assessment
                        </option>
                      </select>
                      {errors.assementtype && (
                        <p className="text-[13px] font-normal text-red-500">
                          {errors.assementtype.message}
                        </p>
                      )}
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
                      {...register("consent", {
                        required:
                          "Please accept the Terms of Use and Privacy Policy",
                      })}
                      className="appearance-auto not-checked:appearance-none w-4 h-4 rounded-sm cursor-pointer shrink-0 text-white border-[1.4px] border-[#D1D1D1] bg-[#000C1C]"
                    />

                    <div>
                      <p className="text-[11px] font-medium text-[#D1D1D1] max-w-[500px]">
                        By clicking submit below, you agree to our Terms of Use
                        and Privacy Policy. Additionally, you consent to allow
                        ISECURION Technology & Consulting Pvt. Ltd. to store and
                        process the personal information submitted above to
                        provide you the content requested.
                      </p>

                      {errors.consent && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.consent.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className={`flex w-full items-center justify-center gap-2 rounded-[10px] border-[2px] border-[#3263B1] bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] py-3 text-base font-semibold text-white ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                  >
                    <span>{loading ? "Requesting..." : "Get Quote"}</span>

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
          <div className="flex flex-col md:flex-row gap-2 mt-10">
            <div className="w-fit flex items-center gap-3 p-3 rounded-[100px] opacity-100 border border-[#96A5FF29]  bg-[#FFFFFF0D]">
              <span>
                <Icon
                  icon="keyline-icons:badge-check-fill"
                  className="text-[#22D3EE]"
                />
              </span>
              <p className="text-[13px] font-semibold text-[#E9EDFA]">
                CREST Accredited: Penetration Testing
              </p>
            </div>
            <div className="w-fit flex items-center gap-3 p-3 rounded-[100px] opacity-100 border border-[#96A5FF29]  bg-[#FFFFFF0D]">
              <span>
                <Icon icon="bi:shield-check" className="text-[#22D3EE]" />
              </span>
              <p className="text-[13px] font-semibold text-[#E9EDFA]">
                CERT-In Empanelled
              </p>
            </div>
            <div className="w-fit flex items-center gap-3 p-3 rounded-[100px] opacity-100 border border-[#96A5FF29]  bg-[#FFFFFF0D]">
              <span>
                <Icon icon="bi:globe2" className="text-[#22D3EE]" />
              </span>
              <p className="text-[13px] font-semibold text-[#E9EDFA]">
                Serving clients worldwide
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Understanding CREST: A Global Standard for Cybersecurity Testing  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="max-w-3xl mx-auto lg:mx-0 text-[#FEFEFE]">
                Understanding CREST: A Global Standard for Cybersecurity Testing
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                CREST is an international, not-for-profit body that accredits
                organisations and certifies individuals that provide technical
                cybersecurity services. Its purpose is simple: raise and
                standardise the quality of the security testing industry so
                buyers can choose providers with confidence.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {crestPoints.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#96A5FF29] bg-linear-to-b from-[#FFFFFF0B] to-[#FFFFFF04] p-6  "
              >
                <div
                  className={`flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-gradient-to-br ${item.gradient}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-5 text-base sm:text-lg font-semibold  text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-[22px] text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* ISECURION: Proud CREST Member and Accredited for Penetration Testing  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h2 className="text-[#FEFEFE]">
                ISECURION: Proud CREST Member and Accredited for Penetration
                Testing
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                The CREST marks below identify organisations whose penetration
                testing capability has been independently assessed. ISECURION
                carries both the CREST Member mark and the CREST Penetration
                Testing accreditation badge, shown here.
              </p>
            </div>
          </Animation>
          <Animation>
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-10 mt-10">
              <div className="pr-10 md:border-r border-[#88888861]">
                <Image
                  alt="crest certificate"
                  src={crestcertificate}
                  className="w-[180px] h-[200px]"
                />
              </div>
              <div className="pr-10 md:border-r border-[#88888861]">
                <Image
                  alt="crest certificate"
                  src={crest}
                  className="w-[180px] h-[200px]"
                />
              </div>
              <div className="w-[350px] ">
                <p className="text-base sm:text-lg font-medium text-center md:text-left text-[#D1D1D1]">
                  ISECURION is a{" "}
                  <span className="font-semibold text-[#FFFFFF]">
                    CREST Member
                  </span>
                  , accredited for
                  <span className="font-semibold text-[#FFFFFF]">
                    {" "}
                    Penetration Testing.
                  </span>
                </p>
                <p className="mt-2 text-base sm:text-lg font-medium text-center md:text-left text-[#D1D1D1]">
                  We are also{" "}
                  <span className="font-semibold text-[#FFFFFF]">
                    CERT-In empanelled{" "}
                  </span>{" "}
                  and{" "}
                  <span className="font-semibold text-[#FFFFFF]">
                    ISO 27001:2022 certified.
                  </span>
                </p>
              </div>
            </div>
          </Animation>
        </div>
      </section>
      {/* What Is CREST Accreditation for Penetration Testing?  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="max-w-3xl mx-auto lg:mx-0 text-[#FEFEFE]">
                What Is CREST Accreditation for Penetration Testing?
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                CREST accreditation for penetration testing is an independent
                confirmation that a company delivers penetration tests to a
                defined, audited standard. It covers how engagements are scoped,
                how testers are vetted and trained, how client data is
                protected, and how findings are reported.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {crestMeaningPoints.map((item, index) => (
              <AnimatedCard
                delay={index * 0.15}
                key={item.title}
                className="rounded-2xl border border-[#96A5FF29]  p-6    "
              >
                <div
                  className={`flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-gradient-to-br ${item.gradient}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-5 text-base sm:text-lg font-semibold  text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base font-normal leading-[26px] text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <p className="sectionDescription text-center mt-8 max-w-4xl mx-auto text-[#D1D1D1]">
              Accreditation relates to specific service areas. ISECURION's CREST
              accreditation is for Penetration Testing, and you can confirm
              current status and scope on the CREST member directory.
            </p>
          </Animation>
        </div>
      </section>
      {/* Why CREST Accreditation Is Important for Organisations  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="max-w-3xl mx-auto lg:mx-0 text-[#FEFEFE]">
                Why CREST Accreditation Is Important for Organisations
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Penetration testing is only as valuable as the people and
                process behind it. A weak test can leave real risk unnoticed
                while giving false comfort. Accreditation helps remove that
                uncertainty.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 mt-10">
            {crestBenefits.map((item, index) => (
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
          <p className="sectionDescription max-w-4xl mx-auto text-center mt-8 text-[#D1D1D1]">
            Need this for your next audit or customer review?{" "}
            <Link href="/company/contact" className="underline text-[#0F66EA]">
              Request a quote
            </Link>{" "}
            or read how we handle{" "}
            <Link
              href="/services/soc-2-compliance"
              className="underline text-[#0F66EA]"
            >
              SOC 2 compliance
            </Link>{" "}
            and{" "}
            <Link
              href="/services/iso-27001"
              className="underline text-[#0F66EA]"
            >
              ISO 27001 audits
            </Link>
            .
          </p>
        </div>
      </section>
      {/* ISECURION's Speciality: Penetration Testing That Goes Beyond Scanning  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="max-w-3xl mx-auto lg:mx-0 text-[#FEFEFE]">
                ISECURION's Speciality: Penetration Testing That Goes Beyond
                Scanning
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Our penetration testing practice combines offensive-security
                tradecraft with a governance mindset, so findings are
                exploitable-proven, business-prioritised and easy for
                engineering teams to act on.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {crestApproach.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl  border border-[#96A5FF29] bg-white/[0.03] p-6"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} ${item.glow}`}
                >
                  <Icon icon={item.icon} className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-6 text-base sm:text-lg font-semibold  text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-[24px] text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <p className="sectionDescription text-center max-w-4xl mx-auto mt-8 text-[#D1D1D1]">
            ISECURION is also a <Link href="">CERT-In empanelled auditor</Link>.
            The combination of CREST accreditation for global assurance and
            CERT-In empanelment for Indian regulatory acceptance is a strong fit
            for organisations that operate across borders.
          </p>
        </div>
      </section>
      {/* What We Deliver  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-[#FEFEFE]">What We Deliver</h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Our penetration testing services cover the full modern attack
                surface. Each engagement is scoped to your environment and
                delivered to a consistent, documented methodology.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {services.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#96A5FF29]  p-6 "
              >
                <div
                  className={`flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-gradient-to-br ${item.gradient} ${item.glow}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-5 text-base sm:text-lg font-semibold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-gray-400">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#8FB4FF]  "
                >
                  Learn more
                  <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                </Link>
              </AnimatedCard>
            ))}
          </div>
          <p className="sectionDescription text-center mt-6 text-[#D1D1D1]">
            Also see our{" "}
            <Link
              href="/services/secure-code-review"
              className="text-[#0F66EA]"
            >
              secure code review
            </Link>{" "}
            service for source-level assurance.
          </p>
        </div>
      </section>
      {/* Benefits for ISECURION Customers  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-[#FEFEFE]">
                Benefits for ISECURION Customers
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Working with a CREST accredited penetration testing partner
                delivers practical, measurable advantages, from procurement
                through to board reporting.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5 mt-10">
            {crestValue.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 "
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br ${item.gradient} ${item.glow}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-5 text-base sm:text-lg font-semibold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-[22px] text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Global Recognition of CREST  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-[#FEFEFE]">Global Recognition of CREST</h2>
              <p className="sectionDescription text-[#D1D1D1]">
                CREST is one of the most widely referenced credentials in the
                penetration testing industry. Regulators, government schemes and
                large enterprises around the world use it as a benchmark when
                choosing security testing providers.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {crestRecognition.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-white/10 bg-linear-to-b from-[#FFFFFF0B]  to-[#FFFFFF04] p-6 "
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${item.gradient} ${item.glow}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-5 text-base sm:text-lg font-semibold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-[22px] text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <p className="sectionDescription max-w-4xl mx-auto text-center text-[#D1D1D1] mt-10">
            Specific scheme requirements differ by country and sector. Please
            confirm the exact recognition required for your project with your
            regulator or customer.
          </p>
          <p className="sectionDescription  max-w-4xl mx-auto text-center  mt-5 text-[#D1D1D1]">
            Whether you are a SaaS company selling into the US and UK, a fintech
            expanding across Singapore and Malaysia, or an enterprise operating
            in the GCC, MENA, Australia, New Zealand, Japan, South Korea or
            Canada, a CREST accredited penetration testing report is a
            recognised proof point.
          </p>
        </div>
      </section>
      {/* How We Help Businesses  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className="text-[#FEFEFE]">How We Help Businesses</h2>
            <p className="sectionDescription text-[#D1D1D1]">
              ISECURION partners with you from first scoping call to final
              validation, so testing becomes a lasting improvement in your
              security posture rather than a one-off report.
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
                        <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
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
                        <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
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
      {/* Sectors and Areas We Serve  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-[#FEFEFE]">Sectors and Areas We Serve</h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Our CREST accredited penetration testing supports organisations
                of every size in the US, UK, Singapore, Malaysia, Japan, South
                Korea, Australia, New Zealand, Canada, the GCC, MENA and APAC,
                from startups to large enterprises and public-sector programmes.
              </p>
            </div>
          </Animation>
          <Animation>
            <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#0A0B1F]">
              {/* Header (desktop only) */}
              <div
                className={`hidden bg-[#7C5CFF29]  px-6 py-4 text-sm font-semibold text-white ${gridCols}`}
              >
                <span>Sector</span>
                <span>Typical Assurance Need</span>
                <span>How CREST Accredited Testing Helps</span>
              </div>

              {/* Rows */}
              <div className="divide-y divide-[#96A5FF57]">
                {sectors.map((row) => (
                  <div
                    key={row.sector}
                    className={`px-6 py-5 space-y-3 md:space-y-0 transition-colors  ${gridCols}`}
                  >
                    <div className="flex items-start gap-3 font-semibold text-white">
                      <Icon
                        icon={row.icon}
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                      />
                      <span className="text-sm sm:text-base text-[#FFFFFF]">
                        {row.sector}
                      </span>
                    </div>

                    <p className="text-sm font-normal leading-relaxed text-[#9AA6CB]">
                      <span className="mb-1 block text-[15px] font-bold   text-[#FFFFFF] md:hidden">
                        Typical Assurance Need
                      </span>
                      {row.need}
                    </p>

                    <p className="text-sm font-normal leading-relaxed text-[#9AA6CB]">
                      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#FFFFFF] md:hidden">
                        How CREST Accredited Testing Helps
                      </span>
                      {row.helps}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Animation>
        </div>
      </section>
      {/* Regions Where We Deliver CREST Accredited Penetration Testing  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="max-w-3xl mx-auto lg:mx-0 text-[#FEFEFE]">
                Regions Where We Deliver CREST Accredited Penetration Testing
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION supports organisations across North America, Europe,
                Asia-Pacific and the Middle East through remote-first delivery,
                with on-site engagements where required.
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {regions.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#96A5FF29] bg-[#090B21] p-6 "
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${item.gradient} ${item.glow}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-5 text-base sm:text-lg font-semibold leading-snug text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Common Myths About CREST Accreditation, Debunked  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="max-w-2xl mx-auto lg:mx-0 text-[#FEFEFE]">
                Common Myths About CREST Accreditation, Debunked
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Misunderstandings about accreditation can lead to poor buying
                decisions. Here is the reality behind the most common ones.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {mythsAndRealities.map((item, index) => (
              <AnimatedCard
                key={item.myth}
                delay={index * 0.15}
                className="p-6  rounded-2xl border border-[#96A5FF29]  bg-linear-to-b from-[#FFFFFF0B] to-[#FFFFFF04]"
              >
                <span className="text-[13px] font-semibold inline-block rounded-full bg-[#FF6B6B26] px-3 py-1  text-[#FF9A9A]">
                  Myth
                </span>
                <h3 className="mt-4 text-base sm:text-lg font-semibold  text-[#FFFFFF]">
                  {item.myth}
                </h3>
                <p className="mt-1.5 text-[15px] font-normal  text-[#9AA6CB]">
                  <span className="text-sm sm:text-base font-semibold text-[#CFE9A0]">
                    Reality:{" "}
                  </span>
                  {item.reality}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Comparison: CREST Accredited vs Non-Accredited Penetration Testing Providers  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div>
              <h2 className="text-[#FEFEFE] text-center lg:text-left">
                Comparison: CREST Accredited vs Non-Accredited Penetration
                Testing Providers
              </h2>
            </div>
          </Animation>
          <Animation>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A0B1F] mt-10">
              {/* Header (desktop only) */}
              <div
                className={`hidden bg-[#7C5CFF29] border-b border-[#96A5FF57] px-6 py-4 text-[15px] font-semibold text-white ${gridCols}`}
              >
                <span>Question</span>
                <span>CREST Accredited Provider</span>
                <span>Non-Accredited Provider</span>
              </div>

              {/* Rows */}
              <div className="divide-y divide-white/10">
                {comparison.map((row) => (
                  <div
                    key={row.question}
                    className={`px-6 py-5 space-y-3 md:space-y-0 ${gridCols}`}
                  >
                    <p className="text-sm sm:text-base font-semibold leading-snug text-white">
                      {row.question}
                    </p>

                    <div>
                      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500 md:hidden">
                        CREST Accredited Provider
                      </span>
                      <div className="flex items-start gap-2 text-sm leading-relaxed text-[#C8F07A]">
                        <Icon
                          icon="lucide:circle-check"
                          className="mt-0.5 h-4 w-4 shrink-0"
                        />
                        <span>{row.accredited}</span>
                      </div>
                    </div>

                    <div>
                      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500 md:hidden">
                        Non-Accredited Provider
                      </span>
                      <div className="flex items-start gap-2 text-sm leading-relaxed text-gray-400">
                        <Icon
                          icon="lucide:circle-minus"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B7A]"
                        />
                        <span>{row.nonAccredited}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Animation>
        </div>
      </section>
      {/* How to Verify a CREST Accredited Company  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-[#FEFEFE]">
                How to Verify a CREST Accredited Company
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Always confirm accreditation before you engage a provider, and
                check that it covers the service you need.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {verifySteps.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#96A5FF29] bg-linear-to-b from-[#FFFFFF0B] to-[#FFFFFF04] p-6 "
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br ${item.gradient} ${item.glow}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-5 text-base  sm:text-lg font-semibold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-[26px] text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      {/* Key Takeaways  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-[#FEFEFE]">Key Takeaways</h2>
              <p className="sectionDescription text-[#D1D1D1]">
                The most important points for security and procurement
                decision-makers.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {crestSummary.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#96A5FF29] bg-[#090B21] p-6"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br ${item.gradient} ${item.glow}`}
                >
                  <Icon icon={item.icon} className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-5 text-base sm:text-lg font-semibold  text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base font-normal text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        variant="insight"
        eyebrow="FAQ'S"
        title="Frequently Asked Questions: MCP Server Pentesting"
        faqs={faqs}
      />

      <InsightCTA
        heading="Partner with ISECURION, a CREST Accredited Penetration Testing Company"
        paragraph="Find real weaknesses, earn customer trust and meet global expectations with a partner that is recognised internationally and in India."
        buttons={[
          {
            href: "/services/vulnerability-assessment-penetration-testing",
            content: (
              <>
                Request Your Penetration Testing Quote
                <Icon icon="ep:right" width={20} aria-hidden="true" />
              </>
            ),
          },
          {
            href: "/company/contact",
            content: "Talk to our team",
            className:
              "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
          },
        ]}
      />
    </div>
  );
}

export default CrestAccrediationPenetrationTesting;
