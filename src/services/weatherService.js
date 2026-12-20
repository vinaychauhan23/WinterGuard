const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

export const getCurrentWeather = async (latitude, longitude) => {
  try {
    const response = await fetch(
      `${WEATHER_API}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&hourly=visibility&timezone=auto`
    );

    if (!response.ok) {
      throw new Error("Unable to fetch weather data");
    }

    const data = await response.json();

    const currentTime = new Date(data.current.time).getTime();

    const visibilityIndex = data.hourly.time.reduce(
      (closestIndex, time, index) =>
        Math.abs(new Date(time).getTime() - currentTime) <
         Math.abs(new Date(data.hourly.time[closestIndex]).getTime() - currentTime)
          ? index
          : closestIndex,
      0
    );

    return {
      temperature: data.current.temperature_2m,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      visibility: data.hourly.visibility?.[visibilityIndex] ?? null,
      weatherCode: data.current.weather_code,
      time: data.current.time,
      unit: {
        temperature: data.current_units.temperature_2m,
        windSpeed: data.current_units.wind_speed_10m,
        visibility: data.hourly_units.visibility,
      },
    };
  } catch (error) {
    console.error("Weather API Error:", error);
    throw error;
  }
};

// Calculate winter safety risk
export const calculateRisk = (visibility) => {
  if (visibility == null) {
    return { level: "Unavailable", color: "moderate" };
  }
  if (visibility < 200) {
    return { level: "Critical", color: "critical" };
  }

  if (visibility < 500) {
    return { level: "High", color: "high" };
  }

  if (visibility < 1000) {
    return { level: "Moderate", color: "moderate" };
  }

  return { level: "Low", color: "low" };
};

// Reverse Geocoding: Get location name from coordinates
export const getLocationName = async (latitude, longitude) => {
  try {
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
    );

    if (!response.ok) {
      throw new Error("Unable to fetch location");
    }

    const data = await response.json();

    return {
      city:
        data.city ||
        data.locality ||
        data.principalSubdivision ||
        "Unknown Location",
      state: data.principalSubdivision,
      country: data.countryName,
    };
  } catch (error) {
    console.error("Location Error:", error);
    return null;
  }
}; 