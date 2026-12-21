import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadGoogleSheetTabs } from './google-sheets.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const schemaPath = path.join(root, 'publishing', 'content-schema.json')
const outputPath = path.join(root, 'src', 'generated', 'content.json')
const sheetUrl = process.env.RCDL_SHEET_URL || process.env.GOOGLE_SHEET_URL ||
  process.env.SHEET_URL || process.env.SPREADSHEET_URL

if (!sheetUrl) {
  throw new Error('Set RCDL_SHEET_URL to the Google Sheets URL. Repository CSV files are upload/export templates, not build inputs.')
}

const schema = JSON.parse(await readFile(schemaPath, 'utf8'))
if (schema.version !== 3) throw new Error(`Unsupported content schema version ${schema.version}`)

const tabs = await loadGoogleSheetTabs({
  url: sheetUrl,
  tabNames: Object.keys(schema.headers),
  headers: schema.headers,
  apiKey: process.env.GOOGLE_API_KEY,
})

const active = row => row?.status === 'approved' && row?.visible === 'TRUE'
const publicTabs = Object.fromEntries(
  Object.entries(tabs).map(([tab, rows]) => [tab, rows.filter(active)])
)
const siteRows = publicTabs.Site ?? []
if (siteRows.length !== 1) {
  throw new Error(`Site: expected exactly one approved visible row, found ${siteRows.length}`)
}

const output = {
  source: 'google-sheets',
  sheetUrl,
  tabs,
  public: publicTabs,
  site: siteRows[0],
}

await mkdir(path.dirname(outputPath), { recursive: true })
await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`)
console.log(`Built content snapshot from Google Sheets: ${Object.keys(tabs).length} tabs`)
