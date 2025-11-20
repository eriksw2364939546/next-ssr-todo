"use client";

import "./LoginPage.scss";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { loginAction } from "@/app/actions/auth.actions";
import { useRouter } from "next/navigation";
import { useEffect, startTransition } from "react";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className="submit-btn">
      {pending ? "Вход..." : "Войти"}
    </button>
  );
}

const LoginPage = () => {
  const router = useRouter();
  const [state, formAction] = useActionState(loginAction, null);

  useEffect(() => {
    if (state?.success) {
      router.push("/dashboard");
    }
  }, [state, router]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData();
    formData.append("email", form.email.value);
    formData.append("password", form.password.value);

    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <div className="login-page">
      <div className="container">
      <div className="login-container">
        <h1>Вход</h1>

        <form onSubmit={handleSubmit}>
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

          {state?.error && <div className="error-message">{state.error}</div>}

          <SubmitButton />
        </form>

        <p className="register-link">
          Нет аккаунта? <a href="/register">Зарегистрироваться</a>
        </p>
      </div>
        
      </div>
    </div>
  );
};

export default LoginPage;