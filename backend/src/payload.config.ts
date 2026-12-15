import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { CaseStudies } from './collections/CaseStudies'
import { Blog } from './collections/Blog'
import {
  breachAttackEndpoint,
  contactEndpoint,
  redTeamEndpoint,
  aiaugmentedEndpoint,
  phishingSimulationEndpoint,
  dpoEndpoint,
  dpdpEndpoint,
  aadharAduditEndpoint,
  irdaEndpoint,
  rbiSecurityAuditEndpoint,
  vcisoEndpoint,
  iso27001Endpoint,
  bseNseAuditEndpoint,
  ciraAuditEndpoint,
  soc2ComplianceEndpoint,
  doraComplianceEndpoint,
  mcpEndpoint,
  usaPenetrationTestingEndpoint,
  ukPenetrationTestingEndpoint,
  marketSocSebiEndpoint,
  penetrationTestingVaptServicesAustraliaEndpoint,
  penetrationTestingVaptServicesGccEndpoint,
  crestAccrediationPenetrationTestingEndpoint,
  penetrationTestingVaptServicesSingaporeEndpoint,
  masTrmComplianceServicesSingaporeEndpoint,
  kuwaitVaptServicesEndpoint,
  saudiarabiaEndpoint,
  vcisoServiceEndpoint,
  phishingSimulationGuideEndpoint,
  droseraPhishingEndpoint,
  bestRedteamingEndpoint,
  dataProtectionDpoComplianceMauritiusEndpoint,
  sebiCscrfAuditEndpoint,
  redTeamAssessmentServicesEndpoint,
  certInEmpanelmentEndpoint,
  marketSocSebiServicesEndpoint,
  BangaloreVaptServicesEndpoint,
  whyMsspImportantEndpoint,
  cyberAttackBreachResponseEndpoint,
  owaspGenaiSecurityEndpoint,
  certInFiuCryptoComplianceEndpoint,
  mumbaiVaptServicesEndpoint,
  noidaVaptServicesEndpoint,
  ahmedabadVaptServicesEndpoint,
  kolkataVaptServicesEndpoint,
  uaeVaptCyberSecurityComplianceEndpoint,
  qatarVaptServicesEndpoint,
} from './app/api/contact/contact.endpoint'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, CaseStudies, Blog],
  endpoints: [
    contactEndpoint,
    breachAttackEndpoint,
    redTeamEndpoint,
    aiaugmentedEndpoint,
    phishingSimulationEndpoint,
    dpoEndpoint,
    dpdpEndpoint,
    aadharAduditEndpoint,
    irdaEndpoint,
    rbiSecurityAuditEndpoint,
    vcisoEndpoint,
    iso27001Endpoint,
    bseNseAuditEndpoint,
    ciraAuditEndpoint,
    soc2ComplianceEndpoint,
    doraComplianceEndpoint,
    mcpEndpoint,
    usaPenetrationTestingEndpoint,
    ukPenetrationTestingEndpoint,
    marketSocSebiEndpoint,
    penetrationTestingVaptServicesAustraliaEndpoint,
    penetrationTestingVaptServicesGccEndpoint,
    crestAccrediationPenetrationTestingEndpoint,
    penetrationTestingVaptServicesSingaporeEndpoint,
    masTrmComplianceServicesSingaporeEndpoint,
    kuwaitVaptServicesEndpoint,
    saudiarabiaEndpoint,
    vcisoServiceEndpoint,
    phishingSimulationGuideEndpoint,
    droseraPhishingEndpoint,
    bestRedteamingEndpoint,
    dataProtectionDpoComplianceMauritiusEndpoint,
    sebiCscrfAuditEndpoint,
    redTeamAssessmentServicesEndpoint,
    certInEmpanelmentEndpoint,
    marketSocSebiServicesEndpoint,
    BangaloreVaptServicesEndpoint,
    noidaVaptServicesEndpoint,
    mumbaiVaptServicesEndpoint,
    whyMsspImportantEndpoint,
    cyberAttackBreachResponseEndpoint,
    owaspGenaiSecurityEndpoint,
    certInFiuCryptoComplianceEndpoint,
    ahmedabadVaptServicesEndpoint,
    kolkataVaptServicesEndpoint,
    uaeVaptCyberSecurityComplianceEndpoint,
    qatarVaptServicesEndpoint,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),
  sharp,
  plugins: [],

  cors: ['http://localhost:3000', 'http://localhost:3001'],

  upload: {
    requestSizeLimit: 10 * 1024 * 1024,
    limits: {
      fileSize: 5 * 1024 * 1024,
      fieldSize: 8 * 1024 * 1024,
      files: 3,
      fields: 100,
    },
  },
})
