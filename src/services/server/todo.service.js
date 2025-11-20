import "server-only";
import serverApiClient from "@/src/lib/serverApiClient";

class TodoService {
    async getTodos() {
        const response = await serverApiClient.get("/api/todos/get");
        return response
    }

    async createTodo(todoData) {
        const response = await serverApiClient.post("/api/todos/create", todoData);
        return response
    }

    async updateTodo(id, todoData) {
        const response = await serverApiClient.put(`/api/todos/${id}`, todoData);
        return response
    }

    async changeStatus(id, status) {
        const response = await serverApiClient.patch(`/api/todos/${id}/status`, { status });
        return response
    }

    async deleteTodo(id) {
        const response = await serverApiClient.delete(`/api/todos/${id}`);
        return response
    }
}

export default new TodoService();