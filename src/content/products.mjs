// Build-time input: validated rows, local ISO dates and processed image paths.
const yes = value => value === true || value === 'TRUE'
const active = row => row?.status === 'approved' && yes(row.visible)
const order = key => (a, b) => a.display_order - b.display_order ||
  a[key].localeCompare(b[key], 'en')

export function selectProducts({ Site, Home, ProductList, ProductDetail, Products,
  ProductPhotos }, today, imagePaths) {
  const enabled = (rows, section) => rows.some(r => r.section === section && active(r))
  if (!active(Site) || !enabled(ProductList, 'intro') || !enabled(ProductList, 'catalog') ||
      !enabled(ProductDetail, 'overview')) return { catalog: [], highlights: [] }

  const photos = new Map()
  if (enabled(ProductDetail, 'photos')) {
    for (const row of ProductPhotos.filter(active).sort(order('photo_id'))) {
      if (!yes(row.permission_confirmed)) continue
      const src = imagePaths.get(row.photo_id)
      if (!src) continue
      if (!photos.has(row.product_id)) photos.set(row.product_id, [])
      photos.get(row.product_id).push({ src, alt: row.alt_text, caption: row.caption })
    }
  }

  const block = Home.find(row => row.section === 'products' && active(row))
  const enquiry = enabled(ProductDetail, 'enquiry')
  const eligible = Products.filter(row => active(row) && row.review_by >= today)
    .sort(order('product_id'))
  const catalog = eligible.map(row => ({
    name: row.name, href: '/products/' + row.slug + '/', category: row.category,
    summary: row.summary, description: row.description, season: row.season,
    producer: yes(row.credit_approved) ? row.producer_credit : undefined,
    images: photos.get(row.product_id) ?? [],
    enquiry: enquiry ? 'mailto:' + Site.email + '?subject=' + encodeURIComponent(row.name) : undefined
  }))
  const highlights = block ? catalog.filter((_, i) =>
    !block.item_id || eligible[i].product_id === block.item_id
  ).slice(0, block.item_limit || catalog.length) : []
  return { catalog, highlights }
}
