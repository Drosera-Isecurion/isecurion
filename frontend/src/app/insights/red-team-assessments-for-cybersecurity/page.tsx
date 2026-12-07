"use client";
import Link from "next/link";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

const CONTACT_PAGE = "/company/contact";

const processSteps = [
  {
    phase: "Scouting the Terrain",
    what: "Gather intel on your organization without raising alarms.",
    how: "Using tools like Maltego to scour public data, Shodan to spot exposed IoT devices, and custom scripts for hidden subdomains via DNS brute-forcing (dnsrecon, Amass).",
    example:
      "Discovered a forgotten API endpoint leaking metadata through a misconfigured AWS S3 bucket. Studying HTTP headers and response times, we mapped internal network segments, exposing shadow IT risks.",
  },
  {
    phase: "Getting a Foothold",
    what: "Find entry points into your environment, just like a real attacker.",
    how: 'Spear-phishing emails with hidden payloads, macro-enabled Office files exploiting CVEs, or watering-hole attacks on relevant forums. "Living-off-the-land" tools like PowerShell or Certutil are used to slip past defenses.',
    example:
      "Encoded a Base64 payload and ran it via powershell.exe -EncodedCommand to quietly gain access without triggering alarms.",
  },
  {
    phase: "Execution & Persistence",
    what: "Run malicious code and maintain undetected access.",
    how: "Deploy tools using frameworks like Cobalt Strike or Empire for command-and-control. Maintain persistence through scheduled tasks, registry tweaks, or WMI event subscriptions.",
    example:
      "Used reflective DLL injection to sneak malicious code into explorer.exe, evading endpoint detection systems, via custom C++ shellcode and CreateRemoteThread API calls.",
  },
  {
    phase: "Privilege Escalation & Lateral Movement",
    what: "Gain higher privileges and move laterally across your network.",
    how: "Exploit vulnerabilities like PrintNightmare or use tools like Mimikatz to steal Kerberos tickets for pass-the-hash attacks.",
    example:
      "Simulated full domain takeover by forging Golden Tickets in Active Directory, revealing weak group policies and over-privileged accounts.",
  },
  {
    phase: "Actions & Exfiltration",
    what: "Complete the mission, including data exfiltration or ransomware simulation.",
    how: "Stealthy methods like DNS tunneling (dnscat2) or polymorphic malware that evades antivirus detection.",
    example:
      "Reports included polymorphic malware techniques and encrypted exfiltration channels to show exactly how attackers could hide their activity.",
  },
];

const benefits = [
  [
    "Stay Ahead of Threats",
    "Uncover zero-day exploits and potential attack vectors before malicious actors can exploit them. Be proactive rather than reactive in your cybersecurity strategy.",
  ],
  [
    "Boost Compliance & Resilience",
    "Align your security posture with frameworks like NIST SP 800-53 and ISO 27001. Practice real-world incident response scenarios to ensure your team is audit-ready and resilient to attacks.",
  ],
  [
    "Tailored Solutions",
    "Receive industry-specific assessments crafted for sectors like fintech, healthcare, and manufacturing.",
  ],
  [
    "Reduce Attack Surface",
    "Leverage actionable insights from our assessments to fix weaknesses, close gaps, and harden your organization against sophisticated threats.",
  ],
];

const faqs = [
  {
    question: "What is a Red Team Assessment?",
    answer:
      "A Red Team Assessment is a goal-driven, real-world attack simulation in which ethical hackers emulate advanced adversaries, including nation-state actors and APTs, using technical, social engineering and physical techniques to test how well your people, processes and technology detect and respond to an attack.",
  },
  {
    question: "How is it different from regular penetration testing?",
    answer:
      "Penetration testing aims to find as many vulnerabilities as possible within a defined scope over a short period. Red teaming is objective-based and stealthy: it chains together technical, human and process weaknesses across the whole organization to reach a goal, while also testing whether your security team can detect and respond.",
  },
  {
    question: "How long does a Red Team Assessment take?",
    answer:
      "Most engagements run between three and eight weeks, depending on objectives, scope, the size of the environment and whether social engineering or physical testing is included. Reporting and debrief sessions follow the active testing phase.",
  },
  {
    question: "What industries benefit most from Red Teaming?",
    answer:
      "Any organization with valuable data or critical operations benefits, especially banking and fintech, healthcare, manufacturing, government, telecom, e-commerce and technology companies that face targeted threats and strict regulatory expectations.",
  },
  {
    question: "Will Red Teaming disrupt my operations?",
    answer:
      "No. Engagements are carefully planned with agreed rules of engagement, safe techniques and a small group of trusted stakeholders, so business operations continue normally. Any high-risk action is coordinated in advance.",
  },
  {
    question: "What tools do ISECURION Red Team experts use?",
    answer:
      "Our experts combine industry-standard and custom tooling, including Maltego, Shodan, Amass, Cobalt Strike, Empire, Mimikatz and dnscat2, alongside custom scripts and payloads designed to emulate real adversary techniques.",
  },
  {
    question: "How does Red Teaming improve compliance?",
    answer:
      "Red teaming validates the effectiveness of controls required by frameworks such as NIST SP 800-53 and ISO 27001, exercises your incident response capability, and produces evidence that helps your organization demonstrate audit readiness and resilience.",
  },
  {
    question: "Can Red Teaming detect insider threats?",
    answer:
      "Yes. Assumed-breach and insider scenarios simulate a malicious employee or compromised account to reveal excessive privileges, weak access controls and monitoring gaps that insiders could exploit.",
  },
  {
    question: "How often should Red Team Assessments be conducted?",
    answer:
      "Most organizations conduct a red team assessment at least once a year, and after major changes such as mergers, new infrastructure, significant application launches or a security incident.",
  },
  {
    question: "How do I get started with ISECURION Red Team Assessments?",
    answer:
      "Contact ISECURION through our Contact Us page or at info@isecurion.com. We will discuss your objectives, agree on scope and rules of engagement, and share a tailored proposal.",
  },
];

const sectionClass = "mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8";
const h2Class =
  "max-w-[920px] text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[57px] 2xl:text-[38px]";
const leadClass =
  "mt-4 text-[13px] leading-[1.8] text-[#C2C9D6] sm:text-[16px] sm:leading-[31px] 2xl:text-[18px]";
const stepTextClass =
  "text-[13px] leading-[1.9] text-[#C2C9D6] sm:text-[16px] sm:leading-[33px]";

function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070D1A] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-y-[6px] border-[#1E2740] bg-[#5A2F44]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(#C48AA4_1px,transparent_1px)] [background-size:16px_16px]"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 py-10 text-center sm:px-6 lg:px-8 lg:pb-16">
          <InsightBreadcrumb currentPage="Red Team Assessments for Cybersecurity" />
          <h1 className="mt-12 max-w-[880px] text-[26px] font-semibold leading-[1.4] text-white sm:text-[42px]">
            Fortifying Your Cybersecurity: Why Red Team Assessments Are a
            Game-Changer
          </h1>
          <p className="mt-6 max-w-[860px] text-[13px] leading-[1.8] text-[#D8C9D2] sm:text-[18px]">
            Proactively test your defenses with ISECURION&apos;s Red Team
            Assessments and stay one step ahead of attackers.
          </p>
        </div>
      </section>

      {/* WHAT ARE */}
      <section className={`${sectionClass} sm:pt-24`}>
        <h2 className={h2Class}>What Exactly Are Red Team Assessments?</h2>
        <p className={leadClass}>
          Red Team Assessments are high-stakes cybersecurity drills that mimic
          advanced attackers, including nation-state hackers and APTs. Unlike
          standard penetration tests, red teaming combines social engineering,
          physical breaches, and digital exploits to uncover technical, human,
          and process-related vulnerabilities. It&apos;s a realistic &quot;war
          game&quot; that tests your organization&apos;s entire security
          posture, giving leadership a clear picture of potential risks before
          attackers can exploit them.
        </p>
      </section>

      {/* PROCESS */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Inside Our Red Team Process</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-x-6 lg:gap-y-12">
          {processSteps.map((s) => (
            <article
              key={s.phase}
              className="rounded-[6px] border border-[#1A2230] bg-[#0F1521] p-6 sm:p-7 sm:pb-12"
            >
              <h3 className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#19D3C5] sm:text-[15px]">
                <span aria-hidden="true" className="h-px w-9 shrink-0 bg-[#19D3C5]" />
                {s.phase}
              </h3>
              <div className="mt-7 space-y-7">
                <p className={stepTextClass}>
                  <strong className="font-semibold text-white">What We Do:</strong>{" "}
                  {s.what}
                </p>
                <p className={stepTextClass}>
                  <strong className="font-semibold text-white">How We Do It:</strong>{" "}
                  {s.how}
                </p>
                <p className={stepTextClass}>
                  <strong className="font-semibold text-white">
                    Real-World Example:
                  </strong>{" "}
                  {s.example}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WORTH IT */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Why Red Team Assessments Are Worth It</h2>
        <p className={leadClass}>
          Red Team Assessments go beyond traditional penetration tests to
          simulate real-world attacks, helping organizations proactively
          identify vulnerabilities, strengthen defenses, and build trust with
          stakeholders.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map(([title, text]) => (
            <article key={title} className="rounded-[6px] bg-[#0E1522] py-6 pr-6">
              <h3 className="border-l-2 border-[#19D3D3] pl-6 text-[16px] font-medium text-white sm:text-[18px]">
                {title}
              </h3>
              <p className="mt-5 pl-6 text-[13px] leading-[1.75] text-[#C2C9D6] sm:text-[15px]">
                {text}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-[10px] border border-[#10263A] border-l-4 border-l-[#19D3D3] bg-[#0A1A28] px-6 py-8">
          <p className="text-[13px] leading-[1.9] text-[#C2C9D6] sm:text-[16px]">
            One of our clients, a mid-sized financial firm, learned through our
            red team that a weak link in their vendor portal could lead to a
            full network breach. After our assessment, they slashed their attack
            surface by 40%, proof of the real impact our work delivers.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center rounded-[10px] bg-[#1A1F2B] px-6 py-12 text-center sm:py-14">
          <h2 className="text-[22px] font-medium text-white sm:text-[34px]">
            Protect Your Business Today
          </h2>
          <p className="mt-5 max-w-[820px] text-[13px] leading-[1.8] text-[#C9CED8] sm:text-[18px]">
            Partner with ISECURION for expert Red Team Assessments and
            proactively secure your digital environment.
          </p>
          <Link
            href={CONTACT_PAGE}
            className="mt-8 rounded-[6px] bg-white px-7 py-3 text-[14px] font-medium text-[#1C2A4A] transition hover:bg-[#E6EEFF] sm:text-[16px]"
          >
            Request a Free Consultation →
          </Link>
        </div>
      </section>

      <FAQSection
        variant="insight"
        title="Frequently Asked Questions: Red Team Assessments"
        faqs={faqs}
      />
    </main>
  );
}

export default Page;
