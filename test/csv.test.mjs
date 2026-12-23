import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {loadGoogleSheetTabs} from '../publishing/google-sheets.mjs'

const {headers}=JSON.parse(await readFile(new URL('../publishing/content-schema.json',import.meta.url)))
const settings={headers,tabNames:Object.keys(headers),url:'https://docs.google.com/spreadsheets/d/test/edit#gid=42'}
const csv=tab=>readFile(new URL('../publishing/sheets/'+tab+'.csv',import.meta.url),'utf8')

test('one spreadsheet URL reads each named tab, independent of gid',async t=>{
  const seen=[]
  t.mock.method(globalThis,'fetch',async url=>{
    const query=new URL(url).searchParams
    assert.equal(query.get('headers'),'1')
    const tab=query.get('sheet')
    seen.push(tab)
    return new Response('\uFEFF'+(await csv(tab)).replace(/\r?\n/g,'\r\n'))
  })
  const data=await loadGoogleSheetTabs(settings)
  assert.deepEqual(seen,settings.tabNames)
  assert.equal(seen.length,20)
  assert.deepEqual(data,await loadGoogleSheetTabs({...settings,mode:'sample'}))
  for(const image of data.ProductPhotos){
    const file=image.drive_file_id.split(':')[1]
    await readFile(new URL('../public/brand/'+file+'.webp',import.meta.url))
  }
})

test('private API reads named tabs and normalizes checkbox values',async t=>{
  t.mock.method(globalThis,'fetch',async url=>{
    assert.match(url,/values\/Site\?/)
    return Response.json({values:[headers.Site,headers.Site.map(k=>k==='visible'?true:'')]})
  })
  const result=await loadGoogleSheetTabs({...settings,mode:'private',tabNames:['Site'],accessToken:'test'})
  assert.equal(result.Site[0].visible,'TRUE')
})

test('missing tab or incorrect header cannot silently load local rows',async t=>{
  t.mock.method(globalThis,'fetch',async()=>new Response('bad,header'))
  await assert.rejects(loadGoogleSheetTabs(settings),/Site:/)
})
