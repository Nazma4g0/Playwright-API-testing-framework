import { test, expect } from "@playwright/test";
import loginData from "../../src/data/login.json";
import { LoginAPI } from "../../src/api/LoginAPI";
import { StatusCodes } from "../../src/constants/StatusCodes";

test.describe("API 10 - Verify Login With Invalid Details", () => {

    test("Should return 404 User Not Found", async () => {

        const loginAPI = new LoginAPI();

        const response = await loginAPI.verifyInvalidLogin(
            loginData.invalidUser.email,
            loginData.invalidUser.password
        );

        expect(response.status()).toBe(StatusCodes.OK);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(StatusCodes.NOT_FOUND);

        expect(responseBody.message).toBe(
            loginData.expectedMessages.userNotFound
        );

    });
    });