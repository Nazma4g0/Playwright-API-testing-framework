import { APIResponse } from "@playwright/test";

import { Logger } from "../utils/Logger";

export class ResponseHelper {

    /**
     * Parse JSON Response
     */
    static async json(

        response: APIResponse

    ): Promise<any> {

        return await response.json();

    }

    /**
     * Response Status
     */
    static status(

        response: APIResponse

    ): number {

        return response.status();

    }
/**
     * Response Headers
     */
    static headers(

        response: APIResponse

    ) {

        return response.headers();

    }

    /**
     * Log Complete Response
     */
    static async log(

        response: APIResponse

    ): Promise<void> {

        const body = await response.json();

        Logger.info(

            `Status : ${response.status()}`

        );

        Logger.info(

            `Response : ${JSON.stringify(body, null, 2)}`

        );

    }
/**
     * Pretty Print Response
     */
    static async print(

        response: APIResponse

    ): Promise<void> {

        const body = await response.json();

        console.log(

            JSON.stringify(body, null, 2)

        );

    }

}