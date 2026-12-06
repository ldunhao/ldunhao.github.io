export function scrollToId(id: string, reduced: boolean): void {
  const target = document.getElementById(id)
  if (!target) return
  target.scrollIntoView({
    behavior: reduced ? 'auto' : 'smooth',
    block: 'start',
  })
}
