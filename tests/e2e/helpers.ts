import { expect, type Page } from '@playwright/test';

/** Collect console errors and uncaught exceptions while a test runs. */
export function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
}

/** Wait until React islands have hydrated (Astro removes the `ssr` attribute). */
export async function waitForIslands(page: Page): Promise<void> {
  await page.waitForFunction(() => document.querySelectorAll('astro-island[ssr]').length === 0);
}

/**
 * Return the theme switch that is visible for this viewport:
 * in the header on desktop, inside the menu on mobile.
 */
export async function visibleThemeSwitch(page: Page, isMobile: boolean) {
  await waitForIslands(page);
  if (isMobile) {
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.getByRole('dialog', { name: 'Menu' });
    await expect(menu).toBeVisible();
    return menu.getByTestId('theme-switch');
  }
  return page.locator('header').getByTestId('theme-switch');
}

export async function htmlTheme(page: Page) {
  return page.locator('html').getAttribute('data-theme');
}
