import type { Alarm } from '../lib/types'
import { prettyTime } from '../lib/time'

interface AlarmListProps {
  alarms: Alarm[]
  use24h: boolean
  onToggle: (id: string) => void
  onRemove: (id: string) => void
}

export function AlarmList({ alarms, use24h, onToggle, onRemove }: AlarmListProps) {
  if (alarms.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-slate-500" data-testid="alarms-empty">
        No alarms yet. Add one above to get notified.
      </p>
    )
  }

  return (
    <ul className="space-y-2" aria-label="Alarms">
      {alarms.map((alarm) => (
        <li
          key={alarm.id}
          data-testid="alarm-item"
          className={`flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 transition ${
            alarm.enabled ? 'bg-white/5' : 'bg-white/[0.02] opacity-60'
          }`}
        >
          <div className="min-w-0 flex-1">
            <p className="text-lg font-semibold tabular-nums text-white">
              {prettyTime(alarm.time, use24h)}
            </p>
            {alarm.label && (
              <p className="truncate text-sm text-slate-400">{alarm.label}</p>
            )}
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={alarm.enabled}
            aria-label={`${alarm.enabled ? 'Disable' : 'Enable'} alarm at ${prettyTime(alarm.time, use24h)}`}
            onClick={() => onToggle(alarm.id)}
            className={`relative h-6 w-11 flex-shrink-0 rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              alarm.enabled ? 'bg-cyan-400' : 'bg-slate-700'
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                alarm.enabled ? 'left-[1.375rem]' : 'left-0.5'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => onRemove(alarm.id)}
            aria-label={`Delete alarm at ${prettyTime(alarm.time, use24h)}`}
            className="flex-shrink-0 rounded-lg p-2 text-slate-500 transition hover:bg-rose-500/10 hover:text-rose-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 7h12M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0-.7 12a2 2 0 0 1-2 1.9H8.7a2 2 0 0 1-2-1.9L6 7"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  )
}
