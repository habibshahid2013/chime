import { useMemo } from 'react'
import { formatClock } from '../lib/time'

interface ClockProps {
  now: Date
  use24h: boolean
  onToggleFormat: () => void
}

export function Clock({ now, use24h, onToggleFormat }: ClockProps) {
  const { time, ampm, date } = useMemo(() => formatClock(now, use24h), [now, use24h])

  return (
    <section className="text-center" aria-label="Current time">
      <div className="flex items-baseline justify-center gap-3">
        <span
          data-testid="clock-time"
          className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text font-light tabular-nums tracking-tight text-transparent text-6xl sm:text-7xl md:text-8xl"
        >
          {time}
        </span>
        {ampm && (
          <span className="text-xl font-medium text-slate-400 sm:text-2xl">{ampm}</span>
        )}
      </div>

      <p className="mt-3 text-sm font-medium text-slate-400 sm:text-base" data-testid="clock-date">
        {date}
      </p>

      <button
        type="button"
        onClick={onToggleFormat}
        className="mt-4 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        aria-pressed={use24h}
      >
        {use24h ? '24-hour' : '12-hour'}
      </button>
    </section>
  )
}
