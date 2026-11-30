import {Hono} from "hono";
import {telegramApiClient} from "../adapter/telegram-api-client.mjs";
import {startUseCase} from "../application/start-use-case.mjs";
import {convertCurrencyUseCase} from "../application/convert-currency-use-case.mjs";
import {weatherUseCase} from "../application/weather-use-case.mjs";
import {showCommandsUseCase} from "../application/show-commands-use-case.mjs";
import {showJokeUseCase} from "../application/show-joke-use-case.mjs";

async function routeMessage(message) {
    if (!message?.text) return null;

    const [command, ...args] = message.text.trim().split(/\s+/);

    switch (command.toLowerCase().split("@")[0]) {
        case "/start":
            return startUseCase.execute();
        case "/convert":
            return convertCurrencyUseCase.execute(args.join(" "));
        case "/weather":
            return weatherUseCase.execute(args.join(" "));
        case "/joke":
            return {joke: true, category: args[0] || "Any"};
        case "/help":
            return showCommandsUseCase.execute();
        default:
            return "Неизвестная команда.\n\n" + showCommandsUseCase.execute();
    }
}

export const telegramMessageRoutes = new Hono();

telegramMessageRoutes.post("/webhook", async c => {
    if (!telegramApiClient.isValidWebhookSecret(c.req.header("X-Telegram-Bot-Api-Secret-Token"))) return c.text("Forbidden", 403);

    let update;
    try {
        update = await c.req.json();
    } catch {
        return c.text("Invalid JSON", 400);
    }

    const text = await routeMessage(update?.message);
    if (text?.joke && update.message?.chat?.id) {
        await showJokeUseCase.execute(update.message.chat.id, text.category);

        return c.json({ok: true});
    }

    if (text && update.message?.chat?.id) await telegramApiClient.sendMessage(update.message.chat.id, text);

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
