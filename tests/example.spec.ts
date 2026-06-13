import { test, expect } from '@playwright/test';

test('basic example test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
  const heading = page.locator('h1');
  await expect(heading).toHaveText('Example Domain');
});
