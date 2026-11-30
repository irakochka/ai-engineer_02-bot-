import {jokeApiClient} from "../adapter/joke-api-client.mjs";
import {telegramApiClient} from "../adapter/telegram-api-client.mjs";

function getJokeText(joke) {
    if (joke.type === "single") return joke.joke;
    if (joke.type === "twopart") return `${joke.setup}\n${joke.delivery}`;

    throw new Error("Неизвестный формат шутки");
}

export const showJokeUseCase = {
    async execute(chatId, category = "Any") {
        let text;

        try {
            text = getJokeText(await jokeApiClient.getJoke(category));
        } catch (error) {
            text = `Не удалось получить шутку: ${error.message}`;
        }

        await telegramApiClient.sendMessage(chatId, text);
    },
};
