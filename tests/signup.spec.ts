import { test } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';

test('Salesforce Developer signup page is accessible', async ({ page }) => {
  const signupPage = new SignupPage(page);

  await signupPage.open();
  await signupPage.expectLoaded();
});