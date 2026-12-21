"use client";

import { Icon } from "@iconify/react";
import { Animation, AnimatedCard } from "../ui/Animation";

const experienceCards = [
  {
    icon: "mdi:briefcase-outline",
    title: "Work on Real Challenges",
    description:
      "Take on security problems that go beyond theory. Contribute to assessments, security initiatives and solutions that address real-world risks.",
    cardClass: "bg-linear-to-br from-[#8B7CF6] to-[#7C6CF0] text-white",
    iconWrapClass: "bg-[#111111] text-white",
    descClass: "text-[#181E29]",
  },
  {
    icon: "akar-icons:book",
    title: "Keep Learning",
    description:
      "Explore evolving technologies, tools and techniques in a field where learning is part of the work.",
    cardClass: "bg-white text-[#111111]",
    iconWrapClass: "bg-[#E8F5F8] text-[#111111]",
    descClass: "text-[#181E29]",
  },
  {
    icon: "akar-icons:people-group",
    title: "Collaborate & Share",
    description:
      "Work alongside people across security disciplines, exchange knowledge and approach challenges through different perspectives.",
    cardClass: "bg-white text-[#111111]",
    iconWrapClass: "bg-[#E8F5F8] text-[#111111]",
    descClass: "text-[#181E29]",
  },
  {
    icon: "fluent:arrow-expand-16-filled",
    title: "Grow With Your Expertise",
    description:
      "Build your skills, deepen your technical understanding and discover new directions within cybersecurity.",
    cardClass: "bg-linear-to-br from-[#A64DF5] to-[#9B3FF0] text-white",
    iconWrapClass: "bg-[#111111] text-white",
    descClass: "text-[#181E29]",
  },
];

export default function ExperienceSection() {
  return (
    <section className="w-full bg-linear-to-b from-[#181E29] to-[#000000] py-12 sm:py-16 lg:py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 sm:px-10 lg:flex-row lg:items-start lg:justify-between lg:gap-10 xl:gap-14">
        {/* left content */}
       
        <div className="w-full lg:max-w-[440px] lg:pt-2 xl:max-w-[520px]">
          
          <p className="sectionheading text-sm font-semibold tracking-[0.08em] text-[#0FEADB] sm:text-base">
            THE ISECURION EXPERIENCE
          </p>
        
          <h2 className="mt-3 text-[#FFFFFF]">
            Grow your expertise.
            <br />
            Make your work count.
          </h2>
          
          <p className="mt-5 text-[15px] leading-[26px] text-[#D9D9D9] sm:text-base sm:leading-[28px]">
            Cybersecurity is a field that never stands still. At ISECURION,
            your journey can take you across technologies, security domains
            and challenges that push you to keep evolving.
          </p>
          
        </div>
       

        {/* cards */}
        <Animation className="w-full lg:max-w-[620px]">
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {experienceCards.map((card, i) => (
            <div
              key={card.title}
              className={`flex flex-col rounded-xl p-5 shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-1 sm:min-h-[220px] sm:px-6 sm:py-10 lg:min-h-[240px] lg:px-5 lg:py-8 xl:px-6 xl:py-10 ${card.cardClass}`}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-md ${card.iconWrapClass}`}
              >
                <Icon icon={card.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-[15px] font-semibold sm:text-base">
                {card.title}
              </h3>
              <p
                className={`mt-2 text-[13px] leading-[21px] sm:text-sm sm:leading-[22px] lg:max-w-[220px] ${card.descClass}`}
              >
                {card.description}
              </p>
            </div>
          ))}
        </div>
        </Animation>
      </div>
    </section>
  );
}
