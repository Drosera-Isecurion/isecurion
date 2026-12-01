"use client";
import React, { useRef, useState } from "react";
import { Icon } from "@iconify/react";
import WordReveal, {
    Animation,
    AnimatedCard,
    LeftAnimation,
    GradientIcon,
    RightAnimation,
} from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import IRDIA_CTA from "../../../components/sections/IRDIA_CTA";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { irda } from "../../../services/api/contact";
import Link from "next/link";
import { motion } from "framer-motion";

interface ContactFormData {
    email: string;
    companyName: string,
    phone: string;
    city: string,
    entitytype: string;
    turnstileToken: string;
}

const objectives = [
    {
        icon: "hugeicons:legal-01",
        title: "Mandatory Regulatory Requirement",
        description:
            "Assess your security posture against applicable SEBI requirements.",
    },
    {
        icon: "at-icons:line-graph",
        title: "Protect Market Integrity",
        description:
            "Trading platforms, clearing systems, & demat accounts handle sensitive financial data demanding the highest security standards.",
    },
    {
        icon: "akar-icons:people-group",
        title: "Investor Confidence",
        description:
            "Strengthen controls around sensitive financial and personal information.",
    },
    {
        icon: "ci:triangle-warning",
        title: "Identify Vulnerabilities Before SEBI Does",
        description:
            "Identify vulnerabilities and improve detection and response capabilities.",
    },
    {
        icon: "ic:round-loop",
        title: "Operational Resilience",
        description:
            "CSCRF requirements for DR, BCP, and incident response ensure markets keep running even during cyber incidents.",
    },
];

function page() {

    const [turnstileToken, setTurnstileToken] = useState("");
    const [loading, setLoading] = useState(false);
    const turnstileRef = useRef<TurnstileInstance>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>();

    const submit = async (data: ContactFormData) => {
        setLoading(true);
        try {
            if (!turnstileToken) {
                toast.error("Please complete CAPTCHA verification.");
                return;
            }
            const response = await irda({ ...data, turnstileToken });
            if (response.status === 200) {
                toast.success(response.message);
                reset();
                setTurnstileToken("");
                turnstileRef.current?.reset();
            } else {
                toast.error(response.message);
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Something went wrong. Please try again.",
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <section className="relative isolate overflow-hidden bg-black py-10 sm:py-12 lg:py-[55px]">
                <div className="relative z-10 mx-auto w-full max-w-7xl mx-auto px-6 sm:px-10">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-5 xl:gap-8">
                        <Animation>
                            <div className="flex flex-col justify-center lg:py-2 text-center md:text-left">
                                {/* Eyebrow */}
                                <p className="text-[13px] sm:text-base font-semibold uppercase leading-7 text-[#0F66EA] text-center lg:text-left ">
                                    SEBI CSCRF AUDIT
                                </p>

                                {/* Heading */}
                                <h1 className="mt-5 lg:max-w-[450px] font-semibold leading-[1.4] tracking-[-0.02em] text-white text-center lg:text-left animate-hero-reveal" style={{ animationDelay: "600ms" }}>
                                    SEBI CSCRF Cybersecurity Audit Services
                                </h1>

                                {/* Description */}
                                <p className="mt-4 lg:max-w-[500px] text-[15px] leading-[1.8] text-[#D9D9D9] sm:text-[16px] text-center lg:text-left animate-hero-reveal" style={{ animationDelay: "850ms" }}>
                                    ISECURION combines CERT-In empanelled
                                    expertise with hands-on cybersecurity
                                    capabilities to help SEBI-regulated entities assess controls,
                                    address security gaps and strengthen audit readiness.
                                </p>

                                <ul className="mt-8 grid grid-cols gap-y-4">
                                    {[
                                        "CERT-In Empanelled",
                                        "SEBI Sector Expertise",
                                        "SEBI Submission-Ready",
                                        "Pan-India Coverage",
                                    ].map((item, index) => (
                                        <motion.li
                                            key={item}
                                            initial={{ opacity: 0, y: 18 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true, amount: 0.3 }}
                                            transition={{
                                                duration: 1.6,
                                                delay: index * 0.25,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}

                                            className="flex items-center justify-center lg:justify-start gap-3 text-sm sm:text-base font-normal tracking-[0.04em] leading-4.5 text-[#D1D1D1]"
                                        >
                                            <span className="mt-[5px] h-[6px] w-[6px] shrink-0 bg-[#0F66EA]" />
                                            <span>{item}</span>
                                        </motion.li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <div className="flex gap-5 mt-10 text-center lg:text-left">
                                    <Link href="/company/contact">
                                        <button
                                            type="button"
                                            className="inline-flex h-[45px] items-center justify-center rounded-lg bg-white px-5 text-[13px] font-semibold text-[#31435C] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f3f3f3]"
                                        >
                                            Request a CSCRF Audit{""}
                                            <span className="ml-1.5 text-[17px] leading-none text-[#31435C]">
                                                <Icon icon="mdi:arrow-right"></Icon>
                                            </span>
                                        </button>
                                    </Link>
                                    <Link href="tel:+918861201570" target="_blank">
                                        <button
                                            className=" text-[15px] font-medium px-4 py-3 flex items-center gap-3 rounded-[10px] cursor-pointer text-[#FFFFFF] border border-[#FFFFFF]/16 animate-hero-reveal"
                                            style={{ animationDelay: "1200ms" }}
                                        >
                                            <span>
                                                <Icon icon="flowbite:outgoing-call-outline" />
                                            </span>
                                            {""}
                                            Talk to Us
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </Animation>

                        <div className="w-full rounded-[20px] bg-[#202123] p-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-[32px] lg:p-[30px] xl:p-[40px]">
                            <div>
                                <h2 className="text-[18px] font-medium leading-[1.3] text-white sm:text-[19px]">
                                    Request CSCRF Audit Consultation
                                </h2>

                                <p className="mt-3 text-[14px] leading-[1.5] text-[#D9D9D9]">
                                    Get a customized quote for your SEBI entity type and infrastructure.
                                </p>
                            </div>

                            {/* Form*/}
                            <form className="mt-8" onSubmit={handleSubmit(submit)}>
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="workEmail"
                                            className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                                        >
                                            Work Email <span className="text-[#E42F23]">*</span>
                                        </label>

                                        <input
                                            id="workEmail"
                                            name="workEmail"
                                            type="email"
                                            placeholder="youremail@gmail.com"
                                            className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-white outline-none placeholder:text-[#858585] ${errors.email ? "border border-red-500" : ""}`}
                                            {...register("email", {
                                                required: "Email is required",
                                            })}
                                        />
                                        {errors.email && (
                                            <p className="text-sm font-normal text-red-500">
                                                {errors.email.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="companyName"
                                            className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                                        >
                                            Company Name
                                        </label>

                                        <input
                                            id="companyName"
                                            name="companyName"
                                            type="text"
                                            placeholder="Company name"
                                            className="h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-white outline-none placeholder:text-[#858585] "
                                            {...register("companyName")}
                                        />
                                    </div>
                                </div>

                                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                                        >
                                            Phone Number
                                        </label>

                                        <input
                                            id="phone"
                                            name="phone"
                                            type="mobile"
                                            placeholder="+91..."
                                            className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-white outline-none placeholder:text-[#858585] ${errors.email ? "border border-red-500" : ""}`}
                                            {...register("phone")}
                                        />
                                        {errors.phone && (
                                            <p className="text-sm font-normal text-red-500">
                                                {errors.phone.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="city"
                                            className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                                        >
                                            City
                                        </label>

                                        <input
                                            id="city"
                                            name="city"
                                            type="text"
                                            placeholder="Select your City"
                                            className="h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-white outline-none placeholder:text-[#858585] "
                                            {...register("city")}
                                        />
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <label
                                        htmlFor="entityType"
                                        className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                                    >
                                        SEBI Entity Type {" "}
                                        <span className="text-[#F04444]">*</span>
                                    </label>

                                    <div className="relative">
                                        <select
                                            id="entity"
                                            name="entity"
                                            defaultValue=""
                                            aria-label="Select SEBI Entity Type"
                                            {...register("entitytype", {
                                                required: "SEBI Entity type is required",
                                            })}
                                            className={`h-[43px] w-full appearance-none rounded-[7px] border border-[#29292C] bg-[#090304] px-3 pr-10 text-[13px] text-[#858585] outline-none  ${errors.entitytype ? "border border-red-500" : ""}`}
                                        >
                                            <option value="">Select SEBI Entity Type</option>

                                            <option value="Stock Exchange">
                                                Stock Exchange
                                            </option>
                                            <option value="Clearing Corporation">
                                                Clearing Corporation
                                            </option>
                                            <option value="Depository">
                                                Depository
                                            </option>
                                            <option value="Stock Broker">
                                                Stock Broker
                                            </option>
                                            <option value="Assest Management Company (AMC)">
                                                Assest Management Company (AMC)
                                            </option>
                                            <option value="Portfolio Manager">
                                                Portfolio Manager
                                            </option>
                                            <option value="Investment Adviser">
                                                Investment Adviser
                                            </option>
                                            <option value="Registrar and Transfer Agent (RTA)">
                                                Registrar and Transfer Agent (RTA)
                                            </option>
                                            <option value="KYC Registration Agency (KRA)">
                                                KYC Registration Agency (KRA)
                                            </option>
                                            <option value="Research Analyst">
                                                Research Analyst
                                            </option>
                                            <option value="Merchant Banker">
                                                Merchant Banker
                                            </option>
                                            <option value="Other">
                                                Other SEBI Regulated Entity
                                            </option>
                                        </select>
                                        {errors.entitytype && (
                                            <p className="text-sm font-normal text-red-500">
                                                {errors.entitytype.message}
                                            </p>
                                        )}

                                        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#777]">
                                            <svg
                                                width="14"
                                                height="8"
                                                viewBox="0 0 14 8"
                                                fill="none"
                                            >
                                                <path
                                                    d="M1 1L7 7L13 1"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </span>
                                    </div>
                                </div>

                                {/* CAPTCHA */}
                                <div className="flex min-h-[65px] items-center gap-3 mt-7">

                                    <div className="min-h-[65px] flex items-center">
                                        <Turnstile
                                            siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                                            onSuccess={(token) => setTurnstileToken(token)}
                                            onExpire={() => setTurnstileToken("")}
                                            onError={() => setTurnstileToken("")}
                                        />
                                    </div>
                                </div>
                                {/* Consent */}
                                <div className="mt-5 flex items-start gap-2.5">
                                    <input
                                        id="consent"
                                        name="consent"
                                        type="checkbox"
                                        required
                                        className="mt-[2px] h-[14px] w-[14px] shrink-0 rounded-[2px] border border-[#A8A8A8] "
                                    />

                                    <label
                                        htmlFor="consent"
                                        className="text-[10px] leading-[1.7] text-[#BDBDBD] sm:text-[11px]"
                                    >
                                        By clicking submit below, you agree to our Terms of Use
                                        and Privacy Policy. Additionally, you consent to allow
                                        ISECURION Technology & Consulting Pvt. Ltd. to store and
                                        process the personal information submitted above to
                                        provide you the content requested.
                                    </label>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className={`mt-8 flex h-[51px] w-full items-center justify-center rounded-[7px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                                >
                                    {loading
                                        ? "Request sending"
                                        : "Get My CSCRF Audit Quote"}
                                    <span className="ml-1.5 text-[18px] leading-none">
                                        <Icon icon="mdi:arrow-right" />
                                    </span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative border-t border-white/5 bg-[#07101D] pt-16 text-white sm:pt-18 lg:py-20">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    <Animation>
                        <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
                            {/* LEFT COLUMN: OVERVIEW */}
                            <div className="min-w-0">
                                <p className="text-center text-[14px] font-semibold uppercase leading-[18px] tracking-[0.2px] text-[#0F66EA] sm:text-base lg:text-left">
                                    WHY CSCRF MATTERS
                                </p>

                                <WordReveal text="Protecting the Integrity of India's Capital Markets." className="mx-auto mt-4 max-w-[570px] text-center text-[28px] font-medium leading-[1.3] tracking-[-0.02em] text-white sm:text-[34px] lg:text-left lg:mx-0 lg:text-[36px] xl:text-[40px]">

                                </WordReveal>

                                <div className="mx-auto mt-[22px] max-w-[525px] space-y-5 text-center text-[15px] font-normal leading-[1.72] text-[#D1D1D1] sm:text-[16px] lg:text-left lg:mx-0 lg:text-[16px] xl:text-[17px]">
                                    <Animation>
                                        <p className="animate-hero-reveal" style={{ animationDelay: "700ms" }}>
                                            Financial market infrastructure depends on secure trading platforms, reliable systems and the protection of sensitive investor information. 
                                            A cybersecurity incident can affect not only an organisation but also the wider financial ecosystem.
                                        </p>
                                    </Animation>

                                    <Animation>
                                        <p className="animate-hero-reveal" style={{ animationDelay: "800ms" }}>
                                            Our <span className="text-white font-bold">CERT-In empanelled auditors</span> work with stock brokers in Mumbai, AMCs in Bangalore and Delhi, 
                                            depositories in Mumbai and Kolkata, RTAs across India - bringing consistent, thorough, and SEBI-aligned 
                                            audit methodology to every engagement. With offices in <span className="text-white font-bold">Bangalore</span> and <span className="text-white font-bold">Kolkata</span>, we deliver 
                                            on-site or remote CSCRF audits across India's major financial centres.
                                        </p>
                                    </Animation>
                                </div>
                            </div>

                            {/* RIGHT COLUMN: OBJECTIVES */}
                            <div className="min-w-0">
                                <p className="mb-7 text-center text-[14px] font-semibold uppercase leading-[18px] text-[#0F66EA] sm:text-base md:text-left">
                                    Why CSCRF Compliance Is Critical
                                </p>

                                <div className="relative">
                                    {objectives.map((step, index) => (
                                        <AnimatedCard
                                            key={index}
                                            delay={index * 0.15}
                                            className="relative z-10 flex min-w-0 items-start gap-3 pb-7 last:pb-0 sm:gap-5"
                                        >
                                            {/* ICON BADGE */}
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#8D8D8D57] text-[#A0AEC0]">
                                                <Icon
                                                    icon={step.icon}
                                                    className="h-[22px] w-[22px] text-gray-300"
                                                />
                                            </div>

                                            {/* TEXT CONTENT */}
                                            <div className="min-w-0 pt-2">
                                                <h3 className="text-[15px] font-medium leading-tight text-white sm:text-base">
                                                    {step.title}
                                                </h3>

                                                <p className="mt-1 max-w-[430px] text-[13px] leading-relaxed text-[#D1D1D1] sm:text-[14px]">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </AnimatedCard>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Animation>
                </div>
            </section>
        </div>
    )
}

export default page