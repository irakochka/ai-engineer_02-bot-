const baseUrl = "https://v2.jokeapi.dev/joke";

export const jokeApiClient = {
    async getJoke(category = "Any") {
        const response = await fetch(`${baseUrl}/${encodeURIComponent(category)}?safe-mode`);
        const data = await response.json();

        if (!response.ok || data.error) throw new Error(data.message ?? `Категория «${category}» не найдена`);

        return data;
    },
};
