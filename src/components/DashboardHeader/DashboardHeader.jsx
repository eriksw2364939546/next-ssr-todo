"use client";

import { logoutAction } from "@/app/actions/auth.actions";
import { useRouter } from "next/navigation";
import { startTransition } from "react";
import LogoutButton from "../LogoutButton/LogoutButton";
import "./DashboardHeader.scss";

const DashboardHeader = ({ user }) => {
  const router = useRouter();

  const handleLogout = async () => {
    startTransition(async () => {
      const result = await logoutAction();
      if (result.success) {
        router.push("/login");
      }
    });
  };

  return (
    <header className="dashboard-header">
      <div className="header-content">
        <h1>Добро пожаловать, {user?.username || "Пользователь"}</h1>
        
        <LogoutButton /> 
      </div>
    </header>
  );
};

export default DashboardHeader;