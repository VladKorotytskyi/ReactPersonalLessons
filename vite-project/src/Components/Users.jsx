import { useState, useEffect } from "react";

export const Users = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ошибка при загрузке");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  if (isLoading === true) {
    return <h2>Загрузка пользователей...</h2>;
  }

  if (error !== null) {
    return <h2>Ошибка: {error}</h2>;
  }

  return (
    <>
      <ul>
        {users.map((user, index) => {
          return (
            <li key={index}>
              <p>{user.name}</p>
              <p>{user.email}</p>
            </li>
          );
        })}
      </ul>
    </>
  );
};

// Практическая задача: «Список пользователей (Users)»
// Мы будем использовать другой адрес с того же тестового API:

// Укажи правильный массив зависимостей, чтобы запрос сработал только 1 раз при старте.

// Отрисовка (JSX):

// Если isLoading === true — верни <h2>Загрузка пользователей...</h2>.

// Если есть error — верни <h2>Ошибка: {error}</h2>.

// В ином случае отрендери список <ul>, пробежавшись .map() по массиву users.

// Для каждого пользователя выведи <li> с его именем (user.name) и email (user.email).

// Подсказка: помни про key={user.id} и про return / круглые скобки ()!
