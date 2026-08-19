import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { LeadPage } from '../../pages/LeadPage';
import { generateLeadData } from '../../test-data/leadData';

test('Update Lead Status Successfully', async ({ page }) => {

  const homePage = new HomePage(page);
  const leadPage = new LeadPage(page);
  const lead = generateLeadData();
  const newStatus = 'Working - Contacted';
  
  await page.goto('/lightning/page/home');
  await homePage.openSalesApp();
  
  await leadPage.openLeads();
  await leadPage.clickNewLead();
  await leadPage.createLead(lead);
  await leadPage.saveLead();

  // Go back to Leads list
  await leadPage.openLeads();
  await leadPage.searchLead(lead.lastName);
  await leadPage.selectLeadRow();
  await leadPage.openLeadActions();
  await leadPage.clickEditLead();
  await leadPage.updateLeadStatus(newStatus);
  await leadPage.saveEditedLead();
  await expect(page.locator('[role="status"]')).toContainText('was saved');
  await leadPage.verifyLeadStatus(newStatus);

});