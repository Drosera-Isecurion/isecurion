"use client";
import { useRef, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import InsightCTA from "../../../components/ui/InsightCTA";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import { marketSocSebiServices } from "../../../services/api/contact";
import { useFormRedirect } from "../../../lib/formRedirect";
import heroBackground from "../../../assets/insights/market-soc-sebi/Group.png";
import Link from "next/link";
import FAQSection from "../../../components/sections/FAQSection";

interface ContactFormData {
    email: string;
    companyname: string;
    phoneNumber: string;
    need: string;
    city: string;
    consent: boolean;
    turnstileToken: string;
}

const fieldClassName =
    "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-2.5 text-xs text-white outline-none placeholder:text-[#858585] focus:border-[#527FC5]";

const reasons = [
    "Market SOC (MSOC) setup and monitoring",
    "Annual VAPT of trading systems, APIs and infrastructure",
    "Defined log retention and cyber incident reporting timelines",
];

const sectors = [
    "Sector 62",
    "Sector 18",
    "Sector 125",
    "Sector 132",
    "Noida Expressway",
    "Greater Noida",
];

const serviceAreas = [
    "Gurgaon / Gurugram",
    "Delhi",
    "Faridabad",
    "Ghaziabad",
    "Lucknow",
    "Agra",
];

const list = [
    "Why Noida and Delhi NCR businesses face unique cybersecurity challenges in 2026",
    "All VAPT and cybersecurity services ISECURION delivers from their Noida office",
    "Compliance frameworks - SOC 2, ISO 27001, DPDP Act, RBI, SEBI - applicable to Noida's key industries",
    "Answers to the most common VAPT and cybersecurity questions from Noida businesses",
    "Industries served - IT/ITeS, BFSI, fintech, edtech, BPO/KPO, pharma, manufacturing and government",
    "All Noida and NCR locations served - Sector 62, Sector 142, Noida Expressway, Greater Noida, and beyond",
];

const STATS = [
    {
        value: "500+",
        label: "VAPT Engagements Delivered",
        color: "text-[#0F66EA]",
    },
    {
        value: "CERT-In",
        label: "Empanelled - Govt Authorized Audits",
        color: "text-[#C8912A]",
    },
    {
        value: "10+",
        label: "Compliance Frameworks Covered",
        color: "text-[#3B9E6A]",
    },
    {
        value: "₹250Cr",
        label: "Max DPDP Act Penalty - Don't Risk It",
        color: "text-[#E24B4A]",
    },
];

const containerClassName = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12";


const noidaChallenges = [
    {
        id: 1,
        icon: "mdi:laptop",
        title: "India's BPO/KPO & IT/ITeS Capital",
        description: (
            <>
                Noida's Sector 62, Sector 63, Sector 125, and Noida Expressway
                corridor houses hundreds of IT/ITeS, BPO, KPO, and captive
                outsourcing centres processing sensitive data for US, UK, and
                European enterprises. Global clients now routinely require{" "}
                <span className="text-white font-semibold">
                    SOC 2 compliance, ISO 27001 certification,
                </span>{" "}
                and annual{" "}
                <span className="text-white font-semibold">
                    VAPT for IT/ITeS companies in Noida
                </span>{" "}
                as contract prerequisites.
            </>
        ),
    },
    {
        id: 2,
        icon: "mdi:school",
        title: "Edtech & Digital Learning Hub",
        description: (
            <>
                Noida hosts BYJU'S, Unacademy, and dozens of edtech companies
                handling personal data of millions of students and parents
                across India. The DPDP Act has placed Noida's edtech sector
                under direct regulatory scrutiny, requiring robust{" "}
                <span className="text-white font-semibold">
                    VAPT for edtech companies in Noida,
                </span>{" "}
                web application security testing, and DPDP Act compliance for
                all platforms processing minors' personal data.
            </>
        ),
    },
    {
        id: 3,
        icon: "mdi:cash-register",
        title: "Fintech & BFSI Growth Corridor",
        description: (
            <>
                Noida and Delhi NCR's financial corridor – spanning Sector 18,
                Connaught Place, and Nehru Place – hosts a dense concentration
                of NBFCs, microfinance institutions, and fintech startups. All
                require{" "}
                <span className="text-white font-semibold">
                    RBI IT Framework audit, SEBI CSCRF compliance,
                </span>{" "}
                and{" "}
                <span className="text-white font-semibold">
                    VAPT for BFSI companies in Noida
                </span>{" "}
                from CERT-In empanelled vendors as regulatory obligations.
            </>
        ),
    },
    {
        id: 4,
        icon: "mdi:cloud-off-outline",
        title: "Cloud-First Engineering at Scale",
        description: (
            <>
                Noida's technology corridor has one of the highest cloud
                workload concentrations in India, with AWS, Azure, and GCP
                adoption across every IT and BPO company.{" "}
                <span className="text-white font-semibold">
                    Cloud security assessment
                </span>{" "}
                – covering IAM misconfigurations, insecure APIs, and container
                vulnerabilities – is now a standard requirement for Noida's
                global-delivery engineering teams.
            </>
        ),
    },
    {
        id: 5,
        icon: "mdi:truck-outline",
        title: "Logistics, E-Commerce & Retail Tech",
        description: (
            <>
                Greater Noida and the Noida Expressway corridor hosts Snapdeal,
                Paytm Mall, and dozens of logistics and e-commerce technology
                companies processing high volumes of personal and transactional
                data.{" "}
                <span className="text-white font-semibold">
                    DPDP Act compliance, API security testing, and mobile app
                    penetration testing
                </span>{" "}
                are critical requirements for Noida's consumer tech ecosystem.
            </>
        ),
    },
    {
        id: 6,
        icon: "mdi:chart-line",
        title: "Government & Defence-Adjacent Ecosystem",
        description: (
            <>
                Noida and Delhi NCR's proximity to the national capital means
                a significant number of defence, intelligence-adjacent, and
                government IT contractors operate here.{" "}
                <span className="text-white font-semibold">
                    CERT-In empanelment
                </span>{" "}
                is mandatory for security audits of central government bodies
                and defence contractors – a requirement ISECURION meets as a
                nationally empanelled firm with a Noida office.
            </>
        ),
    },
];


const serviceTags = [
    { label: "VAPT", icon: "mdi:magnify" },
    { label: "Web App Pentest", icon: "mdi:web" },
    { label: "Mobile App Pentest", icon: "mdi:cellphone" },
    { label: "Network Pentest", icon: "mdi:lan" },
    { label: "API Security", icon: "mdi:code-json" },
    { label: "Cloud Security", icon: "mdi:cloud" },
    { label: "Red Team", icon: "mdi:target" },
    { label: "IoT Security", icon: "mdi:router-wireless" },
    { label: "SOC 2", icon: "mdi:shield-check" },
    { label: "ISO 27001", icon: "mdi:certificate" },
    { label: "DevSecOps", icon: "mdi:code-braces" },
    { label: "Managed SOC", icon: "mdi:monitor-dashboard" },
    { label: "Incident Response", icon: "mdi:fire" },
    { label: "vCISO", icon: "mdi:account-tie" },
];

const noidaServices = [
    {
        id: 1,
        icon: "mdi:magnify",
        title: "VAPT & Penetration Testing Services in Noida & Delhi NCR",
        description:
            "ISECURION combines deep manual exploitation with automated scanning to deliver actionable, compliance-ready results for NCR's most regulated and globally-delivery-oriented industries.",
        bullets: [
            <>
                <span className="text-white font-semibold">Web Application Penetration Testing Noida:</span> OWASP Top
                10, ASVS methodology. Critical for Noida's SaaS, edtech, e-commerce,
                and BFSI web platforms serving global clients.
            </>,
            <>
                <span className="text-white font-semibold">Mobile App Penetration Testing Noida:</span> iOS & Android
                testing per OWASP MASVS/MSTG. Essential for Noida's edtech apps,
                fintech platforms, and consumer applications under the DPDP Act.
            </>,
            <>
                <span className="text-white font-semibold">API Security Testing Noida:</span> REST, GraphQL, SOAP -
                OWASP API Top 10. Critical for Noida's IT/ITeS and BPO/KPO companies
                with extensive API-driven client delivery architectures.
            </>,
            <>
                <span className="text-white font-semibold">Network Penetration Testing Noida:</span> Internal and
                external infrastructure testing across Noida office networks, data
                centres, and BPO/KPO delivery floor environments.
            </>,
            <>
                <span className="text-white font-semibold">Cloud Security Assessment Noida:</span> AWS, Azure, GCP
                misconfiguration testing, IAM analysis, container security - covering
                NCR's cloud-native IT and BPO engineering teams.
            </>,
            <>
                <span className="text-white font-semibold">IoT Security Testing Noida:</span> Device firmware, OT/IT
                interfaces, and backend API security for Greater Noida's manufacturing
                and industrial companies.
            </>,
            <>
                <span className="text-white font-semibold">Vulnerability Assessment Delhi NCR:</span> Systematic
                scanning and prioritisation across the full IT estate - networks,
                applications, endpoints, and cloud - for all NCR locations.
            </>,
        ],
    },
    {
        id: 2,
        icon: "mdi:file-document-check",
        title: "SOC 2 Compliance – Noida's Most In-Demand International Standard",
        description:
            "SOC 2 compliance is the most requested international cybersecurity standard among Noida's IT/ITeS, BPO/KPO, and SaaS companies serving North American and UK enterprise clients. ISECURION delivers end-to-end SOC 2 readiness from their Sector 142 office - locally available in Noida without engaging Bangalore or Mumbai vendors.",
        bullets: [
            <>
                <span className="text-white font-semibold">SOC 2 Type I & Type II readiness:</span> Gap analysis
                against all five Trust Service Criteria for Noida's BPO, IT/ITeS, and
                SaaS companies processing client data under global contracts.
            </>,
            <>
                <span className="text-white font-semibold">Policy and controls implementation:</span> Security
                policies, access controls, incident response procedures, vendor
                management, and change management documentation aligned to SOC 2
                requirements.
            </>,
            <>
                <span className="text-white font-semibold">Evidence collection and audit support:</span> Structured
                evidence packages for Type I and Type II audits, reducing audit
                preparation time from months to weeks for Noida IT companies.
            </>,
            <>
                <span className="text-white font-semibold">Continuous compliance monitoring:</span> ISECURION's
                Vulnytics platform tracks SOC 2 control status in real time between
                annual audits - critical for BPO/KPO companies with ongoing client
                audit rights.
            </>,
            <>
                <span className="text-white font-semibold">Sales-cycle and contract-renewal alignment:</span> Fast-track
                SOC 2 programmes structured around enterprise deal timelines and
                contract renewals for Noida's global-delivery companies.
            </>,
        ],
    },
    {
        id: 3,
        icon: "mdi:target",
        title: "Red Team Assessment – Noida & Delhi NCR",
        description:
            "Advanced adversary simulation for Noida's enterprise IT/ITeS companies, BFSI firms, and government-adjacent contractors that need to understand how a sophisticated attacker would actually compromise their environment - beyond what standard VAPT reveals.",
        bullets: [
            <>
                APT-style attack simulation using real-world TTPs mapped to MITRE
                ATT&CK framework
            </>,
            <>
                Social engineering and phishing simulation targeting Noida and Delhi
                NCR office teams
            </>,
            <>
                Physical security testing for large BPO/KPO campuses and data centre
                environments
            </>,
            <>
                Purple team exercises to test and strengthen detection and response
                capabilities
            </>,
            <>
                Board-ready post-engagement reporting and remediation roadmap
            </>,
        ],
    },
    {
        id: 4,
        icon: "mdi:cog-outline",
        title: "DevSecOps Services – Noida & NCR",
        description:
            "Shift-left security for Noida's product engineering and software development teams - embedding security into CI/CD pipelines so vulnerabilities are caught at commit time, not in production. Critical for Noida's edtech, fintech, and SaaS companies with rapid release cycles.",
        bullets: [
            <>
                SAST and DAST integration into Jenkins, GitLab, GitHub Actions, and
                Azure DevOps pipelines
            </>,
            <>
                Container image scanning and runtime security (Trivy, Falco, Snyk)
            </>,
            <>
                Secret detection and exposure prevention in code repositories
            </>,
            <>
                Developer security training tailored for Noida engineering teams
            </>,
            <>
                Security gates and SLA-based remediation workflows via Vulnytics
            </>,
        ],
    },
    {
        id: 5,
        icon: "mdi:monitor",
        title: "Managed SOC Services – Noida & Delhi NCR",
        description:
            "24×7 Security Operations Centre monitoring, threat detection, and incident response for NCR enterprises - available as fully managed, in-house-assisted, or hybrid SOC models, without the capital expenditure of an in-house team.",
        bullets: [
            <>
                Round-the-clock monitoring with &lt;15 minute critical incident
                response SLA
            </>,
            <>
                AI-powered threat detection with MITRE ATT&CK-mapped detection rules
            </>,
            <>
                SIEM, log management, and cloud security monitoring across your entire
                environment
            </>,
            <>
                Monthly compliance dashboards for ISO 27001, SOC 2, RBI, DPDP Act,
                and SEBI CSCRF
            </>,
            <>
                On-site incident response deployment across all Noida sectors,
                Greater Noida, and Delhi NCR
            </>,
        ],
    },
    {
        id: 6,
        icon: "mdi:fire",
        title: "Incident Response Services – Noida & Delhi NCR",
        description:
            "Rapid response for active breaches, ransomware attacks, and data leak incidents affecting Noida and NCR businesses. ISECURION's DFIR team provides forensic investigation, containment, eradication, and recovery - with on-site deployment from Sector 142, Noida.",
        bullets: [
            <>
                Emergency incident triage and containment - on-site across Noida and
                NCR
            </>,
            <>
                Digital forensics with chain-of-custody evidence preservation for
                regulatory investigations
            </>,
            <>
                Ransomware recovery strategy and negotiation support
            </>,
            <>
                CERT-In mandatory 6-hour incident reporting compliance for Indian
                organisations
            </>,
            <>
                Post-incident root cause analysis and hardening roadmap
            </>,
        ],
    },
    {
        id: 7,
        icon: "mdi:account-tie",
        title: "vCISO Services – Noida & Delhi NCR",
        description:
            "Virtual CISO advisory for Noida's SaaS startups, BPO/KPO operators, edtech companies, and BFSI firms that need executive-level security leadership without a full-time hire - particularly relevant for Noida's growth-stage technology companies managing global client security obligations.",
        bullets: [
            <>
                Security strategy aligned to your Noida business growth and global
                delivery roadmap
            </>,
            <>
                Client-facing security reporting for Noida's BPO/KPO and IT/ITeS
                companies
            </>,
            <>
                Vendor risk management and third-party security assessment for global
                supply chains
            </>,
            <>
                Policy development for ISO 27001, SOC 2, DPDP Act, and RBI compliance
                readiness
            </>,
        ],
    },
];

const complianceFrameworks = [
    {
        id: 1,
        icon: "mdi:clipboard-list",
        title: "SOC 2 Compliance – Noida",
        description:
            "The de-facto standard for Noida's IT/ITeS, BPO/KPO, and SaaS companies serving North American and UK enterprise clients. SOC 2 Type I and Type II readiness, gap analysis, and audit preparation - the single most impactful compliance certification for retaining and winning global contracts from Noida. ISECURION delivers this locally from Sector 142.",
        badge: "SAAS / BPO / US & UK MARKET",
        badgeType: "blue",
    },
    {
        id: 2,
        icon: "mdi:certificate",
        title: "ISO 27001 Audit & Certification - Noida",
        description:
            "International ISMS standard required by global enterprise clients of Noida's IT/ITeS and BPO/KPO companies. ISECURION delivers ISO 27001 gap analysis, implementation, internal audit, and certification readiness for Noida companies - on timelines aligned to contract renewals and enterprise procurement calendars.",
        badge: "INTERNATIONAL",
        badgeType: "blue",
    },
    {
        id: 3,
        icon: "mdi:flag",
        title: "DPDP Act Compliance - Noida & UP",
        description:
            "Actively enforced in 2026. Noida's edtech, IT/ITeS, BPO/KPO, e-commerce, and BFSI companies process personal data of millions of Indians daily. Penalties up to ₹250 crore for non-compliance. ISECURION provides end-to-end DPDP Act gap assessments, technical safeguard implementation, and incident reporting compliance from their Noida office.",
        badge: "INDIA MANDATORY",
        badgeType: "yellow",
    },
    {
        id: 4,
        icon: "mdi:bank",
        title: "RBI IT Framework Audit - Noida & NCR",
        description:
            "Master Directions on IT for banks, NBFCs, and payment system operators. Delhi NCR's dense BFSI corridor - including Noida's Sector 18 and Connaught Place, New Delhi - requires CERT-In empanelled vendors for mandatory security audits. ISECURION is empanelled and experienced with BFSI security testing across NCR.",
        badge: "BFSI MANDATORY",
        badgeType: "yellow",
    },
    {
        id: 5,
        icon: "mdi:chart-bar",
        title: "SEBI CSCRF Audit – Delhi NCR",
        description:
            "Cybersecurity and Cyber Resilience Framework for SEBI-regulated entities - stockbrokers, depositories, and fund houses operating from Noida and Delhi NCR. Periodic penetration testing, incident reporting, and continuous monitoring mandatory for all SEBI-regulated entities. ISECURION is CERT-In empanelled and qualified for all SEBI CSCRF audits in NCR.",
        badge: "SEBI MANDATORY",
        badgeType: "yellow",
    },
    {
        id: 6,
        icon: "mdi:check-decagram",
        title: "CERT-In Empanelled Audits – UP & NCR",
        description:
            "CERT-In empanelment is mandatory for audits of Uttar Pradesh Government bodies, PSUs, central government contractors in Delhi, and organizations subject to RBI, SEBI, and UIDAI regulations. ISECURION is formally empanelled - qualifying for all government and regulated sector audits across Noida, Greater Noida, Delhi, and all UP locations.",
        badge: "INDIA MANDATORY",
        badgeType: "yellow",
    },
    {
        id: 7,
        icon: "mdi:card-account-details",
        title: "UIDAI Aadhaar Security Audit - NCR",
        description:
            "Authorized UIDAI Aadhaar security audits for AUAs, KUAs, and sub-AUAs in Uttar Pradesh and Delhi NCR - mandatory from a CERT-In empanelled vendor. Critical for Noida's banking, fintech, and edtech companies using Aadhaar-based authentication and eKYC in their platforms.",
        badge: "INDIA MANDATORY",
        badgeType: "yellow",
    },
    {
        id: 8,
        icon: "mdi:shield-lock",
        title: "DPDP Act – Special Focus: Edtech & Minor Data",
        description:
            "Noida's edtech companies face heightened DPDP Act obligations due to processing personal data of minors (students under 18). ISECURION provides specialist DPDP Act compliance assessments for edtech platforms - covering consent management, data minimization, parental consent mechanisms, and the additional safeguards required for processing children's data.",
        badge: "EDTECH CRITICAL",
        badgeType: "yellow",
    },
];


const industriesWeServe = [
    {
        id: 1,
        icon: "mdi:laptop",
        title: "IT / ITeS & BPO/KPO – Noida",
        description: (
            <>
                Noida's Sector 62, 63, 125, and Noida Expressway corridors are
                dominated by IT/ITeS delivery companies and BPO/KPO operators.
                ISECURION provides{" "}
                <span className="text-white font-semibold">
                    SOC 2 compliance, ISO 27001 audit, VAPT for IT/ITeS companies
                    in Noida,
                </span>{" "}
                and DPDP Act compliance – the complete compliance stack for
                retaining and winning global enterprise contracts from Noida.
            </>
        ),
    },
    {
        id: 2,
        icon: "mdi:school",
        title: "Edtech & Online Learning – Noida",
        description: (
            <>
                Noida hosts India's largest edtech companies handling millions
                of students' personal data. ISECURION provides specialist{" "}
                <span className="text-white font-semibold">
                    VAPT for edtech companies in Noida,
                </span>{" "}
                web application security testing, mobile app security, and
                DPDP Act compliance – including the heightened safeguards
                required for processing personal data of minors under Indian
                privacy law.
            </>
        ),
    },
    {
        id: 3,
        icon: "mdi:cellphone",
        title: "Fintech & NBFC – Noida & NCR",
        description: (
            <>
                Noida and Delhi NCR's fintech corridor hosts lending platforms,
                payment fintechs, and a high density of NBFCs. ISECURION
                provides{" "}
                <span className="text-white font-semibold">
                    VAPT for fintech companies in Noida, RBI IT Framework audit,
                    SEBI CSCRF compliance,
                </span>{" "}
                and DPDP Act assessments – mandatory regulatory requirements
                for NCR's BFSI and fintech ecosystem.
            </>
        ),
    },
    {
        id: 4,
        icon: "mdi:cart-outline",
        title: "E-Commerce & Logistics Tech – Greater Noida",
        description: (
            <>
                Greater Noida's logistics and e-commerce technology companies –
                including last-mile delivery platforms and B2C e-commerce
                players – process large volumes of personal and transactional
                data under the DPDP Act. ISECURION provides web application
                VAPT, API security testing, mobile app penetration testing,
                and DPDP Act compliance for NCR's consumer tech companies.
            </>
        ),
    },
    {
        id: 5,
        icon: "mdi:pill",
        title: "Pharma & Healthcare – Noida & NCR",
        description: (
            <>
                Noida's pharma cluster and Delhi NCR's healthcare companies
                handle sensitive patient and clinical data under the DPDP Act.
                ISECURION provides{" "}
                <span className="text-white font-semibold">
                    VAPT for pharma companies in Noida,
                </span>{" "}
                healthcare API security testing, EHR platform security, and
                DPDP Act compliance for NCR's pharma, hospital, and health-tech
                companies.
            </>
        ),
    },
    {
        id: 6,
        icon: "mdi:domain",
        title: "Government & Public Sector – UP & Delhi",
        description: (
            <>
                Uttar Pradesh Government bodies, Greater Noida Authority, and
                central government contractors in Delhi require{" "}
                <span className="text-white font-semibold">
                    CERT-In empanelled security companies by mandate.
                </span>{" "}
                ISECURION's Noida office provides rapid on-site deployment for
                government security audits, UIDAI Aadhaar audits, and CERT-In
                compliance engagements across UP and NCR.
            </>
        ),
    },
    {
        id: 7,
        icon: "mdi:cog",
        title: "Manufacturing & Industrial – Greater Noida",
        description: (
            <>
                Greater Noida's industrial corridor – including the Honda and
                Samsung manufacturing facilities and the Yamaha Surajpur plant –
                requires OT/IT security assessments and{" "}
                <span className="text-white font-semibold">
                    IoT security testing in Greater Noida
                </span>{" "}
                for connected manufacturing systems undergoing Industry 4.0
                digital transformation alongside ISO 27001 and DPDP Act
                compliance.
            </>
        ),
    },
    {
        id: 8,
        icon: "mdi:broadcast",
        title: "Media & Broadcasting – Noida",
        description: (
            <>
                Noida's Film City and the Sector 16A media corridor host major
                Indian news channels, OTT platforms, and digital media
                companies. These organizations handle subscriber personal data
                under the DPDP Act and face content delivery API security
                risks. ISECURION provides web application penetration testing,
                API security, and DPDP Act compliance for Noida's media and
                entertainment sector.
            </>
        ),
    },
];

const whyChoose = [
    {
        id: 1,
        icon: "mdi:map-marker",
        title: "Dedicated Noida Office at Sector 142 – On-Site Across All NCR Sectors",
        description:
            "ISECURION operates from 5006, 5th Floor, Nukleus Tower, Plot No. 29, Sector 142, Noida – strategically located on the Noida Expressway at the centre of the NCR technology corridor. On-site VAPT engagements across Sector 62, Sector 63, Sector 125, Sector 18, Greater Noida, and Delhi are delivered without travel overhead or scheduling lag. When Noida businesses search for VAPT companies near me, ISECURION is genuinely local.",
    },
    {
        id: 2,
        icon: "mdi:shield-check",
        title: "CERT-In Empanelled – Mandatory for Government, BFSI & Regulated Audits in UP & NCR",
        description:
            "CERT-In empanelment is a legal requirement for security audits of UP Government bodies, central government contractors in Delhi, and organizations subject to RBI, SEBI, and UIDAI regulations. ISECURION is formally empanelled – one of very few cybersecurity companies with a Noida office that are legally qualified for all regulated, government, and enterprise security audits across Uttar Pradesh and Delhi NCR.",
    },
    {
        id: 3,
        icon: "mdi:clipboard-check",
        title: "SOC 2 & ISO 27001 – Locally Delivered in Noida for NCR's Global-Delivery Companies",
        description:
            "SOC 2 and ISO 27001 are contractual requirements for Noida's BPO/KPO and IT/ITeS companies. Until ISECURION opened their Noida office, NCR companies had to engage vendors from Bangalore or Mumbai for these programmes – adding cost, timezone friction, and response delays. ISECURION delivers both locally from Sector 142, Noida, on timelines aligned to client contract cycles and renewals.",
    },
    {
        id: 4,
        icon: "mdi:apps",
        title: "End-to-End Coverage – VAPT, Compliance & Managed Security Under One Roof",
        description:
            "Most security vendors in Noida focus on either pentesting or compliance – not both. ISECURION delivers the full stack from a single Noida-based CERT-In empanelled partner: VAPT, web application penetration testing, mobile app pentesting, API security, cloud security, red team, IoT security, DevSecOps, managed SOC, incident response, vCISO, SOC 2, ISO 27001, DPDP Act, RBI, SEBI CSCRF, and UIDAI Aadhaar audit.",
    },
    {
        id: 5,
        icon: "mdi:chart-line",
        title: "Vulnytics – Real-Time Compliance Visibility for NCR Clients",
        description:
            "ISECURION's proprietary Vulnytics platform gives Noida clients a live dashboard of vulnerability posture, remediation progress, and compliance status across SOC 2, ISO 27001, DPDP Act, RBI, and SEBI CSCRF – not just a PDF report once a year. Continuous compliance visibility is particularly valuable for Noida's BPO/KPO and IT/ITeS companies managing ongoing client audit obligations throughout the year.",
    },
    {
        id: 6,
        icon: "mdi:trophy",
        title: "24-Hour Proposal Turnaround – Walk-In Welcome at Sector 142",
        description:
            "ISECURION provides free scoping consultations and a detailed engagement proposal within 24 hours. Our Noida team at Nukleus Tower, Sector 142 welcomes in-person discussions – an advantage for NCR's business culture where face-to-face engagement before major security contracts is preferred.",
    },
];

const noidaLocations = [
    {
        id: 1,
        title: "Sector 142, Noida Expressway (Office)",
        description:
            "ISECURION Noida office at Nukleus Tower. All VAPT, SOC 2, ISO 27001, DPDP Act, RBI, and SEBI services available on-site.",
    },
    {
        id: 2,
        title: "Sector 62 / Sector 63",
        description:
            "VAPT and SOC 2 compliance for Noida's largest IT/ITeS and BPO/KPO cluster. ISO 27001 audit on enterprise contract timelines.",
    },
    {
        id: 3,
        title: "Sector 125 / Sector 132",
        description:
            "Cybersecurity for Sector 125 and 132's IT companies and corporate offices. Web app pentesting, cloud security, and DevSecOps.",
    },
    {
        id: 4,
        title: "Sector 18 / Sector 16",
        description:
            "VAPT for Sector 18's BFSI, fintech, and retail companies. RBI IT Framework audit and SEBI CSCRF compliance.",
    },
    {
        id: 5,
        title: "Sector 1 / Sector 2 (Noida Phase 1)",
        description:
            "Security audits for Noida Phase 1's government offices and established corporates. CERT-In empanelled VAPT and compliance.",
    },
    {
        id: 6,
        title: "Greater Noida / Knowledge Park",
        description:
            "Cybersecurity for Greater Noida's IT companies, educational institutions, and manufacturing enterprises. IoT security and VAPT.",
    },
    {
        id: 7,
        title: "Noida Extension / Greater Noida West",
        description:
            "VAPT and DPDP Act compliance for Noida Extension's growing technology and consumer tech companies. API security and cloud testing.",
    },
    {
        id: 8,
        title: "Gurgaon / Gurugram",
        description:
            "VAPT, SOC 2, and ISO 27001 for Gurgaon’s technology corridor. Cyber City, DLF Phases, and Udyog Vihar IT companies covered.",
    },
    {
        id: 9,
        title: "Delhi",
        description:
            "Security audits for Delhi's government bodies, central PSUs, banks, and corporate headquarters. CERT-In empanelled audits.",
    },
    {
        id: 10,
        title: "Faridabad",
        description:
            "Network VAPT and IoT security for Faridabad's manufacturing and industrial companies. ISO 27001 for industrial exporters.",
    },
    {
        id: 11,
        title: "Ghaziabad",
        description:
            "Cybersecurity and DPDP Act compliance for Ghaziabad's SME manufacturing and technology companies. Network and cloud security.",
    },
    {
        id: 12,
        title: "Lucknow / UP",
        description:
            "VAPT and CERT-In empanelled audits for Lucknow's UP Government bodies, BFSI companies, and growing IT sector.",
    },
];

const faqs = [
    {
        question: "Which is the best VAPT company in Noida?",
        answer: (
            <>
                ISECURION is a CERT-In empanelled VAPT company with a dedicated office at Nukleus Tower, Sector 142, Noida. With 500+ VAPT engagements nationally, ISO 27001:2022 certification, and clients across IT/ITeS, BPO/KPO, BFSI, pharma, and government, ISECURION is among the top penetration testing companies in Noida. The key differentiator for Noida clients is the combination of a genuine local office on the Noida Expressway, CERT-In empanelment - required for RBI, SEBI CSCRF, UIDAI, and government audits - and the full range of compliance services including SOC 2, ISO 27001, and DPDP Act, all available locally without engaging an out-of-NCR vendor.
            </>
        ),
    },
    {
        question: "Does ISECURION offer SOC 2 compliance in Noida?",
        answer: (
            <>
                Yes. ISECURION provides end-to-end SOC 2 Type I and Type II compliance programmes for Noida's IT/ITeS, BPO/KPO, and SaaS companies from their Sector 142 office. SOC 2 is the single most impactful compliance certification for Noida's global-delivery companies - it is contractually required by most North American and UK enterprise clients of Noida's BPO and IT/ITeS companies. ISECURION delivers SOC 2 gap analysis, policy and controls implementation, evidence collection, and audit readiness on timelines aligned to contract renewals and enterprise sales cycles. Contact info@isecurion.com or +91-88612-01570 for a free SOC 2 readiness assessment from our Noida office.
            </>
        ),
    },
    {
        question: "Is CERT-In empanelment required for VAPT in Noida and Uttar Pradesh?",
        answer: (
            <>
                CERT-In empanelment is mandatory for security audits of Uttar Pradesh Government bodies, central government contractors in Delhi NCR, and organizations subject to RBI, SEBI, and UIDAI regulatory frameworks. In practice, this means NBFCs and banks in Noida (RBI IT Framework), stockbrokers and fund houses (SEBI CSCRF), and any entity requiring a UIDAI Aadhaar security audit must use a CERT-In empanelled vendor. ISECURION is formally empanelled and is one of the very few cybersecurity companies with a Noida office that are legally qualified for all regulated, government, and enterprise security audits in Uttar Pradesh and Delhi NCR.
            </>
        ),
    },
    {
        question: "Does ISECURION offer on-site VAPT services in Noida?",
        answer: (
            <>
                Yes. ISECURION has a dedicated office at 5006, 5th Floor, Nukleus Tower, Plot No. 29, Sector 142, Noida and offers on-site security engagements across all Noida locations including Sector 62, Sector 63, Sector 125, Sector 132, Sector 18, Sector 16, and Greater Noida - with no additional travel charges for Noida-based clients. For Delhi NCR locations including Gurgaon, Delhi, Faridabad, and Ghaziabad, on-site engagement is available with standard travel provisions. Walk-ins are welcome at the Sector 142 office for initial consultations. Call +91-88612-01570 to schedule.
            </>
        ),
    },
    {
        question: "What VAPT services are mandatory for BPO and IT/ITeS companies in Noida?",
        answer: (
            <>
                For Noida's BPO/KPO and IT/ITeS companies, the following security standards are typically required: (1) SOC 2 Type II - contractually required by most North American enterprise clients; (2) ISO 27001 certification - required by European and UK enterprise clients; (3) Annual VAPT - covering web applications, APIs, network infrastructure, and cloud environments; (4) DPDP Act compliance - mandatory for processing personal data of Indian citizens; (5) Cloud security assessment - required for AWS, Azure, or GCP environments processing client data. ISECURION delivers all of these from a single CERT-In empanelled engagement, with compliance evidence mapped across multiple frameworks simultaneously using their Vulnytics platform.
            </>
        ),
    },
    {
        question: "What is the DPDP Act and how does it affect Noida edtech and IT companies?",
        answer: (
            <>
                The Digital Personal Data Protection (DPDP) Act 2023 is India's primary data privacy law, actively enforced in 2026 with penalties up to ₹250 crore. For Noida's edtech companies specifically, the DPDP Act has particular significance because they process personal data of minors (student users under 18) - which attracts additional obligations around parental consent, data minimization, and enhanced safeguards. For IT/ITeS and BPO/KPO companies, the DPDP Act requires technical security measures including VAPT for any system processing personal data of Indian citizens on behalf of clients. ISECURION provides DPDP Act gap assessments, technical safeguard implementation, and CERT-In incident reporting compliance specifically tailored for Noida's edtech, IT/ITeS, and BPO/KPO companies.
            </>
        ),
    },
    {
        question: "Does ISECURION offer ISO 27001 certification support in Noida?",
        answer: (
            <>
                Yes. ISECURION provides complete ISO 27001 certification support for Noida businesses from their Sector 142 office - from gap analysis and risk assessment, through ISMS policy development, control implementation, and internal audit, to certification body audit preparation. ISO 27001 is required by European and UK enterprise clients of Noida's IT/ITeS and BPO/KPO companies, and is increasingly required as a baseline alongside SOC 2 for North American clients too. ISECURION delivers ISO 27001 certification readiness on timelines aligned to contract renewals and enterprise procurement requirements. Contact info@isecurion.com or +91-88612-01570 for a free readiness assessment.
            </>
        ),
    },
    {
        question: "Can a single engagement cover SOC 2, ISO 27001, and DPDP Act compliance?",
        answer: (
            <>
                Yes - and this is a critical capability for Noida's BPO/KPO and IT/ITeS companies managing multiple simultaneous compliance obligations. A single VAPT engagement from ISECURION can generate compliance evidence simultaneously mapped to SOC 2 (Trust Service Criteria), ISO 27001 (Annex A controls), and DPDP Act (technical safeguards). ISECURION's Vulnytics platform maintains this multi-framework evidence mapping in real time, significantly reducing the total compliance cost and effort for Noida companies that would otherwise need separate vendors and separate engagements for each framework. This is particularly valuable for mid-size IT/ITeS companies in Noida managing three or four compliance frameworks simultaneously for different global clients.
            </>
        ),
    },
    {
        question: "How long does a VAPT engagement take for a Noida IT company?",
        answer: (
            <>
                VAPT timelines for Noida IT companies depend on scope and complexity. A focused web application penetration test for a single application typically takes 5-10 business days including reporting. A comprehensive VAPT covering web apps, mobile apps, APIs, and cloud infrastructure may take 3-6 weeks. A full SOC 2 Type II readiness engagement typically runs 8-16 weeks depending on the starting maturity level. ISECURION provides a detailed timeline in the engagement proposal, delivered within 24 hours of the initial consultation. Contact info@isecurion.com or +91-88612-01570 to start, or walk in to our Nukleus Tower, Sector 142 office.
            </>
        ),
    },
    {
        question: "Which are the best VAPT providers in Noida for SaaS and IT companies?",
        answer: (
            <>
                ISECURION is among the best VAPT providers in Noida for SaaS and IT/ITeS companies, particularly those in Sector 62, Sector 125, Sector 142, and the Noida Expressway corridor targeting North American, UK, and European enterprise clients. ISECURION provides web application penetration testing, API security testing, cloud security assessment, SOC 2 Type II readiness, ISO 27001 certification support, and DPDP Act compliance - all locally in Noida from their Sector 142 office. Engagements are structured to fit enterprise sales timelines, contract renewals, and investor due diligence schedules. Contact info@isecurion.com or +91-88612-01570 for a free consultation.
            </>
        ),
    },
];



function CheckIcon() {
    return (
        <span className="mt-[2.5px] flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full bg-[#A4C75F]">
            <svg viewBox="0 0 12 12" className="h-[10.5px] w-[10.5px]" fill="none">
                <path
                    d="M2.5 6.2l2.2 2.2 4.8-4.8"
                    stroke="#0f0c0c"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </span>
    );
}


function page() {
    const [turnstileToken, setTurnstileToken] = useState("");
    const { success, failure } = useFormRedirect();
    const [loading, setLoading] = useState(false);
    const turnstileRef = useRef<TurnstileInstance>(null);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>({
        mode: "onChange",
    });
    // this is the api calling
    const submit = async (data: ContactFormData) => {
        setLoading(true);
        try {
            const response = await marketSocSebiServices({ ...data, turnstileToken });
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
        <div className="min-h-screen overflow-hidden bg-[#050B16] text-white">
            <section
                className="relative bg-cover bg-center pb-10"
                style={{ backgroundImage: `url(${heroBackground.src})` }}
            >
                <div className="mx-auto max-w-7xl lg:px-3">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#12467A]/20 blur-[100px]"
                    />
                    <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-9 sm:px-6 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-8 lg:py-14">
                        <div className="col-span-full">
                            <InsightBreadcrumb currentPage="Best VAPT & Penetration Testing Company in Noida" />
                        </div>
                        <div className="flex flex-col">
                            <h1>
                                Noida & Delhi NCR : India's Largest Technology Workforce Concentration - Is a Prime Cyber Target in 2026. Is Your Business Protected?
                            </h1>
                            <p className="mt-3 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[490px]">
                                Noida is the nerve centre of India's outsourcing economy. The Noida-Greater Noida corridor houses the largest
                                concentration of IT/ITeS, BPO/KPO, edtech, and technology companies outside Bangalore - serving global clients
                                across the US, UK, Europe, and the Middle East. Combined with Delhi NCR's dense BFSI, government, and enterprise
                                ecosystem, the region represents one of India's most complex and high-value cybersecurity targets. Cyberattacks on Noida's tech and
                                BFSI companies have escalated significantly in 2025-2026, driven by the high volume of sensitive client data these
                                organizations process on behalf of global counterparts.
                            </p>
                            <p className="mt-3 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[590px]">
                                ISECURION is a <span className="text-white font-bold">CERT-In empanelled cybersecurity company</span>  with a dedicated office at <span className="text-white font-bold">Nukleus Tower, Sector 142, Noida</span> -
                                delivering expert <span className="text-white font-bold"> Vulnerability Assessment & Penetration Testing (VAPT),</span> web application penetration testing, mobile
                                app penetration testing, network penetration testing, API security testing, cloud security assessment, red team
                                assessment, DevSecOps services, managed SOC services, incident response services, vCISO services, and compliance
                                audits including SOC 2, ISO 27001, DPDP Act, RBI IT Framework, SEBI CSCRF, and UIDAI Aadhaar
                                security audit - to Noida, Greater Noida, Delhi NCR and Uttar Pradesh's IT/ITeS, BFSI, fintech, pharma, edtech,
                                BPO/KPO, manufacturing, and enterprise clients.
                            </p>


                        </div>

                        <div
                            id="quote-form"
                            className="h-fit rounded-[23px] border border-white/5 bg-[#202123] p-4 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-6"
                        >
                            <h3 className="text-[16px] leading-[22px] font-semibold text-white sm:text-[18px] 2xl:text-[22px]">
                                Get a Free VAPT Consultation
                            </h3>
                            <p className="mt-3 text-[12px] font-medium leading-[32px] text-[#D9D9D9] sm:text-[13px] 2xl:text-[18px]">
                                Talk to our Noida security team. Response within 1 business day.
                            </p>

                            <form className="mt-8 space-y-3" onSubmit={handleSubmit(submit)}>
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="work-email"
                                            className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                                        >
                                            Work Email <span className="text-[#EF5555]">*</span>
                                        </label>
                                        <input
                                            id="work-email"
                                            type="email"
                                            placeholder="youremail@gmail.com"
                                            autoComplete="email"
                                            {...register("email", {
                                                required: "Work email is required",
                                                pattern: {
                                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                    message: "Enter a valid email address",
                                                },
                                            })}
                                            className={`${fieldClassName} ${errors.email
                                                ? "border border-[#EF5555] focus:border-[#EF5555]"
                                                : ""
                                                }`}
                                        />
                                        {errors.email && (
                                            <p className="mt-1 text-[11px] text-[#EF5555]">
                                                {errors.email.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="company-name"
                                            className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                                        >
                                            Company Name <span className="text-[#EF5555]">*</span>
                                        </label>

                                        <input
                                            id="company-name"
                                            type="text"
                                            placeholder="Company name"
                                            autoComplete="organization"
                                            {...register("companyname", {
                                                required: "Company name is required",
                                                pattern: {
                                                    value: /^[a-zA-Z0-9\s&.,'-]+$/,
                                                    message: "Please enter a valid company name",
                                                },
                                            })}
                                            className={`${fieldClassName} ${errors.companyname
                                                ? "border border-[#EF5555] focus:border-[#EF5555]"
                                                : ""
                                                }`}
                                        />

                                        {errors.companyname && (
                                            <p className="mt-1 text-[12px] text-[#EF5555]">
                                                {errors.companyname.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                                        >
                                            Phone / WhatsApp <span className="text-[#EF5555]">*</span>
                                        </label>
                                        <input
                                            id="phone"
                                            type="tel"
                                            placeholder="Phone / WhatsApp"
                                            {...register("phoneNumber", {
                                                required: "Phone number is required",
                                                pattern: {
                                                    value: /^\+?[0-9\s-]{7,}$/,
                                                    message: "Enter a valid phone number",
                                                },
                                            })}
                                            className={`${fieldClassName} ${errors.phoneNumber
                                                ? "border border-[#EF5555] focus:border-[#EF5555]"
                                                : ""
                                                }`}
                                        />

                                        {errors.phoneNumber && (
                                            <p className="mt-1 text-[11px] text-[#EF5555]">
                                                {errors.phoneNumber.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="need"
                                            className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                                        >
                                            Select your primary need <span className="text-[#EF5555]">*</span>
                                        </label>

                                        <div className="relative">
                                            <select
                                                id="need"
                                                className={`${fieldClassName} appearance-none pr-10 ${errors.need
                                                    ? "border border-[#EF5555] focus:border-[#EF5555]"
                                                    : ""
                                                    }`}
                                                {...register("need", {
                                                    required: "Please select your need",
                                                })}
                                            >
                                                <option value="">Select your primary need</option>
                                                <option value="MSOC Gap Assessment">
                                                    VAPT (Web / Mobile / API / Network)
                                                </option>
                                                <option value="SEBI CSCRF Compliance Audit">
                                                    Web Application Penetration Testing
                                                </option>
                                                <option value="VAPT for SEBI Regulated Entity">
                                                    Mobile App Penetration Testing
                                                </option>
                                                <option value="Full MSOC Implementation Support">
                                                    Network Penetration Testing
                                                </option>
                                                <option value="vCISO / Ongoing Compliance Support">
                                                    API Security Testing
                                                </option>
                                                <option value="Cloud Security Assessment">
                                                    Cloud Security Assessment
                                                </option>
                                                <option value="Red Team Assessment">
                                                    Red Team Assessment
                                                </option>
                                                <option value="IoT Security Testing">
                                                    IoT Security Testing
                                                </option>
                                                <option value="DevSecOps Services">
                                                    DevSecOps Services
                                                </option>
                                                <option value="SOC 2 Compliance">
                                                    SOC 2 Compliance
                                                </option>
                                                <option value="ISO 27001 Audit">
                                                    ISO 27001 Audit
                                                </option>
                                                <option value="DPDP Act Compliance">
                                                    DPDP Act Compliance
                                                </option>
                                                <option value="RBI / SEBI / UIDAI Audit">
                                                    RBI / SEBI / UIDAI Audit
                                                </option>
                                                <option value="Managed SOC Services">
                                                    Managed SOC Services
                                                </option>
                                                <option value="Incident Response Services">
                                                    Incident Response Services
                                                </option>
                                                <option value="vCISO Services">
                                                    vCISO Services
                                                </option>
                                                <option value="Other">
                                                    Other
                                                </option>
                                            </select>

                                            <Icon
                                                icon="mdi:chevron-down"
                                                width={20}
                                                aria-hidden="true"
                                                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
                                            />
                                        </div>

                                        {errors.need && (
                                            <p className="mt-1 text-[11px] text-[#EF5555]">
                                                {errors.need.message}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="short-message"
                                        className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                                    >
                                        Your city / office location
                                    </label>
                                    <input
                                        id="city"
                                        type="text"
                                        {...register("city")}
                                        className={`${fieldClassName} `}
                                    />
                                </div>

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

                                <div className="flex items-start gap-2 pt-2">
                                    <input
                                        id="consent"
                                        type="checkbox"
                                        {...register("consent", {
                                            required:
                                                "Please accept the Terms of Use and Privacy Policy",
                                        })}
                                        className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#4D78C4]"
                                    />
                                    <label
                                        htmlFor="consent"
                                        className="text-[10px] leading-[1.6] text-[#AEB7C7] sm:text-[11px] 2xl:text-[12px]"
                                    >
                                        By clicking submit below, you agree to our Terms of Use and
                                        Privacy Policy. You consent to ISECURION Technology &
                                        Consulting Pvt. Ltd. storing and processing the information
                                        submitted above to provide the requested content.
                                    </label>
                                </div>
                                {errors.consent && (
                                    <p className="mt-1 text-[11px] text-[#EF5555]">
                                        {errors.consent.message}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="mt-8 flex h-11 sm:h-14 w-full items-center justify-center rounded-[10px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 sm:text-[15px] 2xl:text-[18px]"
                                >
                                    {loading ? "Submitting..." : "Get Free VAPT Consultation"}
                                    {!loading && <span className="ml-1.5">→</span>}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section
                className="relative overflow-hidden pb-14"
                style={{
                    background: "#00276700"
                }}
            >
                <div className={`${containerClassName} py-10 sm:py-12 lg:py-2`}>
                    <h3 className="text-[14px] font-bold text-white sm:text-[16px] 2xl:text-[18px]">
                        What This Comprehensive Guide Covers:
                    </h3>
                    <ul className="mt-5 space-y-3">
                        {list.map((reason) => (
                            <li
                                key={reason}
                                className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[#D1D1D1] lg:text-base"
                            >
                                <CheckIcon />
                                <span>{reason}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-2.5">
                        <span className="mr-1 text-[#FFFFFF] sm:text-[13px] 2xl:text-[14px] font-semibold">
                            Noida:
                        </span>
                        {sectors.map((area) => (
                            <span
                                key={area}
                                className="rounded-full border border-[#96A5FF57] bg-[#FEFEFE] px-4 py-1.5 text-[10px] leading-4 text-[#003366] sm:text-[11px] 2xl:text-[12px]"
                            >
                                {area}
                            </span>
                        ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-2.5">
                        <span className="mr-1 text-[#FFFFFF] sm:text-[13px] 2xl:text-[14px] font-semibold">
                            NCR & UP:
                        </span>
                        {serviceAreas.map((area) => (
                            <span
                                key={area}
                                className="rounded-full border border-[#96A5FF57] bg-[#FEFEFE] px-4 py-1.5 text-[10px] leading-4 text-[#003366] sm:text-[11px] 2xl:text-[12px]"
                            >
                                {area}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`w-full bg-[#060D1B] py-12 sm:py-16 lg:py-[63px]`}>
                <div className="w-full border-y border-[#13304F] bg-[#091222]">
                    <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-8 lg:px-6 lg:py-[28px]">
                        <dl className="grid grid-cols-1 gap-x-6 gap-y-8 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-x-14">
                            {STATS.map((s) => (
                                <div key={s.value} className="min-w-0 lg:pl-0">
                                    <dt
                                        className={`${s.color} mb-2 text-[30px] font-medium leading-[1.1] sm:text-[40px] xl:text-[42px]`}
                                    >
                                        {s.value}
                                    </dt>
                                    <dd className="max-w-[226px] text-[12px] sm:text-[13px] font-light leading-[1.6] text-[#B1B2B4]">
                                        {s.label}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">

                    {/* Section Heading */}
                    <div className="">
                        <h2 className="lg:max-w-4xl">
                            Why Noida & Delhi NCR Businesses Face a Unique Cybersecurity Challenge in 2026
                        </h2>

                        <p className="mt-4 text-[16px] leading-[1.8] text-[#D1D1D1] sm:text-[17px] sm:leading-[1.5] lg:max-w-6xl">
                            Noida sits at the intersection of India's two most consequential economic forces: the outsourcing
                            economy that powers global enterprises,
                            and the regulatory enforcement wave that is redefining India's data protection landscape.
                            The result is a cybersecurity pressure
                            environment unlike any other city in India.
                        </p>
                    </div>


                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

                        {noidaChallenges.map((item) => (
                            <div
                                key={item.id}
                                className="flex h-full flex-col items-center rounded-lg border border-[#DADADA17] bg-[#060D1B] px-6 py-4 text-center transition-colors duration-300 sm:px-4 sm:py-6 lg:px-5 lg:py-10"
                            >
                                {/* Icon */}
                                <Icon
                                    icon={item.icon}
                                    width={35}
                                    height={35}
                                    className="mb-4 shrink-0 text-[#0D6EFD]"
                                />

                                {/* Card Title */}
                                <h3 className="max-w-[290px] text-[16px] font-medium leading-[1.3] text-white sm:text-[20px] lg:text-[26px]">
                                    {item.title}
                                </h3>

                                {/* Card Description */}
                                <p className="mt-3 text-[16px] leading-[1.4] text-[#D1D1D1] sm:text-[17px]">
                                    {item.description}
                                </p>
                            </div>
                        ))}

                    </div>

                    {/* ISECURION Advantage Callout */}
                    <div className="mt-8 rounded-lg border-l-[5px] border-[#0FEADB] bg-[#081B2A] px-4 py-4 sm:px-5 sm:py-5">

                        {/* Callout Heading */}
                        <div className="flex items-center gap-2">
                            <Icon
                                icon="mdi:lightbulb-on"
                                width={17}
                                height={17}
                                className="shrink-0 text-[#0FEADB]"
                            />

                            <h3 className="text-[16px] font-semibold text-[#0FEADB] sm:text-[18px]">
                                The ISECURION Advantage in Noida:
                            </h3>
                        </div>

                        {/* Callout Description */}
                        <p className="mt-2 text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[16px]">
                            ISECURION operates from Nukleus Tower, Sector 142, Noida - one of the most strategically located office
                            towers on the Noida Expressway, at the heart of the NCR technology corridor. Our Noida-based security
                            engineers are available for on-site engagements across all Noida sectors, Greater Noida, and Delhi NCR
                            without travel overhead. We bring national-grade CERT-In empanelled delivery capability combined with
                            genuine local presence.
                        </p>
                    </div>

                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-14">

                    {/* Section Heading */}
                    <div>
                        <h2 className="lg:max-w-[850px] text-white ">
                            VAPT & Cybersecurity Services ISECURION Delivers in Noida & Delhi NCR
                        </h2>

                        <p className="mt-3 max-w-[1100px] text-[16px] leading-[1.7] text-[#D1D1D1] sm:text-[17px]">
                            Every service below is delivered by ISECURION's Noida-based
                            security engineers - OSCP, CEH, and CISM certified professionals
                            with hands-on expertise across NCR's dominant IT/ITeS, BFSI,
                            edtech, and government sectors.
                        </p>
                    </div>

                    {/* Service Category Pills */}
                    <div className="mx-auto mt-7 flex max-w-[950px] flex-wrap items-center justify-center gap-1.5 sm:mt-8 sm:gap-2">
                        {serviceTags.map((tag) => (
                            <span
                                key={tag.label}
                                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#003366] to-[#0B5ED7] px-3 py-3 text-[12px] font-medium leading-none text-white shadow-sm transition-colors duration-200 hover:bg-[#126BC5] sm:px-4 sm:py-3 sm:text-[13px]"
                            >
                                <Icon
                                    icon={tag.icon}
                                    width={16}
                                    height={16}
                                    className="shrink-0"
                                />
                                {tag.label}
                            </span>
                        ))}
                    </div>

                    {/* Service Detail Cards */}
                    <div className="mt-8 flex flex-col gap-3.5 sm:mt-10 sm:gap-4">

                        {noidaServices.map((service) => (
                            <article
                                key={service.id}
                                className="rounded-lg border border-[#172235] border-l-[5px] border-l-[#0B5ED7] bg-[#0E1523] px-4 py-4 sm:px-5 sm:py-5 lg:px-6 lg:py-8"
                            >
                                {/* Card Heading */}
                                <div className="flex items-start gap-2">
                                    <Icon
                                        icon={service.icon}
                                        width={28}
                                        height={28}
                                        className="mt-0.5 shrink-0 text-[#0D6EFD]"
                                    />

                                    <h3 className="text-[20px] font-semibold leading-[1.5] text-[#FFFFFF] sm:text-[22px]">
                                        {service.title}
                                    </h3>
                                </div>

                                {/* Card Description */}
                                <p className="mt-2 text-[18px] leading-[1.8] text-[#D1D1D1] sm:text-[19px]">
                                    {service.description}
                                </p>

                                {/* Service Bullet Points */}
                                <ul className="mt-3 flex flex-col gap-1.5 pl-4 text-[18px] leading-[1.8] text-[#D1D1D1] marker:text-[#D1D1D1] sm:gap-1.5 sm:text-[19px]">
                                    {service.bullets.map((bullet, index) => (
                                        <li key={index} className="list-disc pl-0.5">
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}

                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">

                    {/* Section Heading */}
                    <div className="max-w-[850px]">
                        <h2 className="text-white">
                            Compliance Frameworks ISECURION Covers for Noida & Delhi NCR Clients
                        </h2>

                        <p className="mt-3 text-[16px] leading-[1.8] text-[#D1D1D1] sm:text-[17px]">
                            Noida's businesses face a particularly complex compliance landscape
                            - combining global client demands for SOC 2 and ISO 27001 with
                            Indian regulatory obligations under the DPDP Act, RBI Master
                            Directions, and SEBI CSCRF. ISECURION covers every framework
                            relevant to NCR businesses from their Sector 142 office.
                        </p>
                    </div>

                    {/* Compliance Cards */}
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-9 lg:grid-cols-6 lg:gap-6">

                        {complianceFrameworks.map((framework) => (
                            <article
                                key={framework.id}
                                className={`col-span-1 flex h-full flex-col items-center rounded-lg border border-[#DADADA17] bg-[#060D1B] px-5 py-6 text-center transition-colors duration-300 sm:px-5 sm:py-7 lg:col-span-2 lg:px-6 lg:py-10 ${framework.id === 7
                                    ? "lg:col-start-2"
                                    : framework.id === 8
                                        ? "lg:col-start-4"
                                        : ""
                                    }`}
                            >
                                {/* Icon */}
                                <Icon
                                    icon={framework.icon}
                                    width={35}
                                    height={35}
                                    className="mb-4 shrink-0 text-[#3676F5]"
                                />

                                {/* Title */}
                                <h3 className="text-[18px] font-medium leading-[1.35] text-[#F3F5FA] sm:text-[24px]">
                                    {framework.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-3 flex-1 text-[15px] leading-[1.8] text-[#D1D1D1] sm:text-[17px]">
                                    {framework.description}
                                </p>

                                {/* Compliance Badge */}
                                <span
                                    className={`mt-5 inline-flex max-w-full items-center justify-center rounded-[7px] px-3.5 py-2 text-center text-[14px] font-semibold leading-tight ${framework.badgeType === "blue"
                                        ? "bg-[#C5D5F0] text-[#003366]"
                                        : "bg-[#FFF3CD] text-[#7B4F00]"
                                        }`}
                                >
                                    {framework.badge}
                                </span>
                            </article>
                        ))}

                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] px-4 py-10 sm:px-6 sm:py-12 lg:py-14">
                <div className="mx-auto max-w-7xl lg:px-12">
                    <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#000000] via-[#142E55] to-[#29559D] px-5 py-8 text-center sm:px-8 sm:py-9 lg:px-12 lg:py-7">

                        {/* Gradient Overlay */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#174078]/30 to-transparent" />

                        {/* Content */}
                        <div className="relative z-10 mx-auto max-w-[850px]">

                            <p className="text-[20px] font-semibold leading-[1.5] text-white sm:text-[18px] lg:text-[22px]">
                                Explore ISECURION's Full VAPT & Compliance Service Portfolio
                            </p>

                            <p className="mx-auto mt-3 lg:max-w-[800px] text-[13px] leading-[1.8] text-[#D1D1D1] sm:text-[15px]">
                                Detailed scope, methodology, tools, and delivery process for
                                every security testing and compliance audit service offered by
                                ISECURION in Noida and Delhi NCR.
                            </p>

                            {/* CTA Button */}
                            <Link
                                href="/services/vulnerability-assessment-penetration-testing"
                                className="mx-auto mt-6 inline-flex min-h-[41px] items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-[13px] font-medium text-[#31435C] transition-all duration-300 hover:-translate-y-0.5  hover:shadow-lg hover:shadow-black/20 sm:mt-7 sm:px-6 sm:text-[15px]"
                            >
                                View All Services
                                <Icon
                                    icon="mdi:arrow-right"
                                    width={16}
                                    height={16}
                                />
                            </Link>

                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

                    {/* Section Heading */}
                    <div className="">
                        <h2 className="lg:max-w-[950px]">
                            Industries We Serve Across Noida, Greater Noida & Delhi NCR
                        </h2>

                        <p className="mt-4 text-[16px] leading-[1.8] text-[#D1D1D1] sm:text-[17px] sm:leading-[1.5] lg:max-w-6xl">
                            ISECURION's Noida team has deep domain expertise across NCR's dominant industry verticals - from IT/ITeS and BPO/KPO
                            delivery companies in Sector 62 and Sector 125, to edtech platforms, BFSI companies, government contractors, and
                            manufacturing enterprises across the NCR belt.
                        </p>
                    </div>


                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-9 lg:grid-cols-6 lg:gap-6">

                        {industriesWeServe.map((item) => (
                            <div
                                key={item.id}
                                className={`col-span-1 flex h-full flex-col items-center rounded-lg border border-[#DADADA17] bg-[#060D1B] px-5 py-6 text-center transition-colors duration-300 sm:px-5 sm:py-7 lg:col-span-2 lg:px-6 lg:py-10 ${item.id === 7
                                    ? "lg:col-start-2"
                                    : item.id === 8
                                        ? "lg:col-start-4"
                                        : ""
                                    }`}
                            >
                                {/* Icon */}
                                <Icon
                                    icon={item.icon}
                                    width={35}
                                    height={35}
                                    className="mb-4 shrink-0 text-[#0D6EFD]"
                                />

                                {/* Card Title */}
                                <h3 className="max-w-[290px] text-[16px] font-medium leading-[1.3] text-white sm:text-[20px] lg:text-[26px]">
                                    {item.title}
                                </h3>

                                {/* Card Description */}
                                <p className="mt-3 text-[14px] leading-[1.5] text-[#D1D1D1] sm:text-[16px] ">
                                    {item.description}
                                </p>
                            </div>
                        ))}

                    </div>

                </div>
            </section>

            <section className="w-full bg-[#060D1B] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                <div className="mx-auto max-w-7xl lg:px-12">

                    {/* Section Heading */}
                    <div className="">
                        <h2 className="lg:max-w-[950px]">
                            Why Choose ISECURION as Your Noida & Delhi NCR Cybersecurity Partner
                        </h2>

                        <p className="mt-3 text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[17px]">
                            Several vendors claim to offer VAPT and cybersecurity services in Noida and Delhi NCR. Here is what genuinely differentiates ISECURION – a CERT-In empanelled firm with a dedicated Noida office and a delivery track record built across India's most demanding organizations.
                        </p>
                    </div>

                    {/* Reasons List */}
                    <div className="mt-9 space-y-8 sm:mt-11 sm:space-y-10 lg:mt-12 lg:space-y-12">
                        {whyChoose.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-start gap-3 sm:gap-4"
                            >
                                {/* Icon */}
                                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2860D9] sm:h-9 sm:w-9">
                                    <Icon
                                        icon={item.icon}
                                        className="text-white"
                                        width={15}
                                        height={15}
                                    />
                                </div>

                                {/* Content */}
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-[14px] font-semibold leading-[1.6] text-white sm:text-[16px]">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 text-[13px] leading-[1.75] text-[#D1D1D1] sm:text-[15px] sm:leading-[1.8] lg:max-w-[1110px]">
                                        {item.description}
                                        {item.id === 6 && (
                                            <>
                                                {" "}Call{" "}
                                                <a
                                                    href="tel:+918861201570"
                                                    className="text-[#0B5ED7] underline underline-offset-2 transition-colors"
                                                >
                                                    +91-88612-01570
                                                </a>
                                                {" "}or email{" "}
                                                <a
                                                    href="mailto:info@isecurion.com"
                                                    className="text-[#0B5ED7] underline underline-offset-2 transition-colors "
                                                >
                                                    info@isecurion.com
                                                </a>
                                                {" "}to schedule.
                                            </>
                                        )}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="w-full bg-[#060D1B] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                <div className="mx-auto max-w-7xl lg:px-12">

                    {/* Section Heading */}
                    <div className="max-w-[900px]">
                        <h2 className="">
                            VAPT & Cybersecurity Services Across All Noida,
                            Greater Noida & NCR Locations
                        </h2>

                        <p className="mt-4 text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[17px]">
                            ISECURION is based at Sector 142, Noida and delivers
                            on-site VAPT, penetration testing, and security
                            services across all Noida sectors, Greater Noida,
                            and Delhi NCR - with no additional travel charges
                            for Noida-based clients.
                        </p>
                    </div>

                    {/* Location Cards */}
                    <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-9 lg:grid-cols-4 lg:gap-3.5">
                        {noidaLocations.map((location) => (
                            <div
                                key={location.id}
                                className="rounded-[10px] border border-[#E3EAF51F] bg-[#040A14] p-4 transition-all duration-300 sm:p-6"
                            >
                                {/* Location Title */}
                                <h3 className="flex items-start gap-1.5 text-[16px] font-semibold leading-[1.45] text-white sm:text-[18px]">
                                    <Icon
                                        icon="boxicons:location-pin-filled"
                                        width={18}
                                        height={18}
                                        className="mt-0.5 shrink-0 text-[#F05B63]"
                                    />
                                    <span>{location.title}</span>
                                </h3>

                                {/* Description */}
                                <p className="mt-2 text-[14px] leading-[1.75] text-[#D1D1D1] sm:text-[16px]">
                                    {location.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Information Banner */}
                    <div className="mt-8 rounded-lg border border-[#122A3A] border-l-[5px] border-l-[#0FEADB] bg-[#081B2A] px-4 py-5 sm:mt-9 sm:px-5 sm:py-6">

                        <h3 className="text-[16px] font-semibold leading-[1.6] text-[#0FEADB] sm:text-[18px]">
                            Searching for "VAPT companies near me" in Noida or Delhi NCR?
                        </h3>

                        <p className="mt-2 text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[16px]">
                            ISECURION operates from Nukleus Tower, Sector 142, Noida - strategically located on the Noida
                            Expressway for rapid access to all NCR sectors. Contact us at info@isecurion.com or +91-88612-01570
                            for a free consultation or walk-in at our Sector 142 office.
                        </p>
                    </div>

                </div>
            </section>

            <FAQSection
                variant="insight"
                // eyebrow="FAQ'S"
                title="Frequently Asked Questions: VAPT & Cybersecurity in Noida & Delhi NCR"
                faqs={faqs}
            />

            <InsightCTA
                heading="Secure Your Noida or Delhi NCR Business with ISECURION - CERT-In Empanelled, Locally Based at Sector 142"
                paragraph="CERT-In Empanelled · ISO 27001:2022 Certified · 500+ Engagements · Office: Nukleus Tower, Sector 142, Noida. Serving Sector 62 · Sector 125 · Sector 18 · Greater Noida · Gurgaon · Delhi · Faridabad · Ghaziabad · Lucknow · All NCR & UP Locations."
                buttons={[
                    {
                        href: "/services/vulnerability-assessment-penetration-testing",
                        content: (
                            <>
                                Explore VAPT Services
                                <Icon icon="ep:right" width={20} aria-hidden="true" />
                            </>
                        ),
                    },
                    {
                        href: "/company/contact",
                        content: "Get Free Consultation",
                        className:
                            "flex cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF29] px-5 py-3 text-base font-medium text-white",
                    },
                ]}
            />




        </div>
    )
}

export default page