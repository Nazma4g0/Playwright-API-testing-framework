import { test, expect } from "@playwright/test";

import products from "../../src/data/products.json";

import { ProductAPI } from "../../src/api/ProductAPI";
import { StatusCodes } from "../../src/constants/StatusCodes";

test.describe("API 6 - Search Product Without Parameter", () => {

    test("Should return 400 Bad Request", async () => {

        const productAPI = new ProductAPI();

        const response = await productAPI.searchWithoutParameter();

        expect(response.status()).toBe(StatusCodes.OK);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(StatusCodes.BAD_REQUEST);

        expect(responseBody.message).toBe(
            products.expectedMessages.missingSearchParameter
        );

    });

});
