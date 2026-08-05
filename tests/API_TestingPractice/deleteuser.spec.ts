import {test, expect} from '@playwright/test';

test('Delete user using Delete API', async ({request}) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/users/1')
       
    console.log("Status Code:" , response.status());
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody).toEqual({});
});