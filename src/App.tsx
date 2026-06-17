import { useCallback, useEffect, useState } from 'react'
import { Clock } from './components/Clock'
import { AlarmForm } from './components/AlarmForm'
import { AlarmList } from './components/AlarmList'
import { NextAlarmBanner } from './components/NextAlarmBanner'
import { RingingModal } from './components/RingingModal'
import { useClock } from './hooks/useClock'
import { useAlarms } from './hooks/useAlarms'
import { playChime } from './lib/sound'
import {
  notificationPermission,
  requestNotificationPermission,
  showNotification,
} from './lib/notifications'

const FORMAT_KEY = 'chime.use24h.v1'

export default function App() {
  const now = useClock()
  const { alarms, addAlarm, removeAlarm, toggleAlarm, ringing, dismissRinging } =
    useAlarms(now)

  const [use24h, setUse24h] = useState<boolean>(() => {
    try {
      return localStorage.getItem(FORMAT_KEY) === 'true'
    } catch {
      return false
    }
  })

  const toggleFormat = useCallback(() => {
    setUse24h((prev) => {
      const next = !prev
      try {
        localStorage.setItem(FORMAT_KEY, String(next))
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const handleAdd = useCallback(
    (time: string, label: string) => {
      addAlarm(time, label)
      void requestNotificationPermission()
    },
    [addAlarm],
  )

  // While an alarm is ringing: notify once, then loop the chime until dismissed.
  useEffect(() => {
    if (!ringing) return
    if (notificationPermission() === 'granted') {
      showNotification('Chime', ringing.label || `Alarm — ${ringing.time}`)
    }
    playChime()
    const id = setInterval(playChime, 2000)
    return () => clearInterval(id)
  }, [ringing])

  return (
    <main className="app-bg flex min-h-full flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-8">
        <header className="flex items-center justify-center gap-2 text-slate-300">
          <img src="/clock.svg" alt="" width={24} height={24} aria-hidden="true" />
          <h1 className="text-lg font-semibold tracking-wide">Chime</h1>
        </header>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/40 backdrop-blur-xl">
          <Clock now={now} use24h={use24h} onToggleFormat={toggleFormat} />
        </div>

        <NextAlarmBanner alarms={alarms} now={now} use24h={use24h} />

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
            Alarms
          </h2>
          <AlarmForm onAdd={handleAdd} />
          <div className="mt-5">
            <AlarmList
              alarms={alarms}
              use24h={use24h}
              onToggle={toggleAlarm}
              onRemove={removeAlarm}
            />
          </div>
        </div>

        <footer className="text-center text-xs text-slate-600">
          Alarms are saved in this browser. Keep the tab open to be notified.
        </footer>
      </div>

      {ringing && (
        <RingingModal alarm={ringing} use24h={use24h} onDismiss={dismissRinging} />
      )}
    </main>
  )
}
