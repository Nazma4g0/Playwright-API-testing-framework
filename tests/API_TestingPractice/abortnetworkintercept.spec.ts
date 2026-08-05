import {test} from "@playwright/test";

test.use({ ignoreHTTPSErrors: true });

test('Abort Product APT', async ({page}) => 
{
    await page.route('**/products.json',async (route) => 
    {
        
        console.log('Products API Blocked');
        await route.abort();
    })
    await page.goto('https://react.shopping-cart-67954.firebaseapp.com/');
    await page.waitForTimeout(5000);


}
);