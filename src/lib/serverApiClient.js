import "server-only";

import axios from 'axios';
import baseApiUrl from "../config/urls";
import { cookies } from "next/headers";

class ServerApiClient {
    constructor() {
        this.baseURL = baseApiUrl;
        this.timeout = 10000;
    }

    async createClient(additionalHeaders = {}) {
        const cookieStore = await cookies();
        const token = cookieStore.get("auth_token")?.value;

        const headers = {
            "Content-Type": "application/json",
            ...additionalHeaders,
        };

        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }

        return axios.create({
            baseURL: this.baseURL,
            timeout: this.timeout,
            headers,
        });
    }

    handleResponse(response) {
        return response.data;
    }

    handleError(error) {
        const { response } = error;

        if (response) {
            const { status, data } = response;
            const apiError = new Error(data?.message || "Server API Error");
            apiError.status = status;
            apiError.result = data?.result || false;
            apiError.originalError = error;

            if (process.env.NODE_ENV === "development") {
                console.error(`[ServerAPI Error ${status}]:`, {
                    message: data?.message || error.message,
                    result: data?.result,
                    url: error.config?.url,
                    method: error.config?.method?.toUpperCase(),
                });
            }

            throw apiError;
        }

        const networkError = new Error("Network error in server API call");
        networkError.status = 0;
        networkError.result = false;
        networkError.originalError = error;

        if (process.env.NODE_ENV === "development") {
            console.error("[ServerAPI Network Error]:", error.message);
        }

        throw networkError;
    }

    async get(url, config = {}) {
        const client = await this.createClient(config.headers);
        const response = await client.get(url, config);
        return this.handleResponse(response);
    }

    async post(url, data = {}, config = {}) {
        const client = await this.createClient(config.headers);
        const response = await client.post(url, data, config);
        return this.handleResponse(response);
    }

    async put(url, data = {}, config = {}) {
        const client = await this.createClient(config.headers);
        const response = await client.put(url, data, config);
        return this.handleResponse(response);
    }

    async delete(url, config = {}) {
        const client = await this.createClient(config.headers);
        const response = await client.delete(url, config);
        return this.handleResponse(response);
    }

    async patch(url, data = {}, config = {}) {
        const client = await this.createClient(config.headers);
        const response = await client.patch(url, data, config);
        return this.handleResponse(response);
    }
}

const serverApiClient = new ServerApiClient();
export default serverApiClient;