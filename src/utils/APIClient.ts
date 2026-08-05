import { APIRequestContext, request } from "@playwright/test";
import { ConfigManager } from "./ConfigManager";

export class APIClient {

    private static apiContext: APIRequestContext;

    static async getContext(): Promise<APIRequestContext> {

        if (!this.apiContext) {

            this.apiContext = await request.newContext({

                baseURL: ConfigManager.get("BASE_URL"),

                extraHTTPHeaders: {
                    Accept: "application/json"
                }

            });

        }

        return this.apiContext;
    }
}