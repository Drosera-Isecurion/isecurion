// @vitest-environment node
import { generateKeyPairSync } from 'crypto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  APPLICATION_SHEET_HEADERS,
  appendApplicationToSheet,
  buildApplicationRow,
  departmentToTabName,
  findMatchingTab,
  type ApplicationSheetRow,
} from '@/services/googleSheets'

const row: ApplicationSheetRow = {
  appliedOn: new Date('2026-12-23T10:15:30.000Z'),
  jobTitle: 'Security Analyst',
  fullname: 'Asha Rao',
  email: 'asha@example.com',
  phonenumber: '+91 98765 43210',
  experience: '3.5',
  currentCtc: '',
  expectedCtc: '900000',
  noticePeriod: '30 days',
  address: '',
  resumeLink: 'https://cms.example.com/api/resumes/file/a.pdf',
  applicationId: 'abc123',
}

describe('departmentToTabName', () => {
  it('removes characters Google Sheets does not allow in tab names', () => {
    expect(departmentToTabName('  R&D / Security: [Red Team]*?  ')).toBe('R&D Security Red Team')
  })

  it('limits the name to 100 characters and falls back when empty', () => {
    expect(departmentToTabName('x'.repeat(150))).toHaveLength(100)
    expect(departmentToTabName(' /// ')).toBe('General')
  })
})

describe('findMatchingTab', () => {
  it('matches regardless of capitals', () => {
    expect(findMatchingTab(['Sheet1', 'SECURITY CONSULTANT'], 'Security Consultant')).toBe(
      'SECURITY CONSULTANT',
    )
    expect(findMatchingTab(['Sheet1'], 'Sales')).toBeUndefined()
  })
})

describe('buildApplicationRow', () => {
  it('has one value per header and fills optional blanks with a dash', () => {
    const values = buildApplicationRow(row)
    expect(values).toHaveLength(APPLICATION_SHEET_HEADERS.length)
    expect(values[0]).toBe('2026-12-23 10:15:30 UTC')
    expect(values[6]).toBe('-')
    expect(values[9]).toBe('-')
  })
})

describe('appendApplicationToSheet', () => {
  const calls: { url: string; method: string; body: any }[] = []
  let tabs: string[] = []

  beforeEach(() => {
    calls.length = 0
    const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 })
    // keep the real .env values out of the tests
    vi.stubEnv('GOOGLE_SHEET_ID', '')
    vi.stubEnv('GOOGLE_PRIVATE_KEY', '')
    vi.stubEnv('GOOGLE_SHEETS_SPREADSHEET_ID', 'sheet-id')
    vi.stubEnv('GOOGLE_SERVICE_ACCOUNT_EMAIL', 'bot@example.iam.gserviceaccount.com')
    vi.stubEnv(
      'GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY',
      privateKey.export({ type: 'pkcs8', format: 'pem' }).toString().replace(/\n/g, '\\n'),
    )

    vi.stubGlobal('fetch', async (url: string, init: RequestInit = {}) => {
      const method = init.method ?? 'GET'
      if (url.includes('oauth2.googleapis.com')) {
        return Response.json({ access_token: 'token', expires_in: 3600 })
      }
      calls.push({
        url,
        method,
        body: typeof init.body === 'string' ? JSON.parse(init.body) : undefined,
      })
      if (method === 'GET') {
        return Response.json({ sheets: tabs.map((title) => ({ properties: { title } })) })
      }
      return Response.json({})
    })
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('does nothing when Google Sheets is not configured', async () => {
    vi.stubEnv('GOOGLE_SHEETS_SPREADSHEET_ID', '')
    expect(await appendApplicationToSheet('Sales', row)).toBe(false)
    expect(calls).toHaveLength(0)
  })

  it('adds the row to the existing department tab', async () => {
    tabs = ['Sheet1', 'SECURITY CONSULTANT']
    expect(await appendApplicationToSheet('Security Consultant', row)).toBe(true)

    expect(calls).toHaveLength(2)
    expect(decodeURIComponent(calls[1].url)).toContain("'SECURITY CONSULTANT'!A1:append")
    expect(calls[1].url).toContain('valueInputOption=RAW')
    expect(calls[1].body.values).toEqual([buildApplicationRow(row)])
  })

  it('creates the tab with a header row for a new department', async () => {
    tabs = ['Sheet1']
    expect(await appendApplicationToSheet("People's Ops", row)).toBe(true)

    expect(calls).toHaveLength(3)
    expect(calls[1].url).toContain(':batchUpdate')
    expect(calls[1].body.requests[0].addSheet.properties.title).toBe("People's Ops")
    expect(decodeURIComponent(calls[2].url)).toContain("'People''s Ops'!A1:append")
    expect(calls[2].body.values).toEqual([APPLICATION_SHEET_HEADERS, buildApplicationRow(row)])
  })
})
