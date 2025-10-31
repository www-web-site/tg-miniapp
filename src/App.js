import { useEffect } from "react";
import WebApp from "@twa-dev/sdk";
import "./App.css";

function App() {
  useEffect(() => {
    WebApp.ready();
    WebApp.expand();
  }, []);

  const user = WebApp.initDataUnsafe?.user;

  const handleClick = () => {
    WebApp.sendData("Пользователь нажал кнопку 🚀");
  };

  return (
    <div className="container">
      <img
        src={user?.photo_url || "https://cdn-icons-png.flaticon.com/512/9131/9131529.png"}
        alt="Avatar"
      />
      <h2>Привет, {user?.first_name || "гость"} 👋</h2>
      <p>Добро пожаловать в мой Telegram Mini App!</p>
      <button onClick={handleClick}>Отправить данные боту</button>
    </div>
  );
}

export default App;
