import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import addFormats from 'ajv-formats'


test('Validate User API Schema', async ({ request }) => {
  // Send GET request
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/users/1'
  );

  // Validate status code
  expect(response.status()).toBe(200);

  // Get response body
  const responseBody = await response.json();

  // JSON Schema
  const schema = {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      name: { type: 'string' },
      username: { type: 'string' },
      email: { type: 'string', format: 'email' },
      address: {
        type: 'object',
        properties: {
          street: { type: 'string' },
          suite: { type: 'string' },
          city: { type: 'string' },
          zipcode: { type: 'string' },
          geo: {
            type: 'object',
            properties: {
              lat: { type: 'string' },
              lng: { type: 'string' }
            },
            required: ['lat', 'lng']
          }
        },
        required: ['street', 'suite', 'city', 'zipcode', 'geo']
      },
      phone: { type: 'string' },
      website: { type: 'string' },
      company: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          catchPhrase: { type: 'string' },
          bs: { type: 'string' }
        },
        required: ['name', 'catchPhrase', 'bs']
      }
    },
    required: [
      'id',
      'name',
      'username',
      'email',
      'address',
      'phone',
      'website',
      'company'
    ]
  };

  // Initialize AJV
  const ajv = new Ajv();
  addFormats(ajv);

  // Validate schema
  const validate = ajv.compile(schema);
  const valid = validate(responseBody);

  // Print validation errors if any
  if (!valid) {
    console.log(validate.errors);
  }

  // Assertion
  expect(valid).toBe(true);
});