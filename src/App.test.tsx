import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the clock and an empty alarm state', () => {
    render(<App />)
    expect(screen.getByTestId('clock-time')).toBeInTheDocument()
    expect(screen.getByTestId('alarms-empty')).toBeInTheDocument()
  })

  it('toggles the time format label', () => {
    render(<App />)
    const btn = screen.getByRole('button', { name: /12-hour|24-hour/ })
    const initial = btn.textContent
    fireEvent.click(btn)
    expect(btn.textContent).not.toBe(initial)
  })

  it('adds an alarm and lists it', () => {
    render(<App />)
    fireEvent.change(screen.getByLabelText('Alarm time'), { target: { value: '08:30' } })
    fireEvent.change(screen.getByLabelText('Alarm label'), { target: { value: 'Standup' } })
    fireEvent.click(screen.getByRole('button', { name: /add alarm/i }))

    const item = screen.getByTestId('alarm-item')
    expect(within(item).getByText('Standup')).toBeInTheDocument()
  })
})
