import { test, expect } from '@playwright/test'

const mobileViewport = { width: 390, height: 844 }

test.describe('Site design', () => {
  test('Home - introduces the author, focus areas and latest posts', async ({ page }) => {
    await page.goto('/')

    await test.step('Verify the hero', async () => {
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Building intelligent apps on Azure and GitHub')
      await expect(page.getByText('Cloud Solution Architect, AI + App Innovation at Microsoft')).toBeVisible()
      await expect(page.getByRole('img', { name: 'Portrait of Sujith Quintelier' })).toBeVisible()
    })

    await test.step('Verify the focus areas and posts', async () => {
      await expect(page.getByRole('region', { name: 'Focus areas' }).getByRole('link')).toHaveCount(4)
      await expect(page.getByRole('region', { name: 'Latest posts' }).getByRole('article')).toHaveCount(6)
    })
  })

  test('Home - highlights the current pagination page', async ({ page }) => {
    await page.goto('/')

    // PurgeCSS once removed the variable behind this colour, leaving white text on white.
    await expect(page.locator('.page-item.active .page-link')).toHaveCSS('background-color', 'rgb(15, 108, 189)')
  })

  test('Theme menu - applies and remembers dark mode', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Toggle theme' }).click()
    await page.getByRole('button', { name: 'Dark', exact: true }).click()
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark')

    await page.goto('/tags/')
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark')
  })

  test('Navigation - opens from the mobile menu', async ({ page }) => {
    await page.setViewportSize(mobileViewport)
    await page.goto('/')

    const navigation = page.getByRole('navigation', { name: 'Main' })
    const aboutLink = navigation.getByRole('link', { name: 'About' })
    await expect(aboutLink).toBeHidden()

    await navigation.getByRole('button', { name: 'Toggle navigation' }).click()
    await expect(aboutLink).toBeVisible()
  })

  for (const path of ['/', '/posts/', '/tags/', '/resume/', '/about/', '/search/', '/tools/ubb/']) {
    test(`Layout - ${path} fits a mobile viewport`, async ({ page }) => {
      await page.setViewportSize(mobileViewport)
      await page.goto(path)

      await expect(page.getByRole('contentinfo')).toBeVisible()
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth))
        .toBe(0)
    })
  }
})
