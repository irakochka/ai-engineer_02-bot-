export const showCommandsUseCase = {
    execute() {
        return [
            "/start — приветствие",
            "/convert 100 USD EUR — конвертация валюты",
            "/weather Москва — текущая погода",
            "/joke [категория] — случайная шутка",
        ].join("\n");
    },
};
