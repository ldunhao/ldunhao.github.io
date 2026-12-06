import type { PackageId } from '@/data/setup'

const PREFIX = '/content/orca-dev-flow-bots/'

const loaders = import.meta.glob('/content/orca-dev-flow-bots/**/*', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>

export const PACKAGE_ROOT_DISPLAY = '~/Templates/orca-dev-flow-bots'

export interface PackageFile {
  path: string
  load: () => Promise<string>
}

export const allFiles: readonly PackageFile[] = Object.entries(loaders)
  .map(([fullPath, load]) => ({
    path: fullPath.startsWith(PREFIX) ? fullPath.slice(PREFIX.length) : fullPath,
    load,
  }))
  .sort((a, b) => a.path.localeCompare(b.path, 'en'))

export function filesFor(pkg: PackageId): PackageFile[] {
  if (pkg === 'orca-dev-flow-bots') {
    return [...allFiles]
  }

  return allFiles.filter(
    (file) =>
      file.path === 'skills/dev-flow/SKILL.md' ||
      file.path.startsWith('skills/dev-flow/templates/'),
  )
}

export function displayPath(rel: string): string {
  return `${PACKAGE_ROOT_DISPLAY}/${rel}`
}
