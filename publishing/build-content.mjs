import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadGoogleSheetTabs } from './google-sheets.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const schemaPath = path.join(root, 'publishing', 'content-schema.json')
const outputPath = path.join(root, 'src', 'generated', 'content.json')
const sheetUrl = process.env.RCDL_SHEET_URL || process.env.GOOGLE_SHEET_URL ||
  process.env.SHEET_URL || process.env.SPREADSHEET_URL
const modeArgIndex = process.argv.indexOf('--mode')
const mode = modeArgIndex >= 0 ? process.argv[modeArgIndex + 1] :
  process.env.RCDL_SHEET_MODE || 'public'

if (!['public', 'private'].includes(mode)) {
  throw new Error(`RCDL_SHEET_MODE must be public or private; received ${mode}`)
}

if (!sheetUrl) {
  throw new Error('Set RCDL_SHEET_URL to the Google Sheets URL. Repository CSV files are upload/export templates, not build inputs.')
}

const schema = JSON.parse(await readFile(schemaPath, 'utf8'))
if (schema.version !== 3) throw new Error(`Unsupported content schema version ${schema.version}`)

const tabs = await loadGoogleSheetTabs({
  url: sheetUrl,
  tabNames: Object.keys(schema.headers),
  headers: schema.headers,
  mode,
  apiKey: process.env.GOOGLE_API_KEY,
  accessToken: process.env.GOOGLE_ACCESS_TOKEN,
  serviceAccountJson: process.env.GOOGLE_SERVICE_ACCOUNT_JSON,
  serviceAccountFile: process.env.GOOGLE_SERVICE_ACCOUNT_FILE,
})

const active = row => row?.status === 'approved' && row?.visible === 'TRUE'
const publicFields = {
  Site: ['public_name','village_name','motto','timezone','locale','email','donate_url','donate_label','privacy_url'],
  Navigation: ['area','display_order','label','destination_url'],
  Home: ['block_id','section','display_order','item_id','heading','body','button_label','destination_url','item_limit'],
  EventList: ['block_id','section','display_order','item_id','heading','body','button_label','destination_url','item_limit'],
  EventDetail: ['block_id','section','display_order','item_id','heading','body','button_label','destination_url','item_limit'],
  Events: ['event_id','title','slug','event_date','local_time','public_place','summary','description','impact_value','impact_unit'],
  Photos: ['photo_id','event_id','display_order','alt_text','caption','permission_confirmed'],
  Products: ['product_id','slug','name','category','summary','description','season','producer_credit','credit_approved','display_order','review_by'],
  ProductPhotos: ['photo_id','product_id','display_order','alt_text','caption','permission_confirmed'],
  ProductList: ['block_id','section','display_order','item_id','heading','body','button_label','destination_url','item_limit'],
  ProductDetail: ['block_id','section','display_order','item_id','heading','body','button_label','destination_url','item_limit'],
  Support: ['block_id','section','display_order','item_id','heading','body','button_label','destination_url','item_limit'],
  About: ['block_id','section','display_order','item_id','heading','body','button_label','destination_url','item_limit'],
  Gallery: ['block_id','section','display_order','item_id','heading','body','button_label','destination_url','item_limit'],
  Reports: ['block_id','section','display_order','item_id','heading','body','button_label','destination_url','item_limit'],
  Metrics: ['metric_id','label','mode','value','period_start','as_of','display_order'],
  Contributions: ['contribution_id','event_id','type','public_description','public_credit','credit_approved'],
  Updates: ['update_id','event_id','update_date','impact_summary'],
  Needs: ['need_id','event_id','title','type','description','destination_url','review_by','display_order'],
  Documents: ['document_id','title','report_year','destination_url'],
}

const sanitize = (tab, rows) => rows
  .filter(active)
  .map(row => Object.fromEntries((publicFields[tab] ?? []).map(field => [field, row[field] ?? ''])))

for (const [tab, rows] of Object.entries(tabs)) {
  const idField = schema.headers[tab][0]
  const ids = rows.map(row => row[idField]).filter(Boolean)
  const duplicates = ids.filter((id, index) => ids.findIndex(candidate => candidate.toLowerCase() === id.toLowerCase()) !== index)
  if (duplicates.length) throw new Error(`${tab}: duplicate ${idField} values: ${[...new Set(duplicates)].join(', ')}`)
}

const publicTabs = Object.fromEntries(
  Object.entries(tabs).map(([tab, rows]) => [tab, sanitize(tab, rows)])
)
const siteRows = publicTabs.Site ?? []
if (siteRows.length !== 1) {
  throw new Error(`Site: expected exactly one approved visible row, found ${siteRows.length}`)
}

const sanitizedSite = siteRows[0]

const output = {
  source: 'google-sheets',
  mode,
  public: publicTabs,
  site: sanitizedSite,
}

await mkdir(path.dirname(outputPath), { recursive: true })
await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`)
console.log(`Built ${mode} Google Sheets snapshot: ${Object.keys(tabs).length} tabs`)
