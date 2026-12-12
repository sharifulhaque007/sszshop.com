import { expect, test } from '@playwright/test';
import { trackErrors, waitForIslands } from './helpers';

test('home page loads with no console errors', async ({ page }) => {
  const errors = trackErrors(page);
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/SSZ Shop/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('link', { name: 'SSZ Shop home' }).first()).toBeVisible();
  await waitForIslands(page);
  expect(errors).toEqual([]);
});

test('reduced-motion mode still shows all content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Shop by category' })).toBeVisible();
  const tiles = page.locator('main').getByRole('link', { name: /Kitchen/ });
  await expect(tiles.first()).toBeVisible();
  // Nothing in main is left invisible by an animation that never ran.
  const hidden = await page
    .locator('main h1, main h2, main p, main a')
    .evaluateAll((els) =>
      els.filter((el) => Number(getComputedStyle(el).opacity) < 0.99).map((el) => el.textContent),
    );
  expect(hidden).toEqual([]);
});

test('designed 404 page for unknown URLs', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/came back empty/);
  await expect(page.getByRole('link', { name: 'Back to the homepage' })).toBeVisible();
});
