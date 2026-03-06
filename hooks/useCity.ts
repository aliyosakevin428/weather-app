import { useEffect, useState } from "react";

export function useCity(lat?: number, lon?: number) {
  const [city, setCity] = useState("");

  useEffect(() => {
    if (!lat || !lon) return;

    async function fetchCity() {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
          {
            headers: {
              "User-Agent": "weather-app",
            },
          },
        );

        const data = await res.json();

        setCity(
          data.address?.city ||
            data.address?.town ||
            data.address?.village ||
            "Unknown",
        );
      } catch (error) {
        console.log("City error:", error);
      }
    }

    fetchCity();
  }, [lat, lon]);

  return city;
}
