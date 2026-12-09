import React from "react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { Icon } from "@iconify/react";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import FAQSection from "../../../components/sections/FAQSection";
import InsightCTA from "../../../components/ui/InsightCTA";
import herobackground from "../../../assets/insights/maritime-cybersecurity-mass-india/herobackground.png";

const maritimeSystems = [
  {
    compliance: "IMO MSC.428(98)",
    border: "border-[#B3CEFF]",
    textColor: "text-[#0040CC]",
  },
  {
    compliance: "IMO MSC.428(98)",
    border: "border-[#FFB3B3]",
    textColor: "text-[#C0392B]",
  },
  {
    compliance: "IACS UR E27",
    border: "border-[#FFB3B3]",
    textColor: "text-[#C0392B]",
  },
  {
    compliance: "ISM Code",
    border: "border-[#FFD080]",
    textColor: "text-[#B8690C]",
  },
  {
    compliance: "SOLAS XI",
    border: "border-[#FFD080]",
    textColor: "text-[#B8690C]",
  },
  {
    compliance: "ISPS Code",
    border: "border-[#A0D8B0]",
    textColor: "text-[#1A7A3A]",
  },
  {
    compliance: "OT/IT Security",
    border: "border-[#B3CEFF]",
    textColor: "text-[#0040CC]",
  },
  {
    compliance: "MASS Security",
    border: "border-[#A0D8B0]",
    textColor: "text-[#1A7A3A]",
  },
];

export const maritimeStats = [
  {
    value: "900%",
    icon: "bi:graph-up-arrow",
    color: "text-[#DC3545]",
    description: "Rise in maritime cyber incidents 2020–2024",
  },
  {
    value: "$3.2B",
    icon: "bi:currency-dollar",
    color: "text-[#FFC107]",
    description: "Estimated annual cyber risk exposure, global shipping",
  },
  {
    value: "Jan 2021",
    icon: "bi:calendar-check",
    color: "text-[#0D6EFD]",
    description: "IMO MSC.428(98) enforcement date for all ISM vessels",
  },
  {
    value: "Jul 2024",
    icon: "bi:shield-exclamation",
    color: "text-[#198754]",
    description: "IACS UR E26 & E27 application date for new builds",
  },
];

export const maritimeTargets = [
  {
    title: "High-Value Cargo & Data",
    icon: "bi:hdd-stack",
    color: "text-[#DC3545]",
    description:
      "Vessel manifests, cargo details, voyage routes, crew PII, and financial transactions - all valuable for competitive intelligence, extortion, or identity fraud.",
  },
  {
    title: "Legacy OT Systems",
    icon: "bi:gear",
    color: "text-[#FFC107]",
    description:
      "Many vessels operate control systems running unsupported OS, unpatched software, and hardware designed before cybersecurity was a consideration.",
  },
  {
    title: "Expanded Connectivity",
    icon: "bi:wifi",
    color: "text-[#0D6EFD]",
    description:
      "VSAT broadband, IoT sensors, remote monitoring platforms, and shore-based integrations have dramatically expanded the maritime attack surface.",
  },
  {
    title: "Remote & Isolated Operations",
    icon: "bi:person-x-fill",
    color: "text-[#0DCAF0]",
    description:
      "Vessels at sea cannot receive immediate IT support. Ransomware deployed mid-voyage can cause critical safety and operational disruption with no rapid response capability.",
  },
];

const regulatoryStackTitle = "Maritime Cyber Regulatory Stack - India-Facing";

const regulatoryStack = [
  {
    bg: "bg-[#0B2545]",
    cols: "md:grid-cols-1",
    items: [
      {
        title: "IMO MSC.428(98)",
        description:
          "Cyber risk in SMS - Flag State enforcement via ISM audits (in force since Jan 2021)",
      },
    ],
  },
  {
    bg: "bg-[#1A5276]",
    cols: "md:grid-cols-2",
    items: [
      {
        title: "ISM Code (SOLAS Ch. IX)",
        description:
          "Safety Management System - structural home for cyber risk management",
      },
      {
        title: "SOLAS XI-2 / ISPS Code",
        description:
          "Ship & port facility security - cyber threat integration required",
      },
    ],
  },
  {
    bg: "bg-[#2874A6]",
    cols: "md:grid-cols-2",
    items: [
      {
        title: "IACS UR E26",
        description:
          "Ship-level cyber resilience - zones, conduits, governance (from Jul 2024)",
      },
      {
        title: "IACS UR E27",
        description:
          "Onboard system & equipment cyber requirements - supplier obligations",
      },
    ],
  },
  {
    bg: "bg-[#5DADE2]",
    cols: "md:grid-cols-3",
    items: [
      {
        title: "MSC-FAL.1/Circ.3",
        description: "IMO guidance notes",
      },
      {
        title: "BIMCO Guidelines",
        description: "Practical implementation",
      },
      {
        title: "DGS Circulars",
        description: "India-specific directives",
      },
    ],
  },
];

const mscFunctions = [
  {
    title: "Identify",
    icon: "bi:search",
    color: "text-[#0D6EFD]",
    description:
      "Inventory of all critical OT and IT systems, their interdependencies, and cyber exposure pathways - network connections, removable media, third-party access.",
  },
  {
    title: "Protect",
    icon: "bi:shield-check",
    color: "text-[#198754]",
    description:
      "Technical and procedural controls proportionate to identified risks - network segmentation, access control, patch management, change management procedures.",
  },
  {
    title: "Detect",
    icon: "bi:eye",
    color: "text-[#0DCAF0]",
    description:
      "Monitoring capabilities and alerting for anomalous activity on critical systems, particularly bridge navigation and engine control systems.",
  },
  {
    title: "Respond",
    icon: "bi:lightning-charge",
    color: "text-[#FFC107]",
    description:
      "Documented cyber incident response procedures, crew training, backup system activation, and reporting chains to shore-based management.",
  },
  {
    title: "Recover",
    icon: "bi:arrow-repeat",
    color: "text-[#DC3545]",
    description:
      "Contingency and restoration procedures - including manual fallback capabilities - to restore critical system functionality following a cyber incident.",
  },
];

const ismElements = [
  {
    title: "Element 1.2.2 - Risk Assessment",
    icon: "bi:shield",
    color: "text-[#2F6BFF]",
    description:
      "Assess all identified risks to ships, personnel, and environment - now explicitly including cyber risks.",
  },
  {
    title: "Element 1.4 - Designated Person Ashore",
    icon: "bi:person-check",
    color: "text-[#1F9D5C]",
    description:
      "DPA with highest management access must have cyber risk oversight as part of their safety responsibility.",
  },
  {
    title: "Element 7 - Shipboard Operations",
    icon: "bi:clipboard",
    color: "text-[#22B8F0]",
    description:
      "Plans for safety-critical tasks must now encompass cyber-secure operating procedures for vessel systems.",
  },
  {
    title: "Element 8 - Emergency Preparedness",
    icon: "bi:exclamation-triangle",
    color: "text-[#FACC15]",
    description:
      "Drills must include cyber incident scenarios - with recorded evidence for ISM audit purposes.",
  },
];

const networkZones = [
  {
    title: "OT Zone",
    icon: "bi:gear",
    color: "text-[#EF4444]",
    intro: "Operational Technology - safety-critical systems:",
    items: [
      "Propulsion & steering controls",
      "Engine monitoring systems",
      "Ballast water management",
      "Cargo handling automation",
      "SCADA-based propulsion systems",
    ],
    footer: [
      { text: "Must be isolated", bold: true },
      {
        text: " from external network access except through tightly controlled, authenticated conduits.",
      },
    ],
  },
  {
    title: "IT Zone",
    icon: "bi:pc-display",
    color: "text-[#3B82F6]",
    intro: "Information Technology - administrative systems:",
    items: [
      "Crew welfare internet access",
      "Ship management software",
      "ERP/procurement connections",
      "Shore-based analytics integrations",
      "Business communications",
    ],
    footer: [
      { text: "May interface with shore-based networks but " },
      { text: "must not", bold: true },
      { text: " provide a pathway to the OT Zone." },
    ],
  },
  {
    title: "Navigation Zone",
    icon: "bi:compass",
    color: "text-[#22C55E]",
    intro: "Bridge navigation equipment:",
    items: [
      "ECDIS (Electronic Charts)",
      "AIS (Automatic Identification)",
      "Radar systems",
      "GNSS receivers",
      "Autopilot systems",
    ],
    footer: [
      { text: "May overlap with OT or treated as a " },
      { text: "dedicated zone", bold: true },
      { text: " given safety-critical importance." },
    ],
  },
];

const e26Requirements = [
  {
    title: "Asset Inventory",
    icon: "bi:list-ul",
    color: "text-[#0D6EFD]",
    description:
      "Complete hardware, software, and communication inventory with criticality classification for all cyber-reliant ship systems.",
  },
  {
    title: "Access Control",
    icon: "bi:key",
    color: "text-[#198754]",
    description:
      "Role-based access; unique identities for all users; mandatory MFA for remote access to OT systems; no default credentials.",
  },
  {
    title: "Patch Management",
    icon: "bi:patch-check",
    color: "text-[#FFC107]",
    description:
      "Vendor security advisory monitoring, applicability assessment, testing, and deployment under change management control.",
  },
  {
    title: "Remote Access Security",
    icon: "bi:lock",
    color: "text-[#DC3545]",
    description:
      "VPN with MFA, least-privilege, and full session logging for all vendor maintenance connections and satellite internet pathways.",
  },
  {
    title: "Incident Detection & Response",
    icon: "bi:eye",
    color: "text-[#0DCAF0]",
    description:
      "Monitoring capability for OT and Navigation zones; documented response procedures aligned with company SMS incident response.",
  },
  {
    title: "Class Documentation",
    icon: "bi:file-earmark-text",
    color: "text-[#6C757D]",
    description:
      "All cyber resilience documentation (CSMP) submitted to the classification society as part of newbuilding plan approval.",
  },
];

const scopesCoveredURe27 = [
  "Propulsion and steering control systems",
  "Engine monitoring and control systems",
  "Power management systems",
  "Cargo management and monitoring systems",
  "Ballast water treatment system",
  "Fire detection and suppression systems",
  "Navigation systems (ECDIS, radar, AIS, GNSS)",
  "Communication systems (GMDSS, VSAT, LTE)",
  "Dynamic positioning systems",
  "Access control and CCTV systems",
  "Remote diagnostic and monitoring interfaces",
  "Any onboard automation relying on digital technology",
];

type Part = { text: string; bold?: boolean; italic?: boolean };

const e27Categories: {
  title: string;
  icon: string;
  circle: string;
  description: Part[];
}[] = [
  {
    title: "Category 1: Identification & Authentication",
    icon: "bi:person-check",
    circle: "bg-[#006AFF]",
    description: [
      {
        text: "Unique user identification, role-based access, MFA where appropriate. No shared or default credentials in delivered configurations. All authentication events logged with timestamps.",
      },
    ],
  },
  {
    title: "Category 2: Secure Communication",
    icon: "bi:shield-check",
    circle: "bg-[#198754]",
    description: [
      {
        text: "All network-capable systems must support encrypted communications (TLS 1.2 minimum). Insecure protocols (Telnet, unencrypted FTP, SNMPv1) must not be required for core functionality.",
      },
    ],
  },
  {
    title: "Category 3: Firmware & Software Security",
    icon: "bi:code-square",
    circle: "bg-[#FFC107]",
    description: [
      {
        text: "Software Bill of Materials (SBOM) required. Firmware must be cryptographically signed. Suppliers must commit to a defined vulnerability disclosure and patch support lifecycle.",
      },
    ],
  },
  {
    title: "Category 4: Logging & Auditability",
    icon: "bi:file-earmark-text",
    circle: "bg-[#0DCAF0]",
    description: [
      {
        text: "Security-relevant event logs with tamper-evident properties, exportable to SIEM platforms in standard formats, with configurable retention meeting voyage data recording requirements.",
      },
    ],
  },
  {
    title: "Category 5: Resilience & Recovery",
    icon: "bi:arrow-repeat",
    circle: "bg-[#DC3545]",
    description: [
      {
        text: "Secure backup/restoration support. Critical systems must demonstrate graceful degradation - maintaining minimum safe functionality under partial cyber compromise. Manual overrides independent of network connectivity required.",
      },
    ],
  },
  {
    title: "E26 vs E27 - The Key Distinction",
    icon: "bi:layers",
    circle: "bg-[#6610F2]",
    description: [
      { text: "E26", bold: true },
      { text: " is addressed to the " },
      { text: "shipowner/shipbuilder", italic: true },
      { text: " governing the vessel as a whole. " },
      { text: "E27", bold: true },
      { text: " is addressed to " },
      { text: "equipment manufacturers", italic: true },
      {
        text: " governing individual products. Together they create a supply-chain-to-operation cyber resilience framework.",
      },
    ],
  },
];

const maritimeThreats = [
  {
    title: "GNSS/GPS Spoofing & Jamming",
    icon: "bi:geo-alt",
    color: "text-[#DC3545]",
    description:
      "Deliberate manipulation of satellite navigation signals deceives ECDIS into displaying an incorrect vessel position. Documented in the Black Sea, Persian Gulf, and Eastern Mediterranean. For MASS with no human watchkeeper, GNSS spoofing is potentially catastrophic - no visual reality check exists.",
  },
  {
    title: "AIS Manipulation",
    icon: "bi:broadcast",
    color: "text-[#FFC107]",
    description:
      "AIS uses unauthenticated VHF transmissions that can be manipulated relatively easily. Ghost vessels can be injected into AIS data, causing MASS collision avoidance systems to take inappropriate evasive manoeuvres. Real vessels can have their identity spoofed.",
  },
  {
    title: "ECDIS Vulnerabilities",
    icon: "bi:display",
    color: "text-[#0DCAF0]",
    description:
      "Multiple vulnerability disclosures document serious weaknesses: outdated OS (Windows XP/7), unencrypted network communications, USB exploitation via chart update processes, and no integrity verification on chart data files. A compromised ECDIS is a compromised navigator.",
  },
  {
    title: "Satellite & VSAT Exploitation",
    icon: "bi:wifi",
    color: "text-[#0D6EFD]",
    description:
      "Many maritime VSAT terminals configured with factory-default credentials, exposed management interfaces, and inadequate segregation between the satellite uplink and vessel internal networks. Nation-state actors exploit VSAT as an entry point to vessel OT networks.",
  },
  {
    title: "OT-IT Convergence Risks",
    icon: "bi:diagram-3",
    color: "text-[#198754]",
    description:
      "Connections between vessel OT and shore-based enterprise systems create data pathways between IT networks (internet-facing) and OT networks (physical control). A compromised shore- based IT environment can propagate to vessel OT systems.",
  },
  {
    title: "Remote Access Vulnerabilities",
    icon: "bi:cloud-arrow-up",
    color: "text-[#6C757D]",
    description:
      "Vendor remote access for propulsion systems and navigation maintenance has expandedsignificantly. Many implementations use insecure protocols, lack MFA, and provide broader access than necessary. Compromised vendor credentials have been implicated in multiple documented maritime incidents.",
  },
];

const otItPriorities = [
  {
    title: "IT Security Priority: CIA Triad",
    icon: "bi:laptop",
    color: "text-[#2F6BFF]",
    description:
      "In enterprise IT, Confidentiality leads the triad. Patching on a monthly or quarterly schedule is standard and expected. Downtime for patching is typically acceptable.",
    examplesLabel: "Maritime IT examples:",
    examples:
      "Ship management software, crew welfare internet, ERP systems, administrative portals.",
  },
  {
    title: "OT Security Priority: AIC (Inverted)",
    icon: "bi:gear",
    color: "text-[#EF4444]",
    description:
      "In maritime OT, Availability comes first - a stopped engine is an immediate safety emergency. Patching requires port call, vendor involvement, system shutdown, andextensive post-patch validation. Many systems run unsupported OS due to vendor certification constraints.",
    examplesLabel: "Maritime OT examples:",
    examples:
      "Engine SCADA, propulsion controls, ballast systems, dynamic positioning.",
  },
];

const segmentationOptions = [
  {
    title: "Industrial-Grade Firewalls & UTM",
    description:
      "OT-aware appliances as zone boundaries between OT and IT networks - without impacting OT communication protocols.",
  },
  {
    title: "Data Diodes",
    description:
      "Unidirectional gateways for monitoring data flowing from OT to shore-based analytics - no return path physically possible.",
  },
  {
    title: "Dedicated VPN Concentrators",
    description:
      "Enforcing strict remote access controls with mandatory MFA, session monitoring, and time-limited vendor access windows.",
  },
  {
    title: "Passive OT Network Monitoring",
    description:
      "Visibility into OT network traffic without creating new connectivity risks - anomaly detection without active probing that could disturb control systems.",
  },
];

const implementationPhases = [
  {
    step: 1,
    title: "Identify & Assess",
    duration: "Weeks 1–8",
    items: [
      "Vessel asset inventory (OT/IT/Nav)",
      "Network architecture mapping",
      "Gap assessment vs MSC.428 & E26",
      "Risk ratings for vulnerabilities",
    ],
  },
  {
    step: 2,
    title: "Design & Architect",
    duration: "Weeks 8–20",
    items: [
      "SMS update for MSC.428(98)",
      "Zone & conduit architecture (E26)",
      "Cyber Security Management Plan",
      "UR E27 supply chain specs",
    ],
  },
  {
    step: 3,
    title: "Implement & Verify",
    duration: "Weeks 20–40",
    items: [
      "Deploy segmentation controls",
      "Access control configuration",
      "Crew & shore staff training",
      "Class society plan approval",
    ],
  },
  {
    step: 4,
    title: "Test & Validate",
    duration: "Ongoing",
    items: [
      "OT/IT penetration testing",
      "Tabletop cyber incident exercises",
      "Backup & recovery validation",
      "Crew competency assessments",
    ],
  },
];

const portHubs = [
  {
    title: "Mumbai - Western Seaboard Command Centre",
    description:
      "Home to the majority of India's shipping company HQs and ship management firms. JNPT - India's largest container port - with automated stacking cranes and container handling creates exactly the OT environment IACS UR E26/E27 addresses. Mumbai-based shipowners face ISM Code audits where cyber provisions are routinely checked.",
    ports: "JNPT, Mumbai Port, Nhava Sheva",
  },
  {
    title: "Chennai - East Coast Gateway & Offshore Hub",
    description:
      "Handles substantial automotive, bulk, and container cargo. Significant offshore vessel operators in Bay of Bengal oil and gas use dynamic positioning systems - high-consequencecyber targets. ISECURION serves Chennai's offshore maritime sector with DP system security assessments alongside full compliance services.",
    ports: "Chennai Port, Kamarajar (Ennore) Port",
  },
  {
    title: "Kochi - Kerala's Maritime Capital & MASS Hub",
    description:
      "Cochin Port is the largest by volume on India's west coast, investing in automated terminal operations and smart port infrastructure. Kochi is positioning itself as a hub for maritimetechnology innovation including autonomous vessel R&D. MASS developers here face the full regulatory stack - IACS UR E26/E27 and the emerging IMO MASS Code.",
    ports: "Cochin Port, Vallarpadam International Container Terminal",
  },
  {
    title: "Visakhapatnam - Strategic Navy & Commercial Hub",
    description:
      "Host of the Eastern Naval Command and a major commercial port with ongoing automation investments creating an expanding OT cybersecurity scope. Commercial operators serving the offshore energy sector engage ISECURION for maritime cyber resilience programmes aligned with both IMO and energy sector security standards.",
    ports: "Visakhapatnam Port, Gangavaram Port",
  },
  {
    title: "Kolkata & Haldia - Inland Waterway Frontier",
    description:
      "Kolkata Port and Haldia Dock Complex serve as gateways for Northeast India's trade. India's Inland Waterways Authority is investing in digitally enabled vessel management systems for the growing river transport sector - a developing cyber risk frontier that faces many of the same OT security challenges as deep-sea shipping but lacks a mature regulatory framework. ISECURION advises both deep-sea operators and inland waterway stakeholders in Kolkata.",
    ports: "Kolkata Port, Haldia Dock Complex, Syama Prasad Mookerjee Port",
  },
];

const maritimeServices = [
  {
    title: "Maritime Cyber Gap Assessment",
    icon: "bi:search",
    color: "text-[#0D6EFD]",
    description:
      "Comprehensive assessment against MSC.428(98), ISM Code, SOLAS, and IACS UR E26/E27. Delivered as a prioritized remediation roadmap with class-society-ready documentation.",
  },
  {
    title: "SMS Cyber Integration",
    icon: "bi:clipboard-check",
    color: "text-[#198754]",
    description:
      "Full development or revision of Safety Management System documentation to incorporate cyber risk management procedures that satisfy IMO MSC.428(98) and withstand ISM Code audit scrutiny by flag states and ROs.",
  },
  {
    title: "IACS E26 Architecture Design",
    icon: "bi:diagram-3",
    color: "text-[#0DCAF0]",
    description:
      "Zone-and-conduit network architecture design for newbuildings; Cyber Security Management Plan (CSMP) for class approval submission; supply chain specification for UR E27 compliance.",
  },
  {
    title: "OT/IT Penetration Testing",
    icon: "bi:shield-slash",
    color: "text-[#DC3545]",
    description:
      "Maritime-specific penetration testing of vessel OT networks, ECDIS, VSAT terminals, and remote access pathways - using passive-safe methodologies that do not impact vessel operations.",
  },
  {
    title: "MASS Security Advisory",
    icon: "bi:robot",
    color: "text-[#FFC107]",
    description:
      "Security architecture review and threat modelling for autonomous vessel programmes; remote command centre security design; communication link security for satellite-connected MASS operations.",
  },
  {
    title: "Crew & Shore Staff Training",
    icon: "bi:mortarboard",
    color: "text-[#6C757D]",
    description:
      "IMO Model Course-aligned cybersecurity awareness and competency training including tabletop cyber incident response exercises with recorded evidence for SMS audit compliance.",
  },
  {
    title: "Port & Terminal OT Security",
    icon: "bi:buildings",
    color: "text-[#0D6EFD]",
    description:
      "Cybersecurity assessments for port automation systems, terminal operating systems, VTMS, and port community systems - covering cyber resilience and ISPS Code Ship Security Plan alignment.",
  },
  {
    title: "Managed Maritime SOC",
    icon: "bi:bar-chart-line",
    color: "text-[#198754]",
    description:
      "Continuous monitoring for vessel and port OT environments - maritime-aware threat detection, incident response on call, and monthly reporting calibrated to the voyage cycle of your fleet.",
  },
];

const faqs = [
  {
    question:
      "Is IMO MSC.428(98) compliance mandatory for all Indian-flagged ships?",
    answer:
      "Yes. IMO MSC.428(98) applies to all ships under ISM Code requirements - all cargo ships of 500 GT and above, and passenger ships on international voyages. For Indian-flagged vessels, the DGS expects cyber risk management incorporated in the SMS and will check compliance during ISM Code document audits. Port State Control authorities at foreign ports apply the same standard. Ships found lacking adequate cyber SMS provisions can receive observations or, in cases of persistent non-compliance, detentions.",
  },
  {
    question: "What is the difference between IACS UR E26 and IACS UR E27?",
    answer:
      "IACS UR E26 covers the cyber resilience requirements for the ship as a whole - its overarching framework, network zones, conduits, and governance architecture. It is addressed primarily to the shipowner and shipbuilder. IACS UR E27 drills down into the cyber resilience requirements for individual onboard systems and equipment - it is addressed to system and equipment manufacturers and suppliers. Both apply to ships contracted for construction on or after 1 July 2024. Together they create a comprehensive supply-chain-to-operation cyber resilience framework.",
  },
  {
    question: "Do existing vessels need to comply with IACS UR E26 and E27?",
    answer:
      "IACS UR E26 and E27 formally apply to ships contracted for construction on or after 1 July 2024. However, IACS member societies are increasingly applying the principles as best practice during class renewals and special surveys for existing vessels. Additionally, MSC.428(98) already requires existing vessels to manage cyber risk - and the E26 architecture provides the most technically defensible framework for doing so. ISECURION recommends that all in-service vessel operators conduct an E26-aligned gap assessment regardless of whether formal class compliance is required today.",
  },
  {
    question:
      "What OT systems on ships are in scope for cyber risk management?",
    answer:
      "In-scope Operational Technology (OT) systems include: ECDIS, AIS, GMDSS, engine control and monitoring systems, ballast water management systems, cargo handling automation, SCADA-based propulsion controls, bridge navigation systems, power management systems, fire detection and suppression systems, dynamic positioning systems, and access control/CCTV systems. Any system that uses digital technology to perform or support a safety-critical or operationally critical function is in scope.",
  },
  {
    question:
      "Why is maritime OT security different from standard IT security?",
    answer:
      "Maritime OT security differs fundamentally in its priorities. In IT security, confidentiality often leads. In maritime OT, availability comes first - a stopped engine is an immediate safety emergency. Patch management is deeply problematic: it typically requires a port call, vendor involvement, system shutdown, and extensive post-patch validation. Many maritime OT systems run on technically out-of-support operating systems not because of negligence, but because the vendor has not released certified patches, or patching voids classification certifications. A cyber resilience programme applying enterprise IT logic to maritime OT will create safety risks rather than reduce cyber risks.",
  },
  {
    question: "What is GNSS spoofing and how does it threaten MASS?",
    answer:
      "GNSS spoofing involves broadcasting false GPS signals stronger than the genuine satellite signal, deceiving a vessel's navigation systems into believing it is at a different position. For conventional vessels, an experienced watchkeeper may notice the discrepancy between displayed position and visual observation. For MASS with no human watchkeeper, GNSS spoofing is potentially catastrophic - the vessel's autonomous navigation algorithms will navigate based on the false position, potentially directing it toward shoals, restricted areas, or other vessels. Documented spoofing incidents have occurred in the Black Sea, Persian Gulf, and Eastern Mediterranean.",
  },
  {
    question:
      "Does ISECURION provide maritime cybersecurity services in Mumbai, Chennai, Kochi, and Visakhapatnam?",
    answer:
      "Yes. ISECURION delivers end-to-end maritime cybersecurity services including gap assessments, OT/IT penetration testing, SMS documentation for ISM Code compliance, and IACS UR E26/E27 compliance advisory across all major Indian maritime hubs - Mumbai, Chennai, Kochi, Visakhapatnam, and Kolkata. We also serve operators in Kandla, Paradip, Tuticorin, Mangaluru, and other port cities. Our Bangalore headquarters supports pan-India delivery with maritime-specialist teams.",
  },
  {
    question: "How long does a maritime cyber gap assessment typically take?",
    answer:
      "For a single vessel, a comprehensive cyber gap assessment against MSC.428(98) and IACS UR E26 can be completed in 5–10 working days of combined remote and onboard assessment activity, followed by a report preparation period. For a fleet, ISECURION uses a tiered approach - detailed assessment of representative vessel classes followed by fleet-wide review - that achieves comprehensive coverage efficiently. Port facility assessments typically take 5–15 working days depending on terminal complexity and automation scope.",
  },
  {
    question:
      "Will maritime penetration testing affect vessel operations or safety?",
    answer:
      "Professional maritime penetration testing uses passive-safe methodologies specifically designed not to impact vessel operations. For OT systems, ISECURION uses passive network monitoring and architecture review techniques rather than active probing that could trigger safety system responses. Onboard testing is typically scheduled during port calls. In all cases, a clear testing agreement defines scope, excluded systems, and procedures if unexpected impacts are observed. The Master retains full authority to halt testing at any time.",
  },
  {
    question:
      "What are the cyber insurance requirements Indian shipowners should know?",
    answer:
      "The marine insurance market is increasingly requiring evidence of cyber risk management for hull and P&I coverage. Lloyd's Market Association clauses CL380 (hull) and CL370 (cargo) have created significant uncertainty about cyber-caused losses under traditional marine hull policies. Insurers are asking for ISM cyber compliance evidence, penetration test reports from the last 12 months, and crew training records as conditions for favourable coverage terms. Insurers may also introduce premium loadings for vessels without demonstrable cyber resilience programmes. ISECURION's assessment and compliance documentation directly supports cyber insurance procurement.",
  },
  {
    question: "Does ISECURION provide ISM Code SMS documentation support?",
    answer:
      "Yes. ISECURION provides full SMS cyber integration support: review of existing SMS against MSC.428(98) requirements; development of cyber-specific SMS procedures covering identification, protection, detection, response, and recovery; cyber incident response procedure templates with crew drill checklists; and support for crew competency demonstration during ISM audits. Documentation is aligned with the audit expectations of major Recognized Organizations including IRCLASS, DNV, Bureau Veritas, and Lloyd's Register.",
  },
  {
    question: "How often should maritime operators conduct cyber assessments?",
    answer:
      "Maritime operators should perform cyber assessments at least annually, as well as: after any significant vessel system modification or new equipment installation; before ISM Code annual verification audits; before new class renewals or special surveys; when engaging new vessel management systems or remote monitoring platforms; when onboarding new vendor remote access relationships; and following any suspected cyber incident or anomalous system behaviour. Annual penetration testing of OT/IT systems is increasingly expected by both class societies and marine insurers.",
  },
];

function MaritimeCybersecurityMassIndia() {
  return (
    <div className="bg-[#060D1B]">
      {/* hero section  */}
      <section
        className="w-full bg-cover bg-center bg-no-repeat py-16 sm:py-20"
        style={{ backgroundImage: `url(${herobackground.src})` }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center space-y-4 px-6 text-center sm:px-10">
          <InsightBreadcrumb currentPage="Maritime Cybersecurity & MASS" />

          <h1 className="mx-auto max-w-3xl text-[#FFFFFF]">
            Cybersecurity Resilience for Autonomous Maritime Systems (MASS)
          </h1>

          <ul className="flex flex-wrap justify-center gap-3">
            {maritimeSystems.map((item, index) => (
              <li
                key={index}
                className={`rounded-full border bg-[#EAFAF1] px-4 py-2 ${item.border}`}
              >
                <span className={`text-xs font-bold ${item.textColor}`}>
                  {item.compliance}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Introduction: Why Maritime Cybersecurity Can No Longer Be an Afterthought */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-4">
          <Animation>
            <h2 className="text-[#FEFEFE] max-w-3xl">
              Introduction: Why Maritime Cybersecurity Can No Longer Be an
              Afterthought
            </h2>
          </Animation>
          <Animation>
            <p className="sectionDescription text-[#D1D1D1]">
              India's sea lanes connecting Mumbai to Singapore, Chennai to
              Rotterdam, and Kochi to Colombo have always carried strategic
              risk. But the nature of that risk has fundamentally changed.
              Modern vessels are sophisticated cyber-physical systems where
              Electronic Chart Display and Information Systems (ECDIS),
              Automatic Identification Systems (AIS), Engine Control and
              Monitoring Systems, satellite communications platforms, and cargo
              automation software operate in an increasingly connected - and
              increasingly vulnerable - environment.
            </p>
          </Animation>
          <Animation>
            <p className="sectionDescription text-[#D1D1D1]">
              The emergence of{" "}
              <span className="text-[#FFFFFF]">
                Autonomous Maritime Systems (MASS)
              </span>{" "}
              amplifies this exposure dramatically. MASS removes the human
              watchkeeper from the bridge, placing navigational, mechanical, and
              safety authority in onboard algorithms and remote command centres
              connected via satellite and cellular links. A cyber attacker who
              compromises a MASS does not merely disrupt paperwork - they can
              gain physical control of a vessel worth hundreds of millions of
              dollars, carrying cargo worth potentially billions more.
            </p>
          </Animation>
          <Animation>
            <p className="sectionDescription text-[#D1D1D1]">
              For Indian shipping companies, port operators, and maritime
              service providers, the stakes are particularly high. India ranks
              among the world's top ship-owning nations, operating 12 major
              ports handling over 700 million tonnes of cargo annually.
              Non-compliance with the international cyber regulatory stack risks
              port-state control detention, insurance coverage disputes, and
              catastrophic liability exposure following an incident.
            </p>
          </Animation>
          <Animation>
            <div className="flex items-center gap-4 rounded-lg p-5 bg-[#FBBF2412] border-l-4 border-[#C8912A]">
              <span>
                <Icon
                  icon="bi:exclamation-triangle-fill"
                  className="text-2xl text-[#FBBF24]"
                />
              </span>
              <p className="text-base font-semibold leading-[24px] text-[#D1D1D1]">
                <span className="text-[#FFFFFF]">
                  Real-World Maritime Cyber Incidents:{" "}
                </span>{" "}
                The 2017 NotPetya attack paralysed Maersk's global fleet
                operations, causing $300M+ in losses. A South African container
                terminal was crippled by ransomware for weeks in 2021. GPS
                spoofing incidents have repeatedly displaced vessels in the
                Persian Gulf and Black Sea. These are documented operational
                catastrophes - not theoretical scenarios.
              </p>
            </div>
          </Animation>
          <Animation>
            <p className="sectionDescription text-[#D1D1D1]">
              Educational institutions are now among the most targeted sectors -
              and so is maritime. For those operating in Mumbai, Chennai, Kochi,
              Visakhapatnam, and Kolkata, ensuring cybersecurity and regulatory
              compliance is no longer optional - it is foundational to
              institutional credibility, trading viability, and stakeholder
              trust.
            </p>
          </Animation>
          <Animation>
            <p className="sectionDescription text-[#D1D1D1]">
              <span className="font-semibold text-[#FFFFFF]">ISECURION </span>
              {""}
              specializes in maritime OT/IT cybersecurity and compliance,
              helping Indian shipping companies, port operators, and MASS
              developers identify vulnerabilities, validate security controls,
              and achieve audit-ready compliance for every applicable
              regulation.
            </p>
          </Animation>
        </div>
      </section>

      {/* The Maritime Cyber Risk Reality  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="text-[#FEFEFE]">The Maritime Cyber Risk Reality</h2>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {maritimeStats.map((item, index) => (
              <AnimatedCard
                key={item.value}
                delay={index * 0.15}
                className="flex flex-col items-center rounded-lg border border-[#D1D1D124] bg-[#060D1B] px-6 py-7 text-center"
              >
                <Icon
                  icon={item.icon}
                  className={`mb-3 h-9 w-9 ${item.color}`}
                />
                <h3 className="mb-2 text-base font-semibold text-white sm:text-lg">
                  {item.value}
                </h3>
                <p className="text-[13px] font-normal leading-relaxed text-[#D1D1D1] sm:text-sm">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Maritime Systems Are Prime Targets for Cybercriminals  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="max-w-2xl text-[#FEFEFE]">
              Why Maritime Systems Are Prime Targets for Cybercriminals
            </h2>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {maritimeTargets.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="flex flex-col items-center rounded-lg border border-[#DADADA17] bg-[#060E1E] px-6 py-7 text-center"
              >
                <Icon
                  icon={item.icon}
                  className={`mb-4 h-9 w-9 ${item.color}`}
                />
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-[13px] font-normal leading-relaxed text-[#D1D1D1] sm:text-sm">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>

          {/* Critical impact callout */}
          <AnimatedCard
            delay={0.6}
            className="mt-8 flex items-start gap-3 rounded-lg border-l-4 border-[#C8912A] bg-[#FBBF2412] px-5 py-4"
          >
            <Icon
              icon="bi:exclamation-triangle-fill"
              className="mt-0.5 h-5 w-5 shrink-0 text-[#FBBF24]"
            />
            <p className="text-sm sm:text-base font-normal leading-relaxed text-[#D1D1D1]">
              <span className="font-semibold text-white">Critical Impact:</span>{" "}
              Maritime cyber attacks can result in cargo theft, environmental
              incidents, grounding or collision, vessel seizure by hostile
              actors, regulatory detention, P&I insurance disputes, and - in the
              worst case for MASS - complete loss of control of an unmanned
              vessel.
            </p>
          </AnimatedCard>
        </div>
      </section>

      {/* The International Regulatory Landscape: A Layered Compliance Stack  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-2xl text-[#FEFEFE]">
                The International Regulatory Landscape: A Layered Compliance
                Stack
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Maritime cybersecurity regulation operates in layers. Each layer
                addresses different actors, different timescales, and different
                technical depths. Understanding how they interlock is essential
                before any compliance programme can be designed effectively.
              </p>
            </div>
          </Animation>

          <div className="mt-10 rounded-lg bg-[#090B21] p-4 sm:p-8">
            <h3 className="mb-6 text-center text-xs font-semibold uppercase  text-white sm:text-sm">
              {regulatoryStackTitle}
            </h3>

            <div className="flex flex-col">
              {regulatoryStack.map((layer, index) => (
                <div key={layer.items[0].title}>
                  <AnimatedCard
                    delay={index * 0.15}
                    className={`grid grid-cols-1 gap-2 ${layer.cols}`}
                  >
                    {layer.items.map((item) => (
                      <div
                        key={item.title}
                        className={`rounded-md px-4 py-3 text-center ${layer.bg}`}
                      >
                        <p className="text-sm font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs font-normal text-[#FFFFFF]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </AnimatedCard>

                  {index < regulatoryStack.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="py-1.5 text-center text-sm leading-none text-[#AAAAAA]"
                    >
                      ↓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* IMO Resolution MSC.428(98) - The Mandate That Changed Everything  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-4xl text-[#FEFEFE]">
                IMO Resolution MSC.428(98) - The Mandate That Changed Everything
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                Adopted at the IMO Maritime Safety Committee's 98th Session in
                June 2017, Resolution MSC.428(98) represents the pivotal moment
                when cyber risk became a first-class maritime safety concern. It
                mandates that cyber risks be incorporated into existing Safety
                Management Systems, no later than the first annual verification
                of the company's Document of Compliance after{" "}
                <span className="font-semibold text-[#FFFFFF]">
                  1 January 2021
                </span>
                .
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                The resolution is deliberately non-prescriptive - it does not
                mandate a specific technical standard. It requires demonstrable
                intent and evidence: your SMS must show identified cyber risks,
                assessed risks, and proportionate risk management measures.
              </p>
            </div>
          </Animation>

          <div className="border border-[#0066FF0F] p-5 mt-5">
            <div className="mb-1 flex items-center gap-3">
              <Icon
                icon="bi:info-circle"
                className="h-5 w-5 shrink-0 text-white"
              />
              <h2 className="text-base sm:text-lg font-semibold text-white">
                What MSC.428(98) Requires in Your SMS - The Five Functions
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-5">
              {mscFunctions.map((item, index) => (
                <AnimatedCard
                  key={item.title}
                  delay={index * 0.15}
                  className="rounded-md bg-white px-5 py-4 md:[&:last-child:nth-child(odd)]:col-span-2"
                >
                  <div className="mb-1 flex items-center gap-2">
                    <Icon
                      icon={item.icon}
                      className={`h-4 w-4 shrink-0 ${item.color}`}
                    />
                    <h3 className="text-sm font-semibold text-[#222222] ">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm font-normal text-[#222222] ">
                    {item.description}
                  </p>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The ISM Code - Structural Home for Cyber Risk Management */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                The ISM Code - Structural Home for Cyber Risk Management
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                The ISM Code (SOLAS Chapter IX) provides the structural
                architecture through which MSC.428(98) is operationalized. The
                relevant ISM elements for cyber integration include:
              </p>
            </div>
          </Animation>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ismElements.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-md bg-[#F4F0E8] px-5 py-4"
              >
                <div className="mb-1 flex items-center gap-2">
                  <Icon
                    icon={item.icon}
                    className={`h-4 w-4 shrink-0 ${item.color}`}
                  />
                  <h3 className="text-sm font-semibold text-[#1F1F1F] sm:text-base">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm font-normal leading-relaxed text-[#2B2B2B] sm:text-base">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="mt-8 rounded-lg p-5 bg-[#22D3EE12] border-l-4 border-[#0FEADB]">
              <p className="text-[15px] font-normal text-[#D1D1D1]">
                <span className="font-semibold text-[#FFFFFF]">
                  Indian ISM Compliance Context:
                </span>{" "}
                The Directorate General of Shipping (DGS) expects cyber risk
                management incorporated in the SMS for all Indian-flagged ISM
                vessels. ROs including IRCLASS, Bureau Veritas, DNV, and Lloyd's
                Register routinely check cyber SMS provisions during annual
                verifications. Port State Control at foreign ports applies the
                same standard. ISECURION has helped multiple Indian shipowners
                update their SMS to achieve full cyber compliance before audit.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      {/* SOLAS and ISPS Code - The Security Architecture Layer  */}
      <Animation>
        <section className="w-full py-14">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-4">
            <h2 className="text-[#FEFEFE] max-w-3xl">
              SOLAS and ISPS Code - The Security Architecture Layer
            </h2>
            <p className="sectionDescription text-[#D1D1D1]">
              SOLAS Chapter XI-2 - implemented through the ISPS Code - mandates
              Ship Security Plans (SSPs). These are now expected to explicitly
              address cyber threats to onboard security systems including access
              control, CCTV, and communications. SOLAS Chapter V (Safety of
              Navigation) is also directly relevant: it mandates ECDIS and AIS
              whose cybersecurity integrity is critical to navigational safety.
            </p>
          </div>
        </section>
      </Animation>

      {/* IACS UR E26 - Cyber Resilience of Ships: Architecture, Zones & Governance  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="text-[#FEFEFE] max-w-3xl">
                IACS UR E26 - Cyber Resilience of Ships: Architecture, Zones &
                Governance
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                IACS Unified Requirement E26, effective for ships contracted on
                or after 1 July 2024, mandates a comprehensive, architecturally
                grounded approach to ship-level cyber resilience that goes far
                beyond policy documentation. It applies to all IACS-classed
                vessels - virtually all commercially significant ships
                worldwide.
              </p>
            </div>
          </Animation>
          <div className="mt-5">
            <h3 className="text-lg sm:text-xl font-medium text-[#FEFEFE]">
              Core Architecture: Zones and Conduits (from IEC 62443)
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-5">
              {networkZones.map((zone, index) => (
                <AnimatedCard
                  key={zone.title}
                  delay={index * 0.15}
                  className="rounded-lg border border-[#3263B199] bg-[#00276700] p-6"
                >
                  <Icon
                    icon={zone.icon}
                    className={`mb-4 h-9 w-9 ${zone.color}`}
                  />

                  <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                    {zone.title}
                  </h3>
                  <p className="mb-3 text-sm font-normal text-[#D1D1D1]">
                    {zone.intro}
                  </p>

                  <ul className="mb-5 flex flex-col gap-1.5">
                    {zone.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm font-normal text-[#D1D1D1]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D1D1D1]" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                    {zone.footer.map((part, i) =>
                      part.bold ? (
                        <span key={i} className="font-semibold text-white">
                          {part.text}
                        </span>
                      ) : (
                        <span key={i}>{part.text}</span>
                      ),
                    )}
                  </p>
                </AnimatedCard>
              ))}
            </div>
          </div>
          <div className="">
            <div className="mb-2 flex items-center gap-3 mt-5">
              <Icon
                icon="bi:shield-check"
                className="h-5 w-5 shrink-0 text-white"
              />
              <h2 className="text-base sm:text-lg font-bold text-white ">
                IACS UR E26 Key Requirements Summary
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {e26Requirements.map((item, index) => (
                <AnimatedCard
                  key={item.title}
                  delay={index * 0.15}
                  className="rounded-md border border-[#DEE2E6] bg-[#A2BFFF] px-5 py-4"
                >
                  <div className="mb-1 flex items-center gap-2">
                    <Icon
                      icon={item.icon}
                      className={`h-4 w-4 shrink-0 ${item.color}`}
                    />
                    <h3 className="text-sm font-semibold text-[#222222] sm:text-base">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm font-normal leading-relaxed text-[#222222] ">
                    {item.description}
                  </p>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* IACS UR E26 and Autonomous Maritime Systems (MASS) */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-2xl text-[#FEFEFE]">
                IACS UR E26 and Autonomous Maritime Systems (MASS)
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                For MASS - vessels operating with reduced or zero crew onboard -
                UR E26's requirements become exponentially more demanding. The
                absence of a human watchkeeper means any cyber-induced system
                failure has no immediate manual override. The remote command
                centre (RCC) controlling MASS becomes itself a critical cyber
                asset that must be secured, monitored, and resilient against
                attack. Communication links between the RCC and vessel -
                satellite, cellular, radio - must be encrypted, authenticated,
                and protected against manipulation.
              </p>
              <p className="sectionDescription text-[#D1D1D1]">
                IACS and IMO are actively developing supplementary guidance for
                MASS cyber requirements. MASS operators are advised to apply the
                most rigorous interpretation of E26 requirements and engage
                classification societies early in the design process for
                MASS-specific guidance.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      {/* IACS UR E27 - Cyber Resilience of Onboard Systems and Equipment  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-[#FEFEFE] max-w-4xl mx-auto lg:mx-0">
                IACS UR E27 - Cyber Resilience of Onboard Systems and Equipment
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                If UR E26 establishes the ship-level architecture, IACS UR E27
                addresses the individual components that populate it. UR E27
                applies to system and equipment manufacturers and suppliers,
                mandating that products delivered for installation on vessels
                contracted on or after 1 July 2024 meet defined cybersecurity
                requirements before receiving class acceptance. This introduces
                shared responsibility - manufacturers must design security in,
                not retrofit it.
              </p>
            </div>
          </Animation>
          <Animation>
            <div className="mt-10">
              <h3 className="text-lg sm:text-2xl font-semibold text-[#FFFFFF]">
                Scope - Systems Covered by UR E27
              </h3>
              <ul className="list-disc ml-10 mt-5 space-y-1">
                {scopesCoveredURe27.map((item, index) => (
                  <li
                    key={index}
                    className="text-base font-normal text-[#D1D1D1]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Animation>

          <div className="mt-8">
            <h2 className="text-lg sm:text-xl md:text-2xl font-medium text-[#FEFEFE]">
              UR E27 - Five Technical Requirement Categories
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {e27Categories.map((item, index) => (
                <AnimatedCard
                  key={item.title}
                  delay={index * 0.15}
                  className="rounded-lg border border-[#D1D1D124] bg-[#060D1B] p-6"
                >
                  <div className="mb-5 flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${item.circle}`}
                    >
                      <Icon icon={item.icon} className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-sm font-semibold leading-snug text-white sm:text-base">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                    {item.description.map((part, i) => (
                      <span
                        key={i}
                        className={`${part.bold ? "font-semibold text-white" : ""} ${
                          part.italic ? "italic text-white" : ""
                        }`}
                      >
                        {part.text}
                      </span>
                    ))}
                  </p>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                Understanding the Maritime & MASS Cyber Threat Landscape
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                The maritime threat environment is distinct from enterprise IT.
                Threat actors range from nation-state actors pursuing strategic
                disruption of sea lanes, to criminal organizations seeking
                ransomware payments, opportunistic hackers exploiting unpatched
                systems, and insider threats.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2 mt-10">
            {maritimeThreats.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-md p-4 bg-[#090B21]"
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <Icon
                    icon={item.icon}
                    className={`h-4 w-4 shrink-0 ${item.color}`}
                  />
                  <h3 className="text-base font-semibold text-white sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm font-normal leading-[20px] text-[#D1D1D1]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="mt-8 flex items-center gap-3 rounded-xl p-5 border-l-4 border-[#C8912A] bg-[#FBBF2412]">
              <span>
                <Icon
                  icon="bi:exclamation-triangle-fill"
                  className="text-2xl text-[#FBBF24]"
                />
              </span>
              <p className="text-sm sm:text-base font-semibold leading-5 text-[#D1D1D1]">
                <span className="text-[#FFFFFF]">
                  MASS-Specific Amplifiers:
                </span>{" "}
                For fully autonomous vessels, the consequences of successful
                cyber attacks are magnified by the absence of human presence to
                detect anomalies, override compromised systems, or take manual
                control. The remote command centre monitoring MASS becomes a
                high-value target - compromising it simultaneously disables
                human oversight for multiple vessels.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      {/* OT/IT Security Architecture for Maritime Environments  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-2xl text-[#FEFEFE]">
                OT/IT Security Architecture for Maritime Environments
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                OT security and IT security share some principles but differ
                critically in priorities, constraints, and acceptable
                remediation approaches. Maritime OT demands specialist
                understanding - generic IT security expertise is insufficient.
              </p>
            </div>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {otItPriorities.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-md border border-[#0000002D] bg-[#00000040] p-6 sm:p-8"
              >
                <Icon
                  icon={item.icon}
                  className={`mb-5 h-9 w-9 ${item.color}`}
                />
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </h3>
                <p className="mb-4 text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  {item.description}
                </p>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  <span className="font-semibold text-white">
                    {item.examplesLabel}
                  </span>{" "}
                  {item.examples}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Segmentation for Existing Vessels  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="text-[#FEFEFE]">
              Practical Segmentation for Existing Vessels
            </h2>
          </Animation>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {segmentationOptions.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#D1D1D124] bg-[#060D1B] p-6 sm:p-8"
              >
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-sm font-normal leading-relaxed text-[#9AA6CB]">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="mt-10 rounded-xl border border-[#A3CFBB] bg-[#D1E7DD] p-5">
              <p className="text-sm leading-relaxed text-[#0A3622] sm:text-[15px]">
                <Icon
                  icon="mdi:check-circle"
                  className="mr-2 inline-block h-5 w-5 align-text-bottom"
                />
                <span className="font-bold">ISECURION OT/IT Approach:</span> Our
                team combines IEC 62443-certified OT security professionals,
                IACS-aligned cybersecurity architects, and ISM Code specialists
                to deliver assessments and remediation programmes that are
                technically sound, operationally feasible, and fully aligned
                with the regulatory requirements that Indian maritime operators
                face
              </p>
            </div>
          </Animation>
        </div>
      </section>

      {/* Building a Compliant Maritime Cyber Resilience Programme: A Practical Roadmap  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <h2 className="max-w-3xl text-[#FEFEFE]">
              Building a Compliant Maritime Cyber Resilience Programme: A
              Practical Roadmap
            </h2>
          </Animation>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-10">
            {implementationPhases.map((phase, index) => (
              <AnimatedCard
                key={phase.title}
                delay={index * 0.15}
                className="rounded-xl bg-[#DADADA0A] px-6 py-8"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#0D6EFD] text-xl font-bold text-white">
                  {phase.step}
                </div>

                <h3 className="mb-2 text-center text-base font-semibold text-white sm:text-lg">
                  {phase.title}
                </h3>
                <p className="mb-5 text-center text-sm font-normal text-[#D1D1D1]">
                  {phase.duration}
                </p>

                <ul className="flex flex-col gap-1.5">
                  {phase.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-normal leading-relaxed text-[#D1D1D1]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D1D1D1]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* The Indian Maritime Cybersecurity Imperative: City-by-City Context  */}
      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                The Indian Maritime Cybersecurity Imperative: City-by-City
                Context
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                India's maritime geography places cybersecurity front and centre
                for port operators, shipowners, offshore operators, and
                logistics companies across multiple regions. Each major maritime
                hub presents a distinct profile of cyber risk exposure and
                regulatory obligation.
              </p>
            </div>
          </Animation>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-10">
            {portHubs.map((hub, index) => (
              <AnimatedCard
                key={hub.title}
                delay={index * 0.15}
                className="rounded-2xl border border-[#0000002D] bg-[#060D1B] p-6 sm:p-8 md:[&:last-child:nth-child(odd)]:col-span-2"
              >
                <h3 className="mb-3 text-base font-bold text-white sm:text-lg">
                  {hub.title}
                </h3>
                <p className="mb-5 text-sm font-normal leading-relaxed text-[#D1D1D1]">
                  {hub.description}
                </p>
                <p className="text-sm font-normal text-[#D1D1D1]">
                  <span className="font-semibold text-white">Key ports:</span>{" "}
                  {hub.ports}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="rounded-xl p-5 bg-[#22D3EE12] border-l-2 border-[#0FEADB]">
              <p className="text-[15px] font-normal leading-[22px] text-[#D1D1D1]">
                <span className="font-semibold text-[#FFFFFF]">
                  Pan-India Coverage:
                </span>{" "}
                ISECURION also serves maritime operators in Kandla, Paradip,
                Tuticorin (V.O. Chidambaranar), Mangaluru, Mormugao, and all
                other Indian maritime hubs. Contact us for offshore vessel
                operators, MASS developers, and coastal shipping companies
                across any port.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      <section className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Animation>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-[#FEFEFE]">
                How ISECURION Supports Maritime Operators & MASS Developers
              </h2>
              <p className="sectionDescription text-[#D1D1D1]">
                ISECURION provides end-to-end maritime cybersecurity and
                compliance services for Indian shipping companies, port
                operators, and MASS developers:
              </p>
            </div>
          </Animation>
          <div className="flex flex-wrap justify-center gap-6 mt-10">
            {maritimeServices.map((item, index) => (
              <AnimatedCard
                key={item.title}
                delay={index * 0.15}
                className="w-full rounded-lg border border-[#DADADA0A] bg-[#060D1B] px-6 py-7 text-center sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <Icon
                  icon={item.icon}
                  className={`mx-auto mb-4 h-9 w-9 ${item.color}`}
                />
                <h3 className="mb-3 text-base font-semibold text-[#FEFEFE] sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-sm font-normal leading-relaxed text-[#D1D1D1] ">
                  {item.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
          <Animation>
            <div className="rounded-xl p-5 bg-[#22D3EE12] border-l-2 border-[#0FEADB] mt-8">
              <p className="text-[15px] font-normal leading-[22px] text-[#D1D1D1]">
                <span className="font-semibold text-[#FFFFFF]">
                  Why Choose ISECURION:
                </span>{" "}
                Maritime OT expertise, IACS-aligned architects, ISM Code
                specialists, former seafarers on the team, Bangalore HQ with
                pan-India delivery, and actionable remediation guidance from
                vessel assessment to class-society approval.
              </p>
            </div>
          </Animation>
        </div>
      </section>

      <FAQSection
        variant="insight"
        title="Frequently Asked Questions:  Maritime Cybersecurity, MASS, IMO & IACS Compliance"
        faqs={faqs}
      />
      <InsightCTA
        heading="Secure Your Vessels, Ports & MASS Operations Today"
        paragraph="Serving Mumbai · Chennai · Kochi · Visakhapatnam · Kolkata & Pan-India | Maritime OT/IT & IACS UR E26/E27 Compliance Specialists."
        buttons={[
          {
            href: "/company/contact",
            content: "Contact Us Today",
          },
        ]}
      />
    </div>
  );
}

export default MaritimeCybersecurityMassIndia;
