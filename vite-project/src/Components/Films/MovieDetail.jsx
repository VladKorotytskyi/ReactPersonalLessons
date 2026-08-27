import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";

export function MovieDetail() {
  const { id } = useParams(); // 👈 1. Всегда в самом верху компонента!

  const [film, setFilm] = useState(null); // 👈 2. Один объект, а не массив
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/posts/${id}`) // 👈 3. Добавили слэш /
      .then((res) => res.json())
      .then((data) => {
        setFilm(data); // 👈 4. Кладём объект целиком
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading) return <p>Загрузка...</p>;

  return (
    <div>
      <Link to="/">⬅ Назад к списку</Link>
      <h2>{film.title}</h2>
      <p>{film.body}</p> {/* 👈 5. Текст поста лежит в .body */}
    </div>
  );
}