import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MovieDetail } from "./Components/Films/MovieDetail";
import { MovieList } from "./Components/Films/MovieList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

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
