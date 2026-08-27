import { useEffect, useState } from "react";

export const WindowWidth = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <h2>Ширина экрана: {windowWidth}px</h2>
    </>
  );
};

// Давай напишем компонент, который будет следить за размером окна браузера (шириной экрана).

// Что нужно сделать в компоненте WindowWidth.jsx:

// Создай состояние windowWidth через useState, инициализируй его значением window.innerWidth.

// Внутри useEffect создай функцию-обработчик handleResize:

// JavaScript
// const handleResize = () => setWindowWidth(window.innerWidth);
// Подпишись на событие изменения размера окна:
// window.addEventListener("resize", handleResize);

// Напиши функцию очистки (return () => ...), которая отпишет слушатель:
// window.removeEventListener("resize", handleResize);

// В качестве массива зависимостей передай [].

// Отрендери <h2>Ширина экрана: {windowWidth}px</h2>.

// Попробуй собрать такой компонент с подпиской и очисткой!
