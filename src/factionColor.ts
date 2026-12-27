// Resolve the current affiliation, independent of the historical state ID or list order.
export function factionColor(name: string, view: 'ui' | 'map' = 'ui') {
  const token = name === '정부' ? 'gov'
    : name === '자유도시들' || name === '자유도시' ? 'free'
    : name === '아크' || name === '방주' || name === 'Arc' ? 'arc'
    : 'neutral'
  return `var(--sui-faction-${token}${view === 'map' ? '-map' : ''})`
}
