let reducedMotion = false

export function setReducedMotion(value: boolean): void {
  reducedMotion = value
}

export function matchMediaStub(query: string): MediaQueryList {
  const matches =
    query.includes('prefers-reduced-motion: reduce') ? reducedMotion : false

  return {
    matches,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }
}
