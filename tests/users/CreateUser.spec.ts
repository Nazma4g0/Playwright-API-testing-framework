import { test, expect } from "@playwright/test";
import Ajv from "ajv";
import users from "../../src/data/users.json";
import { UserAPI } from "../../src/api/UserAPI";
import { UserSchema } from "../../src/schemas/UserSchema";
import { StatusCodes } from "../../src/constants/StatusCodes";
import { RandomData } from "../../src/utils/RandomData";
import { User } from "../../src/types/User";

test.describe("API 11 - Create User Account", () => {

    test("Should create a new user successfully", async () => {
        const userAPI = new UserAPI();
        const email = RandomData.randomEmail();
        const user: User = {
            ...users.user,
            email: email,
            name: RandomData.randomUserName(),
            company: RandomData.randomCompany(),
            mobile_number: RandomData.randomMobile()
        };
        const response = await userAPI.createUser(user);
        expect(response.status()).toBe(StatusCodes.OK);
        const responseBody = await response.json();
        expect(responseBody.responseCode).toBe(StatusCodes.CREATED);
        expect(responseBody.message).toBe(
            users.expectedMessages.userCreated
        );
        const ajv = new Ajv();
        const validate = ajv.compile(UserSchema);
        expect(validate(responseBody)).toBeTruthy();
        console.log("Created Email :", email);
    });

});