import { useEffect, useRef } from 'react'
import type { Alarm } from '../lib/types'
import { prettyTime } from '../lib/time'

interface RingingModalProps {
  alarm: Alarm
  use24h: boolean
  onDismiss: () => void
}

export function RingingModal({ alarm, use24h, onDismiss }: RingingModalProps) {
  const dismissRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    dismissRef.current?.focus()
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onDismiss()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onDismiss])

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-label="Alarm ringing"
      data-testid="ringing-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
    >
      <div className="ringing w-full max-w-sm rounded-3xl border border-cyan-400/30 bg-slate-900 p-8 text-center shadow-2xl shadow-cyan-500/20">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 6v6l4 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM5 3 2 6m20 0-3-3"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <p className="mt-5 text-3xl font-semibold tabular-nums text-white">
          {prettyTime(alarm.time, use24h)}
        </p>
        <p className="mt-1 text-base text-slate-300">
          {alarm.label || 'Alarm'}
        </p>

        <button
          ref={dismissRef}
          type="button"
          onClick={onDismiss}
          className="mt-6 w-full rounded-xl bg-gradient-to-r from-cyan-400 to-violet-400 px-5 py-3 text-base font-semibold text-slate-950 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Dismiss
        </button>
      </div>
    </div>
  )
}
