import { useState } from "react";
import {
  ShieldCheck,
  Car,
  Eye,
  AlertTriangle,
  Thermometer,
  Phone,
  Lightbulb,
  CloudFog,
  Snowflake,
  Wind,
  Droplets,
  ClipboardCheck,
  CheckCircle2,
  MapPin,
  Wrench,
  Siren,
} from "lucide-react";

function AlertReports({ weather, risk }) {
  const [checkedItems, setCheckedItems] = useState([]);

  const checklist = [
    "Check current weather and visibility conditions.",
    "Inspect headlights, fog lights and indicators.",
    "Check tyre pressure and tyre condition.",
    "Inspect brakes and windshield wipers.",
    "Ensure sufficient fuel or battery charge.",
    "Carry warm clothing and essential supplies.",
    "Keep a phone charger and emergency contacts.",
    "Share your travel plan with someone.",
  ];

  const toggleChecklistItem = (index) => {
    setCheckedItems((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  const visibility = weather?.visibility;

  const advisory =
    visibility == null
      ? {
          title: "Weather data unavailable",
          message:
            "Check local weather and road conditions before travelling.",
          level: "moderate",
        }
      : visibility < 200
      ? {
          title: "Critical visibility conditions",
          message:
            "Visibility is extremely poor. Avoid travel unless absolutely necessary. If already driving, find a safe place to stop.",
          level: "critical",
        }
      : visibility < 500
      ? {
          title: "Very poor visibility",
          message:
            "Reduce speed significantly, use appropriate vehicle lights and maintain a large following distance.",
          level: "high",
        }
      : visibility < 1000
      ? {
          title: "Reduced visibility",
          message:
            "Drive cautiously, avoid sudden manoeuvres and remain alert to vehicles ahead.",
          level: "moderate",
        }
      : {
          title: "Generally favourable visibility",
          message:
            "Current visibility is relatively good. Continue following normal road safety precautions.",
          level: "good",
        };

  const safetySections = [
    {
      title: "Fog Safety",
      subtitle: "Precautions for low-visibility journeys",
      icon: CloudFog,
      tips: [
        {
          icon: Eye,
          title: "Use appropriate lights",
          description:
            "Use low-beam headlights and fog lamps where fitted. Avoid high beams because reflected light can worsen visibility.",
        },
        {
          icon: Car,
          title: "Reduce your speed",
          description:
            "Drive slowly enough to stop safely within the distance you can see ahead.",
        },
        {
          icon: Wind,
          title: "Maintain distance",
          description:
            "Leave extra space between your vehicle and the vehicle ahead. Avoid sudden braking.",
        },
      ],
    },
    {
      title: "Snow & Icy Road Safety",
      subtitle: "Precautions for slippery road surfaces",
      icon: Snowflake,
      tips: [
        {
          icon: Car,
          title: "Avoid sudden movements",
          description:
            "Accelerate, brake and steer smoothly. Sudden movements can cause loss of traction.",
        },
        {
          icon: ShieldCheck,
          title: "Increase following distance",
          description:
            "Allow additional stopping distance when road surfaces are wet, icy or covered with snow.",
        },
        {
          icon: AlertTriangle,
          title: "Avoid unnecessary travel",
          description:
            "Postpone journeys when severe weather or unsafe road conditions make travel hazardous.",
        },
      ],
    },
    {
      title: "Cold Weather Preparedness",
      subtitle: "Prepare yourself and your vehicle",
      icon: Thermometer,
      tips: [
        {
          icon: Thermometer,
          title: "Dress appropriately",
          description:
            "Wear warm layers and carry additional clothing for unexpected delays.",
        },
        {
          icon: Droplets,
          title: "Check vehicle fluids",
          description:
            "Check coolant, engine oil and windshield washer fluid according to your vehicle manual.",
        },
        {
          icon: Wrench,
          title: "Inspect your vehicle",
          description:
            "Check the battery, tyres, brakes, lights and wipers before starting a long journey.",
        },
      ],
    },
  ];

  const emergencySteps = [
    "Move your vehicle away from moving traffic if it is safe to do so.",
    "Switch on hazard warning lights when appropriate.",
    "Call emergency services if anyone is injured or in immediate danger.",
    "Share your exact location and nearby landmarks with responders.",
    "Do not stand in traffic lanes or attempt unsafe roadside repairs.",
    "Follow instructions from emergency personnel.",
  ];

  const progress = Math.round(
    (checkedItems.length / checklist.length) * 100
  );

  const AdvisoryIcon =
  advisory.level === "good" ? CheckCircle2 : AlertTriangle;

  return (
    <div className="dashboard-content">

      {/* HERO */}

      <section className="welcome-section">
        <div>
          <p className="eyebrow">WINTER SAFETY & PREPAREDNESS</p>

          <h2>
            Stay prepared.
            <br />
            <span>Stay protected.</span>
          </h2>

          <p className="welcome-description">
            Practical guidance, vehicle preparation and emergency
            information for safer winter journeys.
          </p>
        </div>

        <div className="date-card">
          <ShieldCheck size={18} />
          <span>Safety resources</span>
        </div>
      </section>

      {/* LIVE ADVISORY */}

      <section className="section-heading">
        <div>
          <h3>Current Safety Advisory</h3>
          <p>Based on the application's current visibility assessment</p>
        </div>

        <span className="demo-badge">WEATHER LINKED</span>
      </section>

      <section className={`risk-section risk-${advisory.level}`}>
        <div className="risk-main">
          <div className="risk-heading">
            <div className={`risk-icon risk-icon-${advisory.level}`}>
              <AdvisoryIcon size={22} />
            </div>

            <div>
              <p className="eyebrow">CURRENT ADVISORY</p>
              <h3 className={`advisory-title advisory-title-${advisory.level}`}>
                {advisory.title}
              </h3>
            </div>
          </div>

          <p className="risk-description">
            {advisory.message}
          </p>

          {visibility != null && (
            <p className="safety-visibility">
              Measured visibility: {(visibility / 1000).toFixed(2)} km
              {risk?.level && ` · Application risk: ${risk.level}`}
            </p>
          )}
        </div>
      </section>

      {/* SAFETY GUIDES */}

      {safetySections.map((section) => {
        const SectionIcon = section.icon;

        return (
          <div key={section.title}>
            <section className="section-heading">
              <div>
                <h3>{section.title}</h3>
                <p>{section.subtitle}</p>
              </div>

              <SectionIcon size={22} />
            </section>

            <section className="weather-grid safety-guide-grid">
              {section.tips.map((tip) => {
                const Icon = tip.icon;

                return (
                  <div className="weather-card safety-guide-card" key={tip.title}>
                    <div className="card-top">
                      <span>{tip.title}</span>
                      <Icon size={20} />
                    </div>

                    <p className="metric-note">
                      {tip.description}
                    </p>
                  </div>
                );
              })}
            </section>
          </div>
        );
      })}

      {/* VEHICLE CHECKLIST */}

      <section className="section-heading">
        <div>
          <h3>Vehicle Readiness Checklist</h3>
          <p>Complete these checks before starting your journey</p>
        </div>

        <ClipboardCheck size={22} />
      </section>

      <section className="roadwatch-card safety-checklist-card">
        <div className="safety-progress-header">
          <div>
            <h4>Journey preparation</h4>
            <p>
              {checkedItems.length} of {checklist.length} checks completed
            </p>
          </div>

          <strong>{progress}%</strong>
        </div>

        <div className="safety-progress-track">
          <div
            className="safety-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="safety-checklist">
          {checklist.map((item, index) => {
            const isChecked = checkedItems.includes(index);

            return (
              <label
                className={`safety-check-item ${
                  isChecked ? "completed" : ""
                }`}
                key={index}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleChecklistItem(index)}
                />

                <span className="safety-check-icon">
                  <CheckCircle2 size={17} />
                </span>

                <span>{item}</span>
              </label>
            );
          })}
        </div>

        {progress === 100 && (
          <div className="safety-complete-message">
            <ShieldCheck size={18} />
            All checklist items completed. Have a safe journey!
          </div>
        )}

        <button
          className="safety-reset-button"
          onClick={() => setCheckedItems([])}
          disabled={checkedItems.length === 0}
        >
          Reset checklist
        </button>
      </section>

      {/* EMERGENCY PROCEDURES */}

      <section className="section-heading">
        <div>
          <h3>What To Do During a Road Emergency</h3>
          <p>Follow these steps when an incident occurs</p>
        </div>

        <Siren size={22} />
      </section>

      <section className="roadwatch-card">
        <div className="report-list">
          {emergencySteps.map((step, index) => (
            <div className="report-item" key={index}>
              <div className="report-type-icon blue">
                <span>{index + 1}</span>
              </div>

              <div className="report-details">
                <h4>{step}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EMERGENCY CONTACTS */}

      <section className="section-heading">
        <div>
          <h3>Emergency Contacts — India</h3>
          <p>Important numbers to keep accessible during travel</p>
        </div>

        <Phone size={22} />
      </section>

      <section className="weather-grid safety-contact-grid">

        <div className="weather-card safety-contact-card">
          <div className="safety-contact-icon">
            <Siren size={22} />
          </div>

          <h3>112</h3>
          <h4>National Emergency Number</h4>

          <p className="metric-note">
            Police, fire, medical and other emergency assistance.
          </p>

          <a href="tel:112" className="safety-call-button">
            <Phone size={15} />
            Call 112
          </a>
        </div>

        <div className="weather-card safety-contact-card">
          <div className="safety-contact-icon">
            <Car size={22} />
          </div>

          <h3>1033</h3>
          <h4>National Highway Helpline</h4>

          <p className="metric-note">
            Assistance for emergencies and breakdowns on supported
            National Highway stretches.
          </p>

          <a href="tel:1033" className="safety-call-button">
            <Phone size={15} />
            Call 1033
          </a>
        </div>

        <div className="weather-card safety-contact-card">
          <div className="safety-contact-icon">
            <AlertTriangle size={22} />
          </div>

          <h3>1073</h3>
          <h4>Road Accident Emergency</h4>

          <p className="metric-note">
            Road accident emergency assistance listed by Haryana
            district administration.
          </p>

          <a href="tel:1073" className="safety-call-button">
            <Phone size={15} />
            Call 1073
          </a>
        </div>

      </section>

      {/* SAFETY FOOTNOTE */}

      <div className="safety-guide-note">
        <Lightbulb size={19} />

        <p>
          <strong>Remember:</strong> These recommendations are general
          safety guidance, not a substitute for official weather alerts,
          road closures or instructions from emergency authorities.
          Always prioritise immediate safety.
        </p>
      </div>

    </div>
  );
}

export default AlertReports;