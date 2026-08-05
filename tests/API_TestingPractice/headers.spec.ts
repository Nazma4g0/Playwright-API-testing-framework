import {test, expect} from '@playwright/test';

test('Validate API Headers in Playwright', async ({request}) =>
{
    const requestHeaders = {
        'content-type': 'application/json',
        'Accept': 'application/json'
    }
    const response = await request.post('https://jsonplaceholder.typicode.com/users',
        {
          headers : requestHeaders,
          data: {
            name: 'Test user',
            email: 'testuser@gmail.com'
          }  
        }
    );
    const responseBody = await response.json();
    console.log("RespondeBody:" ,responseBody);
    console.log("Responde Headers:" ,response.headers());
    expect(response.status()).toBe(201);
    expect(response.headers()['content-type']).toBeDefined();
    expect(response.headers()['content-type']).toContain('application/json');
    expect(response.headers()['server']).toBeDefined();
    expect(responseBody.name).toBe("Test user");
    expect(responseBody.email).toBe("testuser@gmail.com");
    expect(responseBody.id).toBeDefined();
    expect(typeof responseBody.id).toBe('number');



    


});