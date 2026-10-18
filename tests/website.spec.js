import { test, expect } from '@playwright/test'
import { services } from '../src/data/services.js'
test('all routes render with unique metadata and no horizontal overflow', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  const titles = new Set()
  for (const path of [
    '/',
    '/services',
    ...services.map((item) => `/services/${item.slug}`),
    '/work',
    '/about',
    '/contact',
    '/missing-page',
    '/services/unknown',
  ]) {
    await page.goto(path)
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page).toHaveTitle(/Dimarketo/)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/)
    if (!path.includes('unknown')) {
      expect(titles.has(await page.title())).toBeFalsy()
      titles.add(await page.title())
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBeTruthy()
  }
  expect(errors).toEqual([])
})
test('project filters expose only matching samples', async ({ page }) => {
  await page.goto('/work')
  await expect(page.locator('.project-card')).toHaveCount(4)
  await page.getByRole('button', { name: 'Software', exact: true }).click()
  await expect(page.locator('.project-card')).toHaveCount(1)
  await expect(page.getByRole('heading', { name: 'Orbit Analytics' })).toBeVisible()
  await page.getByRole('button', { name: 'All projects' }).click()
  await expect(page.locator('.project-card')).toHaveCount(4)
  await page.getByRole('link', { name: 'Discuss a project inspired by Forma Studio' }).click()
  await expect(page).toHaveURL(/\/contact$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('starts here.')
})
test('contact validates input and never claims delivery without an endpoint', async ({ page }) => {
  await page.goto('/contact?service=website-development')
  await expect(page.getByLabel('What can we help you with?')).toHaveValue('website-development')
  await page.getByRole('button', { name: 'Check project brief' }).click()
  await expect(page.locator('#name-error')).toBeVisible()
  await expect(page.locator('#email-error')).toBeVisible()
  await expect(page.getByLabel('Your name')).toBeFocused()
  await page.getByLabel('Your name').fill('Alex Morgan')
  await page.getByLabel('Email address').fill('alex@example.com')
  await page
    .getByLabel('Tell us about your project')
    .fill('We would like a thoughtful new website for our business.')
  await page.getByRole('button', { name: 'Check project brief' }).click()
  await expect(page.getByRole('status')).toContainText('nothing was sent')
  await expect(page.getByLabel('Your name')).toHaveValue('Alex Morgan')
})
test('navigation and mobile focus management work with keyboard', async ({ page }, testInfo) => {
  await page.goto('/')
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open navigation' }).click()
    const dialog = page.getByRole('dialog', { name: 'Navigation' })
    await expect(dialog.getByRole('link', { name: /Home/ })).toBeFocused()
    await page.keyboard.press('Shift+Tab')
    await expect(dialog.getByRole('button', { name: 'Close menu' })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(dialog).not.toBeVisible()
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused()
    await page.getByRole('button', { name: 'Open navigation' }).click()
    await dialog.getByRole('link', { name: /Services/ }).click()
  } else {
    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Services' })
      .click()
  }
  await expect(page).toHaveURL(/\/services$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Different disciplines.')
})
test('reduced motion disables ambient animation and supports narrow screens', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 760 })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(
    await page
      .locator('.hero-art')
      .evaluate((element) => parseFloat(getComputedStyle(element, '::before').animationDuration)),
  ).toBeLessThan(0.001)
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
  ).toBeTruthy()
})
