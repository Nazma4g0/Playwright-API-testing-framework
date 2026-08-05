import { test, expect } from "@playwright/test";
import Ajv from "ajv";

import users from "../../src/data/users.json";

import { UserAPI } from "../../src/api/UserAPI";
import { UserSchema } from "../../src/schemas/UserSchema";
import { StatusCodes } from "../../src/constants/StatusCodes";
import { RandomData } from "../../src/utils/RandomData";
import { User } from "../../src/types/User";

test.describe("API 13 - Update User Account", () => {

    test("Should update an existing user successfully", async () => {

        const userAPI = new UserAPI();

        const email = RandomData.randomEmail();

        const user: User = {

            ...users.user,

            email: email

        };
        // Create User

        const createResponse = await userAPI.createUser(user);

        expect(createResponse.status()).toBe(StatusCodes.OK);

        // Update User

        const updatedUser: User = {

            ...user,

            name: "Updated User",

            firstname: "Updated",

            lastname: "Automation",

            company: "Playwright Technologies",

            city: "Bangalore",

            state: "Karnataka",

            mobile_number: RandomData.randomMobile()

        };
const updateResponse = await userAPI.updateUser(updatedUser);

        expect(updateResponse.status()).toBe(StatusCodes.OK);

        const responseBody = await updateResponse.json();

        expect(responseBody.responseCode).toBe(200);

        expect(responseBody.message).toBe(
            users.expectedMessages.userUpdated
        );

        const ajv = new Ajv();

        const validate = ajv.compile(UserSchema);

        expect(validate(responseBody)).toBeTruthy();

        // Cleanup

        await userAPI.deleteUser(email, user.password);

    });

});