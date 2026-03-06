import axios from "axios";

const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export const getCurrentWeather = async (lat: number, lon: number) => {
  const response = await axios.get(BASE_URL, {
    params: {
      latitude: lat,
      longitude: lon,
      current_weather: true,
    },
  });

  return response.data;
};

export const searchCity = async (city: string) => {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=5&language=en&format=json`,
  );

  const data = await res.json();

  return data.results || [];
};
