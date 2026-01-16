export function predictYield(sensors, weather) {
  // Basic formula for demonstration:
  // Start with base yield
  let baseYield = 100;

  // Soil moisture effect
  const soil = sensors.find((s) => s.name === "Soil Moisture")?.value || 50;
  baseYield += (soil - 50) * 0.8;

  // Temperature effect
  const temp = sensors.find((s) => s.name === "Temperature")?.value || 25;
  baseYield += (30 - Math.abs(28 - temp)) * 1.2;

  // Humidity effect
  const hum = sensors.find((s) => s.name === "Humidity")?.value || 70;
  baseYield += (70 - Math.abs(70 - hum)) * 0.5;

  // Weather condition effect
  const condition = weather.condition.toLowerCase();
  if (condition.includes("sun")) baseYield += 5;
  if (condition.includes("rain")) baseYield += 3;

  // Generate 7-day forecast
  const forecast = [];
  for (let i = 0; i < 7; i++) {
    const variation = Math.floor(Math.random() * 5 - 2); // ±2 random fluctuation
    forecast.push({ day: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i], yield: Math.round(baseYield + variation) });
  }

  return forecast;
}
