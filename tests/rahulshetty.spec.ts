import { test, expect } from '@playwright/test';

test('login, add iPhone X to cart, checkout and verify cart', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  await page.check('#terms');

  await Promise.all([
    page.waitForURL('**/shop'),
    page.click('#signInBtn'),
  ]);

  const productCard = page.locator('.card').filter({ hasText: 'iphone X' }).first();
  await expect(productCard).toBeVisible({ timeout: 15000 });

  await productCard.locator('button', { hasText: 'Add' }).click();

  await Promise.all([
    page.waitForURL('**/cart'),
    page.locator('text=Checkout').first().click(),
  ]);

  const checkoutRow = page.locator('tr').filter({ hasText: 'iphone X' }).first();
  await expect(checkoutRow).toBeVisible({ timeout: 15000 });
  await expect(checkoutRow).toContainText('iphone X');
});
