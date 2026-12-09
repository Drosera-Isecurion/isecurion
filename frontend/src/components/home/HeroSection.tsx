"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Layer = {
  id: string;
  group: string;
  name: string;
  services: string[];
  linkLabel: string;
  href: string;
};

// Ordered top (L8) to bottom (L1), matching the stack.
const LAYERS: Layer[] = [
  {
    id: "L8",
    group: "Human layer",
    name: "People, Process & Compliance",
    services: [
      "Phishing Simulation (Drosera)",
      "Security Awareness Training & LMS",
      "vCISO & DPO Services",
      "ISO 27001 & SOC 2 Compliance",
    ],
    linkLabel: "Explore Human Risk Security",
    href: "/services/phishing-simulation",
  },
  {
    id: "L7",
    group: "Application layer",
    name: "Applications, APIs & Code",
    services: [
      "Web application PT",
      "API penetration testing",
      "Mobile application PT",
      "Secure code review",
      "DevSecOps and Secure SDLC enablement",
    ],
    linkLabel: "Explore Application Services",
    href: "/services/web-application-security-assessment",
  },
  {
    id: "L6",
    group: "Presentation layer",
    name: "Data & Privacy",
    services: ["DPDPA", "GDPR", "HIPAA", "Data Localization Audit"],
    linkLabel: "Explore Identity & Privacy",
    href: "/services/dpdp-compliance",
  },
  {
    id: "L5",
    group: "Session Layer",
    name: "Identity, Sessions & Access",
    services: [
      "Session management testing",
      "Active Directory Pentesting",
      "Zero Trust security implementation",
    ],
    linkLabel: "",
    href: "",
  },
  {
    id: "L4",
    group: "Transport Layer",
    name: "Ports, Services & Firewalls",
    services: ["Breach & Attack Simulation", "Firewall & VPN Reviews"],
    linkLabel: "Explore Offensive Security",
    href: "/services/continuous-breach-attack-simulation",
  },
  {
    id: "L3",
    group: "Network Layer",
    name: "Network, Cloud & Infrastructure",
    services: [
      "Network VAPT",
      "Firewall rule and configuration review",
      "Cloud network security review",
    ],
    linkLabel: "Explore Cloud Security",
    href: "/services/cloud-security-assessment",
  },
  {
    id: "L2",
    group: "Data Link Layer",
    name: "Internal Networks",
    services: [
      "Wi-Fi penetration testing",
      "Assumed breach & lateral movement testing",
    ],
    linkLabel: "Explore VAPT Services",
    href: "/services/vulnerability-assessment-penetration-testing",
  },
  {
    id: "L1",
    group: "Physical Layer",
    name: "Physical & Perimeter",
    services: ["IoT Security Testing", "Red Team Assessments"],
    linkLabel: "Explore IoT Security",
    href: "/services/iot-security-testing",
  },
];

const AUTOPLAY_MS = 3200;

// Stack geometry, from a 360 × 514 frame: each slab is 300 × 108
// (96px face + 12px edge) and sits 58px below the one above it.
const FRAME_W = 360;
const FRAME_H = 514;
const SLAB_W = 300;
const SLAB_H = 108;
const SLAB_STEP = 58;

const SLAB_CLIP =
  "polygon(50% 0, 100% 44.4%, 100% 55.6%, 50% 100%, 0 55.6%, 0 44.4%)";

const badges = ["CREST Member", "CERT-In Empanelled", "ISO 27001:2022"];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const autoplay = !paused && !reduceMotion;

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(
      () => setActive((a) => (a + 1) % LAYERS.length),
      AUTOPLAY_MS,
    );
    return () => clearInterval(timer);
  }, [autoplay]);

  const pick = (i: number) => {
    setActive(i);
    setPaused(true);
  };

  const cur = LAYERS[active];

  return (
    <section className="relative isolate w-full overflow-hidden bg-[#070B16] text-white">
      {/* Rotating radial lines, centred behind the stack */}
      <div
        aria-hidden="true"
        className="hero-radar pointer-events-none absolute left-1/2 top-[72%] -z-10 h-[2600px] w-[2600px] rounded-full xl:left-[62%] xl:top-1/2"
        style={{
          marginLeft: -1300,
          marginTop: -1300,
          background:
            "repeating-conic-gradient(from 0deg, rgba(34,211,238,0.20) 0deg 0.18deg, transparent 0.18deg 0.9deg, rgba(148,180,255,0.11) 0.9deg 1.0deg, transparent 1.0deg 2.1deg)",
          WebkitMaskImage:
            "radial-gradient(circle, transparent 0, transparent 200px, #000 440px, rgba(0,0,0,0.55) 900px, transparent 1300px)",
          maskImage:
            "radial-gradient(circle, transparent 0, transparent 200px, #000 440px, rgba(0,0,0,0.55) 900px, transparent 1300px)",
        }}
      />
      {/* Readability scrims + soft glow: left-to-right on desktop, top-to-bottom below xl */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden xl:block"
        style={{
          background:
            "radial-gradient(ellipse 30% 45% at 62% 50%, rgba(34,211,238,0.08), transparent 70%), linear-gradient(90deg, #070B16 0%, rgba(7,11,22,0.85) 30%, rgba(7,11,22,0.1) 50%, rgba(7,11,22,0.1) 85%, rgba(7,11,22,0.6) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 xl:hidden"
        style={{
          background:
            "radial-gradient(ellipse 60% 35% at 50% 72%, rgba(34,211,238,0.08), transparent 70%), linear-gradient(180deg, #070B16 0%, rgba(7,11,22,0.88) 30%, rgba(7,11,22,0.15) 55%, rgba(7,11,22,0.6) 100%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-14 sm:px-10 sm:py-16 xl:max-w-[1400px] xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-10 xl:py-24">
        {/* Copy */}
        <div className="mx-auto flex max-w-[620px] flex-col items-center gap-6 text-center xl:mx-0 xl:items-start xl:text-left">
          <p
            className="animate-hero-reveal flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#22D3EE] sm:text-xs"
            style={{ animationDelay: "100ms" }}
          >
            <span aria-hidden="true" className="h-px w-6 bg-[#22D3EE]/70" />7
            Security Domains + The Human Layer
          </p>

          <h1
            className="animate-hero-reveal font-[Montserrat] text-[36px] font-semibold leading-[1.12] tracking-[-0.02em] text-white sm:text-[46px] sm:leading-[1.1] lg:text-[54px] xl:whitespace-nowrap xl:text-[48px] xl:leading-[1.12] 2xl:text-[56px]"
            style={{ animationDelay: "250ms" }}
          >
            One Security Partner. <br className="hidden xl:block" />
            Protection Across <br className="hidden xl:block" />
            Every Layer.
          </h1>

          <p
            className="mt-3 animate-hero-reveal max-w-[520px] text-base leading-[1.75] text-[#B4BCCB] sm:text-[17px]"
            style={{ animationDelay: "450ms" }}
          >
            From applications and cloud infrastructure to people and security
            operations, ISECURION helps identify vulnerabilities, validate
            controls and strengthen cyber resilience.
          </p>

          <div
            className="mt-3 animate-hero-reveal flex w-full flex-col gap-5 sm:w-auto sm:flex-row"
            style={{ animationDelay: "650ms" }}
          >
            <Link
              href="/company/contact"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#3B6FC4] bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 text-[15px] font-medium text-white shadow-[0_6px_24px_rgba(50,99,177,0.35)] transition-all duration-300 hover:brightness-125"
            >
              Schedule a Consultation
              <Icon
                icon="mdi:arrow-right"
                width={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("services")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="group inline-flex h-12 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#05070D] px-5 text-[15px] font-medium text-white transition-colors duration-300 hover:border-white/35 hover:bg-white/[0.04]"
            >
              Explore services
              <Icon
                icon="mdi:chevron-right"
                width={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </button>
          </div>

          <ul
            className="mt-4 animate-hero-reveal flex flex-wrap justify-center gap-2 xl:justify-start"
            style={{ animationDelay: "850ms" }}
          >
            {badges.map((badge) => (
              <li
                key={badge}
                className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#C7D0DE] sm:text-[11px]"
              >
                {badge}
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive stack + detail card */}
        <div
          className="flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-center xl:gap-12"
          onMouseLeave={() => setPaused(false)}
        >
          {/* Stack */}
          <div
            className="hero-bob relative aspect-[360/514] w-[260px] shrink-0 sm:w-[300px] lg:w-[340px] xl:w-[320px] 2xl:w-[360px]"
            role="group"
            aria-label="Security layers"
          >
            {LAYERS.map((layer, i) => ({ layer, i }))
              .reverse()
              .map(({ layer, i }) => {
                const on = i === active;
                return (
                  <motion.div
                    key={layer.id}
                    className="absolute"
                    style={{
                      left: `${((FRAME_W - SLAB_W) / 2 / FRAME_W) * 100}%`,
                      top: `${((i * SLAB_STEP) / FRAME_H) * 100}%`,
                      width: `${(SLAB_W / FRAME_W) * 100}%`,
                      height: `${(SLAB_H / FRAME_H) * 100}%`,
                    }}
                    initial={reduceMotion ? false : { opacity: 0, y: -28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.45 + (LAYERS.length - 1 - i) * 0.08,
                    }}
                  >
                    <button
                      type="button"
                      aria-label={`${layer.id} ${layer.name}`}
                      aria-pressed={on}
                      onMouseEnter={() => pick(i)}
                      onFocus={() => pick(i)}
                      onClick={() => pick(i)}
                      className="block h-full w-full cursor-pointer border-0 bg-transparent p-0 outline-none transition-[transform,filter] duration-[400ms] ease-out focus-visible:brightness-125"
                      style={{
                        clipPath: SLAB_CLIP,
                        transform: on
                          ? "translate(8%, -4%)"
                          : "translate(0, 0)",
                        filter: on
                          ? "drop-shadow(0 0 22px rgba(34,211,238,0.45))"
                          : "none",
                      }}
                    >
                      <svg
                        viewBox="0 0 300 108"
                        className="h-full w-full"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient
                            id={`slab-on-${layer.id}`}
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="0.6"
                          >
                            <stop offset="0" stopColor="#1FE0CF" />
                            <stop offset="0.55" stopColor="#12A3A8" />
                            <stop offset="1" stopColor="#0B3D4E" />
                          </linearGradient>
                          <linearGradient
                            id={`slab-off-${layer.id}`}
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="1"
                          >
                            <stop offset="0" stopColor="#1B2742" />
                            <stop offset="1" stopColor="#111A2E" />
                          </linearGradient>
                        </defs>
                        {/* Face */}
                        <polygon
                          points="150,0 300,48 150,96 0,48"
                          fill={`url(#slab-off-${layer.id})`}
                        />
                        <polygon
                          points="150,0 300,48 150,96 0,48"
                          fill={`url(#slab-on-${layer.id})`}
                          className="transition-opacity duration-[400ms]"
                          style={{ opacity: on ? 1 : 0 }}
                        />
                        <polygon
                          points="150,0 300,48 150,96 0,48"
                          fill="none"
                          stroke={on ? "#5EEAD4" : "rgba(34,211,238,0.45)"}
                          strokeWidth="1"
                          className="transition-[stroke] duration-[400ms]"
                        />
                        {/* Edges */}
                        <polygon
                          points="0,48 150,96 150,108 0,60"
                          fill={on ? "#0B4B55" : "#0B1324"}
                          stroke="rgba(34,211,238,0.25)"
                          strokeWidth="0.6"
                          className="transition-[fill] duration-[400ms]"
                        />
                        <polygon
                          points="150,96 300,48 300,60 150,108"
                          fill={on ? "#0D5A66" : "#0E1830"}
                          stroke="rgba(34,211,238,0.25)"
                          strokeWidth="0.6"
                          className="transition-[fill] duration-[400ms]"
                        />
                      </svg>
                    </button>
                  </motion.div>
                );
              })}
          </div>

          {/* Detail card */}
          <div
            className="animate-hero-reveal w-full max-w-[340px] md:mt-2 md:w-[300px] xl:w-[290px] 2xl:w-[310px]"
            style={{ animationDelay: "900ms" }}
            aria-live={paused ? "polite" : "off"}
            onFocus={() => setPaused(true)}
          >
            <div className="relative min-h-[300px] overflow-hidden rounded-xl border border-white/10 bg-[#0B1120]/80 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:p-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={cur.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="flex flex-col"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#22D3EE]">
                    {cur.id} · {cur.group}
                  </p>
                  <h2 className="mt-2.5 font-[Inter] text-xl font-semibold leading-[1.3] text-white sm:text-[22px]">
                    {cur.name}
                  </h2>
                  <div className="my-4 h-px bg-white/10" />
                  <ul className="flex flex-col gap-3">
                    {cur.services.map((service, idx) => (
                      <motion.li
                        key={service}
                        initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.25,
                          delay: 0.05 + idx * 0.05,
                        }}
                        className="flex items-start gap-2 text-[13px] leading-[1.4] text-[#C3CBD8]"
                      >
                        <Icon
                          icon="mdi:chevron-right"
                          width={16}
                          className="mt-px shrink-0 text-[#8A94A6]"
                        />
                        <span>{service}</span>
                      </motion.li>
                    ))}
                  </ul>
                  {cur.linkLabel && cur.href && (
                    <Link
                      href={cur.href}
                      className="group mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#22D3EE] transition-colors hover:text-[#67E8F9]"
                    >
                      {cur.linkLabel}
                      <Icon
                        icon="mdi:arrow-right"
                        width={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
