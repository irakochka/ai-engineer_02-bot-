import {Hono} from "hono";
import {config} from "../config.mjs";
import {telegramApiClient} from "../adapters/telegram-api-client.mjs";
import {startGreetingUseCase} from "../application/start-use-case.mjs";
import {convertCurrencyUseCase} from "../application/convert-currency-use-case.mjs";
import {getWeatherUseCase} from "../application/weather-use-case.mjs";
import {unrecognizedMessageUseCase} from "../application/unrecognized-message-use-case.mjs";

import {jokeUseCase} from "../application/joke-use-case.mjs";
import {dogUseCase} from "../application/dog-use-case.mjs";

async function routeMessage(message) {
    const chatId = message.chat.id;
    // "  /Convert@MyBot   100  usd eur " → команда "/convert", аргументы ["100", "usd", "eur"]
    const [firstWord = "", ...args] = (message.text ?? "").trim().split(/\s+/);
    const command = firstWord.toLowerCase().split("@")[0];
    const argsText = args.join(" ");

    switch (command) {
        case "/start":
            return startGreetingUseCase.execute({chatId, firstName: message.from?.first_name});
        case "/convert":
            return convertCurrencyUseCase.execute({chatId, ...parseConvertArgs(args)});
        case "/weather":
            return getWeatherUseCase.execute({chatId, city: argsText});
        case "/joke":
            return jokeUseCase.execute({
                chatId,
                category: args[0],
                invalidFormat: !isValidJokeArgs(args),
            });
        case "/dog":
            return dogUseCase.execute({chatId});
        default:
            return unrecognizedMessageUseCase.execute({chatId});
    }
}

// Категория необязательна; если передана — это одно слово из латинских букв.
function isValidJokeArgs(args) {
    return args.length === 0 || (args.length === 1 && /^[a-z]+$/i.test(args[0]));
}

// ["12,5", "usd", "eur"] → {amount: 12.5, from: "usd", to: "eur"}; поля, не соответствующие формату, остаются незаданными
function parseConvertArgs(args) {
    if (args.length !== 3) {
        return {};
    }

    const [amountText, from, to] = args;
    const amount = /^(?:\d+|\d*[.,]\d+)$/.test(amountText) ? Number(amountText.replace(",", ".")) : undefined;

    return {amount, from, to};
}

export const telegramMessageRoutes = new Hono();

telegramMessageRoutes.post("/webhook", async c => {
    if (!telegramApiClient.isValidWebhookSecret(c.req.header("X-Telegram-Bot-Api-Secret-Token"))) return c.json({message: "Unauthorized"}, 401);

    let update;
    try {
        update = await c.req.json();
    } catch {
        console.error("Вебхук Telegram получил некорректный JSON");
        return c.json({ok: true});
    }

    const message = update?.message;
    if (message?.chat?.id == null) return c.json({ok: true});

    try {
        await routeMessage(message);
    } catch {
        console.error("Не удалось обработать сообщение Telegram или отправить ответ");
    }

    return c.json({ok: true});
});

export async function registerTelegramWebhook() {
    if (!config.publicUrl) throw new Error("Задайте PUBLIC_URL — публичный базовый HTTPS URL сервера без / на конце");

    const webhookUrl = config.publicUrl + "/telegram/webhook";
    const result = await telegramApiClient.setWebhook(webhookUrl);
    if (!result.ok) throw new Error(result.description ?? "Не удалось зарегистрировать вебхук");

    console.log("setWebhook:", result);
}
