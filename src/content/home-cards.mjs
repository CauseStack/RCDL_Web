// Blocks arrive in display order. Reserve pinned stories before filling empty slots.
export function homeStories(blocks, events) {
  const slots = blocks.filter(b => b.section === 'featured' || b.section === 'card')
  const pinned = new Set(slots.map(b => b.item_id).filter(Boolean))
  const available = events.filter(e => !pinned.has(e.event_id))
  const groups = new Map()
  let group
  for (const block of blocks) {
    if (block.section !== 'card') group = undefined
    if (!slots.includes(block)) continue
    const story = events.find(e => e.event_id === block.item_id) ?? available.shift()
    if (block.section === 'featured') {
      groups.set(block, story ? [story] : [])
      continue
    }
    if (!group) {
      group = []
      groups.set(block, group)
    }
    if (story) group.push({
      ...story,
      title: block.heading || story.title,
      summary: block.body || story.summary,
    })
  }
  return groups
}
