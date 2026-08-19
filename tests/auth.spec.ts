import { test, expect } from '@playwright/test';

test.use({
  storageState: 'playwright/.auth/storageState.json',
});

test('Salesforce authenticated session is valid', async ({ page }) => {
  await page.goto(
    'https://orgfarm-a84f258df6-dev-ed.develop.lightning.force.com/lightning/page/home'
  );

  await expect(page).toHaveTitle(/Home \| Salesforce/i);
});