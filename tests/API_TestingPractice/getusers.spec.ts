import {test, expect} from '@playwright/test';

test('Get Users API Test', async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users');

    // validate status code
    expect(response.status()).toBe(200);

    // convert response to json
    const responseBody = await response.json();
    console.log(responseBody);

    //validate array length
    expect(Array.isArray(responseBody)).toBeTruthy();
    expect(responseBody.length).toBe(10);

    //validate the first user
    const firstuser = responseBody[0];
    expect(firstuser.id).toBe(1);
    expect(firstuser.name).toBeDefined();
    expect(firstuser.email).toBeDefined();
    expect(firstuser.name).toBe('Leanne Graham')

    //validate nested object (address)
    expect(firstuser.address).toBeDefined();
    expect(firstuser.address.city).toBeDefined();
    expect(firstuser.address.zipcode).toBeDefined();

    //validate nested object (company)
    expect(firstuser.company).toBeDefined();
    expect(firstuser.company.name).toBeDefined();

    //validate all users (loop)
    for (const user of responseBody) {
        expect(user.id).toBeDefined();
        expect(user.email).toContain('@');
        expect(user.phone).toBeDefined();

    }

    //data type validation
    expect(typeof firstuser.id).toBe('number');
    expect(typeof firstuser.name).toBe('string');

    //emply validation
    expect(firstuser.id).not.toBe('');

});

