import { test, expect } from '@playwright/test';

test('Playwright framework smoke test', async ({ page }) => {
  await page.goto('https://www.salesforce.com/products/free-trial/developer/');

  await expect(page).toHaveTitle(/Salesforce/i);
});

