import { getProjectConfig } from '../config/project.config.js';

const project = getProjectConfig();

export class RRDBHomePage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: project.texts.homeHeading });
    this.searchSelector = 'input[required]';
    this.searchField = page.locator(this.searchSelector);
    this.searchButton = page.getByRole('button', { name: project.texts.searchButton });
    this.contactSelector = 'a[href*="kontakt"]';
  }

  async goto() {
    await this.page.goto('/');
  }
}
