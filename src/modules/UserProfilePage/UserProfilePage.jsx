"use client";

import "./UserProfilePage.scss";

const UserProfilePage = ({ user }) => {
  const formatDate = (dateString) => {
    if (!dateString) return "Н/Д";
    return new Date(dateString).toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="user-profile">
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar">
            {user?.username?.charAt(0).toUpperCase() || "?"}
          </div>
          <h2>{user?.username || "Пользователь"}</h2>
        </div>

        <div className="profile-info">
          <div className="info-item">
            <span className="label">Email:</span>
            <span className="value">{user?.email || "Не указан"}</span>
          </div>

          <div className="info-item">
            <span className="label">Дата регистрации:</span>
            <span className="value">{formatDate(user?.createdAt)}</span>
          </div>

          <div className="info-item">
            <span className="label">Последнее обновление:</span>
            <span className="value">{formatDate(user?.updatedAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;