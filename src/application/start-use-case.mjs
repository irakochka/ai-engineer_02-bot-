import { showCommandsUseCase } from "./show-commands-use-case.mjs";

export const startUseCase = {
    execute() {
        return `Привет! Я бот-помощник.\n\n${showCommandsUseCase.execute()}`;
    },
};
