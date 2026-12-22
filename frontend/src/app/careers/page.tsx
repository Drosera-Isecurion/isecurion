import Image from "next/image";
import Link from "next/link";
import dots from "../../assets/casestudies/Hero.svg";
import heroRightImage from "../../assets/careers/heroRightImage.png";
import mumbai from "../../assets/careers/mumbai.png";
import bangalore from "../../assets/careers/bangalore.png";
import kolkata from "../../assets/careers/kolkata.png";
import ahmedabad from "../../assets/careers/ahemadabad.png";
import delhi from "../../assets/careers/delhi.png";
import { Icon } from "@iconify/react";
import ExperienceSection from "../../components/careers/ExperienceSection";
import OpenRolesSection from "../../components/careers/OpenRolesSection";
import HiringProcessSection from "../../components/careers/HiringProcessSection";
import { AnimatedCard, Animation } from "../../components/ui/Animation";
import isecurionofficeimage from "../../assets/careers/isecurionoffice.png";

const stats = [
  { value: "15+", label: "Years of Experience" },
  { value: "10+", label: "Countries Served" },
  { value: "150+", label: "Enterprise Customers" },
];

const locations = [
  { city: "Mumbai", meta: "7 Open Roles", image: mumbai },
  { city: "Bangalore", meta: "Headquarter", image: bangalore },
  { city: "Kolkata", meta: "1 Open Role", image: kolkata },
  { city: "Ahmedabad", meta: "1 Open Role", image: ahmedabad },
  { city: "Delhi", meta: "1 Open Role", image: delhi },
];

function Careers() {
  return (
    <div className="bg-[#060D1B]">
      {/* hero section  */}
      <section className="relative isolate w-full overflow-hidden bg-[#060D1B] pt-12 pb-4 sm:pt-14 lg:py-0">
        {/* radial gradient glows (from design: #007BC2 10%, #002869 10%, #002767 60%) */}
        <div
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            backgroundImage: [
              "radial-gradient(ellipse 45% 55% at 20% 0%, rgba(0,123,194,0.10) 0%, rgba(0,123,194,0) 100%)",
              "radial-gradient(ellipse 50% 60% at 75% 50%, rgba(0,40,105,0.10) 0%, rgba(0,40,105,0) 100%)",
              "radial-gradient(ellipse 55% 45% at 50% 100%, rgba(0,39,103,0.60) 0%, rgba(0,39,103,0) 100%)",
            ].join(", "),
          }}
        />
        {/* dotted background */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-100"
          style={{
            backgroundImage: `url(${dots.src})`,
            backgroundRepeat: "repeat",
            backgroundSize: "1280px auto",
            backgroundPosition: "center top",
          }}
        />

        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 sm:px-10 md:py-10 lg:py-5 lg:flex-row lg:gap-10 xl:gap-0">
          {/* left content */}
          <div className="relative z-10 w-full text-center lg:text-left lg:flex-1">
            <Animation>
              <p className="sectionheading text-sm font-semibold tracking-wide text-[#0FEADB] sm:text-base">
                CAREERS AT ISECURION
              </p>
            </Animation>
            <Animation>
              <h1 className="mt-3 text-[#FFFFFF] sm:mt-4">
                Be Part of What Secures{" "}
                <span className="block text-[#0FEADB]">Tomorrow.</span>
              </h1>
            </Animation>
            <Animation>
              <p className="mt-5 lg:max-w-[520px] text-base leading-[28px] text-[#D9D9D9] sm:mt-6 sm:text-[17px] sm:leading-[30px]">
                Work on real security challenges, explore emerging threats, and
                help organisations build stronger cyber resilience.
              </p>
            </Animation>
            <Animation>
              <Link
                href="#open-roles"
                className="mt-8 inline-flex items-center gap-2 rounded-lg border border-[#3B6FC4]/60 bg-gradient-to-b from-[#3A6CC0] to-[#244C91] px-6 py-3.5 text-base font-medium text-white shadow-[0_8px_30px_rgba(41,85,157,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(41,85,157,0.6)] sm:mt-12"
              >
                View open roles{" "}
                <span>
                  <Icon icon="akar-icons:arrow-right"></Icon>
                </span>
              </Link>
            </Animation>

            <div className="mt-10 lg:max-w-[520px] border-t border-white/10 pt-6 sm:mt-10 sm:pt-7">
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                {stats.map((stat, i) => (
                  <AnimatedCard delay={i * 0.15} key={stat.label}>
                    <p className="text-xl font-semibold text-[#0FEADB] sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-[18px] text-[#D9D9D9] sm:text-sm sm:leading-[20px]">
                      {stat.label}
                    </p>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </div>

          {/* right image */}
          <div className="flex w-full justify-center py-6 sm:py-8 lg:w-1/2 lg:shrink-0 lg:justify-end lg:py-[55px] xl:w-[602px]">
            <div className="relative aspect-[601/499] w-full max-w-[602px] overflow-hidden rounded-[20px] border border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.75),0_0_40px_rgba(15,102,234,0.12)]">
              <Image
                src={isecurionofficeimage}
                alt="ISECURION office"
                fill
                priority
                sizes="(min-width: 1280px) 602px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              {/* tint + vignette layer */}
              <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#060D1B]/25 via-transparent to-[#060D1B]/35" />
              <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(6,13,27,0.55)]" />

              {/* one global team badge */}
              <Animation className="absolute left-3 top-3 sm:left-4 sm:top-4">
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#1E2533]/70 px-3 py-1.5 backdrop-blur-md sm:px-3.5 sm:py-2">
                  <span className="h-2 w-2 rounded-full bg-[#0F66EA] shadow-[0_0_8px_#0F66EA]" />
                  <span className="text-[9px] font-semibold tracking-[0.12em] text-white sm:text-[11px]">
                    ONE GLOBAL TEAM
                  </span>
                </div>
              </Animation>

              {/* global reach card */}
              {/* bottom-right on mobile so it can't collide with the badge; top-right from sm up */}
              <Animation className="absolute bottom-3 right-3 sm:bottom-auto sm:right-5 sm:top-6">
                <div className="rounded-xl border border-white/10 bg-[#2A323C]/70 px-3 py-2.5 backdrop-blur-md sm:px-4 sm:py-3.5">
                  <p className="text-[8px] font-medium tracking-[0.14em] text-[#B8C0CC] sm:text-[10px]">
                    GLOBAL REACH
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white sm:mt-2 sm:text-xl">
                    200+ cities
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[9px] text-[#D9D9D9] sm:mt-2 sm:text-[11px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#15B3A4]" />
                    Also Serving Globally
                  </p>
                </div>
              </Animation>
            </div>
          </div>
        </div>
      </section>

      {/* why join us  */}
      <section className="w-full bg-[#00000040] py-12 sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-row gap-5 px-6 sm:gap-8 sm:px-10">
          <div className="w-[3px] shrink-0 rounded-full bg-linear-to-b from-[#29559D] to-[#15B3A4]"></div>
          <Animation>
            <div className="space-y-4 py-1">
              <p className="sectionheading flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#0FEADB] sm:text-sm">
                <span className="inline-flex h-[1.5px] w-[28px] bg-[#15B3A4]"></span>
                WHY JOIN US
              </p>
              <p className="max-w-3xl text-base font-semibold leading-[26px] text-[#FFFFFF] sm:text-lg sm:leading-[30px]">
                Security demands curiosity, precision and the courage to think
                differently.{" "}
                <span className="text-[#0F66EA]">
                  We want people who question, explore and turn expertise into
                  impact.
                </span>
              </p>
              <p className="max-w-4xl text-[15px] font-normal leading-[26px] text-[#D9D9D9] sm:text-base sm:leading-[28px]">
                At ISECURION, you'll work on real security challenges, learn
                alongside experienced professionals and contribute to work that
                helps organisations stay resilient.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      {/* our locations */}
      {/* <section className="w-full bg-linear-to-b from-[#040A16] via-[#060D1B] to-[#0B1322] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="rounded-[20px] bg-linear-to-b from-[#FFFFFF] via-[#9EA3AC] to-[#070E1C] px-5 pb-10 pt-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:rounded-[24px] sm:px-8 sm:pt-10 lg:pb-12 lg:pt-[52px] xl:px-[50px]">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
              <Animation>
                <div>
                  <p className="sectionheading text-sm font-medium tracking-[0.12em] text-[#0F66EA] sm:text-base">
                    OUR LOCATIONS
                  </p>
                  <h2 className="mt-2 font-bold! text-[#000000] sm:mt-3">
                    Find your nearest team
                  </h2>
                </div>
              </Animation>
              <p className="max-w-[460px] text-[15px] leading-[26px] text-[#090B21] sm:text-base sm:leading-[28px] md:pb-1">
                Explore our offices, meet the teams and see the roles open in
                each location.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 md:grid-cols-3 lg:mt-11 lg:grid-cols-5">
              {locations.map((loc, i) => (
                <AnimatedCard
                  delay={i * 0.15}
                  key={loc.city}
                  className=" md:last:col-span-1"
                >
                  <Link
                    key={loc.city}
                    href=""
                    className={`group relative block overflow-hidden rounded-xl shadow-[0_12px_30px_rgba(0,0,0,0.35)] ${
                      i === locations.length - 1
                        ? "aspect-[233/236]"
                        : "aspect-[233/236]"
                    }`}
                  >
                    <Image
                      src={loc.image}
                      alt={`ISECURION ${loc.city}`}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 backdrop-blur-[2px] [mask-image:linear-gradient(to_top,black_40%,transparent)]" />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#060D1B]/85 via-[#060D1B]/20 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-5 lg:p-3.5 xl:p-5">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-white sm:text-base lg:text-[15px] xl:text-base">
                          {loc.city}
                        </p>
                        <p className="mt-1 text-[9px] uppercase tracking-[0.1em] text-[#FFFFFF9E] sm:text-[10px]">
                          {loc.meta}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF17] text-white backdrop-blur transition-colors duration-300 group-hover:bg-[#0F66EA] sm:h-10 sm:w-10 lg:h-8 lg:w-8 xl:h-10 xl:w-10">
                        <Icon icon="akar-icons:arrow-right"></Icon>
                      </span>
                    </div>
                  </Link>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* the isecurion experience */}
      {/* <ExperienceSection /> */}

      {/* open roles */}
      <div id="openRoles">
        <OpenRolesSection />
      </div>

      {/* hiring process */}
      <HiringProcessSection />
      <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-t-[42px] pt-10">
            <div className="relative z-10 space-y-5">
              <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                Ready to Build Your Future with ISECURION?
              </h3>

              <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                We are always looking for passionate individuals who are eager
                to innovate, learn, and make a difference in the cybersecurity
                industry.
              </p>

              <div className="flex flex-col gap-4 py-3 sm:flex-row">
                <Link href="#open-roles">
                  <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                    Explore Open Positions
                    <span>
                      <Icon icon="ep:right" width={20} />{" "}
                    </span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Careers;
