import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import loginData from '../../test-data/login-data.json';

for (const data of loginData) {
  test(data.scenario, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToHome();
    await loginPage.openLoginModal();
    await loginPage.login(data.username, data.password);

    if (data.shouldSucceed) {
      await loginPage.verifySuccessfulLogin(data.expectedMessage);
    } else {
      await loginPage.verifyFailedLogin(data.expectedMessage);
    }
  });
}
