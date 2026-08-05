import { expect, APIResponse } from "@playwright/test";

export class ResponseValidator {

    static async validateStatus(

        response: APIResponse,

        expectedStatus: number

    ): Promise<void> {

        expect(

            response.status()

        ).toBe(expectedStatus);

    }
    static async validateResponseCode(

        response: APIResponse,

        expectedCode: number

    ): Promise<void> {

        const body = await response.json();

        expect(

            body.responseCode

        ).toBe(expectedCode);

    }

    static async validateMessage(

        response: APIResponse,

        expectedMessage: string

    ): Promise<void> {

        const body = await response.json();

        expect(

            body.message

        ).toBe(expectedMessage);

    }
static async validateProperty(

        response: APIResponse,

        property: string

    ): Promise<void> {

        const body = await response.json();

        expect(

            body

        ).toHaveProperty(property);

    }
    static async validateArray(

        response: APIResponse,

        property: string

    ): Promise<void> {

        const body = await response.json();

        expect(

            Array.isArray(body[property])

        ).toBeTruthy();

    }
static async validateArrayNotEmpty(

        response: APIResponse,

        property: string

    ): Promise<void> {

        const body = await response.json();

        expect(

            body[property].length

        ).toBeGreaterThan(0);

    }

}