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
import Image from "next/image";
import yes from "../../../assets/services/yes.svg";

const services = [
    "Volumetric Attack Simulation",
    "DNS & Protocol Testing",
    "Live Kill-Switch Safety Control",
    "ISP/CDN Provider Coordination",
    "Layer 7 Application Testing",
    "Pre-Agreed, Controlled Scope",
    "Existing Defence Validation",
    "Detailed Test Report & Fixes",
];

const STATS = [
    {
        value: "500+",
        label: "Global Clients Served",
        color: "text-[#0F66EA]",
    },
    {
        value: "10+",
        label: "Years of Experience",
        color: "text-[#C8912A]",
    },
    {
        value: "Zero",
        label: "Unplanned Outages Caused",
        color: "text-[#3B9E6A]",
    },
    {
        value: "2-4 Wk",
        label: "Typical Engagement Timeline",
        color: "text-[#E24B4A]",
    },
];

const questions = [
    "At what point did latency increase?",
    "Which infrastructure layer experienced pressure first?",
    "Which controls activated?",
    "Did traffic get filtered, or simply passed downstream?",
    "Did scaling mechanisms respond?",
    "Did legitimate users experience degradation?",
];

const finalQuestion = "How quickly did the environment recover?";

interface ContactFormData {
    email: string;
    companyName: string;
    city: string;
    phone: string;
    testingRequirement: string;
    requirement: string;
    turnstileToken: string;
}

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

    const objectives = [
        {
            icon: "material-symbols:sound-detection-loud-sound-outline",
            title: "Real-Time Detection",
            description: "Measure how quickly anomalous traffic is actually caught.",
        },
        {
            icon: "akar-icons:filter",
            title: "Filtering Effectiveness",
            description:
                "See whether malicious traffic is actually filtered or just passed through.",
        },
        {
            icon: "bx:layer",
            title: "Multi-Layer Testing",
            description:
                "Network, protocol, and application-layer scenarios validated together.",
        },
        {
            icon: "boxicons:bomb",
            title: "Evidence-Based Results",
            description:
                "Real time-to-detect and time-to-degrade data, not assumptions.",
        },
    ];

    const scopeOfWork = [
        {
            Icon: "ic:sharp-storefront",
            heading: "E-Commerce & Sale Events",
            description:
                "Peak sale periods and flash-sale traffic spikes make your platform an attractive target and a single point of revenue failure.",
        },
        {
            Icon: "boxicons:bank",
            heading: "Banks, NBFCs & FinTech",
            description:
                "Financial platforms face frequent extortion-driven DDoS attacks and carry strict regulatory uptime and reporting obligations.",
        },
        {
            Icon: "iconmind:game-controller-outline-regular",
            heading: "Online Gaming Platforms",
            description:
                "Gaming and esports platforms are a top DDoS target - competitors and disgruntled players routinely launch disruptive attacks.",
        },
        {
            Icon: "boxicons:message-bubble-code",
            heading: "API-Heavy SaaS Platforms",
            description:
                "APIs are frequently targeted with Layer 7 request floods that bypass traditional network-layer defences entirely.",
        },
        {
            Icon: "boxicons:bank",
            heading: "Government & Public Sector",
            description:
                "Government portals and critical infrastructure sites are recurring targets for hacktivist and state-linked DDoS campaigns.",
        },
        {
            Icon: "boxicons:mail-open",
            heading: "Received an Extortion Threat",
            description: `Organisations receiving ransom DDoS ("RDoS") threat emails need mitigation architecture in place before the deadline hits.`,
        },
        {
            Icon: "akar-icons:history",
            heading: "Prior Attack History",
            description:
                "Organisations previously hit by a DDoS attack face a high likelihood of repeat attempts from the same or copycat actors.",
        },
        {
            Icon: "charm:server",
            heading: "DNS or Critical Infrastructure",
            description:
                "DNS servers and core network infrastructure are high-value targets where an outage cascades across every dependent service.",
        },
        {
            Icon: "iconmind:compliance-outline-regular",
            heading: "Compliance-Driven Uptime",
            description:
                "RBI, SEBI, or CERT-In regulated entities where availability and incident reporting obligations demand demonstrable DDoS readiness.",
        },
    ];

    const testScenarios = [
        {
            heading: "Layer 3/4 Volumetric Floods",
        },
        {
            heading: "Layer 7 Application Attacks",
        },
        {
            heading: "DNS Query Flood Testing",
        },
        {
            heading: "Slow-Rate / Slowloris-Style Attacks",
        },
        {
            heading: "Bot-Driven Request Storms",
        },
        {
            heading: "API Endpoint Stress Testing",
        },
        {
            heading: "WAF & CDN Bypass Validation",
        },
        {
            heading: "Multi-Vector Combined Attacks",
        },
        {
            heading: "Failover & Auto-Scaling Validation",
        },
        {
            heading: "Time-to-Detect Measurement",
        },
        {
            heading: "Incident Response Drill Validation",
        },
        {
            heading: "Post-Test Resilience Reporting",
        },
    ];

    const dimensions = [
        {
            no: "01",
            title: "Volume Engineering",
            body: "Evaluate infrastructure behaviour as traffic volume increases progressively toward defined thresholds.",
            validates:
                "bandwidth utilisation, throughput, saturation points, scaling behaviour",
        },
        {
            no: "02",
            title: "Connection Engineering",
            body: "Assess how infrastructure handles large numbers of concurrent connections and connection-management pressure.",
            validates:
                "connection limits, session handling, load balancers, stateful infra",
        },
        {
            no: "03",
            title: "Request Engineering",
            body: "Simulate abnormal request patterns against web applications and APIs within agreed testing boundaries.",
            validates:
                "app-layer controls, rate limiting, API gateways, backend resources",
        },
        {
            no: "04",
            title: "Distribution Engineering",
            body: "Assess how traffic behaves across multiple network paths, regions, availability zones, or application instances.",
            validates: "load distribution, routing decisions, capacity balancing",
        },
        {
            no: "05",
            title: "Burst & Sustained Traffic",
            body: "Compare infrastructure response to sudden traffic spikes versus prolonged elevated demand.",
            validates:
                "autoscaling, queueing, resource exhaustion, recovery mechanisms",
        },
        {
            no: "06",
            title: "Legitimate vs Abnormal Traffic",
            body: "Assess whether defensive controls can distinguish legitimate users from suspicious traffic characteristics.",
            validates: "WAF, CDN, bot controls, rate limiting, mitigation logic",
        },
        {
            no: "07",
            title: "Failover Engineering",
            body: "Evaluate whether redundant infrastructure behaves as expected when primary capacity or components are stressed.",
            validates: "failover mechanisms, redundancy, service continuity",
        },
        {
            no: "08",
            title: "Recovery Engineering",
            body: "Measure what happens after the simulated event is reduced or stopped.",
            validates:
                "recovery time, resource normalisation, stale sessions, autoscaling",
        },
    ];

    const journey = [
        { icon: "lucide:shuffle", label: "Simulated Traffic" },
        { icon: "lucide:globe", label: "Edge / CDN" },
        { icon: "lucide:flame", label: "WAF / DDoS Controls" },
        { icon: "lucide:scale", label: "Load Balancer" },
        { icon: "lucide:code-xml", label: "API / Web Layer" },
        { icon: "lucide:cog", label: "Application" },
        { icon: "lucide:database", label: "Database / Critical Services" },
    ];

    const feedbackLoop = [
        "Observe",
        "Measure",
        "Detect",
        "Mitigate",
        "Failover",
        "Recover",
    ];

    const metrics = [
        { name: "Throughput", meaning: "Maximum sustainable traffic handled" },
        { name: "Latency", meaning: "User experience under stress" },
        { name: "Error Rate", meaning: "Application degradation" },
        { name: "Connection Utilisation", meaning: "Connection exhaustion risk" },
        { name: "CPU / Memory", meaning: "Infrastructure resource pressure" },
        { name: "Packet / Request Drop", meaning: "Effectiveness of controls" },
        {
            name: "Scaling Response",
            meaning: "Whether autoscaling reacts appropriately",
        },
        { name: "Mitigation Time", meaning: "Speed of defensive response" },
        { name: "Failover Time", meaning: "Effectiveness of redundancy" },
        { name: "Recovery Time", meaning: "How quickly services stabilise" },
        { name: "Legitimate Traffic Impact", meaning: "Business-user impact" },
        { name: "Saturation Point", meaning: "Infrastructure breaking threshold" },
    ];

    type Status = "ok" | "bad" | "warn" | null;

    const statusIcon = {
        ok: { icon: "mdi:check-circle", cls: "text-[#22b07d]" },
        bad: { icon: "mdi:close-circle", cls: "text-[#e5484d]" },
        warn: { icon: "mdi:minus-circle", cls: "text-[#f5a524]" },
    } as const;

    const columns = [
        { icon: "lucide:pen-tool", label: "ISECURION DDoS Testing" },
        { icon: "lucide:gauge", label: "Ordinary Load Testing" },
        { icon: "mdi:alert", label: "Waiting for a Real Attack" },
    ];

    const rows: {
        parameter: string;
        cells: { status: Status; text: string }[];
    }[] = [
            {
                parameter: "Traffic Pattern Simulated",
                cells: [
                    {
                        status: "ok",
                        text: "Real adversarial DDoS patterns, engineered across 8 dimensions",
                    },
                    { status: "bad", text: "Legitimate expected peak traffic only" },
                    { status: "ok", text: "Real, but uncontrolled and unplanned" },
                ],
            },
            {
                parameter: "Tests Detection & Response",
                cells: [
                    {
                        status: "ok",
                        text: "Yes - detection, alerting, mitigation all measured",
                    },
                    { status: "bad", text: "No - only measures raw capacity" },
                    { status: "ok", text: "Yes, but you find out the hard way" },
                ],
            },
            {
                parameter: "Business Impact of Test Itself",
                cells: [
                    { status: "ok", text: "None - controlled, scoped, agreed windows" },
                    { status: "ok", text: "None - designed to be safe" },
                    {
                        status: "bad",
                        text: "Real outage, real revenue and reputation loss",
                    },
                ],
            },
            {
                parameter: "Layer 7 Application Coverage",
                cells: [
                    { status: "ok", text: "Included" },
                    { status: "warn", text: "Only under expected load shapes" },
                    { status: "ok", text: "Whatever the attacker chooses to use" },
                ],
            },
            {
                parameter: "Traffic Engineering Depth",
                cells: [
                    {
                        status: "ok",
                        text: "Volume, connection, request & distribution engineered independently",
                    },
                    { status: "bad", text: "Single traffic shape only" },
                    { status: "warn", text: "Whatever pattern the attacker uses" },
                ],
            },
            {
                parameter: "Actionable Remediation Report",
                cells: [
                    { status: "ok", text: "Detailed, prioritised report provided" },
                    { status: "warn", text: "Capacity metrics only" },
                    { status: "bad", text: "Post-incident scramble, no advance plan" },
                ],
            },
            {
                parameter: "Best For",
                cells: [
                    {
                        status: null,
                        text: "Anyone who wants a real, evidence-based answer on resilience",
                    },
                    {
                        status: null,
                        text: "Capacity planning for legitimate traffic growth",
                    },
                    { status: null, text: "Nobody – included only for comparison" },
                ],
            },
        ];

    const GRID =
        "md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.25fr)_minmax(0,0.9fr)_minmax(0,0.95fr)]";

    const coverage = [
        {
            heading: "RBI & CERT-In Aligned Reporting",
            description:
                "Test reports and remediation documentation structured to support RBI cyber resilience expectations and CERT-In evidence requirements for regulated Indian entities.",
        },
        {
            heading: "ISP & Local Provider Coordination",
            description:
                "Mandatory pre-test coordination with Indian ISPs, hosting providers, and CDN vendors ensures the test isn't misclassified as a real attack and runs exactly as scoped.",
        },
        {
            heading: "Cost-Efficient Global Delivery",
            description:
                "US, UK, European, GCC, Singapore, and Australian clients access India-based DDoS testing expertise at a significantly more efficient cost structure than equivalent local specialists.",
        },
        {
            heading: "Regulated-Sector Awareness",
            description:
                "Test scoping for BFSI, healthcare, and government-adjacent environments accounts for RBI, CERT-In, DPDP, HIPAA, and GDPR-aligned handling expectations from the outset.",
        },
        {
            heading: "Signed Authorisation on Every Test",
            description:
                "Every DDoS test runs under a signed authorisation letter and defined rules of engagement, protecting you and confirming the test was explicitly commissioned and controlled.",
        },
        {
            heading: "Retesting After Remediation",
            description: `Once identified gaps are fixed, ISECURION offers focused retesting to confirm the remediation actually holds up against the same engineered traffic scenarios.`,
        },
    ];

    const engagementLifecycle = [
        {
            number: "01",
            title: "Scoping & Authorisation",
            description:
                "Define target systems, attack scenarios, test windows, and get formal sign-off from you.",
        },
        {
            number: "02",
            title: "Provider Coordination",
            description:
                "Notify and coordinate with your hosting, ISP, and CDN/WAF vendors ahead of the test.",
        },
        {
            number: "03",
            title: "Controlled Test Execution",
            description:
                "Run each agreed, engineered traffic scenario within the scoped window, with a live kill-switch active throughout.",
        },
        {
            number: "04",
            title: "Impact & Response Analysis",
            description:
                "Analyse observed availability impact, detection time, and how existing defences responded at every layer.",
        },
        {
            number: "05",
            title: "Reporting & Retest",
            description:
                "Deliver the resilience report with prioritised fixes; retest available once remediated.",
        },
    ];

    const engagementMilestones = [
        {
            number: "01",
            period: "Week 1",
            description:
                "Scope agreed & signed. Target systems, attack scenarios, and rules of engagement finalised.",
        },
        {
            number: "02",
            period: "Week 1-2",
            description:
                "Providers notified. Hosting, ISP, and CDN/WAF vendors informed and coordinated.",
        },
        {
            number: "03",
            period: "Week 2–3",
            description:
                "Test execution complete. Each agreed scenario run within its scoped window.",
        },
        {
            number: "04",
            period: "Week 3",
            description:
                "Analysis milestone. Impact, detection time, and defence performance evaluated.",
        },
        {
            number: "05",
            period: "Week 4",
            description:
                "Report delivered. Resilience report and prioritised remediation plan handed over.",
        },
    ];

    const regulatoryCoverage = [
        {
            icon: "lucide:landmark",
            title: "Banks, NBFCs & FinTech",
            description:
                "Availability resilience testing aligned with RBI/CERT-In evidence and reporting expectations.",
        },
        {
            icon: "lucide:route",
            title: "E-Commerce & Retail",
            description:
                "Pre-sale-event testing to validate checkout-flow resilience under adversarial traffic.",
        },
        {
            icon: "ic:outline-medical-information",
            title: "Gaming & Esports Platforms",
            description:
                "UDP-heavy volumetric testing tuned for competitive match-time scenarios.",
        },
        {
            icon: "lucide:rocket",
            title: "SaaS & API-First Platforms",
            description:
                "Layer 7 API-aware request-flood testing to assess rate-limiting and bot defences.",
        },
    ];

    const cards = [
        {
            title: "Without DDoS Testing",
            topBorder: "border-t-[#EF4444]",
            tile: "bg-[#eefcf6]",
            icon: "mdi:close-circle",
            iconCls: "text-[#EF4444]",
            items: [
                "Assumed resilience never actually validated in practice",
                "CDN/WAF configuration gaps discovered only during a real attack",
                "No baseline data on time-to-detect or time-to-degrade",
                "Layer 7 application weaknesses remain completely unknown",
                "No visibility into which infrastructure layer fails first",
                'First real DDoS incident becomes your very first "test"',
                "No documented evidence for RBI/CERT-In resilience expectations",
                "Incident response playbooks untested and unrehearsed",
                "Sale events and launches proceed with unknown risk exposure",
                "Remediation, if any, happens reactively after real damage is done",
            ],
        },
        {
            title: "With ISECURION Traffic Engineering & Testing",
            topBorder: "border-t-[#10B981]",
            tile: "bg-[#eefcf6]",
            icon: "mdi:check-circle",
            iconCls: "text-[#10B981]",
            items: [
                "Resilience validated against real, engineered adversarial traffic",
                "CDN/WAF configuration gaps found and fixed before it matters",
                "Clear time-to-detect and time-to-degrade metrics documented",
                "Layer 7 application weaknesses identified with concrete evidence",
                "Precise visibility into exactly which layer degrades first, and why",
                "First real attack is met with confidence, not surprise",
                "Documented test reports support RBI/CERT-In compliance evidence",
                "Incident response playbooks rehearsed under realistic conditions",
                "Sale events and launches proceed with known, managed risk",
                "Remediation prioritised and completed proactively, on your terms",
            ],
        },
    ];

    const whatSetsUsApart = [
        {
            title: "Test Scope & Rules of Engagement",
            description:
                "Signed authorisation document defining exact scenarios, targets, and windows.",
        },
        {
            title: "Attack Simulation Execution",
            description:
                "Controlled tests run across agreed volumetric, protocol, and Layer 7 scenarios.",
        },
        {
            title: "Resilience Metrics",
            description:
                "Documented time-to-detect, time-to-degrade, and availability impact data.",
        },
        {
            title: "Detailed Test Report",
            description:
                "Full narrative of each scenario, observed impact, and defence performance.",
        },
        {
            title: "Prioritised Remediation Plan",
            description:
                "Ranked recommendations to close identified resilience gaps.",
        },
        {
            title: "Compliance Mapping",
            description:
                "RBI, CERT-In, and SEBI-aligned documentation of resilience validation.",
        },
        {
            title: "Retest After Remediation",
            description:
                "Focused follow-up testing to confirm fixes actually hold under engineered traffic.",
        },
        {
            title: "Executive Debrief",
            description:
                "Findings walkthrough for leadership, framed in business risk terms.",
        },
    ];

    const faqs = [
        {
            question:
                "What is DDoS testing and how is it different from DDoS protection?",
            answer:
                "DDoS testing is a controlled, pre-agreed simulation of a Distributed Denial of Service attack, conducted to measure how your infrastructure, applications, and existing defences actually respond under real attack conditions. Unlike DDoS protection or mitigation services, which continuously defend live traffic, ISECURION's DDoS testing is a scheduled assessment engagement - similar to a penetration test - that produces a resilience report and remediation recommendations. ISECURION does not provide always-on DDoS protection or mitigation as a managed service.",
        },
        {
            question: "Is DDoS testing safe to run on production systems?",
            answer:
                "Yes, when performed correctly. ISECURION runs every DDoS test under a strict, pre-agreed scope, controlled attack volumes, defined start/stop windows, and a live kill-switch that immediately halts traffic if any unexpected impact occurs. Tests are typically scheduled during low-traffic windows and coordinated closely with your infrastructure, hosting, and ISP/CDN providers in advance.",
        },
        {
            question: "What types of DDoS attacks does ISECURION simulate?",
            answer:
                "ISECURION simulates Layer 3/4 volumetric floods (UDP, ICMP, SYN floods), protocol-level attacks, DNS query floods, and Layer 7 application-layer attacks such as HTTP/HTTPS floods and slow-rate attacks - tailored to the specific architecture and traffic patterns of your website, API, or network.",
        },
        {
            question: "Do we need existing DDoS protection in place before testing?",
            answer:
                "No. DDoS testing is valuable both before you have any protection in place - to establish a baseline of your current exposure - and after protection is deployed, to validate that your scrubbing provider, WAF, CDN, and failover mechanisms actually perform as expected under real attack traffic.",
        },
        {
            question: "How long does a DDoS testing engagement take?",
            answer:
                "A typical engagement runs 2-4 weeks end-to-end, covering scoping and authorisation, coordination with your hosting/CDN/ISP providers, the test execution window itself (usually a few hours per test scenario), and final reporting. Timelines vary based on the number of attack scenarios and environments in scope.",
        },
        {
            question: "What do we receive at the end of a DDoS test?",
            answer:
                "You receive a detailed resilience report covering each attack scenario executed, observed impact on availability and performance, how existing defences (if any) responded, time-to-detect and time-to-degrade metrics, and prioritised remediation recommendations to close identified gaps.",
        },
        {
            question:
                "Can DDoS testing help with RBI or CERT-In compliance requirements?",
            answer:
                "Yes. RBI's cybersecurity framework and CERT-In Directions expect regulated and critical-sector entities to periodically validate resilience against availability attacks, including DDoS. ISECURION's DDoS test reports and remediation documentation help demonstrate this validation as part of your broader compliance evidence.",
        },
        {
            question: "How is DDoS testing different from ordinary load testing?",
            answer:
                "Load testing measures how your systems perform under expected, legitimate peak traffic (such as a sale event). DDoS testing specifically simulates malicious, adversarial traffic patterns - designed to exhaust bandwidth, connections, or application resources the way a real attacker would - and evaluates your detection and mitigation response, not just raw capacity.",
        },
        {
            question: "Do you test Layer 7 application-layer DDoS resilience?",
            answer:
                "Yes. ISECURION simulates Layer 7 attacks such as HTTP/HTTPS floods, slow-rate request attacks, and bot-driven request storms targeting specific application endpoints, working alongside your WAF and rate-limiting controls to assess how they hold up under sustained pressure.",
        },
        {
            question: "Which industries commission DDoS testing most often?",
            answer:
                "Banks and fintech companies, e-commerce platforms ahead of sale events, online gaming platforms, government and public sector entities, and API-heavy SaaS platforms - typically as part of annual security assessment cycles or before a major product launch.",
        },
        {
            question:
                "Does ISECURION coordinate with our hosting provider or CDN before testing?",
            answer:
                "Yes. Prior coordination with your hosting provider, ISP, and CDN/WAF vendor is a mandatory part of ISECURION's testing methodology, both to obtain necessary authorisations and to avoid the test being misclassified as a real attack by upstream providers.",
        },
        {
            question:
                "Does ISECURION provide DDoS protection or mitigation services?",
            answer:
                "No. ISECURION specialises in DDoS testing and simulation - assessing and validating resilience - rather than providing always-on DDoS protection, scrubbing, or mitigation as a managed service. ISECURION's test reports and recommendations can be used to select or configure a suitable DDoS protection or CDN provider separately.",
        },
        {
            question: 'What is "Traffic Engineering" in a DDoS test?',
            answer:
                "Traffic Engineering means we deliberately shape and vary the simulated traffic - by volume, connection count, request pattern, and distribution across paths/regions - rather than sending one generic high-volume flood. This lets us isolate exactly which infrastructure layer (CDN, WAF, load balancer, application, database) starts to degrade first, and why, instead of just confirming that a large enough attack causes an outage.",
        },
        {
            question: "How is this different from a basic DDoS stress test?",
            answer:
                "A basic stress test typically reports one number, such as the traffic volume an environment can absorb. ISECURION's Traffic Engineering approach instead traces the full response chain: when latency began to increase, which layer felt pressure first, whether mitigation controls activated, whether traffic was filtered or passed through, whether autoscaling responded, and how quickly the environment recovered - giving you a resilience assessment, not just a breaking point.",
        },
        {
            question:
                "How can we get started with ISECURION's DDoS testing services?",
            answer:
                "Reach out via our Contact Page, fill the request form at the top of this page, call us at +91-88612 01570, or email info@isecurion.com. We will review your infrastructure, define a safe testing scope, and propose a tailored DDoS testing plan within 48-72 hours.",
        },
    ];

    return (
        <div className="bg-[#060D1B]">
            <section className="relative overflow-hidden py-10 lg:py-20 flex items-center  bg-[#000000]">
                <div className="absolute w-[650px] h-[650px] left-20 rounded-full blur-[200px] pointer-events-none bg-[#7D70F075]"></div>

                <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 px-6 sm:px-10 lg:grid-cols-[1.15fr_1.15fr] lg:gap-10 xl:gap-14">
                    <div className="flex-1">
                        <Animation>
                            <div className="space-y-4 text-center lg:text-left">
                                <p className="text-sm sm:text-base font-semibold text-[#7D70F0] uppercase">
                                    India's Trusted DDoS Testing Partner
                                </p>
                                <h1
                                    className="text-[#FFFFFF] animate-hero-reveal lg:max-w-[470px]"
                                    style={{ animationDelay: "550px" }}
                                >
                                    Traffic Engineering & DDoS Resilience Testing
                                </h1>
                                <p
                                    className="text-base sm:text-[17px] font-medium leading-[27px] sm:leading-[30px] md:leading-[32px] text-[#D1D1D1] lg:max-w-[500px] animate-hero-reveal"
                                    style={{ animationDelay: "700ms" }}
                                >
                                    ISECURION engineers realistic traffic conditions - volumetric,
                                    connection, request, and distribution patterns - to validate
                                    every layer of your resilience architecture, from edge to
                                    database. This isn't "how much traffic can we generate." It's{" "}
                                    <span className="text-white font-semibold">
                                        how does your entire network infrastructure respond when
                                        demand becomes abnormal.
                                    </span>
                                </p>
                            </div>
                        </Animation>

                        <Animation>
                            <div className="mt-6">
                                <ul className="mx-auto grid w-fit gap-y-2 lg:mx-0">
                                    {services.map((item, index) => (
                                        <AnimatedCard
                                            delay={index * 0.12}
                                            key={index}
                                            className="flex items-center justify-start gap-2 text-left text-sm font-normal text-[#D1D1D1] sm:text-[15px]"
                                        >
                                            <span className="h-[6px] w-[6px] shrink-0 bg-[#7D70F0]" />
                                            <span>{item}</span>
                                        </AnimatedCard>
                                    ))}
                                </ul>
                            </div>
                        </Animation>

                        <Animation>
                            <div
                                className="mt-8 flex flex-col items-center gap-4 lg:flex-row lg:items-start lg:justify-start animate-hero-reveal"
                                style={{ animationDelay: "1000ms" }}
                            >
                                <Link href="/company/contact">
                                    <button className="flex h-[54px] items-center justify-center gap-2 rounded-[10px] bg-white px-6 py-3.5 text-[15px] font-medium text-[#31435C] shadow-lg transition-all duration-200 hover:bg-gray-100 cursor-pointer">
                                        <span>Book a DDos Test</span>
                                        <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                                    </button>
                                </Link>
                                <Link href="#trafficEngineeringDimensions">
                                    <button className="flex h-[54px] items-center justify-center gap-2 rounded-[10px] border border-[#FFFFFF29] px-6 py-3.5 text-[15px] font-medium text-[#FFFFFF] cursor-pointer">
                                        <span>View Traffic Engineering Dimensions</span>
                                    </button>
                                </Link>
                            </div>
                        </Animation>
                    </div>

                    {/* right  */}
                    <div className="w-full flex-1 rounded-3xl  px-8 py-10 bg-[#202123]">
                        <div className="space-y-1">
                            <h3 className="text-lg sm:text-[20px] text-[#FFFFFF]">
                                Request a DDoS Test
                            </h3>
                            <p className="mt-2 text-base sm:text-[16px] text-[#D9D9D9]">
                                India · USA · UK · Europe · GCC · Singapore · Australia
                            </p>
                        </div>

                        <div className="">
                            <form
                                className="mt-6 space-y-4.5"
                                onSubmit={handleSubmit(submit)}
                            >
                                {/* WORK EMAIL & COMPANY NAME */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-[13px] text-[#FEFEFE] mb-1.5"
                                        >
                                            Work Email <span className="text-[#E24B4A]">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="youremail@gmail.com"
                                            className={`w-full h-[46px] rounded-[8px] outline-none bg-[#110404] border border-[#262D3D] px-3.5 text-[14px] text-[#D1D1D1] placeholder-gray-500 ${errors.email ? "border border-red-500" : ""}`}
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
                                            htmlFor="company-name"
                                            className="block text-[13px] text-[#FEFEFE] mb-1.5"
                                        >
                                            Company Name
                                        </label>
                                        <input
                                            id="company-name"
                                            type="text"
                                            placeholder="Company name"
                                            className="w-full h-[46px] rounded-[8px] bg-[#110404] border border-[#262D3D] px-3.5 text-[14px] text-[#D1D1D1] placeholder-gray-500 outline-none"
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
                                            placeholder="Phone Number (for quick callback)"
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
                                            htmlFor=""
                                            className="text-sm font-normal text-[#FEFEFE]"
                                        >
                                            Location <span className="text-[#E24B4A]">*</span>
                                        </label>
                                        <select
                                            name=""
                                            id=""
                                            className="text-sm font-normal px-3 py-3 py-3 w-full   rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D]"
                                            {...register("city", {
                                                required: "Location is required",
                                            })}
                                        >
                                            <option value="">Select Your Location</option>
                                            <optgroup label="India">
                                                <option>India - Bangalore</option>
                                                <option>India - Mumbai</option>
                                                <option>India - Delhi NCR</option>
                                                <option>India - Pune</option>
                                                <option>India - Hyderabad</option>
                                                <option>India - Chennai</option>
                                                <option>India - Other</option>
                                            </optgroup>
                                            <optgroup label="Global">
                                                <option>USA</option>
                                                <option>UK</option>
                                                <option>Singapore</option>
                                                <option>UAE - Dubai</option>
                                                <option>UAE - Abu Dhabi</option>
                                                <option>Australia</option>
                                                <option>Europe - Other</option>
                                                <option>GCC - Other</option>
                                                <option>Other</option>
                                            </optgroup>
                                        </select>
                                        {errors.city && (
                                            <p className="text-sm font-normal text-red-500">
                                                {errors.city.message}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor=""
                                            className="text-sm font-normal text-[#FEFEFE]"
                                        >
                                            Choose testing requirement{" "}
                                        </label>
                                        <select
                                            name=""
                                            id=""
                                            className="mt-2 text-sm font-normal px-3 py-3 py-3 w-full   rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border border-[#262D3D]"
                                            {...register("testingRequirement")}
                                        >
                                            <option value="">Choose testing requirement</option>
                                            <option>Baseline DDoS Readiness Assessment</option>
                                            <option>Volumetric (Layer 3/4) Attack Simulation</option>
                                            <option>Layer 7 / Application-Layer Testing</option>
                                            <option>
                                                Traffic Engineering / Resilience Validation
                                            </option>
                                            <option>
                                                Validate Existing DDoS Protection / CDN Setup
                                            </option>
                                            <option>Pre-Launch / Pre-Sale-Event Testing</option>
                                            <option>RBI / CERT-In Compliance-Driven Testing</option>
                                            <option>Other / Not Sure</option>
                                        </select>

                                        {errors.testingRequirement && (
                                            <p className="text-sm font-normal text-red-500">
                                                {errors.testingRequirement.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="mb-2 block text-[13px] font-medium leading-5 text-[#E7E7E7]"
                                        >
                                            Brief Requirement (optional)
                                        </label>

                                        <input
                                            id=""
                                            name=""
                                            type="text"
                                            placeholder=""
                                            className={`h-[43px] w-full rounded-[7px] border border-[#29292C] bg-[#090304] px-3 text-[13px] text-white outline-none placeholder:text-[#858585] ${errors.email ? "border border-red-500" : ""}`}
                                            {...register("requirement")}
                                        />
                                    </div>
                                </div>

                                {/* Captcha */}
                                <div className="mt-7">
                                    <div className="flex items-center gap-3">
                                        <Turnstile
                                            ref={turnstileRef}
                                            siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                                            onSuccess={(token) => setTurnstileToken(token)}
                                            onExpire={() => setTurnstileToken("")}
                                            onError={() => setTurnstileToken("")}
                                        />
                                    </div>
                                </div>

                                {/* TERMS & PRIVACY CHECKBOX */}
                                <div className="flex items-start gap-2.5 pt-1">
                                    <input
                                        id="consent"
                                        name="consent"
                                        type="checkbox"
                                        required
                                        className="mt-[2px] h-[14px] w-[14px] shrink-0 rounded-[2px] border border-[#A8A8A8] "
                                    />
                                    <label
                                        htmlFor="terms"
                                        className="text-[11px] leading-relaxed text-[#D1D1D1] max-w-[490px]"
                                    >
                                        By clicking submit below, you agree to our Terms of Use and
                                        Privacy Policy. Additionally, you consent to allow ISECURION
                                        Technology &amp; Consulting Pvt. Ltd. to store and process
                                        the personal information submitted above to provide you the
                                        content requested.
                                    </label>
                                </div>

                                {/* SUBMIT BUTTON */}
                                <button
                                    type="submit"
                                    className={`w-full h-[48px] mt-2 inline-flex items-center justify-center gap-2 rounded-[8px] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[15px] font-medium text-white border-[1.5px] border-[#00000000] transition-all duration-200 shadow-md shadow-[#0F66EA]/20 ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                                >
                                    <span>{loading ? "Getting" : "Request a DDos Test"}</span>
                                    <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className={`w-full bg-[#060D1B] py-12 sm:py-16 lg:py-[63px]`}>
                <div className="w-full border-y border-[#13304F] bg-[#081528]/60">
                    <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-8 lg:px-6 lg:py-[28px]">
                        <dl className="grid grid-cols-1 gap-x-6 gap-y-8 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-x-14">
                            {STATS.map((s, index) => (
                                <AnimatedCard
                                    delay={index * 0.15}
                                    key={s.value}
                                    className="min-w-0 lg:pl-0"
                                >
                                    <dt
                                        className={`${s.color} mb-2 text-[32px] font-medium leading-[1.1] sm:text-[35px] xl:text-[38px]`}
                                    >
                                        {s.value}
                                    </dt>
                                    <dd className="text-[12px] sm:text-[13px] font-light leading-[1.6] text-[#B1B2B4]">
                                        {s.label}
                                    </dd>
                                </AnimatedCard>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            <section className="relative bg-[#060D1B] pt-16 text-white sm:pt-18 lg:py-20">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    <Animation>
                        <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
                            {/* LEFT COLUMN: OVERVIEW */}
                            <div className="min-w-0">
                                <p className="text-center text-[14px] font-semibold uppercase leading-[18px] tracking-[0.2px] text-[#7D70F0] sm:text-base lg:text-left">
                                    Understanding DDoS Testing
                                </p>

                                <WordReveal
                                    text="What is DDoS Testing & Simulation?"
                                    className="mx-auto mt-4 max-w-[570px] text-center text-[28px] font-medium leading-[1.3] tracking-[-0.02em] text-white sm:text-[34px] lg:text-left lg:mx-0 lg:text-[36px] xl:text-[40px]"
                                ></WordReveal>

                                <div className="mx-auto mt-[22px] max-w-[525px] space-y-5 text-center text-[15px] font-normal leading-[1.72] text-[#D1D1D1] sm:text-[16px] lg:text-left lg:mx-0 lg:text-[16px] xl:text-[17px]">
                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "700ms" }}
                                        >
                                            A Distributed Denial of Service (DDoS) attack floods your
                                            website, API, or network with overwhelming traffic from
                                            thousands of compromised sources, exhausting bandwidth,
                                            connections, or application resources until legitimate
                                            users can no longer get through.
                                        </p>
                                    </Animation>

                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "800ms" }}
                                        >
                                            ISECURION's DDoS testing service safely simulates these
                                            conditions using engineered traffic patterns - not a
                                            single generic flood - to measure exactly how your
                                            infrastructure, and any existing defences you already
                                            have, behave across the network, protocol, and application
                                            (Layer 7) layers.
                                        </p>
                                    </Animation>

                                    <Animation>
                                        <p
                                            className="animate-hero-reveal"
                                            style={{ animationDelay: "900ms" }}
                                        >
                                            Whether you need a baseline readiness assessment for a
                                            platform with no protection in place, or full
                                            traffic-engineering validation of an existing CDN/WAF
                                            setup, ISECURION designs a testing programme matched to
                                            your architecture, risk tolerance, and budget - across
                                            India and globally.
                                        </p>
                                    </Animation>
                                </div>
                            </div>

                            {/* RIGHT COLUMN: OBJECTIVES */}
                            <div className="min-w-0">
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

                                                <p className="mt-1 max-w-[340px] text-[13px] leading-relaxed text-[#D1D1D1] sm:text-[14px]">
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
                    <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
                        <div className="max-w-2xl space-y-3 text-center lg:text-left">
                            <p className="text-sm sm:text-base font-semibold text-[#7D70F0] uppercase">
                                Who Needs DDoS Testing
                            </p>
                            <WordReveal
                                text="Is Your Business Exposed to DDoS Attacks?"
                                className="text-[#FFFFFF]"
                            ></WordReveal>
                            <Animation>
                                <p
                                    className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] max-w-[647px] animate-hero-reveal"
                                    style={{ animationDelay: "600ms" }}
                                >
                                    If you recognise any one of these situations, DDoS testing
                                    should be a priority - not an afterthought.
                                </p>
                            </Animation>
                        </div>
                        <div className="mt-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {scopeOfWork.map((item, index) => (
                                    <AnimatedCard
                                        delay={index * 0.2}
                                        key={index}
                                        className="relative flex flex-col justify-between p-5 space-y-4 rounded-lg bg-[#66666614] border border-[#0B15301F]  lg:pb-10"
                                    >
                                        <div className="absolute left-0 w-[2.5px] h-[23px] rounded-tr-2xl rounded-br-2xl bg-[#7D70F0]"></div>
                                        <div className="flex items-center justify-between gap-10">
                                            <h3 className="text-base sm:text-lg text-[#FFFFFF]">
                                                {item.heading}
                                            </h3>
                                            <span>
                                                <Icon
                                                    icon={item.Icon}
                                                    className="w-[25px] h-[25px] text-[#7D70F0]"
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

            <section className="bg-[#060D1B] py-8 sm:py-10 lg:py-12">
                <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    <LeftAnimation>
                        <div className="grid grid-cols-1 overflow-hidden lg:grid-cols-[44%_56%] min-h-[700px]">
                            {/* LEFT: STATISTICS */}

                            <div className="relative flex flex-col justify-center gap-8 border-l border-[#FFFFFF1A] bg-[#030707] px-7 py-10 sm:gap-10 sm:px-10 sm:py-12 lg:gap-8 lg:px-10 lg:py-10 xl:px-14">
                                {/* Vertical divider */}
                                <div className="absolute bottom-0 left-0 top-0 w-px bg-[#FFFFFF12]" />

                                {/* Statistic 1 */}
                                <AnimatedCard delay={0.3}>
                                    <div className="relative pl-5 sm:pl-7">
                                        <span className="absolute left-[-7px] top-[5px] h-4 w-4 rounded-full border-2 border-[#D1D5DB] bg-[#030707]" />

                                        <h3 className="text-[28px] font-semibold leading-none tracking-[1px] text-[#0F66EA] sm:text-[30px] lg:text-[30px]">
                                            500+
                                        </h3>
                                        <h4 className="mt-3 text-sm font-semibold leading-5 text-white sm:text-[15px]">
                                            Clients Served Globally
                                        </h4>
                                        <p className="mt-2 max-w-[290px] text-[13px] leading-[21px] text-[#D1D1D1] sm:text-[13px] sm:leading-[22px]">
                                            From startups to Fortune 500s, we help organizations
                                            across industries secure what matters most.
                                        </p>
                                    </div>
                                </AnimatedCard>

                                {/* Statistic 2 */}
                                <AnimatedCard delay={0.4}>
                                    <div className="relative pl-5 sm:pl-7">
                                        <span className="absolute left-[-7px] top-[5px] h-4 w-4 rounded-full border-2 border-[#D1D5DB] bg-[#030707]" />

                                        <h3 className="text-[28px] font-semibold leading-none tracking-[1px] text-[#0F66EA] sm:text-[30px] lg:text-[30px]">
                                            10+
                                        </h3>
                                        <h4 className="mt-3 text-sm font-semibold leading-5 text-white sm:text-[15px]">
                                            Years of Experience
                                        </h4>
                                        <p className="mt-2 max-w-[290px] text-[13px] leading-[21px] text-[#D1D1D1] sm:text-[13px] sm:leading-[22px]">
                                            A decade of hands-on expertise in cybersecurity, risk and
                                            resilience.
                                        </p>
                                    </div>
                                </AnimatedCard>

                                {/* Statistic 3 */}
                                <AnimatedCard delay={0.5}>
                                    <div className="relative pl-5 sm:pl-7">
                                        <span className="absolute left-[-7px] top-[5px] h-4 w-4 rounded-full border-2 border-[#D1D5DB] bg-[#030707]" />

                                        <h3 className="text-[28px] font-semibold leading-none tracking-[1px] text-[#0F66EA] sm:text-[30px] lg:text-[30px]">
                                            Zero
                                        </h3>
                                        <h4 className="mt-3 text-sm font-semibold leading-5 text-white sm:text-[15px]">
                                            Unplanned Outages Caused
                                        </h4>
                                        <p className="mt-2 max-w-[280px] text-[13px] leading-[21px] text-[#D1D1D1] sm:text-[13px] sm:leading-[22px]">
                                            Controlled testing with business continuity in focus.
                                        </p>
                                    </div>
                                </AnimatedCard>

                                <AnimatedCard delay={0.5}>
                                    <div className="relative pl-5 sm:pl-7">
                                        <span className="absolute left-[-7px] top-[5px] h-4 w-4 rounded-full border-2 border-[#D1D5DB] bg-[#030707]" />

                                        <h3 className="text-[28px] font-semibold leading-none tracking-[1px] text-[#0F66EA] sm:text-[30px] lg:text-[30px]">
                                            2-4 Wk
                                        </h3>
                                        <h4 className="mt-3 text-sm font-semibold leading-5 text-white sm:text-[15px]">
                                            Typical Engagement Timeline
                                        </h4>
                                        <p className="mt-2 max-w-[280px] text-[13px] leading-[21px] text-[#D1D1D1] sm:text-[13px] sm:leading-[22px]">
                                            Typical timeline from scoping to final reporting.
                                        </p>
                                    </div>
                                </AnimatedCard>
                            </div>

                            {/* RIGHT: DPO TEAM CONTENT */}
                            <RightAnimation>
                                <div className="flex flex-col justify-center bg-[#003833] px-6 py-9 sm:px-9 sm:py-11 md:px-10 lg:px-8 lg:py-10 xl:px-8 2xl:px-10 min-h-[700px]">
                                    <p className="text-[12px] sm:text-base font-semibold uppercase leading-5 text-[#0F66EA] ">
                                        ISECURION DDoS Testing Practice
                                    </p>

                                    <WordReveal
                                        text="Certified Testers, Not Just Attack Tools"
                                        className="mt-2 max-w-[520px] text-[24px] font-normal leading-[1.5] tracking-[-0.5px] text-white sm:text-[32px] md:text-[34px] lg:text-[30px] xl:text-[32px]"
                                    ></WordReveal>

                                    <p
                                        className="mt-8 max-w-[505px] text-[14px] font-normal leading-[25px] text-[#D1D1D1] sm:text-[15px] sm:leading-[25px] animate-hero-reveal"
                                        style={{ animationDelay: "1000ms" }}
                                    >
                                        ISECURION's DDoS testing team combines network security
                                        engineers and offensive security specialists who understand
                                        exactly how real attackers structure volumetric, protocol,
                                        and application-layer campaigns - and design engineered
                                        traffic scenarios that reflect genuine threat behaviour, not
                                        synthetic load tests dressed up as attacks.
                                    </p>

                                    <p
                                        className="mt-6 max-w-[505px] text-[14px] font-normal leading-[25px] text-[#D1D1D1] sm:text-[15px] sm:leading-[25px] animate-hero-reveal"
                                        style={{ animationDelay: "1200ms" }}
                                    >
                                        Deep experience testing BFSI, e-commerce, and gaming
                                        platforms - with every engagement built around a controlled,
                                        pre-agreed scope and a live kill-switch.
                                    </p>

                                    {/* Credentials */}
                                    <AnimatedCard>
                                        <div className="mt-4 flex flex-wrap gap-2">
                                            <span className="inline-flex min-h-[29px] items-center gap-1.5 rounded-full border border-[#FFFFFF24] bg-[#FFFFFF12] px-3 py-1 text-[10px] font-medium leading-4 text-[#E0F2FE] sm:text-[11px]">
                                                <Icon
                                                    icon="boxicons:certification-filled"
                                                    className="shrink-0 text-[12px]"
                                                />
                                                CERT-In Empanelled
                                            </span>

                                            <span className="inline-flex min-h-[29px] items-center gap-1.5 rounded-full border border-[#FFFFFF24] bg-[#FFFFFF12] px-3 py-1 text-[10px] font-medium leading-4 text-[#E0F2FE] sm:text-[11px]">
                                                <Icon
                                                    icon="fluent:ribbon-star-24-filled"
                                                    className="shrink-0 text-[12px]"
                                                />
                                                ISO 27001:2022 Certified
                                            </span>
                                        </div>
                                    </AnimatedCard>

                                    <div className="mt-3 flex flex-wrap gap-2">
                                        <span className="inline-flex min-h-[29px] items-center gap-1.5 rounded-full border border-[#FFFFFF24] bg-[#FFFFFF12] px-3 py-1 text-[10px] font-medium leading-4 text-[#E0F2FE] sm:text-[11px]">
                                            <Icon
                                                icon="bi:person-badge-fill"
                                                className="shrink-0 text-[12px]"
                                            />
                                            OSCP, CCNP Security, CEH
                                        </span>

                                        <span className="inline-flex min-h-[29px] items-center gap-1.5 rounded-full border border-[#FFFFFF24] bg-[#FFFFFF12] px-3 py-1 text-[10px] font-medium leading-4 text-[#E0F2FE] sm:text-[11px]">
                                            <Icon
                                                icon="mdi:map-marker"
                                                className="shrink-0 text-[13px]"
                                            />
                                            Bengaluru &amp; Kolkata Offices
                                        </span>
                                    </div>
                                </div>
                            </RightAnimation>
                        </div>
                    </LeftAnimation>
                </div>
            </section>

            <section className="relative w-full py-14 overflow-hidden bg-[#060D1B]">
                <Animation>
                    <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
                        <div className="max-w-2xl space-y-3 text-center lg:text-left">
                            <p className="text-sm sm:text-base font-semibold text-[#7D70F0] uppercase">
                                Test Scenarios
                            </p>
                            <WordReveal
                                text="DDoS Attack Scenarios We Simulate"
                                className="text-[#FFFFFF]"
                            ></WordReveal>
                            <Animation>
                                <p
                                    className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] max-w-[647px] animate-hero-reveal"
                                    style={{ animationDelay: "600ms" }}
                                >
                                    Every scenario is scoped, agreed, and scheduled with you in
                                    advance - nothing runs without sign-off.
                                </p>
                            </Animation>
                        </div>
                        <div className="mt-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {testScenarios.map((item, index) => (
                                    <AnimatedCard
                                        delay={index * 0.2}
                                        key={index}
                                        className="relative flex flex-col justify-between p-5 space-y-4 rounded-lg bg-[#66666614] border border-[#0B15301F] "
                                    >
                                        <div className="absolute left-0 w-[2px] h-[23px] rounded-tr-2xl rounded-br-2xl bg-[#7D70F0]"></div>
                                        <div className="flex items-center justify-between gap-10">
                                            <h3 className="text-base sm:text-lg text-[#FFFFFF]">
                                                {item.heading}
                                            </h3>
                                        </div>
                                    </AnimatedCard>
                                ))}
                            </div>
                        </div>
                    </div>
                </Animation>
            </section>

            <section
                id="trafficEngineeringDimensions"
                className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-[30px] "
            >
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[18px]">
                    <p className="mb-3 text-[14px] font-semibold uppercase tracking-[0.01em] text-[#7D70F0] sm:text-base">
                        Traffic Engineering Dimensions
                    </p>

                    <h2 className="mb-5 lg:max-w-[640px] text-white">
                        Eight Dimensions of Engineered Traffic
                    </h2>

                    <p className="mb-10 lg:max-w-[790px] text-[16px] leading-[1.8] text-[#D1D1D1] sm:text-[17px] lg:mb-[56px]">
                        Every engagement selects and combines the dimensions most relevant
                        to your architecture - not a single generic flood pattern.
                    </p>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {dimensions.map((d, index) => (
                            <AnimatedCard
                                delay={index * 0.15}
                                key={d.no}
                                className="relative rounded-[15px] border border-[#F1F5F926] bg-[#060D1B] p-5 lg:px-[21px] lg:py-[22px]"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute right-5 top-4 select-none text-[26px] font-bold leading-none text-[#0EA5E92E] sm:text-[28px]"
                                >
                                    {d.no}
                                </span>

                                <h3 className="mb-2.5 pr-12 text-[14px] font-bold leading-snug text-white sm:text-[15px]">
                                    {d.title}
                                </h3>

                                <p className="text-[12.5px] leading-[1.6] text-[#6B7280] sm:text-[12px] xl:text-[12.5px]">
                                    {d.body}
                                </p>

                                <div className="mt-3 rounded-md bg-[#0EA5E912] px-2.5 py-2.5 text-[12px] font-semibold leading-[1.45] text-white">
                                    <span className="font-bold text-white">Validates:</span>{" "}
                                    {d.validates}
                                </div>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-24 ">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[28px]">
                    {/* heading */}
                    <div className="text-center">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#7D70F0] sm:text-base">
                            The Traffic Journey
                        </p>
                        <h2 className="mb-6 text-white">
                            We&apos;re Not Testing One Server.
                            <br className="hidden sm:block" /> We&apos;re Testing the Whole
                            Journey.
                        </h2>
                        <p className="mx-auto max-w-[980px] text-[14px] leading-[1.9] text-[#D1D1D1] sm:text-[16px] lg:text-[17px]">
                            Modern infrastructure spans multiple layers - CDN, DNS, load
                            balancers, WAF, API gateways, application servers, and upstream
                            connectivity. Our simulations trace engineered traffic across
                            every one of them.
                        </p>
                    </div>

                    {/* journey flow */}
                    <ol className="mt-10 flex flex-col items-center gap-1 lg:mt-[76px] lg:flex-row lg:flex-wrap lg:justify-center lg:gap-x-3 lg:gap-y-4 xl:flex-nowrap">
                        {journey.map((step, i) => (
                            <AnimatedCard
                                delay={i * 0.15}
                                key={step.label}
                                className="flex flex-col items-center gap-1 lg:flex-row lg:gap-3"
                            >
                                <div className="flex min-h-[80px] w-[250px] flex-col items-center justify-center gap-2 rounded-[14px] border border-[#1f2638] bg-[#080d1a] px-4 py-3.5 text-center lg:w-auto">
                                    <Icon
                                        icon={step.icon}
                                        className="h-6 w-6 text-[#7D70F0]"
                                        aria-hidden
                                    />
                                    <span className="text-[12px] font-semibold leading-snug text-white">
                                        {step.label}
                                    </span>
                                </div>

                                {i < journey.length - 1 && (
                                    <Icon
                                        icon="mdi:chevron-right"
                                        className="rotate-90 text-2xl text-[#7D70F0] lg:rotate-0"
                                        aria-hidden
                                    />
                                )}
                            </AnimatedCard>
                        ))}
                    </ol>

                    {/* feedback loop */}
                    <div className="mt-12 text-center lg:mt-[56px]">
                        <p className="mb-6 text-[12px] font-bold uppercase tracking-[0.02em] text-[#7D70F0] lg:mb-[32px]">
                            The feedback loop we measure at every layer
                        </p>

                        <ul className="mx-auto flex flex-wrap items-center justify-center gap-x-2 gap-y-3">
                            {feedbackLoop.map((item, i) => (
                                <AnimatedCard
                                    delay={i * 0.15}
                                    key={item}
                                    className="flex items-center gap-2"
                                >
                                    <span className="rounded-full border border-[#10B98140] bg-[#10B98114] px-[17px] py-[7px] text-[12px] font-bold text-[#059669]">
                                        {item}
                                    </span>
                                    {i < feedbackLoop.length - 1 && (
                                        <Icon
                                            icon="mdi:arrow-right"
                                            className="text-base text-[#19b98a]"
                                            aria-hidden
                                        />
                                    )}
                                </AnimatedCard>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-16 lg:py-[80px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[30px]">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-[72px]">
                        {/* ---------------- LEFT ---------------- */}
                        <LeftAnimation>
                            <div className="min-w-0">
                                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#7C6CF0] sm:text-base">
                                    The Differentiator
                                </p>

                                <h2 className="mb-7 max-w-[540px] text-[30px] font-normal leading-[1.4] text-white sm:text-[36px] lg:text-[40px]">
                                    From Traffic Stress to Resilience Intelligence
                                </h2>

                                <div className="lg:max-w-[660px] space-y-8 text-[14.5px] leading-[1.95] text-[#D1D1D1] sm:text-[16px] lg:text-[17px]">
                                    <p>
                                        A generic stress test reports one number: &quot;the
                                        environment handled 500 Gbps.&quot; That tells you almost
                                        nothing about how you&apos;ll actually fare in a real
                                        incident.
                                    </p>
                                    <p>
                                        Our reporting instead traces the full chain of cause and
                                        effect across your infrastructure - turning a DDoS test into
                                        a genuine resilience assessment.
                                    </p>
                                </div>
                            </div>
                        </LeftAnimation>

                        {/* ---------------- RIGHT ---------------- */}

                        <div className="min-w-0 rounded-[18px] border border-[#262c3a] bg-[#DADADA05] px-5 py-6 sm:px-6">
                            <ul className="space-y-[11px]">
                                {questions.map((q, i) => (
                                    <AnimatedCard
                                        delay={i * 0.1}
                                        key={q}
                                        className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-white"
                                    >
                                        <Icon
                                            icon="mdi:chevron-right"
                                            className="mt-[2px] shrink-0 text-lg text-[#7D70F0]"
                                            aria-hidden
                                        />
                                        <span>{q}</span>
                                    </AnimatedCard>
                                ))}
                                <li className="flex items-start gap-2.5 text-[14px] font-bold leading-[1.5] text-[#059669]">
                                    <Icon
                                        icon="mdi:chevron-right"
                                        className="mt-[2px] shrink-0 text-lg text-[#059669]"
                                        aria-hidden
                                    />
                                    <span>{finalQuestion}</span>
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-[32px] lg:pb-[64px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[28px]">
                    {/* heading */}
                    <Animation>
                        <div className="text-center">
                            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#7D70F0] sm:text-base">
                                Resilience Metrics
                            </p>
                            <h2 className="mb-5 text-white">What We Actually Measure</h2>
                            <p className="mx-auto lg:max-w-[820px] text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[15px] lg:text-base">
                                Every engagement is scoped around the metrics that matter for
                                your architecture and business impact.
                            </p>
                        </div>
                    </Animation>

                    {/* table frame */}
                    <Animation>
                        <div className="mx-auto mt-10 max-w-[746px] rounded-[24px] border border-[#1b2231] bg-[#060D1B] p-3 sm:p-[22px] lg:mt-[56px]">
                            <table className="w-full border-collapse overflow-hidden">
                                <caption className="sr-only">
                                    Resilience metrics measured in each engagement
                                </caption>
                                <tbody>
                                    {metrics.map((m, i) => (
                                        <tr
                                            key={m.name}
                                            className="border-b border-[#E0DEE61F] odd:bg-[#121926] even:bg-[#272c37] last:border-b-0"
                                        >
                                            <th
                                                scope="row"
                                                className="w-[46%] px-3 py-[11px] text-left align-top text-[12px] font-bold leading-[1.5] text-[#0369A1] sm:w-[52%] sm:text-[13px]"
                                            >
                                                {m.name}
                                            </th>
                                            <td className="px-3 py-[11px] align-top text-[12px] leading-[1.5] text-[#D1D1D1] sm:text-[13px]">
                                                {m.meaning}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Animation>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-[28px] lg:pb-[64px]">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[26px]">
                    {/* heading */}
                    <div className="text-center">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#7C6CF0] sm:text-base">
                            Make the Right Decision
                        </p>
                        <h2 className="mx-auto mb-5 lg:max-w-[780px] text-white ">
                            DDoS Testing vs Ordinary Load Testing vs Waiting for a Real Attack
                        </h2>
                        <p className="mx-auto mb-10 max-w-[820px] text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[15px] lg:mb-[56px] lg:text-base">
                            Understand why a real DDoS simulation gives you answers the other
                            two approaches never will.
                        </p>
                    </div>

                    {/* table */}
                    <div
                        role="table"
                        aria-label="DDoS testing compared with load testing and waiting for a real attack"
                        className="overflow-hidden rounded-[18px] border border-[#1f2736] bg-[#080d18]"
                    >
                        {/* header (tablet and up) */}
                        <AnimatedCard>
                            <div role="row" className={`hidden md:grid ${GRID}`}>
                                <div
                                    role="columnheader"
                                    className="bg-[#1e2a3b] px-4 py-[18px] text-[12.5px] font-bold text-white"
                                >
                                    Parameter
                                </div>
                                {columns.map((c, i) => (
                                    <div
                                        key={c.label}
                                        role="columnheader"
                                        className={`flex items-center justify-center gap-2 px-3 py-[18px] text-center text-[12.5px] font-bold text-white ${i === 0
                                                ? "bg-[#0a6aa5]"
                                                : i === 1
                                                    ? "bg-[#131b29]"
                                                    : "bg-[#2b3445]"
                                            }`}
                                    >
                                        <Icon
                                            icon={c.icon}
                                            className="shrink-0 text-base"
                                            aria-hidden
                                        />
                                        <span>{c.label}</span>
                                    </div>
                                ))}
                            </div>
                        </AnimatedCard>

                        <AnimatedCard>
                            {rows.map((r) => (
                                <div
                                    key={r.parameter}
                                    role="row"
                                    className={`grid grid-cols-1 gap-4 border-t border-[#1f2736] px-5 py-5 first:border-t-0 md:gap-0 md:border-t md:p-0 md:first:border-t ${GRID}`}
                                >
                                    <div
                                        role="rowheader"
                                        className="min-w-0 text-[14px] font-bold leading-snug text-white md:flex md:items-center md:px-4 md:py-[18px] md:text-[12.5px]"
                                    >
                                        {r.parameter}
                                    </div>

                                    {r.cells.map((cell, i) => (
                                        <div
                                            key={i}
                                            role="cell"
                                            className={`min-w-0 md:flex md:border-l md:border-[#1f2736] md:px-3.5 md:py-[16px] ${cell.status
                                                    ? "md:items-start"
                                                    : "md:items-center md:justify-center md:text-center"
                                                } ${cell.status === null && i === 0
                                                    ? "font-bold text-[#0a7bc4]"
                                                    : "text-[#D1D1D1]"
                                                }`}
                                        >
                                            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#7d84a6] md:hidden">
                                                {columns[i].label}
                                            </span>

                                            <div
                                                className={`flex gap-2 text-[13px] leading-[1.5] md:text-[12.5px] ${cell.status
                                                        ? "items-start"
                                                        : "items-center md:justify-center"
                                                    }`}
                                            >
                                                {cell.status && (
                                                    <Icon
                                                        icon={statusIcon[cell.status].icon}
                                                        className={`mt-[1px] shrink-0 text-base ${statusIcon[cell.status].cls}`}
                                                        aria-hidden
                                                    />
                                                )}
                                                <span>{cell.text}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </AnimatedCard>
                    </div>
                </div>
            </section>

            <section className="relative w-full py-14 overflow-hidden bg-[#060D1B]">
                <Animation>
                    <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
                        <div className=" space-y-3 text-center lg:text-left">
                            <p className="text-sm sm:text-base font-semibold text-[#7D70F0] uppercase">
                                Coverage
                            </p>
                            <WordReveal
                                text="DDoS Testing - Across India & Globally"
                                className="text-[#FFFFFF] lg:max-w-[700px]"
                            ></WordReveal>
                            <Animation>
                                <p
                                    className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] lg:max-w-5xl animate-hero-reveal"
                                    style={{ animationDelay: "600ms" }}
                                >
                                    Controlled DDoS simulation and traffic engineering engagements
                                    for Indian platforms and global infrastructure, coordinated
                                    carefully with your local providers wherever your traffic
                                    originates.
                                </p>
                            </Animation>
                        </div>
                        <div className="mt-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {coverage.map((item, index) => (
                                    <AnimatedCard
                                        delay={index * 0.2}
                                        key={index}
                                        className="relative flex flex-col justify-between p-5 space-y-4 rounded-lg bg-[#66666614] border border-[#0B15301F]  lg:pb-10"
                                    >
                                        <div className="absolute left-0 w-[2.5px] h-[23px] rounded-tr-2xl rounded-br-2xl bg-[#7D70F0]"></div>
                                        <div className="flex items-center justify-between gap-10">
                                            <h3 className="text-base sm:text-lg text-[#FFFFFF] ">
                                                {item.heading}
                                            </h3>
                                        </div>
                                        <p className="text-[15px] font-normal leading-[24px] text-[#D1D1D1] max-w-[338px] lg:h-[100px]">
                                            {item.description}
                                        </p>
                                    </AnimatedCard>
                                ))}
                            </div>
                        </div>
                    </div>
                </Animation>
            </section>

            {/* ENGAGEMENT LIFECYCLE */}
            <section className="relative w-full overflow-hidden bg-[#060D1B] py-14 sm:py-16 lg:py-[72px]">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
                    {/* Section Heading */}
                    <Animation>
                        <div className="space-y-4 text-center lg:text-left">
                            <p className="text-[12px] font-medium uppercase tracking-wide text-[#7D70F0] sm:text-[16px]">
                                ENGAGEMENT LIFECYCLE
                            </p>

                            <WordReveal
                                text="How ISECURION Runs a DDoS Test"
                                className="text-[32px] font-medium leading-[1.3] tracking-[-0.5px] text-white sm:text-[36px] lg:text-[40px]"
                            ></WordReveal>

                            <p
                                className="max-w-[819px] text-[15px] font-normal leading-[25px] text-[#D1D1D1] sm:text-base sm:leading-[28px] lg:text-[18px] lg:leading-[31px] animate-hero-reveal"
                                style={{ animationDelay: "800ms" }}
                            >
                                A structured, safety-first process from scoping to a final
                                resilience report.
                            </p>
                        </div>
                    </Animation>

                    {/* Five Engagement Stages */}
                    <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5 lg:gap-x-6 lg:gap-y-0 xl:gap-x-8">
                        {engagementLifecycle.map((item, index) => (
                            <AnimatedCard
                                key={item.number}
                                delay={index * 0.12}
                                className="min-w-0"
                            >
                                <div className="flex h-full flex-col items-start">
                                    {/* Number and Arrow */}
                                    <div className="flex min-h-[28px] items-center gap-5">
                                        <span className="text-[17px] font-medium leading-none tracking-[3px] text-[#7D70F0]">
                                            {item.number}
                                        </span>

                                        {index < engagementLifecycle.length - 1 && (
                                            <Icon
                                                icon="akar-icons:arrow-right"
                                                className="text-[22px] text-[#A5A8B0]"
                                            />
                                        )}
                                    </div>

                                    {/* Stage Title */}
                                    <h3 className="mt-4 min-h-0 text-[16px] font-medium leading-[27px] text-[#F5F0E8] sm:text-[16px] lg:min-h-[54px] max-w-[150px]">
                                        {item.title}
                                    </h3>

                                    {/* Stage Description */}
                                    <p className="mt-2 text-[14px] font-normal leading-[24px] text-[#C3C5CD] lg:text-[14px] lg:leading-[24px] max-w-[195px] min-h-[100px]">
                                        {item.description}
                                    </p>

                                    {/* Timeline Badge */}
                                    <div className="mt-5 pt-0">
                                        <span
                                            className={`inline-flex min-h-[30px] items-center justify-center whitespace-nowrap rounded-[6px] border px-3.5 py-1 text-[13px] font-medium leading-5 ${index === engagementLifecycle.length - 1
                                                    ? "border-[#6F6C8F] bg-[#3B9E6A80] text-white"
                                                    : "border-[#6F6C8F] bg-[#514F6E40] text-white"
                                                }`}
                                        >
                                            {
                                                ["Week 1", "Week 1-2", "Week 2-3", "Week 3", "Week 4"][
                                                index
                                                ]
                                            }
                                        </span>
                                    </div>
                                </div>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* ENGAGEMENT MILESTONES & REGULATORY COVERAGE */}
            <section className="relative w-full overflow-hidden bg-[#060D1B] py-10 sm:py-12">
                <div className="pointer-events-none absolute bottom-0 left-1/4 h-32 w-64 rounded-full bg-[#0E1623] blur-3xl" />

                <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 md:gap-4 xl:gap-6">
                        {/* LEFT PANEL: ENGAGEMENT MILESTONES */}
                        <Animation>
                            <div className="h-full rounded-[9px] border border-[#FFFFFF0D] bg-[#0E1623] p-4 sm:p-5 lg:p-5 xl:p-[26px]">
                                {/* Eyebrow */}
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-8 shrink-0 bg-[#0F66EA]" />
                                    <p className="text-[13px] font-semibold uppercase tracking-[2px] text-[#0F66EA] sm:text-sm sm:tracking-[2.5px]">
                                        Typical Engagement Milestones
                                    </p>
                                </div>

                                <h2 className="mt-5 text-[21px] font-medium leading-[1.35] tracking-[-0.4px] text-white sm:text-[23px] lg:text-[20px] xl:text-[24px]">
                                    Key steps. Measurable outcomes.
                                </h2>

                                {/* Timeline */}
                                <div className="mt-7 grid grid-cols-[40px_minmax(0,1fr)] gap-x-3 sm:grid-cols-[44px_minmax(0,1fr)] sm:gap-x-4">
                                    {/* Number circles and vertical line */}
                                    <div className="relative flex flex-col items-center">
                                        <div className="absolute bottom-[35px] top-[35px] w-px bg-[#17416B]" />

                                        {engagementMilestones.map((item, index) => (
                                            <AnimatedCard
                                                delay={index * 0.18}
                                                key={item.number}
                                                className="relative z-10 flex min-h-[85px] w-full flex-1 items-start justify-center"
                                            >
                                                <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border border-[#5EB0EC] bg-[#050D1C] shadow-[inset_0_0_0_1px_#3B82F680,0_0_0_3px_#2E89E462] sm:h-[42px] sm:w-[42px]">
                                                    <span className="text-[12px] font-medium text-[#7D70F0]">
                                                        {item.number}
                                                    </span>
                                                </div>
                                            </AnimatedCard>
                                        ))}
                                    </div>

                                    {/* Period and milestone content */}
                                    <div className="flex min-w-0 flex-col">
                                        {engagementMilestones.map((item, index) => (
                                            <AnimatedCard
                                                delay={index * 0.1}
                                                key={item.number}
                                                className={`grid min-h-[85px] grid-cols-[68px_minmax(0,1fr)] gap-x-2 sm:grid-cols-[76px_minmax(0,1fr)] sm:gap-x-3 ${index !== engagementMilestones.length - 1
                                                        ? "border-b border-[#172338] pb-3"
                                                        : ""
                                                    }`}
                                            >
                                                <div className="pt-[30px]">
                                                    <p className="text-[12px] font-medium leading-5 text-[#7D70F0] sm:text-[13px]">
                                                        {item.period}
                                                    </p>
                                                </div>

                                                <div className="min-w-0 pt-4">
                                                    <p className="mt-1 max-w-none text-[12px] font-normal leading-[17px] text-[#D1D1D1] sm:text-[14px] sm:leading-[18px]">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </AnimatedCard>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Animation>

                        {/* RIGHT PANEL: REGULATORY COVERAGE */}
                        <Animation>
                            <div className="h-full rounded-[9px] border border-[#FFFFFF0D] bg-[#101724] p-4 sm:p-5 lg:p-5 xl:p-[26px]">
                                {/* Eyebrow */}
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-8 shrink-0 bg-[#0F66EA]" />
                                    <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-[#0F66EA] sm:text-sm sm:tracking-[2px]">
                                        Testing Focus by Industry Sector
                                    </p>
                                </div>

                                <h2 className="mt-5 text-[22px] font-normal leading-[1.35] tracking-[-0.4px] text-white sm:text-[25px] lg:text-[21px] xl:text-[25px]">
                                    Industry-aligned. Regulation-ready.
                                </h2>

                                <p className="mt-3 max-w-[500px] text-[12px] font-normal leading-[22px] text-[#D1D1D1] sm:text-[14px] sm:leading-[26px]">
                                    Test scenarios tuned to how each sector actually gets
                                    attacked.
                                </p>

                                {/* Sector Cards */}
                                <div className="mt-6 flex flex-col gap-3.5">
                                    {regulatoryCoverage.map((item) => (
                                        <AnimatedCard
                                            key={item.title}
                                            className="grid grid-cols-[38px_minmax(0,1fr)] items-center gap-3 rounded-[6px] border border-[#FFFFFF05] bg-gradient-to-r from-[#19243A] via-[#152F59] to-[#101D32] p-3 sm:grid-cols-[42px_minmax(0,1fr)] sm:gap-3.5 sm:p-3.5 xl:grid-cols-[42px_minmax(0,1fr)_minmax(0,0.95fr)] xl:gap-3.5"
                                        >
                                            {/* Icon */}
                                            <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border-2 border-[#13304F] bg-[#050D1C] sm:h-[42px] sm:w-[42px]">
                                                <Icon
                                                    icon={item.icon}
                                                    className="text-[17px] text-[#7D70F0]"
                                                />
                                            </div>

                                            {/* Sector and Regulations */}
                                            <div className="min-w-0 self-center">
                                                <h3 className="text-[13px] sm:text-[14px] font-medium leading-[19px] text-white sm:text-[12px]">
                                                    {item.title}
                                                </h3>
                                            </div>

                                            {/* Sector Description */}
                                            <div className="col-span-2 min-w-0 border-t border-[#929BFF94] pt-2.5 xl:col-span-1 xl:border-l xl:border-t-0 xl:pl-3 xl:pt-0">
                                                <p className="text-[10px] sm:text-[12px] font-normal leading-[19px] text-[#9DB4CF]">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </AnimatedCard>
                                    ))}
                                </div>
                            </div>
                        </Animation>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-10 sm:py-12 lg:py-24">
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-[26px]">
                    {/* heading */}
                    <div className="text-center">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.01em] text-[#7D70F0] sm:text-base">
                            Business Critical
                        </p>
                        <h2 className="mb-5 text-white">Why DDoS Testing Matters</h2>
                        <p className="mx-auto mb-10 max-w-[820px] text-[15px] leading-[1.8] text-[#D1D1D1] sm:text-[17px] lg:mb-[60px] lg:text-base">
                            An untested assumption of resilience is not the same thing as
                            actual resilience.
                        </p>
                    </div>

                    {/* cards */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-[20px]">
                        {cards.map((c) => (
                            <article
                                key={c.title}
                                className={`min-w-0 rounded-t-[18px] border-t-2 px-1 pt-5 sm:px-5 ${c.topBorder}`}
                            >
                                <div className="mb-5 flex items-center gap-3.5">
                                    <span
                                        className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[8px] ${c.tile}`}
                                    >
                                        <Icon
                                            icon={c.icon}
                                            className={`text-[22px] ${c.iconCls}`}
                                            aria-hidden
                                        />
                                    </span>
                                    <h3 className="text-[14px] font-bold leading-snug text-white sm:text-[15px]">
                                        {c.title}
                                    </h3>
                                </div>

                                <ul className="list-disc space-y-[9px] pl-[18px] marker:text-[#D1D1D1]">
                                    {c.items.map((item, i) => (
                                        <li
                                            key={item}
                                            className="text-[14px] leading-[1.6] text-[#D1D1D1] sm:text-[15px]"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full py-14 bg-[#060D1B]">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row px-6 sm:px-10 gap-8 lg:gap-15">
                    <div className="w-full space-y-4 text-center lg:sticky lg:top-24 lg:h-fit lg:w-1/2 lg:self-start lg:text-left">
                        <LeftAnimation>
                            <p className="mt-10 text-sm sm:text-base font-semibold text-[#7D70F0] uppercase">
                                What You Receive
                            </p>
                            <h2 className="mt-2 font-medium leading-[40px] md:leading-[55px] text-[#FFFFFF] sm:max-w-[490px]">
                                DDoS Testing Deliverables
                            </h2>
                            <p className="mt-3 text-base sm:text-[17px] text-[#D1D1D1] lg:max-w-[405px] leading-7">
                                A documented, evidence-based engagement - not just an attack
                                tool pointed at your IP.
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
                                                <p className="text-base font-semibold text-[#7D70F0] tracking-[2px]">
                                                    {String(index + 1).padStart(2, "0")}
                                                </p>
                                            </div>
                                            <div className="space-y-1">
                                                <h3 className="text-lg text-[#FEFEFE]">{item.title}</h3>
                                                <p className="mt-3 text-sm leading-[23px] text-[#D1D1D1] max-w-[410px]">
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

            <FAQSection
                title={
                    <>
                        Frequently Asked Questions -
                        <br className="hidden sm:block" />
                        DDoS Testing
                    </>
                }
                description="Common questions from organisations in India and globally about ISECURION's DDoS testing and traffic engineering services."
                faqs={faqs}
            />

            <section className="bg-[#000000] rounded-tr-[42px] rounded-tl-[42px]">
                <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
                    <div className="relative overflow-hidden rounded-t-[42px] pt-10">
                        <div className="relative z-10 space-y-5">
                            <h3 className="max-w-[500px] font-semibold text-white lg:leading-[45px] sm:text-[32px]">
                                Find Out Your Real DDoS Resilience - Before an Attacker Does
                            </h3>

                            <p className="max-w-[1040px] text-[16px] font-medium leading-7 text-[#D1D1D1] sm:text-[18px]">
                                Book a controlled DDoS test in India - Bangalore, Mumbai, Delhi,
                                Pune, Hyderabad - and globally across USA, UK, Europe, GCC,
                                Singapore, and Australia.
                            </p>

                            <div className="flex flex-col gap-4 py-3 sm:flex-row">
                                <Link href="/company/contact">
                                    <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110">
                                        Book a DDos Test
                                        <span>
                                            <Icon icon="ep:right" width={20} />{" "}
                                        </span>
                                    </button>
                                </Link>
                                <Link href="tel:+918861201570" target="_blank">
                                    <button className="flex gap-2 cursor-pointer items-center justify-center rounded-lg px-5 py-3 text-base font-medium text-white border border-[#FFFFFF29]  transition-all duration-200 ">
                                        <span>
                                            <Icon icon="andrsrxn:phone-incoming" width={20} />{" "}
                                        </span>
                                        Call India (Bangalore): +91- 8861201570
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

export default page;
