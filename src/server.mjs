import {serve} from "@hono/node-server";
import {app} from "./presentation/http-app.mjs";
import {registerTelegramWebhook} from "./presentation/telegram-message-router.mjs";
import {TELEGRAM_TOKEN, TELEGRAM_WEBHOOK_SECRET} from "../token.mjs";

serve({fetch: app.fetch, port: 3000}, async info => {
    console.log(`Server is listening at http://localhost:${info.port}`);

    if (TELEGRAM_TOKEN.startsWith("replace_") || TELEGRAM_WEBHOOK_SECRET.startsWith("replace_")) {
        console.error("Замените заглушки TELEGRAM_TOKEN и TELEGRAM_WEBHOOK_SECRET в token.mjs на реальные значения.");
        return;
    }

    try {
        await registerTelegramWebhook();
    } catch (error) {
        console.error("Telegram webhook не зарегистрирован:", error.message);
        console.error("Запустите `npm run tunnel` в отдельном терминале, затем перезапустите `npm start`.");
    }
});
