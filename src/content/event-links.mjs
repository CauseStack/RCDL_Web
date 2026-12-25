// Resolve row links before rendering. Only public parents may contribute child rows.
export function checkLinks(tabs, published) {
  for (const name of ['Events','Products']) {
    const slugs = new Set()
    for (const row of published[name]) {
      if (slugs.has(row.slug)) throw Error(name + ': duplicate slug ' + row.slug)
      slugs.add(row.slug)
    }
  }
  for (const name of ['Photos','Contributions','Updates','Needs','ProductPhotos']) {
    const product = name === 'ProductPhotos'
    const field = product ? 'product_id' : 'event_id'
    const parent = product ? 'Products' : 'Events'
    const known = new Set(tabs[parent].map(row => row[field]))
    const active = new Set(published[parent].map(row => row[field]))
    published[name] = published[name].filter(row => {
      const id = row[field]
      if (!id && name === 'Needs') return true
      if (!id || !known.has(id)) {
        const key = row.contribution_id || row.update_id || row.photo_id || row.need_id
        throw Error(name + '/' + key + ': check ' + field + ' in ' + parent + ' (' + (id || 'blank') + ')')
      }
      // Open needs can stand alone even if the related story has been hidden.
      return name === 'Needs' || active.has(id)
    })
  }
}

export function contributionRows(contributions, eventId, block) {
  if (!eventId) return []
  const matches = contributions.filter(row => row.event_id === eventId &&
    (!block.item_id || block.item_id === eventId || row.contribution_id === block.item_id))
  return matches.slice(0, Number(block.item_limit) || matches.length)
}
