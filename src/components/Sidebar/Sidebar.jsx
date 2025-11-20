"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Sidebar.scss";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const pathname = usePathname();

  const navItems = [
    { href: "/dashboard", label: "Профиль", icon: "👤" },
    { href: "/dashboard/todos", label: "Мои задачи", icon: "📝" },
  ];

  return (
    <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-header">
        <h2>{isOpen && "Dashboard"}</h2>
        <button onClick={toggleSidebar} className="toggle-btn">
          {isOpen ? "◀" : "▶"}
        </button>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-item ${pathname === item.href ? "active" : ""}`}
          >
            <span className="icon">{item.icon}</span>
            {isOpen && <span className="label">{item.label}</span>}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;