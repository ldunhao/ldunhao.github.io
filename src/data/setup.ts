export type SetupCategory = 'orca' | 'skill'
export type SetupItemId = 'orca-dev-flow-bots' | 'dev-flow' | 'backend-patterns'
export type PackageId = 'orca-dev-flow-bots' | 'dev-flow'

export interface SetupItem {
  id: SetupItemId
  category: SetupCategory
  status: 'available' | 'soon'
  selectable: boolean
  package: PackageId | null
  defaultFile: string | null
  sourcePath: string | null
  installCommand: string | null
}

export const setupItems: readonly SetupItem[] = [
  {
    id: 'orca-dev-flow-bots',
    category: 'orca',
    status: 'available',
    selectable: true,
    package: 'orca-dev-flow-bots',
    defaultFile: 'skills/dev-flow/SKILL.md',
    sourcePath: '~/Templates/orca-dev-flow-bots',
    installCommand: 'npx ldunhao@latest add orca-dev-flow-bots',
  },
  {
    id: 'dev-flow',
    category: 'skill',
    status: 'available',
    selectable: true,
    package: 'dev-flow',
    defaultFile: 'skills/dev-flow/SKILL.md',
    sourcePath: '~/Templates/orca-dev-flow-bots/skills/dev-flow/SKILL.md',
    installCommand: 'npx ldunhao@latest add dev-flow',
  },
  {
    id: 'backend-patterns',
    category: 'skill',
    status: 'soon',
    selectable: false,
    package: null,
    defaultFile: null,
    sourcePath: null,
    installCommand: null,
  },
] as const

export const NPX_INIT = 'npx ldunhao@latest init'
export const ORCA_FILES_STRIP =
  '6× SOUL.md · skills/dev-flow/SKILL.md · permissions/claude/*.settings.json · install.sh'
