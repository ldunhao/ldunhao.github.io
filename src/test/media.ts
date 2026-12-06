let reducedMotion = false
const listeners = new Set<(event: MediaQueryListEvent) => void>()

export function setReducedMotion(value: boolean): void {
  reducedMotion = value
  const event = {
    matches: value,
    media: '(prefers-reduced-motion: reduce)',
  } as MediaQueryListEvent
  listeners.forEach((listener) => listener(event))
}

export function matchMediaStub(query: string): MediaQueryList {
  const isNoPreference = query.includes('prefers-reduced-motion: no-preference')
  const isReducedMotionQuery =
    query.includes('prefers-reduced-motion') && !isNoPreference

  return {
    get matches() {
      if (isNoPreference) return !reducedMotion
      return isReducedMotionQuery ? reducedMotion : false
    },
    media: query,
    onchange: null,
    addEventListener: (_type: string, listener: EventListenerOrEventListenerObject | null) => {
      if (isReducedMotionQuery && typeof listener === 'function') {
        listeners.add(listener as (event: MediaQueryListEvent) => void)
      }
    },
    removeEventListener: (_type: string, listener: EventListenerOrEventListenerObject | null) => {
      if (isReducedMotionQuery && typeof listener === 'function') {
        listeners.delete(listener as (event: MediaQueryListEvent) => void)
      }
    },
    addListener: (listener: ((this: MediaQueryList, ev: MediaQueryListEvent) => unknown) | null) => {
      if (isReducedMotionQuery && typeof listener === 'function') {
        listeners.add(listener as (event: MediaQueryListEvent) => void)
      }
    },
    removeListener: (listener: ((this: MediaQueryList, ev: MediaQueryListEvent) => unknown) | null) => {
      if (isReducedMotionQuery && typeof listener === 'function') {
        listeners.delete(listener as (event: MediaQueryListEvent) => void)
      }
    },
    dispatchEvent: () => false,
  }
}
