import { test, expect } from '@playwright/test'

test.describe('Resume experiences', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/resume/')
  })

  test('3D view - steps through the experiences', async ({ page }) => {
    const experiences = page.getByRole('region', { name: 'Experiences' })
    const cards = experiences.getByRole('listitem')
    const newer = experiences.getByRole('button', { name: 'Newer' })
    const older = experiences.getByRole('button', { name: 'Older' })
    const status = experiences.getByRole('status')
    const total = await cards.count()
    // Role locators still match inert content, so find the reachable panel explicitly.
    const reachable = experiences.locator('.timeline-panel:not([inert])').getByRole('link')
    const position = (index: number) => new RegExp(`^${index} of ${total}, `)

    await expect(newer).toBeHidden()
    await expect(older).toBeHidden()

    await test.step('Switch to 3D', async () => {
      await experiences.getByRole('button', { name: '3D' }).click()
      await expect(experiences.getByRole('button', { name: '3D' })).toHaveAttribute('aria-pressed', 'true')
      await expect(status).toHaveText(`1 of ${total}, Cloud Solution Architect AI + App Innovation, Microsoft`)
      await expect(newer).toBeDisabled()
      await expect(reachable).toHaveText(['Microsoft'])
      // Production builds purge unused CSS, so check that the 3D styles survive.
      await expect(cards.nth(1)).toHaveCSS('transform', /^matrix3d/)
    })

    await test.step('Step with the buttons and arrow keys', async () => {
      await older.click()
      await expect(status).toHaveText(position(2))
      await expect(reachable).toHaveText([/Xebia/])

      await page.keyboard.press('ArrowRight')
      await expect(status).toHaveText(position(3))
      await page.keyboard.press('ArrowLeft')
      await expect(status).toHaveText(position(2))
    })

    await test.step('Stop at the oldest experience', async () => {
      for (let index = 2; index < total; index++) await page.keyboard.press('ArrowRight')
      await expect(older).toBeDisabled()
      await page.keyboard.press('ArrowRight')
      await expect(status).toHaveText(position(total))
    })
  })

  test('3D view - selects a card behind the current one', async ({ page }) => {
    const experiences = page.getByRole('region', { name: 'Experiences' })
    await experiences.getByRole('button', { name: '3D' }).click()

    // Only the top edge of a card behind the current one is exposed.
    await experiences.locator('.timeline > li').nth(2).click({ position: { x: 200, y: 12 } })
    await expect(experiences.getByRole('status')).toHaveText(/^3 of /)
  })

  test('Timeline view - restores every experience', async ({ page }) => {
    const experiences = page.getByRole('region', { name: 'Experiences' })
    const panels = experiences.locator('.timeline-panel:not([inert])')
    const total = await panels.count()

    await experiences.getByRole('button', { name: '3D' }).click()
    await expect(panels).toHaveCount(1)

    await experiences.getByRole('button', { name: 'Timeline' }).click()
    await expect(panels).toHaveCount(total)
    await expect(experiences.getByRole('button', { name: 'Older' })).toBeHidden()
  })

  test('3D view - fits a mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.getByRole('button', { name: '3D' }).click()

    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth))
      .toBe(0)
  })

  test('3D view - prints the full timeline', async ({ page }) => {
    await page.getByRole('button', { name: '3D' }).click()
    await page.emulateMedia({ media: 'print' })

    const experiences = page.getByRole('region', { name: 'Experiences' })
    await expect(experiences.getByRole('listitem').last()).toHaveCSS('transform', 'none')
    await expect(experiences.getByRole('button', { name: '3D' })).toBeHidden()
    await expect(experiences.getByRole('button', { name: 'Older' })).toBeHidden()
  })
})

test.describe('Resume experiences without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('Timeline view - hides the view switch', async ({ page }) => {
    await page.goto('/resume/')

    const experiences = page.getByRole('region', { name: 'Experiences' })
    await expect(experiences.getByRole('link', { name: 'Microsoft' })).toBeVisible()
    await expect(experiences.getByRole('button')).toHaveCount(0)
  })
})
