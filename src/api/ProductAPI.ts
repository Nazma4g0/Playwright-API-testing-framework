import { APIResponse } from "@playwright/test"; 
import { BaseAPI } from "./BaseAPI"; 
import { Endpoints } from "../constants/Endpoints"; 
import { Headers } from "../constants/Headers"; 

export class ProductAPI extends BaseAPI { 
    
    constructor() { 
        super(); 
    } 
    
    async getAllProducts(): Promise<APIResponse> { 
        await this.init(); 
        return await this.api.get(Endpoints.PRODUCTS, 
            { 
                headers: Headers.JSON 
            } 
        );
     }
     async postProducts(): Promise<APIResponse> { 
        await this.init(); 
        return await this.api.post(Endpoints.PRODUCTS, 
            { 
                headers: Headers.JSON 
            } 
        ); 
    }
    async getAllBrands(): Promise<APIResponse> { 
        await this.init(); 
        return await this.api.get(Endpoints.BRANDS, 
            { 
                headers: Headers.JSON 
            } 
        ); 
    }
    async putBrands(): Promise<APIResponse> { 
        await this.init(); 
        return await this.api.fetch(Endpoints.BRANDS,
             { 
                method: "PUT", 
                headers: Headers.JSON 
            } 
        ); 
    }
    async searchProduct(searchProduct: string): Promise<APIResponse> { 
        await this.init(); 
        return await this.api.post(Endpoints.SEARCH_PRODUCT, 
            { 
                headers: Headers.JSON, 
                form: { search_product: searchProduct } 
            } 
        ); 
    }
    async searchWithoutParameter(): Promise<APIResponse> { 
        await this.init(); 
        return await this.api.post(Endpoints.SEARCH_PRODUCT, 
            { 
                headers: Headers.JSON, 
                form: {} 
            } 
        ); 
    }

    }