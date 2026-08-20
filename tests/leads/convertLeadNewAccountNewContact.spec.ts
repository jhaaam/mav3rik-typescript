import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { LeadPage } from '../../pages/LeadPage';
import { generateLeadData } from '../../test-data/leadData';

test('Convert Lead - Create New Account and New Contact', async ({ page }) => {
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
  // Validate Lead ID
  const leadId = await leadPage.getLeadIdFromUrl();
  expect(leadId).toMatch(/^00Q[a-zA-Z0-9]{15}$/);

  // Verify Lead Details Page
  await expect(page.getByRole('heading', {name: `${lead.firstName} ${lead.lastName}`,})).toBeVisible();

  // convert lead
  await leadPage.clickConverted();
  await leadPage.selectConvertedStatus();
  await leadPage.verifyConvertLeadModal();

  // Capture Lead Conversion API Response
  const conversionResponsePromise = page.waitForResponse(
    response =>
      response.url().includes('convertLeadServer') &&
      response.request().method() === 'POST'
  );

  //click convert
  await leadPage.confirmConvertLead();
  // Get API Response
  const conversionResponse = await conversionResponsePromise;
  expect(conversionResponse.ok()).toBeTruthy();
  const responseData = await conversionResponse.json();
  // API Validation
  expect(responseData.actions[0].state).toBe('SUCCESS');
  expect(responseData.actions[0].returnValue.hasError).toBe(false);
  expect(responseData.actions[0].returnValue.accountId).toMatch(/^001/);
  expect(responseData.actions[0].returnValue.contactId).toMatch(/^003/);
  expect(responseData.actions[0].returnValue.opportunityId).toMatch(/^006/);

  //validation
  await leadPage.verifyLeadConverted();

  // Return to Leads list
  await leadPage.goToLeads();
  await leadPage.verifyLeadsListPage();
});