import {
  CloudFog,
  Eye,
  AlertTriangle,
  ShieldCheck,
  Car,
  CheckCircle2,
  Gauge,
  Lightbulb,
  Clock,
} from "lucide-react";

function RiskAssessment({ weather, weatherLoading, risk }) {
  const visibility = weather?.visibility;
  
  const hasVisibility =
    !weatherLoading &&
    typeof visibility === "number" &&
    Number.isFinite(visibility);

  const hasRisk = !weatherLoading && hasVisibility && Boolean(risk);
  const getAdvice = () => {
    if (weatherLoading) {
      return "Analysing the latest available visibility measurement.";
    }

    if (!hasVisibility || !risk) {
      return "Visibility information is unavailable. Check local weather and road conditions before travelling.";
    }

    if (risk.level === "Critical") {
      return "Avoid travelling unless absolutely necessary. Extremely poor visibility can make driving dangerous.";
    }

    if (risk.level === "High") {
      return "Avoid unnecessary travel. If travel is essential, reduce speed and maintain a safe following distance.";
    }

    if (risk.level === "Moderate") {
      return "Reduced visibility requires extra attention. Drive carefully, use appropriate lights and monitor conditions.";
    }

    return "Visibility is currently favourable. Continue following standard road safety precautions.";
  };

  const getAction = () => {
    if (weatherLoading) {
      return "Please wait while the latest visibility measurement is being analysed.";
    }

    if (!hasVisibility || !risk) {
      return "Wait for a reliable visibility reading before making a travel decision.";
    }

    if (risk.level === "Critical") {
      return "Postpone non-essential journeys. If an emergency journey is unavoidable, use extreme caution.";
    }

    if (risk.level === "High") {
      return "Avoid unnecessary journeys. If travelling, slow down, use appropriate lights and increase following distance.";
    }

    if (risk.level === "Moderate") {
      return "Stay alert for changing visibility. Avoid sudden braking and maintain a safe gap.";
    }

    return "Normal travel precautions are appropriate based on the available visibility measurement.";
  };

  const visibilityProgress = hasVisibility
    ? Math.max(0, Math.min((visibility / 10000) * 100, 100))
    : 0;

  const categories = [
    {
      level: "Critical",
      range: "Below 200 metres",
      color: "critical",
    },
    {
      level: "High",
      range: "200–499 metres",
      color: "high",
    },
    {
      level: "Moderate",
      range: "500–999 metres",
      color: "moderate",
    },
    {
      level: "Low",
      range: "1,000 metres and above",
      color: "low",
    },
  ];

  const checklist = [
    "Reduce speed and avoid sudden braking.",
    "Use low-beam headlights or appropriate fog lights.",
    "Maintain a greater distance from the vehicle ahead.",
    "Avoid overtaking in poor visibility.",
    "Follow road markings and stay alert.",
    "If visibility becomes extremely poor, stop somewhere safe away from traffic.",
  ];

  return (
    <div className="dashboard-content fogsafe-content">

      {/* HERO */}

      <section className="welcome-section">
        <div>
          <p className="eyebrow">FOGSAFE INTELLIGENCE</p>

          <h2>
            See the risk.
            <br />
            <span>Travel more safely.</span>
          </h2>

          <p className="welcome-description">
            Monitor visibility conditions and understand how
            fog can affect road safety.
          </p>
        </div>

        <div className="date-card">
          <CloudFog size={18} />
          <span>Visibility monitoring</span>
        </div>
      </section>

      {/* VISIBILITY ASSESSMENT */}

      <section className="section-heading">
        <div>
          <h3>Visibility Assessment</h3>
          <p>Current visibility measurement from weather data</p>
        </div>

        <span className="demo-badge">
          {weatherLoading
            ? "UPDATING"
            : hasVisibility && risk
            ? "DATA AVAILABLE"
            : "DATA UNAVAILABLE"}
        </span>
      </section>

      <section className="weather-grid fogsafe-metrics">

        <div className="weather-card">
          <div className="card-top">
            <span>Visibility Range</span>
            <Eye size={19} />
          </div>

          <h2>
            {weatherLoading
              ? "..."
              : hasVisibility
              ? `${visibility.toLocaleString("en-IN")} m`
              : "--"}
          </h2>

          <p className="metric-note">
            {hasVisibility
              ? `${(visibility / 1000).toFixed(2)} km horizontal visibility`
              : "No visibility reading available"}
          </p>
        </div>

        <div className="weather-card">
          <div className="card-top">
            <span>Current Risk</span>
            <AlertTriangle size={19} />
          </div>

          <h2>
            {weatherLoading ? "..." : risk?.level ?? "--"}
          </h2>

          <p className="metric-note">
            Based on visibility thresholds
          </p>
        </div>

      </section>

      {/* VISIBILITY SCALE */}

      <section className="fog-visibility-card">

        <div className="fog-visibility-header">
          <div>
            <p className="eyebrow">VISIBILITY MONITOR</p>
            <h3>Current visibility range</h3>
          </div>

          <Gauge size={23} />
        </div>

        <div className="fog-scale-value">
          {hasVisibility
            ? `${(visibility / 1000).toFixed(2)} km`
            : "Unavailable"}
        </div>

        <div className="fog-progress-track">
          <div
            className={`fog-progress-fill ${
              risk?.level?.toLowerCase() || ""
            }`}
            style={{ width: `${visibilityProgress}%` }}
          />
        </div>

        <div className="fog-scale-labels">
          <span>0 km</span>
          <span>5 km</span>
          <span>10 km+</span>
        </div>

        <p className="fog-scale-note">
          {hasVisibility
            ? "Visual scale capped at 10 km. Risk classification follows the thresholds below."
            : "A visibility reading is required to display the scale."}
        </p>

      </section>

      {/* RISK STATUS */}

      <section
        className={`risk-section ${
          risk ? `risk-${risk.color}` : ""
        }`}
      >

        <div className="risk-main">

          <div className="risk-heading">

            <div className="risk-icon">
              <AlertTriangle size={22} />
            </div>

            <div>
              <p className="eyebrow">FOG RISK STATUS</p>

              <h3>
                {weatherLoading
                  ? "Analysing visibility..."
                  : risk
                  ? `${risk.level} Risk`
                  : "Data unavailable"}
              </h3>
            </div>

          </div>

          <p className="risk-description">
            {getAdvice()}
          </p>

        </div>

        <div className="risk-action">

          <div className="risk-level">
            <span className="risk-dot" />
            RECOMMENDED ACTION
          </div>

          <h4>What should you do?</h4>

          <p>{getAction()}</p>

        </div>

      </section>

      {/* RISK CATEGORIES */}

      <section className="section-heading">
        <div>
          <h3>Visibility Risk Categories</h3>
          <p>Risk thresholds used by the current application</p>
        </div>
      </section>

      <section className="roadwatch-card fog-risk-categories">

        {categories.map((category) => {
          const isCurrent =
            hasRisk && risk.level === category.level;
          return (
            <div
              className={`report-item fog-category ${
                isCurrent ? "fog-category-active" : ""
              }`}
              key={category.level}
            >

              <div className={`report-type-icon ${category.color}`}>
                <CloudFog size={18} />
              </div>

              <div className="report-details">
                <h4>{category.level} Risk</h4>
                <p>{category.range}</p>
              </div>

              {isCurrent && (
                <span className={`status fog-status-${category.color}`}>
                  Current
                </span>
              )}

            </div>
          );
        })}

      </section>

      {/* SAFETY RECOMMENDATIONS */}

      <section className="section-heading">
        <div>
          <h3>Fog Safety Recommendations</h3>
          <p>Essential precautions for reduced visibility conditions</p>
        </div>
      </section>

      <section className="weather-grid fogsafe-recommendations">

        <div className="weather-card">
          <Car size={23} />
          <h3>Reduce Speed</h3>
          <p className="metric-note">
            Drive at a speed that allows you to stop safely within the visible distance.
          </p>
        </div>

        <div className="weather-card">
          <Eye size={23} />
          <h3>Use Appropriate Lights</h3>
          <p className="metric-note">
            Use low-beam headlights and suitable fog lights when necessary.
          </p>
        </div>

        <div className="weather-card">
          <ShieldCheck size={23} />
          <h3>Maintain Distance</h3>
          <p className="metric-note">
            Leave extra space between your vehicle and the vehicle ahead.
          </p>
        </div>

      </section>

      {/* SAFETY CHECKLIST */}

      <section className="section-heading">
        <div>
          <h3>Driver Safety Checklist</h3>
          <p>Important precautions before and during foggy travel</p>
        </div>
      </section>

      <section className="roadwatch-card fog-checklist">

        <div className="fog-checklist-heading">
          <div className="fog-checklist-icon">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h3>Before you travel</h3>
            <p>Review these essential road safety precautions.</p>
          </div>
        </div>

        <div className="fog-checklist-items">

          {checklist.map((item, index) => (
            <div className="fog-checklist-item" key={index}>
              <CheckCircle2 size={18} />
              <span>{item}</span>
            </div>
          ))}

        </div>

        <div className="fog-checklist-footer">
          <Lightbulb size={17} />
          <p>
            If visibility becomes too poor to continue safely,
            pull over at a safe location away from moving traffic.
          </p>
        </div>

      </section>

      {/* DATA TRANSPARENCY */}

      <div className="fog-data-note">
        <Clock size={17} />

        <p>
          <strong>About this assessment:</strong> Risk levels are
          calculated from the available weather visibility measurement
          using fixed application thresholds. They are informational
          indicators, not official road advisories.
        </p>
      </div>

    </div>
  );
}

export default RiskAssessment;