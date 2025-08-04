import { test, expect } from '@playwright/test';
import { RRDBHomePage } from '../../pages/rrdbHomePage.js';
import { getProjectConfig } from '../../config/project.config.js';
import { expectRequired, expectLink } from '../../utils/pageUtils.js';

const project = getProjectConfig();

test.describe('R\u00fcckruf OZG', () => {
  test('home page texts and navigation', async ({ page }) => {
    const home = new RRDBHomePage(page);
    await home.goto();
    await expect(home.heading).toHaveText(project.texts.homeHeading);
    await expectRequired(page, home.searchSelector);
    await expectLink(page, home.contactSelector, project.urls.contact);
  });
});
