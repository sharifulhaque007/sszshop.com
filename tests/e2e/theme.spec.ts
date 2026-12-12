import { expect, test } from '@playwright/test';
import { htmlTheme, visibleThemeSwitch } from './helpers';

test.describe('theme switch', () => {
  test('defaults to System and follows the device setting', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    expect(await htmlTheme(page)).toBe('dark');
    await expect(page.locator('html')).toHaveAttribute('data-theme-pref', 'system');

    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    expect(await htmlTheme(page)).toBe('light');
  });

  test('Dark choice applies and persists after reload', async ({ page, isMobile }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    const sw = await visibleThemeSwitch(page, isMobile);
    await sw.getByRole('radio', { name: 'Dark' }).check();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0D1230');
    expect(await page.evaluate(() => localStorage.getItem('ssz-theme'))).toBe('dark');

    await page.reload();
    // Set by the inline head script, before first paint.
    expect(await htmlTheme(page)).toBe('dark');
    const sw2 = await visibleThemeSwitch(page, isMobile);
    await expect(sw2.getByRole('radio', { name: 'Dark' })).toBeChecked();
  });

  test('Light choice overrides a dark device', async ({ page, isMobile }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    const sw = await visibleThemeSwitch(page, isMobile);
    await sw.getByRole('radio', { name: 'Light' }).check();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.reload();
    expect(await htmlTheme(page)).toBe('light');
  });

  test('System mode reacts live when the device switches', async ({ page, isMobile }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    const sw = await visibleThemeSwitch(page, isMobile);
    await sw.getByRole('radio', { name: 'Dark' }).check();
    await sw.getByRole('radio', { name: 'System' }).check();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await page.evaluate(() => localStorage.getItem('ssz-theme'))).toBe('system');

    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.emulateMedia({ colorScheme: 'light' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme-pref', 'system');
  });

  test('theme survives a page-to-page navigation', async ({ page, isMobile }) => {
    await page.goto('/');
    const sw = await visibleThemeSwitch(page, isMobile);
    await sw.getByRole('radio', { name: 'Dark' }).check();
    if (isMobile) await page.keyboard.press('Escape');
    await page.locator('footer').getByRole('link', { name: 'SSZ Shop home' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });
});
