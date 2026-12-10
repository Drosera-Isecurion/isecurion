"use client";
import { useForm } from "react-hook-form";
import backgroundimage from "../../../assets/insights/vaptservicesindia/backgroundimage.svg";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { useRef, useState } from "react";
import { useFormRedirect } from "../../../lib/formRedirect";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { toast } from "react-toastify";
import { Icon } from "@iconify/react";
import { cyberSecurityVaptServicesBangalore } from "../../../services/api/contact";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";

interface ContactFormData {
  email: string;
  companyname: string;
  phoneNumber: string;
  need: string;
  area: string;
  consent: boolean;
  turnstileToken: string;
}

const guideCovers = {
  items: [
    "Why Kolkata businesses face unique cybersecurity challenges in 2026",
    "All major VAPT and cybersecurity services ISECURION delivers in Kolkata",
    "Compliance frameworks – SOC 2, ISO 27001, DPDP Act, RBI, SEBI, PCI DSS – applicable to Kolkata's key industries",
    "Industries served across Kolkata's BFSI, IT/ITeS, manufacturing, healthcare and government ecosystem",
    "All Kolkata locations served – including Salt Lake, Sector V, Dalhousie, BBD Bagh, Rajarhat, and New Town",
    "Answers to the most common VAPT and cybersecurity questions from Kolkata businesses",
  ],
};
const kolkataLocations = [
  { name: "Sector V, Salt Lake (Office)", isHQ: true },
  { name: "Dalhousie" },
  { name: "BBD Bagh" },
  { name: "Rajarhat" },
  { name: "New Town" },
  { name: "Park Street" },
  { name: "Esplanade" },
  { name: "Howrah" },
  { name: "EM Bypass" },
  { name: "Camac Street" },
];
const statsStrip = [
  {
    value: "500+",
    color: "text-[#0F66EA]",
    label: "VAPT Engagements Delivered",
  },
  {
    value: "CERT-In",
    color: "text-[#C8912A]",
    label: "Empanelled - Govt Authorized Audits",
  },
  {
    value: "10+",
    color: "text-[#3B9E6A]",
    label: "Compliance Frameworks Covered",
  },
  {
    value: "₹250Cr",
    color: "text-[#E24B4A]",
    label: "Max DPDP Act Penalty - Don't Risk It",
  },
];

type Part = { text: string; bold?: boolean };

const kolkataReasons: {
  title: string;
  icon: string;
  description: Part[];
}[] = [
  {
    title: "India's Financial Heritage & BFSI Capital of the East",
    icon: "bi:bank",
    description: [
      {
        text: "Kolkata's Dalhousie and BBD Bagh corridor is home to the Reserve Bank of India's eastern headquarters, major PSU banks, insurance companies, and NBFCs. This dense financial infrastructure is a prime target for sophisticated cyberattacks, requiring robust ",
      },
      { text: "VAPT for BFSI", bold: true },
      { text: ", " },
      { text: "RBI IT Framework audit", bold: true },
      { text: ", and " },
      { text: "SEBI CSCRF compliance", bold: true },
      { text: "." },
    ],
  },
  {
    title: "Salt Lake Sector V - Eastern India's IT Hub",
    icon: "bi:buildings",
    description: [
      {
        text: "Sector V, Salt Lake is eastern India's premier technology corridor, housing TCS, Cognizant, Wipro, and hundreds of IT product and services companies. These organizations face global client demands for ",
      },
      { text: "ISO 27001 certification", bold: true },
      { text: ", " },
      { text: "SOC 2 compliance", bold: true },
      { text: ", and annual " },
      { text: "VAPT for IT/ITeS companies", bold: true },
      { text: " in Kolkata." },
    ],
  },
  {
    title: "Manufacturing & Industrial Digitization",
    icon: "bi:gear",
    description: [
      {
        text: "Kolkata's manufacturing belt - spanning Howrah, Dankuni, and the industrial corridor - is undergoing rapid Industry 4.0 transformation. Connected OT/IT environments, industrial IoT, and ERP systems create new attack surfaces requiring specialist ",
      },
      { text: "IoT security testing", bold: true },
      { text: " and " },
      { text: "network penetration testing in Kolkata", bold: true },
      { text: "." },
    ],
  },
  {
    title: "Cloud Adoption Accelerating Across All Sectors",
    icon: "bi:cloud-slash",
    description: [
      {
        text: "AWS, Azure, and GCP adoption is growing rapidly across Kolkata's IT, BFSI, and healthcare sectors. ",
      },
      { text: "Cloud security assessment", bold: true },
      {
        text: " - covering misconfigurations, insecure APIs, and IAM vulnerabilities - is now a core requirement for Kolkata businesses migrating to cloud infrastructure.",
      },
    ],
  },
  {
    title: "Legacy Infrastructure & Modernization Risk",
    icon: "bi:shield-exclamation",
    description: [
      {
        text: "Many of Kolkata's established BFSI and manufacturing enterprises run legacy IT systems alongside modern platforms. This hybrid environment creates significant security gaps that require comprehensive ",
      },
      { text: "vulnerability assessment", bold: true },
      { text: " and " },
      { text: "penetration testing in Kolkata", bold: true },
      { text: " to identify and remediate before attackers exploit them." },
    ],
  },
  {
    title: "Regulatory Enforcement at an All-Time High",
    icon: "bi:graph-up-arrow",
    description: [
      {
        text: "DPDP Act 2023, CERT-In incident reporting, RBI Master Directions, and SEBI CSCRF are all actively enforced in 2026. Kolkata's BFSI, healthcare, IT/ITeS, and manufacturing companies face the highest combined regulatory compliance burden in West Bengal. ",
      },
      { text: "DPDP Act compliance in Kolkata", bold: true },
      { text: " is no longer optional." },
    ],
  },
];

function CyberSecurityVaptServicesKolkata() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const { success, failure } = useFormRedirect();
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ mode: "onChange" });

  const submit = async (data: ContactFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete CAPTCHA verification.");
      return;
    }
    setLoading(true);
    try {
      const response = await cyberSecurityVaptServicesBangalore({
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
      <section
        className="py-16 bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundimage.src})` }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 ">
          <div className="flex flex-col lg:flex-row items-start gap-10 sm:gap-15">
            {/* left side  */}
            <div className="w-full flex-1 space-y-4">
              <InsightBreadcrumb currentPage="Best VAPT & Penetration Testing Company in Kolkata" />
              <h1 className="text-[#FFFFFF]">
                Kolkata's BFSI, IT/ITeS and Enterprise Ecosystem Faces
                Escalating Cyber Threats in 2026. Is Your Business Protected?
              </h1>
              <p className="sectionDescription text-[#D1D1D1]">
                Kolkata – India's financial and cultural capital – is home to
                some of India's oldest and largest banking institutions, a
                rapidly growing IT/ITeS corridor in Salt Lake Sector V, and a
                manufacturing and logistics ecosystem that forms the backbone of
                eastern India's economy. This combination of legacy
                infrastructure, high-value financial data, and accelerating
                digital transformation makes Kolkata businesses a prime and
                growing target for ransomware, financial fraud, data theft, and
                supply-chain attacks in 2026.
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION is a CERT-In empanelled cybersecurity company with a
                dedicated office in Arch Square, Sector V, Salt Lake City,
                Kolkata – delivering expert Vulnerability Assessment &
                Penetration Testing (VAPT), web application penetration testing,
                mobile app penetration testing, network penetration testing, API
                security testing, cloud security assessment, red team
                assessment, DevSecOps services, managed SOC services, incident
                response services, vCISO services, and compliance audits
                including SOC 2, ISO 27001, DPDP Act, RBI IT Framework, SEBI
                CSCRF, PCI DSS, and UIDAI Aadhaar security audit – to Kolkata's
                BFSI, IT/ITeS, healthcare, manufacturing, government, and
                enterprise clients.
              </p>
            </div>
            {/* right side  */}
            <div className="w-full flex-1 px-4 sm:px-8 py-6 rounded-3xl bg-[#202123]">
              <h3 className="text-base md:text-lg font-semibold text-[#FFFFFF]">
                Get a Free VAPT Consultation
              </h3>
              <p className="text-sm sm:text-base font-medium mt-3 text-[#D9D9D9]">
                Talk to our Bangalore security team. Response within 1 business
                day.
              </p>
              <div className="mt-4">
                <form
                  action=""
                  className="space-y-4"
                  onSubmit={handleSubmit(submit)}
                >
                  <div className="flex flex-col md:flex-row gap-3">
                    <div className="flex flex-col gap-1.5 w-full">
                      <label htmlFor="email" className="text-sm text-[#FEFEFE]">
                        Work Email <span className="text-[#E42F23]">*</span>
                      </label>

                      <input
                        id="email"
                        type="email"
                        placeholder="youremail@gmail.com"
                        {...register("email", {
                          required: "Work email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email address",
                          },
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border ${
                          errors.email ? "border-red-500" : "border-[#262D3D]"
                        }`}
                      />

                      {errors.email && (
                        <p className="text-xs font-normal text-red-500">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col gap-1.5 w-full">
                      <label htmlFor="" className="text-sm text-[#FEFEFE]">
                        Company Name <span className="text-[#E42F23]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Company name"
                        {...register("companyname", {
                          required: "Company name is required",
                          pattern: {
                            value: /^[a-zA-Z0-9\s&.,'-]+$/,
                            message: "Please enter a valid company name",
                          },
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D] ${errors.companyname ? "border border-red-500" : ""}`}
                      />
                      {errors.companyname && (
                        <p className="text-xs font-normal text-red-500">
                          {errors.companyname.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row  gap-3">
                    <div className="flex flex-col gap-1.5 w-full">
                      <label htmlFor="" className="text-sm text-[#FEFEFE]">
                        Phone / WhatsApp number{" "}
                        <span className="text-[#E42F23]">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="+91..."
                        {...register("phoneNumber", {
                          required: "Phone Number is required",
                          pattern: {
                            value: /^[0-9]+$/,
                            message: "Only numbers are allowed",
                          },
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-white placeholder:text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D] ${errors.phoneNumber ? "border border-red-500" : ""}`}
                      />
                      {errors.phoneNumber && (
                        <p className="text-xs font-normal text-red-500">
                          {errors.phoneNumber.message}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col gap-1.5 w-full">
                      <label htmlFor="scope" className="text-sm text-[#FEFEFE]">
                        Select your primary need{" "}
                        <span className="text-[#E42F23]">*</span>
                      </label>

                      <select
                        id="scope"
                        name="scope"
                        {...register("need", {
                          required: "Please select your need",
                        })}
                        className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none bg-[#0A0303] border border-[#262D3D] text-[#D1D1D1] ${errors.need ? "border border-red-500" : ""}`}
                        defaultValue=""
                      >
                        <option value="">Select your need </option>
                        <option>VAPT (Web / Mobile / API / Network)</option>
                        <option>Web Application Penetration Testing</option>
                        <option>Mobile App Penetration Testing</option>
                        <option>Network Penetration Testing</option>
                        <option>API Security Testing</option>
                        <option>Cloud Security Assessment</option>
                        <option>Red Team Assessment</option>
                        <option>IoT Security Testing</option>
                        <option>DevSecOps Services</option>
                        <option>SOC 2 Compliance</option>
                        <option>ISO 27001 Audit</option>
                        <option>DPDP Act Compliance</option>
                        <option>RBI / SEBI / UIDAI Audit</option>
                        <option>PCI DSS Compliance</option>
                        <option>Managed SOC Services</option>
                        <option>Incident Response Services</option>
                        <option>vCISO Services</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 w-full">
                    <label
                      htmlFor="location"
                      className="text-sm text-[#FEFEFE]"
                    >
                      Your Bangalore area / office location{" "}
                      <span className="text-[#E42F23]">*</span>
                    </label>

                    <select
                      id="location"
                      {...register("area", {
                        required: "Please select your Bangalore area",
                      })}
                      defaultValue=""
                      className={`text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none bg-[#0A0303] border text-[#D1D1D1] ${
                        errors.area ? "border-red-500" : "border-[#262D3D]"
                      }`}
                    >
                      <option value="">
                        Your Bangalore area / office location
                      </option>
                      <option>JP Nagar / Bannerghatta Road</option>
                      <option>Koramangala / BTM Layout</option>
                      <option>Electronic City</option>
                      <option>Whitefield / ITPL</option>
                      <option>Outer Ring Road / Marathahalli</option>
                      <option>Hebbal / Manyata Tech Park</option>
                      <option>Indiranagar / UB City</option>
                      <option>MG Road / Lavelle Road</option>
                      <option>Other Bangalore location</option>
                    </select>

                    {errors.area && (
                      <p className="text-xs text-red-500">
                        {errors.area.message}
                      </p>
                    )}
                  </div>
                  <Turnstile
                    ref={turnstileRef}
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                    onSuccess={(token) => setTurnstileToken(token)}
                    onExpire={() => setTurnstileToken("")}
                    onError={() => setTurnstileToken("")}
                  />
                  <div className="flex items-start gap-2 pt-2">
                    <input
                      id="consent"
                      type="checkbox"
                      {...register("consent", {
                        required:
                          "Please accept the Terms of Use and Privacy Policy",
                      })}
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4] ${
                        errors.consent
                          ? "outline outline-1 outline-[#EF5555]"
                          : ""
                      }`}
                    />
                    <div>
                      <label
                        htmlFor="consent"
                        className="text-[10px] leading-[10px] text-[#AEB7C7] sm:text-[11px] 2xl:text-[12px]"
                      >
                        By clicking submit below, you agree to our Terms of Use
                        and Privacy Policy. Additionally, you consent to allow
                        ISECURION Technology & Consulting Pvt. Ltd. to store and
                        process the personal information submitted above to
                        provide you the content requested.
                      </label>
                      {errors.consent && (
                        <p className="mt-1 text-[11px] text-[#EF5555]">
                          {errors.consent.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={`mt-8 flex px-10 py-4 w-full items-center justify-center rounded-[7px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    {loading ? "Submitting..." : "Get Free VAPT Consultation"}{" "}
                    {""}
                    <span className="ml-1.5 text-[18px] leading-none">
                      <Icon icon="mdi:arrow-right" />
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div className="mt-8">
            <h3 className="text-base sm:text-lg font-bold text-[#FFFFFF]">
              What This Comprehensive Guide Covers:
            </h3>
            <ul className="flex flex-col gap-2 mt-2">
              {guideCovers.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-normal leading-relaxed text-[#D1D1D1] sm:text-base"
                >
                  <Icon
                    icon="bi:check-circle-fill"
                    className="mt-1 h-4 w-4 shrink-0 text-[#A3D44A]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-5">
            <span className="text-sm font-medium text-white sm:text-base">
              Serving Kolkata locations:
            </span>

            {kolkataLocations.map((location) => (
              <span
                key={location.name}
                className={`rounded-full border px-5 py-2 text-xs font-semibold sm:text-sm ${
                  location.isHQ
                    ? "border-[#003366] bg-[#003366] text-[#FFCC00]"
                    : "border-[#C7D6F0] bg-[#E8F0FE] text-[#0A3A7A]"
                }`}
              >
                {location.isHQ && <span aria-hidden="true">📍</span>}
                {location.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* stats  */}
      <section className="py-2 border-t border-b border-[#13304F] bg-[#08152899] mt-4">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {statsStrip.map((stat, index) => (
              <AnimatedCard delay={index * 0.15} key={stat.value}>
                <p className={`text-3xl font-medium sm:text-4xl ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="mt-2 max-w-[200px] text-xs font-normal leading-relaxed text-[#B1B2B4] sm:text-sm">
                  {stat.label}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Kolkata Businesses Face a Unique Cybersecurity Challenge in 2026 */}
      <section className="py-14 w-full">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE]">
                Why Kolkata Businesses Face a Unique Cybersecurity Challenge in
                2026
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Kolkata's business landscape is unlike any other Indian city.
                The combination of India's most established banking
                institutions, a booming IT/ITeS corridor in Salt Lake Sector V,
                and a manufacturing and logistics sector undergoing rapid
                digitization creates a cybersecurity challenge that is both
                complex and urgent. Businesses across Dalhousie, BBD Bagh,
                Sector V, Rajarhat and New Town face threats that are growing in
                both sophistication and frequency.
              </p>
            </div>
          </Animation>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-10">
            {kolkataReasons.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="flex flex-col items-center rounded-lg border border-[#DADADA0A] bg-[#060D1B] px-6 py-8 text-center"
              >
                <Icon
                  icon={item.icon}
                  className="mb-4 h-9 w-9 text-[#0D6EFD]"
                />
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg md:text-xl">
                  {item.title}
                </h3>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1] sm:text-base">
                  {item.description.map((part, i) =>
                    part.bold ? (
                      <strong key={i} className="font-bold text-[#D1D1D1]">
                        {part.text}
                      </strong>
                    ) : (
                      <span key={i}>{part.text}</span>
                    ),
                  )}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="rounded-xl border-l-4 p-5 border-[#0FEADB] bg-[#081B2A] mt-8">
              <p className="text-[#D1D1D1]">
                <span className="flex items-center gap-2 mb-2 text-[#0FEADB] ">
                  <Icon icon="ant-design:bulb-filled" />
                  The ISECURION Advantage in Kolkata
                </span>{" "}
                ISECURION has a dedicated office in Arch Square, Sector V, Salt
                Lake City – the heart of Kolkata's technology corridor. Our
                Kolkata-based security engineers are available for on-site
                engagements across Sector V, Dalhousie, BBD Bagh, Rajarhat, New
                Town, Park Street, Howrah and all Kolkata business districts
                without travel overhead. We understand the unique intersection
                of legacy financial infrastructure and modern IT that defines
                Kolkata's cybersecurity challenge.
              </p>
            </div>
          </Animation>
        </div>
      </section>
    </div>
  );
}

export default CyberSecurityVaptServicesKolkata;
