import { test } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';
import { signupData } from '../utils/dataGenerator';

test('Salesforce Developer signup page is accessible', async ({ page }) => {
    const signupPage = new SignupPage(page);

    // Navigate to the Salesforce Developer signup page
    await signupPage.open();
    await signupPage.acceptCookies();
    await signupPage.fillRegistrationForm(signupData);
    await signupPage.acceptTerms();
    await signupPage.submit();
  }
);