# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: products/GetProducts.spec.ts >> API 1 - Get All Products List >> Should return all products with status code 200
- Location: tests/products/GetProducts.spec.ts:9:7

# Error details

```
SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import Ajv from "ajv";
  3  | import { ProductAPI } from "../../src/api/ProductAPI";
  4  | import { ProductSchema } from "../../src/schemas/ProductSchema";
  5  | import { StatusCodes } from "../../src/constants/StatusCodes";
  6  | 
  7  | test.describe("API 1 - Get All Products List", () => {
  8  | 
  9  |   test("Should return all products with status code 200", async () => {
  10 |     const productAPI = new ProductAPI();
  11 |     const response = await productAPI.getAllProducts();
  12 |     expect(response.status()).toBe(StatusCodes.OK);
> 13 |     const responseBody = await response.json();
     |                          ^ SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
  14 |     expect(responseBody.responseCode).toBe(200);
  15 |     expect(Array.isArray(responseBody.products)).toBeTruthy();
  16 |     expect(responseBody.products.length).toBeGreaterThan(0);
  17 |     const ajv = new Ajv();
  18 |     const validate = ajv.compile(ProductSchema);
  19 |     const valid = validate(responseBody);
  20 |     expect(valid).toBeTruthy();
  21 |     if (!valid) {
  22 |       console.log(validate.errors);
  23 |     }
  24 | 
  25 |   });
  26 | 
  27 | });
  28 | 
  29 | 
  30 |     
  31 | 
  32 | 
  33 | 
```