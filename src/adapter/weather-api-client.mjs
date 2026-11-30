const geocodingUrl = "https://geocoding-api.open-meteo.com/v1/search";
const forecastUrl = "https://api.open-meteo.com/v1/forecast";

export const weatherApiClient = {
    async getCurrentWeather(city) {
        const searchUrl = new URL(geocodingUrl);

        searchUrl.searchParams.set("name", city);
        searchUrl.searchParams.set("count", "1");
        searchUrl.searchParams.set("language", "ru");
        searchUrl.searchParams.set("format", "json");

        const searchResponse = await fetch(searchUrl);
        const locations = await searchResponse.json();
        const location = locations.results?.[0];

        if (!location) throw new Error(`Город «${city}» не найден`);

        const forecast = new URL(forecastUrl);

        forecast.searchParams.set("latitude", location.latitude);
        forecast.searchParams.set("longitude", location.longitude);
        forecast.searchParams.set("current", "temperature_2m,wind_speed_10m,weather_code");

        const forecastResponse = await fetch(forecast);
        const data = await forecastResponse.json();

        if (!forecastResponse.ok) throw new Error("Weather API error");

        return {...location, current: data.current};
    },
};
