# Chime — Clock & Alarms

A polished, single-page React clock. Watch the time, set alarms for specific
times, and get a browser notification plus a synthesized chime when they fire.

![tests](https://img.shields.io/badge/tests-vitest%20%2B%20playwright-blue)

## Features

- **Live clock** with seconds, 12/24-hour toggle, and the full date.
- **Alarms for specific times** with optional labels.
- **Notifications + sound** — a desktop notification and a Web Audio chime when an alarm fires.
- **Next-alarm countdown** so you always know what's coming up.
- **Persistent** — alarms and your time-format preference are saved in `localStorage`.
- **Accessible & responsive** — keyboard friendly, screen-reader labels, reduced-motion aware.

## Stack

Vite · React 19 · TypeScript · Tailwind CSS v4 · Express (static server) ·
Vitest + Testing Library + Playwright.

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173
```

## Production server

The repo ships a small Express server that serves the built app.

```bash
npm run build        # type-check + bundle to dist/
npm start            # serve dist/ at http://localhost:3000
# or in one step:
npm run serve
```

`PORT` overrides the port (defaults to `3000`). A health check lives at `/healthz`.

## Testing

```bash
npm test             # unit + component tests (Vitest)
npm run test:e2e     # UI end-to-end tests (Playwright, Chromium)
```

The unit suite covers the time helpers, the alarm hook (add / toggle / remove /
fire detection), and component rendering. The Playwright suite drives the real
UI: adding an alarm, toggling it, deleting it, and switching the time format.

## Notes on alarms

Alarms fire while the tab is open and check once per minute. Granting
notification permission (prompted when you add your first alarm) enables the
desktop notification; the audio chime plays regardless.

## License

MIT
