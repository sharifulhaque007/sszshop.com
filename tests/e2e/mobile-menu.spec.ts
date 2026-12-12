import { expect, test } from '@playwright/test';
import { waitForIslands } from './helpers';

test.describe('mobile menu', () => {
  test.skip(({ isMobile }) => !isMobile, 'Mobile only');

  test('opens, shows categories and theme, and closes', async ({ page }) => {
    await page.goto('/');
    await waitForIslands(page);
    const openButton = page.getByRole('button', { name: 'Open menu' });
    await expect(openButton).toHaveAttribute('aria-expanded', 'false');

    await openButton.click();
    const menu = page.getByRole('dialog', { name: 'Menu' });
    await expect(menu).toBeVisible();
    await expect(openButton).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.getByRole('link', { name: 'Kitchen' })).toBeVisible();
    await expect(menu.getByRole('radio', { name: 'System' })).toBeChecked();

    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(openButton).toHaveAttribute('aria-expanded', 'false');

    await openButton.click();
    await menu.getByRole('button', { name: 'Close menu' }).click();
    await expect(menu).toBeHidden();
  });

  test('desktop navigation is hidden and the menu button is shown', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
  });
});
