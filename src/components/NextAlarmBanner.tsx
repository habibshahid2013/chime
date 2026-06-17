import type { Alarm } from '../lib/types'
import { minutesUntil, prettyTime } from '../lib/time'

interface NextAlarmBannerProps {
  alarms: Alarm[]
  now: Date
  use24h: boolean
}

function describeCountdown(mins: number): string {
  if (mins <= 0) return 'now'
  if (mins < 60) return `in ${mins} min`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m === 0 ? `in ${h} hr` : `in ${h} hr ${m} min`
}

export function NextAlarmBanner({ alarms, now, use24h }: NextAlarmBannerProps) {
  const enabled = alarms.filter((a) => a.enabled)
  if (enabled.length === 0) return null

  const next = enabled
    .map((a) => ({ alarm: a, mins: minutesUntil(a.time, now) }))
    .sort((a, b) => a.mins - b.mins)[0]

  return (
    <div
      data-testid="next-alarm"
      className="flex items-center justify-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-200"
    >
      <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" aria-hidden="true" />
      <span>
        Next: <span className="font-semibold">{prettyTime(next.alarm.time, use24h)}</span>
        {next.alarm.label ? ` · ${next.alarm.label}` : ''} {describeCountdown(next.mins)}
      </span>
    </div>
  )
}
