import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { AlarmForm } from './AlarmForm'

describe('AlarmForm', () => {
  it('calls onAdd with the chosen time and label', () => {
    const onAdd = vi.fn()
    render(<AlarmForm onAdd={onAdd} />)

    fireEvent.change(screen.getByLabelText('Alarm time'), { target: { value: '09:15' } })
    fireEvent.change(screen.getByLabelText('Alarm label'), { target: { value: 'Meeting' } })
    fireEvent.click(screen.getByRole('button', { name: /add alarm/i }))

    expect(onAdd).toHaveBeenCalledWith('09:15', 'Meeting')
  })

  it('shows an error and does not submit without a time', () => {
    const onAdd = vi.fn()
    render(<AlarmForm onAdd={onAdd} />)

    fireEvent.click(screen.getByRole('button', { name: /add alarm/i }))

    expect(onAdd).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent(/pick a time/i)
  })

  it('clears the inputs after a successful add', () => {
    const onAdd = vi.fn()
    render(<AlarmForm onAdd={onAdd} />)

    const time = screen.getByLabelText('Alarm time') as HTMLInputElement
    fireEvent.change(time, { target: { value: '07:00' } })
    fireEvent.click(screen.getByRole('button', { name: /add alarm/i }))

    expect(time.value).toBe('')
  })
})
