const baseUrl = "https://api.frankfurter.dev/v2";

export const frankfurterApiClient = {
    async convert(amount, from, to) {
        const response = await fetch(`${baseUrl}/rate/${from}/${to}`);
        const data = await response.json();

        if (!response.ok || !Number.isFinite(data.rate)) {
            throw new Error(data.message ?? `Неизвестная валютная пара ${from}/${to}`);
        }

        return amount * data.rate;
    },
};
