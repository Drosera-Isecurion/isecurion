import Link from "next/link";
import { Icon } from "@iconify/react";
import FAQSection from "../../../components/sections/FAQSection";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import { AnimatedCard, Animation } from "../../../components/ui/Animation";
import InsightCTA from "../../../components/ui/InsightCTA";


const tableHeadClass = "bg-[#0FEADB] text-black";

function DataTable({
    headers,
    rows,
}: {
    headers: string[];
    rows: string[][];
}) {
    return (
        <>
            <div className="mt-8 space-y-3 lg:hidden">
                {rows.map((row) => (
                    <article
                        key={row[0]}
                        className="rounded-md border border-[#C6C7C8] bg-[#000000] p-4"
                    >
                        <h3 className="text-[14px] font-semibold text-[#D1D1D1]">{row[0]}</h3>
                        <dl className="mt-3 space-y-2">
                            {row.slice(1).map((cell, i) => (
                                <div key={headers[i + 1]}>
                                    <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[white]">
                                        {headers[i + 1]}
                                    </dt>
                                    <dd className="mt-2 text-[12px] text-[#C2C9D6]">{cell}</dd>
                                </div>
                            ))}
                        </dl>
                    </article>
                ))}
            </div>
            <div className="mt-8 hidden overflow-x-auto lg:block">
                <table className="w-full border-collapse bg-[#000000] text-left">
                    <thead className={tableHeadClass}>
                        <tr>
                            {headers.map((h) => (
                                <th
                                    key={h}
                                    className="border-x border-[#9C9C9C] px-6 py-3 text-[14px] sm:text-[15px] font-semibold 2xl:text-[16px] text-[#090B21]"
                                >
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row[0]}>
                                {row.map((cell, i) =>
                                    i === 0 ? (
                                        <th
                                            key={i}
                                            className="border-x border-[#FFFFFF42] px-6 py-3 text-[13px] sm:text-[14px] font-medium text-[#D1D1D1] 2xl:text-[16px] "
                                        >
                                            {cell}
                                        </th>
                                    ) : (
                                        <td
                                            key={i}
                                            className="border-x border-[#FFFFFF42] px-6 py-3 text-[13px] sm:text-[14px] font-normal text-[#D1D1D1] 2xl:text-[17px]"
                                        >
                                            {cell}
                                        </td>
                                    ),
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}

const faqs = [
    {
        question: "What is a Cybersecurity Management System (CSMS) in the automotive industry?",
        answer:
            "A Cybersecurity Management System (CSMS) is a structured framework used by automotive manufacturers and suppliers to identify, assess, and manage cybersecurity risks throughout the vehicle lifecycle. It includes governance, risk management, secure development practices, vulnerability monitoring, and incident response to ensure vehicles remain secure against cyber threats. CSMS is required by both AIS 189 (India) and UNECE R155 (global markets) for vehicle type approval.",
    },
    {
        question: "What is ISO/SAE 21434 in automotive cybersecurity?",
        answer:
            "ISO/SAE 21434 is the primary international standard that defines cybersecurity engineering requirements for road vehicles. It helps automotive companies implement cybersecurity controls during vehicle design, development, production, and post-production phases to protect connected vehicle systems from cyber threats. It forms the technical backbone for both AIS 189 compliance in India and UNECE R155 compliance in global markets.",
    },
    {
        question: "What are AIS 189 and AIS 190 regulations in India?",
        answer:
            "AIS 189 defines the requirements for implementing a Cybersecurity Management System (CSMS) for vehicles in India, covering governance, TARA, secure development, vulnerability monitoring, and incident response. AIS 190 focuses on establishing a Software Update Management System (SUMS) for secure software and firmware updates in vehicles, including OTA update controls. Both are aligned with global UNECE R155 and R156 regulations and are becoming mandatory for vehicle homologation in India.",
    },
    {
        question: "What is UNECE R155 and why is it important for automotive cybersecurity?",
        answer:
            "UNECE R155 is a global automotive regulation that requires vehicle manufacturers to implement a Cybersecurity Management System (CSMS) to manage cyber risks across the entire vehicle lifecycle - from development through decommissioning. Compliance with R155 is mandatory for vehicle type approval in UNECE member markets including the European Union, Japan, South Korea, and several other countries. Without R155 compliance, vehicles cannot be sold in these regulated markets.",
    },
    {
        question: "What is UNECE R156 in automotive cybersecurity?",
        answer:
            "UNECE R156 focuses on secure software update management in vehicles. It requires manufacturers to implement a Software Update Management System (SUMS) with processes to securely deliver software updates, maintain version traceability, authenticate update packages, and prevent malicious or unauthorized updates to vehicle systems. R156 is closely aligned with AIS 190 in India and is mandatory for type approval in UNECE member markets.",
    },
    {
        question: "What is TISAX and how does it apply to automotive suppliers?",
        answer:
            "TISAX (Trusted Information Security Assessment Exchange) is a security assessment framework developed for the automotive industry to ensure secure handling of confidential information and intellectual property across automotive supply chains. Many global automotive OEMs require their Tier-1 and Tier-2 suppliers, engineering service providers, and software development partners to achieve TISAX compliance before sharing sensitive product data or design information. It is especially relevant for Indian automotive suppliers serving European OEMs.",
    },
    {
        question: "Who needs automotive cybersecurity compliance in India?",
        answer:
            "Automotive cybersecurity compliance is required for various stakeholders across the automotive ecosystem, including: Automotive OEMs (vehicle manufacturers) seeking type approval; Tier-1 and Tier-2 suppliers providing ECUs, software, and hardware components; Electric vehicle manufacturers; Automotive software companies developing middleware, AUTOSAR stacks, and applications; Connected vehicle platform and telematics providers; Autonomous vehicle and ADAS technology firms; and Automotive engineering and R&D service companies working with global OEMs.",
    },
    {
        question: "What are the main cybersecurity risks for connected vehicles?",
        answer:
            "Connected vehicles face several cybersecurity threats including: Remote vehicle hacking through cellular or Wi-Fi interfaces; CAN bus injection attacks disrupting safety-critical ECUs; Infotainment system vulnerabilities that can pivot to other vehicle systems; Insecure OTA update mechanisms enabling malicious firmware injection; Supply chain attacks through compromised third-party software components; and Fleet-level attacks targeting logistics and telematics infrastructure. Implementing a strong automotive cybersecurity framework and CSMS aligned with ISO 21434 and AIS 189 helps mitigate these risks.",
    },
    {
        question: "How can automotive companies achieve ISO 21434 and AIS 189 compliance?",
        answer:
            "Automotive organizations typically achieve compliance by following a structured process: (1) Cybersecurity gap assessment against ISO 21434 and AIS 189 requirements; (2) Threat Analysis and Risk Assessment (TARA) for vehicle systems; (3) CSMS framework implementation covering governance, policies, and processes; (4) Secure software development lifecycle integration with cybersecurity checkpoints; (5) Security testing and automotive penetration testing of vehicle systems; (6) Compliance documentation preparation for type approval authorities; and (7) Ongoing vulnerability monitoring and CSMS maintenance post-production.",
    },
    {
        question: "How can ISECURION help with automotive cybersecurity compliance?",
        answer:
            "ISECURION provides specialized automotive cybersecurity consulting and testing services to help organizations implement CSMS frameworks and achieve compliance with ISO 21434, AIS 189, AIS 190, TISAX, UNECE R155, and R156. Our services include gap assessments, TARA, CSMS development, secure SDLC integration, automotive penetration testing, and homologation documentation support. Our experts support automotive companies across Bangalore, Pune, Chennai, Hyderabad, Delhi NCR, Mumbai, and other major cities in India. Contact us at to get started.",
    },
];

const automotiveStandards = [
    {
        id: 1,
        name: "ISO/SAE 21434:",
        description: "Automotive Cybersecurity Engineering Standard",
        color: "#2878E8",
    },
    {
        id: 2,
        name: "TISAX:",
        description: "Trusted Information Security Assessment Exchange",
        color: "#259B7C",
    },
    {
        id: 3,
        name: "AIS 189 :",
        description: "Automotive Cybersecurity Management System (India)",
        color: "#E7BD36",
    },
    {
        id: 4,
        name: "AIS 190 :",
        description: "Software Update Management System (India)",
        color: "#D94B6B",
    },
    {
        id: 5,
        name: "UNECE R155 :",
        description: "Cybersecurity Management System Regulation",
        color: "#20BBD2",
    },
    {
        id: 6,
        name: "UNECE R156 :",
        description: "Software Update Regulation",
        color: "#E2E8F0",
    },
];

const vehicleFeatures = [
    {
        id: 1,
        icon: "lucide:cpu",
        color: "#2679F5",
        title: "70-100 ECUs",
        description:
            "Electronic Control Units managing every aspect of the vehicle",
    },
    {
        id: 2,
        icon: "lucide:code-xml",
        color: "#218B66",
        title: "Millions of Lines of Code",
        description:
            "Embedded software powering safety-critical and infotainment systems",
    },
    {
        id: 3,
        icon: "lucide:wifi",
        color: "#F5C518",
        title: "Wireless Connectivity",
        description:
            "Cellular, Wi-Fi, Bluetooth, and V2X communication modules",
    },
    {
        id: 4,
        icon: "lucide:cloud-upload",
        color: "#20C5E8",
        title: "Cloud-Connected Services",
        description:
            "Telematics, remote diagnostics, and OTA update platforms",
    },
    {
        id: 5,
        icon: "lucide:smartphone",
        color: "#E63D59",
        title: "Mobile Applications",
        description:
            "Companion apps linking smartphones to vehicle systems",
    },
    {
        id: 6,
        icon: "lucide:network",
        color: "#858B98",
        title: "Internal Vehicle Networks",
        description:
            "CAN, LIN, FlexRay, and Automotive Ethernet buses",
    },
];

const attackVectors = [
    {
        id: 1,
        icon: "mdi:signal",
        color: "#DC3545",
        border: "border-[#873448]",
        title: "Remote Connectivity Interfaces",
        description:
            "Vehicles connected through cellular networks or Wi-Fi may be targeted remotely by attackers attempting to exploit software vulnerabilities.",
    },
    {
        id: 2,
        icon: "mdi:monitor",
        color: "#FFC107",
        border: "border-[#9A8432]",
        title: "Infotainment Systems",
        description:
            "Infotainment systems often integrate mobile applications and third-party software components, making them potential entry points for cyberattacks.",
    },
    {
        id: 3,
        icon: "mdi:transit-connection-variant",
        color: "#0DCAF0",
        border: "border-[#167E94]",
        title: "V2X Communication",
        description:
            "Vehicle-to-everything communication can be intercepted or manipulated if proper security mechanisms are not implemented.",
    },
    {
        id: 4,
        icon: "mdi:cloud-upload-outline",
        color: "#0D6EFD",
        border: "border-[#254E9A]",
        title: "Over-the-Air (OTA) Updates",
        description:
            "OTA updates are convenient but must be secured to prevent malicious firmware injection and unauthorized software changes.",
    },
    {
        id: 5,
        icon: "mdi:hexagon-multiple-outline",
        color: "#6C757D",
        border: "border-[#454D5D]",
        title: "Supply Chain Vulnerabilities",
        description:
            "Automotive software and hardware components often come from multiple vendors, increasing the risk of supply chain compromises.",
    },
    {
        id: 6,
        icon: "mdi:car-connected",
        color: "#198754",
        border: "border-[#24634F]",
        title: "CAN Bus Exploits",
        description:
            "Attackers may manipulate CAN bus messages to disrupt vehicle operations or gain access to safety-critical ECUs.",
    },
];

const ais189Requirements = [
    {
        requirement: "Cybersecurity Governance",
        description:
            "Organizations must establish a formal governance structure responsible for cybersecurity oversight across the organization.",
    },
    {
        requirement: "Risk Management Framework",
        description:
            "Automotive companies must identify cybersecurity risks using threat modeling and risk assessment (TARA) methodologies.",
    },
    {
        requirement: "Secure Product Development Lifecycle",
        description:
            "Cybersecurity must be integrated into the design and development process of all vehicle systems.",
    },
    {
        requirement: "Vulnerability Monitoring",
        description:
            "Organizations must track and address vulnerabilities discovered in vehicle software and components post-deployment.",
    },
    {
        requirement: "Incident Response",
        description:
            "Automotive manufacturers must establish procedures for responding to cybersecurity incidents affecting vehicles in the field.",
    },
    {
        requirement: "Compliance Documentation",
        description:
            "Companies must maintain documentation demonstrating cybersecurity compliance during vehicle homologation.",
    },
];

const ais190Requirements = [
    "Secure OTA update infrastructure",
    "Software integrity validation",
    "Authentication of update packages",
    "Secure rollback mechanisms",
    "Traceability of software versions",
    "Update validation and testing protocols",
];

const globalStandards = [
    {
        id: 1,
        icon: "mdi:medal",
        color: "#0D6EFD5",
        border: "border-[#0D6EFD]",
        iconBg: "bg-[#006AFF]",
        title: "ISO/SAE 21434",
        subtitle: "Road Vehicles Cybersecurity Engineering",
        description:
            "ISO 21434 is the primary international standard for automotive cybersecurity. It defines processes for identifying cybersecurity risks and implementing appropriate controls during vehicle development.",
        listTitle: "Key Components:",
        items: [
            <>
                <strong className="text-white font-semibold">TARA:</strong> Threat Analysis and Risk Assessment to identify
                potential cyber threats
            </>,
            <>
                <strong className="text-white font-semibold">Secure Product Development:</strong> Cybersecurity controls
                integrated into the full development lifecycle
            </>,
            <>
                <strong className="text-white font-semibold">Verification and Validation:</strong> Security testing to
                verify cybersecurity controls are effective
            </>,
            <>
                <strong className="text-white font-semibold">Incident Response:</strong> Procedures to respond to
                cybersecurity incidents affecting vehicles
            </>,
        ],
    },
    {
        id: 2,
        icon: "mdi:file-certificate-outline",
        color: "#198754",
        border: "border-[#198754]",
        iconBg: "bg-[#198754]",
        title: "TISAX",
        subtitle: "Trusted Information Security Assessment Exchange",
        description:
            "TISAX is widely used in the European automotive supply chain to evaluate information security practices. It protects intellectual property, product data, and confidential engineering information.",
        listTitle: "Especially Relevant For:",
        items: [
            <>Automotive suppliers and Tier-1/Tier-2 vendors</>,
            <>Engineering service providers and R&D firms</>,
            <>Automotive software developers</>,
            <>Cloud platform providers serving automotive OEMs</>,
        ],
    },
    {
        id: 3,
        icon: "mdi:earth",
        color: "#FFC107",
        border: "border-[#FFC107]",
        iconBg: "bg-[#FD7E14]",
        title: "UNECE R155",
        subtitle: "Cybersecurity Management System Regulation",
        description:
            "UNECE R155 requires vehicle manufacturers to establish a CSMS. Without compliance, vehicles may not receive type approval in regulated markets.",
        listTitle: "Key Aspects:",
        items: [
            <>Cyber risk management across the vehicle lifecycle</>,
            <>Secure supply chain management</>,
            <>Vulnerability monitoring and response</>,
            <>Continuous threat intelligence capabilities</>,
        ],
    },
    {
        id: 4,
        icon: "mdi:sync",
        color: "#0DCAF0",
        border: "border-[#0DCAF0]",
        iconBg: "bg-[#0DCAF0]",
        title: "UNECE R156",
        subtitle: "Software Update Management System Regulation",
        description:
            "UNECE R156 focuses on software update management in vehicles. It requires manufacturers to establish a Software Update Management System (SUMS).",
        listTitle: "Key Requirements:",
        items: [
            <>Secure OTA updates with cryptographic validation</>,
            <>Controlled software deployment procedures</>,
            <>Update validation and testing before rollout</>,
            <>Full traceability of all software versions deployed</>,
        ],
    },
];

const csmsComponents = [
    {
        id: 1,
        icon: "mdi:account-tie",
        color: "#006AFF",
        title: "Cybersecurity Governance",
        description:
            "Executive leadership must define cybersecurity policies, roles, and responsibilities across the organization. A designated Cybersecurity Officer or team ensures accountability.",
    },
    {
        id: 2,
        icon: "mdi:chart-line",
        color: "#DC3545",
        title: "Risk Assessment & Threat Modeling (TARA)",
        description:
            "Organizations must identify potential cyber threats using Threat Analysis and Risk Assessment (TARA) techniques to evaluate attack vectors affecting vehicle systems.",
    },
    {
        id: 3,
        icon: "mdi:code-json",
        color: "#198754",
        title: "Secure Development Lifecycle",
        description:
            "Automotive software development must incorporate secure coding practices, security testing, code reviews, and vulnerability management throughout the development process.",
    },
    {
        id: 4,
        icon: "mdi:cube-scan",
        color: "#FD7E14",
        title: "Supply Chain Security",
        description:
            "Automotive companies must ensure that suppliers follow cybersecurity best practices. Third-party software and hardware components must undergo security evaluation before integration.",
    },
    {
        id: 5,
        icon: "mdi:bell",
        color: "#6F42C1",
        title: "Incident Detection & Response",
        description:
            "A CSMS must include processes for detecting and responding to cybersecurity incidents affecting vehicles in the field, including coordinated disclosure procedures.",
    },
    {
        id: 6,
        icon: "mdi:eye",
        color: "#0DCAF0",
        title: "Continuous Monitoring",
        description:
            "Organizations must continuously monitor cyber threats affecting connected vehicles and implement mitigation strategies as the threat landscape evolves post-production.",
    },
];

const threatLandscape = [
    {
        id: 1,
        icon: "mdi:signal",
        color: "#DC3545",
        border: "border-[#873448]",
        title: "Remote Vehicle Hacking",
        description:
            "Attackers may exploit vulnerabilities in connectivity modules to gain remote control of vehicle systems, potentially manipulating braking, steering, or acceleration functions.",
    },
    {
        id: 2,
        icon: "mdi:monitor",
        color: "#FFC107",
        border: "border-[#9A8432]",
        title: "CAN Bus Exploits",
        description:
            "Attackers may inject malicious CAN bus messages to disrupt vehicle operations, disable safety systems, or spoof sensor data to confuse ADAS functions.",
    },
    {
        id: 3,
        icon: "mdi:transit-connection-variant",
        color: "#0DCAF0",
        border: "border-[#167E94]",
        title: "Infotainment System Vulnerabilities",
        description:
            "Weaknesses in infotainment platforms may allow attackers to access other vehicle systems through internal CAN or Ethernet gateways, leveraging mobile app or Bluetooth exploits.",
    },
    {
        id: 4,
        icon: "mdi:cloud-upload-outline",
        color: "#6C757D",
        border: "border-[#254E9A]",
        title: "Supply Chain Attacks",
        description:
            "Compromised third-party software components, firmware libraries, or hardware from suppliers may introduce backdoors or vulnerabilities into production vehicle systems.",
    },
    {
        id: 5,
        icon: "mdi:hexagon-multiple-outline",
        color: "#0D6EFD",
        border: "border-[#454D5D]",
        title: "OTA Update Exploitation",
        description:
            "Insecure OTA update mechanisms can be exploited to push malicious firmware to entire vehicle fleets, creating widespread safety or privacy incidents.",
    },
    {
        id: 6,
        icon: "mdi:car-connected",
        color: "#198754",
        border: "border-[#24634F]",
        title: "Fleet-Level Attacks",
        description:
            "Connected vehicle fleets may become targets for large-scale cyberattacks aimed at disrupting logistics operations, stealing telemetry data, or demanding ransoms.",
    },
];

const modelRows = [
    ["Limited Cybersecurity Expertise", "Automotive cybersecurity requires specialized skills combining automotive engineering knowledge with advanced cybersecurity techniques - a rare combination in India."],
    ["Complex Supply Chains", "Automotive supply chains involve multiple Tier-1 and Tier-2 vendors across different regions, making end-to-end cybersecurity governance challenging."],
    ["Legacy Vehicle Architectures", "Older vehicle platforms may not support modern cybersecurity controls, requiring expensive retrofits or phased architecture upgrades."],
    ["Regulatory Compliance Pressure", "AIS 189, AIS 190, and global cybersecurity regulations are becoming mandatory for vehicle type approvals, creating urgent compliance timelines."],
];

const industriesWeSupport = [
    {
        id: 1,
        icon: "bi:car-front",
        color: "#2679F5",
        title: "Automotive OEMs",
        description:
            "Vehicle manufacturers implementing end-to-end cybersecurity frameworks for type approval and market access across India and global markets.",
    },
    {
        id: 2,
        icon: "lucide:cpu",
        color: "#218B66",
        title: "Tier-1 & Tier-2 Suppliers",
        description:
            "Suppliers responsible for ECUs, embedded systems, and vehicle software components requiring TISAX or ISO 21434 compliance for OEM contracts.",
    },
    {
        id: 3,
        icon: "codex:brackets",
        color: "#F5C518",
        title: "Automotive Software Companies",
        description:
            "Organizations developing automotive operating systems, middleware, AUTOSAR stacks, and connected vehicle applications for global OEMs.",
    },
    {

        id: 4,
        icon: "bi:lightning-charge-fill",
        color: "#E63D59",
        title: "Electric Vehicle Manufacturers",
        description:
            "EV startups and established manufacturers integrating connected technologies, charging infrastructure, and battery management systems securely.",
    },
    {
        id: 5,
        icon: "game-icons:pocket-radio",
        color: "#20C5E8",
        title: "Autonomous Vehicle Technology Firms",
        description:
            "Companies building ADAS, autonomous driving platforms, sensor fusion systems, and AI-driven vehicle control systems requiring robust cybersecurity.",
    },

    {
        id: 6,
        icon: "basil:cloud-check-solid",
        color: "#6C757D",
        title: "Connected Vehicle Platform Providers",
        description:
            "Cloud platform and telematics service providers building vehicle connectivity infrastructure, fleet management, and remote diagnostics solutions.",
    },
];

const automotiveServices = [
    {
        id: 1,
        icon: "iconmind:vip-badge-duotone-bold",
        color: "white",
        bg: "#1262EA",
        border: "",
        buttonBorder: "border-[#2865CF]",
        buttonText: "text-[#3678F5]",
        title: "ISO 21434 Compliance Consulting",
        description:
            "End-to-end implementation of the automotive cybersecurity engineering framework including TARA, secure development lifecycle, and compliance documentation.",
        button: "Learn More",
        href: "/services/iso-21434-compliance",
    },
    {
        id: 2,
        icon: "mdi:shield-check",
        color: "#FFFFFF",
        bg: "#168B64",
        border: "border-[#26374D]",
        buttonBorder: "border-[#176D55]",
        buttonText: "text-[#299B78]",
        title: "AIS 189 Cybersecurity Compliance",
        description:
            "Support for establishing a Cybersecurity Management System aligned with India's AIS 189 regulation, including governance framework, risk management, and homologation documentation.",
        button: "Get Assessment",
        href: "/services/automotive-cybersecurity",
    },
    {
        id: 3,
        icon: "mdi:cloud-upload",
        color: "#FFFFFF",
        bg: "#F58220",
        border: "border-[#26374D]",
        buttonBorder: "border-[#A17B21]",
        buttonText: "text-[#D7A82D]",
        title: "AIS 190 SUMS Implementation",
        description:
            "Design and implementation of a secure Software Update Management System for vehicles, covering OTA infrastructure, integrity validation, authentication, rollback controls.",
        button: "Enquire Now",
        href: "/company/contact",
    },
    {
        id: 4,
        icon: "mdi:earth",
        color: "#000000",
        bg: "#16BBD5",
        border: "border-[#26374D]",
        buttonBorder: "border-[#16869D]",
        buttonText: "text-[#20B9D5]",
        title: "UNECE R155 & R156 Compliance",
        description:
            "Advisory and consulting for global automotive cybersecurity regulations, supporting vehicle type approval in UNECE member markets including Europe, Japan, and South Korea.",
        button: "Enquire Now",
        href: "/company/contact",
    },
    {
        id: 5,
        icon: "ant-design:bug-filled",
        color: "#FFFFFF",
        bg: "#D93650",
        border: "border-[#26374D]",
        buttonBorder: "border-[#8F3047]",
        buttonText: "text-[#D9435B]",
        title: "Automotive Penetration Testing",
        description:
            "Security testing of vehicle ECUs, infotainment systems, V2X communication, mobile companion apps, and cloud infrastructure supporting connected vehicle services.",
        button: "View VAPT Services",
        href: "/services/vulnerability-assessment-penetration-testing",
    },
    {
        id: 6,
        icon: "mdi:code-json",
        color: "#FFFFFF",
        bg: "#7541C4",
        border: "border-[#26374D]",
        buttonBorder: "border-[#454B5B]",
        buttonText: "text-[#858B99]",
        title: "Secure SDLC Implementation",
        description:
            "Embedding cybersecurity requirements, design reviews, threat modeling, and security testing checkpoints into automotive software development processes aligned with ISO 21434.",
        button: "Enquire Now",
        href: "/company/contact",
    },
];

const automotiveLocations = [
    {
        id: 1,
        iconColor: "#2878F5",
        city: "Bangalore",
        description:
            "Major hub for automotive R&D, EV startups, and connected vehicle software development.",
    },
    {
        id: 2,
        iconColor: "#15976F",
        city: "Pune",
        description:
            "Home to leading automotive manufacturers and engineering service companies.",
    },
    {
        id: 3,
        iconColor: "#F4C323",
        city: "Chennai",
        description:
            'Known as the "Detroit of India" with large automotive manufacturing facilities.',
    },
    {
        id: 4,
        iconColor: "#E8435C",
        city: "Hyderabad",
        description:
            "Growing center for automotive software and embedded systems development.",
    },
    {
        id: 5,
        iconColor: "#20C5E5",
        city: "Delhi NCR",
        description:
            "Headquarters of major automotive OEMs and regulatory bodies including MoRTH.",
    },
    {
        id: 6,
        iconColor: "#858D9A",
        city: "Mumbai & Ahmedabad",
        description:
            "Automotive corporate headquarters and emerging EV manufacturing hub.",
    },
];


const methodologySteps = [
    {
        number: "01",
        step: "Phase 01",
        title: "Cybersecurity Gap Assessment",
        description:
            "Evaluate existing security practices against ISO 21434, AIS 189, and AIS 190 requirements to identify compliance gaps and define the roadmap scope.",
        side: "left",
    },
    {
        number: "02",
        step: "Phase 02",
        title: "Threat Analysis and Risk Assessment (TARA)",
        description:
            "Identify and evaluate potential cyber threats affecting vehicle systems, communication interfaces, and backend infrastructure using structured TARA methodology.",
        side: "right",
    },
    {
        number: "03",
        step: "Phase 03",
        title: "CSMS Framework Development",
        description: `Develop cybersecurity governance policies, organizational structures, and process frameworks aligned with ISO 21434 and AIS 189 requirements.`,
        side: "left",
    },
    {
        number: "04",
        step: "Phase 04",
        title: "Secure Development Lifecycle Integration",
        description:
            "Integrate cybersecurity requirements, threat modeling, and security testing checkpoints into engineering and software development workflows.",
        side: "right",
    },
    {
        number: "05",
        step: "Phase 05",
        title: "Security Testing & Validation",
        description:
            "Conduct automotive penetration testing and vulnerability assessments on vehicle systems, ECUs, mobile apps, and cloud infrastructure.",
        side: "left",
    },
    {
        number: "06",
        step: "Phase 06",
        title: "Compliance Documentation",
        description:
            "Prepare all documentation required for vehicle homologation and regulatory approvals under AIS 189, AIS 190, UNECE R155, and R156.",
        side: "right",
    },
    {
        number: "07",
        step: "Phase 07",
        title: "Continuous Monitoring & Updates",
        description:
            "Monitor emerging threats, track new CVEs affecting vehicle software, and update security controls and CSMS documentation to maintain ongoing compliance post-deployment.",
        side: "left",
    },
];

const benefits = [
    {
        id: 1,
        icon: "mdi:shield-check",
        color: "#2679F5",
        title: "Enhanced Vehicle Safety",
        description:
            "Proactive cybersecurity controls protect against attacks that could compromise safety-critical vehicle systems like braking and steering.",
    },
    {
        id: 2,
        icon: "lucide:globe",
        color: "#218B66",
        title: "Global Regulatory Compliance",
        description:
            "Compliance with AIS 189, AIS 190, ISO 21434, and UNECE R155/R156 enables vehicle type approval in India and major international markets.",
    },
    {
        id: 3,
        icon: "lucide:chart-no-axes-combined",
        color: "#F5C518",
        title: "Reduced Cybersecurity Risk",
        description:
            "Systematic risk management reduces the likelihood of successful cyberattacks against vehicle systems and backend infrastructure.",
    },
    {
        id: 4,
        icon: "lucide:boxes",
        color: "#20C5E8",
        title: "Improved Supply Chain Security",
        description:
            "Structured supplier cybersecurity requirements reduce the risk of vulnerabilities entering vehicle systems through third-party components.",
    },
    {
        id: 5,
        icon: "lucide:users",
        color: "#E63D59",
        title: "Increased Customer Trust",
        description:
            "Demonstrating cybersecurity compliance builds confidence among vehicle buyers, fleet operators, and automotive partners about the security of connected vehicles.",
    },
    {
        id: 6,
        icon: "lucide:gauge",
        color: "#6C757D",
        title: "Faster Market Access",
        description:
            "Pre-certified cybersecurity frameworks accelerate type approval processes and enable faster entry into regulated automotive markets globally.",
    },
];



function Page() {
    return (

        <main className="bg-[#060D1B]">
            {/* hero section  */}
            <section className="relative overflow-hidden bg-[#0D2D7E]/20">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(#3B5A88_1px,transparent_1px)] [background-size:14px_14px]"
                />
                <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-20">
                    <div className="flex justify-center">
                        <InsightBreadcrumb currentPage="Automotive Cybersecurity Compliance" />
                    </div>
                    <h1 className="mx-auto mt-8 lg:max-w-[850px] text-center text-white ">
                        How Automotive Companies in India Can Achieve Cybersecurity Compliance
                    </h1>
                    <p className="mx-auto text-center mt-6 text-[22px] sm:text-[24px] text-[#0F66EA] font-semibold">
                        (ISO 21434, AIS 189, AIS 190, TISAX, R155 & R156)
                    </p>

                </div>
            </section>

            <section className="w-full py-14">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <Animation>
                        <div className="space-y-4">
                            <h2 className="max-w-5xl text-[#FEFEFE]">
                                Introduction: Automotive Cybersecurity is Now a Regulatory Requirement
                            </h2>
                            <p className="sectionDescription text-[#D1D1D1]">
                                The automotive industry is undergoing a dramatic digital transformation.
                                Modern vehicles are evolving into software-defined platforms connected to cloud services,
                                mobile applications, and smart infrastructure. While this innovation enables advanced mobility experiences,
                                it also introduces new cybersecurity risks that can impact vehicle safety, customer privacy, and regulatory compliance.
                            </p>
                            <p className="sectionDescription text-[#D1D1D1]">
                                Today's vehicles include advanced telematics systems, vehicle-to-everything (V2X) communication, autonomous driving software,
                                infotainment
                                platforms, over-the-air (OTA) updates, and IoT connectivity. These technologies significantly expand the attack surface for
                                cyber threats.
                            </p>
                        </div>
                    </Animation>
                    <Animation>
                        <div className="mt-6">
                            <p className="sectionDescription text-[#D1D1D1]">
                                A successful cyberattack on a connected vehicle could potentially lead to:
                            </p>
                            <ul className="text-sm sm:text-base font-normal list-disc space-y-2 ml-8 mt-4 text-[#D1D1D1]">
                                <li>Unauthorized remote access to vehicle systems</li>
                                <li>Manipulation of safety features such as braking or steering</li>
                                <li>Data theft involving driver information and vehicle telemetry</li>
                                <li>Disruption of vehicle fleets and logistics operations</li>
                            </ul>
                        </div>
                    </Animation>
                    <Animation>
                        <p className="sectionDescription text-[#D1D1D1] mt-6">
                            Because of these risks, governments and automotive regulators worldwide have introduced cybersecurity regulations
                            requiring manufacturers and suppliers to implement a <span className="text-white font-semibold">Cybersecurity Management System (CSMS)</span> . Key global and Indian frameworks include:
                        </p>
                    </Animation>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] pb-8 sm:pb-10 lg:pb-14">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 sm:gap-y-8 lg:gap-x-14">
                        {automotiveStandards.map((standard) => (
                            <div
                                key={standard.id}
                                className="flex items-start gap-2"
                            >
                                <Icon
                                    icon="mdi:shield-check-outline"
                                    width={16}
                                    height={16}
                                    className="mt-[2px] shrink-0"
                                    style={{ color: standard.color }}
                                />

                                <p className="text-[13px] leading-[1.6] text-[#C3CBD8] sm:text-[14px]">
                                    <span className="font-semibold text-[#DCE2EB]">
                                        {standard.name}
                                    </span>{" "}
                                    {standard.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className=" mt-10 lg:mt-18 flex items-start gap-3 rounded-md border-l-4 border-[#0FEADB] bg-[#22D3EE12] px-5 py-5 text-[12px] leading-[1.7] text-[#D7DCE5] sm:text-[14px] 2xl:text-[16px]">
                        <p>
                            These frameworks ensure cybersecurity is embedded throughout the entire vehicle lifecycle - from design and
                            development to production and post-deployment operations. ISECURION supports automotive companies across Bangalore, Pune, Chennai, Hyderabad, Delhi NCR,
                            and other major cities in India with cybersecurity consulting, compliance readiness, penetration testing, and CSMS implementation.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    {/* Section Heading */}
                    <h2 className="lg:max-w-[880px] text-white sm:leading-[1.45]">
                        Why Automotive Cybersecurity is Critical for Connected Vehicles
                    </h2>

                    <p className="mt-5 text-[16px] leading-[1.7] text-[#D1D1D1] sm:text-[17px]">
                        Vehicles today are essentially complex computing systems on wheels.
                        A typical modern vehicle can contain:
                    </p>

                    {/* Feature Cards */}
                    <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                        {vehicleFeatures.map((feature) => (
                            <div
                                key={feature.id}
                                className="flex min-h-[170px] flex-col items-center justify-center rounded-md border border-[#DADADA1A] bg-[#060D1B] px-4 py-6 text-center transition-colors duration-300 hover:border-[#263B56] sm:min-h-[170px] lg:min-h-[170px]"
                            >
                                {/* Icon */}
                                <Icon
                                    icon={feature.icon}
                                    width={38}
                                    height={38}
                                    className="mb-4 shrink-0"
                                    style={{ color: feature.color }}
                                />

                                {/* Title */}
                                <h3 className="text-[16px] font-semibold leading-[1.4] text-[#FEFEFE] sm:text-lg">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-1.5 lg:max-w-[310px] text-[12px] leading-[1.5] text-[#D1D1D1] sm:text-[13px]">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    {/* Section Heading */}
                    <h2 className="text-white ">
                        Expanding Attack Surface in Connected Vehicles
                    </h2>

                    <p className="mt-5 text-[16px] leading-[1.7] text-[#D1D1D1] sm:text-[18px]">
                        Connected vehicles may be exposed to cyber threats through multiple attack vectors:
                    </p>

                    {/* Attack Vector Cards */}
                    <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-5">
                        {attackVectors.map((item) => (
                            <div
                                key={item.id}
                                className={`flex flex-col justify-center rounded-md border ${item.border} bg-[#090B21] px-3.5 py-4 transition-colors duration-300 sm:min-h-[84px] lg:px-3`}
                            >
                                {/* Card Heading */}
                                <div className="flex items-center gap-2">
                                    <Icon
                                        icon={item.icon}
                                        width={15}
                                        height={15}
                                        className="shrink-0"
                                        style={{ color: item.color }}
                                    />

                                    <h3 className="text-[14px] font-semibold leading-[1.5] text-[#FFFFFF] sm:text-[15px]">
                                        {item.title}
                                    </h3>
                                </div>

                                {/* Card Description */}
                                <p className="mt-1.5 text-[12px] leading-[1.55] text-[#D1D1D1] sm:text-[13px]">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Regulatory Alert */}
                    <div className="mt-9 flex items-start gap-3 rounded-lg border-l-[3px] border-[#C8912A] bg-[#FBBF2412] px-3.5 py-5 sm:mt-12 sm:items-center sm:px-4 sm:py-4">
                        <Icon
                            icon="mdi:alert"
                            width={22}
                            height={22}
                            className="mt-0.5 shrink-0 text-[#F4C43D] sm:mt-0"
                        />

                        <p className="text-[14px] leading-[1.65] text-[#D0D4DD] sm:text-[16px]">
                            <strong className="font-semibold text-white">
                                Regulatory Alert:
                            </strong>{" "}
                            Automotive cybersecurity is no longer optional - it is a mandatory
                            regulatory and safety requirement for vehicle homologation in India
                            and global markets. Non-compliance with AIS 189, AIS 190, or UNECE
                            R155/R156 can result in type approval denial.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10">

                    {/* Section Heading */}
                    <div>
                        <h2 className="text-white ">
                            Automotive Cybersecurity Regulations in India
                        </h2>

                        <p className="mt-3 lg:max-w-[1180px] text-[16px] leading-[1.8] text-[#D1D1D1] sm:text-[18px]">
                            India's automotive ecosystem is rapidly expanding with electric
                            vehicle manufacturers, automotive startups, and global OEM R&D
                            centres. To ensure cybersecurity across this ecosystem, Indian
                            regulators introduced Automotive Industry Standards (AIS) focused
                            on vehicle cybersecurity.
                        </p>
                    </div>

                    <div className="my-10">

                        {/* AIS 189 Card */}
                        <div className="rounded-md border border-[#DADADA17] bg-[#060D1B] p-3 sm:p-4 lg:p-6">

                            {/* Card Header */}
                            <div className="flex items-center gap-3">
                                <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#2862ED]">
                                    <Icon
                                        icon="mdi:shield-check"
                                        width={19}
                                        height={19}
                                        className="text-white"
                                    />
                                </div>

                                <div>
                                    <h3 className="text-base font-semibold text-white sm:text-lg">
                                        AIS 189 - Automotive Cybersecurity Management System (CSMS)
                                    </h3>
                                    <p className="mt-0.5 text-[12px] text-[#D1D1D1] sm:text-[13px]">
                                        India's Primary Automotive Cybersecurity Standard
                                    </p>
                                </div>
                            </div>

                            {/* Description */}
                            <p className="mt-8 text-[14px] leading-[1.7] text-[#D1D1D1] sm:text-[15px]">
                                AIS 189 establishes the requirements for implementing a{" "}
                                <strong className="font-semibold text-[#E0E5ED]">
                                    Cybersecurity Management System (CSMS)
                                </strong>{" "}
                                within automotive organizations. Its objective is to ensure that
                                manufacturers and suppliers proactively manage cybersecurity
                                risks throughout the vehicle lifecycle.
                            </p>

                            {/* Requirements Table */}
                            <h4 className="mb-2 mt-4 text-[14px] font-semibold text-[#D1D1D1] sm:text-[15px]">
                                Key Requirements of AIS 189:
                            </h4>

                            <div className="mt-4 w-full overflow-x-auto">
                                <table className="w-full min-w-[580px] table-fixed border-collapse text-left text-[13px] sm:text-[14px]">
                                    <thead>
                                        <tr className="bg-[#0F66EA] text-[#000000]">
                                            <th className="w-[29%] border border-[#496BD4] px-2 py-1.5 font-semibold ">
                                                Requirement
                                            </th>
                                            <th className="border border-[#496BD4] px-2 py-1.5 font-semibold">
                                                Description
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {ais189Requirements.map((item, index) => (
                                            <tr
                                                key={item.requirement}
                                                className="bg-[#152329]"
                                            >
                                                <td className="border border-[#34414C] px-2 py-2 align-top font-semibold leading-[1.6] text-[#DCE3EC]">
                                                    {item.requirement}
                                                </td>

                                                <td className="border border-[#34414C] px-2 py-2 leading-[1.6] text-[#B7C1CE]">
                                                    {item.description}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* AIS 189 Information Callout */}
                            <div className="mt-4 flex items-start gap-2 rounded-lg bg-[#F6F9FF] px-3 py-3.5 sm:items-center sm:px-4">
                                <Icon
                                    icon="mdi:link-variant"
                                    width={20}
                                    height={20}
                                    className="mt-0.5 shrink-0 text-[#2862ED] sm:mt-0"
                                />

                                <p className="text-[14px] font-medium leading-[1.7] sm:text-[15px] text-[#090B21]">
                                    AIS 189 aligns with global regulations such as ISO/SAE 21434 and
                                    UNECE R155. Learn more about our{" "}
                                    <a
                                        href="/services/iso-27001"
                                        className="font-semibold text-[#0D6EFD] underline underline-offset-2"
                                    >
                                        compliance audit services
                                    </a>{" "}
                                    and how we support CSMS implementation.
                                </p>
                            </div>
                        </div>

                        {/* AIS 190 Card */}
                        <div className="mt-4 rounded-md border border-[#DADADA17] bg-[#060D1B] p-3 sm:p-4 lg:p-6">

                            {/* Card Header */}
                            <div className="flex items-center gap-3">
                                <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#16845F]">
                                    <Icon
                                        icon="mdi:cloud-upload"
                                        width={19}
                                        height={19}
                                        className="text-white"
                                    />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-white ">
                                        AIS 190 - Automotive Software Update Management System (SUMS)
                                    </h3>
                                    <p className="mt-0.5 text-[12px] text-[#D1D1D1] sm:text-[13px]">
                                        India's OTA and Software Update Security Standard
                                    </p>
                                </div>
                            </div>

                            {/* Description */}
                            <p className="mt-4 text-[14px] leading-[1.7] text-[#D1D1D1] sm:text-[15px]">
                                As vehicles increasingly rely on software, updates are essential
                                to deliver new features and fix vulnerabilities. AIS 190 focuses
                                on ensuring{" "}
                                <strong className="font-semibold text-[white]">
                                    secure and controlled software updates
                                </strong>{" "}
                                in vehicles throughout their operational life.
                            </p>

                            {/* Requirements */}
                            <h4 className="mb-2 mt-4 text-[14px] font-semibold text-[#D1D1D1] sm:text-[15px]">
                                Key Requirements of AIS 190:
                            </h4>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {ais190Requirements.map((requirement) => (
                                    <div
                                        key={requirement}
                                        className="flex min-h-[34px] items-center gap-2 rounded-sm bg-[#DADADA0A] px-4.5 py-4"
                                    >
                                        <Icon
                                            icon="mdi:check-circle-outline"
                                            width={16}
                                            height={16}
                                            className="shrink-0 text-[#198754]"
                                        />

                                        <span className="text-[14px] leading-[1.5] text-[#FFFFFF] sm:text-[15px]">
                                            {requirement}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Closing Text */}
                            <p className="mt-3 text-[14px] leading-[1.7] text-[#D1D1D1] sm:text-[15px]">
                                AIS 190 aligns with{" "}
                                <strong className="font-semibold text-[#FFFFFF]">
                                    UNECE R156
                                </strong>{" "}
                                and ensures that software updates do not compromise vehicle
                                safety or introduce new vulnerabilities.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">

                    {/* Section Heading */}
                    <h2 className="text-white">
                        Global Automotive Cybersecurity Standards
                    </h2>

                    <p className="mt-5 lg:max-w-[1200px] text-[16px] leading-[1.8] text-[#D1D1D1] sm:text-[18px]">
                        Automotive cybersecurity regulations in India are influenced by
                        global frameworks that standardize cybersecurity engineering and
                        compliance across international markets.
                    </p>

                    {/* Standards Grid */}
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
                        {globalStandards.map((standard) => (
                            <div
                                key={standard.id}
                                className={`flex flex-col rounded-md border ${standard.border} bg-[#0A1119] p-4 sm:p-5 lg:px-5 lg:py-6`}
                            >
                                {/* Card Header */}
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full ${standard.iconBg}`}
                                    >
                                        <Icon
                                            icon={standard.icon}
                                            width={21}
                                            height={21}
                                            className="text-white"
                                        />
                                    </div>

                                    <div className="min-w-0">
                                        <h3 className="text-[16px] font-semibold leading-[1.4] text-white sm:text-[18px]">
                                            {standard.title}
                                        </h3>

                                        <p className="mt-0.5 text-[12px] leading-[1.5] text-[#D1D1D1] sm:text-[13px]">
                                            {standard.subtitle}
                                        </p>
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="mt-5 text-[12px] leading-[1.55] text-[#D1D1D1] sm:text-[13px]">
                                    {standard.description}
                                </p>

                                {/* List Heading */}
                                <h4 className="mb-1.5 mt-5 text-[13px] sm:text-[15px] font-semibold text-[#D1D1D1]">
                                    {standard.listTitle}
                                </h4>

                                {/* List Items */}
                                <ul className="flex flex-col gap-1 pl-6 text-[12px] leading-[1.55] text-[#D1D1D1] sm:text-[13px]">
                                    {standard.items.map((item, index) => (
                                        <li key={index} className="list-disc marker:text-[#D1D1D1]">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">

                    {/* Main Heading */}
                    <h2 className="lg:max-w-[850px] text-white ">
                        What is an Automotive Cybersecurity Management System (CSMS)?
                    </h2>

                    {/* Introduction */}
                    <p className="mt-5 lg:max-w-[1150px] text-[16px] leading-[1.6] text-[#C3CBD8] sm:text-[18px]">
                        A Cybersecurity Management System (CSMS) is a framework designed to
                        help automotive organizations manage cybersecurity risks
                        systematically. It ensures that cybersecurity processes are embedded
                        into the organization's operations and engineering workflows -
                        from concept phase through decommissioning.
                    </p>

                    {/* Subheading */}
                    <h3 className="mt-10 leading-[1.5] text-white sm:mt-12 text-[22px] sm:text-[24px]">
                        Core Components of an Automotive CSMS
                    </h3>

                    {/* CSMS Components Grid */}
                    <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-5">
                        {csmsComponents.map((item) => (
                            <div
                                key={item.id}
                                className="flex min-h-[205px] flex-col border border-[#DADADA0A] rounded-[5px] bg-[#060D1B]  px-3 py-5 sm:px-4 sm:py-5 lg:min-h-[210px] lg:px-3 lg:py-5"
                            >
                                {/* Icon */}
                                <div
                                    className="mb-3.5 flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full"
                                    style={{ backgroundColor: item.color }}
                                >
                                    <Icon
                                        icon={item.icon}
                                        width={21}
                                        height={21}
                                        className="text-white"
                                    />
                                </div>

                                {/* Title */}
                                <h4 className="text-[16px] font-semibold leading-[1.4] text-[#FFFFFF] sm:text-[18px]">
                                    {item.title}
                                </h4>

                                {/* Description */}
                                <p className="mt-1.5 text-[12px] leading-[1.55] text-[#D1D1D1] sm:text-[13px] lg:max-w-[320px]">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    {/* Section Heading */}
                    <h2 className="text-white text-[22px] sm:text-[24px]">
                        Automotive Cybersecurity Threat Landscape
                    </h2>

                    <p className="mt-2 text-[16px] leading-[1.7] text-[#D1D1D1] sm:text-[18px] lg:max-w-5xl">
                        The automotive industry faces a variety of evolving cybersecurity threats that target both individual vehicles and entire connected fleets.
                    </p>

                    {/* Attack Vector Cards */}
                    <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-5">
                        {threatLandscape.map((item) => (
                            <div
                                key={item.id}
                                className={`flex flex-col justify-center rounded-md border ${item.border} bg-[#090B21] px-3.5 py-4 transition-colors duration-300 sm:min-h-[84px] lg:px-3`}
                            >
                                {/* Card Heading */}
                                <div className="flex items-center gap-2">
                                    <Icon
                                        icon={item.icon}
                                        width={15}
                                        height={15}
                                        className="shrink-0"
                                        style={{ color: item.color }}
                                    />

                                    <h3 className="text-[14px] font-semibold leading-[1.5] text-[#FFFFFF] sm:text-[15px]">
                                        {item.title}
                                    </h3>
                                </div>

                                {/* Card Description */}
                                <p className="mt-1.5 text-[12px] leading-[1.55] text-[#D1D1D1] sm:text-[13px]">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="">
                <div className="mx-auto w-full max-w-7xl p-5 sm:p-8 lg:p-10">
                    <div className="w-full ">
                        <h2 className="text-[21px] font-medium leading-tight text-white sm:text-[22px] lg:text-[24px]">
                            Automotive Cybersecurity Challenges in India
                        </h2>
                    </div>
                    <div className="mt-8">
                        <DataTable
                            headers={[
                                "Challenge",
                                "Impact on Indian Automotive Companies",
                            ]}
                            rows={modelRows}
                        />
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    {/* Section Heading */}
                    <h2 className="lg:max-w-[880px] text-white sm:leading-[1.45] text-[22px] sm:text-[24px]">
                        Automotive Ecosystem Industries We Support
                    </h2>

                    <p className="mt-5 text-[16px] leading-[1.7] text-[#D1D1D1] sm:text-[17px]">
                        Vehicles today are essentially complex computing systems on wheels.
                        A typical modern vehicle can contain:
                    </p>

                    {/* Feature Cards */}
                    <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                        {industriesWeSupport.map((feature) => (
                            <div
                                key={feature.id}
                                className="flex min-h-[170px] flex-col items-center justify-center rounded-md border border-[#DADADA1A] bg-[#060D1B] px-4 py-6 text-center transition-colors duration-300 hover:border-[#263B56] sm:min-h-[170px] lg:min-h-[170px]"
                            >
                                {/* Icon */}
                                <Icon
                                    icon={feature.icon}
                                    width={38}
                                    height={38}
                                    className="mb-4 shrink-0"
                                    style={{ color: feature.color }}
                                />

                                {/* Title */}
                                <h3 className="text-[16px] font-semibold leading-[1.4] text-[#FEFEFE] sm:text-lg">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-1.5 lg:max-w-[310px] text-[12px] leading-[1.5] text-[#D1D1D1] sm:text-[13px]">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">

                    {/* Section Heading */}
                    <h2 className="max-w-[700px] font-[Montserrat] text-[26px] font-medium leading-[1.4] text-white sm:text-[32px] lg:text-[34px]">
                        Automotive Cybersecurity Services by ISECURION
                    </h2>

                    {/* Introduction */}
                    <p className="mt-4 max-w-6xltext-[16px] leading-[1.8] text-[#D1D1D1] sm:text-[17px]">
                        ISECURION provides comprehensive cybersecurity services for
                        automotive organizations - from compliance gap assessment through
                        full CSMS implementation, penetration testing, and ongoing monitoring
                        support.
                    </p>

                    {/* Services Grid */}
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">

                        {automotiveServices.map((service) => (
                            <div
                                key={service.id}
                                className={`flex h-full flex-col rounded-md border border-[#D1D1D13B] bg-[#060D1B] p-4 sm:p-[18px]`}
                            >
                                {/* Card Header */}
                                <div className="flex items-center gap-3">
                                    <div
                                        className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full"
                                        style={{ backgroundColor: service.bg }}
                                    >
                                        <Icon
                                            icon={service.icon}
                                            width={20}
                                            height={20}
                                            style={{ color: service.color }}
                                        />
                                    </div>

                                    <h3 className="text-[16px] font-semibold leading-[1.3] text-white sm:text-[18px]">
                                        {service.title}
                                    </h3>
                                </div>

                                {/* Description */}
                                <p className="mt-5 flex-1 text-[13px] leading-[1.65] text-[#D1D1D1] sm:text-[13px]">
                                    {service.description}
                                </p>

                                {/* CTA Button */}
                                <Link
                                    href={service.href}
                                    className={`mt-5 flex min-h-[25px] w-full items-center justify-center rounded-[3px] border ${service.buttonBorder} px-3 py-1 text-[12px] sm:text-[13px] font-medium ${service.buttonText} transition-all duration-300 hover:bg-white/[0.04]`}
                                >
                                    {service.button}
                                </Link>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">

                    {/* Section Heading */}
                    <h2 className="lg:max-w-[950px] text-white">
                        Automotive Cybersecurity Services Across Major Cities in India
                    </h2>

                    {/* Introduction */}
                    <p className="mt-5 text-[16px] leading-[1.8] text-[#D1D1D1] sm:text-[18px]">
                        ISECURION provides automotive cybersecurity consulting across major
                        automotive and technology hubs in India:
                    </p>

                    {/* Location Cards */}
                    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                        {automotiveLocations.map((location) => (
                            <div
                                key={location.id}
                                className="flex items-start gap-2.5 rounded-md bg-[#66666614] px-4 py-4 sm:px-5 sm:py-5"
                            >
                                {/* Location Icon */}
                                <Icon
                                    icon="mdi:map-marker"
                                    width={21}
                                    height={21}
                                    className="mt-0.5 shrink-0"
                                    style={{ color: location.iconColor }}
                                />

                                {/* Location Content */}
                                <p className="text-[14px] leading-[1.65] text-[#D1D1D1] sm:text-[16px]">
                                    <strong className="font-semibold text-white">
                                        {location.city}:
                                    </strong>{" "}
                                    {location.description}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="relative w-full overflow-hidden bg-[#060D1B] py-14 sm:py-16 lg:pt-10 lg:pb-10">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    {/* Heading */}
                    <div className=" space-y-4 text-center lg:text-left">
                        <h2 className="text-[#FFFFFF] max-w-5xl">
                            Automotive Cybersecurity Implementation Roadmap
                        </h2>
                        <p
                            className="text-base sm:text-lg leading-[26px] sm:leading-[29px] md:leading-[31px] text-[#D1D1D1] opacity-0 animate-hero-reveal max-w-6xl"
                            style={{ animationDelay: "650ms" }}
                        >
                            Organizations implementing automotive cybersecurity frameworks typically follow a structured, phased approach to achieve full compliance.
                        </p>
                    </div>

                    {/* Timeline */}
                    <div className="relative mx-auto mt-10 max-w-5xl sm:mt-12 lg:mt-20">
                        {/* Center line on tablet/desktop; left-side line on mobile */}
                        <div className="absolute bottom-5 left-[14px] top-1 w-px bg-gradient-to-b from-[#0FEADB] to-[#263028] sm:left-1/2 sm:-translate-x-1/2" />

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
                                                <p className="text-sm tracking-[0.12em] text-[#0FEADB] sm:text-[14px]">
                                                    {item.step}
                                                </p>
                                                <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-3 sm:mt-5 w-full max-w-[500px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
                                                    {item.description}
                                                </p>
                                            </>
                                        )}
                                    </div>

                                    {/* Number marker */}
                                    <div className="absolute left-0 top-0 z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center border border-[#0FEADB]/60 bg-[#0A0D0B] text-[9px] font-normal text-[#0FEADB] sm:relative sm:col-start-2 sm:row-start-1 sm:mx-auto sm:h-[36px] sm:w-[36px]">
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
                                                <p className="text-sm tracking-[0.12em] text-[#0FEADB] sm:text-[14px]">
                                                    {item.step}
                                                </p>
                                                <h3 className="mt-2 sm:mt-3 text-base font-medium leading-5 text-[#FEFEFE] sm:text-lg">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-3 sm:mt-5 w-full max-w-[450px] break-words text-sm font-normal leading-[21px] text-[#D1D1D1] sm:text-[15px] sm:leading-[24px]">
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

            <section className="w-full bg-[#060D1B] py-12 sm:py-14 lg:py-16">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    {/* Section Heading */}
                    <h2 className="lg:max-w-[880px] text-white ">
                        Benefits of Automotive Cybersecurity Compliance
                    </h2>

                    <p className="mt-5 text-[16px] leading-[1.7] text-[#D1D1D1] sm:text-[18px]">
                        Implementing a robust CSMS aligned with ISO 21434, AIS 189, and global regulations provides significant business and technical benefits:
                    </p>

                    {/* Feature Cards */}
                    <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                        {benefits.map((feature) => (
                            <div
                                key={feature.id}
                                className="flex min-h-[170px] flex-col items-center justify-center rounded-md border border-[#DADADA1A] bg-[#060D1B] px-4 py-6 text-center transition-colors duration-300 hover:border-[#263B56] sm:min-h-[170px] lg:min-h-[170px]"
                            >
                                {/* Icon */}
                                <Icon
                                    icon={feature.icon}
                                    width={38}
                                    height={38}
                                    className="mb-4 shrink-0"
                                    style={{ color: feature.color }}
                                />

                                {/* Title */}
                                <h3 className="text-[16px] font-semibold leading-[1.4] text-[#FEFEFE] sm:text-lg">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-1.5 lg:max-w-[310px] text-[12px] leading-[1.5] text-[#D1D1D1] sm:text-[13.5px]">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            <FAQSection
                variant="insight"
                title="Frequently Asked Questions: Automotive Cybersecurity Compliance"
                faqs={faqs}
            />

            <InsightCTA
                heading="Secure Your Automotive Ecosystem with ISECURION"
                paragraph="If your organization is preparing for ISO 21434, AIS 189, AIS 190, TISAX, UNECE R155, or R156 compliance, ISECURION can help implement a robust Cybersecurity Management System (CSMS)."
                buttons={[
                    {
                        href: "/company/contact",
                        content: "Contact Us Today →",
                    },
                ]}
            />


        </main>
    );
}

export default Page;
