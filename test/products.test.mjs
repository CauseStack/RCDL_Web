import test from 'node:test'
import assert from 'node:assert/strict'
import { selectProducts } from '../src/content/products.mjs'

const today = '2026-06-01'
const active = { status: 'approved', visible: 'TRUE' }
const sections = (...names) => names.map(section => ({ section, ...active }))
const product = { ...active, product_id: 'P1', name: 'A & B', slug: 'a-b',
  review_by: today, display_order: 2, producer_credit: 'Private', credit_approved: 'FALSE' }
const photo = { ...active, photo_id: 'X', product_id: 'P1', permission_confirmed: true,
  drive_file_id: 'Private', alt_text: 'Crop' }
const select = changes => selectProducts({
  Site: { ...active, email: 'info@example.org' }, Home: sections('products'),
  ProductList: sections('intro', 'catalog'), ProductDetail: sections('overview', 'photos', 'enquiry'),
  Products: [product], ProductPhotos: [photo], ...changes
}, today, new Map([['X', '/crop.webp']]))

test('review date is inclusive and public output excludes private fields', () => {
  const result = select({})
  assert.doesNotMatch(JSON.stringify(result), /Private/)
  assert.equal(result.catalog[0].images[0].src, '/crop.webp')
  assert.equal(result.catalog[0].enquiry, 'mailto:info@example.org?subject=A%20%26%20B')
})
test('hidden, draft and expired listings leave no cards or images', () => {
  for (const change of [{ visible: 'FALSE' }, { status: 'draft' }, { review_by: '2026-05-31' }])
    assert.deepEqual(select({ Products: [{ ...product, ...change }] }), { catalog: [], highlights: [] })
  assert.equal(select({ ProductList: [] }).catalog.length, 0)
})
test('unapproved photos and event photos stay out of the catalog', () => {
  const result = select({ ProductPhotos: [{ ...photo, permission_confirmed: 'FALSE' }],
    Photos: [photo], ProductDetail: sections('overview', 'photos') })
  assert.deepEqual(result.catalog[0].images, [])
  assert.equal(result.catalog[0].enquiry, undefined)
})
test('a pinned homepage product does not reorder the catalog', () => {
  const result = select({ Products: [product, { ...product, product_id: 'P2',
    display_order: 1, slug: 'second' }], Home: [{ ...active, section: 'products', item_id: 'P1' }] })
  assert.equal(result.catalog[0].href, '/products/second/')
  assert.deepEqual(result.highlights, [result.catalog[1]])
})
