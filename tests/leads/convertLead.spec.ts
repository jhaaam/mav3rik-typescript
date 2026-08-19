import { test, expect } from '@playwright/test';

import { HomePage } from '../../pages/HomePage';
import { LeadPage } from '../../pages/LeadPage';

import { generateLeadData } from '../../test-data/leadData';

test.describe('Lead Management', () => {

  test('Update Lead Status Successfully', async ({ page }) => {

    const homePage = new HomePage(page);
    const leadPage = new LeadPage(page);

    const lead = generateLeadData();

    await page.goto('/lightning/page/home');

    await homePage.expectHomeLoaded();

    await homePage.openSalesApp();

    await leadPage.openLeads();

    await leadPage.clickNewLead();

    await leadPage.createLead(lead);

    await leadPage.saveLead();

    await leadPage.clickEditLead();

    await leadPage.updateLeadStatus('Qualified');

    await leadPage.saveEditedLead();

    await expect(
      page.getByText('Qualified')
    ).toBeVisible();

  });

});