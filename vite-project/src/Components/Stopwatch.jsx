import { useEffect, useState } from "react";

export const Stopwatch = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId;

    if (isRunning) {
      intervalId = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const toggleInterval = () => {
    setIsRunning(!isRunning);
  };

  const resetInterval = () => {
    setSeconds(0);
    setIsRunning(false);
  };

  return (
    <>
      <h2>Прошло секунд: {seconds}</h2>
      <button onClick={toggleInterval}>{isRunning ? "Пауза" : "Старт"}</button>

      <button onClick={resetInterval}>Сброс</button>
    </>
  );
};

// ТЗ для компонента Stopwatch.jsx:

// В JSX отрендери:

// Заголовок <h2>Прошло секунд: {seconds}</h2>

// Кнопку, которая меняет состояние isRunning на противоположное (!isRunning):

// Если isRunning === true, на кнопке написано "Пауза".

// Если isRunning === false, на кнопке написано "Старт".

// Кнопку "Сброс", которая сбрасывает seconds в 0 и ставит isRunning в false.
