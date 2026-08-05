import { test, expect } from "@playwright/test";
import Ajv from "ajv";

import loginData from "../../src/data/login.json";
import users from "../../src/data/users.json";

import { LoginAPI } from "../../src/api/LoginAPI";
import { UserAPI } from "../../src/api/UserAPI";
import { LoginSchema } from "../../src/schemas/LoginSchema";
import { StatusCodes } from "../../src/constants/StatusCodes";
import { RandomData } from "../../src/utils/RandomData";
import { User } from "../../src/types/User";

test.describe("API 7 - Verify Login With Valid Details", () => {

    test("Should verify login successfully", async () => {

        const userAPI = new UserAPI();
        const loginAPI = new LoginAPI();

        const email = RandomData.randomEmail();
        const user: User = {
            ...users.user,
            email,
            company: RandomData.randomCompany(),
            mobile_number: RandomData.randomMobile()
        };

        const createResponse = await userAPI.createUser(user);
        expect(createResponse.status()).toBe(StatusCodes.OK);
        const createResponseBody = await createResponse.json();
        expect(createResponseBody.responseCode).toBe(StatusCodes.CREATED);
        expect(createResponseBody.message).toBe(users.expectedMessages.userCreated);

        const response = await loginAPI.verifyLogin(
            email,
            user.password
        );

        expect(response.status()).toBe(StatusCodes.OK);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);

        expect(responseBody.message).toBe(
            loginData.expectedMessages.userExists
        );

        const ajv = new Ajv();

        const validate = ajv.compile(LoginSchema);

        const valid = validate(responseBody);

        expect(valid).toBeTruthy();

        if (!valid) {
            console.log(validate.errors);
        }

    });

});