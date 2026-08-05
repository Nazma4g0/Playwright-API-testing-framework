import { test, expect } from "@playwright/test";
import Ajv from "ajv";
import { ProductAPI } from "../../src/api/ProductAPI";
import { ProductSchema } from "../../src/schemas/ProductSchema";
import { StatusCodes } from "../../src/constants/StatusCodes";

test.describe("API 1 - Get All Products List", () => {

  test("Should return all products with status code 200", async () => {
    const productAPI = new ProductAPI();
    const response = await productAPI.getAllProducts();
    expect(response.status()).toBe(StatusCodes.OK);
    const responseBody = await response.json();
    expect(responseBody.responseCode).toBe(200);
    expect(Array.isArray(responseBody.products)).toBeTruthy();
    expect(responseBody.products.length).toBeGreaterThan(0);
    const ajv = new Ajv();
    const validate = ajv.compile(ProductSchema);
    const valid = validate(responseBody);
    expect(valid).toBeTruthy();
    if (!valid) {
      console.log(validate.errors);
    }

  });

});


    


