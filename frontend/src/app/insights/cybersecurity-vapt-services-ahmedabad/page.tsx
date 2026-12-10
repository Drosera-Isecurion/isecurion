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

const containerClassName = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12";

const sectors = [
    "📍 Satellite (Office)",
    "SG Highway",
    "Prahlad Nagar",
    "Bodakdev",
    "Thaltej",
    "Navrangpura",
    "CG Road",
];

const serviceAreas = [
    "📍 GIFT City, Gandhinagar",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Anand",
    "Bharuch",
];

const list = [
    "Why Ahmedabad and Gujarat businesses face unique cybersecurity challenges in 2026",
    "All VAPT and cybersecurity services ISECURION delivers from their Ahmedabad office",
    "Compliance frameworks - SOC 2, ISO 27001, DPDP Act, RBI, SEBI - applicable to Gujarat's key industries",
    "Industries served - BFSI, IT/ITeS, pharma, manufacturing, textile, diamond and government",
    "All Ahmedabad and Gujarat locations served - SG Highway, Prahlad Nagar, GIFT City, Gandhinagar, Surat, Vadodara and more",
    "Answers to the most common VAPT and cybersecurity questions from Gujarat businesses",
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

const gujaratChallenges = [
    {
        id: 1,
        icon: "mdi:office-building-cog",
        title: "GIFT City - India's Only IFSC",
        description: (
            <>
                Gujarat International Finance Tec-City (GIFT City) is India's
                first and only International Financial Services Centre -
                operating under a unique IFSCA regulatory framework with
                mandatory cybersecurity requirements. CERT-In empanelled
                vendors are required for security audits of GIFT City
                entities. ISECURION is one of the few empanelled firms with
                a physical office in Ahmedabad equipped to serve GIFT City
                clients.
            </>
        ),
    },
    {
        id: 2,
        icon: "mdi:laptop",
        title: "Ahmedabad's Growing IT Corridor",
        description: (
            <>
                SG Highway, Prahlad Nagar, and Bodakdev are home to a rapidly
                growing IT/ITeS and SaaS ecosystem. Ahmedabad's technology
                companies face increasing demands from global enterprise
                clients for{" "}
                <span className="text-white font-semibold">
                    SOC 2 compliance, ISO 27001 certification, and annual
                    VAPT for IT companies in Ahmedabad
                </span>{" "}
                - requirements that ISECURION delivers on accelerated
                timelines.
            </>
        ),
    },
    {
        id: 3,
        icon: "mdi:diamond",
        title: "Surat - Diamond & Textile Capital",
        description: (
            <>
                Surat processes over 90% of the world's rough diamonds and
                is India's fastest-growing textile hub. The digitization of
                diamond trading platforms, textile ERP systems, and B2B
                e-commerce in Surat creates significant cybersecurity
                exposure requiring{" "}
                <span className="text-white font-semibold">
                    web application penetration testing, API security
                    testing, and DPDP Act compliance
                </span>{" "}
                for businesses handling large transaction and customer
                data volumes.
            </>
        ),
    },
    {
        id: 4,
        icon: "mdi:cog",
        title: "Vadodara & Bharuch - Chemical & Engineering Hub",
        description: (
            <>
                Vadodara's chemical, engineering, and ONGC corridor and
                Bharuch's industrial estate are undergoing Industry 4.0
                transformation. Connected OT/IT environments and industrial
                IoT require specialist{" "}
                <span className="text-white font-semibold">
                    OT security testing, OT/IT security assessments, and
                    network penetration testing in Gujarat
                </span>{" "}
                to secure critical manufacturing infrastructure.
            </>
        ),
    },
    {
        id: 5,
        icon: "mdi:cash",
        title: "Gujarat's BFSI & NBFC Ecosystem",
        description: (
            <>
                Ahmedabad's CG Road, Navrangpura, and SG Highway host a dense
                concentration of cooperative banks, NBFCs, microfinance
                institutions, and insurance companies. All face mandatory{" "}
                <span className="text-white font-semibold">
                    RBI IT Framework audit, SEBI CSCRF audit, and DPDP Act
                    compliance
                </span>{" "}
                requirements that can only be fulfilled by CERT-In
                empanelled vendors like ISECURION.
            </>
        ),
    },
    {
        id: 6,
        icon: "mdi:chart-line",
        title: "Regulatory Enforcement Across Gujarat",
        description: (
            <>
                DPDP Act 2023, CERT-In incident reporting, RBI Master
                Directions, SEBI CSCRF, and IFSCA regulations at GIFT City
                - all are actively enforced in 2026. Gujarat's rapidly
                digitizing businesses are now within scope of regulations
                that previously seemed distant.{" "}
                <span className="text-white font-semibold">
                    DPDP Act compliance in Ahmedabad and Gujarat
                </span>{" "}
                is no longer optional for any business processing customer
                or employee data.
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

const ahmedabadServices = [
    {
        id: 1,
        icon: "mdi:magnify",
        title: "VAPT & Penetration Testing Services in Ahmedabad & Gujarat",
        description:
            "ISECURION combines deep manual exploitation with automated scanning to uncover vulnerabilities that tools alone miss - delivering actionable, compliance-ready reports for all major frameworks applicable to Gujarat's regulated and global-facing industries.",
        bullets: [
            <>
                <span className="text-white font-semibold">
                    Web Application Penetration Testing Ahmedabad:
                </span>{" "}
                OWASP Top 10, ASVS methodology. Critical for Ahmedabad's BFSI
                portals, SaaS platforms, and Surat's B2B e-commerce and trading
                applications.
            </>,
            <>
                <span className="text-white font-semibold">
                    Mobile App Penetration Testing Ahmedabad:
                </span>{" "}
                iOS & Android testing per OWASP MASVS/MSTG. Essential for
                Gujarat's banking apps, fintech platforms, and consumer-facing
                mobile applications under the DPDP Act.
            </>,
            <>
                <span className="text-white font-semibold">
                    API Security Testing Ahmedabad:
                </span>{" "}
                REST, GraphQL, SOAP - OWASP API Top 10. Critical for Ahmedabad's
                IT/ITeS and BFSI platforms with API-driven architectures serving
                global clients.
            </>,
            <>
                <span className="text-white font-semibold">
                    Network Penetration Testing Ahmedabad:
                </span>{" "}
                Internal and external infrastructure testing across Ahmedabad
                office networks, data centres, and banking core systems in the
                SG Highway and CG Road corridors.
            </>,
            <>
                <span className="text-white font-semibold">
                    Cloud Security Assessment Ahmedabad:
                </span>{" "}
                AWS, Azure, GCP misconfiguration testing, IAM analysis,
                container security - covering Ahmedabad's growing cloud-native
                IT and BFSI teams.
            </>,
            <>
                <span className="text-white font-semibold">
                    IoT Security Testing Gujarat:
                </span>{" "}
                Device firmware, OT/IT interfaces, and backend API security
                for Vadodara's chemical and engineering companies, Surat's
                manufacturing units, and Ahmedabad's industrial clients.
            </>,
            <>
                <span className="text-white font-semibold">
                    Vulnerability Assessment Gujarat:
                </span>{" "}
                Systematic scanning and prioritisation across the full IT
                estate - networks, applications, endpoints, and cloud
                infrastructure - for all Gujarat locations.
            </>,
        ],
    },
    {
        id: 2,
        icon: "mdi:file-document-check",
        title: "SOC 2 Compliance – Ahmedabad's #1 International Security Standard",
        description:
            "SOC 2 compliance is the most requested international cybersecurity standard among Ahmedabad's IT/ITeS and SaaS companies targeting North American and European enterprise clients. ISECURION delivers end-to-end SOC 2 readiness from their Ahmedabad office - the only CERT-In empanelled firm offering this locally in Gujarat.",
        bullets: [
            <>
                <span className="text-white font-semibold">
                    SOC 2 Type I & Type II readiness:
                </span>{" "}
                Gap analysis against all five Trust Service Criteria
                (Security, Availability, Processing Integrity,
                Confidentiality, Privacy) for Ahmedabad's SaaS and IT
                companies.
            </>,
            <>
                <span className="text-white font-semibold">
                    Policy and controls implementation:
                </span>{" "}
                Security policies, access controls, incident response
                procedures, vendor management, and change management
                documentation aligned to SOC 2 requirements.
            </>,
            <>
                <span className="text-white font-semibold">
                    Evidence collection and audit support:
                </span>{" "}
                Structured evidence packages for Type I and Type II audits,
                reducing audit preparation time for Ahmedabad IT companies
                from months to weeks.
            </>,
            <>
                <span className="text-white font-semibold">
                    Continuous compliance monitoring:
                </span>{" "}
                ISECURION's Vulnytics platform tracks SOC 2 control status
                in real time between annual audits - critical for SaaS
                companies with continuous client audit rights.
            </>,
            <>
                <span className="text-white font-semibold">
                    Sales-cycle alignment:
                </span>{" "}
                Fast-track SOC 2 programmes structured around enterprise
                deal timelines and investor due diligence schedules for
                Ahmedabad's VC-backed and growth-stage companies.
            </>,
        ],
    },
    {
        id: 3,
        icon: "mdi:target",
        title: "Red Team Assessment – Ahmedabad & Gujarat",
        description:
            "Advanced adversary simulation for Gujarat's enterprise clients - GIFT City financial institutions, large Ahmedabad BFSI groups, and manufacturing conglomerates - that need to understand how a sophisticated attacker would actually compromise their environment.",
        bullets: [
            <>
                APT-style attack simulation using real-world TTPs mapped to
                MITRE ATT&CK framework
            </>,
            <>
                Social engineering and phishing simulation targeting
                Ahmedabad and Gujarat office teams
            </>,
            <>
                Physical security testing for corporate campuses and
                data centre environments
            </>,
            <>
                Purple team exercises to strengthen detection and response
                capabilities across Gujarat
            </>,
            <>
                Board-ready post-engagement reporting and risk remediation
                roadmap
            </>,
        ],
    },
    {
        id: 4,
        icon: "mdi:monitor",
        title: "Managed SOC Services - Ahmedabad & Gujarat",
        description:
            "24×7 Security Operations Centre monitoring, threat detection, and incident response for Gujarat enterprises - without the capital expenditure of building an in-house team. Available as fully managed, in-house-assisted, or hybrid SOC models.",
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
        id: 5,
        icon: "mdi:fire",
        title: "Incident Response Services - Ahmedabad & Gujarat",
        description:
            "Rapid response for active breaches, ransomware attacks, and data leak incidents affecting Gujarat businesses. ISECURION's DFIR team provides forensic investigation, containment, eradication, and recovery - with on-site deployment capability across Ahmedabad and Gujarat.",
        bullets: [
            <>
                Emergency incident triage and containment for Gujarat businesses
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
        id: 6,
        icon: "mdi:account-tie",
        title: "vCISO Services - Ahmedabad & Gujarat",
        description:
            "Virtual CISO advisory for Ahmedabad's SaaS founders, GIFT City financial institutions, and Gujarat's mid-market manufacturing and BFSI companies that need executive-level security leadership without a full-time hire.",
        bullets: [
            <>
                Security strategy aligned to your Gujarat business growth roadmap
            </>,
            <>
                Board and investor-level security reporting for Ahmedabad's listed and VC-backed companies
            </>,
            <>
                Vendor risk management and third-party security assessment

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
        title: "SOC 2 Compliance - Ahmedabad",
        description:
            "The de-facto standard for Ahmedabad's SaaS and IT/ITeS companies targeting US and UK enterprise clients. SOC 2 Type I and Type II readiness, gap analysis, and audit preparation - the most in-demand compliance service among Gujarat's technology companies. ISECURION is the only CERT-In empanelled firm with a local Ahmedabad office delivering full SOC 2 programmes.",
        badge: "SAAS / US & UK MARKET",
        badgeType: "blue",
    },
    {
        id: 2,
        icon: "mdi:certificate",
        title: "ISO 27001 Audit & Certification - Ahmedabad",
        description:
            "International ISMS standard required by global enterprise clients of Ahmedabad's IT companies and manufacturing exporters. ISECURION delivers ISO 27001 gap analysis, implementation, internal audit, and certification readiness - for both technology companies on SG Highway and manufacturing exporters in the Ahmedabad-Vadodara-Surat corridor.",
        badge: "INTERNATIONAL",
        badgeType: "blue",
    },
    {
        id: 3,
        icon: "mdi:flag",
        title: "DPDP Act Compliance - Gujarat",
        description:
            "Actively enforced. Technical safeguard assessments for organizations processing personal data of Indian citizens. Penalties up to ₹250 crore. Impacts Ahmedabad's BFSI, IT/ITeS, pharma, and e-commerce companies as well as Surat's textile and diamond businesses handling buyer and supplier data at scale. ISECURION delivers end-to-end DPDP Act compliance from Ahmedabad.",
        badge: "INDIA MANDATORY",
        badgeType: "yellow",
    },
    {
        id: 4,
        icon: "mdi:bank",
        title: "RBI IT Framework Audit - Ahmedabad",
        description:
            "Master Directions on IT for banks, NBFCs, cooperative banks, and payment system operators. Ahmedabad's dense cooperative banking and NBFC ecosystem - including some of India's largest cooperative banks on CG Road - requires CERT-In empanelled vendors for mandatory RBI IT Framework security audits. ISECURION is empanelled and experienced.",
        badge: "BFSI MANDATORY",
        badgeType: "yellow",
    },
    {
        id: 5,
        icon: "mdi:chart-bar",
        title: "SEBI CSCRF Audit - Ahmedabad",
        description:
            "Cybersecurity and Cyber Resilience Framework for SEBI-regulated entities - stockbrokers, depositories, and fund houses in Ahmedabad and at GIFT City. Periodic penetration testing, incident reporting, and continuous monitoring is mandatory for all SEBI-regulated entities in Gujarat. ISECURION is CERT-In empanelled and qualified for all SEBI CSCRF audits.",
        badge: "SEBI MANDATORY",
        badgeType: "yellow",
    },
    {
        id: 6,
        icon: "mdi:check-decagram",
        title: "CERT-In Empanelled Audits - Gujarat",
        description:
            "CERT-In empanelment is mandatory for audits of Gujarat Government bodies, PSUs, and regulated entities under RBI, SEBI, and UIDAI frameworks. ISECURION is formally empanelled - qualifying for all government and regulated sector audits across Ahmedabad, Gandhinagar, GIFT City, Surat, Vadodara, and all Gujarat locations.",
        badge: "INDIA MANDATORY",
        badgeType: "yellow",
    },
    {
        id: 7,
        icon: "mdi:card-account-details",
        title: "UIDAI Aadhaar Security Audit - Gujarat",
        description:
            "Authorized UIDAI Aadhaar security audits for AUAs, KUAs, and sub-AUAs in Gujarat - mandatory from a CERT-In empanelled vendor. Critical for Ahmedabad's banking and financial services clients and Gujarat's digital service providers using Aadhaar-based authentication and eKYC.",
        badge: "INDIA MANDATORY",
        badgeType: "yellow",
    },
    {
        id: 8,
        icon: "mdi:office-building-cog",
        title: "IFSCA Compliance - GIFT City",
        description:
            "The International Financial Services Centres Authority (IFSCA) at GIFT City, Gandhinagar has its own cybersecurity regulatory framework for financial entities operating within the IFSC. ISECURION provides IFSCA-aligned security assessments, VAPT, and incident response services for GIFT City entities under this unique regulatory environment.",
        badge: "GIFT CITY MANDATORY",
        badgeType: "yellow",
    },
];

const industriesWeServe = [
    {
        id: 1,
        icon: "mdi:office-building-cog",
        title: "GIFT City & IFSC - Gandhinagar",
        description: (
            <>
                India's only IFSC hosts banks, brokers, insurance companies,
                and fintech firms operating under IFSCA regulations with
                mandatory cybersecurity requirements. ISECURION provides
                CERT-In empanelled VAPT, IFSCA-aligned security assessments,
                RBI IT Framework audit, and SEBI CSCRF compliance for GIFT City
                entities - one of the few firms qualified for this specialized
                regulatory environment.
            </>
        ),
    },
    {
        id: 2,
        icon: "mdi:bank",
        title: "BFSI, Cooperative Banks & NBFCs - Ahmedabad",
        description: (
            <>
                Ahmedabad hosts some of India's largest cooperative banks,
                NBFCs, and microfinance institutions alongside national bank
                branches. ISECURION secures core banking systems, internet
                banking portals, and financial APIs with{" "}
                <span className="text-white font-semibold">
                    RBI IT Framework audit
                </span>
                ,{" "}
                <span className="text-white font-semibold">
                    SEBI CSCRF audit
                </span>
                , and{" "}
                <span className="text-white font-semibold">
                    VAPT for BFSI in Ahmedabad
                </span>{" "}
                - mandatory from CERT-In empanelled vendors.
            </>
        ),
    },
    {
        id: 3,
        icon: "mdi:laptop",
        title: "IT / ITeS & SaaS - SG Highway",
        description: (
            <>
                Ahmedabad's SG Highway and Prahlad Nagar technology corridor is
                growing rapidly. ISECURION provides{" "}
                <span className="text-white font-semibold">
                    SOC 2 compliance in Ahmedabad
                </span>
                ,{" "}
                <span className="text-white font-semibold">
                    ISO 27001 audit
                </span>
                , web application penetration testing, and cloud security
                assessment - the compliance stack Ahmedabad's IT companies need
                to win and retain global enterprise clients.
            </>
        ),
    },
    {
        id: 4,
        icon: "mdi:diamond",
        title: "Diamond & Textile Trading - Surat",
        description: (
            <>
                Surat's diamond exchanges and textile businesses are digitizing
                rapidly - B2B trading platforms, ERP systems, and supply chain
                software now handle large volumes of transaction and
                counterparty data. ISECURION provides{" "}
                <span className="text-white font-semibold">
                    web application penetration testing
                </span>
                ,{" "}
                <span className="text-white font-semibold">
                    API security testing
                </span>
                , and{" "}
                <span className="text-white font-semibold">
                    DPDP Act compliance
                </span>{" "}
                for Surat's trading and manufacturing technology platforms.
            </>
        ),
    },
    {
        id: 5,
        icon: "mdi:pill",
        title: "Pharma & Life Sciences - Ahmedabad & Vadodara",
        description: (
            <>
                Ahmedabad's Zydus, Sun Pharma, and Torrent Pharmaceuticals and
                Vadodara's pharma and chemical corridor require specialist{" "}
                <span className="text-white font-semibold">
                    VAPT for pharma companies in Gujarat
                </span>{" "}
                - combining IT security, OT/manufacturing systems security, and
                regulatory-grade reporting for US FDA, EU GMP, and DPDP Act
                compliance.
            </>
        ),
    },
    {
        id: 6,
        icon: "mdi:cog",
        title: "Chemical & Engineering - Vadodara & Bharuch",
        description: (
            <>
                Vadodara's ONGC, Alembic, and engineering corridor and Bharuch's
                Dahej and Ankleshwar chemical estates are undergoing Industry
                4.0 transformation. ISECURION provides{" "}
                <span className="text-white font-semibold">
                    IoT security testing
                </span>
                , OT/IT security assessments, and{" "}
                <span className="text-white font-semibold">
                    network penetration testing for manufacturing companies in
                    Gujarat
                </span>{" "}
                - covering connected plant systems and industrial ERP
                environments.
            </>
        ),
    },
    {
        id: 7,
        icon: "mdi:office-building-cog",
        title: "Government & Public Sector - Gandhinagar",
        description: (
            <>
                Gujarat Government bodies, Gandhinagar administrative offices,
                and state PSUs require{" "}
                <span className="text-white font-semibold">
                    CERT-In empanelled security companies
                </span>{" "}
                by mandate. ISECURION's Ahmedabad office is geographically
                close to Gandhinagar - enabling rapid on-site engagement
                delivery for state government and public sector cybersecurity
                audits across Gujarat.
            </>
        ),
    },
    {
        id: 8,
        icon: "mdi:cart-outline",
        title: "E-Commerce & Consumer Tech - Gujarat",
        description: (
            <>
                Gujarat's rapidly growing e-commerce sector - from Ahmedabad's
                food delivery platforms to Surat's B2B textile marketplaces -
                handles significant volumes of personal and transaction data
                under the DPDP Act. ISECURION provides web application VAPT,
                API security testing, and DPDP Act compliance for Gujarat's
                consumer-facing digital platforms.
            </>
        ),
    },
];

const whyChoose = [
    {
        id: 1,
        icon: "mdi:map-marker",
        title: "Dedicated Ahmedabad Office - The Only CERT-In Empanelled Firm with a Gujarat Office",
        description:
            "ISECURION operates from GF-001, Mauryansh Elanza, Shyamal Cross Road, Satellite, Ahmedabad - one of the very few CERT-In empanelled cybersecurity companies with a genuine physical presence in Gujarat. On-site VAPT engagements across SG Highway, Prahlad Nagar, Bodakdev, Thaltej, Navrangpura, GIFT City, and Gandhinagar are delivered without travel overhead. When Gujarat businesses search for VAPT companies near me in Ahmedabad, ISECURION is genuinely local.",
    },
    {
        id: 2,
        icon: "mdi:shield-check",
        title: "CERT-In Empanelled - Required for GIFT City, RBI, SEBI & Government Audits in Gujarat",
        description:
            "CERT-In empanelment is a legal requirement for security audits of Gujarat Government bodies, PSUs, RBI-regulated banks and NBFCs, SEBI-regulated entities, and GIFT City IFSC entities. ISECURION is formally empanelled - one of very few cybersecurity companies in Ahmedabad qualified to conduct these mandated audits across all regulated sectors in Gujarat.",
    },
    {
        id: 3,
        icon: "mdi:clipboard-check",
        title: "SOC 2 & ISO 27001 Specialists - Locally Available in Ahmedabad",
        description:
            "SOC 2 compliance and ISO 27001 certification are the most requested international security standards by Ahmedabad's IT/ITeS companies. Until ISECURION opened their Ahmedabad office, companies in Gujarat had to engage vendors from Bangalore or Pune for these programmes - adding cost, delay, and communication overhead. ISECURION delivers both from Satellite, Ahmedabad, on timelines aligned to enterprise sales cycles.",
    },
    {
        id: 4,
        icon: "mdi:apps",
        title: "End-to-End Coverage - VAPT, SOC 2, ISO 27001 & Managed Security Under One Roof",
        description:
            "Most cybersecurity vendors in Ahmedabad offer either VAPT or compliance advisory - not both. ISECURION delivers the full stack from a single Ahmedabad-based CERT-In empanelled partner: VAPT, web application penetration testing, mobile app pentesting, API security, cloud security, red team, IoT security, DevSecOps, managed SOC, incident response, vCISO, SOC 2, ISO 27001, DPDP Act, RBI, SEBI, UIDAI, and IFSCA compliance.",
    },
    {
        id: 5,
        icon: "mdi:chart-line",
        title: "Vulnytics - Real-Time Compliance Visibility for Gujarat Clients",
        description:
            "ISECURION's proprietary Vulnytics platform gives Ahmedabad clients a live dashboard of vulnerability posture, remediation progress, and compliance status across SOC 2, ISO 27001, DPDP Act, RBI, and SEBI CSCRF - not just a PDF delivered once a year. Continuous visibility between VAPT cycles is particularly valuable for Gujarat's BFSI and IT companies managing multiple annual audit cycles.",
    },
    {
        id: 6,
        icon: "mdi:timer-sand",
        title: "24-Hour Proposal - Walk-In Welcome at Satellite, Ahmedabad",
        description:
            "ISECURION provides free scoping consultations and a detailed engagement proposal within 24 hours. Our Ahmedabad team at GF-001, Mauryansh Elanza, Shyamal Cross Road, Satellite welcomes in-person discussions - a genuine advantage for Gujarat's business community that values face-to-face relationships before major engagements.",
    },
];

const noidaLocations = [
    {
        id: 1,
        title: "Satellite / Shyamal (Office)",
        description:
            "ISECURION Ahmedabad office. All VAPT, SOC 2, ISO 27001, DPDP Act, RBI, and SEBI CSCRF services available on-site.",
    },
    {
        id: 2,
        title: "SG Highway / Bodakdev",
        description:
            "VAPT for SG Highway's IT companies and corporate offices. SOC 2 compliance and ISO 27001 audit on enterprise timelines.",
    },
    {
        id: 3,
        title: "Prahlad Nagar",
        description:
            "Cybersecurity for Prahlad Nagar's technology companies and financial services firms. Web app pentesting, cloud security, API testing.",
    },
    {
        id: 4,
        title: "Thaltej / Sola",
        description:
            "VAPT and DevSecOps for Thaltej's emerging IT companies and startups. SOC 2 readiness and DPDP Act compliance.",
    },
    {
        id: 5,
        title: "Navrangpura / CG Road",
        description:
            "Security audits for Navrangpura's banks, NBFCs, and financial services. RBI IT Framework audit and SEBI CSCRF compliance.",
    },
    {
        id: 6,
        title: "Maninagar / Iskon",
        description:
            "VAPT and ISO 27001 for south Ahmedabad's manufacturing companies and mid-market enterprises. Network and IoT security testing.",
    },
    {
        id: 7,
        title: "GIFT City, Gandhinagar",
        description:
            "Specialist IFSCA-compliant VAPT and security audits for GIFT City's banks, brokers, and IFSC financial entities. CERT-In empanelled.",
    },
    {
        id: 8,
        title: "Gandhinagar",
        description:
            "Cybersecurity for Gujarat Government bodies and PSUs. CERT-In empanelled audits for state government and public sector clients.",
    },
    {
        id: 9,
        title: "Surat",
        description:
            "VAPT for Surat's diamond exchanges, textile ERP platforms, and B2B e-commerce companies. DPDP Act compliance and web app testing.",
    },
    {
        id: 10,
        title: "Vadodara (Baroda)",
        description:
            "OT/IT security, IoT testing, and ISO 27001 for Vadodara's pharma, chemical, and engineering companies. Network penetration testing.",
    },
    {
        id: 11,
        title: "Rajkot",
        description:
            "Cybersecurity for Rajkot's SME manufacturing and engineering companies. Network VAPT, cloud security, and DPDP Act compliance.",
    },
    {
        id: 12,
        title: "Bharuch / Ankleshwar",
        description:
            "OT/IT security assessments for Bharuch's chemical and petrochemical industrial estates. IoT security testing and network pentesting.",
    },
];

const faqs = [
    {
        question: "Which is the best VAPT company in Ahmedabad?",
        answer: (
            <>
                ISECURION is a CERT-In empanelled VAPT company with a dedicated office in Satellite, Ahmedabad. With 500+ VAPT engagements nationally, ISO 27001:2022 certification, and clients across BFSI, IT/ITeS, pharma, manufacturing and government, ISECURION is among the top penetration testing companies in Ahmedabad. The key differentiator is the combination of a genuine local office in Gujarat, CERT-In empanelment - required for RBI, SEBI CSCRF, UIDAI, and GIFT City regulatory audits - and the full range of VAPT and compliance services including SOC 2, ISO 27001, DPDP Act, and managed SOC, all available locally without engaging an out-of-state vendor.
            </>
        ),
    },
    {
        question: "Does ISECURION offer SOC 2 compliance in Ahmedabad?",
        answer: (
            <>
                Yes. ISECURION provides end-to-end SOC 2 Type I and Type II compliance programmes for Ahmedabad's IT/ITeS and SaaS companies from their Satellite office. This includes SOC 2 gap analysis, policy and controls implementation, evidence collection, audit readiness, and support through the formal SOC 2 audit process. SOC 2 is the most in-demand international cybersecurity standard among Ahmedabad's technology companies targeting US and UK enterprise clients, and ISECURION delivers this locally without companies needing to engage vendors from Bangalore or Pune. Contact info@isecurion.com or +91-88612-01570 for a free SOC 2 readiness assessment.
            </>
        ),
    },
    {
        question: "Does ISECURION provide VAPT and cybersecurity for GIFT City companies?",
        answer: (
            <>
                Yes. ISECURION provides specialist VAPT, RBI IT Framework audit, SEBI CSCRF audit, and IFSCA-aligned security assessments for companies operating in GIFT City, Gandhinagar. GIFT City is India's only IFSC and operates under a unique regulatory framework that requires CERT-In empanelled security vendors - a requirement ISECURION meets. Their Ahmedabad office is approximately 30 minutes from GIFT City, enabling rapid on-site engagement deployment for GIFT City's banks, stockbrokers, insurance companies, and fintech entities. Contact info@isecurion.com or +91-88612-01570 to discuss your GIFT City security requirements.
            </>
        ),
    },
    {
        question: "Is CERT-In empanelment required for VAPT in Ahmedabad and Gujarat?",
        answer: (
            <>
                CERT-In empanelment is mandatory for security audits of Gujarat Government bodies, Gandhinagar PSUs, and organizations subject to RBI, SEBI, UIDAI, and IFSCA (GIFT City) regulations. In practice, this means cooperative banks and NBFCs in Ahmedabad (RBI IT Framework), GIFT City financial entities (IFSCA), stockbrokers (SEBI CSCRF), and any entity requiring a UIDAI Aadhaar security audit must use a CERT-In empanelled vendor. ISECURION is formally empanelled and is one of the very few CERT-In empanelled cybersecurity companies with a genuine office in Ahmedabad, Gujarat.
            </>
        ),
    },
    {
        question: "Does ISECURION offer ISO 27001 certification support in Ahmedabad?",
        answer: (
            <>
                Yes. ISECURION provides complete ISO 27001 certification support for Ahmedabad businesses - from gap analysis and risk assessment, through ISMS policy development, control implementation, and internal audit, to certification body audit preparation. ISO 27001 is required by global enterprise clients of Ahmedabad's IT companies and by international buyers of Gujarat's manufacturing and pharma exporters. ISECURION delivers this from their Satellite, Ahmedabad office - without companies needing to engage out-of-state vendors. Contact info@isecurion.com or call +91-88612-01570 for a free ISO 27001 readiness assessment.
            </>
        ),
    },
    {
        question: "What is the DPDP Act and how does it affect Ahmedabad and Gujarat businesses?",
        answer: (
            <>
                The Digital Personal Data Protection (DPDP) Act 2023 is India's primary data privacy law, actively enforced in 2026 with penalties up to ₹250 crore. Any organization processing personal data of Indian citizens must implement technical safeguards - VAPT is a core requirement. In Ahmedabad, this affects BFSI companies, IT/ITeS companies processing client and employee data, pharma companies handling patient data, and e-commerce platforms. In Gujarat more broadly, Surat's textile and diamond trading platforms, Vadodara's industrial companies, and Rajkot's SME manufacturers running digital operations are all impacted. ISECURION provides DPDP Act gap assessments, technical safeguard implementation, and CERT-In incident reporting compliance from their Ahmedabad office.
            </>
        ),
    },
    {
        question: "Does ISECURION offer on-site VAPT services in Ahmedabad?",
        answer: (
            <>
                Yes. ISECURION has a dedicated office at GF-001, Mauryansh Elanza, Shyamal Cross Road, Satellite, Ahmedabad and offers on-site security engagements across all Ahmedabad locations including SG Highway, Prahlad Nagar, Bodakdev, Thaltej, Navrangpura, CG Road, Maninagar and Iskon - with no additional travel charges. For Gujarat locations outside Ahmedabad including GIFT City / Gandhinagar, Surat, Vadodara, Rajkot, and Bharuch, on-site engagement is available with standard travel charges. Walk-ins are welcome at the Satellite office for initial consultations. Call +91-88612-01570 to schedule.
            </>
        ),
    },
    {
        question: "Can ISECURION cover SOC 2, ISO 27001, and DPDP Act in a single engagement?",
        answer: (
            <>
                Yes. A single VAPT engagement from ISECURION can generate compliance evidence simultaneously mapped to SOC 2 (Trust Service Criteria), ISO 27001 (Annex A controls), and DPDP Act (technical safeguards) - significantly reducing the total compliance cost and effort for Ahmedabad's IT companies managing multiple framework obligations. ISECURION's Vulnytics platform maintains this multi-framework evidence mapping in real time, giving Ahmedabad clients continuous visibility of their compliance posture rather than a single annual snapshot.
            </>
        ),
    },
    {
        question: "Which are the best VAPT providers in Ahmedabad for IT and SaaS companies?",
        answer: (
            <>
                ISECURION is among the best VAPT providers in Ahmedabad for IT and SaaS companies, particularly those on SG Highway, Prahlad Nagar, Bodakdev, and Thaltej targeting global enterprise clients. ISECURION provides web application penetration testing, API security testing, cloud security assessment, SOC 2 Type II readiness, and ISO 27001 certification support - all locally in Ahmedabad. Engagements are structured to fit enterprise sales timelines and investor due diligence schedules. Contact info@isecurion.com or +91-88612-01570 for a free consultation.
            </>
        ),
    },
    {
        question: "Does ISECURION offer VAPT for pharma and manufacturing companies in Gujarat?",
        answer: (
            <>
                Yes. ISECURION provides specialist VAPT, IoT security testing, OT/IT security assessments, and ISO 27001 audit for Gujarat's pharma and manufacturing companies. For pharma companies in Ahmedabad (Zydus, Sun Pharma, Torrent) and Vadodara, ISECURION covers GxP-aligned security assessments, OT/manufacturing network security, and DPDP Act compliance for patient and clinical trial data. For manufacturing companies in Vadodara's engineering corridor, Bharuch's chemical estates, and Rajkot's SME manufacturing base, ISECURION provides network penetration testing, IoT security testing, and industry-standard security reporting for export market compliance requirements.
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
                            <InsightBreadcrumb currentPage="Best VAPT & Penetration Testing Company in Ahmedabad" />
                        </div>
                        <div className="flex flex-col">
                            <h1>
                                Gujarat : India's Growth Engine - Is Rapidly Becoming a High-Value Cyber Target. Is Your Business Protected?
                            </h1>
                            <p className="mt-3 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[490px]">
                                Gujarat is India's most business-friendly state and one of its fastest-digitizing economies.
                                Ahmedabad - home to India's first International Financial Services Centre at GIFT City, a booming
                                IT/ITeS corridor on SG Highway, and thousands of mid-market and enterprise businesses - is at the centre of
                                this transformation. Alongside Ahmedabad, Gujarat's industrial cities - Surat's diamond and textile economy,
                                Vadodara's chemical and engineering corridor, and Rajkot's SME manufacturing base - are all undergoing rapid
                                digital transformation that brings serious cybersecurity obligations.
                            </p>
                            <p className="mt-3 text-[13px] leading-[1.7] text-[#D1D1D1] sm:text-[15px] 2xl:text-[18px] lg:max-w-[590px]">
                                ISECURION is a <span className="text-white font-bold">CERT-In empanelled cybersecurity company</span>  with a dedicated office at
                                <span className="text-white font-bold"> Satellite, Ahmedabad </span> -
                                delivering expert <span className="text-white font-bold"> Vulnerability Assessment & Penetration Testing (VAPT),
                                </span> web application penetration testing, mobile app penetration testing, network penetration testing,
                                API security testing, cloud security assessment, red team assessment, DevSecOps services, managed SOC services,
                                incident response services, vCISO services, and compliance audits including SOC 2, ISO 27001, DPDP Act,
                                RBI IT Framework, SEBI CSCRF, and UIDAI Aadhaar security audit - to Gujarat's BFSI, fintech, IT/ITeS, pharma,
                                manufacturing, textile, and enterprise clients.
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
                                Talk to our Ahmedabad security team. Response within 1 business day.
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
                                    {loading ? "Submitting..." : "Get Free VAPT Consultation "}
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
                            Ahmedabad:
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
                            Gujarat:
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
                            Why Ahmedabad & Gujarat Businesses Face a Unique Cybersecurity Challenge in 2026
                        </h2>

                        <p className="mt-4 text-[16px] leading-[1.8] text-[#D1D1D1] sm:text-[17px] sm:leading-[1.5] lg:max-w-6xl">
                            Gujarat's rapid economic growth and digital transformation create a cybersecurity challenge that is both complex and underserved.
                            From GIFT City's internationally regulated financial services to Surat's diamond and textile
                            businesses digitizing their supply chains, the threat landscape is diverse and growing fast - while local cybersecurity expertise
                            has historically lagged demand.
                        </p>
                    </div>


                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

                        {gujaratChallenges.map((item) => (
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
                                The ISECURION Advantage in Ahmedabad
                            </h3>
                        </div>

                        {/* Callout Description */}
                        <p className="mt-2 text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[16px]">
                            ISECURION has a dedicated office at Satellite, Ahmedabad - one of the very few CERT-In empanelled cybersecurity companies
                            with a genuine physical presence in Gujarat. Our Ahmedabad-based security engineers are available for on-site engagements
                            across SG Highway, Prahlad Nagar, Bodakdev, Thaltej, Navrangpura,
                            GIFT City, and Gandhinagar. We understand Gujarat's unique mix of traditional businesses going digital and technology-first
                            enterprises scaling globally.
                        </p>
                    </div>

                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-14">

                    {/* Section Heading */}
                    <div>
                        <h2 className="lg:max-w-[850px] text-white ">
                            VAPT & Cybersecurity Services ISECURION Delivers in Ahmedabad & Gujarat
                        </h2>

                        <p className="mt-3 max-w-[1100px] text-[16px] leading-[1.7] text-[#D1D1D1] sm:text-[17px]">
                            Every service below is delivered by ISECURION's Ahmedabad-based security engineers - OSCP, CEH, and CISM certified professionals -
                            covering Gujarat's diverse industry verticals from GIFT City's financial services to Surat's digital commerce platforms.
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

                        {ahmedabadServices.map((service) => (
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
                                Detailed scope, methodology, tools, and delivery process for every security testing and compliance
                                audit service offered by ISECURION in Ahmedabad and Gujarat.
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
                            Industries We Serve Across Ahmedabad, Gujarat & GIFT City
                        </h2>

                        <p className="mt-4 text-[16px] leading-[1.8] text-[#D1D1D1] sm:text-[17px] sm:leading-[1.5] lg:max-w-6xl">
                            ISECURION's Ahmedabad team has specialist expertise across Gujarat's diverse industry verticals - from GIFT City's international financial
                            services to Surat's diamond and textile trading platforms, Vadodara's chemical corridor, and Ahmedabad's rapidly growing IT/ITeS and SaaS ecosystem.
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
                            Why Choose ISECURION as Your Ahmedabad & Gujarat Cybersecurity Partner
                        </h2>

                        <p className="mt-3 text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[17px]">
                            Several vendors claim to offer cybersecurity services in Ahmedabad. Very few are CERT-In empanelled. Fewer still have a genuine physical office in Gujarat. Here is what genuinely differentiates ISECURION.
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
                            VAPT & Cybersecurity Services Across All Ahmedabad & Gujarat Locations
                        </h2>

                        <p className="mt-4 text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[17px]">
                            ISECURION is headquartered in Satellite, Ahmedabad and delivers on-site VAPT, penetration testing,
                            and security services across all Ahmedabad business districts and across Gujarat - with no additional travel charges for Ahmedabad-based clients.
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
                            Searching for "VAPT companies near me" in Ahmedabad or Gujarat?
                        </h3>

                        <p className="mt-2 text-[14px] leading-[1.8] text-[#D1D1D1] sm:text-[16px]">
                            ISECURION operates from Satellite, Ahmedabad - one of the only CERT-In empanelled cybersecurity companies with a
                            genuine office in Gujarat. Walk-ins welcome at GF-001, Mauryansh Elanza, Shyamal Cross Road, or
                            contact us at info@isecurion.com / +91-88612-01570.
                        </p>
                    </div>

                </div>
            </section>

            <FAQSection
                            variant="insight"
                            // eyebrow="FAQ'S"
                            title="Frequently Asked Questions: VAPT & Cybersecurity in Ahmedabad & Gujarat"
                            faqs={faqs}
                        />
            
                        <InsightCTA
                            heading="Secure Your Ahmedabad or Gujarat Business with ISECURION - CERT-In Empanelled, Locally Based"
                            paragraph="CERT-In Empanelled · ISO 27001:2022 Certified · 500+ Engagements · Office: Satellite, Ahmedabad. Serving SG Highway · Prahlad Nagar · Bodakdev · Thaltej · GIFT City · Gandhinagar · Surat · Vadodara · Rajkot · All Gujarat Locations."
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