"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";

const CONTACT_URL = "/company/contact";
const VAPT_URL = "/services/vulnerability-assessment-penetration-testing";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type Theme = {
  accent: string; // text / dot colour
  border: string; // left border colour class
  headerBg: string;
  badge: string;
};

type InfoItem = { label: string; value: string };
type TimelineItem = { title: string; body: ReactNode };
type IconRow = { icon: string; iconClass: string; body: ReactNode };

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const heroTags = [
  {
    label: "Ransomware Attack",
    icon: "mdi:alert-circle",
    className: "border-[#7A2A3A] bg-[#3A1624] text-[#F28B9B]",
  },
  {
    label: "Data Breach / Exfiltration",
    icon: "mdi:database-lock",
    className: "border-[#1F5A45] bg-[#0F2E27] text-[#5FD3A0]",
  },
  {
    label: "Business Email Compromise",
    icon: "mdi:email-alert",
    className: "border-[#7A5A22] bg-[#3A2C14] text-[#F2C46B]",
  },
];

const stats = [
  {
    value: "300%",
    arrow: true,
    color: "text-[#1D6BF3]",
    label: "Rise in ransomware incidents targeting Indian enterprises, 2021-2024",
  },
  {
    value: "₹14 Cr+",
    color: "text-[#D4A12A]",
    label: "Average cost of a data breach in India (IBM Cost of a Data Breach Report)",
  },
  {
    value: "197",
    color: "text-[#3FA56B]",
    label: "Average days to identify a breach without proactive monitoring",
  },
  {
    value: "#3",
    color: "text-[#E5484D]",
    label: "India's global rank for number of cyber attacks received",
  },
];

const red: Theme = {
  accent: "text-[#E5484D]",
  border: "border-[#E5484D]",
  headerBg: "bg-[#FDE8E8]",
  badge: "border-[#F3B4B4] bg-white text-[#D23C41]",
};
const green: Theme = {
  accent: "text-[#22A06B]",
  border: "border-[#22A06B]",
  headerBg: "bg-[#D5F7E6]",
  badge: "border-[#9AD8B8] bg-[#EFFBF5] text-[#1C7F55]",
};
const orange: Theme = {
  accent: "text-[#F7861E]",
  border: "border-[#F7861E]",
  headerBg: "bg-[#FEF3C7]",
  badge: "border-[#F2C94C] bg-[#FFF8DC] text-[#9A6B00]",
};

/* Case 1 */
const case1Info: InfoItem[] = [
  { label: "Sector", value: "Third-Party Logistics (3PL)" },
  { label: "Location", value: "Mumbai, Maharashtra" },
  { label: "Organisation Size", value: "~850 employees" },
  { label: "Downtime", value: "11 Days (Critical Systems)" },
  { label: "Ransom Demanded", value: "USD 380,000" },
];

const case1Timeline: TimelineItem[] = [
  {
    title: "T-23 Days - Initial Access",
    body: "Forensic analysis of firewall and VPN logs revealed a threat actor authenticating to the SSL VPN appliance using valid credentials belonging to a warehouse supervisor - harvested via credential-stuffing against a previously breached third-party service. The supervisor had reused a compromised password.",
  },
  {
    title: "T-21 Days - Reconnaissance",
    body: "Over two days the attacker mapped Active Directory structure, identified backup systems, and enumerated high-value shares. Windows event logs confirmed lateral movement using legitimate admin tools (LOLBins) to evade the organisation's basic antivirus.",
  },
  {
    title: "T-19 Days - Privilege Escalation",
    body: "An unpatched local privilege escalation vulnerability - a known CVE outstanding for seven months - was exploited to gain domain administrator credentials. From this position, the attacker had unrestricted access to the entire network.",
  },
  {
    title: "T-5 Days - Data Exfiltration",
    body: (
      <>
        DNS query logs recovered from an unencrypted firewall revealed large
        outbound transfers over five days to cloud storage hosted overseas. An
        estimated <Strong>120 GB</Strong> of data was exfiltrated - client
        manifests, customs documentation, financials and employee PII.
      </>
    ),
  },
  {
    title: "T-0 - Detonation (03:17 IST, Sunday)",
    body: (
      <>
        The ransomware payload was deployed simultaneously across{" "}
        <Strong>347 servers and workstations</Strong> - deliberately timed to
        maximise dwell time before discovery and catch the organisation with
        minimal IT staff present.
      </>
    ),
  },
];

const case1Findings: ReactNode[] = [
  <>
    The compromised VPN account had <Strong>no MFA enabled</Strong> - giving
    the attacker uncontested access for 23 days.
  </>,
  <>
    The backup server was deliberately targeted and{" "}
    <Strong>VSS snapshots deleted</Strong> three days before detonation.
  </>,
  <>
    EDR was installed on only <Strong>60% of endpoints</Strong>, leaving
    critical warehouse servers unmonitored.
  </>,
  <>
    <Strong>No network segmentation</Strong> existed between corporate IT and
    OT systems controlling warehouse automation.
  </>,
  <>
    The data exfiltration constituted a{" "}
    <Strong>notifiable breach under DPDP Act 2023</Strong> and CERT-In
    mandatory 6-hour reporting obligations.
  </>,
];

const case1Actions = [
  {
    title: "Containment",
    icon: "mdi:shield-alert",
    color: "text-[#E5484D]",
    border: "border-[#E5484D]",
    text: "Network segmentation enforced within 4 hours. Compromised accounts disabled. VPN access suspended. Firewall rules updated to block identified C2 infrastructure.",
  },
  {
    title: "Evidence Preservation",
    icon: "mdi:camera",
    color: "text-[#F5B800]",
    border: "border-[#D4A12A]",
    text: "Forensic images from 28 priority systems. Memory dumps from 6 live servers. Chain-of-custody documentation maintained for law enforcement and litigation.",
  },
  {
    title: "Recovery Coordination",
    icon: "mdi:restore",
    color: "text-[#22A06B]",
    border: "border-[#22A06B]",
    text: "Clean restoration from offline cold backups. Priority given to WMS, ERP and customs systems. Manual workflows activated for freight operations during recovery.",
  },
  {
    title: "Regulatory & Legal",
    icon: "mdi:file-document",
    color: "text-[#1D6BF3]",
    border: "border-[#1D6BF3]",
    text: "CERT-In notified per mandatory 6-hour obligation. Cyber insurance claim initiated with forensic documentation. Affected clients notified with impact assessments.",
  },
];

/* Case 2 */
const case2Info: InfoItem[] = [
  { label: "Sector", value: "FinTech / Digital Lending" },
  { label: "Location", value: "Bangalore, Karnataka" },
  { label: "Organisation Size", value: "~290 employees" },
  { label: "Records Compromised", value: "2.4 Million Customer Records" },
  { label: "Discovery Method", value: "Dark Web Intelligence Alert" },
];

const case2Phases = [
  { phase: "Phase 1", title: "External Perimeter Review" },
  { phase: "Phase 2", title: "Cloud Config Audit (AWS)" },
  { phase: "Phase 3", title: "Insider Threat Analysis", active: true },
  { phase: "Phase 4", title: "Data Lineage Mapping" },
  { phase: "Phase 5", title: "Evidence & Attribution" },
];

const case2Timeline: TimelineItem[] = [
  {
    title: "Day 1-7 - Baseline Established",
    body: "The analyst's normal query patterns - small, role-appropriate datasets for modelling - were reconstructed from 90 days of historical logs. No export activity to external systems during this period.",
  },
  {
    title: "Day 31-61 - Anomalous Activity",
    body: "37 large-volume queries executed between 22:00-02:00 IST on 19 separate nights. Each systematically extracted ~65,000 customer records in batches - consistent with deliberate staging to avoid volume-based alerts.",
  },
  {
    title: "Day 62 - Exfiltration Route Identified",
    body: (
      <>
        Cloud storage logs confirmed compressed files were uploaded from the
        analyst&apos;s workstation to a{" "}
        <Strong>
          personal cloud storage account via a personal mobile hotspot
        </Strong>{" "}
        - bypassing the corporate network and DLP monitoring entirely.
      </>
    ),
  },
  {
    title: "Day 68 - Dark Web Listing Identified",
    body: 'The threat intelligence alert triggered. The analyst had resigned three weeks prior, citing "personal reasons."',
  },
];

const case2Evidence: ReactNode[] = [
  "Investigation relied on database-side logging and endpoint activity correlation - the analyst used personal devices and a personal network for exfiltration.",
  "The analyst's returned corporate laptop had not been encrypted, allowing forensic examination of artefacts - a rare fortunate circumstance.",
  "Communications recovered from messaging app backups on the device showed the analyst discussing the data sale with an intermediary, establishing commercial motivation.",
  <>
    The evidence package was assessed as suitable for submission to the local{" "}
    <Strong>Cyber Crime Police</Strong> under the IT Act 2000 and applicable
    IPC provisions.
  </>,
];

const case2Stats = [
  { value: "2.4M", label: "Records exfiltrated over 31 days of insider activity" },
  { value: "₹0", label: "DLP investment at time of breach - controls existed on paper only" },
  { value: "31", label: "Days of undetected insider activity before resignation" },
  { value: "₹6.8Cr", label: "Estimated total incident cost including regulatory response" },
];

/* Case 3 */
const case3Info: InfoItem[] = [
  { label: "Sector", value: "Legal Services / Corporate Law" },
  { label: "Location", value: "Delhi NCR, Haryana" },
  { label: "Organisation Size", value: "~75 staff (boutique firm)" },
  { label: "Financial Loss", value: "₹2.3 Crore" },
  { label: "Funds Recovered", value: "₹0.85 Crore (partial)" },
];

const case3Timeline: TimelineItem[] = [
  {
    title: "Week 1 - Account Compromise",
    body: (
      <>
        Microsoft 365 audit logs revealed the managing partner&apos;s email
        account was compromised via a targeted phishing email replicating a
        Microsoft 365 login prompt. The attacker authenticated from an overseas
        VPN IP address. <Strong>No MFA was enforced.</Strong>
      </>
    ),
  },
  {
    title: "Weeks 1-4 - Silent Reconnaissance (Zero Emails Sent)",
    body: (
      <>
        For four weeks the attacker silently read every email in the account -
        learning the transaction structure, payment schedule, participants&apos;
        tone and language, and the internal wire transfer approval process.
        Not a single email was sent. <Strong>The attacker was learning.</Strong>
      </>
    ),
  },
  {
    title: "Week 5 - Lookalike Domain Registered",
    body: "One week before the first major payment tranche, a domain visually identical to the law firm's domain was registered (replacing a lowercase 'l' with a '1' - imperceptible in most email clients). A partner-named account with identical display name and forged signature was created.",
  },
  {
    title: "Week 6, Day 1 - Email Interception Infrastructure",
    body: "Using access to the real account, the attacker created an inbox rule that silently forwarded all emails from the client's CFO to an external address and moved originals to a hidden folder - preventing the real partner from seeing communications while they corresponded from the spoofed domain.",
  },
  {
    title: "Week 6, Day 4 - Fraudulent Wire Transfer (₹2.3 Crore Lost)",
    body: (
      <>
        The attacker, posing as the managing partner, sent the CFO revised
        &quot;escrow account details&quot; citing a &quot;banking compliance
        change.&quot; The email referenced specific transaction details only
        the compromised account could know. The CFO authorised a transfer of
        ₹2.3 crore -{" "}
        <Strong>
          the account was emptied and mule-transferred within 90 minutes.
        </Strong>
      </>
    ),
  },
];

const case3Forensics: IconRow[] = [
  {
    icon: "mdi:magnify",
    iconClass: "text-[#F5B800]",
    body: (
      <>
        Full reconstruction of attacker activity within the M365 tenant using{" "}
        <Strong>Microsoft Unified Audit Log analysis</Strong> - establishing a
        precise timeline of unauthorised access, email reading, rule creation
        and account manipulation.
      </>
    ),
  },
  {
    icon: "mdi:email",
    iconClass: "text-[#F5B800]",
    body: "Email header analysis of fraudulent communications confirming origination from the lookalike domain.",
  },
  {
    icon: "mdi:earth",
    iconClass: "text-[#F5B800]",
    body: "OSINT analysis identifying how attackers identified the firm - a press release mentioning the transaction published three months earlier on the client's website.",
  },
  {
    icon: "mdi:currency-inr",
    iconClass: "text-[#F5B800]",
    body: (
      <>
        Financial intelligence workstream with the{" "}
        <Strong>local Cyber Crime Unit</Strong> traced funds through mule
        accounts across multiple cities. Partial recovery of ₹85 lakhs was
        achieved through immediate banking freeze orders - the remainder was
        converted to cryptocurrency and transferred internationally before
        intervention.
      </>
    ),
  },
];

const case3Controls: IconRow[] = [
  {
    icon: "mdi:shield-lock",
    iconClass: "text-[#1D6BF3]",
    body: (
      <>
        <Strong>MFA enforced</Strong> across all Microsoft 365 accounts
      </>
    ),
  },
  {
    icon: "mdi:laptop",
    iconClass: "text-[#22A06B]",
    body: (
      <>
        <Strong>Conditional access policies</Strong> restricting login to
        managed devices from approved geographies
      </>
    ),
  },
  {
    icon: "mdi:email-check",
    iconClass: "text-[#F5B800]",
    body: (
      <>
        <Strong>DMARC, DKIM &amp; SPF</Strong> correctly configured to prevent
        domain spoofing
      </>
    ),
  },
  {
    icon: "mdi:phone",
    iconClass: "text-[#E5484D]",
    body: (
      <>
        <Strong>Out-of-band verification protocol</Strong> for any wire transfer
        instruction received via email
      </>
    ),
  },
  {
    icon: "mdi:account-group",
    iconClass: "text-[#19D3D3]",
    body: (
      <>
        <Strong>Staff awareness training</Strong> with quarterly simulated
        phishing exercises
      </>
    ),
  },
  {
    icon: "mdi:eye",
    iconClass: "text-[#C1C7D3]",
    body: (
      <>
        <Strong>M365 Defender alert tuning</Strong> for impossible travel and
        new inbox rules
      </>
    ),
  },
];

/* Framework */
const frameworkPhases = [
  {
    title: "Preparation",
    color: "bg-[#1D6BF3]",
    text: "Documented and rehearsed Incident Response Plans, DFIR retainer relationships, and the technical logging infrastructure to support forensic investigation. ISECURION offers pre-incident readiness assessments and tabletop exercises.",
  },
  {
    title: "Detection & Triage",
    color: "bg-[#E5484D]",
    text: "As the Mumbai (23-day) and Bangalore (31-day) cases demonstrate, detection gaps are deadly. Effective detection requires SIEM correlation across endpoints, network, identity and cloud - not antivirus alone.",
  },
  {
    title: "Containment",
    color: "bg-[#1C8A55]",
    text: "Stop the bleeding without destroying evidence. Network isolation, account suspension, credential rotation and C2 blocking - all executed while preserving forensic integrity. Wiping systems before imaging destroys the case.",
  },
  {
    title: "Forensic Investigation",
    color: "bg-[#F7861E]",
    text: "Forensic imaging, memory analysis, log correlation, malware reverse engineering and threat intelligence to answer the questions leadership, legal counsel, insurers and regulators all need answered.",
  },
  {
    title: "Eradication & Recovery",
    color: "bg-[#6E3FD1]",
    text: "Remove every attacker foothold - malware, persistence mechanisms, unauthorised accounts, modified configurations. Recovery sequencing is a business decision involving leadership, not just a technical one.",
  },
  {
    title: "Post-Incident Activity",
    color: "bg-[#13C2E8]",
    text: "Forensic reports for legal, regulatory and insurance purposes; root cause analysis; remediation roadmap; and a lessons-learned review that improves your organisation's resilience against the next incident.",
  },
];

/* Sectors */
const sectors = [
  {
    icon: "mdi:bank",
    iconClass: "text-[#1D6BF3]",
    title: "Financial Services",
    cities: "Mumbai, Pune, Hyderabad",
    text: "Banks, NBFCs, insurance and brokerage firms face the highest regulatory consequences of a breach. Threats include BEC targeting large-value transactions, ransomware against core banking systems, and API-layer attacks. DFIR must account for mandatory RBI/SEBI notification timelines that compress the investigation window.",
  },
  {
    icon: "mdi:chip",
    iconClass: "text-[#22A06B]",
    title: "Technology & FinTech",
    cities: "Bangalore, Hyderabad, Pune, Chennai",
    text: "Cloud misconfigurations, supply chain compromises targeting software companies, and insider threat from high-attrition engineering talent pools are the dominant risk vectors. The Bangalore case study above is representative of this risk profile.",
  },
  {
    icon: "mdi:briefcase",
    iconClass: "text-[#F5B800]",
    title: "Legal & Professional Services",
    cities: "Delhi NCR, Mumbai, Bangalore",
    text: "Law firms, CAs and consultancies hold commercially sensitive client data and are intermediaries for high-value transactions - making them attractive for both BEC and espionage-motivated intrusions. The Delhi NCR case study illustrates the specific mechanics.",
  },
  {
    icon: "mdi:hospital-building",
    iconClass: "text-[#E5484D]",
    title: "Healthcare",
    cities: "Hyderabad, Chennai, Mumbai, Delhi",
    text: "Ransomware against healthcare infrastructure is particularly destructive because downtime directly affects patient care. Regulatory obligations under the DPDP Act 2023 for health data are among the most stringent in the framework.",
  },
  {
    icon: "mdi:cog",
    iconClass: "text-[#19B8E6]",
    title: "Manufacturing & Logistics",
    cities: "Pune, Ahmedabad, Surat, Chennai, Kolkata",
    text: "Legacy OT systems were never designed for internet connectivity but are increasingly networked for efficiency - creating attack paths that can disable physical production environments, as seen in the Mumbai logistics case study.",
  },
  {
    icon: "mdi:office-building",
    iconClass: "text-[#8A93A6]",
    title: "Government & PSUs",
    cities: "Delhi, State Capitals",
    text: "High-prestige targets for nation-state and hacktivist threat actors. DFIR in this context operates under different legal constraints, often requiring coordination with CERT-In and national security agencies.",
  },
];

const coverageCities = [
  "Mumbai",
  "Delhi NCR",
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Kolkata",
  "Ahmedabad",
  "Jaipur",
  "Kochi",
  "Surat",
  "Nagpur",
  "Indore",
  "Vizag",
  "Chandigarh",
  "Bhubaneswar",
];

/* Lessons */
const lessons = [
  {
    title: "MFA is non-negotiable.",
    text: "Both the Mumbai VPN compromise and the Delhi M365 breach were made possible by absent MFA. Its absence in 2026 represents organisational negligence.",
  },
  {
    title: "Attackers read your logs better than you do.",
    text: "Logging without monitoring is a compliance checkbox, not a security control. SIEM correlation and SOC monitoring convert log data into real-time detection.",
  },
  {
    title: "Backup architecture must assume attacker access.",
    text: "The Mumbai ransomware attacker specifically targeted and destroyed backups before detonation. Immutable, air-gapped or offline backups are essential.",
  },
  {
    title: "Dwell time is the enemy, not the breach event.",
    text: "The destructive event in each case was the end of a chain that began weeks or months earlier. Reducing dwell time is the single most impactful lever for reducing incident cost.",
  },
  {
    title: "Privilege is currency; treat it accordingly.",
    text: "The Bangalore breach was enabled by excessive privilege. Least-privilege architecture limits blast radius for every type of compromise.",
  },
  {
    title: "Wire transfer instructions require out-of-band verification.",
    text: "No exception. No email-based payment instruction should ever be authorised without a pre-established phone confirmation. This single control defeats BEC.",
  },
  {
    title: "Your suppliers are your attack surface.",
    text: "Third-party vendors with network access must be subject to security assessment. Third-party risk management is a foundational control most Indian organisations haven't implemented.",
  },
  {
    title: "Network segmentation is a force multiplier.",
    text: "In the Mumbai case, absent IT/OT segmentation allowed a credential compromise to spread to warehouse automation. Segmentation is one of the most cost-effective resilience investments available.",
  },
  {
    title: "Regulatory timelines will compress your response.",
    text: "CERT-In's mandatory 6-hour reporting is among the most aggressive globally. Organisations not pre-designed around these timelines face simultaneous technical and regulatory crises.",
  },
  {
    title: "Documentation is your legal protection.",
    text: "DFIR reports with maintained chain-of-custody documentation are the difference between a successful insurance claim and a protracted dispute.",
  },
  {
    title: "Tabletop exercises reveal gaps before attackers do.",
    text: "Every organisation that has conducted a tabletop exercise discovers critical gaps in processes, communication chains and technical capabilities before a real incident forces them to.",
  },
  {
    title: "Speed of engagement determines cost of recovery.",
    text: "In the Mumbai case, 36 hours were lost before a specialist DFIR team was engaged. An ISECURION retainer guarantees response time and provides the pre-incident readiness work that makes investigations faster.",
  },
];

/* Partner selection */
const partnerCriteria = [
  {
    icon: "mdi:certificate",
    iconClass: "text-[#1D6BF3]",
    title: "Technical Capability",
    text: "Certified forensic practitioners (GCFE, GCFA, EnCE, CISM) with full-lifecycle capability - endpoint, memory, network, cloud, mobile forensics and malware analysis across AWS, Azure, GCP and M365.",
  },
  {
    icon: "mdi:file-table",
    iconClass: "text-[#1C8A55]",
    title: "Regulatory Familiarity",
    text: "Deep familiarity with CERT-In reporting obligations, DPDP Act 2023, RBI cybersecurity frameworks, SEBI guidelines and sector-specific regulations. Regulatory mis-steps compound the damage.",
  },
  {
    icon: "mdi:map-marker",
    iconClass: "text-[#F5B800]",
    title: "Response Time & Coverage",
    text: "An incident at 03:00 in Chennai cannot wait until Monday morning. Confirm 24/7 deployment capability - physical or remote - across your key locations.",
  },
  {
    icon: "mdi:check-decagram",
    iconClass: "text-[#19B8E6]",
    title: "Legal Admissibility",
    text: "DFIR findings are used in regulatory proceedings, civil litigation and criminal complaints. Chain-of-custody documentation must make findings admissible in Indian legal proceedings.",
  },
];

const partnerQuestions = [
  "What is your guaranteed response time for a Severity 1 incident at 02:00 IST on a Sunday?",
  "Can you provide three references from engagements in my sector in the past 18 months?",
  "What does your forensic toolset cover - endpoint, network, cloud, mobile?",
  "How do you handle CERT-In mandatory reporting - will you draft and submit the notification on our behalf?",
  "What is your experience supporting cyber insurance claims with forensic reports?",
  "What does a retainer engagement include, and what pre-incident readiness services are provided?",
];

const whyChoose = [
  {
    icon: "mdi:certificate",
    iconClass: "text-[#1D6BF3]",
    title: "CERT-In Empanelled",
    text: "Recognised by CERT-In as an empanelled cybersecurity auditing organisation - a credential that matters in every regulatory engagement.",
  },
  {
    icon: "mdi:clock",
    iconClass: "text-[#1C8A55]",
    title: "24/7 Incident Response",
    text: "Round-the-clock emergency response capability with guaranteed SLAs for retainer clients across all major Indian cities.",
  },
  {
    icon: "mdi:file-document",
    iconClass: "text-[#F5B800]",
    title: "Regulatory & Legal Expertise",
    text: "CERT-In reporting, DPDP Act 2023, RBI, SEBI and IRDAI - our team navigates India's regulatory landscape alongside your legal counsel.",
  },
  {
    icon: "mdi:shield-check",
    iconClass: "text-[#E5484D]",
    title: "Full-Spectrum DFIR",
    text: "Endpoint, network, cloud, mobile forensics and malware analysis - supported by threat intelligence, insurance liaison and law enforcement coordination.",
  },
];

const faqs = [
  {
    question:
      "What is Digital Forensics Incident Response (DFIR) and why does it matter for Indian organisations?",
    answer:
      "DFIR combines two disciplines: digital forensics, which establishes what happened, how and who was responsible, and incident response, which contains the damage, removes the attacker and restores operations. For Indian organisations it matters because CERT-In, the DPDP Act 2023 and sector regulators such as RBI and SEBI expect fast, evidence-backed reporting - and because understanding the root cause is the only reliable way to prevent the same attack from happening again.",
  },
  {
    question: "What does ISECURION's DFIR service include?",
    answer:
      "ISECURION's DFIR service covers emergency incident response, containment guidance, forensic imaging and memory analysis, log and network forensics, cloud and M365 investigations, malware analysis, threat intelligence, regulatory reporting support (CERT-In, DPDP, RBI, SEBI), cyber insurance liaison, law enforcement coordination, and post-incident remediation roadmaps. Retainer clients also receive pre-incident readiness assessments and tabletop exercises.",
  },
  {
    question:
      "How quickly can ISECURION respond to a ransomware or cyber incident in India?",
    answer:
      "ISECURION provides 24/7 emergency response. Remote triage typically begins as soon as the engagement is confirmed, and on-site deployment can be arranged across major Indian cities. Retainer clients receive guaranteed response SLAs agreed in advance, which removes contracting delays at the moment speed matters most.",
  },
  {
    question: "What are India's CERT-In mandatory incident reporting obligations?",
    answer:
      "Under the CERT-In Directions of April 2022, service providers, intermediaries, data centres, body corporates and government organisations must report specified cyber incidents - including ransomware, data breaches, compromise of critical systems and unauthorised access - to CERT-In within 6 hours of noticing them. Organisations must also maintain ICT system logs for 180 days within India and provide information to CERT-In on request.",
  },
  {
    question:
      "What are the DPDP Act 2023 obligations in the event of a personal data breach?",
    answer:
      "The Digital Personal Data Protection Act 2023 requires a Data Fiduciary to notify the Data Protection Board of India and each affected Data Principal of a personal data breach, in the form and manner prescribed under the DPDP Rules. The notification must describe the breach, its likely consequences and the mitigation measures taken. Failure to take reasonable security safeguards or to notify can attract significant financial penalties.",
  },
  {
    question: "Should organisations pay the ransom in a ransomware attack in India?",
    answer:
      "ISECURION generally advises against paying. Payment does not guarantee working decryption keys or deletion of stolen data, it funds further criminal activity, and it can create legal and sanctions exposure. The decision is ultimately a business and legal one, and it should be made with forensic evidence, legal counsel, your insurer and law enforcement - never under panic in the first few hours.",
  },
  {
    question:
      "What forensic evidence is preserved during a DFIR investigation and why is chain of custody important?",
    answer:
      "Typical evidence includes disk images, memory captures, firewall, VPN and proxy logs, Active Directory and authentication logs, EDR telemetry, cloud and M365 audit logs, email headers and malware samples. Chain of custody documents who collected each item, when, how it was stored and who accessed it. Without it, evidence can be challenged in court, rejected by insurers or dismissed in regulatory proceedings.",
  },
  {
    question:
      "How does Business Email Compromise (BEC) work and how can Indian organisations protect themselves?",
    answer:
      "In a BEC attack, criminals compromise or impersonate a trusted email account, study ongoing transactions, then send convincing payment instructions that divert funds to accounts they control. Protection comes from MFA on all email accounts, DMARC, DKIM and SPF, alerts on new inbox rules and impossible travel, staff awareness training, and - most importantly - mandatory out-of-band phone verification for any change to payment details.",
  },
  {
    question: "What is dwell time in a cyber attack and why is reducing it critical?",
    answer:
      "Dwell time is the period between an attacker's first access and their detection. During that window they escalate privileges, steal data and destroy backups. In the case studies above dwell time ranged from 23 to 31 days. Continuous monitoring, SIEM correlation and threat hunting shorten dwell time, which is the single most effective way to reduce the cost of an incident.",
  },
  {
    question: "How does ISECURION investigate insider threats forensically?",
    answer:
      "Insider investigations establish a baseline of normal user behaviour, then look for deviations in database queries, file access, data transfers, removable media and cloud uploads. ISECURION correlates database, endpoint, network and identity logs, examines returned devices, and maps data lineage to attribute activity to an individual - while handling evidence so it can support HR action, civil claims or a police complaint.",
  },
  {
    question:
      "How does ISECURION support cyber insurance claims during and after an incident?",
    answer:
      "ISECURION documents the incident timeline, root cause, scope of compromise and recovery costs in forensic reports structured for insurers, and liaises with the insurer's panel and loss adjusters. Engaging early and keeping chain-of-custody documentation from the first hour helps avoid disputes over coverage.",
  },
  {
    question: "What is a DFIR retainer and why is it essential for Indian organisations?",
    answer:
      "A DFIR retainer is a pre-agreed contract that guarantees response times and pre-approved terms, so an investigation can begin immediately when an incident occurs. ISECURION retainers also include readiness work such as IR plan reviews, logging assessments, access control reviews and tabletop exercises. Given CERT-In's 6-hour reporting window, losing hours to procurement during an incident is a risk few organisations can afford.",
  },
  {
    question: "Which Indian sectors face the highest ransomware and cyber incident risk?",
    answer:
      "Financial services, FinTech, healthcare, manufacturing and logistics, legal and professional services, and government bodies face the highest risk. Each combines valuable data or critical operations with regulatory pressure that makes downtime and disclosure especially costly.",
  },
  {
    question:
      "What is the difference between DFIR and VAPT (Vulnerability Assessment & Penetration Testing)?",
    answer:
      "VAPT is proactive: it finds and validates weaknesses before attackers exploit them. DFIR is reactive and investigative: it responds to an incident that has happened, contains it, and establishes what occurred. The two work together - DFIR findings show where defences failed, and VAPT verifies that the remediation actually closed those gaps.",
  },
  {
    question:
      "How does ISECURION ensure forensic evidence is admissible in Indian legal proceedings?",
    answer:
      "ISECURION follows forensically sound acquisition methods, records cryptographic hashes of all evidence, maintains documented chain of custody, and prepares reports and certificates in line with the requirements for electronic evidence under Indian law. We coordinate with your legal counsel and law enforcement so findings can support regulatory, civil and criminal proceedings.",
  },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

const bodyText = "text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]";

function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 ${className}`}
    >
      {children}
    </section>
  );
}

function SectionHeader({
  title,
  intro,
  titleClassName = "max-w-[900px]",
}: {
  title: ReactNode;
  intro?: ReactNode;
  titleClassName?: string;
}) {
  return (
    <>
      <h2 className={`text-white ${titleClassName}`}>{title}</h2>
      {intro && <p className={`mt-6 max-w-[1170px] ${bodyText}`}>{intro}</p>}
    </>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-white">{children}</strong>;
}

function SubHeading({ theme, children }: { theme: Theme; children: ReactNode }) {
  return (
    <h4
      className={`mt-8 text-[14px] font-bold uppercase tracking-[0.08em] sm:text-[16px] ${theme.accent}`}
    >
      {children}
    </h4>
  );
}

function CaseCard({
  theme,
  operation,
  badge,
  badgeIcon,
  info,
  children,
}: {
  theme: Theme;
  operation: string;
  badge: string;
  badgeIcon: string;
  info: InfoItem[];
  children: ReactNode;
}) {
  return (
    <div
      className={`mt-8 overflow-hidden rounded-xl border-l-4 bg-[#0A101C] ${theme.border}`}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5 ${theme.headerBg}`}
      >
        <h3 className="!text-[15px] font-semibold !leading-snug text-[#111827] sm:!text-[16px]">
          {operation}
        </h3>
        <span
          className={`inline-flex items-center gap-1.5 rounded border px-3 py-1 text-[11px] font-medium ${theme.badge}`}
        >
          <Icon icon={badgeIcon} width={12} />
          {badge}
        </span>
      </div>
      <div className="px-4 pb-10 sm:px-6">
        <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-4 rounded-lg bg-[#F6F8FB] px-4 py-4">
          {info.map((i) => (
            <div key={i.label}>
              <dt className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                {i.label}
              </dt>
              <dd className="mt-1 text-[13px] font-semibold text-[#111827] sm:text-[14px]">
                {i.value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="sm:px-2">{children}</div>
      </div>
    </div>
  );
}

function Para({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2 text-[14px] leading-[1.65] text-[#D5DAE3] sm:text-[15px]">
      {children}
    </p>
  );
}

function Timeline({
  items,
  dot,
  dotFill,
}: {
  items: TimelineItem[];
  dot: string;
  dotFill: string;
}) {
  return (
    <ol className="relative mt-4 border-l border-[#3A4255] pl-7">
      {items.map((item) => (
        <li key={item.title} className="relative pb-5 last:pb-1">
          <span
            className={`absolute -left-[35px] top-0.5 flex h-[14px] w-[14px] items-center justify-center rounded-full border-2 ${dot} bg-[#0A101C]`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${dotFill}`} />
          </span>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9AA3B5]">
            {item.title}
          </p>
          <p className="mt-1.5 text-[13px] leading-[1.7] text-[#C9CED8] sm:text-[14px]">
            {item.body}
          </p>
        </li>
      ))}
    </ol>
  );
}

function IconList({
  items,
  icon,
  iconClass,
}: {
  items: ReactNode[];
  icon: string;
  iconClass: string;
}) {
  return (
    <ul className="mt-4 divide-y divide-[#3A4255]">
      {items.map((item, idx) => (
        <li
          key={idx}
          className="flex items-start gap-3 px-1 py-3 text-[14px] leading-[1.6] text-[#D5DAE3] sm:px-3 sm:text-[15px]"
        >
          <Icon icon={icon} width={18} className={`mt-0.5 shrink-0 ${iconClass}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Quote({ text, by }: { text: string; by: string }) {
  return (
    <figure className="mt-8 flex gap-4 rounded-xl bg-[#0C2340] px-5 py-6 sm:px-7">
      <Icon
        icon="mdi:format-quote-open"
        width={36}
        className="shrink-0 text-[#1D4FA8]"
      />
      <div>
        <blockquote className="text-[14px] italic leading-[1.7] text-[#E3E8F1] sm:text-[16px]">
          {text}
        </blockquote>
        <figcaption className="mt-3 text-[10px] font-bold uppercase tracking-[0.08em] text-[#4F8DF5] sm:text-[11px]">
          - {by}
        </figcaption>
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060D1B] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[linear-gradient(115deg,#0D1F45_0%,#173468_45%,#0F3A8A_80%,#0A245C_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_100%,rgba(5,10,25,0.7)_0%,transparent_55%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8">
          <InsightBreadcrumb currentPage="DFIR Case Studies India" />
          <h1 className="mt-10 max-w-[880px] text-[26px] font-semibold leading-[1.35] text-white sm:text-[36px] lg:text-[42px]">
            When Cyber Incidents Hit Indian Organisations:
            <br />
            Real-World Digital Forensics &amp; Incident Response
          </h1>
          <p className="mt-6 max-w-[880px] text-[14px] leading-[1.8] text-[#C9D3E6] sm:text-[18px]">
            Three in-depth case studies - ransomware, data exfiltration, and
            Business Email Compromise - showing exactly how Indian enterprises
            across Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Pune and beyond
            can contain, investigate and recover from today&apos;s most damaging
            cyber threats with ISECURION&apos;s DFIR expertise.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {heroTags.map((t) => (
              <span
                key={t.label}
                className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-[11px] font-medium sm:text-[12px] ${t.className}`}
              >
                <Icon icon={t.icon} width={13} />
                {t.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* WHY INDIA */}
      <Section className="mt-14">
        <SectionHeader
          title="Why Indian Organisations Are Now Prime Targets for Cyber Attacks"
          titleClassName="max-w-[720px]"
        />
        <div className={`mt-6 max-w-[1170px] space-y-6 ${bodyText}`}>
          <p>
            Between 2022 and 2024, India recorded a staggering rise in reported
            cyber incidents. Sectors previously considered outside the
            crosshairs - regional manufacturing firms in western India,
            mid-market legal partnerships in the capital region, specialist
            healthcare providers in southern metros - now find themselves
            targeted with the same sophisticated toolkits once reserved for
            global multinationals.
          </p>
          <p>
            Digital Forensics Incident Response (DFIR) sits at the intersection
            of two disciplines: the forensic investigation that establishes{" "}
            <Strong>what happened, how and who,</Strong> and the incident
            response that contains the damage, ejects the attacker and restores
            business continuity. When these two functions are properly
            integrated - executed by experienced practitioners with the right
            tooling - organisations recover faster, suffer less financial
            damage, protect their regulatory standing and, critically,
            understand the root cause well enough to prevent recurrence.
          </p>
          <p>
            Whether your organisation is headquartered in{" "}
            <Strong>
              Mumbai, Delhi NCR, Bangalore, Hyderabad, Chennai, Pune, Kolkata,
              Ahmedabad, Jaipur or Kochi,
            </Strong>{" "}
            the lessons embedded in these pages are directly applicable to your
            threat environment.
          </p>
        </div>
      </Section>

      {/* STATS STRIP */}
      <div className="border-y border-[#1C3556] bg-[#0A1526]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.value} className="px-2 lg:px-6">
              <p
                className={`flex items-center gap-2 font-[Montserrat] text-[34px] font-medium leading-none sm:text-[40px] ${s.color}`}
              >
                {s.arrow && <Icon icon="mdi:arrow-up" width={26} />}
                {s.value}
              </p>
              <p className="mt-3 text-[13px] leading-[1.6] text-[#A9B1C1]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CASE STUDY 1 */}
      <Section className="mt-16">
        <SectionHeader
          title="Case Study 1: Ransomware Attack on a Mumbai-Based Logistics Firm"
          titleClassName="max-w-[940px]"
        />
        <CaseCard
          theme={red}
          operation='Operation "Locked Docks" - Ransomware Incident & Recovery'
          badge="Ransomware"
          badgeIcon="mdi:alert-circle"
          info={case1Info}
        >
          <SubHeading theme={red}>Background &amp; Initial Discovery</SubHeading>
          <Para>
            A third-party logistics company operating warehouse and
            freight-forwarding operations across the Mumbai metropolitan region
            and surrounding distribution points arrived at their operations
            centre on a Monday morning to find their warehouse management
            system (WMS) unresponsive. Encrypted files had been spread across
            shared network drives with extensions characteristic of the{" "}
            <Strong>LockBit ransomware family</Strong>. A ransom note on every
            desktop demanded USD 380,000 in Bitcoin with a 72-hour deadline.
          </Para>
          <Para>
            The organisation had cyber insurance but had not rehearsed their
            incident response plan. The first call went to their general IT
            support vendor - a managed services provider with no ransomware
            experience.{" "}
            <Strong>
              Thirty-six hours were lost before a specialist DFIR team was
              engaged.
            </Strong>
          </Para>

          <SubHeading theme={red}>Attack Timeline Reconstruction</SubHeading>
          <Timeline items={case1Timeline} dot="border-[#E5484D]" dotFill="bg-[#E5484D]" />

          <SubHeading theme={red}>Forensic Investigation Findings</SubHeading>
          <Para>
            The ISECURION DFIR team deployed within four hours of engagement,
            establishing a dedicated incident command structure and preserving
            forensic images before any remediation commenced. Key findings:
          </Para>
          <IconList
            items={case1Findings}
            icon="mdi:close-circle"
            iconClass="text-[#E5484D]"
          />

          <Quote
            text="The attacker was in the environment for 23 days before detonating the payload. Every day of undetected dwell time is a day during which data is being stolen, backups are being destroyed and the cost of recovery is escalating silently."
            by="Lead Forensic Analyst, ISECURION DFIR Engagement"
          />

          <SubHeading theme={red}>Response &amp; Recovery Actions</SubHeading>
          <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
            {case1Actions.map((a) => (
              <div key={a.title} className={`rounded-md border px-4 py-5 ${a.border}`}>
                <h5 className="flex items-center gap-2 text-[15px] font-semibold text-white sm:text-[16px]">
                  <Icon icon={a.icon} width={18} className={a.color} />
                  {a.title}
                </h5>
                <p className="mt-2 text-[13px] leading-[1.65] text-[#C9CED8] sm:text-[14px]">
                  {a.text}
                </p>
              </div>
            ))}
          </div>

          <SubHeading theme={red}>Outcome &amp; Business Impact</SubHeading>
          <Para>
            The ransom was not paid. Recovery was achieved through cold
            backups, vendor-supported rebuilds and manual data reconciliation.{" "}
            <Strong>Total direct cost exceeded ₹9.2 crore</Strong> - including
            DFIR fees, recovery labour, business interruption, legal costs,
            client notification and regulatory engagement. The reputational
            impact resulted in the loss of two major freight forwarding
            contracts. Post-incident investments in MFA, universal EDR, network
            segmentation, immutable backups and an IR plan - measures that
            would likely have prevented or rapidly contained the attack - were
            implemented under ISECURION guidance.
          </Para>
        </CaseCard>
      </Section>

      {/* CASE STUDY 2 */}
      <Section>
        <h3 className="text-[20px] font-semibold text-white sm:text-[22px]">
          Case Study 2: Data Breach at a Bangalore FinTech Startup
        </h3>
        <CaseCard
          theme={green}
          operation='Operation "Leaking Ledger" - Customer Data Exfiltration & Insider Threat'
          badge="Data Breach"
          badgeIcon="mdi:database-lock"
          info={case2Info}
        >
          <SubHeading theme={green}>Background &amp; Discovery</SubHeading>
          <Para>
            A Bangalore-based digital lending platform regulated under RBI
            guidelines received an automated alert from their threat
            intelligence provider: a dataset containing what appeared to be
            their customer records - including{" "}
            <Strong>
              Aadhaar-linked KYC data, mobile numbers, loan amounts and
              repayment histories
            </Strong>{" "}
            - was being offered for sale on a dark web marketplace.
            Approximately 2.4 million records were listed as a fresh, verified
            extract from an Indian digital lending firm.
          </Para>
          <Para>
            The organisation had not received any intrusion alert from their
            existing security stack.{" "}
            <Strong>The breach had gone undetected internally.</Strong>{" "}
            ISECURION was engaged within 24 hours of the intelligence alert.
          </Para>

          <SubHeading theme={green}>
            Attack Vector &amp; Investigation Approach
          </SubHeading>
          <Para>
            The investigation simultaneously pursued three hypotheses: external
            attacker, misconfigured cloud resource, or insider threat.
          </Para>
          <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-md bg-white sm:grid-cols-3 lg:grid-cols-5">
            {case2Phases.map((p) => (
              <div
                key={p.phase}
                className={`border-[#E5E7EB] px-3 py-3 text-center lg:border-r lg:last:border-r-0 ${
                  p.active ? "bg-[#0A66FF] text-white" : "text-[#111827]"
                }`}
              >
                <p
                  className={`text-[10px] uppercase tracking-[0.08em] ${
                    p.active ? "text-white/85" : "text-[#6B7280]"
                  }`}
                >
                  {p.phase}
                  {p.active && " ✓"}
                </p>
                <p className="mt-1 text-[12px] font-semibold sm:text-[13px]">
                  {p.title}
                </p>
              </div>
            ))}
          </div>
          <Para>
            External perimeter testing found no evidence of successful
            intrusion. Cloud review revealed a misconfigured S3 bucket
            accessible for 18 days, but its data structure did not match the
            dark web dataset. The breakthrough came in Phase 3: database query
            logs enabled fortuitously for performance tuning revealed anomalous
            behaviour from a <Strong>senior data analyst account</Strong>.
          </Para>
          <Timeline items={case2Timeline} dot="border-[#22A06B]" dotFill="bg-[#22A06B]" />

          <SubHeading theme={green}>Evidence &amp; Attribution</SubHeading>
          <IconList
            items={case2Evidence}
            icon="mdi:check-circle"
            iconClass="text-[#22A06B]"
          />

          <SubHeading theme={green}>
            Regulatory Response &amp; Consequences
          </SubHeading>
          <Para>
            RBI notification obligations for NBFCs were triggered immediately.
            UIDAI notification procedures were initiated given Aadhaar-linked
            data involvement. The DPDP Act 2023 breach notification
            requirements applied across the 2.4 million affected customers.
            The RBI issued a formal directive to conduct a comprehensive
            information security audit within 90 days. Civil and criminal
            proceedings against the former analyst were initiated.
          </Para>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {case2Stats.map((s) => (
              <div
                key={s.value}
                className="rounded-md border border-[#141C2B] bg-[#080D18] px-4 py-5 text-center"
              >
                <p className="font-[Montserrat] text-[26px] font-bold text-[#22A06B] sm:text-[30px]">
                  {s.value}
                </p>
                <p className="mt-2 text-[12px] leading-[1.5] text-[#8A93A6]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex gap-2 rounded-md border border-[#BFE3CF] bg-[#D4EDE0] px-4 py-4 text-[14px] leading-[1.65] text-[#1F2937] sm:text-[15px]">
            <Icon icon="mdi:lightbulb" width={18} className="mt-0.5 shrink-0" />
            <p>
              <strong className="font-semibold text-[#111827]">Key Learning:</strong>{" "}
              Security controls designed for a founding team of 30 fail to
              scale as organisations grow to hundreds of employees with access
              to millions of customer records. Privilege creep, unchecked query
              access, and absent DLP enforcement are a data breach waiting to
              happen. ISECURION&apos;s DFIR retainer includes pre-incident
              access control reviews that catch these gaps before they become
              incidents.
            </p>
          </div>
        </CaseCard>
      </Section>

      {/* CASE STUDY 3 */}
      <Section>
        <h3 className="text-[20px] font-semibold text-white sm:text-[22px]">
          Case Study 3: Business Email Compromise at a Delhi NCR Law Firm
        </h3>
        <CaseCard
          theme={orange}
          operation='Operation "Silk Thread" - BEC Financial Fraud & Email Forensics'
          badge="Business Email Compromise"
          badgeIcon="mdi:email-alert"
          info={case3Info}
        >
          <SubHeading theme={orange}>
            The Attack - A Study in Social Engineering Precision
          </SubHeading>
          <Para>
            Business Email Compromise is arguably the most financially
            destructive cyber threat facing Indian professional services firms
            today - and the most misunderstood. It does not require malware or
            sophisticated technical exploitation. It requires{" "}
            <Strong>
              patience, research and the exploitation of human trust.
            </Strong>
          </Para>
          <Para>
            This Delhi NCR corporate law firm was managing a significant M&amp;A
            transaction for a manufacturing client based in another Indian
            city. The transaction involved multiple tranches through escrow
            with frequent email communication across legal teams. Total
            transaction value exceeded ₹85 crore - making it an attractive
            OSINT-identified target.
          </Para>

          <SubHeading theme={orange}>Attack Chain Reconstruction</SubHeading>
          <Timeline items={case3Timeline} dot="border-[#F7861E]" dotFill="bg-[#F7861E]" />

          <SubHeading theme={orange}>
            Digital Forensics Investigation by ISECURION
          </SubHeading>
          <ul className="mt-3 divide-y divide-[#3A4255]">
            {case3Forensics.map((row, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 px-1 py-3 text-[14px] leading-[1.6] text-[#D5DAE3] sm:px-3 sm:text-[15px]"
              >
                <Icon
                  icon={row.icon}
                  width={17}
                  className={`mt-1 shrink-0 ${row.iconClass}`}
                />
                <span>{row.body}</span>
              </li>
            ))}
          </ul>

          <Quote
            text="The most dangerous aspect of this attack was the attacker's patience. Four weeks of silent observation - during which they could have been detected had monitoring been in place - allowed them to impersonate our client so convincingly that even experienced professionals were deceived."
            by="Senior Incident Responder, ISECURION BEC Investigation Lead"
          />

          <SubHeading theme={orange}>
            Preventive Controls Implemented Post-Incident
          </SubHeading>
          <ul className="mt-4 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
            {case3Controls.map((row, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 px-1 text-[14px] leading-[1.6] text-[#C9CED8] sm:px-3 sm:text-[15px]"
              >
                <Icon
                  icon={row.icon}
                  width={16}
                  className={`mt-1 shrink-0 ${row.iconClass}`}
                />
                <span>{row.body}</span>
              </li>
            ))}
          </ul>
        </CaseCard>
      </Section>

      {/* FRAMEWORK */}
      <Section className="mt-10">
        <SectionHeader
          title="The DFIR Framework: How ISECURION's Incident Response Works in Practice"
          titleClassName="max-w-[980px]"
          intro="Across all three case studies, a consistent set of DFIR principles determined the quality of the outcome. ISECURION applies this structured six-phase methodology on every engagement."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {frameworkPhases.map((p, idx) => (
            <div
              key={p.title}
              className="rounded-lg border border-[#1C2537] bg-[#070C17] px-6 py-6"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full text-[16px] font-bold text-white ${p.color}`}
              >
                {idx + 1}
              </span>
              <h3 className="mt-5 !text-[16px] font-semibold text-white">
                {p.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.65] text-[#B5BCCA] sm:text-[14px]">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* SECTORS */}
      <Section className="mt-10">
        <SectionHeader
          title="Sector-Specific DFIR Risks Across India's Major Cities"
          titleClassName="max-w-[800px]"
          intro="Cyber threats in India cluster around sectors and geographies that offer the highest reward-to-effort ratio for threat actors. ISECURION has DFIR experience across all major Indian verticals."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {sectors.map((s) => (
            <div
              key={s.title}
              className="rounded-lg border border-[#1C2537] bg-[#070C17] px-6 py-6"
            >
              <h3 className="flex items-center gap-2 !text-[16px] font-semibold text-white">
                <Icon icon={s.icon} width={22} className={s.iconClass} />
                {s.title}
              </h3>
              <p className="mt-2 text-[13px] font-semibold text-[#D5DAE3] sm:text-[14px]">
                {s.cities}
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.65] text-[#B5BCCA] sm:text-[14px]">
                {s.text}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-[15px] font-semibold text-white">
          ISECURION DFIR Coverage Across India:
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {coverageCities.map((c) => (
            <span
              key={c}
              className="rounded-md bg-[#F3F4F6] px-3.5 py-1.5 text-[12px] font-medium text-[#1F2937] sm:text-[13px]"
            >
              {c}
            </span>
          ))}
        </div>
      </Section>

      {/* LESSONS */}
      <Section className="mt-10">
        <SectionHeader
          title="12 Lessons Every Indian CISO and Business Leader Must Act On"
          titleClassName="max-w-[840px]"
          intro="Synthesising the three case studies and broader DFIR engagement patterns across India, twelve lessons apply with near-universal force."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {lessons.map((l, idx) => (
            <div
              key={l.title}
              className="flex gap-4 rounded-md border border-[#1C2537] bg-[#070C17] px-4 py-5 sm:px-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0A66FF] text-[14px] font-bold text-white">
                {idx + 1}
              </span>
              <div>
                <h3 className="!text-[15px] font-semibold !leading-snug text-white sm:!text-[16px]">
                  {l.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.65] text-[#B5BCCA] sm:text-[14px]">
                  {l.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CHOOSING A PARTNER */}
      <Section className="mt-10">
        <SectionHeader
          title="Choosing the Right DFIR Partner in India"
          titleClassName="max-w-[840px]"
          intro="The DFIR market in India ranges from global firms with local capability to boutique specialists with deep sector expertise. Selecting the right partner before an incident - not during one - is a strategic decision."
        />
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {partnerCriteria.map((c) => (
            <div key={c.title} className="px-2 text-center">
              <Icon icon={c.icon} width={48} className={`mx-auto ${c.iconClass}`} />
              <h3 className="mt-3 !text-[16px] font-semibold text-white">
                {c.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#B5BCCA] sm:text-[14px]">
                {c.text}
              </p>
            </div>
          ))}
        </div>

        <h2 className="mt-24 max-w-[720px] text-white">
          Questions to Ask a Prospective DFIR Partner
        </h2>
        <ul className="mt-8 divide-y divide-[#2A3346]">
          {partnerQuestions.map((q) => (
            <li
              key={q}
              className="flex items-start gap-3 px-2 py-2.5 text-[14px] leading-[1.6] text-[#D5DAE3] sm:px-4 sm:text-[16px]"
            >
              <Icon
                icon="mdi:arrow-right-circle"
                width={18}
                className="mt-0.5 shrink-0 text-[#1D6BF3]"
              />
              {q}
            </li>
          ))}
        </ul>

        <Quote
          text="The worst time to choose a DFIR partner is at 03:00 in the morning when your systems are encrypted and your leadership team is in a panic. The best time is today, before anything has happened - when you can assess the options rationally, negotiate appropriately and build the relationship that will define your response capability."
          by="Incident Response Director, ISECURION"
        />

        <h3 className="mt-8 !text-[16px] font-semibold text-white">
          The Cost Argument for Investment
        </h3>
        <p className="mt-3 max-w-[1170px] text-[14px] leading-[1.7] text-[#E3E8F1] sm:text-[16px]">
          Organisations consistently underestimate the total cost of a cyber
          incident. In the Mumbai logistics case, DFIR fees were approximately
          ₹70 lakhs - less than 8% of the ₹9.2 crore total incident cost. The
          investigation that cost ₹70 lakhs potentially avoided ₹8.5 crore in
          consequential costs from a less disciplined response.
        </p>
      </Section>

      {/* WHY ISECURION */}
      <Section className="mt-16">
        <SectionHeader
          title="Why Choose ISECURION for DFIR in India"
          titleClassName="max-w-[840px]"
        />
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((c) => (
            <div key={c.title} className="px-2 text-center">
              <Icon icon={c.icon} width={52} className={`mx-auto ${c.iconClass}`} />
              <h3 className="mt-3 !text-[16px] font-semibold text-white">
                {c.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#B5BCCA]">
                {c.text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <div className="pt-10">
        <FAQSection
          variant="insight"
          title="Frequently Asked Questions: DFIR & Cyber Incident Response in India"
          faqs={faqs}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="flex gap-2 rounded-md border border-[#3B82F6] bg-[#E8F2FE] px-4 py-4 text-[14px] leading-[1.65] text-[#1F2937] sm:text-[15px]">
          <Icon icon="mdi:chat-processing" width={18} className="mt-0.5 shrink-0" />
          <p>
            <strong className="font-semibold text-[#111827]">
              Have a question not answered here?
            </strong>{" "}
            Contact ISECURION&apos;s DFIR team at{" "}
            <a
              href="mailto:info@isecurion.com"
              className="text-[#1D6BF3] underline"
            >
              info@isecurion.com
            </a>{" "}
            or{" "}
            <Link href={CONTACT_URL} className="text-[#1D6BF3] underline">
              submit an enquiry
            </Link>{" "}
            - we respond to all pre-incident queries within one business day.
          </p>
        </div>
      </div>

      {/* CTA */}
      <section className="mt-16 rounded-t-[40px] bg-[#111827]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="max-w-[920px] text-[24px] font-semibold leading-[1.3] text-white sm:text-[42px]">
            Facing a Cyber Incident Right Now, or Want to Be Ready Before One
            Hits?
          </h2>
          <p className="mt-6 max-w-[1200px] text-[14px] leading-[1.75] text-[#C9CED8] sm:text-[18px]">
            Our DFIR team provides emergency incident response and proactive
            retainer services. Whether you need us at 03:00 today or want to
            build your resilience before an attacker does, we are ready.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={CONTACT_URL}
              className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3.5 text-[14px] font-medium text-white shadow-[0_8px_24px_rgba(50,99,177,0.35)] transition hover:brightness-110 sm:text-[15px]"
            >
              Request Incident Response Consultation
              <Icon icon="mdi:arrow-right" width={16} />
            </Link>
            <Link
              href={VAPT_URL}
              className="inline-flex items-center rounded-md border border-[#3A4255] px-6 py-3.5 text-[14px] font-medium text-white transition hover:border-[#5A6478] sm:text-[15px]"
            >
              Explore VAPT services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Page;
