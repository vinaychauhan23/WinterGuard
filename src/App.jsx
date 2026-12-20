import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  CloudFog,
  ShieldCheck,
  MapPin,
  Thermometer,
  Eye,
  Droplets,
  Wind,
  AlertTriangle,
  ArrowUpRight,
  ArrowRight,
  Navigation,
  Clock,
  Map,
  Plus,
  CloudSun,
  Menu,
  X,
  Search,
  LocateFixed,
  Activity,
  CheckCircle2,
} from "lucide-react";

import {
  getCurrentWeather,
  calculateRisk,
  getLocationName
} from "./services/weatherService";

import Overview from "./pages/Overview";
import WeatherIntelligence from "./pages/WeatherIntelligence";
import RiskAssessment from "./pages/RiskAssessment";
import RoadWatch from "./pages/RoadWatch";
import AlertReports from "./pages/AlertReports";

import "./App.css";

const navigation = [
   { name: "Overview", icon: LayoutDashboard },
   { name: "Winter Intelligence", icon: CloudSun },
   { name: "FogSafe", icon: CloudFog },
   { name: "RoadWatch", icon: Map },
   { name: "Safety Guide", icon: ShieldCheck },
];

const reports = [
  {
    type: "Accident",
    location: "NH-44 Highway",
    distance: "2.4 km away",
    time: "12 min ago",
    status: "Unverified",
    color: "orange",
  },
  {
    type: "Vehicle Breakdown",
    location: "Main Road Junction",
    distance: "4.1 km away",
    time: "25 min ago",
    status: "Corroborated",
    color: "blue",
  },
];

const getWeatherBackground = (weather) => {
  if (!weather) return "";

  const code = weather.weatherCode;
  const hour = new Date(weather.time).getHours();

  // Night
  if (hour >= 19 || hour < 6) {
    return "https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?w=1920";
  }

  // Fog
  if (code === 45 || code === 48) {
    return "https://images.unsplash.com/photo-1511497584788-876760111969?w=1920";
  }

  // Rain
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return "https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=1920";
  }

  // Snow
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return "https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=1920";
  }

  // Thunderstorm
  if (code >= 95) {
    return "https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=1920";
  }

  // Cloudy
  if (code === 2 || code === 3) {
    return "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1920";
  }

  // Clear weather
  return "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1920";
};

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [showReport, setShowReport] = useState(false);
  const [locationName, setLocationName] = useState(null);

  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationQuery, setLocationQuery] = useState("");
  const [locationResults, setLocationResults] = useState([]);
  const [locationSearchLoading, setLocationSearchLoading] = useState(false);
  const [locationSearchError, setLocationSearchError] = useState("");
  const locationSearchController = useRef(null);

// Live Weather State
const [weather, setWeather] = useState(null);
const [weatherLoading, setWeatherLoading] = useState(true);
const [weatherError, setWeatherError] = useState("");

// Fetch weather for selected coordinates
const loadWeatherForLocation = async (latitude, longitude, location) => {
  try {
    setWeatherLoading(true);
    setWeatherError("");

    const data = await getCurrentWeather(latitude, longitude);

    setWeather(data);
    setLocationName(location);
    setLocationSearchError("");
  } catch (error) {
    console.error("Weather Fetch Error:", error);
    setWeatherError("Unable to fetch weather data");
  } finally {
    setWeatherLoading(false);
  }
};

// Detect device location
const detectCurrentLocation = () => {
  if (!navigator.geolocation) {
    setWeatherError("Geolocation is not supported");
    return;
  }

  setWeatherLoading(true);
  setWeatherError("");

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude, accuracy } = position.coords;

      console.log("Location accuracy:", accuracy, "metres");

      if (accuracy > 5000) {
      setWeatherLoading(false);

      setLocationSearchError(
        `Location accuracy is too low (${Math.round(
          accuracy / 1000
        )} km). Please search for your city instead.`
      );

      setShowLocationModal(true);
      return;
    }

      const location = await getLocationName(latitude, longitude);

      await loadWeatherForLocation(latitude, longitude, location);

      setShowLocationModal(false);
      setLocationQuery("");
      setLocationResults([]);
      setLocationSearchError("");
    },
    (error) => {
      console.error("Location Error:", error);
      setWeatherLoading(false);
      setWeatherError("Unable to detect your location. Select a city manually.");
      setShowLocationModal(true);
    },
    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0,
    }
  );
};

// Initial location detection
useEffect(() => {
  detectCurrentLocation();
}, []);

// Search for locations using Open-Meteo Geocoding API
const searchLocation = async (query = locationQuery) => {
  const trimmedQuery = query.trim();

  if (trimmedQuery.length < 2) {
    setLocationResults([]);
    setLocationSearchError("");
    setLocationSearchLoading(false);
    return;
  }

  // Cancel the previous search if it is still running
  locationSearchController.current?.abort();

  const controller = new AbortController();
  locationSearchController.current = controller;

  try {
    setLocationSearchLoading(true);
    setLocationSearchError("");

    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        trimmedQuery
      )}&count=5&language=en&format=json`,
      { signal: controller.signal }
    );

    if (!response.ok) {
      throw new Error("Location search failed");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      setLocationResults([]);
      setLocationSearchError("No matching locations found.");
      return;
    }

    setLocationResults(data.results);

  } catch (error) {
    if (error.name !== "AbortError") {
      console.error("Location Search Error:", error);
      setLocationSearchError("Unable to search locations. Try again.");
    }
  } finally {
    if (!controller.signal.aborted) {
      setLocationSearchLoading(false);
    }
  }
};

// Automatically show location suggestions while typing
useEffect(() => {
  const query = locationQuery.trim();

  if (query.length < 2) {
    locationSearchController.current?.abort();
    setLocationResults([]);
    setLocationSearchError("");
    setLocationSearchLoading(false);
    return;
  }

  const timer = setTimeout(() => {
    searchLocation(query);
  }, 350);

  return () => clearTimeout(timer);
}, [locationQuery]);

// Select a city from search results
const selectLocation = async (place) => {
  const location = {
    city: place.name,
    state: place.admin1 || "",
    country: place.country || "",
  };

  await loadWeatherForLocation(
    place.latitude,
    place.longitude,
    location
  );

  setShowLocationModal(false);
  setLocationQuery("");
  setLocationResults([]);
};

// Dynamic Risk Assessment
const visibility = weather?.visibility ?? null;

const risk = weather ? calculateRisk(weather.visibility) : null;
  

return (

    <div
      className="app-container"
      style={{
        backgroundImage: weather
          ? `linear-gradient(rgba(7, 16, 30, 0.62), rgba(7, 16, 30, 0.76)), url("${getWeatherBackground(weather)}")`
          : "none",
      }}
    >

      {/* SIDEBAR */}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={25} />
          </div>

          <div>
            <h2>WinterGuard</h2>
            <span>WINTER SAFETY INTELLIGENCE</span>
          </div>

          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <div className="nav-section">
          <p className="nav-label">WORKSPACE</p>

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.name);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>

                {item.name === "RoadWatch" && (
                  <span className="nav-indicator">2</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="sidebar-bottom">
          <div className="help-card">
            <ShieldCheck size={22} />

            <h4>Stay winter ready</h4>

            <p>
              Stay informed. Take precautions. Stay safe.
            </p>
          </div>

          <div className="sidebar-footer">
            <span className="online-dot"></span>
            WinterGuard System
            <span className="version">v1.0</span>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* HEADER */}

        <header className="topbar">

          <div className="header-left">

            <button
              className="mobile-menu"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="breadcrumb">
                Workspace / <span>{activePage}</span>
              </p>

              <h1>{activePage}</h1>
            </div>

          </div>

          <div className="header-right">

            <button
              className="location-pill"
              onClick={() => setShowLocationModal(true)}
              title="Change location"
            >
              <MapPin size={16} />

              <span>
               {locationName
                ? `${locationName.city}, ${locationName.state}`
                : "Select Location"}
              </span>

              <Search size={14} />
            </button>

            <div className="profile-avatar">WG</div>

          </div>

        </header>

        {activePage === "Overview" && (
  <Overview
    weather={weather}
    weatherLoading={weatherLoading}
    weatherError={weatherError}
    locationName={locationName}
    risk={risk}
    onNavigate={setActivePage}
  />
)}

{activePage === "Winter Intelligence" && (
  <WeatherIntelligence
    weather={weather}
    weatherLoading={weatherLoading}
    weatherError={weatherError}
    locationName={locationName}
  />
)}

{activePage === "FogSafe" && (
  <RiskAssessment
    weather={weather}
    weatherLoading={weatherLoading}
    risk={risk}
  />
)}

{activePage === "RoadWatch" && <RoadWatch />}

{activePage === "Safety Guide" && (
  <AlertReports
    weather={weather}
    risk={risk}
  />
)}

</main>
 
      {/* REPORT MODAL */}

      {/* LOCATION SELECTOR MODAL */}
{showLocationModal && (
  <div className="modal-overlay">
    <div className="location-modal">

      <button
        className="modal-close"
        onClick={() => setShowLocationModal(false)}
        aria-label="Close location selector"
      >
        <X size={20} />
      </button>

      <div className="location-modal-icon">
        <MapPin size={24} />
      </div>

      <h2>Choose Your Location</h2>

      <p>
        Search for a city to view its latest weather
        conditions and winter safety information.
      </p>

      <div className="location-search-box">
        <input
            type="text"
            placeholder="Search city, e.g. Chandigarh"
            value={locationQuery}
            onChange={(e) => {
              setLocationQuery(e.target.value);
              setLocationSearchError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                searchLocation(locationQuery);
              }
            }}
          />
        <button
          onClick={searchLocation}
          disabled={locationSearchLoading}
        >
          <Search size={17} />
        </button>
      </div>

      {locationSearchLoading && (
        <p className="location-message">Searching locations...</p>
      )}

      {locationSearchError && (
        <p className="location-error">{locationSearchError}</p>
      )}

      <div className="location-results">
        {locationResults.map((place) => (
          <button
            key={`${place.id}-${place.latitude}-${place.longitude}`}
            className="location-result"
            onClick={() => selectLocation(place)}
          >
            <MapPin size={17} />

            <span>
              <strong>{place.name}</strong>
              <small>
                {[place.admin1, place.country]
                  .filter(Boolean)
                  .join(", ")}
              </small>
            </span>

            <ArrowRight size={16} />
          </button>
        ))}
      </div>

      <button
        className="detect-location-button"
        onClick={() => {
          setLocationSearchError("");
          detectCurrentLocation();
        }}
      >
        <LocateFixed size={17} />
        Use My Current Location
      </button>

    </div>
  </div>
)}

      {showReport && (

        <div className="modal-overlay">

          <div className="report-modal">

            <button
              className="modal-close"
              onClick={() => setShowReport(false)}
              aria-label="Close report dialog"
            >
              <X size={20} />
            </button>

            <div className="modal-icon">
              <AlertTriangle size={24} />
            </div>

            <h2>Report a road hazard</h2>

            <p>
              Community reports help other travellers
              stay informed.
            </p>

            <label>Incident type</label>

            <select defaultValue="Accident">
              <option>Accident</option>
              <option>Road Blockage</option>
              <option>Vehicle Breakdown</option>
              <option>Animal Crossing</option>
              <option>Waterlogging</option>
            </select>

            <label>Location description</label>

            <input
              type="text"
              placeholder="Enter road or landmark"
            />

            <div className="modal-notice">
              Reports will remain unverified until
              independently corroborated.
            </div>

            <button
              className="submit-report"
              onClick={() => setShowReport(false)}
            >
              Close demo form
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;