export interface Alarm {
  /** Stable unique id. */
  id: string
  /** 24-hour "HH:MM" the alarm fires at. */
  time: string
  /** Optional user label, e.g. "Standup". */
  label: string
  /** Whether the alarm is armed. */
  enabled: boolean
  /** "YYYY-MM-DD" of the last day it fired, to avoid double-firing within a minute. */
  lastTriggered?: string
}
