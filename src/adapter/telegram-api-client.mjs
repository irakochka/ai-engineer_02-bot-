import { timingSafeEqual } from "node:crypto";
import { TELEGRAM_TOKEN, TELEGRAM_WEBHOOK_SECRET } from "../../token.mjs";

const baseUrl = `https://api.telegram.org/bot${TELEGRAM_TOKEN}`;

export const telegramApiClient = {
    isValidWebhookSecret(value) {
        const expected = Buffer.from(TELEGRAM_WEBHOOK_SECRET);
        const received = Buffer.from(value ?? "");

        return received.length === expected.length && timingSafeEqual(received, expected);
    },
    async setWebhook(url) {
        const response = await fetch(`${baseUrl}/setWebhook`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({url, secret_token: TELEGRAM_WEBHOOK_SECRET})
        });

        return response.json();
    },
    async sendMessage(chatId, text) {
        const response = await fetch(`${baseUrl}/sendMessage`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({chat_id: chatId, text})
        });
        if (!response.ok) console.error("Telegram отклонил сообщение", response.status);
        return response;
    },
};
