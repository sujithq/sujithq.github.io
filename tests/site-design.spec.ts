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

  test('Taxonomy - display names do not change archive counts', async ({ page }) => {
    await page.goto('/tags/')
    const term = page.getByRole('main').getByRole('link', { name: /^CI CD \d+$/ })
    const count = Number(await term.locator('.topic-count').textContent())

    await term.click()
    await expect(page).toHaveURL(/\/tags\/ci-cd\/$/)
    await expect(page.getByRole('main').getByRole('heading', { level: 4 })).toHaveCount(count)
    await expect(page.getByRole('link', { name: '📘 Secure Azure CI/CD with Federated Credentials', exact: true })).toHaveCount(1)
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

  test('Search - highlights matches in titles and counts the results', async ({ page }) => {
    await page.goto('/search/?keyword=azure')

    await expect(page.getByRole('heading', { level: 2 })).toHaveText(/^\d+ results for “azure”$/)
    const titles = page.getByRole('main').getByRole('heading', { level: 3 })
    await expect(titles.locator('mark').first()).toHaveText('Azure')
    await expect(titles.filter({ hasText: '<mark>' })).toHaveCount(0)
  })

  test('Search - says when nothing matches', async ({ page }) => {
    await page.goto('/search/?keyword=xyzabc123nonexistent')

    await expect(page.getByRole('heading', { level: 2 })).toHaveText('No results for “xyzabc123nonexistent”.')
  })

  test('Tech radar - draws the whole legend', async ({ page }) => {
    await page.goto('/tools/tech-radar/')
    await expect(page.locator('#radar .blip').first()).toBeVisible()

    const hiddenLabels = await page.locator('#radar').evaluate((chart) => {
      const bottom = chart.getBoundingClientRect().bottom
      return [...chart.querySelectorAll('[id^="legendItem"]')].filter((label) => label.getBoundingClientRect().bottom > bottom).length
    })
    expect(hiddenLabels).toBe(0)
  })

  test('Diagrams - keep their size with reduced motion', async ({ page }) => {
    const heights: number[] = []
    for (const reducedMotion of ['no-preference', 'reduce'] as const) {
      await page.emulateMedia({ reducedMotion })
      await page.goto('/posts/2026/09/github-copilot-finops/')
      await expect(page.locator('.mermaid[data-processed="true"] svg')).toHaveCount(2)
      heights.push(await page.locator('.mermaid').last().evaluate((diagram) => Math.round(diagram.getBoundingClientRect().height)))
    }
    expect(heights[1]).toBe(heights[0])
  })

  for (const path of ['/', '/posts/', '/posts/2026/09/github-copilot-finops/', '/tags/', '/resume/', '/about/', '/search/?keyword=azure', '/tools/ubb/', '/tools/tech-radar/', '/tools/cert-renewal/']) {
    test(`Layout - ${path} fits a mobile viewport`, async ({ page }) => {
      await page.setViewportSize(mobileViewport)
      await page.goto(path, { waitUntil: 'networkidle' })

      await expect(page.getByRole('contentinfo')).toBeVisible()
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth))
        .toBe(0)
    })
  }
})
