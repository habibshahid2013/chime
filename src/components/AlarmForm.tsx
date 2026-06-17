import { useState, type FormEvent } from 'react'

interface AlarmFormProps {
  onAdd: (time: string, label: string) => void
}

export function AlarmForm({ onAdd }: AlarmFormProps) {
  const [time, setTime] = useState('')
  const [label, setLabel] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!/^\d{2}:\d{2}$/.test(time)) {
      setError('Pick a time first.')
      return
    }
    onAdd(time, label)
    setTime('')
    setLabel('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" aria-label="Add alarm">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex-shrink-0">
          <span className="sr-only">Alarm time</span>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            aria-label="Alarm time"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-base text-white tabular-nums [color-scheme:dark] focus:border-cyan-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:w-auto"
          />
        </label>

        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Label (optional)"
          aria-label="Alarm label"
          maxLength={60}
          className="w-full flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-base text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        />

        <button
          type="submit"
          className="rounded-xl bg-gradient-to-r from-cyan-400 to-violet-400 px-5 py-2.5 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Add alarm
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-rose-400">
          {error}
        </p>
      )}
    </form>
  )
}
