import { APIResponse } from "@playwright/test";

import { BaseAPI } from "./BaseAPI";
import { Endpoints } from "../constants/Endpoints";
import { Headers } from "../constants/Headers";

export class LoginAPI extends BaseAPI {

    constructor() {
        super();
    }

    /**
     * API 7
     * Verify Login with Valid Credentials
     */
    async verifyLogin(email: string,
        password: string
    ): Promise<APIResponse> {

        await this.init();

        return await this.api.post(
            Endpoints.VERIFY_LOGIN,
            {
                headers: Headers.JSON,

                form: {
                    email,
                    password
                }
            }
        );
    }

    /**
     * API 8
     * Verify Login Without Email
     */
    async verifyLoginWithoutEmail(
        password: string
    ): Promise<APIResponse> {

        await this.init();

        return await this.api.post(
            Endpoints.VERIFY_LOGIN,
            {
                headers: Headers.JSON,

                form: {
                    password
                }
            }
        );
    }

    /**
     * API 9
     * DELETE Verify Login
     */
    async deleteVerifyLogin(): Promise<APIResponse> {

        await this.init();

        return await this.api.fetch(
            Endpoints.VERIFY_LOGIN,
            {
                method: "DELETE",

                headers: Headers.JSON
            }
        );
    }

    /**
     * API 10
     * Verify Login with Invalid Credentials
     */
    async verifyInvalidLogin(
        email: string,
        password: string
    ): Promise<APIResponse> {

        await this.init();

        return await this.api.post(
            Endpoints.VERIFY_LOGIN,
            {
                headers: Headers.JSON,

                form: {
                    email,
                    password
                }
            }
        );
    }

}

