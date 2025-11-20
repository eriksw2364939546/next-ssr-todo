"use client";

import { useState } from "react";
import CreateTodoForm from "@/src/components/CreateTodoForm/CreateTodoForm";
import TodoItem from "@/src/components/TodoItem/TodoItem";
import "./TodosPage.scss";

const TodosPage = ({ initialTodos }) => {
  const [filter, setFilter] = useState("all");

  const filteredTodos = initialTodos.filter((todo) => {
    if (filter === "all") return true;
    return todo.status === filter;
  });

  const stats = {
    all: initialTodos.length,
    pending: initialTodos.filter((t) => t.status === "pending").length,
    in_progress: initialTodos.filter((t) => t.status === "in_progress").length,
    completed: initialTodos.filter((t) => t.status === "completed").length,
  };

  return (
    <div className="todos-page">
      <div className="container">
      <div className="todos-header">
        <h1>Мои задачи</h1>
        <CreateTodoForm />
      </div>

      <div className="todos-filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          Все ({stats.all})
        </button>
        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          В ожидании ({stats.pending})
        </button>
        <button
          className={filter === "in_progress" ? "active" : ""}
          onClick={() => setFilter("in_progress")}
        >
          В процессе ({stats.in_progress})
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Завершено ({stats.completed})
        </button>
      </div>

      <div className="todos-list">
        {filteredTodos.length === 0 ? (
          <div className="empty-state">
            <p>Задач не найдено</p>
          </div>
        ) : (
          filteredTodos.map((todo) => <TodoItem key={todo._id} todo={todo} />)
        )}
      </div>

      </div>
    </div>
  );
};

export default TodosPage;