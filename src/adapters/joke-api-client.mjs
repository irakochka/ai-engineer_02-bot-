const isNonempty = value => typeof value === "string" && value.trim().length > 0;

export const jokeApiClient = {
    baseUrl: "https://v2.jokeapi.dev",
    async getJoke(category) {
        const response = await fetch(`${this.baseUrl}/joke/${encodeURIComponent(category)}?safe-mode`, {
            signal: AbortSignal.timeout(5000),
        });
        const data = await response.json();

        // Отсутствие шуток — отдельная ошибка, даже при HTTP 400.
        if ([200, 400].includes(response.status) && data?.error === true && data.code === 106) {
            const error = new Error("Шутки не найдены");
            error.code = "NO_JOKES";
            throw error;
        }
        if (!response.ok || data?.error !== false || data.safe !== true || data.lang !== "en") {
            throw new Error("Некорректный ответ JokeAPI");
        }
        if (data.type === "single" && isNonempty(data.joke)) {
            return {type: "single", joke: data.joke};
        }
        if (data.type === "twopart" && isNonempty(data.setup) && isNonempty(data.delivery)) {
            return {type: "twopart", setup: data.setup, delivery: data.delivery};
        }
        throw new Error("Неизвестный формат шутки");
    },
};
