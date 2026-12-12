import {jokeApiClient} from "../adapters/joke-api-client.mjs";
import {telegramApiClient} from "../adapters/telegram-api-client.mjs";
import {jokePresenter} from "../presentation/joke-presenter.mjs";

export const jokeUseCase = {
    async execute({chatId, category = "Any", invalidFormat = false}) {
        if (invalidFormat) {
            await telegramApiClient.sendMessage(chatId, jokePresenter.invalidRequest());
            return;
        }
        let text;
        try {
            const joke = await jokeApiClient.getJoke(category);
            text = jokePresenter.joke(joke);
        } catch (error) {
            text = error.code === "NO_JOKES"
                ? jokePresenter.noJokes(category)
                : jokePresenter.serviceUnavailable();
        }
        await telegramApiClient.sendMessage(chatId, text);
    },
};
