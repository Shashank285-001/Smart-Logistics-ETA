const API_KEY = "4427f6af758f11f99ca01389852d1b721";

export const getWeatherRisk = async (lat, lon) => {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    );

    const data = await res.json();

    // ✅ Prevent crashes if API fails
    const condition = data.weather?.[0]?.main || "Clear";

    if (condition === "Rain" || condition === "Thunderstorm") {
      return { level: "HIGH", condition };
    }

    if (condition === "Clouds") {
      return { level: "MEDIUM", condition };
    }

    return { level: "LOW", condition };

  } catch (err) {
    console.error("Weather fetch failed", err);

    return {
      level: "LOW",
      condition: "Unavailable",
    };
  }
};
