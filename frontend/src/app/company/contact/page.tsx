"use client";
import React, { useRef, useState } from "react";
import { Icon } from "@iconify/react";
import LocationMap from "../../../components/ui/LocationMap";
import leftBackground from "../../../assets/contact/left_background.png";
import contactBg from "../../../assets/contact/Section.svg";
import {
  AnimatedCard,
  Animation,
  LeftAnimation,
  RightAnimation,
} from "../../../components/ui/Animation";
import { contactForm } from "../../../services/api/contact";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useFormRedirect } from "../../../lib/formRedirect";

interface ContactFormData {
  fullname: string;
  company: string;
  email: string;
  phonenumber: string;
  message: string;
  service: string;
  turnstileToken: string;
  consent: boolean;
}
const enquiredata = [
  {
    id: 1,
    title: "Sales Enquiries",
    description: "Looking for cybersecurity services?",
    link: "Speak with our consultants",
    icon: "flowbite:outgoing-call-outline",
  },
  {
    id: 2,
    title: "Technical Support",
    description: "Need help with an existing service?",
    link: "Submit support ticket",
    icon: "icons8:support",
  },
  {
    id: 3,
    title: "Partnerships",
    description: "Interested in becoming a partner?",
    link: "Partner with us",
    icon: "stash:people-group-light",
  },
  {
    id: 4,
    title: "Careers",
    description: "Want to work at ISECURION?",
    link: "View open positions",
    icon: "hugeicons:job-link",
  },
];

const locations = [
  {
    id: 1,
    city: "Bangalore",
    area: "37, Judicial Layout 2nd Phase, Kanakapura Main Rd, Thalaghattaapura,Bengaluru - 560109, Karnataka",
    icon: "material-symbols:star-rounded",
  },
  {
    id: 2,
    city: "Ahmedabad",
    area: "GF-001, Mauryansh Elanza, Shyamal Cross Road,Ahmedabad, Gujarat 380015, India",
    icon: "basil:location-solid",
  },
  {
    id: 3,
    city: "Noida",
    area: "S006, 5th floor, Plot 29, Sector 142,Noida, Uttar Pradesh 201305, India ",
    icon: "basil:location-solid",
  },
  {
    id: 4,
    city: "Kolkata",
    area: "Arch Square, 8th floor, Unit No 809,Kolkata, West Bengal 700091, India",
    icon: "basil:location-solid",
  },
  {
    id: 4,
    city: "Mumbai ",
    area: "Millennial POD, A-203, A Wing, Boomerang, Chandivali Farm Road, Andheri East, Maharashtra 400072",
    icon: "basil:location-solid",
  },
  {
    id: 5,
    city: "USA",
    area: "1014 N Plum Grove Rd, Schaumburg, IL 60173, United States",
    icon: "basil:location-solid",
  },
];

const contactDots = [
  { left: "7%", top: "8%" },
  { left: "14%", top: "2%" },
  { left: "16%", top: "5%" },
  { left: "21%", top: "4%" },
  { left: "25%", top: "8%" },
  { left: "36%", top: "2%" },
  { left: "43%", top: "9%" },
  { left: "51%", top: "16%" },
  { left: "58%", top: "36%" },
  { left: "10%", top: "42%" },
  { left: "18%", top: "52%" },
  { left: "22%", top: "15%" },
  { left: "31%", top: "7%" },
  { left: "44%", top: "3%" },
  { left: "30%", top: "5%" },
];

const services: Record<string, string[]> = {
  "Application Security": [
    "Web Application Security",
    "Mobile Application Security",
    "Secure Code Review",
  ],
  "Cloud & Infrastructure": [
    "Vulnerability Assessment & Penetration Testing (VAPT)",
    "Cloud Security Assessment",
  ],
  "Digital Platforms": [
    "Crypto Currency Exchange Pentest",
    "Smart Contract Security Audit",
  ],
  "Connected & Industrial": [
    "Iot Security Testing",
    "Industrial Control System Security Assessment",
  ],
  "Offensive Security": [
    "Breach Attack Simulation",
    "Phishing Simulation",
    "Red Team Assessment",
    "AI-Augmented Red Team",
  ],
  "Security Operations": [
    "Managed Security Services(MSSP)",
    "In-House SOC Service",
    "Hybrid SOC Service",
  ],
  "Security Governance": ["vCISO Services", "ISO 27001", "SOC 2 Compliance"],
  "Regulatory & Industry": [
    "DORA Compliance",
    "CICRA Audit Services",
    "BSE/NSE Audit Services ",
  ],
  "Privacy & Data Protection": ["DPO Services", "GDPR", "DPDP Compliance"],
  "Identity & Trust": [
    "Aadhaar/UIDAI Audit",
    "IRDA Information Security Audit",
    "RBI Information Security Audit",
  ],
};

function Contact() {
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedService, setSelectedService] = useState("");

  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const { success, failure } = useFormRedirect();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormData>({ mode: "onChange" });

  // this is the api calling
  const submit = async (data: ContactFormData) => {
    setLoading(true);
    try {
      if (!turnstileToken) {
        toast.error("Please complete CAPTCHA verification");
        return;
      }
      const response = await contactForm({ ...data, turnstileToken });
      if (response.status === 200) {
        success();
        reset();
        setTurnstileToken("");
        setSelectedService("");
        setSelectedCategory("");
        setIsServiceOpen(false);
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
    <div className="min-h-screen bg-gradient-to-b from-[#131331] to-[#0C2023]">
      <link
        rel="preload"
        as="image"
        href={contactBg.src}
        fetchPriority="high"
      />
      <section
        className="relative mx-auto max-w-7xl bg-cover bg-center bg-repeat py-15"
        style={{ backgroundImage: `url(${contactBg.src})` }}
      >
        <div className="absolute inset-0 bg-linear-to-b from-[#131331]/10 to-[#0C2023]/10" />

        {/* Small decorative dots */}
        <div className="hidden lg:block pointer-events-none absolute inset-0 z-[1]">
          {contactDots.map((dot, index) => (
            <span
              key={index}
              className="absolute h-[4px] w-[4px] rounded-full bg-[#A7A9B5]/55"
              style={{
                left: dot.left,
                top: dot.top,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 ">
          <div className="flex flex-col lg:flex-row gap-15">
            {/* left section  */}
            <div className="flex-1 space-y-4">
              <div className="space-y-4 flex flex-col  items-center lg:items-start">
                <div
                  className="w-fit px-4 py-1 rounded-4xl bg-[#161B2F] opacity-0 animate-hero-reveal"
                  style={{ animationDelay: "150ms" }}
                >
                  <p className="text-sm sm:text-base font-semibold flex items-center gap-2 sectionheading text-[#B4CAFD] ">
                    <span>
                      <Icon
                        icon="material-symbols:contact-support-rounded"
                        className="text-[#0F66EA] w-[25px] h-[25px]"
                      />
                    </span>
                    {""}
                    CONTACT US
                  </p>
                </div>
                <h1
                  className="text-white text-center lg:text-left opacity-0 animate-hero-reveal"
                  style={{ animationDelay: "300ms" }}
                >
                  We'd love to hear <br /> from you
                </h1>
                <p
                  className="text-base sm:text-[18px] font-normal text-center lg:text-left  text-[#D1D1D1] max-w-[424px] leading-[31px] opacity-0 animate-hero-reveal"
                  style={{ animationDelay: "450ms" }}
                >
                  Have a question, feedback, or need help? Our team is here to
                  assist you. Whether you're a current customer or just
                  exploring ISECURION, we're happy to help.
                </p>
              </div>

              <div
                className="gap-5 mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 opacity-0 animate-hero-reveal"
                style={{ animationDelay: "600ms" }}
              >

                {/* BUSINESS QUERIES */}
                <div className="flex items-center gap-4 rounded-lg bg-[#0F66EA29] p-5">
                  <div className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full bg-[#002A69]">
                    <Icon
                      icon="solar:call-medicine-bold"
                      className="h-[21px] w-[21px] text-white"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white">
                      For business related queries:
                    </p>

                    <div className="mt-2 space-y-1">
                      <a
                        href="mailto:info@isecurion.com"
                        className="block text-[15px] font-semibold text-[#4D94FF] [overflow-wrap:anywhere] hover:underline"
                      >
                        info@isecurion.com
                      </a>
                      <a
                        href="tel:+918861201570"
                        className="block text-[15px] font-semibold text-[#4D94FF] hover:underline"
                      >
                        +91 88612 01570
                      </a>
                    </div>

                    <p className="mt-1.5 text-xs font-medium text-[#9AA4BA]">
                      Mon-Fri, 10:00 AM - 7:00 PM
                    </p>
                  </div>
                </div>

                {/* JOB QUERIES */}
                <div className="flex items-center gap-4 rounded-lg bg-[#0F66EA29] p-5">
                  <div className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full bg-[#002A69]">
                    <Icon
                      icon="material-symbols:mail-shield-rounded"
                      className="h-[21px] w-[21px] text-white"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white">
                      For job related queries:
                    </p>

                    <div className="mt-2 space-y-1">
                      <a
                        href="mailto:info@isecurion.com"
                        className="block text-[15px] font-semibold text-[#4D94FF] [overflow-wrap:anywhere] hover:underline"
                      >
                        careers@isecurion.com
                      </a>
                      <a
                        href="tel:+919632447172"
                        className="block text-[15px] font-semibold text-[#4D94FF] hover:underline"
                      >
                        +91 96324 47172
                      </a>
                    </div>

                    <p className="mt-1.5 text-xs font-medium text-[#9AA4BA]">
                      Mon-Fri, 10:00 AM - 7:00 PM
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-5 rounded-lg bg-[#0F66EA29]">
                  <div className="w-[45px] h-[45px] shrink-0 rounded-full flex items-center justify-center bg-[#002A69]">
                    <Icon
                      icon="vaadin:office"
                      className="w-[21px] h-[21px] text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-white">
                      Head Office
                    </p>
                    <p className="text-sm font-medium text-[#D1D1D1] max-w-[355px]">
                      37, Judicial Layout 2nd Phase, Kanakapura Main Rd,
                      Thalaghattaapura,Bengaluru - 560109, Karnataka
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* right section form  */}
            <div className="flex-1  rounded-[23px] p-4 sm:p-7 bg-[#000C1C]">
              <form className="space-y-5" onSubmit={handleSubmit(submit)}>
                <div className="flex flex-col md:flex-row w-full   gap-5">
                  <div className="w-full flex flex-col gap-2">
                    <label
                      htmlFor=""
                      className="text-sm font-medium text-white"
                    >
                      Full Name <span className="text-[#E42F23]">*</span>{" "}
                    </label>
                    <input
                      type="text"
                      className="text-sm font-normal px-4 py-3 w-full rounded-[10px] outline-none border-[1.14px] border-[#262D3D] text-[#D1D1D1]"
                      placeholder="First name"
                      {...register("fullname", {
                        required: "Full name is required",
                        pattern: {
                          value: /^[A-Za-z\s]+$/,
                          message: "Invalid  name",
                        },
                      })}
                    />
                    {errors.fullname && (
                      <p className="text-sm font-normal text-red-500">
                        {errors.fullname.message}
                      </p>
                    )}
                  </div>
                  <div className="w-full flex flex-col gap-2">
                    <label
                      htmlFor=""
                      className="text-sm font-medium text-white"
                    >
                      Company Name{" "}
                      <span className="text-[#E42F23]">*</span>{" "}
                    </label>
                    <input
                      type="text"
                      className={`text-sm font-normal px-4 py-3 w-full rounded-[10px] outline-none border-[1.14px] border-[#262D3D] text-[#D1D1D1]`}
                      placeholder="Company name"
                      {...register("company", {
                        required: "Company is required",
                        pattern: {
                          value: /^[a-zA-Z0-9\s&.,'-]+$/,
                          message: "Please enter a valid company name",
                        },
                      })}
                    />
                    {errors.company && (
                      <p className="text-sm font-normal text-red-500">
                        {errors.company.message}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-col md:flex-row w-full   gap-5">
                  <div className="w-full flex flex-col gap-2">
                    <label className="text-sm font-medium text-white">
                      Email <span className="text-[#E42F23]">*</span>{" "}
                    </label>
                    <input
                      type="email"
                      className="text-sm font-normal px-4 py-3 w-full rounded-[10px] outline-none border-[1.14px] border-[#262D3D] text-[#D1D1D1]"
                      placeholder="youremail@gmail.com"
                      {...register("email", { required: "Email is required" })}
                    />
                    {errors.email && (
                      <p className="text-sm font-normal text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  <div className="w-full flex flex-col gap-2">
                    <label
                      htmlFor=""
                      className="text-sm font-medium text-white"
                    >
                      Phone Number{" "}
                      <span className="text-[#E42F23]">*</span>{" "}
                    </label>
                    <input
                      type="tel"
                      className="text-sm font-normal px-4 py-3 w-full rounded-[10px] outline-none border-[1.14px] border-[#262D3D] text-[#D1D1D1]"
                      placeholder="+91 987-654-321"
                      {...register("phonenumber", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^\+?[0-9]+$/,
                          message: "Invalid phone number",
                        },
                      })}
                    />
                    {errors.phonenumber && (
                      <p className="text-sm font-normal text-red-500">
                        {errors.phonenumber.message}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label className="text-sm font-medium text-white">
                    Service Interested In{" "}
                    <span className="text-[#E42F23]">*</span>
                  </label>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => {
                        setIsServiceOpen(!isServiceOpen);
                        setSelectedCategory("");
                      }}
                      className={`flex h-11 w-full items-center justify-between rounded-md border border-[#262D3D]  bg-transparent px-3 text-left text-sm text-white`}
                    >
                      <span
                        className={
                          selectedService ? "text-white" : "text-gray-400"
                        }
                      >
                        {selectedService || "Select a service"}
                      </span>

                      <Icon
                        icon="mdi:chevron-down"
                        className={`text-xl transition-transform ${isServiceOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                    <input
                      type="hidden"
                      {...register("service", {
                        required: "Please select a service",
                      })}
                    />

                    {isServiceOpen && (
                      <div className="absolute left-0 top-full z-50 mt-1  w-full overflow-y-auto rounded-md border border-[#262D3D] bg-[#000C1C] p-2 shadow-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {Object.entries(services).map(([category, items]) => (
                          <div key={category}>
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedCategory(
                                  selectedCategory === category ? "" : category,
                                )
                              }
                              className="flex w-full items-center justify-between py-2 text-left text-sm text-white"
                            >
                              <span>{category}</span>
                              <Icon
                                icon="mdi:chevron-down"
                                className={`transition-transform ${selectedCategory === category
                                  ? "rotate-180"
                                  : ""
                                  }`}
                              />
                            </button>

                            {selectedCategory === category && (
                              <div className="max-h-[150px] overflow-y-auto space-y-1 pl-3 pb-2">
                                {items.map((service) => (
                                  <button
                                    key={service}
                                    type="button"
                                    onClick={() => {
                                      setSelectedService(service);
                                      setValue("service", service, {
                                        shouldValidate: true,
                                        shouldDirty: true,
                                        shouldTouch: true,
                                      });
                                      setIsServiceOpen(false);
                                      setSelectedCategory("");
                                    }}
                                    className={`block w-full rounded px-3 py-1 text-left text-sm cursor-pointer ${selectedService === service
                                      ? "bg-blue-600 text-white"
                                      : "text-gray-300 hover:bg-white/10"
                                      }`}
                                  >
                                    {service}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {errors.service && (
                    <p className="text-sm font-normal text-red-500">
                      {errors.service.message}
                    </p>
                  )}
                </div>
                <div className="flex">
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor=""
                      className="text-sm font-medium text-white"
                    >
                      How Can We Help?{" "}
                    </label>
                    <textarea
                      rows={3}
                      className="text-sm font-normal px-4 py-2.5 w-full rounded-[10px] outline-none border-[1.14px] border-[#262D3D] text-[#D1D1D1]"
                      placeholder="Leave us a message..."
                      {...register("message", {
                        validate: (value) =>
                          !/[<>]/.test(value) || "Invalid input",
                      })}
                    />
                    {errors.message && (
                      <p className="text-sm font-normal text-red-500">
                        {errors.message.message}
                      </p>
                    )}
                  </div>
                </div>
                <div className="max-w-[300px] overflow-hidden flex flex-col gap-2">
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
                {errors.consent && (
                  <p className="text-sm font-normal text-red-500">
                    {errors.consent.message}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className={`flex w-full items-center justify-center gap-2 rounded-[10px] border-[2px] border-[#3263B1] bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] py-3 text-base font-semibold text-white ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                >
                  <span>{loading ? "Sending..." : "Send Message"}</span>

                  <Icon
                    icon="at-icons:arrow-right"
                    className="h-[15px] w-[15px]"
                  />
                </button>
              </form>
            </div>
          </div>

          {/* contact cards  */}
          {/* <Animation>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 mt-10">
              {enquiredata.map((item, index) => (
                <AnimatedCard
                  key={index}
                  delay={index * 0.15}
                  className="flex flex-col justify-between space-y-5 p-5 rounded-[12px] bg-[#0F234A]"
                >
                  <div className="flex items-center justify-center w-[47px] h-[47px] rounded-[10px] bg-[#002A69]">
                    <Icon
                      icon={item.icon}
                      className=" text-[#0F66EA]"
                      width={24}
                      height={24}
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-[15px] font-medium text-[#D1D1D1] max-w-[200px] mt-2">
                      {item.description}
                    </p>
                  </div>
                  <button className="text-[15px] font-medium cursor-pointer flex items-center gap-2 text-white mt-6">
                    {item.link}{" "}
                    <span>
                      <Icon icon="at-icons:arrow-right" />
                    </span>
                  </button>
                </AnimatedCard>
              ))}
            </div>
          </Animation> */}
        </div>
      </section>

      <section className=" bg-[#070D1A]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 flex items-stretch gap-10 flex-col lg:flex-row overflow-hidden">
          <div className="flex-1">
            <LeftAnimation>
              <div className=" rounded-[10px] p-7 bg-[#151F4A] relative overflow-hidden">
                <div
                  className="relative z-10 bg-no-repeat bg-right"
                  style={{ backgroundImage: `url(${leftBackground.src})` }}
                >
                  <h2 className="text-white text-lg sm:text-2xl">
                    Global Presence
                  </h2>

                  <p className="text-base font-medium text-[#EBEBEB] mt-2 max-w-[350px]">
                    Headquartered in Bangalore, serving clients across India and
                    worldwide.
                  </p>

                  <div className="bg-[#CCCCCC12] mt-6 p-10 rounded-2xl relative z-20 bg-no-repeat">
                    <div className="space-y-5">
                      {locations.map((item, index) => (
                        <div key={index}>
                          {/* MOBILE */}
                          <div className="sm:hidden">
                            {/* Icon + City */}
                            <div className="flex items-center gap-4">
                              <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#7D70F0]">
                                <Icon
                                  icon={item.icon}
                                  className="text-[18px] text-white"
                                />
                              </div>

                              <h4 className="text-base font-medium text-white">
                                {item.city}
                              </h4>
                            </div>

                            {/* Address below icon + city */}
                            <p className="mt-1 text-sm font-medium leading-5 text-[#B9C2D5]">
                              {item.area}
                            </p>
                          </div>

                          {/* DESKTOP */}
                          <div className="hidden sm:flex gap-5">
                            <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#7D70F0]">
                              <Icon
                                icon={item.icon}
                                className="text-[18px] text-white"
                              />
                            </div>

                            <div className="min-w-0 flex-1 space-y-1">
                              <h4 className="text-base font-medium text-white">
                                {item.city}
                              </h4>

                              <p className="text-sm font-medium text-[#B9C2D5] mt-2">
                                {item.area}
                              </p>
                            </div>
                          </div>

                          {/* Divider */}
                          {index !== locations.length - 1 && (
                            <hr className="my-4 border-t border-[#9AA4BA26]" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </LeftAnimation>
          </div>

          <div className="flex-1">
            <RightAnimation>
              <LocationMap />
            </RightAnimation>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
