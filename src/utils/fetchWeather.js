import axios from "axios";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || "db97d183bdec8da08e7c13e668b27441";

// 🌦 Current weather
export async function getWeather(city) {
  try {
    let url = "";
    if (typeof city === "object" && city.lat && city.lon) {
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${city.lat}&lon=${city.lon}&units=metric&appid=${API_KEY}`;
    } else {
      url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    }

    const res = await axios.get(url);

    return {
      location: res.data.name,
      temperature: Math.round(res.data.main.temp),
      condition: res.data.weather[0].main,
      icon: `https://openweathermap.org/img/wn/${res.data.weather[0].icon}@2x.png`,
    };
  } catch (err) {
    console.error("Weather error:", err.message);
    return null;
  }
}

// 🌧 5-day forecast (AI-ready)
export async function getForecast(city) {
  try {
    let url = "";
    if (typeof city === "object" && city.lat && city.lon) {
      url = `https://api.openweathermap.org/data/2.5/forecast?lat=${city.lat}&lon=${city.lon}&units=metric&appid=${API_KEY}`;
    } else {
      url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`;
    }

    const res = await axios.get(url);

    const days = [];
    const used = new Set();

    res.data.list.forEach((item) => {
      const date = item.dt_txt.split(" ")[0];

      if (!used.has(date) && days.length < 5) {
        days.push({
          day: new Date(date).toLocaleDateString("en-US", {
            weekday: "short",
          }),
          temp: Math.round(item.main.temp),
          condition: item.weather[0].main,
          rainProbability: Math.round((item.pop || 0) * 100),
          icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
        });
        used.add(date);
      }
    });

    return days;
  } catch (err) {
    console.error("Forecast error:", err.message);
    return [];
  }
}
