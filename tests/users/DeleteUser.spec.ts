import { test, expect } from "@playwright/test";
import users from "../../src/data/users.json";
import { UserAPI } from "../../src/api/UserAPI";
import { StatusCodes } from "../../src/constants/StatusCodes";
import { RandomData } from "../../src/utils/RandomData";
import { User } from "../../src/types/User";

test.describe("API 12 - Delete User Account", () => {

    test("Should delete an existing user", async () => {
        const userAPI = new UserAPI();
        const email = RandomData.randomEmail();
        const user: User = {
            ...users.user,
            email: email
        };
        // Create User First
        const createResponse = await userAPI.createUser(user);
        expect(createResponse.status()).toBe(StatusCodes.OK);

        // Delete User
        const deleteResponse = await userAPI.deleteUser(
            email,
            user.password
        );
        expect(deleteResponse.status()).toBe(StatusCodes.OK);
        const responseBody = await deleteResponse.json();
        expect(responseBody.responseCode).toBe(200);
        expect(responseBody.message).toBe(
            users.expectedMessages.userDeleted
        );
    });
});
