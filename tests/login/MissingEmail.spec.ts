import { test, expect } from "@playwright/test";

import loginData from "../../src/data/login.json";

import { LoginAPI } from "../../src/api/LoginAPI";
import { StatusCodes } from "../../src/constants/StatusCodes";

test.describe("API 8 - Verify Login Without Email", () => {

    test("Should return 400 Bad Request", async () => {

        const loginAPI = new LoginAPI();

        const response = await loginAPI.verifyLoginWithoutEmail(
            loginData.passwordOnly.password
        );

        expect(response.status()).toBe(StatusCodes.OK);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(StatusCodes.BAD_REQUEST);

        expect(responseBody.message).toBe(
            loginData.expectedMessages.missingParameter
        );

    });
    });