import {Hono} from "hono";
import {telegramApiClient} from "../adapter/telegram-api-client.mjs";
import {startGreetingUseCase} from "../application/start-use-case.mjs";
import {convertCurrencyUseCase} from "../application/convert-currency-use-case.mjs";
import {getWeatherUseCase} from "../application/weather-use-case.mjs";
import {unrecognizedMessageUseCase} from "../application/unrecognized-message-use-case.mjs";

async function routeMessage(message) {
    const chatId = message.chat.id;
    // "  /Convert@MyBot   100  usd eur " → command "/convert", args ["100", "usd", "eur"]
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
        default:
            return unrecognizedMessageUseCase.execute({chatId});
    }
}

// ["12,5", "usd", "eur"] → {amount: 12.5, from: "usd", to: "eur"}; fields that do not fit the format are left out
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
    if (!telegramApiClient.isValidWebhookSecret(c.req.header("X-Telegram-Bot-Api-Secret-Token"))) return c.text("Forbidden", 403);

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
    const response = await fetch("http://127.0.0.1:4040/api/tunnels");
    const data = await response.json();

    const publicUrl = data.tunnels?.find(tunnel => tunnel.proto === "https")?.public_url;
    if (!publicUrl) throw new Error("Запустите npm run tunnel перед npm start");

    const result = await telegramApiClient.setWebhook(`${publicUrl}/telegram/webhook`);
    if (!result.ok) throw new Error(result.description ?? "Не удалось зарегистрировать вебхук");

    console.log("setWebhook:", result);
}
