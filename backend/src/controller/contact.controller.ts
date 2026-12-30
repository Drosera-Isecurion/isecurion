import { sendContactEmail } from '../services/emailService'
import { verifyTurnstile } from '@/services/verifyTurnstile'
import type { PayloadRequest } from 'payload'

interface ContactFormData {
  fullname: string
  email: string
  phonenumber: string
  company: string
  message: string
  service: string
  turnstileToken: string
  consent: boolean
}

interface BreachAttackSimulation {
  email: string
  companyName: string
  simulation: string
  consent: boolean
  turnstileToken: string
}
interface RedTeam {
  email: string
  companyName: string
  assessment: string
  consent: boolean
  turnstileToken: string
}
interface AiaugmentedRedTeam {
  email: string
  orgname: string
  phonenumber: string
  country: string
  aifootprint: string
  turnstileToken: string
  consent: boolean
}
interface PhishingSimulation {
  fullName: string
  email: string
  companyName: string
  country: string
  service: string[]
  turnstileToken: string
  consent: boolean
}

interface DpoServices {
  fullname: string
  companyname: string
  email: string
  phonenumber: string
  location: string
  engagement: string
  message: string
  turnstileToken: string
  consent: boolean
}

interface AadharAudit {
  email: string
  companyname: string
  entity: string
  turnstileToken: string
  consent: boolean
}

interface Dpdp {
  email: string
  companyname: string
  industry: string
  turnstileToken: string
  consent: boolean
}

interface BseNse {
  email: string
  companyName: string
  organizationtype: string
  turnstileToken: string
}

interface CicraAudit {
  email: string
  companyName: string
  industry: string
  turnstileToken: string
}
interface RbiSecurityAudit {
  email: string
  companyName: string
  organizationtype: string
  turnstileToken: string
  consent: boolean
}
interface IrdaAudit {
  email: string
  companyName: string
  organizationtype: string
  turnstileToken: string
  consent: boolean
}
interface Vciso {
  fullname: string
  companyname: string
  email: string
  phonenumber: string
  location: string
  engagement: string
  message: string
  turnstileToken: string
  consent: boolean
}

interface Iso27001 {
  email: string
  companyname: string
  phonenumber: string
  scope: string
  industry: string
  turnstileToken: string
  consent: boolean
}

interface Soc2 {
  email: string
  companyname: string
  phonenumber: string
  region: string
  target: string
  turnstileToken: string
  consent: boolean
}

interface DoraCompliance {
  email: string
  companyName: string
  turnstileToken: string
  consent: boolean
}

interface Mcp {
  email: string
  companyname: string
  phonenumber: string
  organisation: string
  need: string
  turnstileToken: string
}
interface Usapenetrationtesting {
  email: string
  companyname: string
  phonenumber: string
  need: string
  testingType: string
  targetReportDate?: string
  turnstileToken: string
}
interface Ukpenetrationtesting {
  email: string
  companyname: string
  phonenumber: string
  testing: string
  country?: string
  turnstileToken: string
}

interface MarketScoSebi {
  email: string
  companyName: string
  regulator: string
  complianceObjective: string
  turnstileToken: string
}

interface VaptServicesAustralia {
  email: string
  companyname: string
  phonenumber: string
  testing: string
  need: string
  territory: string
  turnstileToken: string
}
interface VaptServicesGcc {
  workEmail: string
  company: string
  phone: string
  country: string
  sector?: string
  testReason: string
  testingType: string
  turnstileToken: string
}
interface CrestAccrediationPenetrationTesting {
  email: string
  companyname: string
  assementtype: string
  turnstileToken: string
}

interface PenetrationTestingVaptServicesSingapore {
  email: string
  companyname: string
  phonenumber: string
  testingType: string
  country: string
  turnstileToken: string
}

function containsHTML(value: string): boolean {
  return /<[^>]*>/i.test(value)
}
const phonePattern = /^\+?[0-9\s-]{7,15}$/

// main contact form
export async function submitContactForm(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { fullname, email, company, phonenumber, message, service, turnstileToken, consent } =
      body as Record<string, unknown>

    if (
      typeof fullname !== 'string' ||
      typeof email !== 'string' ||
      typeof company !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof message !== 'string' ||
      typeof service !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !fullname.trim() ||
      !email.trim() ||
      !company.trim() ||
      !phonenumber.trim() ||
      !service.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phonenumber.trim())) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    const fields = [fullname, email, company, phonenumber, message, service]

    if (fields.some((field) => containsHTML(field))) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: ContactFormData = {
      fullname: fullname.trim(),
      email: email.trim(),
      phonenumber: phonenumber.trim(),
      company: company.trim(),
      message: message.trim(),
      service: service.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: `New service - ${validatedData.fullname}`,
      fields: {
        Name: validatedData.fullname,
        Email: validatedData.email,
        Company: validatedData.company,
        Service: validatedData.service,
        PhoneNumber: validatedData.phonenumber,
        Message: validatedData.message,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function breachAttackSimulation(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, simulation, turnstileToken, consent } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof simulation !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyName.trim() || !simulation.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyName) || containsHTML(simulation)) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: BreachAttackSimulation = {
      email: email.trim(),
      companyName: companyName.trim(),
      simulation: simulation.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Breach Attack Simulation',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyName,
        SimulationType: validatedData.simulation,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function redTeam(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, assessment, consent, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof assessment !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyName.trim() || !assessment.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyName) || containsHTML(assessment)) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: RedTeam = {
      email: email.trim(),
      companyName: companyName.trim(),
      assessment: assessment.trim(),
      consent,
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Red Team Assessment',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyName,
        AssessmentType: validatedData.assessment,
      },
    })

    return Response.json(
      {
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      {
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function aiaugmentedRedTeam(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, orgname, phonenumber, country, aifootprint, turnstileToken, consent } =
      body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof orgname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof country !== 'string' ||
      typeof aifootprint !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !orgname.trim() ||
      !phonenumber.trim() ||
      !country.trim() ||
      !aifootprint.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phonenumber.trim())) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(orgname) ||
      containsHTML(phonenumber) ||
      containsHTML(country) ||
      containsHTML(aifootprint)
    ) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: AiaugmentedRedTeam = {
      email: email.trim(),
      orgname: orgname.trim(),
      phonenumber: phonenumber.trim(),
      country: country.trim(),
      aifootprint: aifootprint.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'AI Augmented Red Team',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.orgname,
        PhoneNumber: validatedData.phonenumber,
        Country: validatedData.country,
        AIFootprint: validatedData.aifootprint,
      },
    })

    return Response.json(
      {
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('AI Augmented Red Team submission failed:', error)

    return Response.json(
      {
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

// phishing simulation
export async function phishingSimulation(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { fullName, email, companyName, country, service, turnstileToken, consent } =
      body as Record<string, unknown>

    if (
      typeof fullName !== 'string' ||
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof country !== 'string' ||
      !Array.isArray(service) ||
      !service.every((item) => typeof item === 'string') ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !fullName.trim() ||
      !email.trim() ||
      !companyName.trim() ||
      !country.trim() ||
      service.length === 0 ||
      service.some((item) => !item.trim()) ||
      !turnstileToken.trim() ||
      consent !== true
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (
      containsHTML(fullName) ||
      containsHTML(email) ||
      containsHTML(companyName) ||
      containsHTML(country) ||
      service.some((item) => containsHTML(item))
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: PhishingSimulation = {
      fullName: fullName.trim(),
      email: email.trim(),
      companyName: companyName.trim(),
      country: country.trim(),
      service: service.map((item) => item.trim()),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Phishing Simulation',
      fields: {
        'Full Name': validatedData.fullName,
        Email: validatedData.email,
        CompanyName: validatedData.companyName,
        Country: validatedData.country,
        Service: validatedData.service.join(', '),
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

// managed security service
export async function dpoServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const {
      fullname,
      email,
      companyname,
      phonenumber,
      location,
      engagement,
      message,
      turnstileToken,
      consent,
    } = body as Record<string, unknown>

    if (
      typeof fullname !== 'string' ||
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof location !== 'string' ||
      typeof engagement !== 'string' ||
      typeof message !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !fullname.trim() ||
      !email.trim() ||
      !companyname.trim() ||
      !phonenumber.trim() ||
      !location.trim() ||
      !engagement.trim() ||
      !message.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phonenumber.trim())) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    if (
      containsHTML(fullname) ||
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phonenumber) ||
      containsHTML(location) ||
      containsHTML(engagement) ||
      containsHTML(message)
    ) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: DpoServices = {
      fullname: fullname.trim(),
      companyname: companyname.trim(),
      email: email.trim(),
      phonenumber: phonenumber.trim(),
      location: location.trim(),
      engagement: engagement.trim(),
      message: message.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'DPO Services',
      fields: {
        Fullname: validatedData.fullname,
        Email: validatedData.email,
        CompanyName: validatedData.companyname,
        PhoneNumber: validatedData.phonenumber,
        Location: validatedData.location,
        Engagement: validatedData.engagement,
        Message: validatedData.message,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('DPO Services submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

// this is for dpdp
export async function dpdp(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, industry, turnstileToken, consent } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof industry !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyname.trim() || !industry.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyname) || containsHTML(industry)) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: Dpdp = {
      email: email.trim(),
      companyname: companyname.trim(),
      industry: industry.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'DPDP Service',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyname,
        'Industry / Sector': validatedData.industry,
      },
    })

    return Response.json(
      {
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body.' }, { status: 400 })
    }
    return Response.json(
      {
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function aadharAudit(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, entity, turnstileToken, consent } = body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof entity !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !entity.trim() ||
      !turnstileToken.trim() ||
      consent !== true
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyname) || containsHTML(entity)) {
      return Response.json({ message: 'HTML tags are not allowed' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: AadharAudit = {
      email: email.trim(),
      companyname: companyname.trim(),
      entity: entity.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Aadhar Audit',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyname,
        EntityType: validatedData.entity,
      },
    })

    return Response.json(
      {
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function bseNseAudit(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object') {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, organizationtype, turnstileToken } = body as Record<string, unknown>

    if (!email || !organizationtype) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof organizationtype !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (email && !emailPattern.test(email)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken || !turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken)

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: BseNse = { email, companyName, organizationtype, turnstileToken }

    await sendContactEmail({
      email: validatedData.email,
      subject: `Bse Nse Audit Services`,
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyName,
        OrganizationType: validatedData.organizationtype,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function cicraAudit(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object') {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, industry, turnstileToken } = body as Record<string, unknown>

    if (!email || !industry || !turnstileToken) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof industry !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (email && !emailPattern.test(email)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken || !turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken)

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: CicraAudit = { email, companyName, industry, turnstileToken }

    await sendContactEmail({
      email: validatedData.email,
      subject: `Cicra Audit Services`,
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyName,
        'Industry Sector': validatedData.industry,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function rbiSecurityAudit(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, organizationtype, turnstileToken, consent } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof organizationtype !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyName.trim() ||
      !organizationtype.trim() ||
      !turnstileToken.trim() ||
      consent !== true
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyName) || containsHTML(organizationtype)) {
      return Response.json({ message: 'HTML tags are not allowed' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: RbiSecurityAudit = {
      email: email.trim(),
      companyName: companyName.trim(),
      organizationtype: organizationtype.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'RBI Security Audit',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyName,
        OrganizationType: validatedData.organizationtype,
      },
    })

    return Response.json(
      {
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function irda(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, organizationtype, turnstileToken, consent } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof organizationtype !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyName.trim() ||
      !organizationtype.trim() ||
      !turnstileToken.trim() ||
      consent !== true
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyName) || containsHTML(organizationtype)) {
      return Response.json({ message: 'HTML tags are not allowed' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: IrdaAudit = {
      email: email.trim(),
      companyName: companyName.trim(),
      organizationtype: organizationtype.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'IRDA Audit',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyName,
        OrganizationType: validatedData.organizationtype,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body.' }, { status: 400 })
    }
    return Response.json(
      {
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function vciso(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const {
      fullname,
      email,
      companyname,
      phonenumber,
      location,
      engagement,
      message,
      turnstileToken,
      consent,
    } = body as Record<string, unknown>

    if (
      typeof fullname !== 'string' ||
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof location !== 'string' ||
      typeof engagement !== 'string' ||
      typeof message !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !fullname.trim() ||
      !email.trim() ||
      !companyname.trim() ||
      !phonenumber.trim() ||
      !location.trim() ||
      !engagement.trim() ||
      !message.trim() ||
      !turnstileToken.trim() ||
      consent !== true
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phonenumber.trim())) {
      return Response.json({ message: 'Invalid phone number' }, { status: 400 })
    }

    if (
      containsHTML(fullname) ||
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phonenumber) ||
      containsHTML(location) ||
      containsHTML(engagement) ||
      containsHTML(message)
    ) {
      return Response.json({ message: 'HTML tags are not allowed' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: Vciso = {
      fullname: fullname.trim(),
      email: email.trim(),
      companyname: companyname.trim(),
      phonenumber: phonenumber.trim(),
      location: location.trim(),
      engagement: engagement.trim(),
      message: message.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Vciso service',
      fields: {
        FullName: validatedData.fullname,
        Email: validatedData.email,
        CompanyName: validatedData.companyname,
        PhoneNumber: validatedData.phonenumber,
        EngagementType: validatedData.engagement,
        location: validatedData.location,
        message: validatedData.message,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function iso27001(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phonenumber, scope, industry, turnstileToken, consent } =
      body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof scope !== 'string' ||
      typeof industry !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phonenumber.trim() ||
      !scope.trim() ||
      !industry.trim() ||
      !turnstileToken.trim() ||
      consent !== true
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phonenumber.trim())) {
      return Response.json({ message: 'Invalid phone number' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phonenumber) ||
      containsHTML(scope) ||
      containsHTML(industry)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: Iso27001 = {
      email: email.trim(),
      companyname: companyname.trim(),
      phonenumber: phonenumber.trim(),
      scope: scope.trim(),
      industry: industry.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'ISO 27001 service',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyname,
        PhoneNumber: validatedData.phonenumber,
        Industry: validatedData.industry,
        Scope: validatedData.scope,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function soc2Compliance(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phonenumber, region, target, turnstileToken, consent } =
      body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof region !== 'string' ||
      typeof target !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phonenumber.trim() ||
      !region.trim() ||
      !target.trim() ||
      !turnstileToken.trim() ||
      consent !== true
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phonenumber.trim())) {
      return Response.json({ message: 'Invalid phone number' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phonenumber) ||
      containsHTML(region) ||
      containsHTML(target)
    ) {
      return Response.json({ message: 'HTML tags are not allowed' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: Soc2 = {
      email: email.trim(),
      companyname: companyname.trim(),
      phonenumber: phonenumber.trim(),
      region: region.trim(),
      target: target.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'SOC 2 Compliance',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyname,
        PhoneNumber: validatedData.phonenumber,
        Region: validatedData.region,
        Target: validatedData.target,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function doraCompliance(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, turnstileToken, consent } = body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyName.trim() || !turnstileToken.trim() || consent !== true) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400 },
      )
    }

    if (containsHTML(email) || containsHTML(companyName)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: DoraCompliance = {
      email: email.trim(),
      companyName: companyName.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'DORA Compliance',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyName,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('DORA compliance form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}
export async function marketScoSebi(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object') {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, regulator, complianceObjective, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (!email) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof regulator !== 'string' ||
      typeof complianceObjective !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (email && !emailPattern.test(email)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken || !turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken)

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: MarketScoSebi = {
      email,
      companyName,
      regulator,
      complianceObjective,
      turnstileToken,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: `SEBI MARKET SOC COMPLIANCE`,
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyName,
        'Regulator / Market Segment': validatedData.regulator,
        ComplianceObjective: validatedData.complianceObjective,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

// insights controllers

export async function mcp(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object') {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phonenumber, organisation, need, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (!email || !phonenumber || !organisation || !need) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof organisation !== 'string' ||
      typeof need !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (email && !emailPattern.test(email)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken || !turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken)

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: Mcp = {
      email,
      companyname,
      phonenumber,
      organisation,
      need,
      turnstileToken,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: `Mcp Server Penetration Testing India`,
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        PhoneNumber: validatedData.phonenumber,
        Organisation: validatedData.organisation,
        Need: validatedData.need,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function usaPenetrationTesting(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object') {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phonenumber, need, testingType, targetReportDate, turnstileToken } =
      body as Record<string, unknown>

    if (!email || !phonenumber || !need || !testingType) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof need !== 'string' ||
      typeof testingType !== 'string' ||
      (targetReportDate !== undefined && typeof targetReportDate !== 'string') ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken)

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: Usapenetrationtesting = {
      email,
      companyname,
      phonenumber,
      need,
      testingType,
      targetReportDate,
      turnstileToken,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Penetration Testing Vapt Services Usa',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        PhoneNumber: validatedData.phonenumber,
        'Reason for Testing': validatedData.need,
        'Testing Type': validatedData.testingType,
        'Target Report Date': validatedData.targetReportDate || 'Not provided',
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function ukPenetrationTesting(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object') {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phonenumber, testing, country, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (!email || !phonenumber || !testing) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof testing !== 'string' ||
      typeof country !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken)

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: Ukpenetrationtesting = {
      email,
      companyname,
      phonenumber,
      testing,
      country,
      turnstileToken,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Penetration Testing Vapt services uk',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        PhoneNumber: validatedData.phonenumber,
        'Type of Testing': validatedData.testing,
        Country: validatedData.country || 'Not provided',
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function penetrationTestingVaptServicesAustralia(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object') {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phonenumber, testing, need, territory, turnstileToken } =
      body as Record<string, unknown>

    if (!email || !phonenumber || !phonenumber || !testing || !testing || !need) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof testing !== 'string' ||
      typeof need !== 'string' ||
      typeof territory !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken)

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: VaptServicesAustralia = {
      email,
      companyname,
      phonenumber,
      testing,
      need,
      territory,
      turnstileToken,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Penetration Testing VAPT Services Australia',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        PhoneNumber: validatedData.phonenumber,
        'Type of Testing': validatedData.testing,
        'Test Reason': validatedData.need,
        Territory: validatedData.territory,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function penetrationTestingVaptServicesGcc(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object') {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { workEmail, company, phone, country, sector, testReason, testingType, turnstileToken } =
      body as Record<string, unknown>

    if (
      !workEmail ||
      !company ||
      !phone ||
      !country ||
      !testReason ||
      !testingType ||
      !turnstileToken
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    // Type validation
    if (
      typeof workEmail !== 'string' ||
      typeof company !== 'string' ||
      typeof phone !== 'string' ||
      typeof country !== 'string' ||
      typeof testReason !== 'string' ||
      typeof testingType !== 'string' ||
      typeof turnstileToken !== 'string' ||
      (sector !== undefined && typeof sector !== 'string')
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(workEmail)) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken)

    if (!isVerified) {
      return Response.json(
        {
          success: false,
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: VaptServicesGcc = {
      workEmail,
      company,
      phone,
      country,
      sector,
      testReason,
      testingType,
      turnstileToken,
    }

    await sendContactEmail({
      email: validatedData.workEmail,
      subject: 'Penetration Testing VAPT Services Gcc',
      fields: {
        Email: validatedData.workEmail,
        Company: validatedData.company,
        PhoneNumber: validatedData.phone,
        Country: validatedData.country,
        Sector: validatedData.sector || 'Not specified',
        'Test Reason': validatedData.testReason,
        'Type of Testing': validatedData.testingType,
      },
    })

    return Response.json(
      {
        success: true,
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    console.error('Contact form submission failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function crestAccrediationPenetrationTesting(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, assementtype, turnstileToken } = body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof assementtype !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyname.trim() || !assementtype.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    if (email.length > 254 || companyname.length > 100 || assementtype.length > 200) {
      return Response.json({ message: 'Input exceeds allowed length' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken)

    if (!isVerified) {
      return Response.json(
        {
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: CrestAccrediationPenetrationTesting = {
      email: email.trim(),
      companyname: companyname.trim(),
      assementtype: assementtype.trim(),
      turnstileToken,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'CREST Accreditation Penetration Testing',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        'Assessment Type': validatedData.assementtype,
      },
    })

    return Response.json(
      {
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }
    return Response.json(
      {
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

export async function penetrationTestingVaptServicesSingapore(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phonenumber, testingType, country, turnstileToken } =
      body as Record<string, unknown>

    if (!email || !companyname || !phonenumber || !testingType) {
      return Response.json(
        { message: 'Email, company name, phone number and testing type are required' },
        { status: 400 },
      )
    }
    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof country !== 'string' ||
      typeof testingType !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }
    if (!/^\d+$/.test(phonenumber.trim())) {
      return Response.json({ message: 'Only numbers are allowed in phone number' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken)

    if (!isVerified) {
      return Response.json(
        {
          message: 'CAPTCHA verification failed. Please try again.',
        },
        { status: 400 },
      )
    }

    const validatedData: PenetrationTestingVaptServicesSingapore = {
      email: email.trim(),
      companyname: companyname.trim(),
      phonenumber: phonenumber.trim(),
      testingType: testingType.trim(),
      country: country.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Penetration Testing VAPT Services Singapore',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        Country: validatedData.country,
        PhoneNumber: validatedData.phonenumber,
        'Type of Testing': validatedData.testingType,
      },
    })

    return Response.json(
      {
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }
    return Response.json(
      {
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

interface MasTrmCompliance {
  email: string
  companyname?: string
  phonenumber: string
  need: string
  institutiontype: string
  turnstileToken: string
}

export async function masTrmComplianceServicesSingapore(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phonenumber, need, institutiontype, turnstileToken } =
      body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof need !== 'string' ||
      typeof institutiontype !== 'string' ||
      typeof turnstileToken !== 'string' ||
      (companyname !== undefined && typeof companyname !== 'string')
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !phonenumber.trim() ||
      !need.trim() ||
      !institutiontype.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }
    if (
      containsHTML(email) ||
      containsHTML(companyname || '') ||
      containsHTML(phonenumber) ||
      containsHTML(need) ||
      containsHTML(institutiontype)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (!/^\d+$/.test(phonenumber.trim())) {
      return Response.json({ message: 'Only numbers are allowed in phone number' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: MasTrmCompliance = {
      email: email.trim(),
      companyname: typeof companyname === 'string' ? companyname.trim() : undefined,
      phonenumber: phonenumber.trim(),
      need: need.trim(),
      institutiontype: institutiontype.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'MAS TRM Compliance Services Singapore',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname || 'Not provided',
        PhoneNumber: validatedData.phonenumber,
        'Type of Need': validatedData.need,
        'Institution Type': validatedData.institutiontype,
      },
    })

    return Response.json(
      {
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      {
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}

interface KuwaitVaptServices {
  email: string
  companyname: string
  phonenumber: string
  need: string
  location: string
}
export async function kuwaitVaptServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phonenumber, need, location, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof need !== 'string' ||
      typeof location !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phonenumber.trim() ||
      !need.trim() ||
      !location.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phonenumber) ||
      containsHTML(need) ||
      containsHTML(location)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (!/^\d+$/.test(phonenumber.trim())) {
      return Response.json({ message: 'Only numbers are allowed in phone number' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: KuwaitVaptServices = {
      email: email.trim(),
      companyname: companyname.trim(),
      phonenumber: phonenumber.trim(),
      need: need.trim(),
      location: location.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'VAPT Services Kuwait',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        PhoneNumber: validatedData.phonenumber,
        'Type of Need': validatedData.need,
        Location: validatedData.location,
      },
    })

    return Response.json(
      {
        message: 'Your message has been sent successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      {
        message: 'Unable to send your message. Please try again later.',
      },
      { status: 500 },
    )
  }
}
interface SaudiFormData {
  email: string
  companyname: string
  phonenumber: string
  need: string
  location: string
}

export async function saudiVaptServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phonenumber, need, location, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof need !== 'string' ||
      typeof location !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phonenumber.trim() ||
      !need.trim() ||
      !location.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phonenumber) ||
      containsHTML(need) ||
      containsHTML(location)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (!/^\d+$/.test(phonenumber.trim())) {
      return Response.json({ message: 'Only numbers are allowed in phone number' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: SaudiFormData = {
      email: email.trim(),
      companyname: companyname.trim(),
      phonenumber: phonenumber.trim(),
      need: need.trim(),
      location: location.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'VAPT Services Saudi Arabia',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        PhoneNumber: validatedData.phonenumber,
        'Type of Need': validatedData.need,
        Location: validatedData.location,
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}
interface VcisoFormData {
  email: string
  companyname: string
  phonenumber: string
  location: string
  need: string
}

export async function vcisoServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phonenumber, location, need, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof location !== 'string' ||
      typeof need !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phonenumber.trim() ||
      !location.trim() ||
      !need.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phonenumber) ||
      containsHTML(location) ||
      containsHTML(need)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (!/^\d+$/.test(phonenumber.trim())) {
      return Response.json({ message: 'Only numbers are allowed in phone number' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: VcisoFormData = {
      email: email.trim(),
      companyname: companyname.trim(),
      phonenumber: phonenumber.trim(),
      location: location.trim(),
      need: need.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Vciso Cybersecurity Services Usa',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        PhoneNumber: validatedData.phonenumber,
        Location: validatedData.location,
        'Type of Need': validatedData.need,
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

interface PhishingSimulationGuide {
  email: string
  companyname?: string
  need: string
  country?: string
  turnstileToken: string
}

export async function phishingSimulationGuide(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, need, country, turnstileToken } = body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof need !== 'string' ||
      typeof turnstileToken !== 'string' ||
      (companyname !== undefined && typeof companyname !== 'string') ||
      (country !== undefined && typeof country !== 'string')
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !need.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(need) ||
      containsHTML(companyname || '') ||
      containsHTML(country || '')
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: PhishingSimulationGuide = {
      email: email.trim(),
      companyname: typeof companyname === 'string' ? companyname.trim() : undefined,
      need: need.trim(),
      country: typeof country === 'string' ? country.trim() : undefined,
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Phishing Simulation Services',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname || 'Not provided',
        'Type of Need': validatedData.need,
        Country: validatedData.country || 'Not provided',
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

interface Drosera {
  email: string
  companyname: string
  need: string
  country?: string
  turnstileToken: string
}

export async function droseraphishing(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, need, country, turnstileToken } = body as Record<string, unknown>

    // Validate field types
    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof need !== 'string' ||
      typeof turnstileToken !== 'string' ||
      (country !== undefined && country !== null && typeof country !== 'string')
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    // Validate required fields
    if (!email.trim() || !companyname.trim() || !need.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    // Validate HTML input
    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(need) ||
      containsHTML(typeof country === 'string' ? country : '')
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    // Verify Cloudflare Turnstile
    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    // Prepare validated data
    const validatedData: Drosera = {
      email: email.trim(),
      companyname: companyname.trim(),
      need: need.trim(),
      country: typeof country === 'string' ? country.trim() : undefined,
      turnstileToken: turnstileToken.trim(),
    }

    // Send email
    await sendContactEmail({
      email: validatedData.email,
      subject: 'Drosera Services',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        'Type of Need': validatedData.need,
        Country: validatedData.country || 'Not provided',
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

interface BestAiRedTeamingServices {
  email: string
  companyname: string
  phoneNumber: string
  need: string
  region?: string
  turnstileToken: string
}

export async function bestAiRedTeamingServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, need, region, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof need !== 'string' ||
      typeof turnstileToken !== 'string' ||
      (region !== undefined && typeof region !== 'string')
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !need.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(need) ||
      (typeof region === 'string' && containsHTML(region))
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: BestAiRedTeamingServices = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      need: need.trim(),
      region: typeof region === 'string' ? region.trim() : undefined,
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Best AI Red Teaming Services',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        Phone: validatedData.phoneNumber,
        'Primary AI Footprint': validatedData.need,
        Region: validatedData.region || 'Not provided',
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

interface DataProtectionDpoComplianceMauritius {
  email: string
  companyname: string
  phonenumber: string
  need: string
  location: string
  turnstileToken: string
}

export async function dataProtectionDpoComplianceMauritius(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phonenumber, need, location, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phonenumber !== 'string' ||
      typeof need !== 'string' ||
      typeof location !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phonenumber.trim() ||
      !need.trim() ||
      !location.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phonenumber) ||
      containsHTML(need) ||
      containsHTML(location)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: DataProtectionDpoComplianceMauritius = {
      email: email.trim(),
      companyname: companyname.trim(),
      phonenumber: phonenumber.trim(),
      need: need.trim(),
      location: location.trim(),

      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Data Protection & DPO Compliance Mauritius',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        Phone: validatedData.phonenumber,
        'Type of Need': validatedData.need,
        Location: validatedData.location,
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

interface CertInEmpanelement {
  email: string
  companyname: string
  assessmenttyep: string
  turnstileToken: string
}
export async function certInEmpanelement(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, assessmenttyep, turnstileToken } = body as Record<string, unknown>

    // Validate field types
    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof assessmenttyep !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    // Validate required fields
    if (!email.trim() || !companyname.trim() || !assessmenttyep.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    // Validate HTML input
    if (containsHTML(email) || containsHTML(companyname) || containsHTML(assessmenttyep)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    // Verify Cloudflare Turnstile
    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    // Prepare validated data
    const validatedData: CertInEmpanelement = {
      email: email.trim(),
      companyname: companyname.trim(),
      assessmenttyep: assessmenttyep.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    // Send email
    await sendContactEmail({
      email: validatedData.email,
      subject: 'CERT-In Empanelment Services',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        'Assessment Type': validatedData.assessmenttyep,
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

interface RedTeamAssessmentServices {
  email: string
  companyName: string
  assessment: string
  turnstileToken: string
}

export async function redTeamAssessmentServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, assessment, turnstileToken } = body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof assessment !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyName.trim() || !assessment.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyName) || containsHTML(assessment)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: RedTeamAssessmentServices = {
      email: email.trim(),
      companyName: companyName.trim(),
      assessment: assessment.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Red Team Assessment Services',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyName,
        'Assessment Type': validatedData.assessment,
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

interface SebiCscrfAudit {
  email: string
  companyname: string
  phone: string
  entitytype: string
  city: string
  turnstileToken: string
}

export async function sebiCscrfAudit(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phone, entitytype, city, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phone !== 'string' ||
      typeof entitytype !== 'string' ||
      typeof city !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phone.trim() ||
      !entitytype.trim() ||
      !city.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phone) ||
      containsHTML(entitytype) ||
      containsHTML(city)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: SebiCscrfAudit = {
      email: email.trim(),
      companyname: companyname.trim(),
      phone: phone.trim(),
      entitytype: entitytype.trim(),
      city: city.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'SEBI CSCRF Audit Services',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        Phone: validatedData.phone,
        'Entity Type': validatedData.entitytype,
        City: validatedData.city,
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

// 26

interface MarketSocSebiServices {
  email: string
  companyname: string
  phoneNumber: string
  need: string
  message: string
  turnstileToken: string
}

export async function marketSocServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, need, message, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof need !== 'string' ||
      (message !== undefined && typeof message !== 'string') ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !need.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    const messageValue = typeof message === 'string' ? message.trim() : ''

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(need) ||
      containsHTML(messageValue)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: MarketSocSebiServices = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      need: need.trim(),
      message: messageValue,
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Market SOC SEBI Services',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        Phone: validatedData.phoneNumber,
        'Type of Need': validatedData.need,
        Message: validatedData.message || 'Not provided',
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

interface CertInEmpanelment {
  email: string
  companyname: string
  assementtype: string
  turnstileToken: string
}

export async function certInEmpanelmentService(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, assementtype, turnstileToken } = body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof assementtype !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyname.trim() || !assementtype.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyname) || containsHTML(assementtype)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: CertInEmpanelment = {
      email: email.trim(),
      companyname: companyname.trim(),
      assementtype: assementtype.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'CERT-In Empanelment Services',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        'Assessment Type': validatedData.assementtype,
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

interface BangaloreVaptServices {
  email: string
  companyname: string
  phoneNumber: string
  need: string
  area: string

  turnstileToken: string
}

export async function bangaloreVaptServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, need, area, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof need !== 'string' ||
      typeof area !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !need.trim() ||
      !area.trim()
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(need) ||
      containsHTML(area)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: BangaloreVaptServices = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      need: need.trim(),
      area: area.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Bangalore VAPT Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        'Phone / WhatsApp Number': validatedData.phoneNumber,
        'Primary Need': validatedData.need,
        'Bangalore Area / Office Location': validatedData.area,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    console.error('Bangalore VAPT Consultation Error:', error)

    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface MumbaiVaptServices {
  email: string
  companyname: string
  phoneNumber: string
  need: string
  area: string

  turnstileToken: string
}

export async function mumbaiVaptServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, need, area, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof need !== 'string' ||
      typeof area !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !need.trim() ||
      !area.trim()
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(need) ||
      containsHTML(area)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: MumbaiVaptServices = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      need: need.trim(),
      area: area.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Mumbai VAPT Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        'Phone / WhatsApp Number': validatedData.phoneNumber,
        'Primary Need': validatedData.need,
        'Mumbai Area / Office Location': validatedData.area,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface AhmedabadVaptServices {
  email: string
  companyname: string
  phoneNumber: string
  need: string
  area: string
  turnstileToken: string
}

export async function ahmedabadVaptServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, need, area, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof need !== 'string' ||
      typeof area !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !need.trim() ||
      !area.trim()
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(need) ||
      containsHTML(area)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: AhmedabadVaptServices = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      need: need.trim(),
      area: area.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Ahmedabad VAPT Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        'Phone / WhatsApp Number': validatedData.phoneNumber,
        'Primary Need': validatedData.need,
        'Ahmedabad Area / Office Location': validatedData.area,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    console.error('Bangalore VAPT Consultation Error:', error)

    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface UaeVaptServices {
  email: string
  companyname: string
  phoneNumber: string
  need: string
  area: string

  turnstileToken: string
}

export async function uaeVaptCyberSecurityCompliance(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, need, area, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof need !== 'string' ||
      typeof area !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !need.trim() ||
      !area.trim()
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(need) ||
      containsHTML(area)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: UaeVaptServices = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      need: need.trim(),
      area: area.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Uae VAPT Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        'Phone / WhatsApp Number': validatedData.phoneNumber,
        'Primary Need': validatedData.need,
        'Uae Area / Office Location': validatedData.area,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface QatarVaptServices {
  email: string
  companyname: string
  phoneNumber: string
  need: string
  area: string
  turnstileToken: string
}

export async function qatarVaptServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, need, area, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof need !== 'string' ||
      typeof area !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !need.trim() ||
      !area.trim()
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(need) ||
      containsHTML(area)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: QatarVaptServices = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      need: need.trim(),
      area: area.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Qatar VAPT Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        'Phone / WhatsApp Number': validatedData.phoneNumber,
        'Primary Need': validatedData.need,
        'Qatar Area / Office Location': validatedData.area,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    console.error('Bangalore VAPT Consultation Error:', error)

    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

// CERT-In & FIU-IND crypto / VDA compliance snapshot form

interface CertInFiuCryptoCompliance {
  email: string
  companyname: string
  phoneNumber: string
  need: string
  message: string
  turnstileToken: string
}
export async function certInFiuCryptoCompliance(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, need, message, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof need !== 'string' ||
      (message !== undefined && typeof message !== 'string') ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !need.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    const messageValue = typeof message === 'string' ? message.trim() : ''

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(need) ||
      containsHTML(messageValue)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: CertInFiuCryptoCompliance = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      need: need.trim(),
      message: messageValue,
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'CERT-In & FIU-IND Crypto / VDA Compliance',
      fields: {
        Email: validatedData.email,
        Company: validatedData.companyname,
        Phone: validatedData.phoneNumber,
        'Type of Need': validatedData.need,
        Message: validatedData.message || 'Not provided',
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}
interface OwaspGenaiSecurity {
  email: string
  companyname: string
  phoneNumber: string
  need: string
  message: string
  turnstileToken: string
}

export async function owaspGenaiSecurity(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, need, message, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof need !== 'string' ||
      typeof message !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !need.trim() ||
      !message.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(need) ||
      containsHTML(message)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: OwaspGenaiSecurity = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      need: need.trim(),
      message: message.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'OWASP GenAI Security Quote',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        'Phone / WhatsApp Number': validatedData.phoneNumber,
        'Primary Need': validatedData.need,
        Message: validatedData.message,
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

export async function cyberAttackBreachResponse(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, situation, region, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof situation !== 'string' ||
      (region !== undefined && typeof region !== 'string') ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !situation.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    const regionValue = typeof region === 'string' ? region.trim() : ''

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(situation) ||
      containsHTML(regionValue)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    await sendContactEmail({
      email: email.trim(),
      subject: 'cyber-attack-breach-response-guide',
      fields: {
        Email: email.trim(),
        Company: companyname.trim(),
        Phone: phoneNumber.trim(),
        Situation: situation.trim(),
        'Country / Region': regionValue || 'Not provided',
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

interface NoidaVaptServices {
  email: string
  companyname: string
  phoneNumber: string
  need: string
  area: string
  turnstileToken: string
}

export async function noidaVaptServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, need, area, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof need !== 'string' ||
      typeof area !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !need.trim() ||
      !area.trim()
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(need) ||
      containsHTML(area)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: NoidaVaptServices = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      need: need.trim(),
      area: area.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Noida VAPT Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        'Phone / WhatsApp Number': validatedData.phoneNumber,
        'Primary Need': validatedData.need,
        'Noida Area / Office Location': validatedData.area,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface KolkataVaptServices {
  email: string
  companyname: string
  phoneNumber: string
  need: string
  area: string
  turnstileToken: string
}

export async function kolkataVaptServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, need, area, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof need !== 'string' ||
      typeof area !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !need.trim() ||
      !area.trim()
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(need) ||
      containsHTML(area)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: KolkataVaptServices = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      need: need.trim(),
      area: area.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Kolkata VAPT Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        'Phone / WhatsApp Number': validatedData.phoneNumber,
        'Primary Need': validatedData.need,
        'Kolkata Area / Office Location': validatedData.area,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}
export async function whyMsspImportant(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, need, region, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof need !== 'string' ||
      (region !== undefined && typeof region !== 'string') ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !need.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill in all required fields' }, { status: 400 })
    }

    const regionValue = typeof region === 'string' ? region.trim() : ''

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(need) ||
      containsHTML(regionValue)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    await sendContactEmail({
      email: email.trim(),
      subject: 'MSSP Consultation Request',
      fields: {
        Email: email.trim(),
        Company: companyname.trim(),
        Phone: phoneNumber.trim(),
        'Primary Need': need.trim(),
        'Country / Region': regionValue || 'Not provided',
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ success: false, message: 'Invalid request body.' }, { status: 400 })
    }

    return Response.json(
      { message: 'Unable to send your message. Please try again later.' },
      { status: 500 },
    )
  }
}

// services

interface CsCrfAudit {
  email: string
  companyName: string
  phone: string
  city: string
  entitytype: string
  turnstileToken: string
  consent: boolean
}

export async function cscrfAudit(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, phone, city, entitytype, turnstileToken, consent } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof phone !== 'string' ||
      typeof city !== 'string' ||
      typeof entitytype !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyName.trim() ||
      !phone.trim() ||
      !city.trim() ||
      !entitytype.trim() ||
      !turnstileToken.trim() ||
      consent !== true
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phone.trim())) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyName) ||
      containsHTML(phone) ||
      containsHTML(city) ||
      containsHTML(entitytype)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: CsCrfAudit = {
      email: email.trim(),
      companyName: companyName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      entitytype: entitytype.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'CSCRF Audit Consultation Request',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyName,
        PhoneNumber: validatedData.phone,
        City: validatedData.city,
        'Entity Type': validatedData.entitytype,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    console.error('CSCRF audit submission failed:', error)

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface fiuIndCryptoExchangeAudit {
  email: string
  companyName: string
  phone: string
  message: string
  turnstileToken: string
}

export async function fiuIndCryptoExchangeAudit(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, phone, message, turnstileToken } = body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof phone !== 'string' ||
      typeof message !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyName.trim() || !phone.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    if (!phonePattern.test(phone.trim())) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyName) ||
      containsHTML(phone) ||
      containsHTML(message)
    ) {
      return Response.json({ message: 'HTML tags are not allowed' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: fiuIndCryptoExchangeAudit = {
      email: email.trim(),
      companyName: companyName.trim(),
      phone: phone.trim(),
      message: message.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'FIU-IND Crypto Exchange Audit Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyName,
        Phone: validatedData.phone,
        Message: validatedData.message,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface UaeVaspComplianceAdvisory {
  email: string
  companyname: string
  regulator: string
  turnstileToken: string
}

export async function uaeVaspComplianceAdvisory(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, regulator, turnstileToken } = body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof regulator !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyname.trim() || !regulator.trim()) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyname) || containsHTML(regulator)) {
      return Response.json({ message: 'HTML tags are not allowed' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: UaeVaspComplianceAdvisory = {
      email: email.trim(),
      companyname: companyname.trim(),
      regulator: regulator.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'UAE VASP Compliance Advisory Consultation',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyname,
        UAERegulator: validatedData.regulator,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface CertinUpiComplianceAudit {
  email: string
  companyname: string
  phoneNumber: string
  organizationType: string
  turnstileToken: string
}

export async function certinUpiComplianceAudit(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, organizationType, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof organizationType !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyname.trim() || !phoneNumber.trim() || !organizationType.trim()) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!phonePattern.test(phoneNumber.trim())) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(organizationType)
    ) {
      return Response.json({ message: 'HTML tags are not allowed' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: CertinUpiComplianceAudit = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      organizationType: organizationType.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'CERT-In UPI Compliance Audit Consultation',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyname,
        PhoneNumber: validatedData.phoneNumber,
        'Organization Type': validatedData.organizationType,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface AbdmWasaTesting {
  email: string
  companyName: string
  phoneNumber: string
  city: string
  milestone: string
  applicationType: string
  turnstileToken: string
}

export async function abdmWasaTesting(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, phoneNumber, city, milestone, applicationType, turnstileToken } =
      body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof city !== 'string' ||
      typeof milestone !== 'string' ||
      typeof applicationType !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyName.trim() ||
      !phoneNumber.trim() ||
      !city.trim() ||
      !milestone.trim() ||
      !applicationType.trim()
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!phonePattern.test(phoneNumber.trim())) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyName) ||
      containsHTML(phoneNumber) ||
      containsHTML(city) ||
      containsHTML(milestone) ||
      containsHTML(applicationType)
    ) {
      return Response.json({ message: 'HTML tags are not allowed' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: AbdmWasaTesting = {
      email: email.trim(),
      companyName: companyName.trim(),
      phoneNumber: phoneNumber.trim(),
      city: city.trim(),
      milestone: milestone.trim(),
      applicationType: applicationType.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Abdm Wasa Testing',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyName,
        'Phone Number': validatedData.phoneNumber,
        City: validatedData.city,
        Milestone: validatedData.milestone,
        'Application Type': validatedData.applicationType,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface IldcAuditService {
  email: string
  companyname: string
  ildccategory: string
  turnstileToken: string
  consent: boolean
}

export async function ildcAuditServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, ildccategory, turnstileToken, consent } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof ildccategory !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyname.trim() || !ildccategory.trim()) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    if (!consent) {
      return Response.json({ message: 'Please accept the consent to continue.' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyname) || containsHTML(ildccategory)) {
      return Response.json({ message: 'HTML tags are not allowed' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: IldcAuditService = {
      email: email.trim(),
      companyname: companyname.trim(),
      ildccategory: ildccategory.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'ILDC Audit Services Consultation',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyname,
        'ILDC Category': validatedData.ildccategory,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface Iso42001Compliance {
  email: string
  companyname: string
  industry: string
  turnstileToken: string
}

export async function iso42001Compliance(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, industry, turnstileToken } = body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof industry !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyname.trim() || !industry.trim()) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyname) || containsHTML(industry)) {
      return Response.json({ message: 'HTML tags are not allowed' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: Iso42001Compliance = {
      email: email.trim(),
      companyname: companyname.trim(),
      industry: industry.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'ISO 42001 Compliance',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyname,
        Industry: validatedData.industry,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface AisecurityServices {
  email: string
  companyname: string
  scope: string
  turnstileToken: string
}

export async function aiSecurityServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, scope, turnstileToken } = body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof scope !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyname.trim() || !scope.trim()) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyname) || containsHTML(scope)) {
      return Response.json({ message: 'HTML tags are not allowed' }, { status: 400 })
    }

    if (!turnstileToken.trim()) {
      return Response.json(
        { success: false, message: 'Please complete CAPTCHA verification.' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken.trim())

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const validatedData: AisecurityServices = {
      email: email.trim(),
      companyname: companyname.trim(),
      scope: scope.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'AI Security Services',
      fields: {
        Email: validatedData.email,
        CompanyName: validatedData.companyname,
        Scope: validatedData.scope,
      },
    })

    return Response.json(
      { success: true, message: 'Your message has been sent successfully.' },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 },
    )
  }
}

interface Devsecops {
  email: string
  companyName: string
  serviceType: string
  region: string
  turnstileToken: string
}

export async function devSecOpsServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    const { email, companyName, serviceType, region, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof serviceType !== 'string' ||
      typeof region !== 'string' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const validatedData: Devsecops = {
      email: email.trim(),
      companyName: companyName.trim(),
      serviceType: serviceType.trim(),
      region: region.trim(),
      turnstileToken: turnstileToken.trim(),
    }

    if (
      !validatedData.email ||
      !validatedData.companyName ||
      !validatedData.serviceType ||
      !validatedData.region ||
      !validatedData.turnstileToken
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(validatedData.email)) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (
      containsHTML(validatedData.email) ||
      containsHTML(validatedData.companyName) ||
      containsHTML(validatedData.serviceType) ||
      containsHTML(validatedData.region)
    ) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(validatedData.turnstileToken)

    if (!isHuman) {
      return Response.json({ message: 'Captcha verification failed' }, { status: 400 })
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'DevSecOps Services',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyName,
        'Service Type': validatedData.serviceType,
        Region: validatedData.region,
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }
    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}

interface IncidentResponse {
  email: string
  companyname: string
  incidentType: string
  consent: boolean
  turnstileToken: string
}

export async function incidentResponseServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    const { email, companyname, incidentType, consent, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof incidentType !== 'string' ||
      typeof consent !== 'boolean' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const validatedData: IncidentResponse = {
      email: email.trim(),
      companyname: companyname.trim(),
      incidentType: incidentType.trim(),
      consent,
      turnstileToken: turnstileToken.trim(),
    }

    if (
      !validatedData.email ||
      !validatedData.companyname ||
      !validatedData.incidentType ||
      !validatedData.turnstileToken
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    if (!validatedData.consent) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(validatedData.email)) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (
      containsHTML(validatedData.email) ||
      containsHTML(validatedData.companyname) ||
      containsHTML(validatedData.incidentType)
    ) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(validatedData.turnstileToken)

    if (!isHuman) {
      return Response.json({ message: 'Captcha verification failed' }, { status: 400 })
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Incident Response Services Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        'Incident Type': validatedData.incidentType,
      },
    })

    return Response.json({ message: 'Request submitted successfully' }, { status: 200 })
  } catch (error) {
    console.error('Incident Response controller error:', error)

    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}

interface CybersecurityManpowerConsulting {
  email: string
  companyName: string
  resourcelevel: string
  turnstileToken: string
  consent: boolean
}

export async function CybersecurityManpowerConsulting(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    const { email, companyName, resourcelevel, turnstileToken, consent } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof resourcelevel !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const validatedData: CybersecurityManpowerConsulting = {
      email: email.trim(),
      companyName: companyName.trim(),
      resourcelevel: resourcelevel.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    if (
      !validatedData.email ||
      !validatedData.companyName ||
      !validatedData.resourcelevel ||
      !validatedData.turnstileToken
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    if (!validatedData.consent) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(validatedData.email)) {
      return Response.json({ message: 'Invalid email address' }, { status: 400 })
    }

    if (
      containsHTML(validatedData.email) ||
      containsHTML(validatedData.companyName) ||
      containsHTML(validatedData.resourcelevel)
    ) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(validatedData.turnstileToken)

    if (!isHuman) {
      return Response.json({ message: 'Captcha verification failed' }, { status: 400 })
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Cybersecurity Manpower Consulting',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyName,
        'Resource Level': validatedData.resourcelevel,
      },
    })

    return Response.json({ message: 'Request submitted successfully' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}
interface AutomotiveCyberSecurityServices {
  email: string
  companyName: string
  service: string
  turnstileToken: string
  consent: boolean
}

export async function automotiveCyberSecurityServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, service, turnstileToken, consent } = body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof service !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyName.trim() || !service.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyName) || containsHTML(service)) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(turnstileToken.trim())

    if (!isHuman) {
      return Response.json({ message: 'Turnstile verification failed' }, { status: 400 })
    }

    const validatedData: AutomotiveCyberSecurityServices = {
      email: email.trim(),
      companyName: companyName.trim(),
      service: service.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Automotive Cybersecurity Services',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyName,
        Service: validatedData.service,
      },
    })

    return Response.json({ message: 'Request submitted successfully' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}

interface Ddos {
  email: string
  companyName: string
  phone: string
  location: string
  testingRequirement: string
  turnstileToken: string
  consent: boolean
}

export async function ddos(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, phone, location, testingRequirement, turnstileToken, consent } =
      body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof phone !== 'string' ||
      typeof location !== 'string' ||
      typeof testingRequirement !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyName.trim() ||
      !phone.trim() ||
      !location.trim() ||
      !testingRequirement.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phone.trim())) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyName) ||
      containsHTML(phone) ||
      containsHTML(location) ||
      containsHTML(testingRequirement)
    ) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(turnstileToken.trim())

    if (!isHuman) {
      return Response.json({ message: 'Turnstile verification failed' }, { status: 400 })
    }

    const validatedData: Ddos = {
      email: email.trim(),
      companyName: companyName.trim(),
      phone: phone.trim(),
      location: location.trim(),
      testingRequirement: testingRequirement.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'DDoS Testing Requirement Consultation Request',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyName,
        Phone: validatedData.phone,
        Location: validatedData.location,
        'Testing Requirement': validatedData.testingRequirement,
      },
    })

    return Response.json({ message: 'Request submitted successfully' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}

interface AiMcpSecurityServices {
  email: string
  companyName: string
  serviceType: string
  turnstileToken: string
  consent: boolean
}

export async function aiMcpSecurityServices(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, serviceType, turnstileToken, consent } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof serviceType !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyName.trim() || !serviceType.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'All fields are required' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyName) || containsHTML(serviceType)) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(turnstileToken.trim())

    if (!isHuman) {
      return Response.json({ message: 'Turnstile verification failed' }, { status: 400 })
    }

    const validatedData: AiMcpSecurityServices = {
      email: email.trim(),
      companyName: companyName.trim(),
      serviceType: serviceType.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'AI MCP Security Services Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyName,
        'Service Type': validatedData.serviceType,
      },
    })

    return Response.json({ message: 'Your message has been sent successfully.' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}

interface Ransomware {
  email: string
  companyname: string
  situation: string
  consent: boolean
  turnstileToken: string
}

export async function ransomwareIncidentResponse(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, situation, consent, turnstileToken } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof situation !== 'string' ||
      typeof consent !== 'boolean' ||
      typeof turnstileToken !== 'string'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (!email.trim() || !companyname.trim() || !situation.trim() || !turnstileToken.trim()) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (containsHTML(email) || containsHTML(companyname) || containsHTML(situation)) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(turnstileToken.trim())

    if (!isHuman) {
      return Response.json({ message: 'Captcha verification failed' }, { status: 400 })
    }

    const validatedData: Ransomware = {
      email: email.trim(),
      companyname: companyname.trim(),
      situation: situation.trim(),
      consent,
      turnstileToken: turnstileToken.trim(),
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Ransomware Incident Response Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        Situation: validatedData.situation,
      },
    })

    return Response.json({ message: 'Request submitted successfully' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    console.error('Ransomware Incident Response Error:', error)

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}

interface ResourceAugmentation {
  email: string
  companyName: string
  location: string
  phone: string
  role: string
  turnstileToken: string
  consent: boolean
}

export async function resourceAugmentation(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyName, location, phone, role, turnstileToken, consent } = body as Record<
      string,
      unknown
    >

    if (
      typeof email !== 'string' ||
      typeof companyName !== 'string' ||
      typeof location !== 'string' ||
      typeof phone !== 'string' ||
      typeof role !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyName.trim() ||
      !location.trim() ||
      !phone.trim() ||
      !role.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phone.trim())) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyName) ||
      containsHTML(location) ||
      containsHTML(phone) ||
      containsHTML(role)
    ) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(turnstileToken.trim())

    if (!isHuman) {
      return Response.json({ message: 'Captcha verification failed' }, { status: 400 })
    }

    const validatedData: ResourceAugmentation = {
      email: email.trim(),
      companyName: companyName.trim(),
      location: location.trim(),
      phone: phone.trim(),
      role: role.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Resource Augmentation Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyName,
        Location: validatedData.location,
        Phone: validatedData.phone,
        Role: validatedData.role,
      },
    })

    return Response.json({ message: 'Request submitted successfully' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    console.error('Resource Augmentation Error:', error)

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}

interface VcisoSaasAiStartupsUsa {
  email: string
  companyname: string
  phoneNumber: string
  location: string
  fundingStage: string
  need: string
  urgency: string
  turnstileToken: string
  consent: boolean
}

export async function vcisoSaasAiStartupsUsa(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const {
      email,
      phoneNumber,
      location,
      fundingStage,
      need,
      turnstileToken,
      companyname,
      consent,
      ...rest
    } = body as Record<string, unknown>

    // Optional on the form, so they may be missing or empty.

    const urgency = rest.urgency ?? ''

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof location !== 'string' ||
      typeof fundingStage !== 'string' ||
      typeof need !== 'string' ||
      typeof urgency !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !phoneNumber.trim() ||
      !location.trim() ||
      !fundingStage.trim() ||
      !need.trim() ||
      !turnstileToken.trim() ||
      !companyname.trim()
    ) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phoneNumber.trim()) || phoneNumber.replace(/\D/g, '').length < 7) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(location) ||
      containsHTML(fundingStage) ||
      containsHTML(need) ||
      containsHTML(urgency)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(turnstileToken.trim())

    if (!isHuman) {
      return Response.json({ message: 'Captcha verification failed' }, { status: 400 })
    }

    const validatedData: VcisoSaasAiStartupsUsa = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      location: location.trim(),
      fundingStage: fundingStage.trim(),
      need: need.trim(),
      urgency: urgency.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'vCISO for SaaS and AI Startups USA Consultation',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname || 'Not provided',
        Phone: validatedData.phoneNumber,
        Location: validatedData.location,
        'Funding Stage': validatedData.fundingStage,
        Need: validatedData.need,
        Urgency: validatedData.urgency || 'Not provided',
      },
    })

    return Response.json({ message: 'Request submitted successfully' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    console.error('vCISO SaaS AI Startups USA Error:', error)

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}

interface LlmAiApplicationPenetrationTesting {
  email: string
  companyname: string
  phoneNumber: string
  location: string
  aiSystem: string
  need: string
  goLive: string
  turnstileToken: string
  consent: boolean
}

export async function llmAiApplicationPenetrationTesting(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const {
      email,
      companyname,
      phoneNumber,
      location,
      aiSystem,
      need,
      goLive,
      turnstileToken,
      consent,
    } = body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof location !== 'string' ||
      typeof aiSystem !== 'string' ||
      typeof need !== 'string' ||
      typeof goLive !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !location.trim() ||
      !aiSystem.trim() ||
      !need.trim() ||
      !goLive.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phoneNumber.trim()) || phoneNumber.replace(/\D/g, '').length < 7) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(location) ||
      containsHTML(aiSystem) ||
      containsHTML(need) ||
      containsHTML(goLive)
    ) {
      return Response.json({ message: 'HTML content is not allowed' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(turnstileToken.trim())

    if (!isHuman) {
      return Response.json({ message: 'Captcha verification failed' }, { status: 400 })
    }

    const validatedData: LlmAiApplicationPenetrationTesting = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      location: location.trim(),
      aiSystem: aiSystem.trim(),
      need: need.trim(),
      goLive: goLive.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'LLM and AI Application Penetration Testing',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        Phone: validatedData.phoneNumber,
        Location: validatedData.location,
        'AI System': validatedData.aiSystem,
        'Test Driver': validatedData.need,
        'Go-live': validatedData.goLive,
      },
    })

    return Response.json({ message: 'Request submitted successfully' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    console.error('LLM AI Application Penetration Testing Error:', error)

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}

interface AiPoweredCyberattacksOnIndianBanks {
  email: string
  companyname: string
  phoneNumber: string
  organisationType: string
  need: string
  turnstileToken: string
  consent: boolean
}

export async function aiPoweredCyberattacksOnIndianBanks(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, organisationType, need, turnstileToken, consent } =
      body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof organisationType !== 'string' ||
      typeof need !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !organisationType.trim() ||
      !need.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phoneNumber.trim()) || phoneNumber.replace(/\D/g, '').length < 7) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(organisationType) ||
      containsHTML(need)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(turnstileToken.trim())

    if (!isHuman) {
      return Response.json({ message: 'Captcha verification failed' }, { status: 400 })
    }

    const validatedData: AiPoweredCyberattacksOnIndianBanks = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      organisationType: organisationType.trim(),
      need: need.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'AI-Powered Cyberattacks on Indian Banks',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        Phone: validatedData.phoneNumber,
        'Type of Organisation': validatedData.organisationType,
        Need: validatedData.need,
      },
    })

    return Response.json({ message: 'Request submitted successfully' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    console.error('AI-Powered Cyberattacks on Indian Banks Error:', error)

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}

interface CyberIncidentResponseDigitalForensics {
  email: string
  companyname: string
  phoneNumber: string
  organisationType: string
  need: string
  turnstileToken: string
  consent: boolean
}

export async function cyberIncidentResponseDigitalForensics(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, organisationType, need, turnstileToken, consent } =
      body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof organisationType !== 'string' ||
      typeof need !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !organisationType.trim() ||
      !need.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phoneNumber.trim()) || phoneNumber.replace(/\D/g, '').length < 7) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(organisationType) ||
      containsHTML(need)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(turnstileToken.trim())

    if (!isHuman) {
      return Response.json({ message: 'Captcha verification failed' }, { status: 400 })
    }

    const validatedData: CyberIncidentResponseDigitalForensics = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      organisationType: organisationType.trim(),
      need: need.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'Cyber Incident Response and Digital Forensics',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        Phone: validatedData.phoneNumber,
        'Type of Organisation': validatedData.organisationType,
        Need: validatedData.need,
      },
    })

    return Response.json({ message: 'Request submitted successfully' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    console.error('Cyber Incident Response and Digital Forensics Error:', error)

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}

interface ArtexAiBasedPentestCompanyIndia {
  email: string
  companyname: string
  phoneNumber: string
  organisationType: string
  need: string
  turnstileToken: string
  consent: boolean
}

export async function artexAiBasedPentestCompanyIndia(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, organisationType, need, turnstileToken, consent } =
      body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof organisationType !== 'string' ||
      typeof need !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !organisationType.trim() ||
      !need.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phoneNumber.trim()) || phoneNumber.replace(/\D/g, '').length < 7) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(organisationType) ||
      containsHTML(need)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(turnstileToken.trim())

    if (!isHuman) {
      return Response.json({ message: 'Captcha verification failed' }, { status: 400 })
    }

    const validatedData: ArtexAiBasedPentestCompanyIndia = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      organisationType: organisationType.trim(),
      need: need.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'ARTEX AI-Based Pentest Company in India',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        Phone: validatedData.phoneNumber,
        'Type of Organisation': validatedData.organisationType,
        Need: validatedData.need,
      },
    })

    return Response.json({ message: 'Request submitted successfully' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    console.error('ARTEX AI-Based Pentest Company in India Error:', error)

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}

interface RbiDigitalBankingChannelsAmendment2026 {
  email: string
  companyname: string
  phoneNumber: string
  bankType: string
  need: string
  turnstileToken: string
  consent: boolean
}

export async function rbiDigitalBankingChannelsAmendment2026(request: PayloadRequest) {
  try {
    const body: unknown = await request.json?.()

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const { email, companyname, phoneNumber, bankType, need, turnstileToken, consent } =
      body as Record<string, unknown>

    if (
      typeof email !== 'string' ||
      typeof companyname !== 'string' ||
      typeof phoneNumber !== 'string' ||
      typeof bankType !== 'string' ||
      typeof need !== 'string' ||
      typeof turnstileToken !== 'string' ||
      typeof consent !== 'boolean'
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    if (
      !email.trim() ||
      !companyname.trim() ||
      !phoneNumber.trim() ||
      !bankType.trim() ||
      !need.trim() ||
      !turnstileToken.trim()
    ) {
      return Response.json({ message: 'Please fill all required fields' }, { status: 400 })
    }

    if (consent !== true) {
      return Response.json({ message: 'Consent is required' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s-]{7,15}$/

    if (!emailPattern.test(email.trim())) {
      return Response.json({ message: 'Please enter a valid email address' }, { status: 400 })
    }

    if (!phonePattern.test(phoneNumber.trim()) || phoneNumber.replace(/\D/g, '').length < 7) {
      return Response.json({ message: 'Please enter a valid phone number' }, { status: 400 })
    }

    if (
      containsHTML(email) ||
      containsHTML(companyname) ||
      containsHTML(phoneNumber) ||
      containsHTML(bankType) ||
      containsHTML(need)
    ) {
      return Response.json({ message: 'Invalid input' }, { status: 400 })
    }

    const isHuman = await verifyTurnstile(turnstileToken.trim())

    if (!isHuman) {
      return Response.json({ message: 'Captcha verification failed' }, { status: 400 })
    }

    const validatedData: RbiDigitalBankingChannelsAmendment2026 = {
      email: email.trim(),
      companyname: companyname.trim(),
      phoneNumber: phoneNumber.trim(),
      bankType: bankType.trim(),
      need: need.trim(),
      turnstileToken: turnstileToken.trim(),
      consent,
    }

    await sendContactEmail({
      email: validatedData.email,
      subject: 'RBI Digital Banking Channels Amendment 2026',
      fields: {
        Email: validatedData.email,
        'Company Name': validatedData.companyname,
        Phone: validatedData.phoneNumber,
        'Type of Bank': validatedData.bankType,
        Need: validatedData.need,
      },
    })

    return Response.json({ message: 'Request submitted successfully' }, { status: 200 })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ message: 'Invalid request body' }, { status: 400 })
    }

    console.error('RBI Digital Banking Channels Amendment 2026 Error:', error)

    return Response.json({ message: 'Internal server error' }, { status: 500 })
  }
}
