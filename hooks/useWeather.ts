import { useEffect, useState } from "react";

export function useWeather(lat?: number, lon?: number) {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (lat == null || lon == null) return;

    async function fetchWeather() {
      try {
        setLoading(true);

        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,weathercode&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`,
        );

        const data = await res.json();

        setWeather(data);
      } catch (err) {
        console.log("Weather API Error:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [lat, lon]);

  return { weather, loading };
}
