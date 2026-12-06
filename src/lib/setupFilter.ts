import type { SetupCategory, SetupItem } from '@/data/setup'

export type Filter = 'all' | SetupCategory

export function countByFilter(
  items: readonly SetupItem[],
): Record<Filter, number> {
  const counts: Record<Filter, number> = {
    all: items.length,
    orca: 0,
    skill: 0,
  }

  for (const item of items) {
    counts[item.category] += 1
  }

  return counts
}

export function normalize(input: string): string {
  return input
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('en')
    .trim()
}

export function filterItems(
  items: readonly SetupItem[],
  options: {
    filter: Filter
    query: string
    textOf: (item: SetupItem) => string[]
  },
): SetupItem[] {
  const { filter, query, textOf } = options
  const normalizedQuery = normalize(query)

  return items.filter((item) => {
    if (filter !== 'all' && item.category !== filter) {
      return false
    }

    if (normalizedQuery === '') {
      return true
    }

    const haystack = normalize(textOf(item).join(' '))
    return haystack.includes(normalizedQuery)
  })
}
