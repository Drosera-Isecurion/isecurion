import type { Endpoint, PayloadHandler } from 'payload'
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
  vcisoSaasAiStartupsUsa,
  llmAiApplicationPenetrationTesting,
  aiPoweredCyberattacksOnIndianBanks,
  cyberIncidentResponseDigitalForensics,
  artexAiBasedPentestCompanyIndia,
  rbiDigitalBankingChannelsAmendment2026,
} from '@/controller/contact.controller'
import { createRateLimiter, getClientIp } from '@/services/rateLimit'

const checkContactRateLimit = createRateLimiter({ limit: 10, windowMs: 10 * 60 * 1000 })

// Checked before the handler runs, so a blocked caller costs no CAPTCHA call and no email.
function withRateLimit(handler: PayloadHandler): PayloadHandler {
  return async (req) => {
    const rateLimit = checkContactRateLimit(getClientIp(req.headers))

    if (!rateLimit.allowed) {
      const minutes = Math.ceil(rateLimit.retryAfterSeconds / 60)
      return Response.json(
        {
          success: false,
          message: `Too many submissions. Please try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`,
        },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } },
      )
    }

    return handler(req)
  }
}

export const contactEndpoint: Endpoint = {
  path: '/contact',
  method: 'post',
  handler: withRateLimit(submitContactForm),
}

export const breachAttackEndpoint: Endpoint = {
  path: '/breach-attack-simulation',
  method: 'post',
  handler: withRateLimit(breachAttackSimulation),
}

export const redTeamEndpoint: Endpoint = {
  path: '/red-team',
  method: 'post',
  handler: withRateLimit(redTeam),
}

export const aiaugmentedEndpoint: Endpoint = {
  path: '/ai-augmented',
  method: 'post',
  handler: withRateLimit(aiaugmentedRedTeam),
}

export const phishingSimulationEndpoint: Endpoint = {
  path: '/phishing-simulation',
  method: 'post',
  handler: withRateLimit(phishingSimulation),
}

export const dpoEndpoint: Endpoint = {
  path: '/dpo-service',
  method: 'post',
  handler: withRateLimit(dpoServices),
}

export const aadharAduditEndpoint: Endpoint = {
  path: '/aadhar-audit',
  method: 'post',
  handler: withRateLimit(aadharAudit),
}

export const bseNseAuditEndpoint: Endpoint = {
  path: '/bse-nse-audit',
  method: 'post',
  handler: withRateLimit(bseNseAudit),
}

export const ciraAuditEndpoint: Endpoint = {
  path: '/cicra-audit',
  method: 'post',
  handler: withRateLimit(cicraAudit),
}

export const rbiSecurityAuditEndpoint: Endpoint = {
  path: '/rbi-audit',
  method: 'post',
  handler: withRateLimit(rbiSecurityAudit),
}

export const irdaEndpoint: Endpoint = {
  path: '/irda-audit',
  method: 'post',
  handler: withRateLimit(irda),
}

export const dpdpEndpoint: Endpoint = {
  path: '/dpdp',
  method: 'post',
  handler: withRateLimit(dpdp),
}

export const vcisoEndpoint: Endpoint = {
  path: '/vciso',
  method: 'post',
  handler: withRateLimit(vciso),
}

export const iso27001Endpoint: Endpoint = {
  path: '/iso27001',
  method: 'post',
  handler: withRateLimit(iso27001),
}

export const soc2ComplianceEndpoint: Endpoint = {
  path: '/soc-compliance',
  method: 'post',
  handler: withRateLimit(soc2Compliance),
}

export const doraComplianceEndpoint: Endpoint = {
  path: '/dora-compliance',
  method: 'post',
  handler: withRateLimit(doraCompliance),
}
export const marketSocSebiEndpoint: Endpoint = {
  path: '/market-soc-sebi',
  method: 'post',
  handler: withRateLimit(marketScoSebi),
}

// insights

export const mcpEndpoint: Endpoint = {
  path: '/mcp-compliance',
  method: 'post',
  handler: withRateLimit(mcp),
}
export const usaPenetrationTestingEndpoint: Endpoint = {
  path: '/penetration-testing-vapt-services-usa',
  method: 'post',
  handler: withRateLimit(usaPenetrationTesting),
}
export const ukPenetrationTestingEndpoint: Endpoint = {
  path: '/penetration-testing-vapt-services-uk',
  method: 'post',
  handler: withRateLimit(ukPenetrationTesting),
}

export const penetrationTestingVaptServicesAustraliaEndpoint: Endpoint = {
  path: '/penetration-testing-vapt-services-australia',
  method: 'post',
  handler: withRateLimit(penetrationTestingVaptServicesAustralia),
}
export const penetrationTestingVaptServicesGccEndpoint: Endpoint = {
  path: '/penetration-testing-vapt-services-gcc',
  method: 'post',
  handler: withRateLimit(penetrationTestingVaptServicesGcc),
}
export const crestAccrediationPenetrationTestingEndpoint: Endpoint = {
  path: '/crest-accreditation-penetration-testing',
  method: 'post',
  handler: withRateLimit(crestAccrediationPenetrationTesting),
}

export const penetrationTestingVaptServicesSingaporeEndpoint: Endpoint = {
  path: '/penetration-testing-vapt-services-singapore',
  method: 'post',
  handler: withRateLimit(penetrationTestingVaptServicesSingapore),
}
export const masTrmComplianceServicesSingaporeEndpoint: Endpoint = {
  path: '/mas-trm-compliance-service',
  method: 'post',
  handler: withRateLimit(masTrmComplianceServicesSingapore),
}

export const kuwaitVaptServicesEndpoint: Endpoint = {
  path: '/kuwait-vapt-services',
  method: 'post',
  handler: withRateLimit(kuwaitVaptServices),
}
export const saudiarabiaEndpoint: Endpoint = {
  path: '/saudi-arabia-vapt-services',
  method: 'post',
  handler: withRateLimit(saudiVaptServices),
}
export const vcisoServiceEndpoint: Endpoint = {
  path: '/vcisoservices',
  method: 'post',
  handler: withRateLimit(vcisoServices),
}

export const phishingSimulationGuideEndpoint: Endpoint = {
  path: '/phishingsimulation',
  method: 'post',
  handler: withRateLimit(phishingSimulationGuide),
}
export const droseraPhishingEndpoint: Endpoint = {
  path: '/drosera-phishing',
  method: 'post',
  handler: withRateLimit(droseraphishing),
}

export const bestRedteamingEndpoint: Endpoint = {
  path: '/best-ai-red-teaming',
  method: 'post',
  handler: withRateLimit(bestAiRedTeamingServices),
}
export const dataProtectionDpoComplianceMauritiusEndpoint: Endpoint = {
  path: '/data-protection-dpo-compliance',
  method: 'post',
  handler: withRateLimit(dataProtectionDpoComplianceMauritius),
}

export const certInEmpanelementEndpoint: Endpoint = {
  path: '/certin-empanelment',
  method: 'post',
  handler: withRateLimit(certInEmpanelement),
}

export const sebiCscrfAuditEndpoint: Endpoint = {
  path: '/sebi-cscrf-audit-cert-in-empanelled-firm',
  method: 'post',
  handler: withRateLimit(sebiCscrfAudit),
}
export const redTeamAssessmentServicesEndpoint: Endpoint = {
  path: '/red-team-assessment-services',
  method: 'post',
  handler: withRateLimit(redTeamAssessmentServices),
}

export const certInEmpanelmentEndpoint: Endpoint = {
  path: '/cert-in-empanelment',
  method: 'post',
  handler: withRateLimit(certInEmpanelmentService),
}

export const marketSocSebiServicesEndpoint: Endpoint = {
  path: '/market-soc-sebi-services',
  method: 'post',
  handler: withRateLimit(marketSocServices),
}

export const BangaloreVaptServicesEndpoint: Endpoint = {
  path: '/cybersecurity-vapt-services-bangalore',
  method: 'post',
  handler: withRateLimit(bangaloreVaptServices),
}
export const mumbaiVaptServicesEndpoint: Endpoint = {
  path: '/cybersecurity-vapt-services-mumbai',
  method: 'post',
  handler: withRateLimit(mumbaiVaptServices),
}

export const noidaVaptServicesEndpoint: Endpoint = {
  path: '/cybersecurity-vapt-services-noida',
  method: 'post',
  handler: withRateLimit(noidaVaptServices),
}

export const kolkataVaptServicesEndpoint: Endpoint = {
  path: '/cybersecurity-vapt-services-kolkata',
  method: 'post',
  handler: withRateLimit(kolkataVaptServices),
}

export const certInFiuCryptoComplianceEndpoint: Endpoint = {
  path: '/cert-in-fiu-crypto-compliance',
  method: 'post',
  handler: withRateLimit(certInFiuCryptoCompliance),
}

export const owaspGenaiSecurityEndpoint: Endpoint = {
  path: '/owasp-genai-security',
  method: 'post',
  handler: withRateLimit(owaspGenaiSecurity),
}

export const cyberAttackBreachResponseEndpoint: Endpoint = {
  path: '/cyber-attack-breach-response',
  method: 'post',
  handler: withRateLimit(cyberAttackBreachResponse),
}

export const whyMsspImportantEndpoint: Endpoint = {
  path: '/why-mssp-important',
  method: 'post',
  handler: withRateLimit(whyMsspImportant),
}

export const ahmedabadVaptServicesEndpoint: Endpoint = {
  path: '/cybersecurity-vapt-services-ahmedabad',
  method: 'post',
  handler: withRateLimit(ahmedabadVaptServices),
}

export const uaeVaptCyberSecurityComplianceEndpoint: Endpoint = {
  path: '/vapt-cybersecurity-compliance-uae',
  method: 'post',
  handler: withRateLimit(uaeVaptCyberSecurityCompliance),
}

export const qatarVaptServicesEndpoint: Endpoint = {
  path: '/cybersecurity-vapt-services-qatar',
  method: 'post',
  handler: withRateLimit(qatarVaptServices),
}

// services

export const cscrfAauditEndpoint: Endpoint = {
  path: '/cscrf-audit',
  method: 'post',
  handler: withRateLimit(cscrfAudit),
}

export const fiuIndCryptoExchangeAuditEndpoint: Endpoint = {
  path: '/fiu-ind-crypto-exchange',
  method: 'post',
  handler: withRateLimit(fiuIndCryptoExchangeAudit),
}

export const uaeVaspComplianceAdvisoryEndpoint: Endpoint = {
  path: '/uae-vasp-compliance-advisory',
  method: 'post',
  handler: withRateLimit(uaeVaspComplianceAdvisory),
}

export const certIUpiComplianceAuditEndpoint: Endpoint = {
  path: '/cert-in-upi-compliance-audit',
  method: 'post',
  handler: withRateLimit(certinUpiComplianceAudit),
}

export const abdmWasaTestingEndpoint: Endpoint = {
  path: '/abdm-wasa-testing',
  method: 'post',
  handler: withRateLimit(abdmWasaTesting),
}

export const ildcAuditServiceEndpoint: Endpoint = {
  path: '/ildc-audit-services',
  method: 'post',
  handler: withRateLimit(ildcAuditServices),
}

export const iso42001ComplianceEndpoint: Endpoint = {
  path: '/iso-42001-compliance',
  method: 'post',
  handler: withRateLimit(iso42001Compliance),
}

export const aiSecurityServicesEndpoint: Endpoint = {
  path: '/ai-security-services',
  method: 'post',
  handler: withRateLimit(aiSecurityServices),
}

export const devSecopsEndpoint: Endpoint = {
  path: '/devsecops',
  method: 'post',
  handler: withRateLimit(devSecOpsServices),
}

export const incidentResponseEndpoint: Endpoint = {
  path: '/incident-response',
  method: 'post',
  handler: withRateLimit(incidentResponseServices),
}

export const cybersecurityManpowerConsultingEndpoint: Endpoint = {
  path: '/cybersecurity-manpower-consulting',
  method: 'post',
  handler: withRateLimit(CybersecurityManpowerConsulting),
}

export const automotiveCyberSecurityServiceEndpoint: Endpoint = {
  path: '/automotive-cybersecurity-services',
  method: 'post',
  handler: withRateLimit(automotiveCyberSecurityServices),
}

export const ddosEndpoint: Endpoint = {
  path: '/ddos-testing-service',
  method: 'post',
  handler: withRateLimit(ddos),
}

export const aiMcpSecurityServicesEndpoint: Endpoint = {
  path: '/ai-mcp-security-services',
  method: 'post',
  handler: withRateLimit(aiMcpSecurityServices),
}

export const ransomwareIncidentResponseEndpoint: Endpoint = {
  path: '/ransomware-negotiation-services',
  method: 'post',
  handler: withRateLimit(ransomwareIncidentResponse),
}

export const resourceAugmentationEndpoint: Endpoint = {
  path: '/resource-augmentation',
  method: 'post',
  handler: withRateLimit(resourceAugmentation),
}

export const vcisoSaasAiStartupsUsaEndpoint: Endpoint = {
  path: '/vciso-saas-ai-startups-usa',
  method: 'post',
  handler: withRateLimit(vcisoSaasAiStartupsUsa),
}

export const llmAiApplicationPenetrationTestingEndpoint: Endpoint = {
  path: '/llm-ai-application-penetration-testing',
  method: 'post',
  handler: withRateLimit(llmAiApplicationPenetrationTesting),
}

export const aiPoweredCyberattacksOnIndianBanksEndpoint: Endpoint = {
  path: '/ai-powered-cyberattacks-on-indian-banks',
  method: 'post',
  handler: withRateLimit(aiPoweredCyberattacksOnIndianBanks),
}

export const cyberIncidentResponseDigitalForensicsEndpoint: Endpoint = {
  path: '/cyber-incident-response-digital-forensics',
  method: 'post',
  handler: withRateLimit(cyberIncidentResponseDigitalForensics),
}

export const artexAiBasedPentestCompanyIndiaEndpoint: Endpoint = {
  path: '/artex-ai-based-pentest-company-india',
  method: 'post',
  handler: withRateLimit(artexAiBasedPentestCompanyIndia),
}

export const rbiDigitalBankingChannelsAmendment2026Endpoint: Endpoint = {
  path: '/rbi-digital-banking-channels-amendment-2026',
  method: 'post',
  handler: withRateLimit(rbiDigitalBankingChannelsAmendment2026),
}
