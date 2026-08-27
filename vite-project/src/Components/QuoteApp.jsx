import { useEffect, useState } from "react";

export const QuoteApp = () => {
  const [quote, setQuote] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes/random")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ошибка подключения");
        }
        return response.json();
      })
      .then((data) => {
        setQuote(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, [refreshKey]);

  if (isLoading) {
    return <h2>Загрузка...</h2>;
  }

  if (error) {
    return <h2>Ошибка: {error}</h2>;
  }

  const handleRefresh = () => {
    setIsLoading(true);
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <>
      <blockquote>"{quote.quote}"</blockquote>
      <p>— {quote.author}</p>
      
      <button onClick={handleRefresh}>
        Новая цитата
      </button>
    </>
  );
};

// JSON
// {
//   "id": 1,
//   "quote": "Your time is limited, so don't waste it living someone else's life.",
//   "author": "Steve Jobs"
// }
// Интерфейс (JSX):

// Отрендери автора <p>— {quote.author}</p>.

// Кнопка «Новая цитата»: При клике по ней увеличивай refreshKey на 1 (setRefreshKey(prev => prev + 1)).
// При клике isLoading должен снова вставать в true, а useEffect автоматически сделает новый запрос!
