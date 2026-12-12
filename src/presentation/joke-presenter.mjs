export const jokePresenter = {
    formatHint: "Формат: /joke или /joke <категория>\nНапример: /joke programming",
    joke(data) {
        return data.type === "single" ? data.joke : `${data.setup}\n\n${data.delivery}`;
    },
    invalidRequest() {
        return `🤔 Не понял запрос.\n${this.formatHint}`;
    },
    noJokes(category) {
        return `❌ Не нашёл шуток в категории «${category}».\n${this.formatHint}`;
    },
    serviceUnavailable() {
        return "⚠️ Сервис шуток сейчас недоступен, попробуй позже.";
    },
};
