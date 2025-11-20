"use client";

import { useState, useTransition } from "react"; // ✅ Изменено: useActionState → useTransition
import { createTodoAction } from "@/app/actions/todo.actions";
import "./CreateTodoForm.scss";

const CreateTodoForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition(); // ✅ Добавлено
  const [error, setError] = useState(""); // ✅ Добавлено

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    setError(""); // ✅ Очищаем ошибку перед отправкой
    
    startTransition(async () => { // ✅ Оборачиваем в transition
      const result = await createTodoAction({
        title: formData.get("title"),
        description: formData.get("description")
      });
      
      if (result.success) {
        form.reset();
        setIsOpen(false);
      } else {
        setError(result.error); // ✅ Устанавливаем ошибку
      }
    });
  };

  return (
    <div className="create-todo-form">
      <button onClick={() => setIsOpen(!isOpen)} className="toggle-btn">
        {isOpen ? "Отмена" : "+ Новая задача"}
      </button>

      {isOpen && (
        <form onSubmit={handleSubmit} className="todo-form">
          <div className="form-group">
            <input
              type="text"
              name="title"
              placeholder="Название задачи"
              required
              minLength={3}
              disabled={isPending} // ✅ Блокируем при отправке
            />
          </div>

          <div className="form-group">
            <textarea
              name="description"
              placeholder="Описание (необязательно)"
              rows={3}
              disabled={isPending} // ✅ Блокируем при отправке
            />
          </div>

          {error && ( // ✅ Изменено: state?.error → error
            <div className="error-message">{error}</div>
          )}

          <button type="submit" disabled={isPending} className="submit-btn"> {/* ✅ Вернули кнопку внутрь */}
            {isPending ? "Создание..." : "Создать задачу"}
          </button>
        </form>
      )}
    </div>
  );
};

export default CreateTodoForm;