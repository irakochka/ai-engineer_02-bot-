import {config} from "../config.mjs";

const CITY_NOT_FOUND_CODE = 1006;

export const weatherApiClient = {
    baseUrl: "https://api.weatherapi.com/v1",

    // Возвращает данные о погоде; если город не найден, выбрасывает ошибку с кодом "CITY_NOT_FOUND".
    // Сообщения об ошибках не содержат URL запроса, чтобы ключ API не попадал в логи.
    async getCurrentWeather(city) {
        const params = new URLSearchParams({key: config.weatherApiKey, q: city, lang: "ru"});
        const response = await fetch(`${this.baseUrl}/current.json?${params}`);
        const data = await response.json().catch(() => null);

        if (response.status === 400 && data?.error?.code === CITY_NOT_FOUND_CODE) {
            const error = new Error("No matching location found");
            error.code = "CITY_NOT_FOUND";
            throw error;
        }
        if (!response.ok || !data?.location || !data?.current) {
            throw new Error(`WeatherAPI responded with HTTP ${response.status}, error code ${data?.error?.code}`);
        }

        return {
            city: data.location.name,
            country: data.location.country,
            localTime: data.location.localtime,
            description: data.current.condition.text,
            temperatureC: data.current.temp_c,
            feelsLikeC: data.current.feelslike_c,
            windKph: data.current.wind_kph,
            humidity: data.current.humidity,
        };
    },
};