import {weatherApiClient} from "../adapter/weather-api-client.mjs";

const usage = "Формат: /weather <город>\nНапример: /weather Минск";

export const weatherUseCase = {
    async execute(city) {
        const normalizedCity = city.trim();
        if (!normalizedCity) return `🤔 Не указан город.\n${usage}`;

        try {
            const data = await weatherApiClient.getCurrentWeather(normalizedCity);
            const { location, current } = data;

            return `🌤 ${location.name}, ${location.country} (${location.localtime})\n${current.condition.text}, ${current.temp_c}°C (ощущается как ${current.feelslike_c}°C)\nВетер ${current.wind_kph} км/ч, влажность ${current.humidity}%`;
        } catch (error) {
            if (error.code === "CITY_NOT_FOUND") {
                return `❌ Не нашёл город «${normalizedCity}».\n${usage}`;
            }
            return "⚠️ Сервис погоды сейчас недоступен, попробуй позже.";
        }
    },
};
