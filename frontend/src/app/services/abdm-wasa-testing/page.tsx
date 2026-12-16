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
import { useFormRedirect } from "../../../lib/formRedirect";
import { irda } from "../../../services/api/contact";
import Link from "next/link";
import { motion } from "framer-motion";

interface ContactFormData {
    email: string;
    companyName: string;
    phone: string;
    city: string;
    milestone: string;
    applicationType: string;
    turnstileToken: string;
}

const objectives = [
    {
        icon: "boxicons:hospital",
        title: "Required for ABDM Production Access",
        description:
            "A digital health application cannot go live on the ABDM production environment without a successful WASA security audit - it is a hard NHA gate.",
    },
    {
        icon: "iconmind:security-champion-outline-bold",
        title: "Protect Sensitive Patient Health Data",
        description:
            "Health records contain the most sensitive personal data. ABDM WASA testing ensures patient data is protected against unauthorized access, breaches, and API vulnerabilities.",
    },
    {
        icon: "boxicons:check-shield",
        title: "Validate Consent Flow Security",
        description:
            "ABDM's consent architecture must be securely implemented - WASA testing verifies that consent flows cannot be bypassed or manipulated.",
    },
    {
        icon: "ic:outline-integration-instructions",
        title: "API Security for ABDM Integrations",
        description:
            "ABDM relies on a rich API ecosystem - WASA testing validates that every API endpoint is secure, authenticated, and free from injection and logic flaws.",
    },
    {
        icon: "boxicons:medal-star-alt",
        title: "Build Trust with Healthcare Partners",
        description:
            "A clean WASA report signals to hospitals, insurers, and patients that your platform meets NHA's security standards for digital health data.",
    },
];

const industriesWeServe = [
    {
        Icon: "boxicons:hospital",
        heading: "Health Information Providers (HIPs)",
        description:
            "Hospitals, clinics, diagnostic labs, and pharmacies that generate and share patient health records over the ABDM network",
    },
    {
        Icon: "iconmind:doctor-duotone-regular",
        heading: "Health Information Users (HIUs)",
        description:
            "Insurance companies, doctors, and healthcare platforms that request and consume patient health records via ABDM consent.",
    },
    {
        Icon: "akar-icons:data",
        heading: "PHR & Health Locker Providers",
        description:
            "Personal Health Record (PHR) applications that store and manage patient health records linked to ABHA IDs.",
    },
    {
        Icon: "icon-park-outline:preschool",
        heading: "EHR / EMR Vendors",
        description:
            "Electronic Health Record and Electronic Medical Record software vendors integrating their systems with ABDM.",
    },
    {
        Icon: "mdi:chart-pie-outline",
        heading: "Telemedicine Platforms",
        description:
            "Online consultation platforms that generate prescriptions and health records and push them to ABDM.",
    },
    {
        Icon: "kubai-line:pills",
        heading: "Pharmacy & Insurance Health Apps",
        description:
            "Digital pharmacies and health insurance platforms that access or contribute patient health data through the ABDM ecosystem.",
    },
];

const milestones = [
    {
        badge: "M1",
        title: "Milestone 1 - ABHA (Identity Layer)",
        body: "Assess the security of your ABHA creation, verification, login, and linking flows. Our testing covers OTP handling, account enumeration, Aadhaar / mobile data leakage, rate limiting, session and token management, and protection against identity manipulation attacks - along with OWASP Top 10 assessment of the application.",
    },
    {
        badge: "M2",
        title: "Milestone 2 - Health Information Provider (HIP)",
        body: "Assess the security of how your application links care contexts and shares health records as a HIP. Our testing covers IDOR on care contexts and patient records, callback and webhook security (SSRF, replay, spoofing), health record transfer and payload encryption, malformed bundle / XML entity attacks, and authorization controls on data push.",
    },
    {
        badge: "M3",
        title: "Milestone 3 - Health Information User (HIU)",
        body: "Assess the security of how your application requests, receives, and stores health data as an HIU. Our testing covers consent request and artefact handling (forgery, replay, bypass), access to records without valid consent, key exchange and decryption handling, secure storage of received records, and access control on data display.",
    },
    {
        badge: "M4",
        title: "Milestone 4 - Extended Integrations (Registries & Claims, as applicable)",
        body: "Assess the security of additional ABDM integrations your platform implements - such as Healthcare Professional and Health Facility Registry (HPR / HFR) connectivity and digital claims exchange (NHCX). Our testing covers API authentication, authorization, credential and secret handling, and protection of sensitive professional, facility, and claims data.",
    },
    {
        badge: "+",
        title: "Other ABDM Tracks - PHR, Health Locker & Integrated Programs",
        body: "Assess the security of PHR and Health Locker applications, Scan & Share flows, notification subscriptions, and government or programme integrations - including mobile applications, local data storage, deep link handling, and consent management by the patient.",
    },
];

const coverage = [
    {
        icon: "iconmind:identity-outline-regular",
        title: "ABHA Integration Security (M1)",
        desc: "Security testing of ABHA ID creation, verification, login, and linking flows - OTP abuse, enumeration, rate-limit bypass, and protection against identity manipulation attacks.",
    },
    {
        icon: "fa7-regular:handshake-simple",
        title: "Consent Flow Security (M2 / M3)",
        desc: "Security testing of consent request, grant, revoke, and expiry flows - including bypass attempts, consent artefact forgery and replay, and unauthorized data access scenarios.",
    },
    {
        icon: "gg:arrows-exchange",
        title: "Health Record Exchange Security (M2 / M3)",
        desc: "Security assessment of health data push and fetch APIs - authentication, authorization, injection testing, malformed FHIR payloads, XML entity attacks, and data integrity tampering.",
    },
    {
        icon: "akar-icons:bug",
        title: "OWASP Top 10 Security Testing",
        desc: "Comprehensive OWASP Top 10 assessment of the application - injection flaws, broken authentication, sensitive data exposure, broken access control, security misconfiguration, XSS, insecure deserialization, and more.",
    },
    {
        icon: "akar-icons:key",
        title: "Authentication & Session Management",
        desc: "Test OAuth 2.0 / token implementation, ABDM gateway token handling, session expiry, token refresh flows, and protection against token hijacking and replay attacks.",
    },
    {
        icon: "bx:lock",
        title: "Data Encryption & Transmission Security",
        desc: "Validate TLS configuration, health data encryption at rest and in transit, FHIR payload encryption, and key management practices meeting NHA and MeitY data protection requirements.",
    },
    {
        icon: "fe:sitemap",
        title: "API Security & Business Logic Testing",
        desc: "Deep API security testing including rate limiting, IDOR (Insecure Direct Object Reference), mass assignment, parameter tampering, and ABDM-specific business logic abuse scenarios.",
    },
    {
        icon: "basil:mobile-phone-outline",
        title: "Mobile Application Security (if applicable)",
        desc: "Security testing of ABDM-integrated mobile applications (Android / iOS) - local data storage, deep link handling, certificate pinning, reverse engineering resistance, and ABHA SDK implementation review.",
    },
    {
        icon: "cuida:document-text-outline",
        title: "NHA Compliance Documentation Review",
        desc: "Review security policies, data handling procedures, and technical controls against NHA's ABDM compliance requirements - preparing the security documentation package for NHA submission.",
    },
];

const rows = [
    {
        milestone: "M1",
        flow: "ABHA creation & verification (Aadhaar / mobile OTP)",
        coverage: "OTP bypass, enumeration, Aadhaar data leakage, rate limiting",
    },
    {
        milestone: "M1",
        flow: "ABHA login, profile & token management",
        coverage: "Token leakage and replay, session fixation, insecure storage of secrets",
    },
    {
        milestone: "M2",
        flow: "Care context discovery & linking (HIP)",
        coverage: "Unauthorized linking, patient record spoofing, IDOR on care contexts",
    },
    {
        milestone: "M2",
        flow: "Health record push / data transfer (HIP)",
        coverage: "Malformed FHIR payloads, unauthorized push, XML entity attacks, payload encryption",
    },
    {
        milestone: "M2",
        flow: "Callbacks, notifications & subscriptions",
        coverage: "SSRF via callback URLs, notification replay and spoofing, webhook authentication",
    },
    {
        milestone: "M3",
        flow: "Consent request & artefact handling (HIU)",
        coverage: "Consent forgery, unauthorized consent, artefact replay, purpose-scope violation",
    },
    {
        milestone: "M3",
        flow: "Health record fetch & storage (HIU)",
        coverage: "Access without valid consent, key exchange and decryption handling, FHIR injection, secure storage of received data",
    },
    {
        milestone: "M4",
        flow: "Registries & claims integrations (HPR / HFR / NHCX, as applicable)",
        coverage: "API authentication and authorization, credential handling, exposure of professional, facility and claims data",
    },
    {
        milestone: "PHR / Locker",
        flow: "Scan & Share, health locker, consent management by patient",
        coverage: "Consent bypass, expired consent abuse, local storage, deep link hijacking, IPC data leakage",
    },
    {
        milestone: "All",
        flow: "Application & infrastructure baseline",
        coverage: "OWASP Top 10, TLS configuration, verbose error disclosure, security misconfiguration, business logic abuse",
    },
];

const methodologySteps = [
    {
        number: "01",
        step: "Step 01",
        title: "Scoping & Onboarding",
        description:
            "Understand your application architecture, the ABDM milestones you are implementing (M1, M2, M3, M4 or other tracks), your role (HIP / HIU / PHR), tech stack, and target test environment. Define the testing scope, API inventory, and user flow map. Confirm test credentials and test data availability.",
        side: "left",
    },
    {
        number: "02",
        step: "Step 02",
        title: "ABDM Integration",
        description:
            "Review your ABDM integration design, API implementation, token and secret handling, FHIR payload handling, and consent flow architecture from a security perspective. Identify design-level weaknesses before active testing begins - saving remediation time.",
        side: "right",
    },
    {
        number: "03",
        step: "Step 03",
        title: "Security Testing - Milestone-Wise & OWASP",
        description:
            "Conduct OWASP Top 10 web application testing and ABDM-specific API security tests for every milestone in scope - IDOR, authentication bypass, consent manipulation, callback SSRF, FHIR injection, and key handling - along with infrastructure-level checks. Mobile application security testing is conducted in parallel where applicable.",
        side: "left",
    },
    {
        number: "04",
        step: "Step 04",
        title: "Vulnerability Reporting & Remediation Support",
        description:
            "Report all security vulnerabilities with clear evidence, CVSS risk ratings, and step-by-step remediation guidance. Our team supports your developers in closing critical and high issues before the final NHA audit report is issued.",
        side: "right",
    },
    {
        number: "05",
        step: "Step 05",
        title: "Re-Testing & Closure Verification",
        description:
            "Re-test all remediated findings to confirm fixes are effective and have not introduced new issues. Issue a formal closure letter for remediated vulnerabilities as part of the WASA submission.",
        side: "left",
    },
    {
        number: "06",
        step: "Step 06",
        title: "WASA Audit Report & NHA Submission Pack",
        description:
            "Deliver the complete ABDM WASA audit report, milestone-wise security evidence, findings summary, closure letter, and NHA submission documentation pack - signed by a CERT-In empanelled auditor and ready for submission to NHA.",
        side: "right",
    },
];

const whatSetsUsApart = [
    {
        title: "WASA Audit Report (NHA Format)",
        description:
            "Comprehensive ABDM WASA audit report covering security assessment results and compliance status for all milestones in scope - formatted for NHA submission, signed by a CERT-In empanelled auditor.",
    },
    {
        title: "Milestone-Wise Security Evidence Pack",
        description:
            "Evidence of security tests performed for each ABDM milestone - screenshots, API request/response logs, and test results organized by milestone (M1, M2, M3, M4 and others).",
    },
    {
        title: "Security Vulnerability Report",
        description:
            "Detailed VAPT report covering all identified vulnerabilities - OWASP Top 10, API security gaps, and ABDM-specific issues - with CVSS risk ratings and remediation guidance.",
    },
    {
        title: "Remediation Guidance & Support",
        description:
            "Developer-friendly remediation recommendations with code-level guidance where applicable - helping your team fix issues fast and efficiently.",
    },
    {
        title: "Closure Letter & Re-Test Report",
        description:
            "Formal re-test confirmation letter for all remediated findings - a component of the NHA WASA submission package.",
    },
    {
        title: "NHA WASA Submission Pack",
        description:
            "Complete security documentation bundle formatted for NHA submission - audit report, evidence, closure letter, and auditor certificate in one submission-ready package.",
    },
];

const columns = [
    [
        {
            icon: "fa6-solid:star-half-stroke",
            title: "CERT-In Empanelled - NHA Accepted",
            body: "Only CERT-In empanelled auditors are accepted by NHA for ABDM WASA testing. ISECURION is officially CERT-In empanelled, making our audit reports directly valid for NHA submission.",
        },
        {
            icon: "lucide:layers",
            title: "All Milestones, One Partner",
            body: "We conduct WASA security assessment for M1, M2, M3, M4 and other ABDM tracks - so you can certify additional milestones later without changing auditors.",
        },
        {
            icon: "lucide:heart-pulse",
            title: "Deep ABDM Domain Expertise",
            body: "Our auditors have hands-on experience with ABDM API specifications, FHIR handling, consent architecture, and NHA requirements - not generic web app testers.",
        },
        {
            icon: "lucide:lightbulb",
            title: "Developer-Friendly Remediation",
            body: "We don't just find issues - we help your developers fix them with clear, code-level guidance and support calls, minimizing back-and-forth before NHA submission.",
        },
    ],
    [
        {
            icon: "lucide:rocket",
            title: "Fast-Track Options Available",
            body: "For health-tech companies with tight go-live timelines, ISECURION offers accelerated WASA testing tracks - without compromising audit quality or NHA acceptance.",
        },
        {
            icon: "lucide:shield-check",
            title: "ISO 27001:2022 Certified",
            body: "Our own ISMS is ISO 27001:2022 certified - your confidential health application code, test data, and audit information are handled securely throughout the engagement.",
        },
        {
            icon: "lucide:map-pin",
            title: "Pan-India Coverage",
            body: "Physical offices in Bangalore and Kolkata with WASA testing engagements across Mumbai, Delhi, Hyderabad, Chennai, Pune - and full remote testing capability for any city.",
        },
        {
            icon: "lucide:file-chart-column",
            title: "NHA Submission-Ready Reports",
            body: "Our WASA reports are structured and formatted to meet NHA's submission requirements - minimizing back-and-forth with NHA after submission.",
        },
    ],
];


const faqs = [
    {
        question: "What is ABDM WASA testing?",
        answer:
            "ABDM WASA (Web Application Security Assessment) is the security audit required by the National Health Authority (NHA) for digital health applications integrating with the Ayushman Bharat Digital Mission (ABDM) ecosystem. It must be conducted by a CERT-In empanelled auditor and evaluates the security of ABDM API integrations, ABHA flows, consent management, OWASP Top 10 risks, API security, and data encryption - across the milestones your application implements - before the application can access the ABDM production environment.",
    },
    {
        question: "Which ABDM milestones does ISECURION cover?",
        answer:
            "We provide WASA security assessment for all applicable ABDM milestones - M1 (ABHA), M2 (Health Information Provider), M3 (Health Information User), M4 (extended integrations such as registries and claims exchange, as applicable), and other tracks such as PHR and Health Locker applications. You can certify one milestone or several in a single engagement.",
    },
    {
        question: "Is ABDM WASA testing mandatory?",
        answer:
            "Yes. NHA requires a WASA security audit from a CERT-In empanelled auditor as part of the ABDM compliance process. A digital health application cannot go live on the ABDM production environment without a successful WASA audit.",
    },
    {
        question: "Who needs to undergo ABDM WASA testing?",
        answer:
            "Any organization building a digital health application on the ABDM ecosystem - Health Information Providers (HIPs) such as hospitals, clinics, diagnostic labs, and pharmacies; Health Information Users (HIUs) such as insurance companies and healthcare platforms; PHR and Health Locker providers; EHR/EMR vendors; telemedicine platforms; pharmacy apps; and any other entity integrating with ABDM APIs.",
    },
    {
        question: "Does ISECURION provide functional testing for ABDM?",
        answer:
            "No. Functional testing of ABDM flows against NHA test cases is outside ISECURION's scope of services. Our engagement is the WASA security assessment - OWASP Top 10, API security, authentication, consent-flow security, data encryption, and related controls - for the milestones you are implementing. Functional validation remains with your development / QA team.",
    },
    {
        question: "What does the ABDM WASA security assessment cover?",
        answer:
            "It covers OWASP Top 10 testing, API authentication and authorization, ABHA integration security, consent-flow security (bypass, forgery, replay), health record exchange security (FHIR injection, XML entity attacks, IDOR), callback and webhook security, session management, data encryption in transit and at rest, mobile application security where applicable, and a review of NHA compliance documentation.",
    },
    {
        question: "How long does ABDM WASA testing take?",
        answer:
            "Typically 2-4 weeks for standard applications - covering scoping, security testing, reporting, remediation support, and re-testing. Complex platforms with multiple milestones, several ABDM integrations, or significant security gaps may require 4-6 weeks. ISECURION also offers fast-track options for time-critical go-live timelines.",
    },
    {
        question: "Does ISECURION provide ABDM WASA testing pan-India?",
        answer:
            "Yes. ISECURION provides ABDM WASA testing across India - Bangalore, Mumbai, Delhi, Hyderabad, Chennai, Kolkata, Pune, and all cities. With offices in Bangalore and Kolkata and full remote testing capability, we serve digital health startups, hospitals, and health-tech companies of all sizes across India.",
    },
    {
        question: "What deliverables will we receive from ISECURION's ABDM WASA testing?",
        answer:
            "ISECURION delivers: a comprehensive WASA audit report in NHA format, a milestone-wise security evidence pack, a security vulnerability report with CVSS ratings, remediation guidance, a re-test closure letter, and a complete NHA WASA submission pack - all signed by a CERT-In empanelled auditor.",
    },
    {
        question: "How much does ABDM WASA testing cost?",
        answer:
            "Cost depends on application complexity, the number of milestones and ABDM APIs in scope, and whether mobile testing is included. Contact ISECURION at +91-88612 01570 or info@isecurion.com for a customized quote. We offer competitive, transparent pricing for digital health startups and enterprises of all sizes.",
    },
];



function page() {

    const [turnstileToken, setTurnstileToken] = useState("");
    const [loading, setLoading] = useState(false);
    const turnstileRef = useRef<TurnstileInstance>(null);
    const { success, failure } = useFormRedirect();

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

            <section className="relative isolate overflow-hidden bg-black py-10 sm:py-12 lg:py-[55px]">
                <div className="relative z-10 mx-auto w-full max-w-7xl mx-auto px-6 sm:px-10">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-5 xl:gap-8">
                        <Animation>
                            <div className="flex flex-col justify-center lg:py-2 text-center md:text-left">
                                {/* Eyebrow */}
                                <p className="text-[13px] sm:text-base font-semibold uppercase leading-7 text-[#0F66EA] text-center lg:text-left lg:max-w-[420px]">
                                    NHA Compliance • Ayushman Bharat Digital Mission • M1 | M2 | M3 | M4 & More
                                </p>

                                {/* Heading */}
                                <h1
                                    className="mt-5 lg:max-w-[450px] font-semibold leading-[1.4] tracking-[-0.02em] text-white text-center lg:text-left animate-hero-reveal"
                                    style={{ animationDelay: "600ms" }}
                                >
                                    ABDM WASA Testing Services - Web Application Security Assessment Across All ABDM Milestones
                                </h1>

                                {/* Description */}
                                <p
                                    className="mt-4 lg:max-w-[500px] text-[15px] leading-[1.8] text-[#D9D9D9] sm:text-[16px] text-center lg:text-left animate-hero-reveal"
                                    style={{ animationDelay: "850ms" }}
                                >
                                    ISECURION delivers <span className="text-white font-semibold"> ABDM WASA (Web Application Security Assessment) </span> across
                                    <span className="text-white font-semibold">all applicable milestones - M1, M2, M3, M4 and other ABDM tracks</span> -
                                    including API security assessment, VAPT, and NHA-ready audit reporting for HIPs, HIUs, PHR and health locker providers, EHR vendors, hospitals,
                                    and all digital health application developers seeking ABDM certification. Conducted by <span className="text-white font-semibold">
                                        CERT-In empanelled auditors</span>
                                    with
                                    specialized digital health security expertise. Pan-India coverage.

                                </p>

                                <ul className="mt-8 grid grid-cols gap-y-4">
                                    {[
                                        "CERT-In Empanelled",
                                        "M1 to M4 & Beyond",
                                        "NHA Submission-Ready",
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
                                            Get WASA Testing Quote {""}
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
                                    Request ABDM WASA Consultation
                                </h2>

                                <p className="mt-3 text-[14px] leading-[1.5] text-[#D9D9D9]">
                                    Tell us about your digital health app and ABDM certification needs.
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

                                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="milestone"
                                            className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                                        >
                                            ABDM Milestone(s)  <span className="text-[#F04444]">*</span>
                                        </label>

                                        <div className="relative">
                                            <select
                                                id="milestone"
                                                name="milestone"
                                                defaultValue=""
                                                aria-label="Select ABDM Milestone(s)"
                                                {...register("milestone", {
                                                    required: "Select ABDM Milestone(s)",
                                                })}
                                                className={`h-[43px] w-full appearance-none rounded-[7px] border border-[#29292C] bg-[#090304] px-3 pr-10 text-[13px] text-[#858585] outline-none  ${errors.milestone ? "border border-red-500" : ""}`}
                                            >
                                                <option value="">Select ABDM Milestone(s)</option>

                                                <option value="M1 (ABHA)">M1 (ABHA)</option>
                                                <option value="M2 (HIP)">
                                                    M2 (HIP)
                                                </option>
                                                <option value="M3 (HIU)">M3 (HIU)</option>
                                                <option value="M4 / Extended Integrations">M4 / Extended Integrations</option>
                                                <option value="M1 + M2">
                                                    M1 + M2
                                                </option>
                                                <option value="M1 + M2 + M3">
                                                    M1 + M2 + M3
                                                </option>
                                                <option value="All Milestones (M1-M4)">
                                                    All Milestones (M1-M4)
                                                </option>
                                                <option value="PHR / Health Locker">
                                                    PHR / Health Locker
                                                </option>
                                                <option value="Not Sure - Need Guidance">
                                                    Not Sure - Need Guidance
                                                </option>
                                            </select>
                                            {errors.milestone && (
                                                <p className="text-sm font-normal text-red-500">
                                                    {errors.milestone.message}
                                                </p>
                                            )}

                                            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#777]">
                                                <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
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

                                    <div>
                                        <label
                                            htmlFor="type"
                                            className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                                        >
                                            Application Type<span className="text-[#F04444]">*</span>
                                        </label>

                                        <div className="relative">
                                            <select
                                                id="type"
                                                name="type"
                                                defaultValue=""
                                                aria-label="Select Application Type"
                                                {...register("applicationType", {
                                                    required: "Select Application Type",
                                                })}
                                                className={`h-[43px] w-full appearance-none rounded-[7px] border border-[#29292C] bg-[#090304] px-3 pr-10 text-[13px] text-[#858585] outline-none  ${errors.milestone ? "border border-red-500" : ""}`}
                                            >
                                                <option value="">Select Application Type</option>

                                                <option value="Health Information Provider (HIP)">Health Information Provider (HIP)</option>
                                                <option value="Health Information User (HIU)">
                                                    Health Information User (HIU)
                                                </option>
                                                <option value="Diagnostic Lab Platform">Diagnostic Lab Platform</option>
                                                <option value="Hospital / Clinic App">Hospital / Clinic App</option>
                                                <option value="Telemedicine Application">
                                                    Telemedicine Application
                                                </option>
                                                <option value="Pharmacy App">
                                                    Pharmacy App
                                                </option>
                                                <option value="EHR / EMR Vendor">
                                                    EHR / EMR Vendor
                                                </option>
                                                <option value="Insurance Health Platform">
                                                    Insurance Health Platform
                                                </option>
                                                <option value="Other Digital Health App">
                                                    Other Digital Health App
                                                </option>

                                            </select>
                                            {errors.milestone && (
                                                <p className="text-sm font-normal text-red-500">
                                                    {errors.milestone.message}
                                                </p>
                                            )}

                                            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#777]">
                                                <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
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
                                        By clicking submit below, you agree to our Terms of Use and
                                        Privacy Policy. Additionally, you consent to allow ISECURION
                                        Technology & Consulting Pvt. Ltd. to store and process the
                                        personal information submitted above to provide you the
                                        content requested.
                                    </label>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className={`mt-8 flex h-[51px] w-full items-center justify-center rounded-[7px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5282D3] hover:to-[#2B5CA0] active:translate-y-0 ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                                >
                                    {loading ? "Request sending" : "Get My ABDM WASA Quote"}
                                    <span className="ml-1.5 text-[18px] leading-none">
                                        <Icon icon="mdi:arrow-right" />
                                    </span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative border-t border-white/5 bg-[#060D1B] pt-16 text-white sm:pt-18 lg:py-20">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    <Animation>
                        <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
                            {/* LEFT COLUMN: OVERVIEW */}
                            <div className="min-w-0">
                                <p className="text-center text-[14px] font-semibold uppercase leading-[18px] tracking-[0.2px] text-[#0F66EA] sm:text-base lg:text-left">
                                    Why ABDM WASA Testing Matters
                                </p>

                                <WordReveal
                                    text="Securing India's Digital Health Ecosystem"
                                    className="mx-auto mt-6 max-w-[570px] text-center text-[28px] font-medium leading-[1.3] tracking-[-0.02em] text-white sm:text-[34px] lg:text-left lg:mx-0 lg:text-[36px] xl:text-[40px]"
                                ></WordReveal>

                                <div className="mx-auto mt-[22px] max-w-[525px] space-y-5 text-center text-[15px] font-normal leading-[1.72] text-[#D1D1D1] sm:text-[16px] lg:text-left lg:mx-0 lg:text-[16px] xl:text-[17px]">
                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "700ms" }}
                                        >
                                            The Ayushman Bharat Digital Mission (ABDM), led by the National Health Authority (NHA), is India's nationwide initiative
                                            to build an integrated digital health infrastructure. At its
                                            core is the ABHA (Ayushman Bharat Health Account) system - enabling citizens to link and share health records securely
                                            across hospitals, labs, pharmacies, and insurers.
                                        </p>
                                    </Animation>

                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "800ms" }}
                                        >
                                            Any digital health application that integrates with ABDM - whether as a Health
                                            Information Provider (HIP), Health Information User (HIU), PHR / Health Locker, or any other ABDM role -
                                            must pass a <span className="text-white font-bold"> WASA (Web Application Security Assessment) </span> conducted by a CERT-In empanelled auditor
                                            before going live on the ABDM production environment. Security assessment applies across <span className="text-white font-bold"> every milestone </span> your
                                            application implements - M1, M2, M3, M4 and beyond.
                                        </p>
                                    </Animation>

                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "800ms" }}
                                        >
                                            ISECURION's ABDM WASA testing delivers comprehensive <span className="text-white font-bold"> security assessment </span> of your application and its
                                            ABDM integration - covering OWASP Top 10, API security, authentication controls, data encryption, and patient
                                            consent flows.
                                            We deliver an NHA submission-ready audit report and support you through the security side of the certification
                                            journey.
                                        </p>
                                    </Animation>
                                </div>
                            </div>

                            {/* RIGHT COLUMN: OBJECTIVES */}
                            <div className="min-w-0">
                                <p className="mb-7 text-center text-[14px] font-semibold uppercase leading-[18px] text-[#0F66EA] sm:text-base md:text-left">
                                    Why ABDM WASA Compliance Is Critical
                                </p>

                                <div className="relative mt-4">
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

                                                <p className="mt-3 max-w-[410px] text-[13px] leading-relaxed text-[#D1D1D1] sm:text-[14px]">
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

            <section className="relative w-full py-14 overflow-hidden bg-[#060D1B]">
                <Animation>
                    <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
                        <div className="max-w-4xl space-y-4 text-center lg:text-left">
                            <p className="text-sm sm:text-base font-semibold text-[#0F66EA] uppercase">
                                Our Clients
                            </p>
                            <WordReveal
                                text="Who Needs ABDM WASA Testing?"
                                className="text-[#FFFFFF] "
                            ></WordReveal>
                            <Animation>
                                <p className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] max-w-[780px]">
                                    Every organization building on the ABDM ecosystem must complete WASA security testing before accessing the NHA production environment.
                                </p>
                            </Animation>
                        </div>
                        <div className="mt-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {industriesWeServe.map((item, index) => (
                                    <AnimatedCard
                                        delay={index * 0.15}
                                        key={index}
                                        className="relative flex flex-col justify-between p-5 space-y-4 rounded-lg bg-[#66666614] border border-[#0B15301F]"
                                    >
                                        <div className="absolute left-0 w-[2.5px] h-[23px] rounded-tr-2xl rounded-br-2xl bg-[#0F66EA]"></div>
                                        <div className="flex items-center justify-between gap-8">
                                            <h3 className="text-base sm:text-lg font-medium text-[#FFFFFF]">
                                                {item.heading}
                                            </h3>
                                            <span>
                                                <Icon
                                                    icon={item.Icon}
                                                    className="w-[25px] h-[25px] text-[#0F66EA]"
                                                />
                                            </span>
                                        </div>
                                        <p className="text-[15px] font-normal leading-[24px] text-[#D1D1D1] max-w-[338px]">
                                            {item.description}
                                        </p>
                                    </AnimatedCard>
                                ))}
                            </div>
                        </div>
                    </div>
                </Animation>
            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-20 ">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[26px]">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#0F66EA] sm:text-base text-center sm:text-left">
                        ABDM Certification Journey
                    </p>

                    <h2 className="mb-5 lg:max-w-[720px] text-white text-center sm:text-left">
                        WASA Security Assessment Across Every ABDM Milestone
                    </h2>

                    <p className="mb-10 lg:max-w-[820px] text-[15px] leading-[1.8] text-[#D1D1D1] sm:text-[17px] lg:mb-[52px] text-center sm:text-left">
                        ABDM certification is milestone-based. ISECURION conducts the WASA
                        security assessment for each milestone your application implements -
                        M1, M2, M3, M4 and other tracks.
                    </p>

                    <ol className="max-w-[980px] space-y-8 lg:space-y-[40px] ">
                        {milestones.map((m) => (
                            <li key={m.title} className="flex items-start gap-4 sm:gap-6">
                                <span
                                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#10B981] font-semibold text-white shadow-[0_6px_16px_rgba(31,209,150,0.22)] ${m.badge === "+" ? "text-xl" : "text-[13px]"
                                        }`}
                                    aria-hidden="true"
                                >
                                    {m.badge}
                                </span>

                                <div className="min-w-0 pt-[2px]">
                                    <h3 className="mb-3 text-[15px] font-semibold leading-snug text-white sm:text-[16px]">
                                        {m.title}
                                    </h3>
                                    <p className="text-[14px] leading-[1.65] text-[#D1D1D1] sm:text-[16px]">
                                        Objective:{" "}
                                        {m.body}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <div className="py-10 lg:py-14">


                        {/* callout */}
                        <div className="rounded-[10px] border-l-[4px] border-l-[#0F66EA] bg-[#22D3EE12] px-4.5 py-5 text-[14px] leading-[1.65] text-[#D1D1D1] sm:px-5 sm:text-[16px]">
                            <strong className="font-bold text-white">
                                Scope Note:
                            </strong>{" "}
                            ISECURION's engagement covers the WASA security assessment only.
                            Functional testing of ABDM flows against NHA test cases is outside our scope of
                            services and remains with your development / QA team.
                        </div>
                    </div>
                </div>


            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-[16px] lg:pb-[68px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[20px]">
                    <p className="text-sm sm:text-base font-semibold text-[#0F66EA] sectionheading uppercase text-center lg:text-left">
                        Testing Coverage
                    </p>

                    <h2 className="mt-4 lg:max-w-[640px] text-white text-center lg:text-left">
                        What Our ABDM WASA Testing Covers
                    </h2>

                    <p className="mt-4 lg:max-w-[740px] text-[#D1D1D1] sectionDescription text-center lg:text-left">
                        End-to-end security assessment aligned with NHA's ABDM requirements - applied to every milestone in your scope.
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                        {coverage.map((c) => (
                            <article
                                key={c.title}
                                className="rounded-[10px] border border-[#18242F] bg-[#0E1623] p-5 sm:p-6 lg:px-[15px] lg:py-[20px] xl:px-6 xl:py-8"
                            >
                                <div className="mb-4 flex items-start justify-between gap-4">
                                    <h3 className="min-w-0 text-[15px] font-medium leading-[1.55] text-white sm:text-[17px]">
                                        {c.title}
                                    </h3>
                                    <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[8px] bg-[#182331]">
                                        <Icon
                                            icon={c.icon}
                                            className="h-[20px] w-[20px] text-[#0F66EA]"
                                            aria-hidden
                                        />
                                    </span>
                                </div>

                                <div className="mt-6 text-[#D1D1D1]">
                                    <p className="sectionDescription text-[15px]">{c.desc}</p>

                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-20 ">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[24px]">
                    {/* heading */}
                    <div className="mx-auto text-center">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#0F66EA] sm:text-base">
                            Milestone-wise Coverage
                        </p>
                        <h2 className="mx-auto mb-5 lg:max-w-[920px] text-white">
                            ABDM WASA Security Assessment - Milestone by Milestone
                        </h2>
                        <p className="mx-auto mb-10 lg:max-w-[880px] text-[16px] leading-[1.8] text-[#D1D1D1] sm:text-[17px] lg:mb-[56px]">
                            The security checks ISECURION performs for each ABDM milestone and
                            flow. Select only the milestones relevant to your application.
                        </p>
                    </div>

                    {/* table */}
                    <div
                        role="table"
                        aria-label="ABDM milestone-wise security assessment coverage"
                        className="overflow-hidden border border-[#DEE2E61F] bg-[#090B21]"
                    >
                        {/* header (tablet and up) */}
                        <div
                            role="row"
                            className="hidden bg-white text-[12px] font-semibold text-[#090B21] md:grid md:grid-cols-[minmax(0,0.95fr)_minmax(0,3.2fr)_minmax(0,5.2fr)_minmax(0,0.8fr)] lg:text-[14px]"
                        >
                            <div role="columnheader" className="px-4 py-[18px] lg:px-[11px]">
                                Milestone
                            </div>
                            <div
                                role="columnheader"
                                className="border-l border-[#d9dbe3] px-4 py-[18px] lg:px-[12px]"
                            >
                                ABDM Flow / Area
                            </div>
                            <div
                                role="columnheader"
                                className="border-l border-[#d9dbe3] px-4 py-[18px] lg:px-[12px]"
                            >
                                Security Assessment Coverage
                            </div>
                            <div
                                role="columnheader"
                                className="border-l border-[#d9dbe3] px-3 py-[18px] leading-snug lg:px-[12px]"
                            >
                                In Scope
                            </div>
                        </div>

                        {rows.map((r, i) => (
                            <div
                                key={i}
                                role="row"
                                className="grid grid-cols-1 gap-3 border-b border-[#171d30] px-5 py-5 last:border-b-0 md:grid-cols-[minmax(0,0.95fr)_minmax(0,3.2fr)_minmax(0,5.2fr)_minmax(0,0.8fr)] md:gap-0 md:border-b-0 md:p-0"
                            >
                                <div
                                    role="cell"
                                    className="min-w-0 text-[14px] font-bold leading-[1.5] text-white md:px-4 md:py-[14px] md:text-[15px] lg:px-[11px] lg:text-[16px]"
                                >
                                    <span className="mb-1 block text-[11px] sm:text-[12px] font-semibold uppercase tracking-wide text-[#D1D1D1] md:hidden">
                                        Milestone
                                    </span>
                                    {r.milestone}
                                </div>

                                <div
                                    role="cell"
                                    className="min-w-0 text-[14px] leading-[1.55] text-[#c5cad6] md:border-l md:border-[#1c2232] md:px-4 md:py-[14px] md:text-[15px] lg:px-[12px] lg:text-[16px]"
                                >
                                    <span className="mb-1 block text-[11px] sm:text-[13px]  font-semibold uppercase tracking-wide text-[#D1D1D1] md:hidden">
                                        ABDM Flow / Area
                                    </span>
                                    {r.flow}
                                </div>

                                <div
                                    role="cell"
                                    className="min-w-0 text-[14px] leading-[1.55] text-[#c5cad6] md:border-l md:border-[#1c2232] md:px-4 md:py-[14px] md:text-[15px] lg:px-[12px] lg:text-[16px]"
                                >
                                    <span className="mb-1 block text-[11px] sm:text-[13px] font-semibold uppercase tracking-wide text-[#D1D1D1] md:hidden">
                                        Security Assessment Coverage
                                    </span>
                                    {r.coverage}
                                </div>

                                <div
                                    role="cell"
                                    className="flex items-center gap-2 text-[13px] text-[#c5cad6] md:justify-center md:border-l md:border-[#1c2232] md:px-3 md:py-[14px]"
                                >
                                    <Icon
                                        icon="mdi:check"
                                        className="text-lg text-[#FFFFFF]"
                                        aria-label="In scope"
                                    />
                                    <span className="md:hidden">In scope</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative w-full overflow-hidden bg-[#060D1B] py-14 sm:py-16 lg:py-20">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    {/* Heading */}
                    <div className="mx-auto max-w-4xl text-center">
                        <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.08em] text-[#0F66EA]">
                            OUR APPROACH
                        </p>

                        <WordReveal
                            text="Proven ABDM WASA Testing Methodology"
                            className="mx-auto mt-3 leading-[1.3] text-[#FEFEFE]"
                        ></WordReveal>

                        <p className="mx-auto mt-3 max-w-4xl text-xs font-normal leading-[19px] text-[#D1D1D1] sm:text-[17px] sm:leading-[28px]">
                            A structured end-to-end security assessment process from scoping to an NHA-ready WASA report
                        </p>
                    </div>

                    {/* Timeline */}
                    <div className="relative mx-auto mt-10 max-w-5xl sm:mt-12 lg:mt-14">
                        {/* Center line on tablet/desktop; left-side line on mobile */}
                        <div className="absolute bottom-5 left-[14px] top-1 w-px bg-gradient-to-b from-[#0F66EA] to-[#263028] sm:left-1/2 sm:-translate-x-1/2" />

                        <div className="relative space-y-8 sm:space-y-8 lg:space-y-9">
                            {methodologySteps.map((item, index) => (
                                <AnimatedCard
                                    delay={index * 0.15}
                                    key={item.number}
                                    className="relative grid min-w-0 grid-cols-[30px_minmax(0,1fr)] gap-x-3 sm:grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)] sm:gap-x-0"
                                >
                                    {/* Left content */}

                                    <div
                                        className={`col-start-2 min-w-0 w-full sm:col-start-1 sm:row-start-1 ${item.side === "left"
                                            ? "sm:pr-7 sm:text-right lg:pr-8"
                                            : "hidden sm:invisible sm:block sm:pl-7 lg:pl-8"
                                            }`}
                                    >
                                        {item.side === "left" && (
                                            <>
                                                <p className="text-sm tracking-[0.12em] text-[#0F66EA] sm:text-[14px]">
                                                    {item.step}
                                                </p>
                                                <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-3 sm:mt-5 w-full max-w-[455px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                                                    {item.description}
                                                </p>
                                            </>
                                        )}
                                    </div>

                                    {/* Number marker */}
                                    <div className="absolute left-0 top-0 z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center border border-[#0F66EA] bg-[#0A0D0B] text-[9px] font-normal text-[#0F66EA] sm:relative sm:col-start-2 sm:row-start-1 sm:mx-auto sm:h-[36px] sm:w-[36px]">
                                        {item.number}
                                    </div>

                                    {/* Right content */}

                                    <div
                                        className={`min-w-0 w-full sm:col-start-3 sm:row-start-1 ${item.side === "right"
                                            ? "col-start-2 sm:pl-5 sm:text-left lg:pl-4"
                                            : "hidden sm:invisible sm:block sm:pr-5 lg:pr-0"
                                            }`}
                                    >
                                        {item.side === "right" && (
                                            <>
                                                <p className="text-sm tracking-[0.12em] text-[#0F66EA] sm:text-[14px]">
                                                    {item.step}
                                                </p>
                                                <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-3 sm:mt-5 w-full max-w-[485px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                                                    {item.description}
                                                </p>
                                            </>
                                        )}
                                    </div>
                                </AnimatedCard>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full py-14 bg-[#060D1B] lg:py-20">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row px-6 sm:px-10 gap-8 lg:gap-15">
                    <div className="w-full space-y-4 text-center lg:sticky lg:top-24 lg:h-fit lg:w-1/2 lg:self-start lg:text-left">
                        <LeftAnimation>
                            <p className="mt-10 text-sm sm:text-base font-semibold text-[#0F66EA] uppercase">
                                What You Receive
                            </p>
                            <h2 className="mt-2 text-[#FFFFFF] lg:max-w-[490px]">
                                Complete ABDM WASA Deliverables
                            </h2>
                            <p className="mt-4 text-base sm:text-lg font-normal leading-[25px] md:leading-[31px] text-[#D1D1D1] lg:max-w-[450px]">
                                Everything your digital health application needs on the security side of NHA submission and ABDM certification.
                            </p>
                        </LeftAnimation>
                    </div>

                    <div className="flex-1">
                        <div className="relative mt-8">
                            <div className="absolute top-0 bottom-0 border-l-[2px] border-[#B1B1B114] shadow-[inset_3px_0_4px_0_#FFFFFFCF]"></div>
                            <div className="space-y-8 ">
                                {whatSetsUsApart.map((item, index) => (
                                    <AnimatedCard
                                        key={index}
                                        delay={index * 0.15}
                                        className="flex gap-10"
                                    >
                                        <div className="relative w-0"></div>
                                        <div className="flex gap-10 items-start">
                                            <div>
                                                <p className="text-base font-semibold text-[#0F66EA] tracking-[2px]">
                                                    {String(index + 1).padStart(2, "0")}
                                                </p>
                                            </div>
                                            <div className="space-y-1">
                                                <h3 className="text-lg text-[#FEFEFE]">{item.title}</h3>
                                                <p className="mt-2 text-sm leading-[23px] text-[#D1D1D1] lg:max-w-[580px]">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    </AnimatedCard>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-20 ">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[27px]">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#2F6BFF] sm:text-base">
                        Our Differentiators
                    </p>

                    <h2 className="mb-5 lg:max-w-[760px] leading-[1.45] text-white">
                        Why Choose ISECURION for ABDM WASA Testing?
                    </h2>

                    <p className="mb-10 lg:max-w-[850px] text-[16px] leading-[1.7] text-[#D1D1D1] sm:text-[17px] lg:mb-[50px]">
                        India&apos;s digital health companies trust ISECURION for ABDM WASA
                        testing - from Bangalore&apos;s health-tech startups to Mumbai&apos;s
                        insurance platforms and Delhi&apos;s hospital networks.
                    </p>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-[22px]">
                        {columns.map((col, i) => (
                            <div
                                key={i}
                                className="rounded-[14px] border border-[#18242F] bg-[#0E1623] px-5 py-7 sm:px-[26px] lg:py-[40px]"
                            >
                                <ul className="space-y-8 lg:space-y-[34px]">
                                    {col.map((item) => (
                                        <li key={item.title} className="flex items-start gap-4">
                                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#182331]">
                                                <Icon
                                                    icon={item.icon}
                                                    className="h-[20px] w-[20px] text-white"
                                                    aria-hidden
                                                />
                                            </span>
                                            <div className="min-w-0 lg:max-w-[420px]">
                                                <h3 className="mb-1.5 text-[15px] font-medium leading-snug text-white sm:text-base">
                                                    {item.title}
                                                </h3>
                                                <p className="text-[12.5px] leading-[1.7] text-[#D1D1D1] sm:text-[13px]">
                                                    {item.body}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <FAQSection
                title={
                    <>
                        Frequently Asked Questions -
                        <br className="hidden sm:block" />
                        ABDM WASA Testing
                    </>
                }
                description="Common questions from digital health companies across Bangalore, Mumbai, Delhi, and pan-India about ABDM WASA requirements for M1, M2, M3, M4 and beyond."
                faqs={faqs}
            />

            <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
                <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">

                    <div className="relative overflow-hidden rounded-t-[42px] pt-10">

                        <div className="relative z-10 space-y-5">
                            <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                                Ready to Get Your ABDM WASA Certificate?
                            </h3>

                            <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                                Partner with ISECURION - CERT-In empanelled, ISO 27001:2022 certified - for ABDM WASA testing across M1, M2, M3, M4 and beyond that is thorough, NHA submission-ready, and delivered on time.
                            </p>

                            <div className="flex flex-col gap-4 py-3 sm:flex-row">
                                <Link href="/company/contact" >
                                    <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                                        Schedule My WASA Testing
                                        <span><Icon icon="ep:right" width={20} /> </span>
                                    </button>
                                </Link>
                                <Link href="tel:+918861201570" target="_blank" >
                                    <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg px-5 py-3 text-base font-medium text-white border border-[#FFFFFF29]  transition-all duration-200 ">
                                        <span><Icon icon="andrsrxn:phone-incoming" width={20} /> </span>
                                        Call India (Bangalore): +91- 8861201570
                                    </button>
                                </Link>
                                <Link href="tel:+919830554255" target="_blank" >
                                    <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg px-5 py-3 text-base font-medium text-white border border-[#FFFFFF29]  transition-all duration-200">
                                        <span><Icon icon="andrsrxn:phone-incoming" width={20} /> </span>
                                        Call India (Kolkata): +91- 9830554255
                                    </button>
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </section>






        </div>
    )
}

export default page