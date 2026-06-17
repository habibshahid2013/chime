/** Pure time-formatting helpers — kept side-effect free so they are easy to unit test. */

export interface FormattedClock {
  time: string
  ampm: string
  date: string
}

export function formatClock(now: Date, use24h: boolean): FormattedClock {
  let h = now.getHours()
  const m = String(now.getMinutes()).padStart(2, '0')
  const s = String(now.getSeconds()).padStart(2, '0')

  let ampm = ''
  if (!use24h) {
    ampm = h >= 12 ? 'PM' : 'AM'
    h = h % 12 || 12
  }

  const hh = String(h).padStart(2, '0')
  const date = now.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return { time: `${hh}:${m}:${s}`, ampm, date }
}

/** Current local time as a "HH:MM" 24-hour string. */
export function toHHMM(now: Date): string {
  const hh = String(now.getHours()).padStart(2, '0')
  const mm = String(now.getMinutes()).padStart(2, '0')
  return `${hh}:${mm}`
}

/** Local calendar day as "YYYY-MM-DD". */
export function toDayKey(now: Date): string {
  const y = now.getFullYear()
  const mo = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${mo}-${d}`
}

/** Render "HH:MM" (24h) as a friendly "h:MM AM/PM" string. */
export function prettyTime(hhmm: string, use24h: boolean): string {
  const [hStr, mStr] = hhmm.split(':')
  if (use24h) return `${hStr}:${mStr}`
  let h = Number(hStr)
  const ampm = h >= 12 ? 'PM' : 'AM'
  h = h % 12 || 12
  return `${h}:${mStr} ${ampm}`
}

/**
 * Minutes from `now` until the next occurrence of `hhmm` (today or tomorrow).
 * Used to surface the next upcoming alarm.
 */
export function minutesUntil(hhmm: string, now: Date): number {
  const [h, m] = hhmm.split(':').map(Number)
  const target = new Date(now)
  target.setHours(h, m, 0, 0)
  if (target.getTime() <= now.getTime()) target.setDate(target.getDate() + 1)
  return Math.round((target.getTime() - now.getTime()) / 60000)
}
