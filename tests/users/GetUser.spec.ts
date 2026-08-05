import { test, expect } from "@playwright/test";

import users from "../../src/data/users.json";

import { UserAPI } from "../../src/api/UserAPI";
import { StatusCodes } from "../../src/constants/StatusCodes";
import { RandomData } from "../../src/utils/RandomData";
import { User } from "../../src/types/User";

test.describe("API 14 - Get User By Email", () => {

    test("Should return user details by email", async () => {

        const userAPI = new UserAPI();

        const email = RandomData.randomEmail();

        const user: User = {

            ...users.user,

            email: email

        };

        // Create User

        const createResponse = await userAPI.createUser(user);

        expect(createResponse.status()).toBe(StatusCodes.OK);

        // Get User
        const getResponse = await userAPI.getUserByEmail(email);

        expect(getResponse.status()).toBe(StatusCodes.OK);

        const responseBody = await getResponse.json();

        expect(responseBody.responseCode).toBe(200);

        expect(responseBody.user.email).toBe(email);

        expect(responseBody.user.name).toBe(user.name);

        expect(responseBody.user.first_name).toBe(user.firstname);

        expect(responseBody.user.last_name).toBe(user.lastname);

        expect(responseBody.user.company).toBe(user.company);

        expect(responseBody.user.city).toBe(user.city);

        expect(responseBody.user.state).toBe(user.state);

        expect(responseBody.user.country).toBe(user.country);

        // Cleanup

        await userAPI.deleteUser(email, user.password);

    });

});