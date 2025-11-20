"use client";

import { useState, useTransition } from "react";
import { changeStatusAction, deleteTodoAction, updateTodoAction } from "@/app/actions/todo.actions"; // ✅ Добавил updateTodoAction
import "./TodoItem.scss";

const TodoItem = ({ todo }) => {
  const [isPending, startTransition] = useTransition();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ 
    title: todo.title,
    description: todo.description || ""
  });

  const statusLabels = {
    pending: "В ожидании",
    in_progress: "В процессе",
    completed: "Завершено",
  };

  const handleStatusChange = (newStatus) => {
    startTransition(async () => {
      await changeStatusAction(todo._id, newStatus);
    });
  };

  const handleDelete = () => {
    if (confirm("Вы уверены что хотите удалить эту задачу?")) {
      setIsDeleting(true);
      startTransition(async () => {
        await deleteTodoAction(todo._id);
      });
    }
  };

  // ✅ Добавил функцию редактирования
  const handleUpdate = () => {
    startTransition(async () => {
      const result = await updateTodoAction(todo._id, editData);
      if (result.success) {
        setIsEditing(false);
      }
    });
  };

  // ✅ Добавил отмену редактирования
  const handleCancelEdit = () => {
    setEditData({
      title: todo.title,
      description: todo.description || ""
    });
    setIsEditing(false);
  };

  return (
    <div className={`todo-item ${todo.status} ${isPending || isDeleting ? "loading" : ""}`}>
      <div className="todo-content">
        {isEditing ? (
          <div className="edit-form">
            <input
              type="text"
              value={editData.title}
              onChange={(e) => setEditData({ ...editData, title: e.target.value })}
              placeholder="Название задачи"
              disabled={isPending}
              className="edit-input"
            />
            <textarea
              value={editData.description}
              onChange={(e) => setEditData({ ...editData, description: e.target.value })}
              placeholder="Описание"
              disabled={isPending}
              rows={3}
              className="edit-textarea"
            />
            <div className="edit-actions">
              <button onClick={handleUpdate} disabled={isPending} className="save-btn">
                {isPending ? "Сохранение..." : "Сохранить"}
              </button>
              <button onClick={handleCancelEdit} disabled={isPending} className="cancel-btn">
                Отмена
              </button>
            </div>
          </div>
        ) : (
          <>
            <h3>{todo.title}</h3>
            {todo.description && <p>{todo.description}</p>}
            <span className="todo-date">
              {new Date(todo.createdAt).toLocaleDateString("ru-RU")}
            </span>
          </>
        )}
      </div>

      {/* ✅ Показываем действия только в режиме просмотра */}
      {!isEditing && (
        <div className="todo-actions">
          <select
            value={todo.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            disabled={isPending}
            className="status-select"
          >
            <option value="pending">В ожидании</option>
            <option value="in_progress">В процессе</option>
            <option value="completed">Завершено</option>
          </select>

          <button
            onClick={() => setIsEditing(true)} // ✅ Добавил кнопку редактирования
            disabled={isPending}
            className="edit-btn"
          >
            Изменить
          </button>

          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="delete-btn"
          >
            {isDeleting ? "..." : "Удалить"}
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoItem;