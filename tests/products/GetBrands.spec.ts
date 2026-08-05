import { test, expect } from "@playwright/test";
import { ProductAPI } from "../../src/api/ProductAPI";
import { StatusCodes } from "../../src/constants/StatusCodes";

test.describe("API 3 - Get All Brands List", () => {
  
test("Should return all brands with status code 200", async () => {
     const productAPI = new ProductAPI();
     const response = await productAPI.getAllBrands();
     expect(response.status()).toBe(StatusCodes.OK);
     const responseBody = await response.json();
     expect(responseBody.responseCode).toBe(200);
     expect(Array.isArray(responseBody.brands)).toBeTruthy();
     expect(responseBody.brands.length).toBeGreaterThan(0);
     expect(responseBody.brands[0]).toHaveProperty("id");
     expect(responseBody.brands[0]).toHaveProperty("brand");

  });

});