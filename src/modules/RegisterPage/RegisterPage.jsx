"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { registerAction } from "@/app/actions/auth.actions";
import { useRouter } from "next/navigation";
import { useEffect, useState, startTransition } from "react";
import "./RegisterPage.scss";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className="submit-btn">
      {pending ? "Регистрация..." : "Зарегистрироваться"}
    </button>
  );
}

const RegisterPage = () => {
  const router = useRouter();
  const [state, formAction] = useActionState(registerAction, null);
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    if (state?.success) {
      router.push("/dashboard");
    }
  }, [state, router]);

const handleSubmit = (e) => {
  e.preventDefault();
  
  // Получаем данные напрямую из формы
  const form = e.currentTarget;
  const password = form.password.value;
  const confirmPassword = form.confirmPassword.value;

  if (password !== confirmPassword) {
    setPasswordError("Пароли не совпадают");
    return;
  }

  setPasswordError("");

  // Создаем FormData и добавляем значения вручную
  const formData = new FormData();
  formData.append("username", form.username.value);
  formData.append("email", form.email.value);
  formData.append("password", form.password.value);

  startTransition(() => {
    formAction(formData);
  });
};

  return (
    <div className="register-page">
      <div className="container">
      <div className="register-container">
        <h1>Регистрация</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Имя пользователя</label>
            <input
              type="text"
              id="username"
              name="username"
              required
              minLength={3}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Пароль</label>
            <input
              type="password"
              id="password"
              name="password"
              required
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Подтвердите пароль</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              required
              minLength={6}
            />
          </div>

          {passwordError && (
            <div className="error-message">{passwordError}</div>
          )}

          {state?.error && <div className="error-message">{state.error}</div>}

          <SubmitButton />
        </form>

        <p className="login-link">
          Уже есть аккаунт? <a href="/login">Войти</a>
        </p>
      </div>

      </div>
    </div>
  );
};

export default RegisterPage;
