// Bind only to a separate spreadsheet editable exclusively by trusted publishers.
function onOpen() {
  SpreadsheetApp.getUi().createMenu('RCDL').addItem('Publish website','publishWebsite').addToUi()
}
function publishWebsite() {
  const ui = SpreadsheetApp.getUi()
  if (ui.alert('Request a production build using approved content?',ui.ButtonSet.YES_NO) !== ui.Button.YES) return
  ui.alert(requestBuild())
}
function requestBuild() {
  const lock = LockService.getScriptLock()
  if (!lock.tryLock(1000)) return 'Another request is in progress.'
  try {
    const p = PropertiesService.getScriptProperties()
    const url = p.getProperty('PAGES_HOOK')
    if (!/^https:\/\/api\.cloudflare\.com\/client\/v4\/pages\/webhooks\/deploy_hooks\/[A-Za-z0-9_-]+$/.test(url || '')) throw Error('Check PAGES_HOOK in project settings.')
    if (Date.now()-Number(p.getProperty('LAST_REQUEST_MS') || 0)<120000) return 'A build was requested recently. Check Deployments before retrying.'
    let res
    try { res = UrlFetchApp.fetch(url,{method:'post',followRedirects:false,muteHttpExceptions:true}) }
    catch { throw Error('Network error. Check Deployments before retrying.') }
    const code = res.getResponseCode()
    if (code<200 || code>=300) throw Error('Request failed with HTTP '+code)
    p.setProperty('LAST_REQUEST_MS',String(Date.now()))
    return 'Build requested. Check production Deployments and verify the live page.'
  } finally { lock.releaseLock() }
}
