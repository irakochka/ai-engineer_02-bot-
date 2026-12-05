import { frankfurterApiClient } from "../adapter/frankfurter-api-client.mjs";

const formatInput = new Intl.NumberFormat("en-US", { maximumSignificantDigits: 21 }).format;
const formatResult = new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 }).format;
const usage = "Формат: /convert <сумма> <из валюты> <в валюту>\nНапример: /convert 100 USD EUR";

export const convertCurrencyUseCase = {
    async execute(input) {
        const parts = input.trim().split(/\s+/);
        const amountText = parts[0]?.replace(",", ".");
        const amount = Number(amountText);
        const from = parts[1]?.toUpperCase();
        const to = parts[2]?.toUpperCase();

        if (parts.length !== 3 || !/^(?:\d+|\d*\.\d+)$/.test(amountText) || !Number.isFinite(amount) || amount <= 0 || !/^[A-Z]{3}$/.test(from ?? "") || !/^[A-Z]{3}$/.test(to ?? "")) {
            return `🤔 Не понял запрос.\n${usage}`;
        }

        if (from === to) {
            return `💱 ${formatInput(amount)} ${from} = ${formatResult(amount)} ${to}\nКурс: 1 ${from} = 1 ${to}`;
        }

        try {
            const { rate, date } = await frankfurterApiClient.getRate(from, to);
            const converted = amount * rate;

            return `💱 ${formatInput(amount)} ${from} = ${formatResult(converted)} ${to}\nКурс на ${date}: 1 ${from} = ${rate} ${to}`;
        } catch (error) {
            if (error.code === "UNKNOWN_CURRENCY") {
                return `❌ Не знаю такую валюту (${error.currency}).\n${usage}`;
            }
            return "⚠️ Сервис курсов сейчас недоступен, попробуй позже.";
        }
    },
};
