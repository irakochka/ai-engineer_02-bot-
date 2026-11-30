import {weatherApiClient} from "../adapter/weather-api-client.mjs";

const weatherDescriptions = {
    0: "ясно",
    1: "преимущественно ясно",
    2: "переменная облачность",
    3: "пасмурно",
    61: "дождь",
    71: "снег",
    95: "гроза"
};

export const weatherUseCase = {
    async execute(city) {
        if (!city.trim()) return "Формат: /weather Москва";

        try {
            const data = await weatherApiClient.getCurrentWeather(city.trim());
            const current = data.current;
            const description = weatherDescriptions[current.weather_code] ?? "неизвестные условия";

            return `Погода в городе ${data.name}: ${description}, ${current.temperature_2m} °C, ветер ${current.wind_speed_10m} км/ч.`;
        } catch (error) {
            return `Не удалось получить погоду: ${error.message}`;
        }
    },
};
