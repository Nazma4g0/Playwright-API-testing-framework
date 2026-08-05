# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: products/GetProducts.spec.ts >> API 1 - Get All Products List >> Should return all products with status code 200
- Location: tests/products/GetProducts.spec.ts:10:7

# Error details

```
SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
```

# Test source

```ts
  1  | 
  2  | import { test, expect } from "@playwright/test";
  3  | import Ajv from "ajv";
  4  | import { ProductAPI } from "../../src/api/ProductAPI";
  5  | import { ProductSchema } from "../../src/schemas/ProductSchema";
  6  | import { StatusCodes } from "../../src/constants/StatusCodes";
  7  | 
  8  | test.describe("API 1 - Get All Products List", () => {
  9  | 
  10 |   test("Should return all products with status code 200", async () => {
  11 |     const productAPI = new ProductAPI();
  12 |     const response = await productAPI.getAllProducts();
  13 |     expect(response.status()).toBe(StatusCodes.OK);
> 14 |     const responseBody = await response.json();
     |                          ^ SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
  15 |     expect(responseBody.responseCode).toBe(200);
  16 |     expect(Array.isArray(responseBody.products)).toBeTruthy();
  17 |     expect(responseBody.products.length).toBeGreaterThan(0);
  18 |     const ajv = new Ajv();
  19 |     const validate = ajv.compile(ProductSchema);
  20 |     const valid = validate(responseBody);
  21 |     expect(valid).toBeTruthy();
  22 |     if (!valid) {
  23 |       console.log(validate.errors);
  24 |     }
  25 | 
  26 |   });
  27 | 
  28 | });
  29 | 
  30 | 
  31 |     
  32 | 
  33 | 
  34 | 
```