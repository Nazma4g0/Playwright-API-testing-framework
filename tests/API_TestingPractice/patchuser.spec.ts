import {test, expect} from '@playwright/test';

test('PATCH API Validation', async ({request}) => {
    const response = await request.patch('https://jsonplaceholder.typicode.com/users/1', 
        {
            data: {
                
                email: 'updateemail@example.com'
            }
        }
    )
    
    const responseBody = await response.json();
    console.log("ResponseBody: " ,responseBody);
    
    console.log("Status Code:" , response.status());
    expect(response.status()).toBe(200);
    expect(typeof responseBody).toBe('object');
    expect(responseBody.email).toBe('updateemail@example.com')
    expect(responseBody.id).toBe(1);
    expect(responseBody.name).toBeDefined();
    expect(responseBody.email).toBeDefined();
    expect(responseBody.email).toContain('@');
    expect(responseBody.phone).toBeDefined();
    expect(responseBody.website).toBeDefined();
    expect(responseBody.company).toBeDefined();
    expect(typeof responseBody.email).toBe('string');

    

});