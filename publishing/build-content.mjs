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

if (!['public', 'private','sample'].includes(mode)) {
  throw new Error(`RCDL_SHEET_MODE must be sample, public or private; received ${mode}`)
}

if (!sheetUrl && mode !== 'sample') {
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

// Local review only. These private copies never enter a Sheets production build.
const previewPhotos=new Set()
if(mode==='sample'){
  for(const row of tabs.Photos){
    if(!/^[A-Za-z0-9_-]{10,150}$/.test(row.drive_file_id))continue
    try{
      await readFile(path.join(root,'.build/event-media',row.drive_file_id+'.webp'))
      previewPhotos.add(row.drive_file_id)
    }catch(error){if(error.code!=='ENOENT')throw error}
  }
}
const sanitize = (tab, rows) => rows
  .filter(active)
  .filter(row => tab !== 'Photos' || previewPhotos.has(row.drive_file_id) || row.permission_confirmed === 'TRUE')
  .filter(row => tab !== 'ProductPhotos' || row.permission_confirmed === 'TRUE')
  .map(row => {
    const sanitized = Object.fromEntries((publicFields[tab] ?? []).map(field => [field, row[field] ?? '']))
    if (tab === 'Products' && row.credit_approved !== 'TRUE') sanitized.producer_credit = ''
    if (tab === 'Contributions' && row.credit_approved !== 'TRUE') sanitized.public_credit = ''
    return sanitized
  })

for (const [tab, rows] of Object.entries(tabs)) {
  const idField = schema.headers[tab][0]
  const ids = rows.map(row => row[idField]).filter(Boolean)
  const duplicates = ids.filter((id, index) => ids.findIndex(candidate => candidate.toLowerCase() === id.toLowerCase()) !== index)
  if (duplicates.length) throw new Error(`${tab}: duplicate ${idField} values: ${[...new Set(duplicates)].join(', ')}`)

  for (const row of rows) {
    if (row.status && !schema.choices.status.includes(row.status)) {
      throw new Error(`${tab}: unsupported status "${row.status}"`)
    }
    if (row.visible && !schema.choices.visible.includes(row.visible)) {
      throw new Error(`${tab}: visible must be TRUE or FALSE`)
    }
    if (row.permission_confirmed && !schema.choices.permission_confirmed.includes(row.permission_confirmed)) {
      throw new Error(`${tab}: permission_confirmed must be TRUE or FALSE`)
    }
    if (row.credit_approved && !schema.choices.credit_approved.includes(row.credit_approved)) {
      throw new Error(`${tab}: credit_approved must be TRUE or FALSE`)
    }
  }
}

const publicTabs = Object.fromEntries(
  Object.entries(tabs).map(([tab, rows]) => [tab, sanitize(tab, rows)])
)

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
for (const event of publicTabs.Events ?? []) {
  if (!slugPattern.test(event.slug)) throw new Error(`Events/${event.event_id}: slug must be lowercase kebab-case`)
}
for (const product of publicTabs.Products ?? []) {
  if (!slugPattern.test(product.slug)) throw new Error(`Products/${product.product_id}: slug must be lowercase kebab-case`)
}

const eventIds = new Set((publicTabs.Events ?? []).map(row => row.event_id))
const productIds = new Set((publicTabs.Products ?? []).map(row => row.product_id))
for (const tab of ['Photos', 'Contributions', 'Updates', 'Needs']) {
  for (const row of publicTabs[tab] ?? []) {
    if (row.event_id && !tabs.Events.some(e=>e.event_id===row.event_id)) {
      throw new Error(`${tab}: unknown public event_id ${row.event_id}`)
    }
  }
}
for (const row of publicTabs.ProductPhotos ?? []) {
  if (row.product_id && !productIds.has(row.product_id)) {
    throw new Error(`ProductPhotos: unknown public product_id ${row.product_id}`)
  }
}

const siteRows = publicTabs.Site ?? []
if (siteRows.length !== 1) {
  throw new Error(`Site: expected exactly one approved visible row, found ${siteRows.length}`)
}

const sanitizedSite = siteRows[0]

// Resolve approved images only. Private originals are never placed in public/.
for(const tab of ['Contributions','Updates']) publicTabs[tab]=publicTabs[tab].filter(x=>eventIds.has(x.event_id))
const today = new Intl.DateTimeFormat('sv-SE',{timeZone:sanitizedSite.timezone}).format(new Date())
publicTabs.Products=publicTabs.Products.filter(p=>p.review_by>=today)
publicTabs.Needs=publicTabs.Needs.filter(n=>n.review_by>=today)
for(const rows of Object.values(publicTabs)) {
  rows.sort((a,b)=>Number(a.display_order||0)-Number(b.display_order||0))
  for(const r of rows) for(const k of ['destination_url','donate_url','privacy_url']) {
    if(r[k] && !/^(?:https:\/\/|\/(?![\/\\])|#|mailto:)/i.test(r[k])) throw Error('Unsafe destination in '+k)
  }
}
publicTabs.Events.sort((a,b)=>b.event_date.localeCompare(a.event_date)||b.local_time.localeCompare(a.local_time))
publicTabs.Updates.sort((a,b)=>b.update_date.localeCompare(a.update_date))
for(const tab of ['Photos','ProductPhotos']){
  const key=tab==='Photos'?'event_id':'product_id'
  const parents=tab==='Photos'?publicTabs.Events:publicTabs.Products
  publicTabs[tab]=publicTabs[tab].filter(p=>parents.some(r=>r[key]===p[key]))
  for(const photo of publicTabs[tab]){
    const id=tabs[tab].find(p=>p.photo_id===photo.photo_id).drive_file_id
    if(tab==='Photos' && previewPhotos.has(id)){
      photo.src='/event-preview/'+id+'.webp'
      continue
    }
    if(/^sample:(rice|nuts|tools)$/.test(id)){
      photo.src='/brand/'+id.slice(7)+'.webp'
      continue
    }
    if(/^sample:(rice|library|canal|health|lamps|nuts|tools)$/.test(id)){
      photo.src='/illustrations/'+id.slice(7)+'.svg'
      continue
    }
    if(!/^[A-Za-z0-9_-]{10,150}$/.test(id)) throw Error('Invalid image ID for '+photo.photo_id)
    const response=await fetch('https://drive.google.com/thumbnail?id='+id+'&sz=w1200',{signal:AbortSignal.timeout(20000)})
    if(!response.ok || !/^image\/(jpeg|png|webp)/.test(response.headers.get('content-type')||'')) throw Error('Cannot read approved photo '+photo.photo_id)
    const bytes=Buffer.from(await response.arrayBuffer())
    if(bytes.length>5000000) throw Error('Image too large')
    photo.src='data:'+response.headers.get('content-type')+';base64,'+bytes.toString('base64')
  }
}

const output = {
  source: mode==='sample'?'sample':'google-sheets',
  mode,
  public: publicTabs,
  site: sanitizedSite,
}

await mkdir(path.dirname(outputPath), { recursive: true })
await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`)
console.log(`Built ${mode} Google Sheets snapshot: ${Object.keys(tabs).length} tabs`)
