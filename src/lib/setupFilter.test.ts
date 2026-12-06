import { describe, expect, it } from 'vitest'
import { setupItems, type SetupItem } from '@/data/setup'
import { en } from '@/i18n/en'
import { pt } from '@/i18n/pt'
import { countByFilter, filterItems } from './setupFilter'

function textOfDict(dict: typeof pt) {
  return (item: SetupItem) => {
    const copy = dict.setup.items[item.id]
    return [copy.name, copy.description, ...copy.tags]
  }
}

describe('setupFilter (T27, T29, T32)', () => {
  it('computes filter counts from setupItems (T27)', () => {
    expect(countByFilter(setupItems)).toEqual({
      all: 3,
      orca: 1,
      skill: 2,
    })
  })

  it('matches name, description, tags case-insensitively and ignoring accents (T29)', () => {
    const ptText = textOfDict(pt)
    const enText = textOfDict(en)

    expect(
      filterItems(setupItems, { filter: 'all', query: 'PROTOCOLO', textOf: ptText }).map(
        (i) => i.id,
      ),
    ).toEqual(['dev-flow'])

    expect(
      filterItems(setupItems, {
        filter: 'all',
        query: 'multi-tenant',
        textOf: ptText,
      }).map((i) => i.id),
    ).toEqual(['backend-patterns'])

    expect(
      filterItems(setupItems, {
        filter: 'all',
        query: 'plan-reviewer',
        textOf: ptText,
      }).map((i) => i.id),
    ).toEqual(['orca-dev-flow-bots'])

    expect(
      filterItems(setupItems, {
        filter: 'all',
        query: 'padrao',
        textOf: ptText,
      }).map((i) => i.id),
    ).toEqual(['backend-patterns'])

    expect(
      filterItems(setupItems, {
        filter: 'all',
        query: 'code pattern',
        textOf: enText,
      }).map((i) => i.id),
    ).toEqual(['backend-patterns'])
  })

  it('treats blank query as no filtering (T32)', () => {
    const ptText = textOfDict(pt)
    expect(
      filterItems(setupItems, { filter: 'all', query: '   ', textOf: ptText }),
    ).toHaveLength(3)
  })
})
