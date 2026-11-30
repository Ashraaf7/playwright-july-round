import { test, chromium } from '@playwright/test';
import mockedRequest from '../../test-data/mockedRequest.json';
import mockedResponse from '../../test-data/mockedResponse.json';

test.skip('Mocking request body', async ({ page }) => {
    await page.route('**/bycat', async route => {
        await route.continue(
            {
                postData: JSON.stringify(mockedRequest)
            }
        )
    });

    await page.goto('https://www.demoblaze.com/index.html', { waitUntil: 'networkidle' });
    await page.getByRole('link', { name: 'Laptops' }).click(); //trigger /bycat request
});

test.fail('Mocking request header', async ({ page }) => {

    await page.route('**/bycat', async (route, request) => {
        const headers = {
            ...request.headers(),
            "accept-language": "ar_EG"
        }
        await route.continue(
            {
                headers
            }
        )
    });

    await page.route('**/bycat', async route => {
        await route.continue(
            {
                postData: JSON.stringify(mockedRequest)
            }
        )
    });
    await page.goto('https://www.demoblaze.com/index.html', { waitUntil: 'networkidle' });
    await page.getByRole('link', { name: 'Laptops' }).click(); //trigger /bycat request
});

test('Mocking request header by fallback', async ({ page }) => {
    await page.route('**/bycat', async (route, request) => {
        console.log('Fallback for headers');
        const headers = {
            ...request.headers(),
            "accept-language": "ar_EG"
        }
        await route.fallback(

            {
                headers
            }
        )
    });

    await page.route('**/bycat', async route => {
        console.log('Fallback for postData');
        await route.fallback(
            {
                postData: JSON.stringify(mockedRequest)
            }
        )
    });
    await page.goto('https://www.demoblaze.com/index.html', { waitUntil: 'networkidle' });
    await page.getByRole('link', { name: 'Laptops' }).click(); //trigger /bycat request
});

test('Mocking response', async ({ page }) => {
    await page.route('**/entries', async (route, request) => {
        await route.fulfill(
            {
                contentType: 'application/json',
                body: JSON.stringify(mockedResponse)
            }
        )
    });

    await page.goto('https://www.demoblaze.com/index.html', { waitUntil: 'networkidle' });
});

test('Abort request', async ({ page }) => {
    await page.route('**/entries', async route => {
        await route.abort('accessdenied');
    });
    await page.goto('https://www.demoblaze.com/index.html', { waitUntil: 'networkidle' });

});

test('Record HAR', async ({ }) => {
    const browser = await chromium.launch();
    const context = await browser.newContext({
        recordHar: {
            path: 'har-file.har',
            mode: 'full',
            'content': 'embed'
        }
    });
    const page = await context.newPage();

    await page.goto('https://www.demoblaze.com/index.html');
    await context.close();
    await browser.close();

});