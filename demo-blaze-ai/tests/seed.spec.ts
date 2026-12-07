import { test, expect } from '@playwright/test';
import { LoginPage } from './../pages/LoginPage';
import data from './../test-data/login-data.json';
test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    // generate code here.
    const loginPage = new LoginPage(page);
    await loginPage.navigateToHome();
    await loginPage.openLoginModal();
    await loginPage.login(data[0].username, data[0].password);
  });
});
