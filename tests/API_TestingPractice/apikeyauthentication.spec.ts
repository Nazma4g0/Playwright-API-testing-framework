import { test, expect } from '@playwright/test';

test('API Key Authentication', async ({ request }) => {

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