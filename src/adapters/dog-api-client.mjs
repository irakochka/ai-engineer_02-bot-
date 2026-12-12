export const dogApiClient = {
    baseUrl: "https://dog.ceo/api",
    async getRandomPhoto() {
        const response = await fetch(`${this.baseUrl}/breeds/image/random`, {
            signal: AbortSignal.timeout(5000),
        });
        const data = await response.json();
        if (!response.ok || data?.status !== "success" || typeof data.message !== "string" || !data.message.trim()) {
            throw new Error("Некорректный ответ Dog CEO");
        }
        const url = new URL(data.message);
        if (url.protocol !== "https:" || url.username || url.password) {
            throw new Error("Некорректный URL фото");
        }
        return url.href;
    },
};
