"use client";

import { useState } from "react";
import Sidebar from "@/src/components/Sidebar/Sidebar";
import DashboardHeader from "@/src/components/DashboardHeader/DashboardHeader";
import "./DashboardPage.scss";

const DashboardPage = ({ user, children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="dashboard-layout">
      <Sidebar
        isOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className={`dashboard-main ${!sidebarOpen ? "sidebar-closed" : ""}`}>
        <DashboardHeader user={user} />

        <main className="dashboard-content">{children}</main>
      </div>
    </div>
  );
};

export default DashboardPage;
