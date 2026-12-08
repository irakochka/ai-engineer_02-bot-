# Telegram-бот, week 1

Бот запускается локально и отвечает на команды:

- `/start` — приветствие с именем пользователя и примерами;
- `/convert 100 USD EUR` — конвертация валюты через Frankfurter API;
- `/weather Москва` — текущая погода через WeatherAPI.com.

Любой другой текст или неизвестная команда получает список полезных команд. Сообщения без текста игнорируются согласно первой спецификации.

## Локальные секреты

Создайте `token.mjs` рядом с `package.json` и экспортируйте `TELEGRAM_TOKEN`, `TELEGRAM_WEBHOOK_SECRET` и `WEATHER_API_KEY`. Файл исключён из Git; используйте `.env.example` как справочник имён переменных.

## Запуск

```sh
npm install
```

В первом терминале:

```sh
npm run tunnel
```

Во втором:

```sh
npm start
```

Сервер слушает порт `3000` и регистрирует Telegram webhook по публичному HTTPS URL ngrok.

## Документация

- Спецификации: `docs/specs/`
- Use case диаграммы: `docs/use-cases/user/`
- C4 схемы: `docs/c4/`
