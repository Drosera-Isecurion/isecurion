"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const NAV_HEIGHT = 65; // sticky navbar height (h-[65px] in Navbar.tsx)

// where the pinned stage actually sticks (navbar + centring offset)
const stickTop = (el: HTMLElement) =>
  parseFloat(getComputedStyle(el).top) || NAV_HEIGHT;
const PINNED_QUERY =
  "(min-width:800px) and (min-height:540px) and (prefers-reduced-motion:no-preference)";

type Slide = {
  key: "s1" | "s2";
  eyebrow: string;
  line1: string[];
  line2: string[];
  description: string;
  items: [string, string][];
  closing: string;
  cta?: { label: string; href: string };
};

const SLIDES: Slide[] = [
  {
    key: "s1",
    eyebrow: "The threat",
    line1: ["Attackers", "now", "have"],
    line2: ["AI", "on", "their", "side."],
    description:
      "Artificial intelligence is transforming cyberattacks, making them faster to execute, easier to scale and harder to detect.",
    items: [
      [
        "Automated reconnaissance",
        "Exposed assets and attack paths discovered at scale.",
      ],
      [
        "Intelligent phishing",
        "Personalized campaigns, impersonation and deepfakes.",
      ],
      [
        "Accelerated exploitation",
        "Faster vulnerability discovery and exploit research.",
      ],
      ["Adaptive attacks", "Techniques adjusted as defenses respond."],
      ["AI system exploitation", "LLMs, AI agents and APIs targeted directly."],
    ],
    closing:
      "The result? A rapidly evolving threat landscape where traditional security approaches alone may not be enough.",
  },
  {
    key: "s2",
    eyebrow: "The response",
    line1: ["AI", "on", "their", "side."],
    line2: ["Intelligence", "on", "ours."],
    description:
      "ISECURION combines AI-augmented security with expert-led offensive and defensive operations to anticipate, challenge and counter evolving threats.",
    items: [
      [
        "AI-powered reconnaissance",
        "Map exposed assets and attack surfaces before attackers do.",
      ],
      [
        "Human risk testing",
        "Test and train your people against realistic phishing.",
      ],
      [
        "Autonomous red teaming",
        "AI agents simulate adversary techniques and automate testing.",
      ],
      [
        "Intelligent attack-path discovery",
        "See how weaknesses and misconfigurations connect.",
      ],
      [
        "AI security testing",
        "Assess LLMs, AI agents and integrations against emerging attack vectors.",
      ],
    ],
    closing:
      "We don’t just respond to AI-powered threats. We continuously evolve our security approach to stay ahead of them.",
    cta: { label: "Talk to our team", href: "/company/contact" },
  },
];

const cx = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(" ");

// per-slide accent colours (red = threat, cyan = response)
const ACCENTS: Record<Slide["key"], React.CSSProperties> = {
  s1: {
    "--ac": "#FFB4A8",
    "--acr": "255, 107, 107",
    "--g1": "#FF6B6B",
    "--g2": "#F5B452",
  } as React.CSSProperties,
  s2: {
    "--ac": "#8CF0FF",
    "--acr": "34, 211, 238",
    "--g1": "#22D3EE",
    "--g2": "#4F8CFF",
  } as React.CSSProperties,
};

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[#22d3ee] focus-visible:outline-offset-[3px]";

// enter/leave classes for blocks inside a slide: [on, off] (written out in full so Tailwind can see them)
const REVEAL = {
  eyebrow: [
    "pin:opacity-100 pin:[transform:none] pin:[transition:opacity_0.6s_0.05s,transform_0.6s_0.05s]",
    "pin:opacity-0 pin:[transform:translateY(10px)] pin:[transition:opacity_0.6s,transform_0.6s]",
  ],
  desc: [
    "pin:opacity-100 pin:[transform:none] pin:[transition:opacity_0.7s_0.5s,transform_0.7s_0.5s]",
    "pin:opacity-0 pin:[transform:translateY(14px)] pin:[transition:opacity_0.7s,transform_0.7s]",
  ],
  end: [
    "pin:opacity-100 pin:[transform:none] pin:[transition:opacity_0.7s_1.5s,transform_0.7s_1.5s]",
    "pin:opacity-0 pin:[transform:translateY(14px)] pin:[transition:opacity_0.7s,transform_0.7s]",
  ],
} as const;

// shared look of both orbs
const ORB =
  "relative [grid-area:1/1] aspect-square rounded-full w-[min(80vmin,820px)] pin:w-[var(--orb)] [transform:scale(calc(0.92_+_var(--p,0)*0.14))_rotate(calc(var(--p,0)*70deg))] before:absolute before:inset-[5%] before:rounded-full before:mix-blend-screen before:animate-ai-spin motion-reduce:before:animate-none after:absolute after:inset-0 after:rounded-full after:bg-[radial-gradient(circle,#050912E5_0%,#050912A8_50%,#05091222_76%)]";

// shared look of both rings
const RING =
  "absolute left-1/2 top-1/2 aspect-square rounded-full border motion-reduce:animate-none after:absolute after:-top-[4px] after:left-1/2 after:w-2 after:h-2 after:-ml-[4px] after:rounded-full after:bg-[#22D3EE2E] after:shadow-[0_0_14px_#22d3ee]";

export default function AiStorySection() {
  const secRef = useRef<HTMLElement>(null);
  const innRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false); // true once mounted (JS running)
  const [pinned, setPinned] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sec = secRef.current;
    const inn = innRef.current;
    if (!sec || !inn) return;

    setLive(true);
    const mq = window.matchMedia(PINNED_QUERY);
    let tick = false;
    let cur = -1;

    const upd = () => {
      tick = false;
      if (!mq.matches) {
        sec.style.setProperty("--p", "0");
        setPinned(false);
        cur = -1;
        return;
      }
      setPinned(true);
      const r = sec.getBoundingClientRect();
      const rg = r.height - inn.offsetHeight;
      const p =
        rg > 0 ? Math.min(1, Math.max(0, (stickTop(inn) - r.top) / rg)) : 0;
      const n = p < 0.45 ? 0 : 1;
      sec.style.setProperty("--p", p.toFixed(3));
      if (n !== cur) {
        cur = n;
        setStep(n);
      }
    };

    const req = () => {
      if (!tick) {
        tick = true;
        requestAnimationFrame(upd);
      }
    };

    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    mq.addEventListener("change", req);
    upd();

    return () => {
      window.removeEventListener("scroll", req);
      window.removeEventListener("resize", req);
      mq.removeEventListener("change", req);
    };
  }, []);

  const goTo = (i: number) => {
    const sec = secRef.current;
    const inn = innRef.current;
    if (!sec || !inn) return;
    const t = sec.getBoundingClientRect().top + window.scrollY;
    const rg = sec.offsetHeight - inn.offsetHeight;
    window.scrollTo({
      top: t - stickTop(inn) + rg * (i ? 0.75 : 0.1),
      behavior: "smooth",
    });
  };

  const threat = live && step === 0; // red theme for orb + rings while pinned on slide 1

  return (
    <section
      ref={secRef}
      id="aistory"
      data-step={step}
      aria-label="How AI changes security"
      className={cx(
        spaceGrotesk.variable,
        "[--nav:65px] ",
        "relative bg-[#070b14]  text-[#e8edf7]  text-[17px] leading-[1.6] font-normal antialiased",
        live && "pin:h-[300vh]",
      )}
    >
      <div
        ref={innRef}
        className={cx(
          "relative overflow-hidden py-[72px] stack:py-4",
          "[background:radial-gradient(ellipse_at_15%_85%,rgba(34,211,238,0.1),transparent_50%),radial-gradient(ellipse_at_88%_25%,rgba(60,90,255,0.13),transparent_50%),#070b14]",
          "before:absolute before:inset-0 before:pointer-events-none before:[background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] before:[background-size:64px_64px] before:[-webkit-mask:radial-gradient(circle_at_50%_50%,#000,transparent_70%)] before:[mask:radial-gradient(circle_at_50%_50%,#000,transparent_70%)]",
          live &&
            "pin:sticky pin:top-[var(--nav)] pin:h-[calc(100vh_-_var(--nav))] pin:p-0 pin:[--stage:min(680px,calc(100vh_-_var(--nav)_-_64px))] pin:[--ring:min(94vw,calc(var(--stage)*0.94))] pin:[--orb:min(74vw,calc(var(--stage)*0.74))] pin-short:[--ring:min(98vw,calc(100vh_-_var(--nav)_-_48px))] pin-short:[--orb:calc(var(--ring)*0.9)] pin:[--gap:calc((100vh_-_var(--nav)_-_var(--stage))/2)]",
        )}
      >
        {/* orb + rings */}
        <div
          className="absolute inset-0 grid place-items-center pointer-events-none stack:hidden"
          aria-hidden="true"
        >
          <i
            className={cx(
              RING,
              "w-[min(98vmin,1020px)] pin:w-[var(--ring)] border-[rgba(34,211,238,0.18)] animate-ai-orbit",
              threat &&
                "pin:border-[rgba(255,107,107,0.24)] pin:after:bg-[#FF6B6B3D] pin:after:shadow-[0_0_14px_#ff6b6b]",
            )}
          />
          {/* <i
            className={cx(
              RING,
              "w-[min(66vmin,690px)] pin:w-[min(78vw,calc(var(--stage,680px)*0.78))] border-[rgba(34,211,238,0.12)] animate-ai-orbit-rev",
              threat &&
                "pin:border-[rgba(255,107,107,0.24)] pin:after:bg-[#ff6b6b] pin:after:shadow-[0_0_14px_#ff6b6b]",
            )}
          /> */}
          {/* cyan orb (response) */}
          <div
            className={cx(
              ORB,
              "[background:conic-gradient(from_0deg,#0a2748,#0f5f73,#16408a,#0a2748_55%,#0f5560,#0a2748)] shadow-[inset_0_0_120px_rgba(34,211,238,0.35),inset_0_0_18px_rgba(255,255,255,0.14),0_0_160px_rgba(34,211,238,0.12)]",
              "before:[background:radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.2),transparent_35%),radial-gradient(circle_at_72%_76%,rgba(34,211,238,0.3),transparent_45%)]",
              live && "pin:[transition:opacity_0.8s]",
              threat && "pin:opacity-0",
            )}
          />
          {/* red orb (threat) */}
          <div
            className={cx(
              ORB,
              "hidden [background:conic-gradient(from_0deg,#2a0b14,#7a1d2e,#4a1030,#2a0b14_55%,#6b1a2a,#2a0b14)] shadow-[inset_0_0_120px_rgba(255,107,107,0.32),inset_0_0_18px_rgba(255,255,255,0.12),0_0_160px_rgba(255,107,107,0.12)]",
              "before:[background:radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.18),transparent_35%),radial-gradient(circle_at_72%_76%,rgba(255,107,107,0.32),transparent_45%)]",
              live && "pin:block pin:[transition:opacity_0.8s]",
              live && (threat ? "pin:opacity-100" : "pin:opacity-0"),
            )}
          />
        </div>

        {/* 01 | 02 counter */}
        <div
          className={cx(
            "hidden absolute z-[3] top-[22px] pin:top-[calc(50%_-_var(--ring)/2_+_24px)] pin-short:top-[calc(50%_-_var(--ring)/2_+_10px)] left-1/2 -translate-x-1/2 items-center gap-4 pin:gap-[10px] text-[#7f8ca4]",
            live && "pin:flex",
          )}
        >
          {[0, 1].map((i) => (
            <React.Fragment key={i}>
              {i === 1 && (
                <i className="block w-px xl:h-[20px] 2xl:h-[30px] bg-[#FFFFFF59]" />
              )}
              <button
                type="button"
                aria-label={`Slide ${i + 1}`}
                className={cx(
                  "bg-transparent border-0 cursor-pointer  font-medium text-[15px] pin:text-[13px] leading-normal py-[6px] px-[4px] pin:py-[4px] [transition:color_0.3s]",
                  FOCUS,
                  step === i ? "text-white" : "text-inherit",
                )}
                onClick={() => goTo(i)}
              >
                0{i + 1}
              </button>
            </React.Fragment>
          ))}
        </div>

        {SLIDES.map((slide, idx) => {
          const on = step === idx;
          const past = idx < step;
          let wi = 0;
          const words = (list: string[], gradient: boolean) =>
            list.map((w) => {
              const i = wi++;
              return (
                <span
                  key={i}
                  className="inline-block overflow-hidden align-top pb-[0.1em] mr-[0.2em]"
                >
                  <span
                    style={{ "--i": i } as React.CSSProperties}
                    className={cx(
                      "inline-block",
                      gradient &&
                        "bg-[linear-gradient(90deg,var(--g1),var(--ac)_45%,var(--g2))] [background-size:200%_100%] bg-clip-text text-transparent animate-ai-sh motion-reduce:animate-none",
                      live &&
                        "pin:[transition:transform_0.9s_cubic-bezier(0.2,0.8,0.2,1)_calc(var(--i)*70ms_+_150ms)]",
                      live &&
                        (on
                          ? "pin:[transform:none]"
                          : "pin:[transform:translateY(110%)]"),
                    )}
                  >
                    {w}
                  </span>
                </span>
              );
            });

          // fade/slide-in for a block; delay only when entering (as in the original)
          const reveal = (k: keyof typeof REVEAL) =>
            live && REVEAL[k][on ? 0 : 1];

          return (
            <div
              key={slide.key}
              style={ACCENTS[slide.key]}
              aria-hidden={pinned ? !on : undefined}
              className={cx(
                "relative z-[2] grid justify-items-center text-center gap-[clamp(12px,2.4vh,22px)] py-[48px] px-[clamp(20px,5vw,72px)]",
                // stacked: own glow per slide + divider
                "stack:py-[48px] stack:px-[clamp(20px,5vw,48px)] stack:gap-4 stack:before:absolute stack:before:inset-0 stack:before:-z-[1] stack:before:pointer-events-none stack:before:bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(var(--acr),0.16),transparent_70%)]",
                idx === 1 && "stack:border-t stack:border-[#1b2740]",
                // pinned: slides overlap inside the 680px stage
                live &&
                  "pin:absolute pin:inset-x-0 pin:bottom-auto pin:top-[var(--gap,0px)] pin:h-[var(--stage,680px)] pin:[align-content:safe_center] pin:py-[calc(var(--stage)/2_-_var(--ring)/2_+_68px)] pin:px-[clamp(24px,4vw,64px)] pin:gap-[14px] pin-short:gap-[10px] pin:[transition:opacity_0.7s,transform_0.8s_cubic-bezier(0.2,0.8,0.2,1)]",
                live &&
                  (on
                    ? "pin:opacity-100 pin:[transform:none] pin:pointer-events-auto"
                    : cx(
                        "pin:opacity-0 pin:pointer-events-none",
                        past
                          ? "pin:[transform:translateY(-40px)]"
                          : "pin:[transform:translateY(40px)]",
                      )),
              )}
            >
              {/* eyebrow pill */}
              <span
                className={cx(
                  "inline-flex items-center gap-[10px] pin:gap-2 rounded-full border [border-color:rgba(var(--acr),0.4)] [background:rgba(var(--acr),0.08)] py-[6px] px-4 pin:py-1 pin:px-3 text-[14px] pin:text-[10px] text-[#E8EEF8]",
                  reveal("eyebrow"),
                )}
              >
                <i className="block w-2 h-2 pin:w-[6px] pin:h-[6px] rounded-full bg-[color:var(--ac)] animate-ai-pu motion-reduce:animate-none" />
                {slide.eyebrow}
              </span>

              <h2
                aria-label={`${slide.line1.join(" ")} ${slide.line2.join(" ")}`}
                className="m-0 max-w-none pin-short:text-[38px] pin-short:leading-[38px]"
              >
                <span className="block">{words(slide.line1, false)}</span>
                <span className="block">{words(slide.line2, true)}</span>
              </h2>

              <p
                className={cx(
                  "m-0 max-w-[40em] sectionDescription text-[#D1D1D1] pin-short:text-[15px] pin-short:leading-[23px]",
                  reveal("desc"),
                )}
              >
                {slide.description}
              </p>

              {/* five-step pipeline */}

              <div
                className={cx(
                  "relative grid grid-cols-2 max-[620px]:grid-cols-1 pin:grid-cols-5 gap-y-[28px] gap-x-[clamp(14px,2vw,28px)] w-[min(1180px,100%)] text-left",
                  "pin:pt-[26px] pin:gap-y-4 pin:gap-x-[clamp(14px,1.8vw,28px)]",
                  "pin:before:absolute pin:before:top-[9px] pin:before:inset-x-0 pin:before:h-px pin:before:bg-[rgba(255,255,255,0.16)]",
                  "pin:after:absolute pin:after:top-[9px] pin:after:inset-x-0 pin:after:h-px pin:after:origin-left pin:after:[transition:transform_1.8s_cubic-bezier(0.4,0,0.2,1)_0.6s]",
                  idx === 0
                    ? "pin:after:bg-[#FF6B6B]"
                    : "pin:after:bg-[#22D3EE]",
                  live && on
                    ? "pin:after:[transform:scaleX(1)]"
                    : "pin:after:[transform:scaleX(0)]",
                  "stack:gap-y-5 stack:gap-x-6 stack:mt-2",
                )}
              >
                {slide.items.map(([title, text], k) => (
                  <div
                    key={title}
                    style={
                      { "--d": `${k * 160 + 600}ms` } as React.CSSProperties
                    }
                    className={cx(
                      "pin:relative stack:border-l-2 stack:pl-[14px]",
                      idx === 0
                        ? "stack:border-[#FF6B6B]/45 pin:before:border-[#FF6B6B]"
                        : "stack:border-[#22D3EE]/45 pin:before:border-[#22D3EE]",
                      "pin:before:absolute pin:before:-top-[21px] pin:before:left-0 pin:before:w-[9px] pin:before:h-[9px] pin:before:rounded-full pin:before:bg-[#050912] pin:before:border-2",
                      live &&
                        "pin:[transition:opacity_0.7s_var(--d),transform_0.7s_var(--d)] pin:before:[transition:transform_0.5s_var(--d)]",
                      live &&
                        (on
                          ? "pin:opacity-100 pin:[transform:none] pin:before:[transform:scale(1)]"
                          : "pin:opacity-0 pin:[transform:translateY(14px)] pin:before:[transform:scale(0)]"),
                    )}
                  >
                    <span
                      className={cx(
                        "block font-semibold text-[14px] pin:text-[12px] mb-[6px]",
                        idx === 0 ? "text-[#FF6B6B]" : "text-[#22D3EE]",
                      )}
                    >
                      {k + 1}
                    </span>
                    <h3 className="block text-base sm:text-lg pin-short:text-[14px] font-bold text-white leading-[1.25]">
                      {title}
                    </h3>
                    <span className="block mt-2 pin-short:mt-1 text-sm pin-short:text-[12px] pin-short:leading-[19px] font-normal text-[#D1D1D1]">
                      {text}
                    </span>
                  </div>
                ))}
              </div>

              {/* closing line + CTA */}
              <div
                className={cx(
                  "w-[min(1180px,100%)] flex justify-between items-center gap-6 text-left border-t border-[rgba(255,255,255,0.12)] pt-[clamp(12px,2.4vh,22px)] pin:pt-[14px] max-[700px]:flex-col max-[700px]:items-start",
                  reveal("end"),
                )}
              >
                <p className="m-0 max-w-[44em] text-base sm:text-[17px] pin-short:text-[14px] font-normal leading-[1.5] text-[#D1D1D1]">
                  {slide.closing}
                </p>
                {slide.cta && (
                  <Link
                    href={slide.cta.href}
                    className={cx(
                      "inline-flex flex-none rounded-lg border-2 border-[#325e97] text-white no-underline font-semibold text-[16px] pin:text-[14px] py-[15px] px-[26px] pin:py-[11px] pin:px-[22px] bg-gradient-to-r from-[#3D73BA] to-[#1a3a66]",
                      FOCUS,
                    )}
                  >
                    {slide.cta.label}
                  </Link>
                )}
              </div>
            </div>
          );
        })}

        {/* <div
          aria-hidden="true"
          className={cx(
            "hidden absolute z-[3] left-1/2 -translate-x-1/2 bottom-0 w-[2px] h-[calc(28px_+_var(--p,0)*36px)] bg-white opacity-80",
            live && "pin:block",
          )}
        /> */}
      </div>
    </section>
  );
}
