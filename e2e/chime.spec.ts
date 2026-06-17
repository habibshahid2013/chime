import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  // Each test gets an isolated browser context, so storage already starts empty.
  // (Don't clear via addInitScript — it would re-run on reload and break the
  // persistence test below.)
  await page.goto('/')
})

test('shows a live clock and the app title', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Chime' })).toBeVisible()
  await expect(page.getByTestId('clock-time')).toContainText(/^\d{2}:\d{2}:\d{2}$/)
})

test('switches between 12-hour and 24-hour formats', async ({ page }) => {
  const toggle = page.getByRole('button', { name: /12-hour|24-hour/ })
  const before = await toggle.textContent()
  await toggle.click()
  await expect(toggle).not.toHaveText(before ?? '')
})

test('adds, toggles, and deletes an alarm', async ({ page }) => {
  await expect(page.getByTestId('alarms-empty')).toBeVisible()

  await page.getByLabel('Alarm time').fill('08:30')
  await page.getByLabel('Alarm label').fill('Standup')
  await page.getByRole('button', { name: 'Add alarm' }).click()

  const item = page.getByTestId('alarm-item')
  await expect(item).toBeVisible()
  await expect(item).toContainText('Standup')

  // Surfaced in the next-alarm banner.
  await expect(page.getByTestId('next-alarm')).toContainText('Standup')

  // Toggle off.
  const sw = item.getByRole('switch')
  await expect(sw).toHaveAttribute('aria-checked', 'true')
  await sw.click()
  await expect(sw).toHaveAttribute('aria-checked', 'false')

  // Delete.
  await item.getByRole('button', { name: /delete alarm/i }).click()
  await expect(page.getByTestId('alarms-empty')).toBeVisible()
})

test('validates an empty alarm time', async ({ page }) => {
  await page.getByRole('button', { name: 'Add alarm' }).click()
  await expect(page.getByRole('alert')).toContainText(/pick a time/i)
})

test('persists alarms across a reload', async ({ page }) => {
  await page.getByLabel('Alarm time').fill('06:15')
  await page.getByLabel('Alarm label').fill('Fajr')
  await page.getByRole('button', { name: 'Add alarm' }).click()
  await expect(page.getByTestId('alarm-item')).toContainText('Fajr')

  await page.reload()
  await expect(page.getByTestId('alarm-item')).toContainText('Fajr')
})
