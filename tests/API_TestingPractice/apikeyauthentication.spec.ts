import { test, expect } from '@playwright/test';

test.only('API Key Authentication', async ({ request }) => {

  const response = await request.get(
    'https://api.thedogapi.com/v1/images/search',
    {
      headers: {
        'x-api-key': 'live_MU6i6l2GfO9UYCvMgjcnkw6k6ddXdkaQ3rrmZ0UpEgczxD73TVB1F258Ge7JCwaF'
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  console.log(responseBody);

  expect(Array.isArray(responseBody)).toBeTruthy();
  expect(responseBody.length).toBeGreaterThan(0);

  expect(responseBody[0]).toHaveProperty('id');
  expect(responseBody[0]).toHaveProperty('url');

  expect(responseBody[0].url).toContain('https');
});


test.only('Get All Dog Categories', async ({ request }) => {

  const response = await request.get(
    'https://api.thedogapi.com/v1/categories',
    {
      headers: {
        'x-api-key': 'live_MU6i6l2GfO9UYCvMgjcnkw6k6ddXdkaQ3rrmZ0UpEgczxD73TVB1F258Ge7JCwaF'
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  console.log(responseBody);

  expect(Array.isArray(responseBody)).toBeTruthy();
  expect(responseBody.length).toBe(0);

});

test.only('Get All Dog Breeds', async ({ request }) => {

  const response = await request.get(
    'https://api.thedogapi.com/v1/breeds',
    {
      headers: {
        'x-api-key': 'live_MU6i6l2GfO9UYCvMgjcnkw6k6ddXdkaQ3rrmZ0UpEgczxD73TVB1F258Ge7JCwaF'
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  console.log(responseBody);

  expect(Array.isArray(responseBody)).toBeTruthy();
  expect(responseBody.length).toBeGreaterThan(0);

  expect(responseBody[0]).toHaveProperty('id');
  expect(responseBody[0]).toHaveProperty('name');
  expect(responseBody[0]).toHaveProperty('temperament');
  expect(responseBody[0]).toHaveProperty('life_span');
});