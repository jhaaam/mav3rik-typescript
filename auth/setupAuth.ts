import { chromium } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

async function setupAuth() {
  console.log('AUTH SETUP STARTED');

  const browser = await chromium.launch({
    headless: false,
  });

  console.log('BROWSER LAUNCHED');

  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('PAGE CREATED');

  const loginPage = new LoginPage(page);

  console.log('OPENING SALESFORCE...');
  await loginPage.open();

  console.log('SALESFORCE OPENED');

  await loginPage.login();

  console.log('LOGIN SUBMITTED');
  console.log('Complete Salesforce authentication if required.');
  console.log('When you are on the Salesforce Lightning Home page, click Resume.');

  await page.pause();

  console.log('Current URL:', page.url());
  console.log('Current Title:', await page.title());

  // Verify we are authenticated before saving
  await page.waitForURL(/lightning\.force\.com/, {
    timeout: 120000,
  });

  const cookies = await context.cookies();

  console.log(
    'Salesforce SID cookies:',
    cookies
      .filter(cookie => cookie.name === 'sid')
      .map(cookie => ({
        domain: cookie.domain,
        name: cookie.name,
      }))
  );

  console.log('SAVING STORAGE STATE...');

  await context.storageState({
    path: 'playwright/.auth/storageState.json',
  });

  console.log('STORAGE STATE SAVED');

  await browser.close();

  console.log('AUTH SETUP COMPLETED');
}

setupAuth().catch((error) => {
  console.error('AUTH SETUP FAILED');
  console.error(error);
  process.exit(1);
});