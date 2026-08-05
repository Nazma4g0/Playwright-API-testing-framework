import { test, expect } from '@playwright/test'; 
test('Generate OAuth Access Token', async ({ request }) => { 
    const tokenResponse = await request.post('https://github.com/login/oauth/access_token', 
        { 
            form: { 
                client_id: 'Ov23li0ThVS2CM3b1mGb', 
                client_secret: 'f559341855d0c3b482c143657c1f3a05b0a35f7b', 
                code: '663a3b247eda5fb5385a' 
            } 
        }
    );
    expect(tokenResponse.status()).toBe(200); 
    const tokenBody = await tokenResponse.json(); 
    console.log(tokenBody); 
    const accessToken = tokenBody.access_token; 
    console.log('Access Token:', accessToken); 
    const response = await request.get('https://api.github.com/user', 
        { 
            headers: 
            { 
                Authorization: `Bearer ${accessToken}`, 
                Accept: 'application/vnd.github+json' 
            } 
        }
    ); 
    expect(response.status()).toBe(200); 
    const responseBody = await response.json(); 
    console.log(responseBody); });