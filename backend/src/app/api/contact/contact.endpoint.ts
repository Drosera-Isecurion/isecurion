import type { Endpoint } from 'payload'
import {
  submitContactForm,
  breachAttackSimulation,
  redTeam,
  aiaugmentedRedTeam,
  phishingSimulation,
  dpoServices,
  aadharAudit,
  bseNseAudit,
  cicraAudit,
  rbiSecurityAudit,
  irda,
  dpdp,
  vciso,
  iso27001,
  soc2Compliance,
  doraCompliance,
  mcp,
  usaPenetrationTesting,
  ukPenetrationTesting,
  marketScoSebi,
  penetrationTestingVaptServicesAustralia,
  penetrationTestingVaptServicesGcc,
  crestAccrediationPenetrationTesting,
  penetrationTestingVaptServicesSingapore,
  masTrmComplianceServicesSingapore,
  kuwaitVaptServices,
  saudiVaptServices,
  vcisoServices,
  phishingSimulationGuide,
  droseraphishing,
  bestAiRedTeamingServices,
  dataProtectionDpoComplianceMauritius,
  certInEmpanelement,
  sebiCscrfAudit,
  redTeamAssessmentServices,
  certInEmpanelmentService,
  marketSocServices,
  bangaloreVaptServices,
  // mumbaiVaptServices,
  // ahmedabadVaptServices,
  noidaVaptServices,
  kolkataVaptServices,
  whyMsspImportant,
  cyberAttackBreachResponse,
  owaspGenaiSecurity,
  certInFiuCryptoCompliance,
  mumbaiVaptServices,
  ahmedabadVaptServices,
  uaeVaptCyberSecurityCompliance,
  qatarVaptServices,
  cscrfAudit,
  fiuIndCryptoExchangeAudit,
  uaeVaspComplianceAdvisory,
  certinUpiComplianceAudit,
  abdmWasaTesting,
  ildcAuditServices,
  iso42001Compliance,
  aiSecurityServices,
  devSecOpsServices,
  incidentResponseServices,
  CybersecurityManpowerConsulting,
  automotiveCyberSecurityServices,
  ddos,
  aiMcpSecurityServices,
  ransomwareIncidentResponse,
  resourceAugmentation,
} from '@/controller/contact.controller'

export const contactEndpoint: Endpoint = {
  path: '/contact',
  method: 'post',
  handler: submitContactForm,
}

export const breachAttackEndpoint: Endpoint = {
  path: '/breach-attack-simulation',
  method: 'post',
  handler: breachAttackSimulation,
}

export const redTeamEndpoint: Endpoint = {
  path: '/red-team',
  method: 'post',
  handler: redTeam,
}

export const aiaugmentedEndpoint: Endpoint = {
  path: '/ai-augmented',
  method: 'post',
  handler: aiaugmentedRedTeam,
}

export const phishingSimulationEndpoint: Endpoint = {
  path: '/phishing-simulation',
  method: 'post',
  handler: phishingSimulation,
}

export const dpoEndpoint: Endpoint = {
  path: '/dpo-service',
  method: 'post',
  handler: dpoServices,
}

export const aadharAduditEndpoint: Endpoint = {
  path: '/aadhar-audit',
  method: 'post',
  handler: aadharAudit,
}

export const bseNseAuditEndpoint: Endpoint = {
  path: '/bse-nse-audit',
  method: 'post',
  handler: bseNseAudit,
}

export const ciraAuditEndpoint: Endpoint = {
  path: '/cicra-audit',
  method: 'post',
  handler: cicraAudit,
}

export const rbiSecurityAuditEndpoint: Endpoint = {
  path: '/rbi-audit',
  method: 'post',
  handler: rbiSecurityAudit,
}

export const irdaEndpoint: Endpoint = {
  path: '/irda-audit',
  method: 'post',
  handler: irda,
}

export const dpdpEndpoint: Endpoint = {
  path: '/dpdp',
  method: 'post',
  handler: dpdp,
}

export const vcisoEndpoint: Endpoint = {
  path: '/vciso',
  method: 'post',
  handler: vciso,
}

export const iso27001Endpoint: Endpoint = {
  path: '/iso27001',
  method: 'post',
  handler: iso27001,
}

export const soc2ComplianceEndpoint: Endpoint = {
  path: '/soc-compliance',
  method: 'post',
  handler: soc2Compliance,
}

export const doraComplianceEndpoint: Endpoint = {
  path: '/dora-compliance',
  method: 'post',
  handler: doraCompliance,
}
export const marketSocSebiEndpoint: Endpoint = {
  path: '/market-soc-sebi',
  method: 'post',
  handler: marketScoSebi,
}

// insights

export const mcpEndpoint: Endpoint = {
  path: '/mcp-compliance',
  method: 'post',
  handler: mcp,
}
export const usaPenetrationTestingEndpoint: Endpoint = {
  path: '/penetration-testing-vapt-services-usa',
  method: 'post',
  handler: usaPenetrationTesting,
}
export const ukPenetrationTestingEndpoint: Endpoint = {
  path: '/penetration-testing-vapt-services-uk',
  method: 'post',
  handler: ukPenetrationTesting,
}

export const penetrationTestingVaptServicesAustraliaEndpoint: Endpoint = {
  path: '/penetration-testing-vapt-services-australia',
  method: 'post',
  handler: penetrationTestingVaptServicesAustralia,
}
export const penetrationTestingVaptServicesGccEndpoint: Endpoint = {
  path: '/penetration-testing-vapt-services-gcc',
  method: 'post',
  handler: penetrationTestingVaptServicesGcc,
}
export const crestAccrediationPenetrationTestingEndpoint: Endpoint = {
  path: '/crest-accreditation-penetration-testing',
  method: 'post',
  handler: crestAccrediationPenetrationTesting,
}

export const penetrationTestingVaptServicesSingaporeEndpoint: Endpoint = {
  path: '/penetration-testing-vapt-services-singapore',
  method: 'post',
  handler: penetrationTestingVaptServicesSingapore,
}
export const masTrmComplianceServicesSingaporeEndpoint: Endpoint = {
  path: '/mas-trm-compliance-service',
  method: 'post',
  handler: masTrmComplianceServicesSingapore,
}

export const kuwaitVaptServicesEndpoint: Endpoint = {
  path: '/kuwait-vapt-services',
  method: 'post',
  handler: kuwaitVaptServices,
}
export const saudiarabiaEndpoint: Endpoint = {
  path: '/saudi-arabia-vapt-services',
  method: 'post',
  handler: saudiVaptServices,
}
export const vcisoServiceEndpoint: Endpoint = {
  path: '/vcisoservices',
  method: 'post',
  handler: vcisoServices,
}

export const phishingSimulationGuideEndpoint: Endpoint = {
  path: '/phishingsimulation',
  method: 'post',
  handler: phishingSimulationGuide,
}
export const droseraPhishingEndpoint: Endpoint = {
  path: '/drosera-phishing',
  method: 'post',
  handler: droseraphishing,
}

export const bestRedteamingEndpoint: Endpoint = {
  path: '/best-ai-red-teaming',
  method: 'post',
  handler: bestAiRedTeamingServices,
}
export const dataProtectionDpoComplianceMauritiusEndpoint: Endpoint = {
  path: '/data-protection-dpo-compliance',
  method: 'post',
  handler: dataProtectionDpoComplianceMauritius,
}

export const certInEmpanelementEndpoint: Endpoint = {
  path: '/certin-empanelment',
  method: 'post',
  handler: certInEmpanelement,
}

export const sebiCscrfAuditEndpoint: Endpoint = {
  path: '/sebi-cscrf-audit-cert-in-empanelled-firm',
  method: 'post',
  handler: sebiCscrfAudit,
}
export const redTeamAssessmentServicesEndpoint: Endpoint = {
  path: '/red-team-assessment-services',
  method: 'post',
  handler: redTeamAssessmentServices,
}

export const certInEmpanelmentEndpoint: Endpoint = {
  path: '/cert-in-empanelment',
  method: 'post',
  handler: certInEmpanelmentService,
}

export const marketSocSebiServicesEndpoint: Endpoint = {
  path: '/market-soc-sebi-services',
  method: 'post',
  handler: marketSocServices,
}

export const BangaloreVaptServicesEndpoint: Endpoint = {
  path: '/cybersecurity-vapt-services-bangalore',
  method: 'post',
  handler: bangaloreVaptServices,
}
export const mumbaiVaptServicesEndpoint: Endpoint = {
  path: '/cybersecurity-vapt-services-mumbai',
  method: 'post',
  handler: mumbaiVaptServices,
}

export const noidaVaptServicesEndpoint: Endpoint = {
  path: '/cybersecurity-vapt-services-noida',
  method: 'post',
  handler: noidaVaptServices,
}

export const kolkataVaptServicesEndpoint: Endpoint = {
  path: '/cybersecurity-vapt-services-kolkata',
  method: 'post',
  handler: kolkataVaptServices,
}

export const certInFiuCryptoComplianceEndpoint: Endpoint = {
  path: '/cert-in-fiu-crypto-compliance',
  method: 'post',
  handler: certInFiuCryptoCompliance,
}

export const owaspGenaiSecurityEndpoint: Endpoint = {
  path: '/owasp-genai-security',
  method: 'post',
  handler: owaspGenaiSecurity,
}

export const cyberAttackBreachResponseEndpoint: Endpoint = {
  path: '/cyber-attack-breach-response',
  method: 'post',
  handler: cyberAttackBreachResponse,
}

export const whyMsspImportantEndpoint: Endpoint = {
  path: '/why-mssp-important',
  method: 'post',
  handler: whyMsspImportant,
}

export const ahmedabadVaptServicesEndpoint: Endpoint = {
  path: '/cybersecurity-vapt-services-ahmedabad',
  method: 'post',
  handler: ahmedabadVaptServices,
}

export const uaeVaptCyberSecurityComplianceEndpoint: Endpoint = {
  path: '/vapt-cybersecurity-compliance-uae',
  method: 'post',
  handler: uaeVaptCyberSecurityCompliance,
}

export const qatarVaptServicesEndpoint: Endpoint = {
  path: '/cybersecurity-vapt-services-qatar',
  method: 'post',
  handler: qatarVaptServices,
}

// services

export const cscrfAauditEndpoint: Endpoint = {
  path: '/cscrf-audit',
  method: 'post',
  handler: cscrfAudit,
}

export const fiuIndCryptoExchangeAuditEndpoint: Endpoint = {
  path: '/fiu-ind-crypto-exchange',
  method: 'post',
  handler: fiuIndCryptoExchangeAudit,
}

export const uaeVaspComplianceAdvisoryEndpoint: Endpoint = {
  path: '/uae-vasp-compliance-advisory',
  method: 'post',
  handler: uaeVaspComplianceAdvisory,
}

export const certIUpiComplianceAuditEndpoint: Endpoint = {
  path: '/cert-in-upi-compliance-audit',
  method: 'post',
  handler: certinUpiComplianceAudit,
}

export const abdmWasaTestingEndpoint: Endpoint = {
  path: '/abdm-wasa-testing',
  method: 'post',
  handler: abdmWasaTesting,
}

export const ildcAuditServiceEndpoint: Endpoint = {
  path: '/ildc-audit-services',
  method: 'post',
  handler: ildcAuditServices,
}

export const iso42001ComplianceEndpoint: Endpoint = {
  path: '/iso-42001-compliance',
  method: 'post',
  handler: iso42001Compliance,
}

export const aiSecurityServicesEndpoint: Endpoint = {
  path: '/ai-security-services',
  method: 'post',
  handler: aiSecurityServices,
}

export const devSecopsEndpoint: Endpoint = {
  path: '/devsecops',
  method: 'post',
  handler: devSecOpsServices,
}

export const incidentResponseEndpoint: Endpoint = {
  path: '/incident-response',
  method: 'post',
  handler: incidentResponseServices,
}

export const cybersecurityManpowerConsultingEndpoint: Endpoint = {
  path: '/cybersecurity-manpower-consulting',
  method: 'post',
  handler: CybersecurityManpowerConsulting,
}

export const automotiveCyberSecurityServiceEndpoint: Endpoint = {
  path: '/automotive-cybersecurity-services',
  method: 'post',
  handler: automotiveCyberSecurityServices,
}

export const ddosEndpoint: Endpoint = {
  path: '/ddos-testing-service',
  method: 'post',
  handler: ddos,
}

export const aiMcpSecurityServicesEndpoint: Endpoint = {
  path: '/ai-mcp-security-services',
  method: 'post',
  handler: aiMcpSecurityServices,
}

export const ransomwareIncidentResponseEndpoint: Endpoint = {
  path: '/ransomware-negotiation-services',
  method: 'post',
  handler: ransomwareIncidentResponse,
}

export const resourceAugmentationEndpoint: Endpoint = {
  path: '/resource-augmentation',
  method: 'post',
  handler: resourceAugmentation,
}
