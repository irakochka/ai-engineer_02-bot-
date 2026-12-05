import {Hono} from "hono";
import {telegramApiClient} from "../adapter/telegram-api-client.mjs";
import {startUseCase} from "../application/start-use-case.mjs";
import {convertCurrencyUseCase} from "../application/convert-currency-use-case.mjs";
import {weatherUseCase} from "../application/weather-use-case.mjs";
import {unrecognizedMessageUseCase} from "../application/unrecognized-message-use-case.mjs";

async function routeMessage(message) {
    if (typeof message.text !== "string") return unrecognizedMessageUseCase.execute();

    const [command, ...args] = message.text.trim().split(/\s+/);

    switch (command.toLowerCase().split("@")[0]) {
        case "/start":
            return startUseCase.execute(message.from?.first_name);
        case "/convert":
            return convertCurrencyUseCase.execute(args.join(" "));
        case "/weather":
            return weatherUseCase.execute(args.join(" "));
        case "/help":
            return unrecognizedMessageUseCase.execute();
        default:
            return unrecognizedMessageUseCase.execute();
    }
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
        const text = await routeMessage(message);
        const response = await telegramApiClient.sendMessage(message.chat.id, text);
        if (!response.ok) console.error("Telegram отклонил сообщение", response.status);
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
