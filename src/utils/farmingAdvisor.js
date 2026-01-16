export function getPlantingAdvice(forecast, soilMoisture, crop) {
  const avgTemp =
    forecast.reduce((sum, f) => sum + f.temp, 0) / forecast.length;

  const rainSoon = forecast.some((f) => f.rain > 0.4);

  if (crop === "Maize") {
    if (soilMoisture < 50) return "🌽 Wait: soil moisture too low for maize.";
    if (rainSoon) return "🌽 Good rainfall expected. Plant maize now.";
  }

  if (crop === "Rice") {
    if (soilMoisture < 60) return "🌾 Rice needs more water. Delay planting.";
    return "🌾 Conditions are suitable for rice farming.";
  }

  if (crop === "Cassava") {
    if (avgTemp >= 25) return "🍠 Cassava will thrive. You can plant now.";
  }

  return "🌱 Monitor conditions before planting.";
}
