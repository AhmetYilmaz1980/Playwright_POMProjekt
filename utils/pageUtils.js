import { expect } from '@playwright/test';

export async function expectRequired(page, selector) {
  const field = page.locator(selector);
  await expect(field).toHaveAttribute(/(required|aria-required)/, /true/);
}

export async function expectLink(page, selector, expectedUrl) {
  await page.locator(selector).click();
  await expect(page).toHaveURL(expectedUrl);
}
