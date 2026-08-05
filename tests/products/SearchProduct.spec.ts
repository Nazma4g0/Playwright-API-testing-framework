import { test, expect } from "@playwright/test";
import products from "../../src/data/products.json";
import { ProductAPI } from "../../src/api/ProductAPI";
import { StatusCodes } from "../../src/constants/StatusCodes";

test.describe("API 5 - Search Product", () => {

    test("Search using 'top'", async () => {

        const productAPI = new ProductAPI();

        const response = await productAPI.searchProduct(
            products.validSearch.search_product
        );

        expect(response.status()).toBe(StatusCodes.OK);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);

        expect(Array.isArray(responseBody.products)).toBeTruthy();

        expect(responseBody.products.length).toBeGreaterThan(0);

        responseBody.products.forEach((product: any) => {

            expect(product).toHaveProperty("id");
            expect(product).toHaveProperty("name");
            expect(product).toHaveProperty("price");
            expect(product).toHaveProperty("brand");
            expect(product).toHaveProperty("category");

        });

    });

    test("Search using 'tshirt'", async () => {

        const productAPI = new ProductAPI();

        const response = await productAPI.searchProduct(
            products.validSearch2.search_product
        );

        expect(response.status()).toBe(StatusCodes.OK);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);

        expect(responseBody.products.length).toBeGreaterThan(0);

    });

    test("Search using 'jean'", async () => {

        const productAPI = new ProductAPI();

        const response = await productAPI.searchProduct(
            products.validSearch3.search_product
        );

        expect(response.status()).toBe(StatusCodes.OK);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);

        expect(responseBody.products.length).toBeGreaterThan(0);

    });

    test("Search for unavailable product", async () => {

        const productAPI = new ProductAPI();

        const response = await productAPI.searchProduct(
            products.invalidSearch.search_product
        );

        expect(response.status()).toBe(StatusCodes.OK);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);

        expect(Array.isArray(responseBody.products)).toBeTruthy();

    });

});
