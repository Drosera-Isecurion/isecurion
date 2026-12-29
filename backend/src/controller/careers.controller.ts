import type { PayloadHandler } from 'payload'
import { sendContactEmail } from '@/services/emailService'
import { verifyTurnstile } from '@/services/verifyTurnstile'
import { appendApplicationToSheet } from '@/services/googleSheets'
import { createRateLimiter, getClientIp } from '@/services/rateLimit'

export const getAllCareers: PayloadHandler = async (req) => {
  try {
    const result = await req.payload.find({
      collection: 'careers',
      where: {
        status: {
          equals: 'published',
        },
      },
      depth: 0,
      limit: 100,
      sort: ['order', '-createdAt'],
      select: {
        title: true,
        slug: true,
        jobdescription: true,
        department: true,
        location: true,
        workMode: true,
        employmentType: true,
        experience: true,
        createdAt: true,
      },
    })

    return Response.json({
      success: true,
      message: 'Careers fetched successfully',
      data: result.docs,
    })
  } catch (error) {
    console.error('Error fetching careers:', error)

    return Response.json(
      {
        success: false,
        message: 'Failed to fetch careers',
      },
      { status: 500 },
    )
  }
}

export const getCareerBySlug: PayloadHandler = async (req) => {
  try {
    const slug = req.routeParams?.slug

    if (typeof slug !== 'string' || !slug) {
      return Response.json({ success: false, message: 'Slug is required' }, { status: 400 })
    }

    const result = await req.payload.find({
      collection: 'careers',
      where: {
        and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }],
      },
      depth: 0,
      limit: 1,
    })

    const career = result.docs[0]

    if (!career) {
      return Response.json({ success: false, message: 'Job opening not found' }, { status: 404 })
    }

    return Response.json({
      success: true,
      message: 'Career fetched successfully',
      data: career,
    })
  } catch (error) {
    console.error('Error fetching career:', error)

    return Response.json(
      {
        success: false,
        message: 'Failed to fetch career',
      },
      { status: 500 },
    )
  }
}

// job applications go to the hiring inbox, not the contact form inbox
const CAREERS_RECEIVER_EMAIL = 'careers@isecurion.com'

const MAX_RESUME_SIZE = 5 * 1024 * 1024

// apply attempts allowed per IP address; every attempt counts, valid or not
const checkApplyRateLimit = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 })

// keep these in sync with frontend/src/components/careers/JobApplicationForm.tsx
const namePattern = /^\p{L}[\p{L} .'-]*$/u
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^\+?[0-9\s-]{10,15}$/
const experiencePattern = /^\d{1,2}(\.\d{1,2})?$/
const ctcPattern = /^\d[\d,]{0,14}$/

const MAX_LENGTH = {
  fullname: 100,
  email: 254,
  noticePeriod: 50,
  address: 300,
}

const RESUME_TYPES: { ext: string; mimetype: string; magic: number[] }[] = [
  { ext: 'pdf', mimetype: 'application/pdf', magic: [0x25, 0x50, 0x44, 0x46] }, // %PDF
  {
    ext: 'docx',
    mimetype: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    magic: [0x50, 0x4b, 0x03, 0x04],
  },
  { ext: 'doc', mimetype: 'application/msword', magic: [0xd0, 0xcf, 0x11, 0xe0] }, // OLE
]

function containsHTML(value: string): boolean {
  return /<[^>]*>/i.test(value)
}

function getString(data: Record<string, unknown>, key: string): string {
  const value = data[key]
  return typeof value === 'string' ? value.trim() : ''
}

type ApplicationFields = {
  fullname: string
  email: string
  phonenumber: string
  experience: string
  currentCtc: string
  expectedCtc: string
  noticePeriod: string
  address: string
  turnstileToken: string
  consent: boolean
}

function readApplicationFields(data: Record<string, unknown>): ApplicationFields {
  return {
    fullname: getString(data, 'fullname'),
    email: getString(data, 'email'),
    phonenumber: getString(data, 'phonenumber'),
    experience: getString(data, 'experience'),
    currentCtc: getString(data, 'currentCtc'),
    expectedCtc: getString(data, 'expectedCtc'),
    noticePeriod: getString(data, 'noticePeriod'),
    address: getString(data, 'address'),
    turnstileToken: getString(data, 'turnstileToken'),
    consent: data.consent === 'true',
  }
}

/** Returns an error message, or null when every field is valid. */
function validateApplication(f: ApplicationFields): string | null {
  const required = [f.fullname, f.email, f.phonenumber, f.experience, f.expectedCtc, f.noticePeriod]
  const text = [...required, f.currentCtc, f.address]

  // checked in order; the first failing rule's message is returned.
  // length checks come before the regexes so the regexes only ever see short input.
  const rules: [failed: boolean, message: string][] = [
    [required.some((value) => !value), 'Please fill all required fields'],
    [!f.turnstileToken, 'Please complete the CAPTCHA verification'],
    [!f.consent, 'Consent is required'],
    [text.some(containsHTML), 'HTML content is not allowed'],
    [f.fullname.length > MAX_LENGTH.fullname, 'Full name is too long'],
    [f.email.length > MAX_LENGTH.email, 'Email address is too long'],
    [f.noticePeriod.length > MAX_LENGTH.noticePeriod, 'Notice period is too long'],
    [f.address.length > MAX_LENGTH.address, 'Address is too long'],
  ]

  const patternRules: [failed: () => boolean, message: string][] = [
    [() => !namePattern.test(f.fullname), 'Please enter a valid name'],
    [() => !emailPattern.test(f.email), 'Please enter a valid email address'],
    [() => !phonePattern.test(f.phonenumber), 'Please enter a valid phone number'],
    [
      () => !experiencePattern.test(f.experience),
      'Years of experience must be a number, e.g. 0, 2 or 3.5',
    ],
    [
      () => f.currentCtc !== '' && !ctcPattern.test(f.currentCtc),
      'Current CTC must contain numbers only',
    ],
    [() => !ctcPattern.test(f.expectedCtc), 'Expected CTC must contain numbers only'],
  ]

  const basic = rules.find(([failed]) => failed)
  if (basic) return basic[1]

  const pattern = patternRules.find(([failed]) => failed())
  return pattern ? pattern[1] : null
}

export const applyForCareer: PayloadHandler = async (req) => {
  try {
    const slug = req.routeParams?.slug

    if (typeof slug !== 'string' || !slug) {
      return Response.json({ success: false, message: 'Slug is required' }, { status: 400 })
    }

    // checked before the body is read, so a blocked caller cannot make us parse uploads
    const rateLimit = checkApplyRateLimit(getClientIp(req.headers))

    if (!rateLimit.allowed) {
      const minutes = Math.ceil(rateLimit.retryAfterSeconds / 60)
      return Response.json(
        {
          success: false,
          message: `Too many applications. Please try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`,
        },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } },
      )
    }

    let formData: FormData
    try {
      formData = await (req as unknown as Request).formData()
    } catch {
      return Response.json(
        { success: false, message: 'Request must be sent as multipart/form-data' },
        { status: 400 },
      )
    }

    const data: Record<string, unknown> = {}
    formData.forEach((value, key) => {
      if (typeof value === 'string') data[key] = value
    })

    const fields = readApplicationFields(data)
    const validationError = validateApplication(fields)

    if (validationError) {
      return Response.json({ success: false, message: validationError }, { status: 400 })
    }

    const {
      fullname,
      email,
      phonenumber,
      experience,
      currentCtc,
      expectedCtc,
      noticePeriod,
      address,
      turnstileToken,
    } = fields

    const upload = formData.get('file')

    if (!upload || typeof upload === 'string') {
      return Response.json({ success: false, message: 'Resume is required' }, { status: 400 })
    }

    const buffer = Buffer.from(await upload.arrayBuffer())

    // use the real byte length; upload.size is not reliable here
    const file = {
      data: buffer,
      size: buffer.length,
    }

    if (file.size === 0) {
      return Response.json({ success: false, message: 'Resume is required' }, { status: 400 })
    }

    if (file.size > MAX_RESUME_SIZE) {
      return Response.json(
        { success: false, message: 'Resume must be 5 MB or smaller' },
        { status: 400 },
      )
    }

    const resumeType = RESUME_TYPES.find((type) =>
      type.magic.every((byte, index) => file.data[index] === byte),
    )

    if (!resumeType) {
      return Response.json(
        { success: false, message: 'Resume must be a PDF, DOC or DOCX file' },
        { status: 400 },
      )
    }

    const isVerified = await verifyTurnstile(turnstileToken)

    if (!isVerified) {
      return Response.json(
        { success: false, message: 'CAPTCHA verification failed. Please try again.' },
        { status: 400 },
      )
    }

    const jobResult = await req.payload.find({
      collection: 'careers',
      where: {
        and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }],
      },
      depth: 0,
      limit: 1,
    })

    const job = jobResult.docs[0]

    if (!job) {
      return Response.json(
        { success: false, message: 'This job opening is no longer available' },
        { status: 404 },
      )
    }

    // never trust the client filename; build our own
    const safeName =
      fullname
        .replace(/[^a-z0-9]+/gi, '-')
        .replace(/^-|-$/g, '')
        .toLowerCase() || 'candidate'
    const filename = `${job.slug}-${safeName}-${Date.now()}.${resumeType.ext}`

    const resume = await req.payload.create({
      collection: 'resumes',
      data: {},
      file: {
        data: file.data,
        mimetype: resumeType.mimetype,
        name: filename,
        size: file.size,
      },
      overrideAccess: true,
    })

    let application
    try {
      application = await req.payload.create({
        collection: 'job-applications',
        data: {
          job: job.id,
          fullname,
          email,
          phonenumber,
          experience,
          currentCtc,
          expectedCtc,
          noticePeriod,
          address,
          resume: resume.id,
          status: 'new',
        },
        overrideAccess: true,
      })
    } catch (error) {
      // don't leave an orphaned resume behind
      await req.payload
        .delete({ collection: 'resumes', id: resume.id, overrideAccess: true })
        .catch(() => undefined)
      throw error
    }

    // the application is already saved; a Google Sheets failure must not fail the request
    try {
      const adminOrigin = process.env.SERVER_URL || new URL(req.url || '').origin

      const added = await appendApplicationToSheet(job.department, {
        appliedOn: new Date(),
        jobTitle: job.title,
        fullname,
        email,
        phonenumber,
        experience,
        currentCtc,
        expectedCtc,
        noticePeriod,
        address,
        resumeLink: `${adminOrigin.replace(/\/$/, '')}/website/api/resumes/file/${encodeURIComponent(resume.filename || filename)}`,
        applicationId: String(application.id),
      })

      if (!added) {
        console.warn('Google Sheets is not configured; job application was not added to the sheet')
      }
    } catch (error) {
      console.error('Failed to add job application to Google Sheet:', error)
    }

    try {
      await sendContactEmail({
        to: CAREERS_RECEIVER_EMAIL,
        email,
        subject: `New job application: ${job.title} - ${fullname}`,
        fields: {
          Job: job.title,
          'Full Name': fullname,
          Email: email,
          Phone: phonenumber,
          'Years of Experience': experience,
          'Current CTC': currentCtc || '-',
          'Expected CTC': expectedCtc,
          'Notice Period': noticePeriod,
          'Current Address': address || '-',
          'Application ID': String(application.id),
        },
        attachments: [{ filename, content: file.data, contentType: resumeType.mimetype }],
      })
    } catch (error) {
      console.error('Failed to send job application email:', error)
    }

    return Response.json(
      { success: true, message: 'Your application has been submitted successfully.' },
      { status: 201 },
    )
  } catch (error) {
    console.error('Error submitting job application:', error)

    return Response.json(
      { success: false, message: 'Failed to submit application' },
      { status: 500 },
    )
  }
}
