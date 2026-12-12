import { timingSafeEqual } from "node:crypto";
import {config} from "../config.mjs";

export const telegramApiClient = {
    baseUrl: `https://api.telegram.org/bot${config.telegramToken}`,
    isValidWebhookSecret(value) {
        if (!config.webhookSecret) return false;

        const expected = Buffer.from(config.webhookSecret);
        const received = Buffer.from(value ?? "");

        return received.length === expected.length && timingSafeEqual(received, expected);
    },
    async setWebhook(url) {
        const response = await fetch(`${this.baseUrl}/setWebhook`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({url, secret_token: config.webhookSecret})
        });

        return response.json();
    },
    async sendMessage(chatId, text) {
        const response = await fetch(`${this.baseUrl}/sendMessage`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({chat_id: chatId, text})
        });
        if (!response.ok) console.error("Telegram отклонил сообщение", response.status);
        return response;
    },
};
