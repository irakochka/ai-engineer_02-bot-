import { frankfurterApiClient } from "../adapter/frankfurter-api-client.mjs";

export const convertCurrencyUseCase = {
    async execute(input) {
        const [amountText, from, to] = input.trim().split(/\s+/);
        const amount = Number(amountText);

        if (!Number.isFinite(amount) || !from || !to || !/^[A-Za-z]{3}$/.test(from) || !/^[A-Za-z]{3}$/.test(to)) {
            return "Формат: /convert 100 USD EUR";
        }

        try {
            const converted = await frankfurterApiClient.convert(amount, from.toUpperCase(), to.toUpperCase());

            return `${amount} ${from.toUpperCase()} = ${converted.toFixed(2)} ${to.toUpperCase()}`;
        } catch (error) {
            return `Не удалось выполнить конвертацию: ${error.message}`;
        }
    },
};
