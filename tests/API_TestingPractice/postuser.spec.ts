import {test, expect} from '@playwright/test';

test('Create user using POST API', async ({request}) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/users', {
        data:
        {
            name: 'Test user',
            email: 'testuser@example.com'
        }
    }
)
    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    console.log(responseBody);

    expect(responseBody.name).toBe('Test user')
    expect(responseBody.email).toBe('testuser@example.com')
    expect(responseBody.id).toBeDefined();
    expect(typeof responseBody.id).toBe('number');
    expect(responseBody.name).toBeDefined();
    expect(responseBody.email).toBeDefined();
    expect(responseBody.name).not.toBe('');
    expect(responseBody.email).toContain('@');

});
