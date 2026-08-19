import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly appLauncherButton: Locator;
  readonly appSearchInput: Locator;
  readonly salesAppOption: Locator;

  constructor(page: Page) {
    super(page);
    
    this.appLauncherButton = page.getByRole('button', {name: 'App Launcher',});
    this.appSearchInput = page.getByRole('combobox', {name: 'Search apps and items...',});
    this.salesAppOption = page.getByRole('option', {name: 'Sales',exact: true,});
  }

    async open() {
    await this.page.goto('/lightning/page/home');
  }

  async expectHomeLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle("Home | Salesforce");
  }

  async openAppLauncher(): Promise<void> {
    await this.click(this.appLauncherButton);
  }

  async searchApp(appName: string): Promise<void> {
    await this.fill(this.appSearchInput, appName);
  }

  async openSalesApp(): Promise<void> {
    await this.openAppLauncher();
    await this.searchApp('Sales');
    await this.click(this.salesAppOption);

    await expect(this.page).toHaveURL(/lightning/);
  }
}
