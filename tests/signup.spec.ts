import { test } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';

test(
  'Salesforce Developer signup page is accessible',
  async ({ page }) => {
    const signupPage = new SignupPage(page);

    // Navigate to the Salesforce Developer signup page
    await signupPage.open();

    // Validate that the signup page is displayed
    await signupPage.expectLoaded();
  }
);