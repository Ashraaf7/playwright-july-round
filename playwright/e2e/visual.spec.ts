import { test, expect } from '@playwright/test';


test('visual test', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');
    await expect(await page.getByRole('link', { name: 'Samsung galaxy s6' })).toBeVisible();
    await expect(page).toHaveScreenshot({ maxDiffPixels: 70000, stylePath: 'styles.css' });
});