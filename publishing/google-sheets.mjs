import { readFile } from 'node:fs/promises'
import { createSign } from 'node:crypto'

const parseCsv = text => {
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  text = text.replace(/^\uFEFF/, '')

  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"'
        i++
      } else if (char === '"') {
        quoted = false
      } else {
        field += char
      }
    } else if (char === '"') {
      quoted = true
    } else if (char === ',') {
      row.push(field)
      field = ''
    } else if (char === '\n') {
      row.push(field.replace(/\r$/, ''))
      if (row.some(value => value !== '')) rows.push(row)
      row = []
      field = ''
    } else {
      field += char
    }
  }

  if (field !== '' || row.length) {
    row.push(field.replace(/\r$/, ''))
    if (row.some(value => value !== '')) rows.push(row)
  }
  return rows
}

const csvRecords = (text, tab) => {
  const rows = parseCsv(text)
  if (!rows.length) throw new Error(`${tab}: Google Sheets returned no header row`)
  const headers = rows.shift()
  return rows.map((values, index) => {
    if (values.length !== headers.length) {
      throw new Error(`${tab}: row ${index + 2} has ${values.length} columns; expected ${headers.length}`)
    }
    return Object.fromEntries(headers.map((header, column) => [header, values[column] ?? '']))
  })
}

const getSheetId = url => {
  const match = url.match(/\/spreadsheets\/d\/(?:e\/)?([^/?#]+)/)
  if (!match) throw new Error('RCDL_SHEET_URL/SPREADSHEET_URL must contain /spreadsheets/d/<id>/')
  return match[1]
}

const validHeaders = (text, expected) => {
  const rows = parseCsv(text)
  const headers = rows[0] ?? []
  return headers.length === expected.length &&
    headers.every((header, index) => header === expected[index])
}

const encodeJson = value => Buffer.from(JSON.stringify(value)).toString('base64url')
const signJwt = (credentials, now = Math.floor(Date.now() / 1000)) => {
  const header = encodeJson({ alg: 'RS256', typ: 'JWT' })
  const payload = encodeJson({
    iss: credentials.client_email,
    scope: 'https://www.googleapis.com/auth/spreadsheets.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  })
  const unsigned = `${header}.${payload}`
  const sign = createSign('RSA-SHA256')
  sign.update(unsigned)
  sign.end()
  return `${unsigned}.${sign.sign(credentials.private_key).toString('base64url')}`
}

let serviceAccountToken
const getPrivateAccessToken = async ({ accessToken, credentialsJson, credentialsFile }) => {
  if (accessToken) return accessToken
  if (serviceAccountToken) return serviceAccountToken

  let credentials
  if (credentialsJson) {
    credentials = JSON.parse(credentialsJson)
  } else if (credentialsFile) {
    credentials = JSON.parse(await readFile(credentialsFile, 'utf8'))
  } else {
    throw new Error('Private sheet builds require GOOGLE_ACCESS_TOKEN or GOOGLE_SERVICE_ACCOUNT_JSON (or GOOGLE_SERVICE_ACCOUNT_FILE).')
  }
  if (!credentials.client_email || !credentials.private_key) {
    throw new Error('Google service-account credentials need client_email and private_key.')
  }

  const assertion = signJwt(credentials)
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  })
  const payload = await response.json()
  if (!response.ok || !payload.access_token) {
    throw new Error(`Google service-account token request failed: ${payload.error_description || payload.error || response.status}`)
  }
  serviceAccountToken = payload.access_token
  return serviceAccountToken
}

const apiValuesToCsv = (values, expected) => values.map(row => {
  const padded = [...row]
  while (padded.length < expected.length) padded.push('')
  return padded.slice(0, expected.length).map(value => {
    const text = String(value ?? '')
    return '"' + text.replace(/"/g, '""').replace(/\r?\n/g, ' ') + '"'
  }).join(',')
}).join('\n')

const fetchPrivateTabCsv = async ({ id, tab, expected, auth }) => {
  const accessToken = await getPrivateAccessToken(auth)
  const url =
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(id)}/values/` +
    `${encodeURIComponent(tab)}?majorDimension=ROWS`
  const response = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } })
  const payload = await response.json()
  if (!response.ok) {
    throw new Error(`${tab}: Google Sheets API returned ${response.status}: ${payload.error?.message || response.statusText}`)
  }
  const values = payload.values
  if (!Array.isArray(values) || !values.length) throw new Error(`${tab}: Google Sheets API returned no values`)
  const text = apiValuesToCsv(values, expected)
  if (!validHeaders(text, expected)) throw new Error(`${tab}: sheet headers do not match publishing/content-schema.json`)
  return text
}

const fetchPublicTabCsv = async ({ id, tab, apiKey, expected }) => {
  const gvizUrl =
    `https://docs.google.com/spreadsheets/d/${encodeURIComponent(id)}/gviz/tq` +
    `?tqx=out:csv&sheet=${encodeURIComponent(tab)}`
  let response = await fetch(gvizUrl)
  if (response.ok) {
    const text = await response.text()
    if (validHeaders(text, expected)) return text
  }

  if (apiKey) {
    const apiUrl =
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(id)}/values/` +
      `${encodeURIComponent(tab)}?key=${encodeURIComponent(apiKey)}&majorDimension=ROWS`
    response = await fetch(apiUrl)
    if (response.ok) {
      const payload = await response.json()
      const values = payload.values
      if (!Array.isArray(values) || !values.length) throw new Error(`${tab}: Google Sheets API returned no values`)
      const text = apiValuesToCsv(values, expected)
      if (!validHeaders(text, expected)) throw new Error(`${tab}: Google Sheets API headers do not match publishing/content-schema.json`)
      return text
    }
  }

  throw new Error(
    `${tab}: the public sheet URL did not return readable tab headers. ` +
    'Set sharing to Anyone with the link: Viewer, use exact tab names, or provide GOOGLE_API_KEY.'
  )
}

export const loadGoogleSheetTabs = async ({
  url,
  tabNames,
  headers,
  mode = 'public',
  apiKey,
  accessToken,
  serviceAccountJson,
  serviceAccountFile,
}) => {
  const id = getSheetId(url)
  const tabs = {}
  for (const tab of tabNames) {
    const expected = headers[tab]
    const text = mode === 'private'
      ? await fetchPrivateTabCsv({
          id,
          tab,
          expected,
          auth: { accessToken, credentialsJson: serviceAccountJson, credentialsFile: serviceAccountFile },
        })
      : await fetchPublicTabCsv({ id, tab, apiKey, expected })
    const rows = parseCsv(text)
    const returnedHeaders = rows.shift() ?? []
    if (returnedHeaders.length !== expected.length ||
        returnedHeaders.some((header, index) => header !== expected[index])) {
      throw new Error(`${tab}: sheet headers do not match publishing/content-schema.json`)
    }
    tabs[tab] = csvRecords(text, tab)
  }
  return tabs
}

// A single imported CSV uses one table discriminator per row.
export function splitContent(text, headers) {
  const fields = parseCsv(text)[0] ?? []
  if (fields[0] !== 'table' || new Set(fields).size !== fields.length)
    throw Error('Import village.csv into the first tab without changing headers')
  const result = Object.fromEntries(Object.keys(headers).map(key => [key, []]))
  for (const name of new Set(Object.values(headers).flat()))
    if (!fields.includes(name)) throw Error('Missing CSV column: '+name)
  for (const row of csvRecords(text, 'Content')) {
    if (!Object.hasOwn(headers,row.table)) throw Error('Unknown table: '+row.table)
    result[row.table].push(Object.fromEntries(headers[row.table].map(k=>[k,row[k]])))
  }
  return result
}

export async function loadContent(options) {
  if (options.mode === 'sample')
    return splitContent(await readFile(new URL('./village.csv',import.meta.url),'utf8'),options.headers)
  if (options.mode === 'public') {
    const id=getSheetId(options.url)
    const gid=options.url.match(/[#?&]gid=(\d+)/)?.[1]
    const response=await fetch('https://docs.google.com/spreadsheets/d/'+id+'/export?format=csv'+(gid?'&gid='+gid:''))
    if (response.ok) {
      const csv=await response.text()
      if (parseCsv(csv)[0]?.[0]==='table') return splitContent(csv,options.headers)
    }
  }
  return loadGoogleSheetTabs(options)
}
