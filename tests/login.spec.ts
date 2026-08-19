import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Salesforce Login', () => {

  test('Salesforce user can login successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);
    
    await loginPage.open();
    await loginPage.login();
    await loginPage.expectLoggedIn();

  });

});