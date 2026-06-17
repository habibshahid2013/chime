import { describe, it, expect } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { useAlarms } from './useAlarms'
import type { Alarm } from '../lib/types'

const NEUTRAL = new Date(2026, 0, 1, 12, 0, 0) // 12:00 — not an alarm time used below

function seed(alarms: Alarm[]) {
  localStorage.setItem('chime.alarms.v1', JSON.stringify(alarms))
}

describe('useAlarms', () => {
  it('adds an alarm, sorted by time', () => {
    const { result } = renderHook(() => useAlarms(NEUTRAL))
    act(() => result.current.addAlarm('09:00', 'Standup'))
    act(() => result.current.addAlarm('07:30', 'Gym'))

    expect(result.current.alarms.map((a) => a.time)).toEqual(['07:30', '09:00'])
    expect(result.current.alarms[1].label).toBe('Standup')
  })

  it('rejects a malformed time', () => {
    const { result } = renderHook(() => useAlarms(NEUTRAL))
    act(() => result.current.addAlarm('9am', 'bad'))
    expect(result.current.alarms).toHaveLength(0)
  })

  it('toggles an alarm enabled flag', () => {
    const { result } = renderHook(() => useAlarms(NEUTRAL))
    act(() => result.current.addAlarm('09:00', ''))
    const id = result.current.alarms[0].id

    act(() => result.current.toggleAlarm(id))
    expect(result.current.alarms[0].enabled).toBe(false)
    act(() => result.current.toggleAlarm(id))
    expect(result.current.alarms[0].enabled).toBe(true)
  })

  it('removes an alarm', () => {
    const { result } = renderHook(() => useAlarms(NEUTRAL))
    act(() => result.current.addAlarm('09:00', ''))
    const id = result.current.alarms[0].id
    act(() => result.current.removeAlarm(id))
    expect(result.current.alarms).toHaveLength(0)
  })

  it('persists alarms to localStorage', () => {
    const { result } = renderHook(() => useAlarms(NEUTRAL))
    act(() => result.current.addAlarm('06:15', 'Fajr'))
    const stored = JSON.parse(localStorage.getItem('chime.alarms.v1') ?? '[]')
    expect(stored).toHaveLength(1)
    expect(stored[0].time).toBe('06:15')
  })

  it('fires a matching, enabled alarm at the current minute', () => {
    seed([{ id: 'a', time: '08:30', label: 'Meeting', enabled: true }])
    const at = new Date(2026, 0, 1, 8, 30, 0)
    const { result } = renderHook(() => useAlarms(at))
    expect(result.current.ringing?.id).toBe('a')
  })

  it('does not fire a disabled alarm', () => {
    seed([{ id: 'a', time: '08:30', label: 'Meeting', enabled: false }])
    const at = new Date(2026, 0, 1, 8, 30, 0)
    const { result } = renderHook(() => useAlarms(at))
    expect(result.current.ringing).toBeNull()
  })

  it('does not re-fire the same alarm within the same minute after dismiss', () => {
    seed([{ id: 'a', time: '08:30', label: 'Meeting', enabled: true }])
    const at = new Date(2026, 0, 1, 8, 30, 0)
    const { result, rerender } = renderHook(({ now }) => useAlarms(now), {
      initialProps: { now: at },
    })
    expect(result.current.ringing?.id).toBe('a')

    act(() => result.current.dismissRinging())
    // Same minute, one second later — should stay dismissed.
    rerender({ now: new Date(2026, 0, 1, 8, 30, 1) })
    expect(result.current.ringing).toBeNull()
  })
})
