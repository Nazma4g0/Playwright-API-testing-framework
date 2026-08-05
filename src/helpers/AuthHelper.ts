import { TokenManager } from "../utils/TokenManager";
import { RequestHelper } from "./RequestHelper";

export class AuthHelper {

    /**
     * Save Token
     */
    static login(token: string): void {

        TokenManager.setToken(token);

    }

    /**
     * Remove Token
     */
    static logout(): void {

        TokenManager.clearToken();

    }
/**
     * Check Login Status
     */
    static isLoggedIn(): boolean {

        return TokenManager.hasToken();

    }

    /**
     * Get Authorization Header
     */
    static getAuthHeaders() {

        return RequestHelper.authorizationHeaders();

    }

}