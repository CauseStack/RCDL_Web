import test from 'node:test'
import assert from 'node:assert/strict'
import { homeStories } from '../src/content/home-cards.mjs'

const events=['E001','E002','E003','E004'].map(event_id=>({event_id,title:event_id,summary:'Story'}))
const card=item_id=>({section:'card',item_id,item_limit:'1'})
test('Home_4 does not truncate Home_5 or Home_6 and overrides stay local',()=>{
  const blocks=[{section:'featured',item_id:'E001'},card('E003'),
    {...card('E003'),heading:'Recent event',body:'Test for a recent event'},card('')]
  const result=homeStories(blocks,events)
  const cards=result.get(blocks[1])
  assert.deepEqual(cards.map(c=>c.event_id),['E003','E003','E002'])
  assert.deepEqual(cards.map(c=>c.title),['E003','Recent event','E002'])
  assert.equal(cards[1].summary,'Test for a recent event')
  assert.equal(events[2].summary,'Story')
  assert.equal(result.size,2)
})
test('automatic picks reserve later pins, respect section order and stop when exhausted',()=>{
  const blocks=[card(''),card('E001'),{section:'metrics'},card(''),card('')]
  const result=homeStories(blocks,events.slice(0,3))
  assert.deepEqual(result.get(blocks[0]).map(r=>r.event_id),['E002','E001'])
  assert.deepEqual(result.get(blocks[3]).map(r=>r.event_id),['E003'])
})
