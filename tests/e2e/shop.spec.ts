import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers';

test('header links reach wishlist, account, track order and contact', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /^Wishlist, / })).toBeVisible();
  if (!isMobile) {
    await expect(page.getByRole('link', { name: 'Your account' })).toBeVisible();
    const help = page.getByRole('navigation', { name: 'Quick links' });
    await expect(help.getByRole('link', { name: 'Track order' })).toBeVisible();
    await expect(help.getByRole('link', { name: 'Contact', exact: true })).toBeVisible();
  }
  for (const path of ['/wishlist', '/account', '/track-order', '/contact']) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
  }
});

test('add a product to the cart from its page', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/p/pocket-power-bank-20000');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/power bank/i);
  await page.getByRole('button', { name: 'Increase quantity' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('button', { name: 'Cart, 2 items' })).toBeVisible();
  await expect(page.getByRole('status').filter({ hasText: 'Added' })).toBeVisible();
  // The cart survives a reload.
  await page.reload();
  await expect(page.getByRole('button', { name: 'Cart, 2 items' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('quick add on a product card puts it in the cart', async ({ page }) => {
  await page.goto('/c/gadgets');
  await page.getByRole('button', { name: 'Add Pocket power bank 20,000 mAh to cart' }).click();
  // The count updates once the picture has flown into the cart.
  await expect(page.getByRole('button', { name: 'Cart, 1 item' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Cart, 1 item' })).toBeVisible();
});

test('saved products show on the wishlist page', async ({ page }) => {
  await page.goto('/wishlist');
  await expect(page.getByText('Nothing saved yet')).toBeVisible();
  await page.goto('/c/kitchen');
  await page.getByRole('button', { name: 'Save Pull-cord vegetable chopper to wishlist' }).click();
  await expect(
    page.getByRole('button', { name: 'Remove Pull-cord vegetable chopper from wishlist' }),
  ).toBeVisible();
  await page.goto('/wishlist');
  await expect(page.getByRole('link', { name: 'Pull-cord vegetable chopper' })).toBeVisible();
  await expect(page.getByText('Nothing saved yet')).toBeHidden();
});

test('search finds products by name', async ({ page }) => {
  await page.goto('/search?q=trimmer');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/trimmer/);
  await expect(page.getByRole('link', { name: 'Precision beard trimmer' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Pull-cord vegetable chopper' })).toBeHidden();
});

test('account and track order forms check the phone number', async ({ page }) => {
  await page.goto('/account');
  const signIn = page.getByRole('tabpanel', { name: 'Sign in' });
  await signIn.getByLabel('Mobile number').fill('12345');
  await signIn.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByText('Bangladesh mobile numbers start with 01.')).toBeVisible();

  await page.goto('/track-order');
  await page.getByLabel('Order number').fill('ssz-10234');
  await page.getByLabel('Mobile number').fill('01712345678');
  await page.getByRole('button', { name: 'Track order' }).click();
  await expect(page.getByRole('heading', { name: 'Order SSZ-10234' })).toBeVisible();
});
