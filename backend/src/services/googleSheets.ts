import { createSign } from 'crypto'

// Writes job applications to a Google Sheet, one tab per Department / Role Category.
// Uses a Google service account; the sheet must be shared with that account as Editor.

const SHEETS_API = 'https://sheets.googleapis.com/v4/spreadsheets'
const TOKEN_URL = 'https://oauth2.googleapis.com/token'
const SCOPE = 'https://www.googleapis.com/auth/spreadsheets'
const REQUEST_TIMEOUT_MS = 10_000
const MAX_TAB_NAME_LENGTH = 100
const FALLBACK_TAB_NAME = 'General'

export const APPLICATION_SHEET_HEADERS = [
  'Applied On',
  'Job Title',
  'Full Name',
  'Email',
  'Phone',
  'Years of Experience',
  'Current CTC',
  'Expected CTC',
  'Notice Period',
  'Current Address',
  'Resume',
  'Application ID',
]

export type ApplicationSheetRow = {
  appliedOn: Date
  jobTitle: string
  fullname: string
  email: string
  phonenumber: string
  experience: string
  currentCtc: string
  expectedCtc: string
  noticePeriod: string
  address: string
  resumeLink: string
  applicationId: string
}

type SheetsConfig = {
  spreadsheetId: string
  clientEmail: string
  privateKey: string
}

function getConfig(): SheetsConfig | null {
  // the shorter names are accepted too
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID || process.env.GOOGLE_SHEET_ID
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
  // env files store the key on one line with literal \n
  const privateKey = (
    process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY || process.env.GOOGLE_PRIVATE_KEY
  )?.replace(/\\n/g, '\n')

  if (!spreadsheetId || !clientEmail || !privateKey) return null
  return { spreadsheetId, clientEmail, privateKey }
}

/** Turns a department into a valid tab name: no [ ] * ? : / \ and at most 100 characters. */
export function departmentToTabName(department: string): string {
  const name = department
    .replace(/[[\]*?:/\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^'+|'+$/g, '')
    .slice(0, MAX_TAB_NAME_LENGTH)
    .trim()

  return name || FALLBACK_TAB_NAME
}

/** Finds a tab with the same name, ignoring capitals, so "Sales" and "SALES" share one tab. */
export function findMatchingTab(existingTabs: string[], tabName: string): string | undefined {
  const wanted = tabName.toLowerCase()
  return existingTabs.find((title) => title.trim().toLowerCase() === wanted)
}

export function buildApplicationRow(row: ApplicationSheetRow): string[] {
  return [
    row.appliedOn.toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
    row.jobTitle,
    row.fullname,
    row.email,
    row.phonenumber,
    row.experience,
    row.currentCtc || '-',
    row.expectedCtc,
    row.noticePeriod,
    row.address || '-',
    row.resumeLink,
    row.applicationId,
  ]
}

function base64url(input: string): string {
  return Buffer.from(input).toString('base64url')
}

let cachedToken: { value: string; expiresAt: number } | null = null

async function getAccessToken(config: SheetsConfig): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) {
    return cachedToken.value
  }

  const now = Math.floor(Date.now() / 1000)
  const unsigned = [
    base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' })),
    base64url(
      JSON.stringify({
        iss: config.clientEmail,
        scope: SCOPE,
        aud: TOKEN_URL,
        iat: now,
        exp: now + 3600,
      }),
    ),
  ].join('.')

  const signature = createSign('RSA-SHA256').update(unsigned).sign(config.privateKey, 'base64url')

  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${signature}`,
    }),
    cache: 'no-store',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })

  if (!response.ok) {
    throw new Error(`Google sign-in failed (${response.status}): ${await response.text()}`)
  }

  const result = (await response.json()) as { access_token: string; expires_in: number }
  cachedToken = { value: result.access_token, expiresAt: Date.now() + result.expires_in * 1000 }
  return result.access_token
}

async function sheetsRequest(
  config: SheetsConfig,
  path: string,
  init?: { method: string; body: unknown },
): Promise<Response> {
  const token = await getAccessToken(config)

  return fetch(`${SHEETS_API}/${config.spreadsheetId}${path}`, {
    method: init?.method ?? 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: init ? JSON.stringify(init.body) : undefined,
    cache: 'no-store',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })
}

async function failure(action: string, response: Response): Promise<Error> {
  return new Error(`Google Sheets: ${action} failed (${response.status}): ${await response.text()}`)
}

async function listTabs(config: SheetsConfig): Promise<string[]> {
  const response = await sheetsRequest(config, '?fields=sheets.properties.title')
  if (!response.ok) throw await failure('reading tabs', response)

  const result = (await response.json()) as { sheets?: { properties: { title: string } }[] }
  return (result.sheets ?? []).map((sheet) => sheet.properties.title)
}

async function appendRows(config: SheetsConfig, tab: string, rows: string[][]): Promise<void> {
  const range = encodeURIComponent(`'${tab.replace(/'/g, "''")}'!A1`)

  // RAW stores every value as plain text, so applicant input can never run as a formula
  const response = await sheetsRequest(
    config,
    `/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    { method: 'POST', body: { values: rows } },
  )

  if (!response.ok) throw await failure('adding the row', response)
}

/** Creates the tab. Returns false if it already exists (two applications raced to create it). */
async function createTab(config: SheetsConfig, tab: string): Promise<boolean> {
  const response = await sheetsRequest(config, ':batchUpdate', {
    method: 'POST',
    body: {
      requests: [
        {
          addSheet: {
            properties: { title: tab, gridProperties: { frozenRowCount: 1 } },
          },
        },
      ],
    },
  })

  if (response.ok) return true

  const body = await response.text()
  if (response.status === 400 && body.includes('already exists')) return false

  throw new Error(`Google Sheets: creating the tab failed (${response.status}): ${body}`)
}

/**
 * Adds one application as a row in the tab for its department,
 * creating the tab (with a header row) the first time that department is used.
 * Returns false when Google Sheets is not configured.
 */
export async function appendApplicationToSheet(
  department: string,
  row: ApplicationSheetRow,
): Promise<boolean> {
  const config = getConfig()
  if (!config) return false

  const tabName = departmentToTabName(department)
  const values = buildApplicationRow(row)

  const existingTab = findMatchingTab(await listTabs(config), tabName)

  if (existingTab) {
    await appendRows(config, existingTab, [values])
    return true
  }

  const created = await createTab(config, tabName)
  await appendRows(config, tabName, created ? [APPLICATION_SHEET_HEADERS, values] : [values])
  return true
}
