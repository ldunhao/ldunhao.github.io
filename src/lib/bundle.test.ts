import { describe, expect, it } from 'vitest'
import { setupItems } from '@/data/setup'
import { bundleCommand, toggleSelection } from './bundle'

describe('bundle helpers (T38, T40)', () => {
  it('ignores non-selectable backend-patterns (T38)', () => {
    const initial = ['dev-flow'] as const
    expect(toggleSelection(initial, 'backend-patterns', setupItems)).toEqual([
      'dev-flow',
    ])
  })

  it('toggles selectable items preserving selection order and builds npx command (T40)', () => {
    expect(bundleCommand([])).toBeNull()
    expect(bundleCommand(['dev-flow'])).toBe('npx ldunhao@latest add dev-flow')

    const s1 = toggleSelection([], 'dev-flow', setupItems)
    const s2 = toggleSelection(s1, 'orca-dev-flow-bots', setupItems)
    expect(s2).toEqual(['dev-flow', 'orca-dev-flow-bots'])
    expect(bundleCommand(s2)).toBe(
      'npx ldunhao@latest add dev-flow orca-dev-flow-bots',
    )

    const s3 = toggleSelection(s2, 'dev-flow', setupItems)
    expect(s3).toEqual(['orca-dev-flow-bots'])
  })
})
