import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export interface LeadData {
  firstName: string;
  lastName: string;
  company: string;
  phone: string;
  mobile: string;
  email: string;
  title: string;
  website: string;
  leadSource: string;
}

export class LeadPage extends BasePage {
  readonly leadsLink: Locator;
  readonly newButton: Locator;
  readonly saveButton: Locator;

  readonly salutationDropdown: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly phoneInput: Locator;
  readonly mobileInput: Locator;
  readonly companyInput: Locator;
  readonly emailInput: Locator;
  readonly titleInput: Locator;
  readonly websiteInput: Locator;

  readonly leadStatusDropdown: Locator;
  readonly leadSourceDropdown: Locator;
  readonly industryDropdown: Locator;
  readonly ratingDropdown: Locator;

  readonly rowActionButton: Locator;
  readonly searchListInput: Locator;

  constructor(page: Page) {
    super(page);

    this.leadsLink = page.getByRole('link', { name: 'Leads' });
    this.newButton = page.getByRole('button', {name: 'New',});
    this.saveButton = page.getByRole('button', {name: /^Save$/,});
    this.salutationDropdown = page.getByRole('combobox', {name: 'Salutation',});
    this.firstNameInput = page.getByRole('textbox', {name: 'First Name',});
    this.lastNameInput = page.getByRole('textbox', {name: 'Last Name',});
    this.phoneInput = page.getByRole('textbox', {name: 'Phone',});
    this.mobileInput = page.getByRole('textbox', {name: 'Mobile',});
    this.companyInput = page.getByRole('textbox', {name: 'Company',});
    this.emailInput = page.getByRole('textbox', {name: 'Email',});
    this.titleInput = page.getByRole('textbox', {name: 'Title',});
    this.websiteInput = page.getByRole('textbox', {name: 'Website',});
    this.leadStatusDropdown = page.getByRole('combobox', {name: 'Lead Status',});
    this.leadSourceDropdown = page.getByRole('combobox', {name: 'Lead Source',});
    this.industryDropdown = page.getByRole('combobox', {name: 'Industry',});
    this.ratingDropdown = page.getByRole('combobox', {name: 'Rating',});

    this.rowActionButton = page.getByRole('button', { name: 'Show Actions' }).first();
    this.searchListInput = page.getByRole('searchbox', {name: /search this list/i,});
  }

  async openLeads(): Promise<void> {
    await this.click(this.leadsLink);

    await expect(this.page).toHaveURL(/Lead\/list/i);
  }

  async clickNewLead(): Promise<void> {
    await this.click(this.newButton);
  }

  async createLead(data: LeadData): Promise<void> {
    await this.click(this.salutationDropdown);
    await this.page.locator('[role="listbox"]').getByText('Mr.', { exact: true }).click();
    await this.fill(this.firstNameInput, data.firstName);
    await this.fill(this.lastNameInput, data.lastName);
    await this.fill(this.phoneInput, data.phone);
    await this.fill(this.mobileInput, data.mobile);
    await this.fill(this.companyInput, data.company);
    await this.fill(this.titleInput, data.title);
    await this.fill(this.emailInput, data.email);
    await this.fill(this.websiteInput, data.website);

    await this.selectLeadStatus('Open - Not Contacted');
    await this.selectLeadSource(data.leadSource);
    await this.selectIndustry('Communications');
    await this.selectRating('Hot');
  }

  async selectLeadStatus(status: string): Promise<void> {
    await this.click(this.leadStatusDropdown);
    await this.page.locator('[role="listbox"]').getByText(status, { exact: true }).click();
}

  async selectLeadSource(source: string): Promise<void> {
    await this.click(this.leadSourceDropdown);
    await this.page.locator('[role="listbox"]').getByText(source, { exact: true }).click();
  }

  async selectIndustry(industry: string): Promise<void> {
    await this.click(this.industryDropdown);
    await this.page.locator('[role="listbox"]').getByText(industry, { exact: true }).click();
  }

  async selectRating(rating: string): Promise<void> {
    await this.click(this.ratingDropdown);
    await this.page.locator('[role="listbox"]').getByText(rating, { exact: true }).click();
  }

  async saveLead(): Promise<void> {
    await this.click(this.saveButton);
  }

  async openLeadActions(): Promise<void> {
  await this.click(this.rowActionButton);
  }

  async clickEditLead(): Promise<void> {
  await this.page.getByRole('menuitem', {name: 'Edit',exact: true,}).click();
  }

  async updateLeadStatus(status: string): Promise<void> {
  await this.click(this.leadStatusDropdown);

  await this.page.getByRole('option', { name: status }).click()
  }

  async saveEditedLead(): Promise<void> {
  await this.page.getByRole('button', {name: /^Save$/,}).click();
  }

  async searchLead(leadName: string): Promise<void> {
  await this.fill(this.searchListInput, leadName);
  await this.searchListInput.press('Enter');

  await expect(this.page.getByRole('link', { name: leadName }).first()).toBeVisible();
  }
  
  async selectLeadRow(): Promise<void> {
  await this.page.locator('.slds-checkbox_faux').first().click();
  }

  async verifyLeadStatus(status: string): Promise<void> {
  await expect(this.page.getByText(status, { exact: true }).first()).toBeVisible();
  }

  async clickConverted(): Promise<void> {
  await this.page.getByTitle('Converted', { exact: true }).click();
  }
  async selectConvertedStatus(): Promise<void> {
  const buttons = this.page.locator('button').filter({ hasText: 'Select Converted Status' });

  console.log('Matches:', await buttons.count());

  await buttons.first().click();
  }

  async verifyConvertLeadModal(): Promise<void> {
  await expect(this.page.getByRole('heading', {name: 'Convert Lead',})).toBeVisible();
  // Salesforce needs time to process the selected status
  await this.page.waitForTimeout(3000);

  await expect(
    this.page.getByRole('button', {
      name: 'Convert',
    })
  ).toBeEnabled();
  }

  async markStatusAsCurrent(): Promise<void> {
  await this.page.locator('button').filter({ hasText: 'Select Converted Status' }).click();
  }

  async confirmConvertLead (): Promise<void> {
  await this.page.getByRole('button', { name: /^Convert$/ }).click();
  }

  async verifyLeadConverted(): Promise<void> {
  await expect(this.page.getByRole('heading', {name: /Your lead has been converted/i,})).toBeVisible();
  }
  async goToLeads(): Promise<void> {
  await this.page.getByRole('button', {name: 'Go to Leads',}).click();
  }

  async verifyLeadsListPage(): Promise<void> {
  await expect(this.page).toHaveURL(/lightning\/o\/Lead\/list/);
  };

  async createLeadWithoutLastName(data: LeadData): Promise<void> {
  await this.click(this.salutationDropdown);

  await this.page.locator('[role="listbox"]').getByText('Mr.', { exact: true }).click();
  await this.fill(this.firstNameInput, data.firstName);
  await this.fill(this.companyInput, data.company);
  }

  //Existing account
  async selectExistingAccount(): Promise<void> {
  // Existing Account radio button
  await this.page.locator('.runtime_sales_leadConvertMatchPanelDesktop > .header > .slds-radio > .slds-radio__label > .slds-radio_faux').first().click();
  const accountSearch = this.page.getByRole('combobox', { name: 'Account Search' });

  // Search Account
  await accountSearch.click();
  await accountSearch.fill('test');
  // Select first matching account from dropdown
  await this.page.getByRole('option', {name: 'test',exact: true,}).click();
  // Verify redirected back to Convert Lead modal
  await expect(this.page.getByRole('heading', {name: 'Convert Lead',})).toBeVisible();
  }

  //Existing Contact
  async selectExistingContact(): Promise<void> {
  // Existing Contact radio button
  await this.page.locator('.entityPanel.slds-box_border.collapse > .col4 > .matchPanel > .runtime_sales_leadConvertMatchPanelDesktop > .header > .slds-radio > .slds-radio__label > .slds-radio_faux').first().click();
  const contactSearch = this.page.getByRole('combobox', {name: 'Contact Search',});

  await contactSearch.click();
  await contactSearch.fill('test');
  await contactSearch.press('Enter');

  // Select first matching account from dropdown
  await this.page.getByRole('option', {name: 'test test test',exact: true,}).click();
  // Verify redirected back to Convert Lead modal
  await expect(this.page.getByRole('heading', {name: 'Convert Lead',})).toBeVisible();
  }

  async getLeadIdFromUrl(): Promise<string> {
  const currentUrl = this.page.url();
  const match = currentUrl.match(/\/Lead\/([a-zA-Z0-9]{18})\/view/);

  if (!match) {throw new Error('Lead ID not found in URL');
  }
  return match[1];
  }
}