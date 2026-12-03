import { test, expect } from '@playwright/test';


test('visual test', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');
    await expect(await page.getByRole('link', { name: 'Samsung galaxy s6' })).toBeVisible();
    await expect(page).toHaveScreenshot({ maxDiffPixels: 70000, stylePath: 'styles.css' })
});

test.only('snapshot test', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');
    const textContents = await page.locator('.nav-item >a').visible().allTextContents();
    console.log(textContents);
    expect(JSON.stringify(textContents)).toMatchSnapshot('nav-item-links.txt');
});