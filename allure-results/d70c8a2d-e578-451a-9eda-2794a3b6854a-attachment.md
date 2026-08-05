# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API_TestingPractice/bearertoken.spec.ts >> Bearer Token Authentication
- Location: tests/API_TestingPractice/bearertoken.spec.ts:3:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 429
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.only('Bearer Token Authentication', async ({ request }) => {
  4  | 
  5  |   // Login API to get Access Token
  6  |   const loginResponse = await request.post(
  7  |     'https://dummyjson.com/auth/login',
  8  |     {
  9  |       data: {
  10 |         username: 'emilys',
  11 |         password: 'emilyspass'
  12 |       }
  13 |     }
  14 |   );
  15 | 
> 16 |   expect(loginResponse.status()).toBe(200);
     |                                  ^ Error: expect(received).toBe(expected) // Object.is equality
  17 | 
  18 |   const loginBody = await loginResponse.json();
  19 |   console.log(loginBody);
  20 | 
  21 |   const accessToken = loginBody.accessToken;
  22 |   console.log('Access Token:', accessToken);
  23 | 
  24 |   // Profile API using Bearer Token
  25 |   const profileResponse = await request.get(
  26 |     'https://dummyjson.com/auth/me',
  27 |     {
  28 |       headers: {
  29 |         Authorization: `Bearer ${accessToken}`
  30 |       }
  31 |     }
  32 |   );
  33 | 
  34 |   expect(profileResponse.status()).toBe(200);
  35 | 
  36 |   const profileBody = await profileResponse.json();
  37 |   console.log(profileBody);
  38 | 
  39 |   expect(profileBody.username).toBe('emilys');
  40 |   expect(profileBody.email).toBe('emily@example.com');
  41 |   expect(profileBody.firstName).toBe('Emily');
  42 | });
```