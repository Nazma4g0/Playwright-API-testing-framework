export class TokenManager {

    private static token: string = "";

    /**
     * Store Authentication Token
     */
    static setToken(token: string): void {

        this.token = token;

    }

    /**
     * Get Authentication Token
     */
    static getToken(): string {

        return this.token;

    }
/**
     * Check Token Exists
     */
    static hasToken(): boolean {

        return this.token.length > 0;

    }

    /**
     * Remove Token
     */
    static clearToken(): void {

        this.token = "";

    }

}