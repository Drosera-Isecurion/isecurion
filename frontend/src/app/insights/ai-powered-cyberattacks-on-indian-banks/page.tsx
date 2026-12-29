"use client";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";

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

const iconClassName =
  "flex h-10 w-10 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#7C5CFF] to-[#2F7BFF] text-white";

function AiPoweredCyberAttacksOnIndiaBanks() {
  return (
    <div className="bg-[#060D1B]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1E45] via-[#0A1630] to-[#070D1A]">
        <div className="relative mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:py-14">
          <InsightBreadcrumb currentPage="AI-Powered Cyberattacks on Indian Banks" />
          <h1 className="mt-10 max-w-3xl text-white">
            AI-Powered Cyberattacks on Indian Banks: Is Your Financial
            Institution Prepared for the Next Generation of Cyber Threats?
          </h1>
        </div>
      </section>

      {/* 30-day plan */}
      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">A 30-Day Starting Plan</h2>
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
          <div className="space-y-4">
            <h2 className="max-w-2xl text-[#FEFEFE]">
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
          <div className="space-y-4">
            <h2 className="text-[#FEFEFE]">Our Offices and Areas Served</h2>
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
    </div>
  );
}

export default AiPoweredCyberAttacksOnIndiaBanks;
