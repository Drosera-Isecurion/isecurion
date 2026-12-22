"use client";
import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { Turnstile, TurnstileInstance } from "@marsidev/react-turnstile";
import InsightBreadcrumb from "../../../components/ui/InsightBreadcrumb";
import FAQSection from "../../../components/sections/FAQSection";
import { useFormRedirect } from "../../../lib/formRedirect";
import { cyberAttackBreachResponse } from "../../../services/api/contact";

const CONTACT_URL = "/company/contact";
const MSSP_URL = "/services/managed-security-services";

interface EmergencyFormData {
  email: string;
  companyname: string;
  phoneNumber: string;
  situation: string;
  region: string;
  consent: boolean;
}

type Labelled = { label: string; text: string };
type IconItem = { icon: string; title: string; description: string };

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const situationOptions = [
  "Active Ransomware Attack",
  "Data Breach / Exfiltration Suspected",
  "Phishing Attack / Credential Compromise",
  "Malware / Backdoor Discovered",
  "DDoS / Service Disruption",
  "Post-Breach Investigation (DFIR)",
  "Pre-Breach Assessment (VAPT / Red Team)",
  "General Breach Consultation",
];

const guideCovers = [
  "How to recognise the signs of an active or recent cyber attack",
  "The exact steps to take in the first 6 hours, 24 hours, and 72 hours after a breach",
  "Your legal and regulatory notification obligations (CERT-In, RBI, GDPR, DPDP)",
  "How to communicate internally and externally during a breach",
  "Countermeasures to contain and eradicate the threat",
  "Post-breach hardening: VAPT, Red Team, Phishing Simulation, MSSP, and more",
  "How ISECURION's full suite of services supports every phase of recovery",
  "Precautionary measures to prevent the next attack before it happens",
];

const regions = ["India", "UAE", "USA", "UK", "GCC", "Singapore", "Australia"];

const stats = [
  {
    value: "$4.88M",
    label: "Average Cost of a Data Breach in 2026",
    color: "text-[#2F7BF6]",
  },
  {
    value: "200+ Days",
    label: "Average Time to Detect a Breach Without 24/7 Monitoring",
    color: "text-[#D4A12A]",
  },
  {
    value: "6 Hours",
    label: "CERT-In Mandatory Reporting Window After Incident Discovery",
    color: "text-[#3BA36B]",
  },
  {
    value: "73%",
    label: "Businesses Without IR Plans That Fail Within 18 Months",
    color: "text-[#E5484D]",
  },
];

const indicators: IconItem[] = [
  {
    icon: "mdi:lock",
    title: "Ransomware Indicators",
    description:
      "Files suddenly have unknown extensions. Systems display ransom notes. Databases and file shares become inaccessible. Encryption processes consume abnormal CPU resources across multiple endpoints simultaneously.",
  },
  {
    icon: "mdi:arrow-top-right-thick",
    title: "Data Exfiltration Signs",
    description:
      "Unusual outbound traffic spikes - particularly at odd hours. Large volumes of data being transferred to unfamiliar IP addresses or cloud storage services. Sensitive directories being accessed by accounts that normally do not use them.",
  },
  {
    icon: "mdi:account-cancel",
    title: "Account Compromise",
    description:
      "Login attempts from unexpected geolocations. Accounts creating new admin users or changing permissions. Password reset floods. Email forwarding rules added to executive accounts without authorisation.",
  },
  {
    icon: "mdi:bug",
    title: "Malware Presence",
    description:
      "Antivirus flagging files in multiple locations simultaneously. Unknown processes running with elevated privileges. New scheduled tasks or startup entries that your IT team did not create. Unusual registry modifications.",
  },
  {
    icon: "mdi:cloud-off",
    title: "Cloud & SaaS Anomalies",
    description:
      "New OAuth applications granted broad permissions to your Microsoft 365 or Google Workspace. Unusual API calls in your cloud environment. Sudden appearance of new virtual machines or storage buckets being provisioned.",
  },
  {
    icon: "mdi:bullhorn",
    title: "External Notifications",
    description:
      "Customers calling to report phishing emails appearing to come from your domain. Threat intelligence feeds showing your company's credentials on dark web forums. A journalist calling for comment on a data leak.",
  },
];

type Phase = {
  id: string;
  pill: string;
  icon: string;
  title: string;
  header: string;
  accent: string;
  border: string;
  intro: ReactNode;
  actionsTitle: string;
  actions: Labelled[];
  promo?: "dfir" | "ransomware";
};

const phases: Phase[] = [
  {
    id: "phase-1",
    pill: "① Detection & Triage",
    icon: "mdi:alarm",
    title: "PHASE 1 - Detection & Triage (Hour 0 - Hour 2)",
    header: "bg-gradient-to-r from-[#D92D2D] to-[#E5413A]",
    accent: "#D92D2D",
    border: "border-[#D9A3A3]",
    intro: (
      <>
        The first moments after detecting a potential incident are the most
        consequential. The objective in Phase 1 is to{" "}
        <strong className="font-semibold text-white">
          confirm whether an incident has occurred
        </strong>
        , understand its initial scope, and activate your internal incident
        response chain of command.
      </>
    ),
    actionsTitle: "Immediate Actions - First 2 Hours",
    actions: [
      {
        label: "Confirm the incident:",
        text: "Determine whether the alert or anomaly is a false positive or a genuine security event. Do not dismiss unusual activity without investigation.",
      },
      {
        label: "Activate your Incident Response team:",
        text: "Notify your CISO, IT Head, and senior management. If you do not have an internal IR team, contact ISECURION's emergency response line immediately.",
      },
      {
        label: "Document everything from the start:",
        text: "Begin a timestamped incident log. Record every action taken, every system affected, and every person involved. This log will be required for regulatory reporting and potential legal proceedings.",
      },
      {
        label: "Do NOT power off affected systems:",
        text: "Unless directed by a forensic specialist, powering off systems destroys volatile memory (RAM), which may contain encryption keys, attacker credentials, and active process evidence critical to your investigation.",
      },
      {
        label: "Disconnect - do not delete:",
        text: "Isolate affected systems from the network by disconnecting network cables or disabling network interfaces. This contains the spread without destroying evidence.",
      },
      {
        label: "Preserve disk images:",
        text: "If possible, capture forensic images of affected systems before any remediation begins. ISECURION's DFIR team can perform this remotely or on-site.",
      },
      {
        label: "Identify the initial scope:",
        text: "How many systems, users, and data stores appear to be affected? Is this isolated to one department or spread across multiple sites?",
      },
      {
        label: "Escalate to ISECURION:",
        text: "Engage your MSSP or external IR provider immediately. Every hour of delay increases the cost and complexity of containment.",
      },
    ],
  },
  {
    id: "phase-2",
    pill: "② Containment",
    icon: "mdi:shield-alert-outline",
    title: "PHASE 2 - Containment (Hour 2 - Hour 12)",
    header: "bg-gradient-to-r from-[#E4570F] to-[#F2850A]",
    accent: "#EA6A0C",
    border: "border-[#D9B98F]",
    intro:
      "Containment prevents the attacker from moving laterally across your environment, exfiltrating additional data, or causing further damage. This phase requires technical precision - aggressive containment can disrupt business operations, while insufficient containment allows the threat to persist.",
    actionsTitle: "Containment Actions - Hours 2 to 12",
    actions: [
      {
        label: "Network segmentation:",
        text: "Isolate affected network segments using VLANs, firewall rules, or physical disconnection. Block lateral movement paths identified during triage.",
      },
      {
        label: "Credential revocation:",
        text: "Immediately reset credentials for all compromised or suspected accounts. Enforce MFA across all systems if not already in place. Revoke active sessions via your identity provider (Azure AD, Okta, etc.).",
      },
      {
        label: "Block attacker infrastructure:",
        text: "Using IOCs (indicators of compromise) identified during triage, block attacker IP addresses, domains, and file hashes at your firewall, email gateway, and endpoint security platform.",
      },
      {
        label: "Disable remote access:",
        text: "Temporarily disable VPN, RDP, and other remote access methods while the scope is being assessed. Attacker persistence often relies on re-entry via compromised remote access credentials.",
      },
      {
        label: "Preserve backup integrity:",
        text: "Immediately verify that your backup systems are not connected to the compromised environment. Ransomware actors routinely target backups before triggering encryption to eliminate recovery options.",
      },
      {
        label: "Engage cloud providers if applicable:",
        text: "If your cloud environment is affected, contact your cloud provider's security team and review IAM logs, CloudTrail (AWS), Azure Activity Logs, or GCP Audit Logs for unauthorised activity.",
      },
      {
        label: "Engage ISECURION for real-time containment support:",
        text: "ISECURION's incident response team deploys remotely or on-site to provide expert-guided containment, ensuring threat actors are cut off without destroying evidence.",
      },
    ],
  },
  {
    id: "phase-3",
    pill: "③ Investigation & DFIR",
    icon: "mdi:magnify",
    title: "PHASE 3 - Digital Forensics & Investigation (Hour 6 - Hour 72)",
    header: "bg-gradient-to-r from-[#1D5FD6] to-[#1C8BE0]",
    accent: "#1D5FD6",
    border: "border-[#8FB6D9]",
    intro: (
      <>
        The investigation phase determines <em>how</em> the attackers gained
        entry, <em>what</em> they accessed or exfiltrated, <em>how long</em>{" "}
        they were present, and{" "}
        <em>whether any persistence mechanisms remain</em>. This is the core of
        DFIR - Digital Forensics and Incident Response - and requires certified
        forensic specialists using specialised tools.
      </>
    ),
    actionsTitle: "DFIR Investigation Actions",
    actions: [
      {
        label: "Full forensic imaging:",
        text: "Capture disk images, memory dumps, and log artefacts from all affected systems with chain-of-custody documentation for potential legal proceedings.",
      },
      {
        label: "Log analysis:",
        text: "Review SIEM logs, Windows Event Logs, Active Directory audit logs, firewall logs, email gateway logs, and cloud audit trails to reconstruct the attacker's kill chain.",
      },
      {
        label: "Timeline reconstruction:",
        text: "Build a detailed attack timeline showing initial access, lateral movement, privilege escalation, data access, and any exfiltration events.",
      },
      {
        label: "IOC extraction:",
        text: "Extract all indicators of compromise - attacker IPs, domains, file hashes, registry keys, scheduled tasks, and persistence mechanisms - for blocking and threat hunting.",
      },
      {
        label: "Data classification impact assessment:",
        text: "Identify exactly which data assets were accessed or exfiltrated: PII, financial records, IP, employee data, customer records. This determines your regulatory notification obligations.",
      },
      {
        label: "Attacker attribution:",
        text: "Where possible, attribute the attack to a known threat actor group or malware family to inform containment strategy and assess the risk of reinfection.",
      },
      {
        label: "Legal evidence preservation:",
        text: "All forensic artefacts are preserved with documented chain of custody for use in regulatory investigations, insurance claims, and legal proceedings.",
      },
    ],
    promo: "dfir",
  },
  {
    id: "phase-4",
    pill: "④ Eradication & Recovery",
    icon: "mdi:check-decagram-outline",
    title: "PHASE 4 - Eradication & Recovery (Day 2 - Day 14)",
    header: "bg-[#348A3A]",
    accent: "#348A3A",
    border: "border-[#9CC9A0]",
    intro:
      "Eradication removes every trace of the attacker from your environment - malware, backdoors, persistence mechanisms, and compromised credentials. Recovery restores affected systems to a verified clean state and resumes business operations in a controlled, monitored manner.",
    actionsTitle: "Eradication & Recovery Actions",
    actions: [
      {
        label: "Malware and backdoor removal:",
        text: "Using forensic findings, systematically remove all identified malware, backdoors, webshells, remote access tools (RATs), and persistence mechanisms from affected systems.",
      },
      {
        label: "System rebuild from clean baselines:",
        text: "Where full malware removal cannot be confirmed, rebuild affected systems from verified clean images or backups predating the compromise window.",
      },
      {
        label: "Patch exploited vulnerabilities:",
        text: "Apply all security patches for the vulnerabilities exploited during the attack. Conduct an emergency VAPT sweep to identify other unpatched vulnerabilities in the same category.",
      },
      {
        label: "Credential hardening:",
        text: "Force password resets organisation-wide. Implement MFA for all privileged accounts. Review and revoke all service accounts and API keys that may have been compromised.",
      },
      {
        label: "Backup restoration:",
        text: "Restore affected data from verified clean backups. Scan restored data for malware before reintroducing it to production environments.",
      },
      {
        label: "Staged recovery:",
        text: "Reconnect restored systems in monitored, staged batches - not all at once. ISECURION's SOC team actively monitors the recovery environment for signs of reinfection or attacker re-entry.",
      },
      {
        label: "Ransomware negotiation:",
        text: "If ransomware has encrypted critical data and clean backups are unavailable, engage ISECURION's ransomware negotiation specialists to assess decryption options, negotiate with threat actors, and evaluate decryptor reliability before any payment is considered.",
      },
    ],
    promo: "ransomware",
  },
  {
    id: "phase-5",
    pill: "⑤ Post-Incident Review",
    icon: "mdi:clipboard-text-outline",
    title: "PHASE 5 - Post-Incident Review & Hardening (Week 2 - Week 8)",
    header: "bg-gradient-to-r from-[#5B21B6] to-[#6B21A8]",
    accent: "#5B21B6",
    border: "border-[#C9A3D9]",
    intro:
      "The post-incident phase transforms a painful breach experience into a strategic security improvement opportunity. The goal is to understand exactly why existing controls failed and to implement lasting improvements that prevent recurrence.",
    actionsTitle: "Post-Incident Review Actions",
    actions: [
      {
        label: "Root cause analysis report:",
        text: "ISECURION delivers a detailed post-incident report identifying the initial access vector, attacker kill chain, control failures, dwell time, and data impact.",
      },
      {
        label: "Control gap assessment:",
        text: "Map the identified attack path against your existing security controls to identify each gap the attacker exploited - technical, process, and human.",
      },
      {
        label: "Lessons learned workshop:",
        text: "Facilitate a structured debrief with IT, security, legal, compliance, and executive teams to review the response, identify what worked, and prioritise improvements.",
      },
      {
        label: "Security improvement roadmap:",
        text: "Develop a prioritised, time-bound roadmap of remediation actions - from immediate quick wins to medium-term capability improvements and strategic programme changes.",
      },
      {
        label: "Insurance and legal documentation:",
        text: "Provide all documentation required for cyber insurance claims, regulatory investigations, and legal proceedings arising from the incident.",
      },
      {
        label: "Regulatory closure:",
        text: "Support the preparation and submission of all required regulatory notifications and post-breach reports to CERT-In, RBI, SEBI, GDPR supervisory authorities, or other applicable regulators.",
      },
    ],
  },
];

type Obligation = {
  icon: string;
  title: string;
  color: string;
  body: ReactNode;
  items: ReactNode[];
};

const obligations: Obligation[] = [
  {
    icon: "mdi:office-building",
    title: "India - CERT-In Mandatory Reporting (6-Hour Rule)",
    color: "#D92D2D",
    body: (
      <>
        Under the CERT-In Cybersecurity Directions (April 2022), all companies,
        government bodies, and individuals operating in India must report{" "}
        <strong className="font-semibold text-white">
          any cybersecurity incident to CERT-In within 6 hours of noticing it
        </strong>{" "}
        - regardless of whether the incident is confirmed. This is one of the
        most stringent reporting windows globally. Failure to comply attracts
        criminal liability.
      </>
    ),
    items: [
      "Types of incidents covered: data breaches, ransomware, unauthorised access, phishing attacks, malware infections, DDoS attacks, and more",
      <>
        Report via:{" "}
        <strong className="font-semibold text-white">
          incident@cert-in.org.in
        </strong>{" "}
        or the CERT-In portal
      </>,
      "Organisations must also maintain logs for 180 days within India and provide them on demand",
      "ISECURION - as a CERT-In empanelled firm - supports the full reporting process",
    ],
  },
  {
    icon: "mdi:bank",
    title: "India - RBI-Regulated Entities (Banks, NBFCs, Payment Aggregators)",
    color: "#1D5FD6",
    body: "RBI-regulated entities have additional incident reporting obligations under the RBI IT Framework and the RBI Cyber Security Framework. Significant cybersecurity incidents must be reported to RBI within defined timelines, with follow-up reports at regular intervals.",
    items: [
      "Immediate reporting required for incidents affecting customer data, payment systems, or core banking infrastructure",
      "RBI expects evidence of containment measures and remediation plans alongside the incident report",
      "SEBI-regulated entities (brokers, AMCs, depositories) must comply with SEBI CSCRF incident reporting norms",
      "ISECURION assists in preparing RBI- and SEBI-compliant incident reports and remediation documentation",
    ],
  },
  {
    icon: "mdi:web",
    title: "European Union - GDPR (72-Hour Reporting Obligation)",
    color: "#348A3A",
    body: (
      <>
        If your organisation processes personal data of EU residents (even if
        you are based in India), GDPR applies. A personal data breach must be
        reported to the relevant Data Protection Authority within{" "}
        <strong className="font-semibold text-white">72 hours</strong> of
        becoming aware of it. If the breach poses a high risk to individuals,
        those individuals must also be notified without undue delay.
      </>
    ),
    items: [
      "Fines for failure to report: up to €10 million or 2% of global annual turnover, whichever is higher",
      "Fines for serious GDPR violations (inadequate security measures): up to €20 million or 4% of global turnover",
      "Documentation of the breach, its cause, and remediation steps must be retained regardless of whether reporting is required",
    ],
  },
  {
    icon: "mdi:file-document-outline",
    title: "India - Digital Personal Data Protection Act (DPDP) 2023",
    color: "#EA6A0C",
    body: "India's DPDP Act 2023 mandates that Data Fiduciaries must notify the Data Protection Board and affected individuals of any personal data breach in a form and manner to be prescribed. While implementing rules are being finalised, organisations must prepare now for mandatory breach notification obligations and prescribed fines of up to ₹250 crore for non-compliance.",
    items: [
      "Breach notification obligations apply to all organisations processing personal data of Indian residents",
      "Security safeguards required to prevent personal data breaches must be documented and demonstrable",
      "ISECURION's vCISO and MSSP services support DPDP readiness and incident response documentation",
    ],
  },
  {
    icon: "mdi:white-balance-sunny",
    title: "UAE, GCC & Singapore - Regional Reporting Requirements",
    color: "#1D5FD6",
    body: "Organisations operating in the UAE, GCC, and Singapore face their own breach notification obligations under NESA (UAE), SAMA, NCA ECC (Saudi Arabia), and MAS TRM (Singapore). These frameworks require prompt notification of regulators and, in some cases, the public, following a significant cybersecurity incident.",
    items: [
      "UAE: NESA and TDRA-regulated entities must report critical infrastructure incidents immediately",
      "Saudi Arabia: SAMA-regulated financial institutions have mandatory incident reporting under SAMA Cybersecurity Framework",
      "Singapore: MAS-regulated financial institutions must report significant cybersecurity incidents within 1 hour under MAS TRM guidelines",
      "ISECURION's global MSSP and IR teams are familiar with all applicable frameworks across these markets",
    ],
  },
];

const internalComms: Labelled[] = [
  {
    label: "Operate on a need-to-know basis initially:",
    text: "Restrict knowledge of the full incident scope to the Incident Response Team, CISO, CTO, CEO, General Counsel, and CFO. Broad internal announcements before containment can alert an insider threat actor, trigger staff panic, or result in information leaking to the press before you are ready.",
  },
  {
    label: "Use out-of-band communication:",
    text: "If your email or collaboration platforms (Teams, Slack) may be compromised, coordinate incident response using personal mobile numbers and secure out-of-band channels - not the potentially compromised corporate systems.",
  },
  {
    label: "Establish a single source of truth:",
    text: "Designate one person (typically the CISO or Incident Response Lead) to maintain the master incident log and provide status updates to executives. Multiple versions of the incident narrative cause confusion and contradict each other in regulatory reports.",
  },
  {
    label: "Brief the board early:",
    text: "Major incidents require board-level awareness. Brief the board or audit committee within 24 hours of confirming a significant incident - even with limited information. Boards dislike being the last to know.",
  },
  {
    label: "Coordinate with Legal from the start:",
    text: "Engage your General Counsel or external legal team immediately. Legal privilege may protect your investigation findings from regulatory discovery if managed correctly from the outset.",
  },
];

const externalComms: Labelled[] = [
  {
    label: "Notify affected customers promptly:",
    text: "Where personal data has been compromised, affected individuals must be notified as soon as the scope is confirmed. Delay destroys trust and, in many jurisdictions, increases regulatory penalties.",
  },
  {
    label: "Be factual, not speculative:",
    text: "In all external communications, report only what has been confirmed by the DFIR investigation. Speculation about causes, scope, or attacker identity that proves incorrect will be quoted back to you in regulatory proceedings.",
  },
  {
    label: "Designate a single spokesperson:",
    text: "All media enquiries, analyst enquiries, and major customer communications should be directed to a single designated spokesperson - typically the CEO or CISO - who has been briefed by Legal.",
  },
  {
    label: "Prepare a public statement:",
    text: "Work with your communications team and legal counsel to prepare a statement that acknowledges the incident, explains what you know, describes the steps you are taking, and provides a contact for affected individuals. This statement should be reviewed before any individual customer notifications are sent.",
  },
  {
    label: "Avoid minimising language:",
    text: 'Phrases like "we experienced a small security incident" or "no sensitive data was compromised" - if later proven inaccurate - become exhibits in regulatory investigations. Accuracy over minimisation at every stage.',
  },
];

const countermeasures: IconItem[] = [
  {
    icon: "mdi:shield-alert-outline",
    title: "Emergency Firewall Rule Changes & Network ACL Updates",
    description:
      "Block all identified attacker IP addresses, command-and-control (C2) domains, and suspicious external connections at the firewall and network layer. Implement geo-blocking for regions with no legitimate business traffic if attacker infrastructure is concentrated in specific geographies.",
  },
  {
    icon: "mdi:key-variant",
    title: "Privileged Access Management (PAM) Lockdown",
    description:
      "Revoke all privileged credentials across Active Directory, cloud IAM, and application administration panels. Implement just-in-time (JIT) access for privileged accounts and enforce MFA for all administrative access. Review and remove all dormant or orphaned accounts that attackers frequently exploit.",
  },
  {
    icon: "mdi:email-lock-outline",
    title: "Email Security Hardening & Phishing Domain Takedown",
    description:
      "If the attack originated via phishing, harden email security immediately: deploy advanced anti-phishing rules, enable SPF/DKIM/DMARC enforcement, and scan all recent inbound emails for similar phishing patterns. If attackers have registered lookalike domains impersonating your brand, initiate domain takedown procedures through your legal team and abuse reporting channels.",
  },
  {
    icon: "mdi:laptop",
    title: "Endpoint Detection & Response (EDR) Sweep",
    description:
      "Deploy or activate your EDR solution across all endpoints to scan for known malware signatures, behavioural IOCs, and attacker tools. ISECURION deploys enterprise EDR platforms during incident response engagements where clients lack existing coverage - providing immediate visibility into endpoint activity across the entire environment.",
  },
  {
    icon: "mdi:cloud-off-outline",
    title: "Cloud Environment Audit & Misconfiguration Remediation",
    description:
      "Conduct a full audit of your cloud environment IAM permissions, storage bucket configurations, security group rules, and network access control lists. Revoke all OAuth tokens and API keys associated with compromised accounts. Remove any unauthorised cloud resources (VMs, buckets, functions) created by the attacker during their dwell period.",
  },
  {
    icon: "mdi:bandage",
    title: "Emergency Vulnerability Patching",
    description:
      "Apply emergency patches for all vulnerabilities identified as the initial access vector and for any critical vulnerabilities discovered during the DFIR investigation. Prioritise internet-facing systems and any systems processing sensitive data. ISECURION's VAPT team conducts an emergency vulnerability assessment immediately following containment to identify unpatched exposure across the environment.",
  },
  {
    icon: "mdi:incognito",
    title: "Persistence Mechanism Removal",
    description:
      "Systematic identification and removal of all attacker persistence mechanisms: scheduled tasks, startup registry entries, malicious services, webshells on web-facing servers, cron jobs on Linux systems, implants in CI/CD pipelines, and unauthorised cloud resources. Failure to identify and remove all persistence mechanisms is the leading cause of re-infection after incident response.",
  },
  {
    icon: "mdi:eye",
    title: "24/7 Post-Incident Monitoring - MSSP Activation",
    description:
      "Following containment and recovery, the environment must be placed under intensive 24/7 monitoring for a minimum of 30 days to detect any attacker re-entry attempts, residual activity, or new threat actors targeting your now-publicised-as-breached organisation. ISECURION's MSSP service is typically engaged at this stage to provide ongoing protection.",
  },
];

const hardening = [
  {
    title: "Comprehensive VAPT - Full Environment Assessment (Week 2-4)",
    description:
      "Within two weeks of breach containment, commission a comprehensive Vulnerability Assessment and Penetration Test across all in-scope assets: web applications, internal networks, cloud infrastructure, APIs, and mobile applications. The goal is to identify every exploitable vulnerability in your environment - not just the ones the attacker used. ISECURION conducts post-breach VAPT with specific focus on the attack vectors confirmed during the DFIR investigation, as well as lateral movement paths, privilege escalation opportunities, and data exfiltration routes.",
  },
  {
    title:
      "Red Team Assessment - Adversarial Simulation of the Full Attack Chain (Month 2)",
    description:
      "A Red Team Assessment goes beyond vulnerability scanning to simulate a full, realistic attack by a persistent adversary - using the same tactics, techniques, and procedures (TTPs) as the threat actors who breached you. ISECURION's certified red team operates with minimal rules of engagement, testing your detection capabilities, response procedures, and security controls under real-world attack conditions. The result is a definitive understanding of your actual - not assumed - security posture.",
  },
  {
    title:
      "Breach Attack Simulation (BAS) - Continuous Control Validation (Month 2-3)",
    description:
      "Breach Attack Simulation uses automated tools to continuously test whether your security controls - firewalls, EDR, SIEM, email gateways - would successfully detect and block known attack techniques. Unlike a point-in-time penetration test, BAS runs continuously, alerting your security team when a control configuration change reduces your detection capability. ISECURION implements BAS as part of a post-breach programme to ensure controls remain effective as your environment changes.",
  },
  {
    title:
      "Phishing Simulation Programme - Human Layer Defence (Month 1 onwards)",
    description:
      "The majority of breaches begin with a human click on a phishing email. A phishing simulation programme tests your entire workforce's susceptibility to social engineering attacks, identifies high-risk individuals and departments, and provides targeted security awareness training to those who click. ISECURION's phishing simulation programme uses realistic, industry-specific scenarios - including business email compromise (BEC), HR phishing, and IT support pretexting - to provide a genuine measure of human-layer risk.",
  },
  {
    title:
      "24/7 MSSP Engagement - Continuous Monitoring & Threat Detection (Immediate)",
    description:
      "The single most impactful post-breach improvement most organisations can make is activating a 24/7 Managed Security Service Provider. ISECURION's MSSP provides continuous monitoring, AI-driven threat detection, and SLA-backed incident response across your entire environment - ensuring the 200+ day average dwell time is compressed to under 15 minutes for any future intrusion attempts. MSSP also generates the ongoing audit evidence required for ISO 27001, SOC 2, RBI, GDPR, and other compliance frameworks.",
  },
  {
    title:
      "vCISO Engagement - Strategic Security Programme Leadership (Month 1 onwards)",
    description:
      "A post-breach environment requires strategic leadership - someone who can translate DFIR findings, VAPT results, and MSSP recommendations into a coherent, board-approved security improvement programme. ISECURION's virtual CISO (vCISO) service provides an experienced CISO-level professional on a fractional basis, leading your security programme, engaging with your board, and managing vendor relationships - without the cost and time commitment of a full-time CISO hire. This is particularly valuable for organisations that lacked a CISO prior to the breach.",
  },
];

const precautions = [
  {
    title: "Implement and Test an Incident Response Plan Before You Need It",
    body: "The most fundamental precautionary measure is having a documented, tested Incident Response Plan (IRP) before an attack occurs. Most businesses discover during a real incident that their IRP is theoretical - nobody has practised it, the contact lists are out of date, and the escalation paths are unclear. ISECURION helps organisations develop, document, and tabletop-test their IRP so that when an incident occurs, the response is practised and efficient - not improvised under pressure.",
    items: [
      "Document roles and responsibilities for every member of the Incident Response Team",
      "Define escalation thresholds: what constitutes a P1 vs P2 vs P3 incident?",
      "Maintain updated contact lists for all IR team members, external partners, legal counsel, and key regulators",
      "Conduct tabletop exercises at least twice per year to test the plan under simulated incident conditions",
      "Review and update the IRP after every real incident and every major change to the IT environment",
    ],
  },
  {
    title: "Deploy and Maintain a Robust Backup and Recovery Strategy",
    body: "The single most effective technical control against ransomware is a tested, offline backup strategy. Modern ransomware actors specifically search for and delete or encrypt connected backups before triggering encryption. Without offline or immutable backups, your only recovery options are payment, partial recovery from limited sources, or rebuilding from scratch.",
    items: [
      "Follow the 3-2-1-1 rule: 3 copies of data, 2 different media types, 1 offsite copy, 1 offline or immutable copy",
      "Use immutable backup solutions (object lock, WORM storage) that cannot be deleted or modified by ransomware",
      "Test backup restoration quarterly - not just backup creation. A backup you have never restored is a backup you cannot rely on",
      "Maintain segregated backup credentials that are different from production environment credentials",
      "Store backups in geographically separate locations - or air-gapped environments - to survive a full site compromise",
    ],
  },
  {
    title: "Enforce MFA and Privileged Access Management Across All Systems",
    body: "Over 80% of confirmed data breaches in 2026 involve compromised credentials. Multi-Factor Authentication (MFA) is the single most effective identity control available - and yet many organisations still have critical systems, VPNs, and administrative interfaces accessible with a username and password alone. Privileged Access Management (PAM) ensures that even when credentials are compromised, the blast radius is contained.",
    items: [
      "Enforce MFA for all user accounts - not just administrators - including cloud services, email, and VPN",
      "Implement hardware-based MFA (FIDO2/WebAuthn) for privileged and executive accounts where phishing-resistant authentication is critical",
      "Deploy PAM for all administrative access: just-in-time access, session recording, and credential vaulting",
      "Regularly review and remove all dormant accounts, service accounts with excessive permissions, and default credentials",
      "Implement a Zero Trust network architecture that requires re-verification for every access request regardless of network location",
    ],
  },
  {
    title: "Establish a Continuous Vulnerability Management Programme",
    body: "Vulnerabilities are introduced into your environment continuously - through software updates, new systems, configuration changes, and newly published CVEs. A point-in-time annual penetration test is insufficient to maintain a current picture of your vulnerability exposure. A continuous vulnerability management programme keeps your attack surface mapped and prioritised in real time.",
    items: [
      "Deploy an automated vulnerability scanning platform covering all assets - on-premises, cloud, and remote endpoints",
      "Integrate CVSS scoring with your asset risk profile for risk-based prioritisation (not just patching everything equally)",
      "Establish SLAs for patch deployment: critical vulnerabilities patched within 24-48 hours, high within 7 days, medium within 30 days",
      "Commission comprehensive VAPT at least annually and after every major infrastructure change",
      "Use ISECURION's VAPT and Breach Attack Simulation services to provide ongoing, expert-validated assessment beyond what automated tools can detect",
    ],
  },
  {
    title: "Build a Security-Aware Workforce Through Ongoing Training",
    body: "Technology controls alone cannot prevent human error. Security awareness training - done well - measurably reduces phishing susceptibility, social engineering success rates, and accidental data exposure. Effective training is not a once-a-year compliance video; it is an ongoing programme of simulations, micro-training, and culture-building.",
    items: [
      "Run monthly or quarterly phishing simulation campaigns targeting different departments and risk profiles",
      "Deliver targeted security awareness training to employees who click on simulation phishing emails - in context, at the moment they make the mistake",
      "Train employees to recognise and report social engineering attempts: pretexting calls, vishing, USB drops, and in-person tailgating",
      "Conduct specialised training for executives and finance teams on business email compromise (BEC) and CEO fraud",
      "Measure and track phishing click rates over time to demonstrate programme effectiveness to the board",
    ],
  },
  {
    title: "Implement Supply Chain and Third-Party Risk Management",
    body: "Supply chain attacks - where threat actors compromise your trusted vendors to reach you - have become one of the most prolific attack vectors in 2026. Your security posture is only as strong as the weakest link in your vendor ecosystem. Third-party risk management is now a regulatory expectation under GDPR, DORA, RBI, and SEBI CSCRF.",
    items: [
      "Maintain a complete inventory of all third-party vendors with access to your systems, data, or networks",
      "Conduct security assessments of critical third-party vendors annually - including questionnaire reviews, VAPT findings review, and contractual security requirements",
      "Segment third-party access: vendors should only have access to the specific systems and data required for their function - nothing more",
      "Monitor third-party access in real time through your MSSP and SIEM, flagging unusual activity patterns immediately",
      "Include breach notification obligations and right-to-audit clauses in all vendor contracts",
    ],
  },
  {
    title: "Establish a Data Classification and DLP Programme",
    body: "You cannot protect data you haven't mapped and classified. A data classification programme identifies where your most sensitive information resides - PII, financial records, intellectual property, health records - and applies proportionate controls based on sensitivity. Data Loss Prevention (DLP) tools monitor and block unauthorised data transfers, providing an early-warning system for exfiltration attempts.",
    items: [
      "Conduct a full data discovery and classification exercise across all storage systems, cloud environments, and endpoints",
      "Apply access controls proportionate to data sensitivity: least-privilege access for all sensitive data stores",
      "Deploy DLP policies that alert on or block large-volume data transfers to external destinations, personal cloud storage, and removable media",
      "Implement data encryption at rest and in transit for all sensitive data categories",
      "Maintain a data processing register as required under GDPR and DPDP to support breach notification scope determination",
    ],
  },
];

const supportServices: (IconItem & { color: string })[] = [
  {
    icon: "mdi:fire",
    color: "text-[#E5484D]",
    title: "Incident Response & DFIR",
    description:
      "Emergency 24/7 incident response and digital forensics investigation. CERT-In empanelled. Under 4-hour deployment. Full forensic evidence preservation, attacker attribution, regulatory notification support, and remediation guidance.",
  },
  {
    icon: "mdi:lock",
    color: "text-[#D92D2D]",
    title: "Ransomware Negotiation",
    description:
      "Professional ransomware negotiation services when encryption has rendered critical data inaccessible. Decryptor evaluation, threat actor communication management, and strategic guidance to minimise financial and operational impact.",
  },
  {
    icon: "mdi:magnify",
    color: "text-[#2F7BF6]",
    title: "VAPT Services",
    description:
      "Comprehensive vulnerability assessment and penetration testing for networks, web applications, cloud infrastructure, APIs, mobile applications, and OT/ICS environments - including emergency post-breach assessments.",
  },
  {
    icon: "mdi:bullseye",
    color: "text-[#2F7BF6]",
    title: "Red Team Assessment",
    description:
      "Full adversarial simulation by ISECURION's certified red team, testing your detection, response, and security controls under realistic attack conditions - providing an honest assessment of your actual security posture.",
  },
  {
    icon: "mdi:sitemap",
    color: "text-[#2F7BF6]",
    title: "Breach Attack Simulation",
    description:
      "Continuous automated simulation of attack techniques to validate that your security controls are effectively detecting and blocking known threats - providing ongoing control assurance between point-in-time assessments.",
  },
  {
    icon: "mdi:email-open",
    color: "text-[#6D28D9]",
    title: "Phishing Simulation",
    description:
      "Realistic phishing simulation campaigns that measure and train your workforce's susceptibility to email-based social engineering attacks - the most common initial access vector in enterprise breaches.",
  },
  {
    icon: "mdi:access-point",
    color: "text-[#3BA36B]",
    title: "Managed Security Services (MSSP)",
    description:
      "24/7 SOC monitoring, AI-driven threat detection, SIEM management, vulnerability management, and compliance reporting - preventing the next breach through continuous expert oversight of your entire environment.",
  },
  {
    icon: "mdi:account-tie",
    color: "text-[#EA6A0C]",
    title: "vCISO Services",
    description:
      "Virtual CISO engagement providing strategic security leadership, board reporting, policy development, vendor management, and programme oversight - without the cost of a full-time CISO hire.",
  },
];

const whyChoose: IconItem[] = [
  {
    icon: "mdi:check-decagram",
    title: "CERT-In Empanelment",
    description:
      "ISECURION is formally recognised and empanelled by India's national cybersecurity authority - CERT-In. This is the government-backed credential that regulated entities, enterprises, and public sector organisations in India require from their cybersecurity partners. Our empanelment enables us to support CERT-In mandatory incident reporting on your behalf.",
  },
  {
    icon: "mdi:certificate",
    title: "ISO 27001:2022 Certification",
    description:
      "ISECURION's own operations are ISO 27001:2022 certified - meaning our internal processes, data handling, and service delivery meet the most rigorous international information security standard. When you engage ISECURION, you are trusting your most sensitive forensic evidence and breach data to an organisation that has demonstrated security by independent audit.",
  },
  {
    icon: "mdi:account-check",
    title: "Certified Expert Team",
    description:
      "ISECURION's incident response, DFIR, and red team professionals hold the industry's most rigorous certifications: OSCP, CEH, CISSP, CISA, CHFI, and more. Our team has handled incidents across BFSI, healthcare, e-commerce, manufacturing, government, and technology sectors - in India and globally. We have seen nearly every attack technique in the threat landscape.",
  },
  {
    icon: "mdi:clock",
    title: "24/7 Emergency Availability",
    description:
      "Cyber attacks do not respect business hours. ISECURION's emergency incident response line is staffed around the clock, every day of the year. We provide an initial response within 1 hour and emergency on-site or remote deployment within 4 hours - because the first hours of an incident are the most critical, and delayed response compounds damage exponentially.",
  },
  {
    icon: "mdi:web",
    title: "Global Reach - 10+ Countries",
    description:
      "ISECURION delivers incident response and cybersecurity services across India (Bengaluru, Mumbai, Delhi NCR, Hyderabad, Chennai, Pune), UAE, GCC, USA, UK, Singapore, and Australia. Our follow-the-sun SOC model and globally distributed incident response capability means we can respond effectively regardless of your location or your attacker's timezone.",
  },
  {
    icon: "mdi:file-document-check",
    title: "End-to-End Engagement - Not Just Break-Fix",
    description:
      "ISECURION does not simply contain your incident and leave. Our engagement covers the full lifecycle: emergency response, DFIR investigation, regulatory reporting, eradication and recovery, post-breach hardening (VAPT, Red Team, BAS, Phishing Simulation), and ongoing MSSP protection. We are with you from the first emergency call through to a genuinely hardened security posture.",
  },
];

const markets: IconItem[] = [
  {
    icon: "mdi:office-building",
    title: "India - All Major Cities",
    description:
      "Emergency IR, DFIR, VAPT, Red Team, and MSSP across Bengaluru, Mumbai, Delhi NCR, Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, Noida, and Gurugram - with both on-site and remote delivery.",
  },
  {
    icon: "mdi:white-balance-sunny",
    title: "UAE & GCC",
    description:
      "CERT-aware breach response and security services aligned to SAMA, NCA ECC, NESA, and UAE cybersecurity frameworks for enterprises in Dubai, Abu Dhabi, Riyadh, Doha, Bahrain, Kuwait, and Muscat.",
  },
  {
    icon: "mdi:earth",
    title: "USA & UK",
    description:
      "Incident response and security hardening for enterprises in New York, San Francisco, Chicago, London, and Manchester - with compliance support for NIST, SOC 2, GDPR, DORA, and sector-specific frameworks.",
  },
  {
    icon: "mdi:earth",
    title: "Singapore & Australia",
    description:
      "MAS TRM-aligned breach response for Singapore-regulated entities and APRA-aware security services for Australian enterprises in Sydney, Melbourne, Perth, and Brisbane.",
  },
];

const faqs = [
  {
    question:
      "What should my business do in the first hour after discovering a cyber attack?",
    answer:
      "Confirm the incident, activate your incident response team or call ISECURION's emergency line, start a timestamped incident log, and isolate affected systems from the network without powering them off or wiping them. Preserving evidence in the first hour is critical for containment, regulatory reporting and any legal proceedings.",
  },
  {
    question:
      "Do I need to report a data breach to CERT-In in India? What is the timeline?",
    answer:
      "Yes. Under the CERT-In Directions of April 2022, organisations operating in India must report specified cybersecurity incidents, including data breaches, to CERT-In within 6 hours of noticing them. Sector regulators such as RBI and SEBI, and the DPDP Act, can add further obligations. ISECURION, as a CERT-In empanelled firm, supports the full reporting process.",
  },
  {
    question: "Should I pay the ransomware demand?",
    answer:
      "Payment should be a last resort. It does not guarantee a working decryptor or that stolen data will be deleted, it may breach sanctions or other laws, and it can make you a repeat target. First assess clean backups and decryption options with forensic specialists, and involve legal counsel and law enforcement before any payment is considered.",
  },
  {
    question:
      "What is the difference between Incident Response (IR) and Digital Forensics & Incident Response (DFIR)?",
    answer:
      "Incident Response focuses on detecting, containing and recovering from an attack. DFIR adds forensic investigation: evidence collection with chain of custody, log and memory analysis, timeline reconstruction and attribution, to establish exactly how the attacker got in, what they accessed and whether they are still present.",
  },
  {
    question: "How long does a DFIR investigation typically take?",
    answer:
      "Initial findings are usually available within 24 to 72 hours. A full investigation of a contained incident typically takes one to four weeks, depending on the number of systems affected, the volume of logs and evidence, and how long the attacker was present.",
  },
  {
    question: "How does VAPT help prevent future cyber attacks?",
    answer:
      "VAPT identifies exploitable vulnerabilities across your applications, networks, cloud and APIs before attackers do, and prioritises them by risk. After a breach, it confirms that the original entry point is closed and finds other weaknesses an attacker could use to get back in.",
  },
  {
    question:
      "What is a Red Team Assessment and how is it different from VAPT?",
    answer:
      "VAPT aims to find as many vulnerabilities as possible within a defined scope. A Red Team Assessment simulates a real, persistent adversary pursuing specific objectives with minimal rules of engagement, testing not only your technology but also your detection, response and people.",
  },
  {
    question: "Does ISECURION serve companies outside India?",
    answer:
      "Yes. ISECURION provides incident response, DFIR, VAPT, red teaming and MSSP services to enterprises in the UAE, GCC, USA, UK, Singapore and Australia, as well as across India, with both remote and on-site delivery.",
  },
];

/* Outlined squares scattered over the hero, as in the design. */
const heroSquares = [
  "left-[1%] top-[6%]",
  "left-[1%] top-[17%]",
  "left-[8%] top-[17%]",
  "left-[29%] top-[6%]",
  "left-[36%] top-[11%]",
  "left-[43%] top-[6%]",
  "left-[64%] top-[6%]",
  "left-[79%] top-[17%]",
  "left-[93%] top-[11%]",
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

const fieldClassName =
  "h-12 w-full rounded-[10px] border border-[#29292C] bg-[#090708] px-3.5 text-[13px] text-white outline-none placeholder:text-[#858585] focus:border-[#527FC5]";
const errorBorder = "border-[#EF5555] focus:border-[#EF5555]";
const labelClassName =
  "mb-2 block text-[13px] font-medium text-[#FEFEFE] sm:text-[15px]";
const bodyText = "text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]";
const yellowButton =
  "inline-flex items-center gap-1.5 rounded-lg bg-[#FFCC00] px-7 py-3.5 text-[15px] font-semibold text-[#111827] transition hover:brightness-105 sm:text-[18px]";

function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 ${className}`}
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

function CenteredIconCard({
  icon,
  title,
  description,
  iconClass,
}: IconItem & { iconClass: string }) {
  return (
    <div className="flex h-full flex-col items-center rounded-2xl border border-[#1C2537] px-6 pb-10 pt-10 text-center">
      <Icon icon={icon} width={40} className={iconClass} />
      <h3 className="mt-5 text-[22px] font-medium leading-tight text-white sm:text-[28px]">
        {title}
      </h3>
      <p className="mt-3 text-[14px] leading-[1.8] text-[#C1C7D3] sm:text-[17px]">
        {description}
      </p>
    </div>
  );
}

function PhaseCard({ phase }: { phase: Phase }) {
  return (
    <div
      id={phase.id}
      className={`scroll-mt-24 overflow-hidden rounded-xl border ${phase.border}`}
    >
      <div
        className={`flex items-center justify-center gap-2.5 px-4 py-5 text-center text-[16px] font-semibold text-white sm:text-[22px] ${phase.header}`}
      >
        <Icon icon={phase.icon} width={24} className="shrink-0" />
        {phase.title}
      </div>
      <div className="px-5 pb-8 pt-7 sm:px-8">
        <p className="text-[15px] leading-[1.75] text-[#D5DAE3] sm:text-[20px]">
          {phase.intro}
        </p>
        <div
          className="mt-8 rounded-2xl border-l-[6px] px-5 pb-10 pt-6 sm:px-10"
          style={{ borderColor: phase.accent }}
        >
          <p
            className="flex items-center gap-3 text-[20px] font-semibold sm:text-[28px]"
            style={{ color: phase.accent }}
          >
            <Icon
              icon="mdi:format-list-checks"
              width={28}
              className="shrink-0"
            />
            {phase.actionsTitle}
          </p>
          <ul className="mt-3 space-y-3 sm:pl-7">
            {phase.actions.map((a) => (
              <li
                key={a.label}
                className="text-[15px] leading-[1.75] text-[#D5DAE3] sm:text-[20px]"
              >
                <strong className="font-semibold text-[#E5E7EB]">
                  {a.label}
                </strong>{" "}
                {a.text}
              </li>
            ))}
          </ul>
        </div>

        {phase.promo === "dfir" && (
          <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#123E9C] via-[#1450BC] to-[#1563D8] px-6 py-9 sm:px-10">
            <h3 className="text-[20px] font-semibold text-white sm:text-[28px]">
              ISECURION Incident Response &amp; DFIR Services
            </h3>
            <Link
              href="/services/incident-response"
              className={`mt-10 sm:mt-16 ${yellowButton}`}
            >
              View IR &amp; DFIR
              <Icon icon="mdi:arrow-right" width={18} />
            </Link>
          </div>
        )}

        {phase.promo === "ransomware" && (
          <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#B91C1C] to-[#C62828] px-6 py-9 sm:px-10">
            <h3 className="text-[20px] font-semibold text-white sm:text-[28px]">
              ISECURION Ransomware Negotiation Services
            </h3>
            <p className="mt-3 text-[15px] font-semibold leading-[1.7] text-[#F8D7D7] sm:text-[20px]">
              Professional ransomware negotiation, decryptor evaluation, and
              strategic guidance to minimise data loss and financial impact when
              encrypted backups are unavailable.
            </p>
            <Link
              href="/services/ransomware-negotiation-services"
              className={`mt-4 ${yellowButton}`}
            >
              View Ransomware Services
              <Icon icon="mdi:arrow-right" width={18} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function LeftBorderCard({
  color,
  children,
}: {
  color: string;
  children: ReactNode;
}) {
  return (
    <div
      className="rounded-2xl border-l-[4px] bg-[#070C19] px-5 py-8 shadow-[0_0_40px_rgba(30,60,140,0.06)] sm:px-11"
      style={{ borderColor: color }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Page() {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const { success, failure } = useFormRedirect();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmergencyFormData>({ mode: "onChange" });

  const submit = async (data: EmergencyFormData) => {
    setLoading(true);
    try {
      const response = await cyberAttackBreachResponse({
        ...data,
        turnstileToken,
      });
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
    <main className="min-h-screen overflow-hidden bg-[#060D1B] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_45%_25%_at_50%_0%,rgba(150,40,70,0.55)_0%,transparent_100%),radial-gradient(ellipse_at_35%_25%,#1A2560_0%,#0B1328_45%,#070D1C_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#3A4A6E_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(180deg,black_70%,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block"
        >
          {heroSquares.map((pos) => (
            <span
              key={pos}
              className={`absolute h-20 w-20 border border-[#2A3A8C]/60 ${pos}`}
            />
          ))}
        </div>
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[0.8fr_1.1fr] lg:gap-6 lg:px-8 lg:pb-28">
          <div className="col-span-full">
            <InsightBreadcrumb currentPage="Complete Guide: What to Do After a Cyber Attack" />
          </div>

          {/* Left column */}
          <div className="lg:pt-2">
            <h1 className="text-[28px] font-semibold leading-[1.35] text-white sm:text-[38px] lg:text-[42px]">
              Your Business Has Been Breached. The Next 72 Hours Are Critical.
            </h1>
            <div className="mt-8 space-y-7 text-[14px] leading-[1.85] text-[#C9CED8] sm:text-[18px]">
              <p>
                A cyberattack has just hit your organisation. Servers are
                encrypted. Customer data has been exfiltrated. Ransomware
                demands are flashing on every screen. Or perhaps you&apos;ve
                just received a call from a customer saying their data is on the
                dark web - and your IT team has no idea how. In 2026, this is
                not a hypothetical scenario. It is a reality that thousands of
                businesses across India, UAE, USA, UK, Singapore, and Australia
                face every single day.
              </p>
              <p>
                What you do in the first <Strong>6 hours</Strong> after a cyber
                incident determines whether you contain and recover - or whether
                a manageable security event escalates into a catastrophic,
                business-ending breach. This guide gives you the{" "}
                <Strong>complete playbook:</Strong> immediate response steps,
                countermeasures, regulatory obligations, long-term hardening,
                and exactly how ISECURION&apos;s CERT-In empanelled team helps
                businesses navigate every phase.
              </p>
            </div>

            <h2 className="mt-12 !font-[Inter] !text-[17px] !font-semibold !leading-snug text-white sm:!text-[20px]">
              What This Comprehensive Guide Covers:
            </h2>
            <ul className="mt-6 space-y-4">
              {guideCovers.map((c) => (
                <li
                  key={c}
                  className="flex gap-2.5 text-[14px] leading-[1.75] text-[#D5DAE3] sm:text-[17px]"
                >
                  <Icon
                    icon="mdi:check-circle"
                    width={20}
                    className="mt-1 shrink-0 text-[#8BC34A]"
                  />
                  {c}
                </li>
              ))}
            </ul>

            <div className="mt-12 flex flex-wrap items-center gap-x-2.5 gap-y-3">
              <span className="mr-2 text-[14px] font-semibold text-white">
                Relevant for enterprises in:
              </span>
              {regions.map((r) => (
                <span
                  key={r}
                  className="rounded-full bg-[#FDE2E2] px-3.5 py-1.5 text-[13px] font-medium text-[#C62828] sm:text-[14px]"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>

          {/* Emergency form */}
          <div
            id="emergency-form"
            className="h-fit rounded-[23px] border border-white/5 bg-[#202123] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.38)] sm:p-9"
          >
            <h2 className="!font-[Inter] !text-[18px] !font-semibold !leading-snug text-white sm:!text-[22px]">
              Under Attack? Get Emergency IR Support
            </h2>
            <p className="mt-2 text-[14px] text-[#D9D9D9] sm:text-[18px]">
              Talk to our incident response specialists. Available{" "}
              <Strong>24/7/365.</Strong>
            </p>

            <form
              className="mt-8 space-y-6"
              onSubmit={handleSubmit(submit)}
              noValidate
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-8">
                <div>
                  <label htmlFor="work-email" className={labelClassName}>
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
                    className={`${fieldClassName} ${errors.email ? errorBorder : ""}`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="company-name" className={labelClassName}>
                    Company Name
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
                    className={`${fieldClassName} ${errors.companyname ? errorBorder : ""}`}
                  />
                  {errors.companyname && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.companyname.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className={labelClassName}>
                    Phone / WhatsApp number{" "}
                    <span className="text-[#EF5555]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91...."
                    autoComplete="tel"
                    {...register("phoneNumber", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^\+?[0-9\s-]{7,}$/,
                        message: "Enter a valid phone number",
                      },
                    })}
                    className={`${fieldClassName} ${errors.phoneNumber ? errorBorder : ""}`}
                  />
                  {errors.phoneNumber && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.phoneNumber.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="situation" className={labelClassName}>
                    Select your situation{" "}
                    <span className="text-[#EF5555]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="situation"
                      defaultValue=""
                      {...register("situation", {
                        required: "Please select your situation",
                      })}
                      className={`${fieldClassName} appearance-none pr-10 ${errors.situation ? errorBorder : ""}`}
                    >
                      <option value="" disabled>
                        Select your situation*
                      </option>
                      {situationOptions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    <Icon
                      icon="mdi:chevron-down"
                      width={20}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
                    />
                  </div>
                  {errors.situation && (
                    <p className="mt-1 text-[11px] text-[#EF5555]">
                      {errors.situation.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="location"
                  className="mb-1.5 block font-medium text-[12px] text-[#FEFEFE] sm:text-[13px] 2xl:text-[15px]"
                >
                  Your city / office location{" "}
                  <span className="text-[#EF5555]">*</span>
                </label>

                <div className="relative">
                  <select
                    id="location"
                    className={`${fieldClassName} appearance-none pr-10 ${errors.region
                      ? "border border-[#EF5555] focus:border-[#EF5555]"
                      : ""
                      }`}
                    {...register("region", {
                      required: "Your city / office location",
                    })}
                  >
                    <option>Select your country / region</option>
                    <option>India</option>
                    <option>UAE / GCC</option>
                    <option>USA</option>
                    <option>UK</option>
                    <option>Singapore</option>
                    <option>Australia</option>
                    <option>Other</option>
                  </select>

                  <Icon
                    icon="mdi:chevron-down"
                    width={20}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E4EA]"
                  />
                </div>

                {errors.region && (
                  <p className="mt-1 text-[11px] text-[#EF5555]">
                    {errors.region.message}
                  </p>
                )}
              </div>

              <Turnstile
                ref={turnstileRef}
                siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                onSuccess={(token) => setTurnstileToken(token)}
                onExpire={() => setTurnstileToken("")}
                onError={() => setTurnstileToken("")}
              />

              <div>
                <div className="flex items-start gap-3">
                  <input
                    id="consent"
                    type="checkbox"
                    {...register("consent", {
                      required:
                        "Please accept the Terms of Use and Privacy Policy",
                    })}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#4D78C4]"
                  />
                  <label
                    htmlFor="consent"
                    className="text-[11px] leading-[1.9] text-[#C9CED8] sm:text-[12px]"
                  >
                    By clicking submit below, you agree to our Terms of Use and
                    Privacy Policy. Additionally, you consent to allow ISECURION
                    Technology &amp; Consulting Pvt. Ltd. to store and process
                    the personal information submitted above to provide you the
                    content requested.
                  </label>
                </div>
                {errors.consent && (
                  <p className="mt-1 text-[11px] text-[#EF5555]">
                    {errors.consent.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading || !turnstileToken}
                className="flex h-12 w-full items-center justify-center gap-1.5 rounded-[10px] border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(39,84,148,0.25)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:h-[60px] sm:text-[18px]"
              >
                {loading ? "Submitting..." : "Get Emergency IR Support Now"}
                {!loading && <Icon icon="mdi:arrow-right" width={18} />}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="border-y border-[#1C2A44] bg-[#0B1526]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-14">
          {stats.map((s) => (
            <div key={s.value}>
              <p
                className={`font-[Montserrat] text-[28px] font-medium leading-tight sm:text-[44px] ${s.color}`}
              >
                {s.value}
              </p>
              <p className="mt-1 max-w-[220px] text-[12px] leading-[1.6] text-[#B6BDCB] sm:text-[14px]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* RECOGNISE */}
      <Section className="mt-14">
        <SectionHeader
          title="How to Recognise That Your Business Has Been Compromised"
          titleClassName="max-w-[760px]"
          intro="Many cyber attacks are not announced with a ransom note. The earliest signs are subtle - unusual system behaviour, unexpected outages, or anomalies in logs. Knowing what to look for allows your team to activate your response plan before a minor compromise becomes a catastrophic breach."
        />
        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {indicators.map((i) => (
            <CenteredIconCard key={i.title} {...i} iconClass="text-[#D92D2D]" />
          ))}
        </div>
        <div className="mt-14 rounded-lg border-l-4 border-[#C62828] bg-gradient-to-r from-[#FFE4E6] to-[#FFD6DA] px-6 py-6 sm:px-12">
          <p className="flex items-center gap-2 text-[15px] font-semibold text-[#C62828] sm:text-[17px]">
            <Icon icon="mdi:alert-circle" width={20} className="-ml-7" />
            Critical Warning:
          </p>
          <p className="mt-1 text-[13px] leading-[1.75] text-[#3B1F24] sm:text-[16px]">
            If you have detected <em>any</em> of the above indicators, do not
            attempt to self-remediate by wiping or rebuilding systems without
            preserving forensic evidence first. Premature system wipes destroy
            the evidence needed to understand the full scope of the breach,
            identify the attacker&apos;s entry points, and meet regulatory
            investigation requirements.{" "}
            <Link
              href={CONTACT_URL}
              className="font-semibold text-[#C62828] underline underline-offset-2 hover:text-[#991B1B]"
            >
              Contact ISECURION&apos;s DFIR team immediately.
            </Link>
          </p>
        </div>
      </Section>

      {/* PLAYBOOK */}
      <Section className="mt-14">
        <SectionHeader
          title="The Complete Cyber Attack Response Playbook - Phase by Phase"
          titleClassName="max-w-[760px]"
          intro="Effective breach response is not improvised - it follows a disciplined, time-sensitive sequence. ISECURION structures incident response across five phases, each with clear objectives, assigned owners, and measurable outcomes."
        />
        <div className="mt-10 flex flex-wrap gap-3">
          {phases.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="rounded-full bg-[#D92D2D] px-4 py-2 text-[13px] font-medium text-white transition hover:bg-[#B91C1C] sm:text-[14px]"
            >
              {p.pill}
            </a>
          ))}
        </div>
        <div className="mt-24 space-y-6">
          {phases.map((p) => (
            <PhaseCard key={p.id} phase={p} />
          ))}
        </div>
      </Section>

      {/* LEGAL & REGULATORY */}
      <Section className="mt-14">
        <SectionHeader
          title="Your Legal & Regulatory Notification Obligations After a Breach"
          titleClassName="max-w-[740px]"
          intro="Failing to notify the right authorities within the required timeframes can result in regulatory fines that exceed the direct cost of the breach itself. Every business leader needs to understand their notification obligations - and they differ significantly by geography, sector, and the nature of the data involved."
        />
        <div className="mt-20 space-y-7">
          {obligations.map((o) => (
            <LeftBorderCard key={o.title} color={o.color}>
              <h3
                className="flex items-start gap-3 text-[19px] font-semibold leading-snug sm:text-[28px]"
                style={{ color: o.color }}
              >
                <Icon icon={o.icon} width={28} className="mt-1 shrink-0" />
                {o.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.75] text-[#D5DAE3] sm:text-[20px]">
                {o.body}
              </p>
              <ul className="mt-6 space-y-3 sm:pl-7">
                {o.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-[15px] leading-[1.75] text-[#D5DAE3] sm:text-[20px]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </LeftBorderCard>
          ))}
        </div>
      </Section>

      {/* COMMUNICATION */}
      <Section className="mt-14">
        <SectionHeader
          title="How to Communicate During a Cyber Attack - Internally and Externally"
          titleClassName="max-w-[760px]"
          intro="Poorly managed breach communications can amplify reputational damage far beyond the technical impact of the incident. A well-managed response - transparent, timely, and consistent - can preserve customer trust even after a significant breach. Here is how to handle communications at each level."
        />

        <h2 className="mt-24 max-w-[760px] text-white">
          Internal Communication - What Your Team Needs to Know
        </h2>
        <p className={`mt-6 ${bodyText}`}>
          The moment an incident is confirmed, your internal communication
          strategy must activate. Key principles:
        </p>
        <ul
          className={`mt-8 max-w-[1170px] list-disc space-y-8 pl-7 ${bodyText}`}
        >
          {internalComms.map((c) => (
            <li key={c.label}>
              <Strong>{c.label}</Strong> {c.text}
            </li>
          ))}
        </ul>

        <h2 className="mt-24 max-w-[760px] text-white">
          External Communication - Customers, Regulators, and the Public
        </h2>
        <p className={`mt-6 max-w-[1170px] ${bodyText}`}>
          External communications during a breach require care, accuracy, and
          legal review. Missteps - whether underreporting the scope or issuing
          premature all-clear notifications - create compounding legal and
          reputational liability.
        </p>
        <div className={`mt-8 max-w-[1170px] space-y-8 ${bodyText}`}>
          {externalComms.map((c) => (
            <p key={c.label}>
              <Strong>{c.label}</Strong> {c.text}
            </p>
          ))}
        </div>

        <div className="mt-20 rounded-xl border border-[#123044] border-l-4 border-l-[#19D3D3] bg-[#0B1A2A] px-6 py-8">
          <p className="flex items-center gap-2 text-[18px] font-semibold text-[#19D3D3] sm:text-[20px]">
            <Icon icon="mdi:lightbulb" width={22} />
            ISECURION Support
          </p>
          <p className="mt-3 text-[13px] leading-[1.85] text-[#C9CED8] sm:text-[16px]">
            ISECURION&apos;s incident response engagements include regulatory
            notification drafting, evidence-based briefing materials for your
            communications team, and ongoing advisory support to ensure your
            external communications remain consistent with the evolving findings
            of the DFIR investigation. Our vCISO service can also support
            board-level reporting during and after the incident.
          </p>
        </div>
      </Section>

      {/* COUNTERMEASURES */}
      <Section className="mt-14">
        <SectionHeader
          title="Countermeasures - Technical Actions to Contain and Eradicate the Threat"
          titleClassName="max-w-[760px]"
          intro="Beyond the immediate response steps, a comprehensive set of technical countermeasures must be applied to ensure the threat actor has been fully removed and cannot re-enter your environment. These actions are carried out during Phases 2, 3, and 4 of the response lifecycle - and require expert execution to be effective."
        />
        <div className="mt-16 space-y-14 sm:px-6">
          {countermeasures.map((c) => (
            <div key={c.title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D92D2D] text-white">
                <Icon icon={c.icon} width={18} />
              </span>
              <div>
                <h3 className="text-[16px] font-semibold text-white sm:text-[18px]">
                  {c.title}
                </h3>
                <p className="mt-1 text-[14px] leading-[1.75] text-[#C1C7D3] sm:text-[16px]">
                  {c.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* POST-BREACH HARDENING */}
      <Section className="mt-14">
        <SectionHeader
          title="Post-Breach Hardening - How to Make Your Organisation Significantly Harder to Attack"
          titleClassName="max-w-[880px]"
          intro="A breach, as painful as it is, represents the most comprehensive real-world security assessment your organisation will ever undergo. The attacker has shown you exactly where your controls fail. The critical question is whether your organisation uses this knowledge to fundamentally improve its security posture - or simply returns to the same vulnerable state that allowed the breach in the first place."
        />
        <ol className="mt-20 space-y-20 sm:px-6">
          {hardening.map((h, i) => (
            <li key={h.title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1D5FD6] text-[15px] font-semibold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[16px] font-semibold text-white sm:text-[17px]">
                  {h.title}
                </h3>
                <p className="mt-1 max-w-[1080px] text-[14px] leading-[1.75] text-[#C1C7D3] sm:text-[16px]">
                  {h.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-20 rounded-xl bg-gradient-to-br from-[#B91C1C] to-[#C62828] px-6 py-9 sm:px-10">
          <h3 className="text-[20px] font-semibold leading-snug text-white sm:text-[28px]">
            Suffered a Breach? ISECURION Is Available 24/7 for Emergency
            Response
          </h3>
          <p className="mt-3 text-[15px] font-semibold leading-[1.75] text-[#F8D7D7] sm:text-[21px]">
            CERT-In empanelled. ISO 27001:2022 certified. Emergency deployment
            in under 4 hours. Full IR, DFIR, ransomware negotiation, and
            post-breach hardening - across India, UAE, USA, UK, GCC, Singapore,
            and Australia.
          </p>
          <Link
            href="/company/contact"
            className={`mt-4 px-12 ${yellowButton}`}
          >
            Emergency IR Support
            <Icon icon="mdi:arrow-right" width={18} />
          </Link>
        </div>
      </Section>

      {/* PRECAUTIONARY MEASURES */}
      <Section className="mt-14">
        <SectionHeader
          title="Precautionary Measures - Building a Security Programme That Prevents the Next Attack"
          titleClassName="max-w-[880px]"
          intro="The most cost-effective breach response is the breach that never happens. Post-breach hardening addresses the specific vulnerabilities that allowed this attack to succeed. A comprehensive precautionary programme addresses the broader attack surface, ensuring your organisation presents the most difficult possible target to future threat actors."
        />
        <div className="mt-20 space-y-7">
          {precautions.map((p, i) => (
            <LeftBorderCard key={p.title} color="#348A3A">
              <h3 className="flex items-start gap-3 text-[19px] font-semibold leading-snug text-[#3E9A45] sm:text-[28px]">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#348A3A] text-[15px] font-medium text-[#0A0F1C]">
                  {i + 1}
                </span>
                {p.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.75] text-[#D5DAE3] sm:text-[20px]">
                {p.body}
              </p>
              <ul className="mt-5 list-disc space-y-3 pl-6 text-[15px] leading-[1.75] text-[#D5DAE3] sm:text-[20px]">
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </LeftBorderCard>
          ))}
        </div>
      </Section>

      {/* HOW ISECURION SUPPORTS */}
      <Section className="mt-14">
        <SectionHeader
          title="How ISECURION Supports Your Business - Before, During, and After a Cyber Attack"
          titleClassName="max-w-[980px]"
          intro="ISECURION is India's leading CERT-In empanelled and ISO 27001:2022 certified cybersecurity firm, providing a complete suite of services that covers every stage of the cyber attack lifecycle - from proactive threat simulation before an attack, to emergency incident response and forensics during an attack, to post-breach hardening and 24/7 monitoring after."
        />
        <div className="mt-14 flex flex-wrap justify-center gap-7">
          {supportServices.map((s) => (
            <div
              key={s.title}
              className="w-full sm:w-[calc(50%-14px)] lg:w-[calc(33.333%-19px)]"
            >
              <CenteredIconCard {...s} iconClass={s.color} />
            </div>
          ))}
        </div>
      </Section>

      {/* WHY CHOOSE */}
      <Section className="mt-14">
        <SectionHeader
          title="Why Choose ISECURION for Breach Response and Security Hardening?"
          titleClassName="max-w-[900px]"
          intro="When the worst happens, your CERT-In empanelled incident response partner matters more than any other technology investment you have made. ISECURION brings the following to every engagement:"
        />
        <div className="mt-16 grid grid-cols-1 gap-9 md:grid-cols-2">
          {whyChoose.map((w) => (
            <div
              key={w.title}
              className="h-full rounded-xl border border-[#2A3550] bg-[#070C19] px-6 pb-14 pt-8 sm:px-9"
            >
              <h3 className="flex items-start gap-3 text-[20px] font-medium leading-snug text-[#2F7BF6] sm:text-[28px]">
                <Icon icon={w.icon} width={30} className="mt-0.5 shrink-0" />
                {w.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.95] text-[#D5DAE3] sm:text-[20px]">
                {w.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <div className="pb-10">
        <FAQSection
          variant="insight"
          title="Frequently Asked Questions: Cyber Attack & Breach Response"
          faqs={faqs}
        />
      </div>

      {/* MARKETS */}
      <Section className="mt-6">
        <SectionHeader
          title="ISECURION - Serving Enterprises Across India and Globally"
          titleClassName="max-w-[980px]"
          intro="With emergency incident response capability, a follow-the-sun SOC, and globally distributed expert teams, ISECURION delivers world-class breach response and security hardening to enterprises across major global business hubs."
        />
        <div className="mt-16 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {markets.map((m) => (
            <CenteredIconCard key={m.title} {...m} iconClass="text-[#1D6BF3]" />
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="mt-16 rounded-t-[40px] bg-[black]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="max-w-[920px] text-[24px] font-semibold leading-[1.3] text-white sm:text-[42px]">
            Protect Your Business Before - and After - a Cyber Attack
          </h2>
          <p className="mt-6 max-w-[1200px] text-[14px] leading-[1.75] text-[#C9CED8] sm:text-[18px]">
            CERT-In empanelled. ISO 27001:2022 certified. Emergency IR
            deployment in under 4 hours. Full-lifecycle support: Incident
            Response, DFIR, VAPT, Red Team, Phishing Simulation, BAS, MSSP &amp;
            vCISO. Serving India, UAE, USA, UK, GCC, Singapore &amp; Australia.
            Free consultation.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/company/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#E5484D] px-12 py-4 text-[16px] font-semibold text-white transition hover:bg-[#D23C41] sm:text-[20px]"
            >
              Emergency IR Support
              <Icon icon="mdi:arrow-right" width={20} />
            </Link>
            <Link
              href={MSSP_URL}
              className="inline-flex items-center rounded-md border border-[#3A4255] px-8 py-4 text-[14px] font-medium text-white transition hover:border-[#5A6478] sm:text-[15px]"
            >
              Explore MSSP Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Page;
