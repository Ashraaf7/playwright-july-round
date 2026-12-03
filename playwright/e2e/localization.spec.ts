import { test, expect } from '@playwright/test';
import localData from '../test-data/local.json';

test('localization test', async ({ page }) => {
    const local = test.info().project.metadata.language;
    await page.goto('https://www.amazon.com/');

    await page.waitForTimeout(3000); //not a best practice, consider using proper wait conditions

    const navItems = await page.locator('#nav-xshop li a');
    await expect(navItems).toHaveText(localData[local]);
});