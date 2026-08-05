import { APIResponse } from "@playwright/test";
import { BaseAPI } from "./BaseAPI";
import { Endpoints } from "../constants/Endpoints";
import { Headers } from "../constants/Headers";
import { User } from "../types/User";

export class UserAPI extends BaseAPI {

    constructor() {
        super();
    }
    /**
     * API 11
     * Create User
     */
    async createUser(user: User): Promise<APIResponse> {

        await this.init();

        return await this.api.post(Endpoints.CREATE_ACCOUNT,
            {
                headers: Headers.JSON,
                form: user
            }
        );
    }
    /**
    * API 12
    * Delete User
    */
    async deleteUser(email: string, password: string): Promise<APIResponse> {
        await this.init();
        return await this.api.fetch(Endpoints.DELETE_ACCOUNT,
            {
                method: "DELETE",
                headers: Headers.JSON,
                form: {
                    email,
                    password
                }
            }
        );
    }
    /**
     * API 13
     * Update User
     */
    async updateUser(user: User): Promise<APIResponse> {
        await this.init();

        return await this.api.fetch(Endpoints.UPDATE_ACCOUNT,
            {

                method: "PUT",

                headers: Headers.JSON,

                form: user

            }

        );

    }
    /**
     * API 14
     * Get User By Email
     */
    async getUserByEmail(

        email: string

    ): Promise<APIResponse> {

        await this.init();

        return await this.api.get(

            Endpoints.GET_USER_BY_EMAIL,

            {

                params: {

                    email

                },

                headers: Headers.JSON

            }

        );

    }

}
