import { describe, expect, it } from 'vitest'
import { displayPath, filesFor } from './packageFiles'

const EXPECTED_ORCA_FILES = [
  'bots/code-reviewer/SOUL.md',
  'bots/coder/SOUL.md',
  'bots/orchestrator/SOUL.md',
  'bots/plan-reviewer/SOUL.md',
  'bots/planner/SOUL.md',
  'bots/scout/SOUL.md',
  'install.sh',
  'permissions/antigravity/README.md',
  'permissions/claude/code-reviewer.settings.json',
  'permissions/claude/coder.settings.json',
  'permissions/claude/orchestrator.settings.json',
  'permissions/claude/plan-reviewer.settings.json',
  'permissions/claude/planner.settings.json',
  'permissions/claude/scout.settings.json',
  'README.md',
  'skills/dev-flow/SKILL.md',
  'skills/dev-flow/templates/brief.md',
  'skills/dev-flow/templates/decisions.md',
  'skills/dev-flow/templates/implementation-notes.md',
  'skills/dev-flow/templates/learnings.md',
  'skills/dev-flow/templates/plan.md',
  'skills/dev-flow/templates/queue.md',
  'skills/dev-flow/templates/review.md',
  'skills/dev-flow/templates/scout.md',
  'skills/dev-flow/templates/status.md',
].sort((a, b) => a.localeCompare(b, 'en'))

const EXPECTED_DEV_FLOW_FILES = [
  'skills/dev-flow/SKILL.md',
  'skills/dev-flow/templates/brief.md',
  'skills/dev-flow/templates/decisions.md',
  'skills/dev-flow/templates/implementation-notes.md',
  'skills/dev-flow/templates/learnings.md',
  'skills/dev-flow/templates/plan.md',
  'skills/dev-flow/templates/queue.md',
  'skills/dev-flow/templates/review.md',
  'skills/dev-flow/templates/scout.md',
  'skills/dev-flow/templates/status.md',
].sort((a, b) => a.localeCompare(b, 'en'))

describe('packageFiles manifest (T41)', () => {
  it('lists all 25 exact files for orca-dev-flow-bots and 10 for dev-flow', () => {
    const orcaPaths = filesFor('orca-dev-flow-bots').map((f) => f.path)
    const devFlowPaths = filesFor('dev-flow').map((f) => f.path)

    expect(orcaPaths).toHaveLength(25)
    expect(orcaPaths).toEqual(EXPECTED_ORCA_FILES)
    expect(devFlowPaths).toHaveLength(10)
    expect(devFlowPaths).toEqual(EXPECTED_DEV_FLOW_FILES)
    expect(displayPath('skills/dev-flow/SKILL.md')).toBe(
      '~/Templates/orca-dev-flow-bots/skills/dev-flow/SKILL.md',
    )
  })
})
