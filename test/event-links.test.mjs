import test from 'node:test'
import assert from 'node:assert/strict'
import {checkLinks,contributionRows} from '../src/content/event-links.mjs'

const gifts = [
  {contribution_id:'C01',event_id:'E002',public_description:'Weighing machines'},
  {contribution_id:'C02',event_id:'E001'},
  {contribution_id:'C03',event_id:'E002',public_credit:''}
]
test('ED_3 shows every matching gift, including anonymous gifts, on the right event',()=>{
  assert.deepEqual(contributionRows(gifts,'E002',{}),[gifts[0],gifts[2]])
  assert.deepEqual(contributionRows(gifts,'E001',{}),[gifts[1]])
  assert.deepEqual(contributionRows(gifts,'E003',{}),[])
  assert.deepEqual(contributionRows(gifts,'E002',{item_id:'C03'}),[gifts[2]])
  assert.deepEqual(contributionRows(gifts,'E002',{item_id:'E002',item_limit:'1'}),[gifts[0]])
  assert.deepEqual(contributionRows(gifts,'E001',{item_id:'C01'}),[])
})
function fixture(){
  return {Events:[{event_id:'E001',slug:'one'},{event_id:'E002',slug:'two'}],
    Products:[{product_id:'P1',slug:'tools'}],Photos:[],Updates:[],Contributions:gifts,
    Needs:[{event_id:''}],ProductPhotos:[{photo_id:'PP1',product_id:'P1'}]}
}
test('hiding a parent suppresses gifts and photos without breaking other pages',()=>{
  const live=fixture()
  live.Events.pop()
  live.Products=[]
  checkLinks(fixture(),live)
  assert.deepEqual(live.Contributions,[gifts[1]])
  assert.deepEqual(live.ProductPhotos,[])
  assert.equal(live.Needs.length,1)
})
test('invalid links identify the contribution and duplicate slugs are rejected',()=>{
  for(const event_id of ['', 'missing']){
    const live=fixture()
    live.Contributions=[{contribution_id:'C99',event_id}]
    assert.throws(()=>checkLinks(fixture(),live),/Contributions\/C99: check event_id/)
  }
  const live=fixture()
  live.Events[1].slug='one'
  assert.throws(()=>checkLinks(fixture(),live),/duplicate slug/)
})
