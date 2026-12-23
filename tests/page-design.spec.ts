import { test, expect } from '@playwright/test';

test.describe('Interior page design', () => {
  test('styles the post archive and keeps it within a mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/posts/');

    await expect(page.locator('body')).toHaveClass(/posts/);
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
    await expect(page.locator('.archive-card')).toBeVisible();
    await expect(page.locator('.archive-year').first()).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('styles article reading pages and search results', async ({ page }) => {
    await page.goto('/posts/2026/04/manage-agent-skills-github-cli/');

    await expect(page.locator('body')).toHaveClass(/posts/);
    await expect(page.locator('.post-title')).toBeVisible();
    await expect(page.locator('.post-content')).toBeVisible();
    await expect(page.locator('.post-cover')).toBeVisible();

    await page.goto('/search/?keyword=azure');
    await expect(page.locator('body')).toHaveClass(/search/);
    await expect(page.locator('.search-panel')).toBeVisible();
  });

  test('applies the shared layout to resume and taxonomy pages', async ({ page }) => {
    await page.goto('/resume/');
    await expect(page.locator('body')).toHaveClass(/resume/);
    await expect(page.locator('.main .card').first()).toBeVisible();

    await page.goto('/tags/');
    await expect(page.locator('body')).toHaveClass(/tags/);
    await expect(page.locator('.taxonomy-panel')).toBeVisible();
  });

  test('styles update cards, shared widgets, and the footer', async ({ page }) => {
    await page.goto('/updates2/');

    await expect(page.locator('.updates2-archive-card')).toBeVisible();
    await expect(page.locator('.update-card').first()).toBeVisible();
    await expect(page.locator('.site-pagination')).toBeAttached();

    await page.goto('/');
    await expect(page.locator('.site-widgets')).toBeVisible();
    await expect(page.locator('.site-footer')).toBeAttached();
  });

  test('styles article sharing controls and reading content', async ({ page }) => {
    await page.goto('/posts/2026/04/manage-agent-skills-github-cli/');

    await expect(page.locator('.share-actions')).toBeVisible();
    await expect(page.locator('.post-content')).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});
