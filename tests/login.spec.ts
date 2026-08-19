import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Salesforce user can login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login();
  await loginPage.expectLoggedIn();
});