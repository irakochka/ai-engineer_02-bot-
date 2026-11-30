# Telegram-бот, week 1

Бот запускается локально и отвечает на команды:

- `/start` — приветствие и список команд;
- `/convert 100 USD RUB` — конвертация валюты через Frankfurter API;
- `/weather Москва` — текущая погода через Open-Meteo API;
- `/joke` — случайная безопасная шутка через JokeAPI;
- `/joke programming` — шутка из категории Programming.

## Локальные секреты

Создайте `token.mjs` в корне проекта (рядом с `package.json`):

```js
export const TELEGRAM_TOKEN = "ваш-токен-бота";
export const TELEGRAM_WEBHOOK_SECRET = "случайная-строка-для-вебхука";
```

Файл исключён из Git. Не добавляйте в него секреты в коммиты.

## Запуск

Установите зависимости:

```sh
npm install
```

В первом терминале запустите туннель:

```sh
npm run tunnel
```

Во втором запустите бота:

```sh
npm start
```

Сервер слушает порт `3000`. При старте он берёт публичный HTTPS URL из локального ngrok API и регистрирует webhook в Telegram.

## Архитектурные схемы

Схемы системы находятся в `docs/c4/`, пример диалога — в `docs/joke-dialog.svg`.
