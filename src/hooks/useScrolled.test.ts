import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useScrolled } from './useScrolled'

describe('useScrolled (T26)', () => {
  it('tracks scrollY crossing the threshold and removes listener on unmount', () => {
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      writable: true,
      configurable: true,
    })
    const removeSpy = vi.spyOn(window, 'removeEventListener')

    const { result, unmount } = renderHook(() => useScrolled(24))
    expect(result.current).toBe(false)

    act(() => {
      Object.defineProperty(window, 'scrollY', {
        value: 30,
        writable: true,
        configurable: true,
      })
      window.dispatchEvent(new Event('scroll'))
    })
    expect(result.current).toBe(true)

    act(() => {
      Object.defineProperty(window, 'scrollY', {
        value: 0,
        writable: true,
        configurable: true,
      })
      window.dispatchEvent(new Event('scroll'))
    })
    expect(result.current).toBe(false)

    unmount()
    expect(removeSpy).toHaveBeenCalledWith('scroll', expect.any(Function))
  })
})
