import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import todoService from "@/src/services/server/todo.service";
import TodosPage from "@/src/modules/TodosPage/TodosPage";

export default async function TodosPageRoute() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token");

  if (!token) {
    redirect("/login");
  }

  let todos = [];

  try {
    const result = await todoService.getTodos();
    todos = result.todos || [];
  } catch (error) {
    console.error("Failed to fetch todos:", error);
    todos = [];
  }

  return <TodosPage initialTodos={todos} />;
}