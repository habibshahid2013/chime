import { useCallback, useEffect, useRef, useState } from 'react'
import type { Alarm } from '../lib/types'
import { toDayKey, toHHMM } from '../lib/time'

const STORAGE_KEY = 'chime.alarms.v1'

function uid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

function loadAlarms(): Alarm[] {
  if (typeof localStorage === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (a): a is Alarm =>
        typeof a === 'object' && a !== null && typeof (a as Alarm).time === 'string',
    )
  } catch {
    return []
  }
}

function sortByTime(alarms: Alarm[]): Alarm[] {
  return [...alarms].sort((a, b) => a.time.localeCompare(b.time))
}

export interface UseAlarms {
  alarms: Alarm[]
  addAlarm: (time: string, label: string) => void
  removeAlarm: (id: string) => void
  toggleAlarm: (id: string) => void
  ringing: Alarm | null
  dismissRinging: () => void
}

/**
 * Owns the alarm list, persistence, and firing detection.
 * `now` is injected so the hook stays deterministic and testable.
 */
export function useAlarms(now: Date): UseAlarms {
  const [alarms, setAlarms] = useState<Alarm[]>(loadAlarms)
  const [ringing, setRinging] = useState<Alarm | null>(null)
  const lastMinuteRef = useRef<string>('')

  useEffect(() => {
    if (typeof localStorage === 'undefined') return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(alarms))
    } catch {
      /* storage can be full or blocked — non-fatal */
    }
  }, [alarms])

  const addAlarm = useCallback((time: string, label: string) => {
    if (!/^\d{2}:\d{2}$/.test(time)) return
    setAlarms((prev) =>
      sortByTime([...prev, { id: uid(), time, label: label.trim(), enabled: true }]),
    )
  }, [])

  const removeAlarm = useCallback((id: string) => {
    setAlarms((prev) => prev.filter((a) => a.id !== id))
  }, [])

  const toggleAlarm = useCallback((id: string) => {
    setAlarms((prev) =>
      prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)),
    )
  }, [])

  const dismissRinging = useCallback(() => setRinging(null), [])

  // Fire at most once per clock minute.
  useEffect(() => {
    const current = toHHMM(now)
    if (lastMinuteRef.current === current) return
    lastMinuteRef.current = current

    const today = toDayKey(now)
    const due = alarms.find(
      (a) => a.enabled && a.time === current && a.lastTriggered !== today,
    )
    if (!due) return

    setAlarms((prev) =>
      prev.map((a) => (a.id === due.id ? { ...a, lastTriggered: today } : a)),
    )
    setRinging(due)
  }, [now, alarms])

  return { alarms, addAlarm, removeAlarm, toggleAlarm, ringing, dismissRinging }
}
