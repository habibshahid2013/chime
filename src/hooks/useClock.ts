import { useEffect, useState } from 'react'

/** Returns the current time, updating once per second. */
export function useClock(): Date {
  const [now, setNow] = useState<Date>(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return now
}
