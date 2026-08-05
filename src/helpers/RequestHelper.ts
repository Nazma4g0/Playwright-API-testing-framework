import { Headers } from "../constants/Headers";
import { TokenManager } from "../utils/TokenManager";

export class RequestHelper {

    /**
     * Default Request Headers
     */
    static defaultHeaders() {

        return {

            ...Headers.JSON

        };

    }

    /**
     * Authorization Headers
     */
    static authorizationHeaders() {

        return {

            ...Headers.JSON,

            Authorization: `Bearer ${TokenManager.getToken()}`

        };

    }
    /**
     * Build Form Request
     */
    static buildForm(form: object) {

        return {

            headers: this.defaultHeaders(),

            form

        };

    }

    /**
     * Build Authenticated Form Request
     */
    static buildAuthenticatedForm(form: object) {

        return {

            headers: this.authorizationHeaders(),

            form

        };

    }
    /**
     * Build Query Parameters
     */
    static buildQuery(params: object) {

        return {

            headers: this.defaultHeaders(),

            params

        };

    }

}