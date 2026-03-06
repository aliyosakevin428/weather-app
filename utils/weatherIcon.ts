export function getWeatherIcon(code: number, isDay: number = 1) {
  const isNight = isDay === 0;

  if (code === 0) {
    return isNight ? "🌙" : "☀️";
  }

  if (code <= 3) {
    return isNight ? "🌥️" : "⛅";
  }

  //  Cloudy
  if (code <= 48) return "☁️";

  // Rain
  if (code <= 67) return "🌧️";

  //  Snow
  if (code <= 77) return "🌨️";

  //  Thunder
  if (code <= 99) return "⛈️";

  return "❓";
}
