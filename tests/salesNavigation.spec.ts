import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('navigate to sales application', async ({ page }) => {
  const homePage = new HomePage(page);

  await page.goto('/lightning/page/home');
  await homePage.expectHomeLoaded();
  await homePage.openSalesApp();
});