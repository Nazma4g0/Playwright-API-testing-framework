import { test, expect } from "@playwright/test";
import products from "../../src/data/products.json";
import { ProductAPI } from "../../src/api/ProductAPI";
import { StatusCodes } from "../../src/constants/StatusCodes";

test.describe("API 4 - PUT To All Brands List", () => {

    test("Should return 405 Method Not Allowed", async () => {

        const productAPI = new ProductAPI();

        const response = await productAPI.putBrands();

        expect(response.status()).toBe(StatusCodes.OK);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(StatusCodes.METHOD_NOT_ALLOWED);

        expect(responseBody.message).toBe(
            products.expectedMessages.methodNotAllowed
        );

    });

});

