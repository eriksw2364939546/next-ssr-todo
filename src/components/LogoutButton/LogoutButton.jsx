"use client";

import { logoutAction } from "@/app/actions/auth.actions";
import { useRouter } from "next/navigation";
import { startTransition } from "react";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    startTransition(async () => {
      const result = await logoutAction();
      if (result.success) {
        router.push("/login");
        router.refresh(); // ← Это обновит Server Components
      }
    });
  };

  return (
    <button onClick={handleLogout} className="logout-btn">
      Выйти
    </button>
  );
}