import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

  readonly appLauncher;

  constructor(page: Page) {
    super(page);

    this.appLauncher =page.getByRole('button', {name: /app launcher/i});
  }

  async expectLoaded() {await expect(this.page).toHaveTitle(/Home \| Salesforce/i);}
}