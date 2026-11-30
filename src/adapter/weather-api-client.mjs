import { WEATHER_API_KEY } from "../../token.mjs";

const baseUrl = "https://api.weatherapi.com/v1/current.json";

export const weatherApiClient = {
    async getCurrentWeather(city) {
        const url = new URL(baseUrl);
        url.searchParams.set("key", WEATHER_API_KEY);
        url.searchParams.set("q", city);
        url.searchParams.set("lang", "ru");

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            const error = new Error(data.error?.message ?? "WeatherAPI error");
            error.code = data.error?.code === 1006 ? "CITY_NOT_FOUND" : "WEATHER_SERVICE_ERROR";
            throw error;
        }

        return data;
    },
};
