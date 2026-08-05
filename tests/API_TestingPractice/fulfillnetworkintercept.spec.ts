import {test} from "@playwright/test";

test.use({ ignoreHTTPSErrors: true });

test('Fulfill Product APT - show only 3 products', async ({page}) => 
{
    await page.route('**/products.json',async (route) => 
    {
        console.log('Mocking Products API response');
        const response = await route.fetch();
        const body = await response.json();
        body.products = body.products.slice(0,3);
        await route.fulfill({response, body:JSON.stringify(body)});
    })
    await page.goto('https://react.shopping-cart-67954.firebaseapp.com/');
    await page.waitForTimeout(5000);


}
);