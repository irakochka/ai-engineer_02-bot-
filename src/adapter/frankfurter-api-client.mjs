export const frankfurterApiClient = {
    baseUrl: "https://api.frankfurter.dev/v2",

    // Returns {date, rate}; throws an error with code "UNKNOWN_CURRENCY" when the service rejects a currency
    async getRate(from, to) {
        const response = await fetch(`${this.baseUrl}/rate/${from.toLowerCase()}/${to.toLowerCase()}`);
        const data = await response.json().catch(() => null);

        if (response.status === 422) {
            const error = new Error(data?.message ?? "invalid currency");
            error.code = "UNKNOWN_CURRENCY";
            error.currency = data?.message?.split(": ")[1];
            throw error;
        }
        if (!response.ok) {
            throw new Error(`Frankfurter responded with HTTP ${response.status}`);
        }
        if (!Number.isFinite(data?.rate) || data.rate <= 0 || !data.date) {
            throw new Error(`Frankfurter responded with HTTP ${response.status} but without a valid rate or date`);
        }

        return {date: data.date, rate: data.rate};
    },
};
