import { LinearGradient } from "expo-linear-gradient";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";

import { useCity } from "../../hooks/useCity";
import { useLocation } from "../../hooks/useLocation";
import { useWeather } from "../../hooks/useWeather";

import GlassCard from "../../components/GlassCard";
import { getWeatherIcon } from "../../utils/weatherIcon";

import { useLocalSearchParams } from "expo-router";

interface HourlyItem {
  time: string;
  index: number;
}

export default function HomeScreen() {
  const { location } = useLocation();
  const params = useLocalSearchParams();

  const lat = params.lat ? Number(params.lat) : location?.latitude;

  const lon = params.lon ? Number(params.lon) : location?.longitude;

  const cityName = params.city as string | undefined;

  const { weather, loading } = useWeather(lat, lon);
  const city = useCity(lat, lon);

  if (!lat || !lon || loading || !weather) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const current = weather?.current_weather;
  const hourly = weather?.hourly || {};
  const daily = weather?.daily || {};

  const now = new Date().getTime();

  const closestIndex =
    hourly?.time?.findIndex((time: string) => {
      const hourTime = new Date(time).getTime();
      return hourTime >= now;
    }) ?? -1;

  return (
    <LinearGradient colors={["#667eea", "#764ba2"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text
          style={{
            fontSize: 28,
            color: "#fff",
            textAlign: "center",
            marginTop: 40,
          }}>
          {cityName || city || "Unknown Location"}
        </Text>

        <Text style={{ fontSize: 80, textAlign: "center" }}>
          {current?.weathercode !== undefined
            ? getWeatherIcon(current.weathercode, current?.is_day ?? 1)
            : "🌤"}
        </Text>
        <Text
          style={{
            fontSize: 60,
            textAlign: "center",
            color: "#fff",
            fontWeight: "bold",
          }}>
          {current?.temperature ?? "--"}°
        </Text>

        <GlassCard>
          <Text style={{ color: "#fff", fontSize: 18 }}>
            🌧 Humidity: {hourly?.relative_humidity_2m?.[0] ?? "--"}%
          </Text>

          <Text style={{ color: "#fff", marginTop: 10 }}>
            💨 Wind: {current?.windspeed ?? "--"} km/h
          </Text>
        </GlassCard>

        <GlassCard>
          <Text style={{ color: "#fff" }}>
            🌅 Sunrise: {daily?.sunrise?.[0]?.split("T")[1] ?? "--"}
          </Text>

          <Text style={{ color: "#fff", marginTop: 10 }}>
            🌇 Sunset: {daily?.sunset?.[0]?.split("T")[1] ?? "--"}
          </Text>
        </GlassCard>

        <Text
          style={{
            color: "#fff",
            fontSize: 20,
            marginTop: 25,
          }}>
          Hourly Forecast
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 10 }}>
          {hourly?.time
            ?.map(
              (time: string, index: number): HourlyItem => ({
                time,
                index,
              }),
            )
            ?.filter((item: HourlyItem) => new Date(item.time) >= new Date())
            ?.slice(0, 12)
            ?.map((item: HourlyItem) => {
              const hour = item.time.split("T")[1]?.slice(0, 5);

              const isNow = item.index === closestIndex;

              return (
                <View
                  key={item.index}
                  style={{
                    backgroundColor: isNow
                      ? "rgba(255,255,255,0.4)"
                      : "rgba(255,255,255,0.15)",
                    padding: 14,
                    borderRadius: 20,
                    alignItems: "center",
                    marginRight: 12,
                    width: 70,
                    borderWidth: isNow ? 2 : 0,
                    borderColor: "#fff",
                  }}>
                  {isNow && (
                    <Text style={{ color: "#fff", fontSize: 10 }}>Now</Text>
                  )}

                  <Text style={{ color: "#fff", fontSize: 14 }}>{hour}</Text>

                  <Text style={{ fontSize: 28, marginVertical: 5 }}>
                    {getWeatherIcon(hourly?.weathercode?.[item.index])}
                  </Text>

                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 16,
                      fontWeight: "600",
                    }}>
                    {hourly?.temperature_2m?.[item.index] ?? "--"}°
                  </Text>
                </View>
              );
            })}
        </ScrollView>
      </ScrollView>
    </LinearGradient>
  );
}
