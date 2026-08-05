import { test, expect } from "@playwright/test";
import products from "../../src/data/products.json";
import { ProductAPI } from "../../src/api/ProductAPI";
import { StatusCodes } from "../../src/constants/StatusCodes";

test.describe("API 2 - POST To All Products List", () => {

  test("Should return 405 Method Not Allowed", async () => {
    const productAPI = new ProductAPI();
    const response = await productAPI.postProducts();
    expect(response.status()).toBe(StatusCodes.OK);
    const responseBody = await response.json();
    expect(responseBody.responseCode).toBe(StatusCodes.METHOD_NOT_ALLOWED);
    expect(responseBody.message).toBe(products.expectedMessages.methodNotAllowed);

  });
  });
