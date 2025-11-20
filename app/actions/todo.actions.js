"use server";

import todoService from "@/src/services/server/todo.service";
import { revalidatePath } from "next/cache";

export async function createTodoAction(todoData) { // ✅ Принимаем объект, а не FormData
    try {
        const { title, description } = todoData;

        const result = await todoService.createTodo({ title, description });
        revalidatePath("/dashboard/todos");
        
        return { success: true, data: result };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

export async function updateTodoAction(id, todoData) { // ✅ Объект вместо FormData
    try {
        const { title, description } = todoData;

        const result = await todoService.updateTodo(id, { title, description });
        revalidatePath("/dashboard/todos");
        
        return { success: true, data: result };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

export async function changeStatusAction(id, status) {
    try {
        const result = await todoService.changeStatus(id, status);
        revalidatePath("/dashboard/todos");
        
        return { success: true, data: result };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

export async function deleteTodoAction(id) {
    try {
        const result = await todoService.deleteTodo(id);
        revalidatePath("/dashboard/todos");
        
        return { success: true, data: result };
    } catch (error) {
        return { success: false, error: error.message };
    }
}