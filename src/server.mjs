import {serve} from "@hono/node-server";
import {app} from "./presentation/http-app.mjs";
import {registerTelegramWebhook} from "./presentation/telegram-message-router.mjs";

serve({fetch: app.fetch, port: 3000}, async info => {
    console.log(`Сервер запущен на http://localhost:${info.port}`);

    try {
        await registerTelegramWebhook();
    } catch (error) {
        console.error("Telegram webhook не зарегистрирован:", error.message);
        console.error("Проверьте PUBLIC_URL и доступность сервера по публичному HTTPS адресу, затем перезапустите `npm start`.");
    }
});
