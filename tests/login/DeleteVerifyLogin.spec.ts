import { test, expect } from "@playwright/test";

import loginData from "../../src/data/login.json";

import { LoginAPI } from "../../src/api/LoginAPI";
import { StatusCodes } from "../../src/constants/StatusCodes";

test.describe("API 9 - DELETE Verify Login", () => {

    test("Should return 405 Method Not Allowed", async () => {

        const loginAPI = new LoginAPI();

        const response = await loginAPI.deleteVerifyLogin();

        expect(response.status()).toBe(StatusCodes.OK);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(StatusCodes.METHOD_NOT_ALLOWED);

        expect(responseBody.message).toBe(
            loginData.expectedMessages.methodNotAllowed
        );

    });

});