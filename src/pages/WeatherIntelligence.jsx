import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cloud,
  CloudFog,
  CloudRain,
  CloudSnow,
  Compass,
  Droplets,
  Eye,
  Gauge,
  Lightbulb,
  ShieldCheck,
  Sun,
  Thermometer,
  Wind,
} from "lucide-react";

const getCondition = (code) => {
  if (code === 0) return "Clear Sky";
  if (code === 1) return "Mainly Clear";
  if (code === 2) return "Partly Cloudy";
  if (code === 3) return "Overcast";
  if (code === 45 || code === 48) return "Foggy";
  if (code >= 51 && code <= 57) return "Drizzle";
  if (code >= 61 && code <= 67) return "Rain";
  if (code >= 71 && code <= 77) return "Snowfall";
  if (code >= 80 && code <= 82) return "Rain Showers";
  if (code === 85 || code === 86) return "Snow Showers";
  if (code >= 95) return "Thunderstorm";
  return "Unknown Conditions";
};

const getConditionIcon = (code) => {
  if (code === 45 || code === 48) return CloudFog;
  if (code >= 51 && code <= 67) return CloudRain;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return CloudSnow;
  if (code >= 95) return CloudRain;
  if (code <= 1) return Sun;
  return Cloud;
};

const getTemperatureStatus = (temperature) => {
  if (temperature <= 0) return "Freezing";
  if (temperature <= 10) return "Cold";
  if (temperature <= 18) return "Cool";
  return "Mild";
};

const getHumidityStatus = (humidity) => {
  if (humidity == null) return "Unavailable";
  if (humidity >= 85) return "Very High";
  if (humidity >= 70) return "Elevated";
  if (humidity >= 40) return "Moderate";
  return "Low";
};

const getVisibilityStatus = (visibility) => {
  if (visibility == null) return "Unavailable";
  if (visibility < 200) return "Critical";
  if (visibility < 500) return "Very Poor";
  if (visibility < 1000) return "Poor";
  if (visibility < 5000) return "Moderate";
  return "Good";
};

const getInsights = (weather) => {
  const insights = [];
  const visibility = weather.visibility;
  const code = weather.weatherCode;

  // VISIBILITY
  if (visibility == null) {
    insights.push({
      title: "Visibility data unavailable",
      description: "A reliable visibility reading is currently unavailable.",
      severity: "moderate",
      icon: Eye,
    });
  } else if (visibility < 1000) {
    insights.push({
      title: "Reduced visibility",
      description:
        `Visibility is ${(visibility / 1000).toFixed(2)} km. Drivers should exercise caution and maintain extra following distance.`,
      severity: "high",
      icon: Eye,
    });
  } else if (visibility < 5000) {
    insights.push({
      title: "Moderate visibility",
      description:
        "Visibility is below 5 km. Remain alert to changing road conditions.",
      severity: "moderate",
      icon: Eye,
    });
  } else {
    insights.push({
      title: "Good visibility",
      description:
        "Current visibility is favourable. Continue following normal road safety precautions.",
      severity: "good",
      icon: Eye,
    });
  }

  // TEMPERATURE
  if (weather.temperature <= 5) {
    insights.push({
      title: "Low temperature",
      description:
        "Cold conditions may affect outdoor comfort. Wear suitable winter clothing.",
      severity: "moderate",
      icon: Thermometer,
    });
  }

  // HUMIDITY
  if (weather.humidity >= 85) {
    insights.push({
      title: "Very high atmospheric moisture",
      description:
        "High humidity indicates moist air. Fog may develop under suitable cooling conditions, but humidity alone does not confirm fog.",
      severity: "moderate",
      icon: Droplets,
    });
  }

  // WIND
  if (weather.windSpeed >= 30) {
    insights.push({
      title: "Strong winds",
      description:
        "Strong winds may affect vehicle stability, particularly for two-wheelers and high-sided vehicles.",
      severity: "high",
      icon: Wind,
    });
  }

  // FOG
  if (code === 45 || code === 48) {
    insights.push({
      title: "Fog reported",
      description:
        "The weather provider reports fog. Use appropriate vehicle lights and exercise caution while travelling.",
      severity: "high",
      icon: CloudFog,
    });
  }

  // DRIZZLE, FREEZING DRIZZLE AND RAIN
  if (code >= 51 && code <= 67) {
    insights.push({
      title: "Precipitation reported",
      description:
        "Drizzle or rain is reported. Wet or freezing surfaces may affect road traction. Drive cautiously.",
      severity: "moderate",
      icon: CloudRain,
    });
  }

  // SNOW
  if (
    (code >= 71 && code <= 77) ||
    code === 85 ||
    code === 86
  ) {
    insights.push({
      title: "Snow conditions reported",
      description:
        "Snow may reduce road traction. Check local road conditions before travelling.",
      severity: "high",
      icon: CloudSnow,
    });
  }

  // RAIN SHOWERS
  if (code >= 80 && code <= 82) {
    insights.push({
      title: "Rain showers reported",
      description:
        "Rain showers may cause slippery road surfaces. Reduce speed and avoid sudden braking.",
      severity: "moderate",
      icon: CloudRain,
    });
  }

  // THUNDERSTORMS
  if (code >= 95) {
    insights.push({
      title: "Thunderstorm reported",
      description:
        "Thunderstorm conditions are reported. Avoid exposed outdoor areas and monitor local weather guidance.",
      severity: "high",
      icon: CloudRain,
    });
  }

  if (
    insights.every((item) => item.severity === "good")
  ) {
    insights.push({
      title: "No major winter concern detected",
      description:
        "The available measurements do not currently indicate a major monitored winter-related concern.",
      severity: "good",
      icon: CheckCircle2,
    });
  }

  return insights;
};

function WeatherIntelligence({
  weather,
  weatherLoading,
  weatherError,
  locationName,
}) {
  if (weatherLoading) {
    return (
      <div className="dashboard-content">
        <div className="wi-empty">
          <Activity size={30} />
          <h2>Analysing atmospheric conditions...</h2>
          <p>Collecting live weather measurements.</p>
        </div>
      </div>
    );
  }

  if (weatherError || !weather) {
    return (
      <div className="dashboard-content">
        <div className="wi-empty">
          <AlertTriangle size={30} />
          <h2>Weather data unavailable</h2>
          <p>
            {weatherError ||
              "Allow location access to view atmospheric intelligence."}
          </p>
        </div>
      </div>
    );
  }

  const condition = getCondition(weather.weatherCode);
  const ConditionIcon = getConditionIcon(weather.weatherCode);
  const insights = getInsights(weather);

  const temperatureStatus = getTemperatureStatus(weather.temperature);
  const visibilityStatus = getVisibilityStatus(weather.visibility);

  const travelAdvice =
  weather.visibility == null
    ? "Visibility data is unavailable. Check local conditions before travelling."
    : weather.visibility < 1000
    ? "Visibility is poor. Avoid unnecessary travel and use appropriate vehicle lights."
    : weather.weatherCode === 45 || weather.weatherCode === 48
    ? "Fog is reported. Drive cautiously, use appropriate lights and monitor visibility changes."
    : weather.weatherCode >= 56 && weather.weatherCode <= 67
    ? "Freezing precipitation or rain is reported. Reduce speed and maintain extra distance."
    : (weather.weatherCode >= 51 && weather.weatherCode <= 55) ||
      (weather.weatherCode >= 80 && weather.weatherCode <= 82)
    ? "Drizzle or rain showers are reported. Watch for wet surfaces and avoid sudden braking."
    : (weather.weatherCode >= 71 && weather.weatherCode <= 77) ||
      weather.weatherCode === 85 ||
      weather.weatherCode === 86
    ? "Snow is reported. Check local road conditions and take precautions against slippery surfaces."
    : weather.weatherCode >= 95
    ? "Thunderstorms are reported. Avoid exposed outdoor areas and monitor local weather guidance."
    : weather.windSpeed >= 30
    ? "Strong winds are reported. Take extra care, particularly on exposed roads."
    : weather.temperature <= 5
    ? "Cold conditions are present. Wear suitable clothing and remain alert to changing weather."
    : "Current measurements indicate generally favourable conditions. Continue following standard road safety precautions.";

  const alerts = insights.filter(
    (item) => item.severity === "high" || item.severity === "moderate"
  );

  return (
    <div className="dashboard-content wi-page">

      {/* HERO */}
      <section className="wi-hero">
        <div className="wi-hero-content">
          <div className="wi-eyebrow">
            <Activity size={15} />
            ATMOSPHERIC INTELLIGENCE
          </div>

          <h2>
            Read the atmosphere.
            <br />
            <span>Anticipate the conditions.</span>
          </h2>

          <p>
            Go beyond basic weather readings. Understand environmental
            indicators, identify winter-related risks and make more
            informed travel decisions.
          </p>

          <div className="wi-hero-tags">
            <span><Activity size={14} /> Live observations</span>
            <span><ShieldCheck size={14} /> Winter preparedness</span>
          </div>
        </div>

        <div className="wi-condition">
          <div className="wi-condition-icon">
            <ConditionIcon size={42} />
          </div>

          <span>CURRENT CONDITION</span>
          <h3>{condition}</h3>
          <small>
            Updated {weather.time?.replace("T", " ") || "recently"}
          </small>
        </div>
      </section>

      {/* ATMOSPHERIC SNAPSHOT */}
      <section className="wi-section">
        <div className="wi-section-heading">
          <div>
            <span className="wi-kicker">01 / LIVE DATA</span>
            <h2>Atmospheric Snapshot</h2>
            <p>
              Current environmental measurements for{" "}
              {locationName?.city || "your location"}.
            </p>
          </div>

          <span className="wi-live-badge">
            <span /> LIVE OBSERVATION
          </span>
        </div>

        <div className="wi-metrics">

          <div className="wi-metric">
            <div className="wi-metric-top">
              <span>Air Temperature</span>
              <Thermometer />
            </div>
            <h3>{weather.temperature}°C</h3>
            <strong>{temperatureStatus}</strong>
            <div className="wi-metric-footer">Current air temperature</div>
          </div>

          <div className="wi-metric">
            <div className="wi-metric-top">
              <span>Visibility Range</span>
              <Eye />
            </div>
            <h3>{(weather.visibility / 1000).toFixed(2)} <small>km</small></h3>
            <strong>{visibilityStatus}</strong>
            <div className="wi-metric-footer">Horizontal visibility</div>
          </div>

          <div className="wi-metric">
            <div className="wi-metric-top">
              <span>Relative Humidity</span>
              <Droplets />
            </div>
            <h3>{weather.humidity}%</h3>
            <strong>{getHumidityStatus(weather.humidity)}</strong>
            <div className="wi-metric-footer">Atmospheric moisture</div>
          </div>

          <div className="wi-metric">
            <div className="wi-metric-top">
              <span>Wind Speed</span>
              <Wind />
            </div>
            <h3>{weather.windSpeed} <small>km/h</small></h3>
            <strong>
              {weather.windSpeed >= 30
                ? "Strong"
                : weather.windSpeed >= 15
                ? "Moderate"
                : "Light"}
            </strong>
            <div className="wi-metric-footer">Near-surface wind speed</div>
          </div>

        </div>
      </section>

      {/* ATMOSPHERIC INTERPRETATION */}
      <section className="wi-section">
        <div className="wi-section-heading">
          <div>
            <span className="wi-kicker">02 / ENVIRONMENTAL ANALYSIS</span>
            <h2>What is the atmosphere telling us?</h2>
            <p>Interpretation of the current weather measurements.</p>
          </div>
        </div>

        <div className="wi-insights-grid">
          {insights.map((item, index) => {
            const Icon = item.icon;

            return (
              <article className="wi-insight-card" key={index}>
                <div className={`wi-insight-icon ${item.severity}`}>
                  <Icon size={21} />
                </div>

                <div>
                  <span className={`wi-severity ${item.severity}`}>
                    {item.severity === "high"
                      ? "ATTENTION"
                      : item.severity === "moderate"
                      ? "MONITOR"
                      : "FAVOURABLE"}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* WINTER IMPACT ANALYSIS */}
      <section className="wi-section">
        <div className="wi-section-heading">
          <div>
            <span className="wi-kicker">03 / WINTER IMPACT</span>
            <h2>How could these conditions affect you?</h2>
            <p>
              Potential effects of the current atmospheric measurements.
            </p>
          </div>
        </div>

        <div className="wi-impact-grid">

          <article className="wi-impact-card">
            <div className="wi-impact-icon"><Wind /></div>
            <h3>Road Travel</h3>
            <p>
              {weather.visibility < 1000
                ? "Poor visibility may reduce reaction time. Maintain a larger following distance."
                : weather.weatherCode >= 61 && weather.weatherCode <= 67
                ? "Rain can reduce tyre grip and increase stopping distance."
                : "Current visibility is favourable for travel, but conditions can change."}
            </p>
            <span>TRAVEL CONDITIONS</span>
          </article>

          <article className="wi-impact-card">
            <div className="wi-impact-icon"><Thermometer /></div>
            <h3>Outdoor Comfort</h3>
            <p>
              {weather.temperature <= 5
                ? "Cold temperatures may cause discomfort during prolonged outdoor exposure. Wear warm layers."
                : weather.temperature <= 12
                ? "Cool conditions are present. Consider an additional layer when spending time outdoors."
                : "Temperature is relatively mild. Normal outdoor precautions should be sufficient."}
            </p>
            <span>THERMAL CONDITIONS</span>
          </article>

          <article className="wi-impact-card">
            <div className="wi-impact-icon"><Droplets /></div>
            <h3>Atmospheric Moisture</h3>
            <p>
              {weather.humidity >= 85
                ? `Relative humidity is ${weather.humidity}%. Moist air may contribute to fog formation under suitable cooling conditions, but humidity alone cannot confirm fog.`
                : `Relative humidity is ${weather.humidity}%. This indicates the current moisture level and does not independently establish a winter travel hazard.`}
            </p>
            <span>HUMIDITY CONDITIONS</span>
          </article>

          <article className="wi-impact-card">
            <div className="wi-impact-icon"><Compass /></div>
            <h3>Wind Exposure</h3>
            <p>
              {weather.windSpeed >= 30
                ? "Strong winds may affect exposed roads and vehicle stability. Take extra care."
                : "Current wind speed is relatively manageable. Conditions may differ in exposed areas."}
            </p>
            <span>WIND CONDITIONS</span>
          </article>

        </div>
      </section>

      {/* TRAVEL OUTLOOK */}
      <section className="wi-travel-panel">
        <div className="wi-travel-icon">
          <Lightbulb size={27} />
        </div>

        <div className="wi-travel-content">
          <span className="wi-kicker">04 / WEATHER-BASED GUIDANCE</span>
          <h2>Travel Outlook</h2>
          <p>{travelAdvice}</p>
          <small>
            Guidance is based on current measurements, not a forecast or
            official road advisory.
          </small>
        </div>

        <div className="wi-travel-status">
          <span>CONDITION</span>
          <strong>
            {alerts.some((item) => item.severity === "high")
              ? "Extra Caution"
              : alerts.length > 0
              ? "Stay Alert"
              : "Generally Favourable"}
          </strong>
        </div>
      </section>

      {/* WEATHER ALERTS */}
      <section className="wi-section wi-alert-section">
        <div className="wi-section-heading">
          <div>
            <span className="wi-kicker">05 / CONDITION MONITOR</span>
            <h2>Weather Alerts & Observations</h2>
            <p>
              Automatically identified indicators from the available
              weather data.
            </p>
          </div>

          <span className="wi-alert-count">
            {alerts.length} {alerts.length === 1 ? "INDICATOR" : "INDICATORS"}
          </span>
        </div>

        {alerts.length > 0 ? (
          <div className="wi-alert-list">
            {alerts.map((alert, index) => {
              const Icon = alert.icon;

              return (
                <div className="wi-alert-item" key={index}>
                  <div className={`wi-alert-icon ${alert.severity}`}>
                    <Icon size={20} />
                  </div>

                  <div>
                    <h3>{alert.title}</h3>
                    <p>{alert.description}</p>
                  </div>

                  <span className={`wi-alert-label ${alert.severity}`}>
                    {alert.severity === "high" ? "WARNING" : "MONITOR"}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="wi-no-alerts">
            <CheckCircle2 size={24} />
            <div>
              <h3>No significant indicators detected</h3>
              <p>
                The available measurements do not currently indicate
                a major winter-related concern.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* DATA TRANSPARENCY */}
      <section className="wi-data-note">
        <div><Gauge size={20} /></div>
        <p>
          <strong>About this analysis:</strong> Measurements are retrieved
          from the Open-Meteo weather service. Interpretations and alerts
          are generated using simple threshold-based rules. They are
          informational indicators, not official meteorological warnings.
          Historical trends and forecast analysis are not included in
          this version.
        </p>
      </section>

    </div>
  );
}

export default WeatherIntelligence;