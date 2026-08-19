import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { LeadPage } from '../../pages/LeadPage';
import { generateLeadData } from '../../test-data/leadData';

test.describe('Lead Management', () => {
 
  test('Create new Lead successfully', async ({ page }) => {

    const homePage = new HomePage(page);
    const leadPage = new LeadPage(page);
    const lead = generateLeadData();

    // Verify authenticated session
    await page.goto('/lightning/page/home');

    console.log('Current URL:', page.url());
    console.log('Current Title:', await page.title());

    await homePage.expectHomeLoaded();

    // Open Sales App
    await homePage.openSalesApp();

    // Open Leads
    await leadPage.openLeads();

    // New Lead
    await leadPage.clickNewLead();

    // Fill Lead Form
    await leadPage.createLead(lead);

    // Save
    await leadPage.saveLead();

    // Validation
    await expect(page.getByRole('heading', {name: `${lead.firstName} ${lead.lastName}`,})).toBeVisible();

    await expect(page.getByText(lead.company).last()).toBeVisible();

    console.log(
      `Lead Created: ${lead.firstName} ${lead.lastName}`
    );
  });

test('Should show validation error when Last Name is empty', async ({ page }) => {
  const homePage = new HomePage(page);
  const leadPage = new LeadPage(page);
  const lead = generateLeadData();

  await page.goto('/lightning/page/home');

  await homePage.openSalesApp();
  await leadPage.openLeads();
  await leadPage.clickNewLead();

  // Required fields only
  await leadPage.click(leadPage.salutationDropdown);

  await page
    .locator('[role="listbox"]')
    .getByText('Mr.', { exact: true })
    .click();

  await leadPage.fill(leadPage.firstNameInput, lead.firstName);

  // Intentionally skip Last Name

  await leadPage.fill(leadPage.companyInput, lead.company);

  await leadPage.saveLead();

  // Validation
  await expect(
    page.getByText('Complete this field.')
  ).toBeVisible();
});

  test('Duplicate Lead Email Validation', async ({ page}) => {

  });
});