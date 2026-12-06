import type { SetupItem, SetupItemId } from '@/data/setup'

export function toggleSelection(
  selection: readonly SetupItemId[],
  id: SetupItemId,
  items: readonly SetupItem[],
): SetupItemId[] {
  const item = items.find((entry) => entry.id === id)
  if (!item?.selectable) {
    return [...selection]
  }

  if (selection.includes(id)) {
    return selection.filter((entry) => entry !== id)
  }

  return [...selection, id]
}

export function bundleCommand(selection: readonly SetupItemId[]): string | null {
  if (selection.length === 0) {
    return null
  }
  return `npx ldunhao@latest add ${selection.join(' ')}`
}
