import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {loadContent,splitContent} from '../publishing/google-sheets.mjs'
const {headers}=JSON.parse(await readFile(new URL('../publishing/content-schema.json',import.meta.url)))
const csv=await readFile(new URL('../publishing/village.csv',import.meta.url),'utf8')
test('combined sheet export matches the offline sample and covers every table',async t=>{
 t.mock.method(globalThis,'fetch',async url=>{
   assert.match(url,/export\?format=csv&gid=42$/)
   return new Response('\uFEFF'+csv.replaceAll('\n','\r\n'))
 })
 const data=await loadContent({headers,mode:'public',url:'https://docs.google.com/spreadsheets/d/test/edit#gid=42'})
 assert.deepEqual(data,await loadContent({headers,mode:'sample'}))
 for(const key of Object.keys(headers))assert.ok(data[key].length,key)
 for(const image of data.ProductPhotos){
   const file=image.drive_file_id.split(':')[1]
   await readFile(new URL('../public/brand/'+file+'.webp',import.meta.url))
 }
})
test('reject malformed content before publishing',()=>{
 assert.throws(()=>splitContent(csv.replace('"table"','"wrong"'),headers))
 assert.throws(()=>splitContent(csv.replace('"Home"','"Unknown"'),headers))
})
