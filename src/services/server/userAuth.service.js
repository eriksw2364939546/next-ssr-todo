import "server-only";
import serverApiClient from "@/src/lib/serverApiClient";

class UserAuthService {
    async register(userData) {
        const response = await serverApiClient.post("/api/auth/register", userData);
        return response;
    }

    async login(credentials) {
        const response = await serverApiClient.post("/api/auth/login", credentials);
        return response;
    }

    async verify() {
        const response = await serverApiClient.get("/api/auth/verify");
        return response;
    }

    async getUserById(id) {
        const response = await serverApiClient.get(`/api/users/${id}`);
        return response;
    }
}

export default new UserAuthService();