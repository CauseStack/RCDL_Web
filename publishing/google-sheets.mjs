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

const fetchTabCsv = async ({ id, tab, apiKey }) => {
  const gvizUrl =
    `https://docs.google.com/spreadsheets/d/${encodeURIComponent(id)}/gviz/tq` +
    `?tqx=out:csv&sheet=${encodeURIComponent(tab)}`
  let response = await fetch(gvizUrl)
  if (response.ok) return response.text()

  if (apiKey) {
    const apiUrl =
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(id)}/values/` +
      `${encodeURIComponent(tab)}?key=${encodeURIComponent(apiKey)}`
    response = await fetch(apiUrl)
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

  throw new Error(
    `${tab}: Google Sheets returned ${response.status} ${response.statusText}. ` +
    'Share the sheet for anyone-with-the-link read access or configure authorized API access.'
  )
}

export const loadGoogleSheetTabs = async ({ url, tabNames, headers, apiKey }) => {
  const id = getSheetId(url)
  const tabs = {}
  for (const tab of tabNames) {
    const text = await fetchTabCsv({ id, tab, apiKey })
    const rows = parseCsv(text)
    if (!rows.length) throw new Error(`${tab}: Google Sheets returned no header row`)
    const returnedHeaders = rows.shift()
    const expected = headers[tab]
    if (returnedHeaders.length !== expected.length ||
        returnedHeaders.some((header, index) => header !== expected[index])) {
      throw new Error(`${tab}: sheet headers do not match publishing/content-schema.json`)
    }
    tabs[tab] = csvRecords(text, tab)
  }
  return tabs
}
