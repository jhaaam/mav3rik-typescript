import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { LeadPage } from '../../pages/LeadPage';
import { generateLeadData } from '../../test-data/leadData';

test('Convert Lead - Link Existing Account', async ({ page }) => {
  const homePage = new HomePage(page);
  const leadPage = new LeadPage(page);
  const lead = generateLeadData();

  await page.goto('/lightning/page/home');

  //Open Sales App
  await homePage.openSalesApp();
  // Open Leads
  await leadPage.openLeads();
  // Create Lead
  await leadPage.clickNewLead();
  await leadPage.createLead(lead);
  await leadPage.saveLead();

  // Verify Lead Details Page
  await expect(page.getByRole('heading', {name: `${lead.firstName} ${lead.lastName}`,})).toBeVisible();

  //Convert Modal
  await leadPage.clickConverted();
  await leadPage.selectConvertedStatus();
  await leadPage.verifyConvertLeadModal();
  
  //select existing contact
  await leadPage.selectExistingContact();

  await leadPage.confirmConvertLead();
  await leadPage.verifyLeadConverted();
});