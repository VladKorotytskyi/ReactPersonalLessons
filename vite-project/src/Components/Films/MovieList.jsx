import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export function MovieList() {
  const [films, setFilms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`https://dummyjson.com/posts?limit=5`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ошибка подключения");
        }
        return response.json();
      })
      .then((data) => {
        setFilms(data.posts);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  return (
    <>
      <ul>
        {films.map((film) => {
          return (
            <li key={film.id}>
              <Link to={`/movie/${film.id}`}>{film.title}</Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

// Практическая задачка на закрепление: «Каталог фильмов»
// Давай объединим запрос к API (useEffect + fetch) и роутинг с динамическими параметрами (useParams).

// Мы будем использовать бесплатный API с фильмами:

// Список фильмов: [https://dummyjson.com/posts](https://dummyjson.com/posts) (возьмем посты как фильмы)

// Одно конкретное кино по ID: [https://dummyjson.com/posts/1](https://dummyjson.com/posts/1)

// Твоя задача — сделать 2 страницы:
// Главная (/) — Список фильмов:

// В useEffect делаешь fetch на [https://dummyjson.com/posts?limit=5](https://dummyjson.com/posts?limit=5).

// Выводишь список названий (title).

// Название каждого фильма обернуто в <Link to="{/movie/${post.id}}">.

// Страница фильма (/movie/:id):

// Считываешь :id через useParams().

// В useEffect делаешь запрос на [https://dummyjson.com/posts/$](https://dummyjson.com/posts/$){id}.

// Пока идёт запрос — показываешь <h2>Загрузка фильма...</h2>.

// Как придут данные — выводишь заголовок (title), текст (body) и кнопку-ссылку <Link to="/">⬅ Назад к списку</Link>.
