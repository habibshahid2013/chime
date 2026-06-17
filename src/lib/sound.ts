/** Synthesises a short three-note chime with the Web Audio API — no audio asset needed. */

let ctx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  if (!ctx) ctx = new Ctor()
  return ctx
}

export function playChime(): void {
  const audio = getCtx()
  if (!audio) return
  // Some browsers start the context suspended until a user gesture.
  if (audio.state === 'suspended') void audio.resume()

  const now = audio.currentTime
  const notes = [880, 1108.73, 1318.51] // A5, C#6, E6 — a bright major triad
  notes.forEach((freq, i) => {
    const osc = audio.createOscillator()
    const gain = audio.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq

    const start = now + i * 0.18
    gain.gain.setValueAtTime(0, start)
    gain.gain.linearRampToValueAtTime(0.3, start + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.9)

    osc.connect(gain).connect(audio.destination)
    osc.start(start)
    osc.stop(start + 1)
  })
}
