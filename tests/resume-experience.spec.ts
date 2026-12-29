import { test, expect } from '@playwright/test'

test.describe('Resume experiences', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/resume/')
  })

  test('Stacked view - steps through the experiences', async ({ page }) => {
    const experiences = page.getByRole('region', { name: 'Experiences' })
    const cards = experiences.getByRole('listitem')
    const newer = experiences.getByRole('button', { name: 'Newer' })
    const older = experiences.getByRole('button', { name: 'Older' })
    const status = experiences.getByRole('status')
    const total = await cards.count()
    // Role locators still match inert content, so find the reachable panel explicitly.
    const reachable = experiences.locator('.timeline .timeline-panel:not([inert])').getByRole('link')
    const position = (index: number) => new RegExp(`^${index} of ${total}, `)

    await expect(newer).toBeHidden()
    await expect(older).toBeHidden()

    await test.step('Switch to 3D', async () => {
      await experiences.getByRole('button', { name: 'Stacked' }).click()
      await expect(experiences.getByRole('button', { name: 'Stacked' })).toHaveAttribute('aria-pressed', 'true')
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

  test('Stacked view - selects a card behind the current one', async ({ page }) => {
    const experiences = page.getByRole('region', { name: 'Experiences' })
    await experiences.getByRole('button', { name: 'Stacked' }).click()

    // Only the top edge of a card behind the current one is exposed.
    await experiences.locator('.timeline > li').nth(2).click({ position: { x: 200, y: 12 } })
    await expect(experiences.getByRole('status')).toHaveText(/^3 of /)
  })

  test('Timeline view - restores every experience', async ({ page }) => {
    const experiences = page.getByRole('region', { name: 'Experiences' })
    const panels = experiences.locator('.timeline .timeline-panel:not([inert])')
    const total = await panels.count()

    await experiences.getByRole('button', { name: 'Stacked' }).click()
    await expect(panels).toHaveCount(1)

    await experiences.getByRole('button', { name: 'Timeline' }).click()
    await expect(panels).toHaveCount(total)
    await expect(experiences.getByRole('button', { name: 'Older' })).toBeHidden()
  })

  test('Stacked view - fits a mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.getByRole('button', { name: 'Stacked' }).click()

    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth))
      .toBe(0)
  })

  test('Stacked view - prints the full timeline', async ({ page }) => {
    await page.getByRole('button', { name: 'Stacked' }).click()
    await page.emulateMedia({ media: 'print' })

    const experiences = page.getByRole('region', { name: 'Experiences' })
    await expect(experiences.getByRole('listitem').last()).toHaveCSS('transform', 'none')
    await expect(experiences.getByRole('button', { name: 'Stacked' })).toBeHidden()
    await expect(experiences.getByRole('button', { name: 'Older' })).toBeHidden()
  })

  test('Constellation - explores roles and orbits in 3D', async ({ page }) => {
    const experiences = page.getByRole('region', { name: 'Experiences' })
    await experiences.getByRole('button', { name: 'Constellation' }).click()

    const milestone = experiences.getByRole('combobox', { name: 'Explore a role' })
    const total = await milestone.locator('option').count()
    const scene = experiences.locator('.experience-sky')
    const firstStar = scene.getByRole('button').first()
    const path = scene.locator('.experience-path-line')
    await expect(milestone).toHaveValue('0')
    await expect(experiences.locator('.experience-detail')).toContainText('Microsoft')
    await expect(firstStar).toHaveAttribute('aria-pressed', 'true')
    await expect(path).toHaveAttribute('points', /,/)

    const initialPath = await path.getAttribute('points')
    await experiences.getByRole('button', { name: 'Orbit right' }).click()
    await expect(path).not.toHaveAttribute('points', initialPath!)

    await milestone.selectOption('1')
    await expect(experiences.locator('.experience-detail')).toContainText('Xebia')
    await expect(scene.getByRole('button').nth(1)).toHaveAttribute('aria-pressed', 'true')
    await expect.poll(async () => scene.getByRole('button').nth(1).evaluate((element) => parseFloat(element.style.left))).toBeCloseTo(50, 0)
    await firstStar.click()
    await expect(milestone).toHaveValue('0')
    await expect(experiences.locator('.experience-detail')).toContainText('Microsoft')

    await experiences.getByRole('button', { name: 'Stacked' }).click()
    await expect(scene).toBeHidden()
    await expect(experiences.getByRole('button', { name: 'Older' })).toBeVisible()
    await experiences.getByRole('button', { name: 'Timeline' }).click()
    await expect(experiences.locator('.timeline .timeline-panel:not([inert])')).toHaveCount(total)
  })

  test('Constellation - supports mobile and reduced motion', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const experiences = page.getByRole('region', { name: 'Experiences' })
    await experiences.getByRole('button', { name: 'Constellation' }).click()
    const milestone = experiences.getByRole('combobox', { name: 'Explore a role' })
    await milestone.focus()
    await milestone.press('ArrowDown')
    await expect(milestone).toHaveValue('1')
    await expect(experiences.locator('.experience-detail')).toContainText('Xebia')
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
    await page.emulateMedia({ media: 'print' })
    await expect(experiences.locator('.experience-sky')).toBeHidden()
    await expect(experiences.locator('.timeline > li')).not.toHaveCount(0)
  })

  test('Constellation - dragging the sky changes its perspective', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const experiences = page.getByRole('region', { name: 'Experiences' })
    await experiences.getByRole('button', { name: 'Constellation' }).click()
    const sky = experiences.locator('.experience-sky')
    const path = sky.locator('.experience-path-line')
    await expect(path).toHaveAttribute('points', /,/)
    const before = await path.getAttribute('points')
    await sky.scrollIntoViewIfNeeded()
    const box = await sky.boundingBox()
    if (!box) throw new Error('The constellation sky is not visible')
    await page.mouse.move(box.x + 15, box.y + 15)
    await page.mouse.down()
    await page.mouse.move(box.x + 100, box.y + 40)
    await page.mouse.up()
    await expect(path).not.toHaveAttribute('points', before!)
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

test('Constellation - retains the other views if its script fails', async ({ page }) => {
  await page.route('**/js/experience-constellation*.js', (route) => route.abort())
  await page.goto('/resume/')
  const experiences = page.getByRole('region', { name: 'Experiences' })
  await expect(experiences.locator('[data-experience-view="constellation"]')).toBeHidden()
  await experiences.getByRole('button', { name: 'Stacked' }).click()
  await expect(experiences.getByRole('button', { name: 'Older' })).toBeVisible()
})
