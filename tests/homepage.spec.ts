import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('introduces the blog and links to recent articles', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Practical ideas for building in the cloud.');
    await page.getByRole('link', { name: 'Explore the latest posts' }).click();
    await expect(page).toHaveURL(/#latest$/);
    await expect(page.getByRole('heading', { name: 'Latest insights' })).toBeInViewport();
    await expect(page.getByRole('heading', { level: 3 }).first().getByRole('link')).toHaveAttribute('href', /\/posts\//);
    await expect(page.getByRole('link', { name: 'All posts' })).toHaveAttribute('href', '/posts/');
  });

  test('keeps navigation and content usable on mobile in dark mode', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
    await expect(page.getByRole('heading', { name: 'Practical ideas for building in the cloud.' })).toBeInViewport();
    await page.getByRole('button', { name: 'Toggle navigation' }).click();
    await expect(page.getByRole('button', { name: 'Toggle navigation' })).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('searchbox', { name: 'Search' })).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('keeps navigation accessible at laptop widths', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Toggle navigation' }).click();
    await expect(page.getByRole('searchbox', { name: 'Search' })).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});
