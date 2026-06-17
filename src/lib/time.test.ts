import { describe, it, expect } from 'vitest'
import { formatClock, toHHMM, toDayKey, prettyTime, minutesUntil } from './time'

describe('formatClock', () => {
  it('formats afternoon time in 12-hour mode with PM', () => {
    const r = formatClock(new Date(2026, 0, 1, 13, 5, 9), false)
    expect(r.time).toBe('01:05:09')
    expect(r.ampm).toBe('PM')
  })

  it('formats the same time in 24-hour mode with no meridiem', () => {
    const r = formatClock(new Date(2026, 0, 1, 13, 5, 9), true)
    expect(r.time).toBe('13:05:09')
    expect(r.ampm).toBe('')
  })

  it('shows midnight as 12:00:00 AM in 12-hour mode', () => {
    const r = formatClock(new Date(2026, 0, 1, 0, 0, 0), false)
    expect(r.time).toBe('12:00:00')
    expect(r.ampm).toBe('AM')
  })

  it('shows noon as 12:00:00 PM in 12-hour mode', () => {
    const r = formatClock(new Date(2026, 0, 1, 12, 0, 0), false)
    expect(r.time).toBe('12:00:00')
    expect(r.ampm).toBe('PM')
  })
})

describe('toHHMM / toDayKey', () => {
  it('zero-pads hours and minutes', () => {
    expect(toHHMM(new Date(2026, 0, 1, 8, 5))).toBe('08:05')
  })

  it('builds a YYYY-MM-DD day key', () => {
    expect(toDayKey(new Date(2026, 0, 9, 23, 0))).toBe('2026-01-09')
  })
})

describe('prettyTime', () => {
  it('renders 24h input as 12h with meridiem', () => {
    expect(prettyTime('13:05', false)).toBe('1:05 PM')
    expect(prettyTime('00:30', false)).toBe('12:30 AM')
  })

  it('passes through unchanged in 24h mode', () => {
    expect(prettyTime('13:05', true)).toBe('13:05')
  })
})

describe('minutesUntil', () => {
  const now = new Date(2026, 0, 1, 12, 0, 0)

  it('counts minutes to a later time today', () => {
    expect(minutesUntil('12:30', now)).toBe(30)
  })

  it('rolls over to tomorrow for an earlier time', () => {
    expect(minutesUntil('11:30', now)).toBe(23 * 60 + 30)
  })

  it('treats the exact current time as the next day', () => {
    expect(minutesUntil('12:00', now)).toBe(24 * 60)
  })
})
