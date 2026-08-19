import { expect, Page } from '@playwright/test';
import { env } from '../config/env';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto(env.salesforce.loginUrl);

    await expect(this.page).toHaveURL(/login\.salesforce\.com/);
  }

  async enterUsername() {
    await this.page.getByRole('textbox', { name: 'Username' }).fill(env.salesforce.username);
  }

  async enterPassword() {
    await this.page.getByRole('textbox', { name: 'Password' }).fill(env.salesforce.password);
  }

  async clickLogin() {
    await this.page.getByRole('button', { name: 'Log In' }).click();
  }

  async login() {
    await this.enterUsername();
    await this.clickLogin();
    await this.enterPassword();
    await this.clickLogin();
  }

  async expectLoggedIn(){
    await expect(this.page.getByRole('button', { name : /app launcher/i })).toBeVisible();
  }
}