import { readFile, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sheetsDir = path.join(root, 'publishing', 'sheets')
const schemaPath = path.join(root, 'publishing', 'content-schema.json')
const outputPath = path.join(root, 'src', 'generated', 'content.json')

const sheetUrl = process.env.RCDL_SHEET_URL || process.env.GOOGLE_SHEET_URL ||
  process.env.SHEET_URL || process.env.SPREADSHEET_URL

const csvParser = text => {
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

const records = (text, tab) => {
  const rows = csvParser(text)
  if (!rows.length) throw new Error(`${tab}: CSV is empty`)
  const headers = rows.shift()
  return rows.map((values, index) => {
    if (values.length !== headers.length) {
      throw new Error(`${tab}: row ${index + 2} has ${values.length} columns; expected ${headers.length}`)
    }
    return Object.fromEntries(headers.map((header, column) => [header, values[column] ?? '']))
  })
}

const sheetId = url => {
  if (!url) return null
  const match = url.match(/\/spreadsheets\/d\/(?:e\/)?([^/?#]+)/)
  if (!match) throw new Error('RCDL_SHEET_URL/SPREADSHEET_URL must contain /spreadsheets/d/<id>/')
  return match[1]
}

const fetchGoogleTab = async (id, tab) => {
  const gviz = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(id)}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tab)}`
  let response = await fetch(gviz)
  if (response.ok) return response.text()

  if (process.env.GOOGLE_API_KEY) {
    const api = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(id)}/values/${encodeURIComponent(tab)}?key=${encodeURIComponent(process.env.GOOGLE_API_KEY)}`
    response = await fetch(api)
    if (response.ok) {
      const payload = await response.json()
      const values = payload.values
      if (!Array.isArray(values) || !values.length) throw new Error(`${tab}: Google Sheets API returned no values`)
      return values.map(row => row.map(value => {
        const text = String(value ?? '')
        return '"' + text.replace(/"/g, '""').replace(/\r?\n/g, ' ') + '"'
      }).join(',')).join('\n')
    }
  }
  throw new Error(`${tab}: Google Sheets returned ${response.status} ${response.statusText}`)
}

const active = row => row?.status === 'approved' && row?.visible === 'TRUE'

const schema = JSON.parse(await readFile(schemaPath, 'utf8'))
if (schema.version !== 3) throw new Error(`Unsupported content schema version ${schema.version}`)

const tabs = {}
const id = sheetId(sheetUrl)
for (const tab of Object.keys(schema.headers)) {
  let text
  if (sheetUrl) {
    text = await fetchGoogleTab(id, tab)
  } else {
    text = await readFile(path.join(sheetsDir, `${tab}.csv`), 'utf8')
  }
  const rows = records(text, tab)
  const headers = Object.keys(rows[0] ?? Object.fromEntries(schema.headers[tab].map(header => [header, ''])))
  const expected = schema.headers[tab]
  if (headers.length !== expected.length || headers.some((header, index) => header !== expected[index])) {
    throw new Error(`${tab}: headers do not match schema`)
  }
  tabs[tab] = rows
}

const eligibleTabs = Object.fromEntries(Object.entries(tabs).map(([tab, rows]) => [tab, rows.filter(active)]))
const siteRows = eligibleTabs.Site
if (siteRows.length !== 1) throw new Error(`Site: expected exactly one approved visible row, found ${siteRows.length}`)

const output = {
  source: sheetUrl ? 'google-sheets' : 'repository-csv',
  sheetUrl: sheetUrl || null,
  tabs,
  public: eligibleTabs,
  site: siteRows[0],
}

await mkdir(path.dirname(outputPath), { recursive: true })
await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`)
console.log(`Built content snapshot from ${output.source}: ${Object.keys(tabs).length} tabs`)
