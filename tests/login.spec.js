import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { users } from '../test-data.js';

test('Login with eligible test user', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login(users.eligible);

  // Verify login succeeded: we left the login page and the Login button is gone
  await expect(page).not.toHaveURL(/authentication/);
  await expect(page.getByRole('button', { name: 'Login' })).toHaveCount(0);
});