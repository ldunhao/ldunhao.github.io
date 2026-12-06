import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useCopy } from './useCopy'

describe('useCopy (T18–T20)', () => {
  it('stays false and does not throw when clipboard rejects or is missing (T18)', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'))
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    const { result } = renderHook(() => useCopy())
    await act(async () => {
      await result.current.copy('abc')
    })
    expect(result.current.copied).toBe(false)

    Object.defineProperty(navigator, 'clipboard', {
      value: undefined,
      configurable: true,
    })
    await act(async () => {
      await result.current.copy('abc')
    })
    expect(result.current.copied).toBe(false)
  })

  it('restarts the 2s timer on a second copy (T19)', async () => {
    vi.useFakeTimers()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    const { result } = renderHook(() => useCopy(2000))
    await act(async () => {
      await result.current.copy('first')
    })
    expect(result.current.copied).toBe(true)

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    await act(async () => {
      await result.current.copy('second')
    })
    expect(result.current.copied).toBe(true)

    act(() => {
      vi.advanceTimersByTime(1500)
    })
    expect(result.current.copied).toBe(true)

    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(result.current.copied).toBe(false)
  })

  it('clears timer cleanly on unmount (T20)', async () => {
    vi.useFakeTimers()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    const { result, unmount } = renderHook(() => useCopy(2000))
    await act(async () => {
      await result.current.copy('abc')
    })
    expect(result.current.copied).toBe(true)

    unmount()
    expect(() => {
      vi.advanceTimersByTime(3000)
    }).not.toThrow()
  })
})
