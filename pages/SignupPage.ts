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

    if (await cookies.isVisible()) {await cookies.click();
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
    await this.page.locator('.checkbox--faux').click();
  }

  async submit() {
    await this.page.getByRole('button', { name: 'Sign me up' }).click();
  }
}