import {test, expect} from '@playwright/test';

test('Update User using PUT API', async ({request}) => {
    const response = await request.put('https://jsonplaceholder.typicode.com/users/1', 
        {
            data: {
                name: 'update name',
                email: 'updatedemail@example.com'
            }
        }
    )
    
    const responseBody = await response.json();
    console.log(responseBody);
    console.log("Status Code:" , response.status());
    expect(response.status()).toBe(200);
    expect(typeof responseBody).toBe('object');
    expect(responseBody.name).toBe('update name')
    expect(responseBody.email).toBe('updatedemail@example.com')

    expect(responseBody.id).toBe(1);

    expect(responseBody.name).toBeDefined();
    expect(responseBody.email).toBeDefined();
    expect(responseBody.email).toContain('@');
});