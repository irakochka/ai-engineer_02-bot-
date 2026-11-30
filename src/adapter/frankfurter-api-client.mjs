const baseUrl = "https://api.frankfurter.dev/v2";

export const frankfurterApiClient = {
    async getRate(from, to) {
        const response = await fetch(`${baseUrl}/rate/${from}/${to}`);
        const data = await response.json();

        if (response.status === 422) {
            const error = new Error(data.message ?? `Неизвестная валюта ${to}`);
            error.code = "UNKNOWN_CURRENCY";
            error.currency = data.message?.match(/invalid currency: ([A-Z0-9]+)/i)?.[1] ?? to;
            throw error;
        }

        if (!response.ok || !Number.isFinite(data.rate) || !data.date) {
            throw new Error(data.message ?? "Frankfurter API error");
        }

        return { rate: data.rate, date: data.date };
    },
};
