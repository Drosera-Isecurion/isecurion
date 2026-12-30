"use client";
import React, { useState } from "react";
import Image from "next/image";
import isecurion_logo from "../../assets/home/isecurion_logo.png";
import { Icon } from "@iconify/react";
import lock from "../../assets/home/lock.png";
import Link from "next/link";
// import { usePathname } from "next/navigation";
const locations = [
  {
    name: "Bangalore",
    address:
      "37, Judicial Layout 2nd Phase, Kanakapura Main Rd, Thalaghattaapura,Bengaluru - 560109, Karnataka",
  },
  {
    name: "Kolkata",
    address:
      "Arch Square, 8th Floor, Unit No. 809, Tower 1, Salt Lake City, Sector-V, Kolkata - 700091, West Bengal",
  },
  {
    name: "Ahmedabad",
    address:
      "GF-001 Mauryansh Elanza, Shyamal Cross Road, Nr. Parekh Hospital, Satelite, Ahmedabad - 380015, Gujarat",
  },
  {
    name: "Noida",
    address:
      "5006, 5th Floor, Nukleus Tower, Plot No. 29, Sector 142, Noida - 201305, Uttar Pradesh",
  },
  {
    name: "Mumbai",
    address:
      "Millennial POD, A-203, A Wing, Boomerang, Chandivali farm road, Andheri East, Maharashtra - 400072",
  },
  {
    name: "United States",
    address:
      "1014 N Plum Grove Road, Schaumburg, IL 60173, United States of America",
  },
];

const contactCards = [
  {
    icon: "lucide-extended:briefcase-business-filled",
    label: "For business related queries:",
    email: "info@isecurion.com",
    phone: "+918861201570",
    displayPhone: "+91 88612 01570",
  },
  {
    icon: "uix-solid:business-audit",
    label: "For job related queries:",
    email: "careers@isecurion.com",
    phone: "+919632447172",
    displayPhone: "+91 96324 47172",
  },
];

function Footer() {
  // const pathname = usePathname();

  // const isCareersPage =
  //   pathname === "/careers" || pathname.startsWith("/careers/");

  // const phoneNumber = isCareersPage ? "+919632447172" : "+918861201570";
  // const emailAddress = isCareersPage
  //   ? "careers@isecurion.com"
  //   : "info@isecurion.com";

  // const displayNumber = isCareersPage ? "+91 96324 47172" : "+91 88612 01570";
  const [activeLocation, setActiveLocation] = useState("Bangalore");

  return (
    <footer className="relative overflow-hidden bg-[#000000]">
      {/* MAIN FOOTER CONTAINER */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        {/* FOOTER CONTENT */}
        <div className="mt-4 flex flex-col gap-10 lg:flex-row lg:gap-8">
          {/* LEFT - LOGO */}
          <div className="w-full lg:w-[27%]">
            <Link href="/">
              <Image
                src={isecurion_logo}
                alt="Isecurion"
                className="h-[80px] w-[280px]"
              />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#9AA4BA]">
              Building cyber resilience through VAPT, cybersecurity services,
              intelligent platforms and continuous validation. CERT-In
              empanelled. CREST Member.
            </p>

            <h4 className="mt-8 text-sm font-medium text-white">
              CONNECT WITH US
            </h4>

            <div className="mt-3 flex gap-3">
              <Link href="https://www.facebook.com/isecurion" target="_blank">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF2D] text-white hover:bg-white hover:text-[black]">
                  <Icon icon="iconoir:facebook" width={18} />
                </div>
              </Link>

              <Link href="https://twitter.com/isecurion" target="_blank">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF2D] text-white hover:bg-white hover:text-[black]">
                  <Icon icon="line-md:twitter" width={18} />
                </div>
              </Link>

              <Link
                href="https://www.linkedin.com/company/isecurion"
                target="_blank"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF2D] text-white hover:bg-white hover:text-[black]">
                  <Icon icon="ri:linkedin-line" width={18} />
                </div>
              </Link>
            </div>
          </div>

          {/* CENTER - LINKS + CONTACT */}
          <div className="w-full lg:w-[43%]">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {/* Company */}
              <div>
                <h4 className="mb-5 text-sm text-white">Company</h4>

                <ul className="space-y-3 text-sm text-[#BFBFBF]">
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/company/about">About</Link>
                  </li>
                  {/* <li className="cursor-pointer hover:text-[#0F66EA] hover:underline"><Link href="/company/industries">Industries</Link></li> */}
                  {/* <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/company/case-studies">Case Studies</Link>
                  </li> */}
                  {/* <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/company/careers">Careers</Link>
                  </li> */}
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/company/contact">Contact</Link>
                  </li>
                </ul>
              </div>

              {/* Capabilities */}
              <div>
                <h4 className="mb-5 text-sm text-white">Capabilities</h4>

                <ul className="space-y-3 text-sm text-[#BFBFBF]">
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/services/vulnerability-assessment-penetration-testing">
                      VAPT & Penetration Testing
                    </Link>
                  </li>
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/services/cloud-security-assessment">
                      Cloud Security Assessment
                    </Link>
                  </li>
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/services/soc-2-compliance">
                      SOC 2 Compliance
                    </Link>
                  </li>
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/services/dpdp-compliance">
                      DPDP Act Compliance
                    </Link>
                  </li>
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/services/vciso">VCISO Services</Link>
                  </li>
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/services/phishing-simulation">
                      Phishing Simulation
                    </Link>
                  </li>
                  {/* <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/services/vciso">Incident Response & DFIR</Link>
                  </li>
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/services/vciso">Market SOC (MSOC)</Link>
                  </li>
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="/services/vciso">Dark Web Monitoring</Link>
                  </li> */}
                </ul>
              </div>

              {/* Platforms */}
              <div>
                <h4 className="mb-5 text-sm text-white">Platforms</h4>

                <ul className="space-y-3 text-sm text-[#BFBFBF] ">
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="https://vulnytics.isecurion.com/">
                      Vulnytics
                    </Link>
                  </li>
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="https://drosera.ai/">Drosera Phishing</Link>
                  </li>
                  <li className="cursor-pointer hover:text-[#0F66EA] hover:underline">
                    <Link href="https://lms.drosera.ai/">LMS</Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* CONTACT CARDS */}
            <div className="@container mt-10 flex w-full flex-col gap-4">
              {contactCards.map((card) => (
                <div
                  key={card.email}
                  className="flex w-full items-center gap-4 rounded-lg bg-[#1E2433] p-4 @[28rem]:px-5 @[28rem]:py-4"
                >
                  {/* Icon */}
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white">
                    <Icon icon={card.icon} className="text-[#0F66EA]" width={24} />
                  </span>

                  {/* Text */}
                  <div className="min-w-0">
                    <p className="text-sm sm:text-[15px] text-white">{card.label}</p>

                    <div className="mt-1.5 flex flex-col gap-1 @[28rem]:flex-row @[28rem]:items-center @[28rem]:gap-3">
                      <Link
                        href={`mailto:${card.email}`}
                        className="text-[14px] sm:text-[15px] font-semibold text-[#0F66EA] [overflow-wrap:anywhere] hover:underline"
                      >
                        {card.email}
                      </Link>

                      {/* Divider: only when email and phone sit on one line */}
                      <span className="hidden h-4.5 w-0.5 bg-[#0F66EA] @[28rem]:block" />

                      <Link
                        href={`tel:${card.phone}`}
                        className="whitespace-nowrap text-[14px] sm:text-[15px] font-semibold text-[#0F66EA] hover:underline"
                      >
                        {card.displayPhone}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT - GLOBAL PRESENCE */}
          <div className="w-full lg:flex-1">
            <h4 className="mb-5 text-sm text-white">Global Presence</h4>

            <div className="space-y-3 text-sm text-[#BFBFBF]">
              {locations.map((location) => {
                const isActive = activeLocation === location.name;

                return (
                  <div key={location.name}>
                    {/* Location Button */}
                    <button
                      type="button"
                      onClick={() => setActiveLocation(location.name)}
                      className="flex w-full cursor-pointer items-center gap-3 text-left"
                    >
                      <Icon
                        icon="dashicons:arrow-right"
                        className="shrink-0 text-[#0F66EA] transition-transform duration-300"
                        width={20}
                      />

                      <span
                        className={`transition-colors duration-300 ${isActive ? "text-white" : "text-[#BFBFBF]"
                          }`}
                      >
                        {location.name}
                        {location.name === "Bangalore" && " (HQ)"}
                      </span>
                    </button>

                    {/* Address Dropdown */}
                    <div
                      className={`grid transition-all duration-500 ease-in-out ${isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                        }`}
                    >
                      <div className="overflow-hidden">
                        <p className="ml-5 pt-2 leading-5 text-[#BFBFBF] max-w-[250px]">
                          {location.address}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* LOCK IMAGE (Positioned at Screen End) */}
      <Image
        src={lock}
        alt="Lock Background"
        className="pointer-events-none absolute -bottom-10 -right-40 z-0 hidden h-[350px] w-[380px] lg:block"
      />

      {/* COPYRIGHT BAR */}
      <div className="relative z-10 bg-[#262D3D]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-2.5 text-[13px] text-white sm:flex-row sm:items-center sm:justify-between sm:px-10">
          {/* Left - Copyright */}
          <div className="flex flex-wrap items-center gap-3">
            <p>
              Copyright ©2026{" "}
              <Link
                href="/"
                className="hover:text-[#0F66EA] hover:underline uppercase"
              >
                Isecurion
              </Link>
            </p>
            <span className="hidden text-[#D1D1D1] sm:block">|</span>
            <p>All Rights Reserved</p>
          </div>

          {/* Right - Policies */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/privacy-policy"
              className="underline underline-offset-2 hover:text-[#0F66EA]"
            >
              Privacy &amp; Policy
            </Link>
            <span className="text-[#D1D1D1]">|</span>
            <Link
              href="/disclaimer"
              className="underline underline-offset-2 hover:text-[#0F66EA]"
            >
              Disclaimer
            </Link>
            <span className="text-[#D1D1D1]">|</span>
            <Link
              href="/terms-of-use"
              className="underline underline-offset-2 hover:text-[#0F66EA]"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
