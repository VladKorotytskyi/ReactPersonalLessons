export const Post = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // По умолчанию true (загрузка началась)
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Не удалось загрузить");
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return <h3>Загрузка</h3>;
  }

  if (error) {
    return <p>Ошибка {error}</p>;
  }

  return (
    <>
      <div>
        {posts.map((post) => {
          <h2>{post.title}</h2>;
        })}
      </div>
    </>
  );
};

// Создай компонент, в котором есть useState для хранения списка постов:
// const [posts, setPosts] = useState([]);

// Напиши useEffect с пустым массивом зависимостей [], чтобы сделать запрос 1 раз при монтировании компонента.

// Внутри useEffect сделай запрос через fetch:

// JavaScript
// useEffect(() => {
//   fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
//     .then((response) => response.json())
//     .then((data) => setPosts(data));
// }, []);
// Отрендери список постов на странице через .map(), выводя заголовок поста (post.title).
