import { APIRequestContext } from "@playwright/test";
import { APIClient } from "../utils/APIClient";

export class BaseAPI {

    protected api!: APIRequestContext;

    async init() {
        this.api = await APIClient.getContext();
    }
}