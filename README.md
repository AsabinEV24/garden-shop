# Garden Shop — интернет-магазин садовых принадлежностей

Учебный проект на React по [макету в Figma](https://www.figma.com/design/GjdhfxXIfFrglI3XO1fkwf/).
Данные о товарах и категориях берутся с бэкенда [telran-backend](https://github.com/Ray3en/telran-backend).

## Стек

- React 18 + Vite
- Redux Toolkit (`@reduxjs/toolkit`, `react-redux`) — категории, товары, корзина
- React Router (`react-router-dom`) — маршрутизация
- React Hook Form (`react-hook-form`) — форма скидки и форма заказа
- CSS Modules — у каждого компонента свой `*.module.css`, общие стили в `src/index.css`

## Запуск

1. Запустить бэкенд (исходный код бэкенда не меняется):

   ```bash
   git clone https://github.com/Ray3en/telran-backend.git
   cd telran-backend
   npm i
   npm run dev
   ```

   Бэкенд стартует на `http://localhost:3333`.

2. Запустить фронтенд (в отдельном терминале):

   ```bash
   cd garden-shop
   npm i
   npm run dev
   ```

   Приложение откроется на `http://localhost:3000`.

Адрес бэкенда задаётся в `src/constants/index.js` (`API_URL`).

## Страницы

| Маршрут | Страница |
|---|---|
| `/` | Главная: баннер, категории, форма скидки 5%, товары со скидкой |
| `/categories` | Все категории |
| `/categories/:categoryId` | Товары категории (фильтры и сортировка) |
| `/products` | Все товары (фильтры и сортировка) |
| `/sales` | Товары со скидкой |
| `/products/:productId` | Карточка товара (количество, добавление в корзину, описание) |
| `/cart` | Корзина: изменение количества, удаление, оформление заказа |
| `*` | 404 Page Not Found |

## Функциональность

- Фильтрация по цене (от/до), по наличию скидки, сортировка (по умолчанию, новые, по цене)
- Корзина в Redux, сохраняется в `localStorage`; счётчик товаров в шапке
- Формы с валидацией (имя, телефон, email), отправка на `POST /sale/send` и `POST /order/send`
- Модальное окно «Congratulations!» после заказа, затем корзина очищается
- Хлебные крошки, лоадеры и обработка ошибок загрузки
- Адаптивная вёрстка (бургер-меню на мобильных)

## Структура

```
src/
├── api/            запросы к бэкенду
├── assets/         иконки и изображения
├── components/     переиспользуемые компоненты (папка = index.jsx + Name.module.css)
├── constants/      константы и правила валидации
├── hooks/          пользовательские хуки (фильтрация товаров)
├── pages/          страницы (HomePage, CartPage, ...)
├── store/          Redux store и слайсы
├── utils/          вспомогательные функции (цены, скидки, картинки)
├── App.jsx         маршруты
├── index.css       общие стили, шрифты, переменные
└── main.jsx        точка входа
```