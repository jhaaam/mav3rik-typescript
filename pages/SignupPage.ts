import { expect, Page } from '@playwright/test';
import { env } from '../config/env';
import { SignupData } from '../test-data/signupData';

export class SignupPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto(env.salesforce.signupUrl);

    await expect(this.page).toHaveURL(/salesforce\.com\/products\/free-trial\/developer/);
  }

  async acceptCookies() {
    const cookies = this.page.getByRole('button', {name: 'Accept All Cookies'});

    try {
    await cookies.waitFor({ state: 'visible', timeout: 5000 });
    await cookies.click();
  } catch {
    console.log('Cookie banner not displayed.');
  }
  }

  async fillRegistrationForm(data: SignupData) {
    await this.page.getByRole('textbox', { name: 'First name' }).fill(data.firstName);
    await this.page.getByRole('textbox', { name: 'Last name' }).fill(data.lastName);
    await this.page.getByRole('textbox', { name: 'Job title' }).fill(data.jobTitle);
    await this.page.getByRole('textbox', { name: 'Company' }).fill(data.company);
    await this.page.getByLabel('Country/region').selectOption(data.country);
    await this.page.getByRole('textbox', { name: 'Work email' }).fill(data.email);
  }

  async acceptTerms() {
    const checkbox= this.page.locator('.checkbox--faux');

    await checkbox.waitFor({state: 'visible',timeout: 10000,});
    await checkbox.click();
  }
  
  async submit() {
    await this.page.getByRole('button', { name: 'Sign me up' }).click();
    console.log('Complete CAPTCHA manually if displayed.');

  await this.page.pause();
  }
}