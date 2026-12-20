import {
  Thermometer,
  Eye,
  Droplets,
  Wind,
  AlertTriangle,
  Clock,
  ArrowRight,
} from "lucide-react";

function Overview({
  weather,
  weatherLoading,
  weatherError,
  locationName,
  risk,
  onNavigate,
}) {
  const visibility = weather?.visibility;

  return (
    <div className="dashboard-content">

      {/* WELCOME */}
      <section className="welcome-section">
        <div>
          <p className="eyebrow">WINTER SAFETY MONITORING</p>

          <h2>
            Understand the conditions.
            <br />
            <span>Make safer decisions.</span>
          </h2>

          <p className="welcome-description">
            Your winter safety overview, weather intelligence
            and road hazard information in one place.
          </p>
        </div>

        <div className="date-card">
          <Clock size={17} />
          <span>Live monitoring dashboard</span>
        </div>
      </section>

      {/* CURRENT CONDITIONS */}
      <section className="section-heading">
        <div>
          <h3>Current Conditions</h3>
          <p>
            {locationName
              ? `Weather conditions for ${locationName.city}`
              : "Weather indicators relevant to winter safety"}
          </p>
        </div>

        <span className="demo-badge">
          {weather ? "LIVE WEATHER" : "WAITING FOR DATA"}
        </span>
      </section>

      {weatherError && (
        <p className="metric-note warning-text">{weatherError}</p>
      )}

      {/* WEATHER CARDS */}
      <section className="weather-grid">

        <div className="weather-card">
          <div className="card-top">
            <span>Temperature</span>
            <Thermometer size={19} />
          </div>

          <h2>
            {weather ? `${weather.temperature}°C` : "--"}
          </h2>

          <p className="metric-note">
            {weatherLoading ? "Loading..." : "Live temperature"}
          </p>
        </div>

        <div className="weather-card">
          <div className="card-top">
            <span>Visibility</span>
            <Eye size={19} />
          </div>

          <h2>
            {weather ? `${visibility} m` : "--"}
          </h2>

          <p className="metric-note warning-text">
            {weather ? "Live visibility" : "Waiting for data"}
          </p>
        </div>

        <div className="weather-card">
          <div className="card-top">
            <span>Humidity</span>
            <Droplets size={19} />
          </div>

          <h2>
            {weather ? `${weather.humidity}%` : "--"}
          </h2>

          <p className="metric-note">
            {weather ? "Live humidity" : "Waiting for data"}
          </p>
        </div>

        <div className="weather-card">
          <div className="card-top">
            <span>Wind Speed</span>
            <Wind size={19} />
          </div>

          <h2>
            {weather ? `${weather.windSpeed} km/h` : "--"}
          </h2>

          <p className="metric-note">
            {weather ? "Live wind speed" : "Waiting for data"}
          </p>
        </div>

      </section>

      {/* WINTER RISK */}
      <section className={`risk-section ${risk ? `risk-${risk.color}` : ""}`}>
        <div className="risk-main">
          <div className="risk-heading">
            <div className="risk-icon">
              <AlertTriangle size={22} />
            </div>

            <div>
              <p className="eyebrow">WINTER RISK ASSESSMENT</p>

              <h3>
                {weatherLoading
                  ? "Checking weather conditions..."
                  : risk
                  ? `${risk.level} Risk`
                  : "Risk data unavailable"}
              </h3>
            </div>
          </div>

          <p className="risk-description">
            {!risk
              ? "Risk information will appear once live visibility data is available."
              : risk.level === "Critical"
              ? "Extremely poor visibility detected. Travel conditions may be dangerous."
              : risk.level === "High"
              ? "Poor visibility detected. Extra caution is required while travelling."
              : risk.level === "Moderate"
              ? "Moderate visibility conditions detected. Exercise caution while travelling."
              : "Visibility conditions currently indicate a relatively low risk."}
          </p>

          <div className="risk-tags">
            {visibility !== undefined && visibility < 500 && (
              <span>Reduced visibility</span>
            )}

            {weather?.temperature <= 5 && (
              <span>Cold conditions</span>
            )}
          </div>
        </div>

        <div className="risk-action">
          <h4>Recommended action</h4>

          <p>
            {!risk
              ? "Check again when weather data becomes available."
              : risk.level === "Critical"
              ? "Avoid unnecessary travel. Extremely poor visibility can make road travel dangerous."
              : risk.level === "High"
              ? "Reduce speed, use appropriate lights and maintain a safe following distance."
              : risk.level === "Moderate"
              ? "Travel carefully and monitor weather updates."
              : "Continue following standard road safety precautions."}
          </p>
        </div>
      </section>

      {/* QUICK ACCESS */}
      <section className="section-heading">
        <div>
          <h3>Explore WinterGuard</h3>
          <p>Access the platform's main safety features</p>
        </div>
      </section>

      <section className="weather-grid">

        <div className="weather-card">
          <div className="card-top">
            <span>Winter Intelligence</span>
            <ArrowRight size={19} />
          </div>

          <p className="metric-note">
            Explore current weather conditions and winter insights.
          </p>

          <button
            className="nav-item"
            onClick={() => onNavigate("Winter Intelligence")}
          >
            Explore weather
          </button>
        </div>

        <div className="weather-card">
          <div className="card-top">
            <span>FogSafe</span>
            <ArrowRight size={19} />
          </div>

          <p className="metric-note">
            Review visibility levels and fog-related travel risks.
          </p>

          <button
            className="nav-item"
            onClick={() => onNavigate("FogSafe")}
          >
            Check fog risk
          </button>
        </div>

        <div className="weather-card">
          <div className="card-top">
            <span>RoadWatch</span>
            <ArrowRight size={19} />
          </div>

          <p className="metric-note">
            View road safety information and incident reports.
          </p>

          <button
            className="nav-item"
            onClick={() => onNavigate("RoadWatch")}
          >
            View roadwatch
          </button>
        </div>

      </section>

    </div>
  );
}

export default Overview;