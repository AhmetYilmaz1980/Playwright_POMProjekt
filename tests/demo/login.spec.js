import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.js';

test('test', async ({ page }) => {
  const login = new LoginPage(page);
  await login.gotoLoginPage();
  await login.login('tonsmith', 'SuperSecretPassword!');
});