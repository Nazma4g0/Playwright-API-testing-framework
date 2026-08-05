import {test} from "@playwright/test";

test.use({ ignoreHTTPSErrors: true });

test('Continue request demo', async ({page}) => 
{
    await page.route('**/products.json',async (route) => 
    {
        
        const request = route.request();
        console.log("URL:" ,request.url());
        console.log("Method:" ,request.method());
        console.log("Header:" ,request.headers());
        console.log('Products API intercepted');
        await route.continue();
    })
    await page.goto("https://react.shopping-cart-67954.firebaseapp.com/");
    await page.waitForTimeout(5000);


}
);