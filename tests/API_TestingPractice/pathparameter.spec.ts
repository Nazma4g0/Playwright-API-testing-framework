import { test, expect } from '@playwright/test';

test.describe('Path Parameters and Query Parameters', () => {

  test('Path Parameters Example', async ({ request }) => {

    
    const response = await request.get(
      'https://restful-booker.herokuapp.com/booking/1'
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    console.log(responseBody);

    expect(responseBody).toHaveProperty('firstname');
    expect(responseBody).toHaveProperty('lastname');
  });

});



test('Path Parameter Example', async ({ request }) => {

  const bookingId = 1;

  const response = await request.get(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  console.log(responseBody);

  expect(responseBody).toHaveProperty('firstname');
  expect(responseBody).toHaveProperty('lastname');
});