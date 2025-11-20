"use server";

import { cookies } from "next/headers";
import userAuthService from "@/src/services/server/userAuth.service";

export async function loginAction(prevState, formData) {
    try {
        if (!formData) {
            return { success: false, error: "Нет данных формы" };
        }

        const email = formData.get("email");
        const password = formData.get("password");

        if (!email || !password) {
            return { success: false, error: "Заполните все поля" };
        }

        const result = await userAuthService.login({ email, password });
        
        if (!result || !result.token) {
            return { success: false, error: "Не удалось получить токен" };
        }

        const cookieStore = await cookies();
        cookieStore.set("auth_token", result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 7
        });

        return { success: true, data: result };
    } catch (error) {
        return { success: false, error: error.message || "Ошибка входа" };
    }
}

export async function registerAction(prevState, formData) {
    try {
        if (!formData) {
            return { success: false, error: "Нет данных формы" };
        }

        const username = formData.get("username");
        const email = formData.get("email");
        const password = formData.get("password");

        if (!username || !email || !password) {
            return { success: false, error: "Заполните все поля" };
        }

        const result = await userAuthService.register({ username, email, password });
        
        if (!result || !result.token) {
            return { success: false, error: "Не удалось получить токен" };
        }

        const cookieStore = await cookies();
        cookieStore.set("auth_token", result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 7
        });

        return { success: true, data: result };
    } catch (error) {
        return { success: false, error: error.message || "Ошибка регистрации" };
    }
}

export async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete("auth_token");
    return { success: true };
}