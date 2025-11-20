"use client";
import "./Footer.scss"

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t p-6 text-center text-sm">
        <div className="container">
            <div className="footer-elements row">

              <div className="footer-elem__item">
                <div className="mb-2 font-semibold">ToDo List Project</div>
                <p className="mb-1">Простой менеджер задач для личного использования.</p>
              </div>
              
              <div className="footer-elem__item">
                <p className="mb-1">Контакты: support@todolist.app</p>
                <p className="text-gray-500">© {year} ToDo List. Все права защищены.</p>
              </div>

            </div>
        </div>
        <a className="top__btn" href="#header">&#9650;</a>
    </footer>
  );
}
