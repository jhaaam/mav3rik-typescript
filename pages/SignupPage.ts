import { expect, Page } from '@playwright/test';
import { env } from '../config/env';

export class SignupPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto(env.salesforce.signupUrl);

    await expect(this.page).toHaveURL(/salesforce\.com\/products\/free-trial\/developer/);
  }

  async expectLoaded() {
    await expect(this.page.getByRole('heading', {name: /developer/i})).toBeVisible();
  }
}