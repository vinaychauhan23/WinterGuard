import { useState, useEffect, useRef } from "react";
import {
  Navigation,
  AlertTriangle,
  Plus,
  MapPin,
  Clock,
  ShieldCheck,
  Camera,
  Upload,
  Image as ImageIcon,
  X,
  FileImage,
} from "lucide-react";

const API_URL =
  "https://9h68me7pfg.execute-api.eu-north-1.amazonaws.com";

const normalizeReport = (report) => {
  const createdAt = report.createdAt || report.created_at;

  const date = createdAt ? new Date(createdAt) : null;

  const formattedTime =
    date && !Number.isNaN(date.getTime())
      ? date.toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        })
      : report.time || "Time unavailable";

  return {
    ...report,
    id: report.id ?? report.reportID ?? report.reportId,
    time: formattedTime,
  };
};

function RoadWatch() {
    const [reports, setReports] = useState(() => {
    try {
      const savedReports = localStorage.getItem(
        "winterguard_road_reports"
      );

      if (savedReports) {
        return JSON.parse(savedReports);
      }
    } catch (error) {
      console.error("Could not load saved road reports:", error);
    }

    return [
      {
        id: 1,
        type: "Accident",
        location: "NH-44 Highway",
        description: "Reported road accident. Exercise caution.",
        time: "Demo report",
        status: "Unverified",
        photo: null,
        isDemo: true,
      },
      {
        id: 2,
        type: "Vehicle Breakdown",
        location: "Main Road Junction",
        description: "Vehicle breakdown reported near the junction.",
        time: "Demo report",
        status: "Corroborated",
        photo: null,
        isDemo: true,
      },
    ];
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

    useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        setApiError("");

        const response = await fetch(`${API_URL}/reports`);

        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        console.log("RoadWatch API Response:", data);

        const serverReports = data.reports || [];

        setReports(serverReports.map(normalizeReport));
      } catch (error) {
        console.error("Fetch Reports Error:", error);
        setApiError("Unable to load road reports from the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  useEffect(() => {
    if (loading) return;

    try {
      localStorage.setItem(
        "winterguard_road_reports",
        JSON.stringify(reports)
      );
    } catch (error) {
      console.error("Could not save road reports:", error);
      alert("Storage is full. Try removing some photo evidence.");
    }
  }, [reports, loading]);

  const [showForm, setShowForm] = useState(false);
  const [incidentType, setIncidentType] = useState("Accident");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const submitLockRef = useRef(false);

  const selectPhoto = (event) => {
  const file = event.target.files?.[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image file.");
    event.target.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Image size must be 5 MB or less.");
    event.target.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");

      const maxDimension = 1280;
      const scale = Math.min(
        1,
        maxDimension / Math.max(image.width, image.height)
      );

      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);

      const context = canvas.getContext("2d");

      context.drawImage(
        image,
        0,
        0,
        canvas.width,
        canvas.height
      );

      const compressedImage = canvas.toDataURL("image/jpeg", 0.7);

      setPhoto(file);
      setPhotoPreview(compressedImage);
    };

    image.onerror = () => {
      alert("Could not process this image. Please select another.");
      event.target.value = "";
    };

    image.src = reader.result;
  };

  reader.onerror = () => {
    alert("Could not read the selected image.");
    event.target.value = "";
  };

  reader.readAsDataURL(file);
};

    const removePhoto = () => {
    setPhoto(null);
    setPhotoPreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    if (cameraInputRef.current) {
      cameraInputRef.current.value = "";
    }
  };

  const resetForm = () => {
    removePhoto();
    setLocation("");
    setDescription("");
    setIncidentType("Accident");
    setShowForm(false);
  };

    const submitReport = async (event) => {
      event.preventDefault();

      if (submitLockRef.current || !location.trim()) return;

      submitLockRef.current = true;

      try {
        setSubmitting(true);
      setApiError("");

      const reportData = {
        type: incidentType,
        location: location.trim(),
        description:
          description.trim() || "No additional details provided.",
        photo: photoPreview || null,
      };

      const response = await fetch(`${API_URL}/reports`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(reportData),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      console.log("Created RoadWatch Report:", data);

      if (!data.report) {
        throw new Error("The server did not return the created report.");
      }

      const newReport = normalizeReport(data.report);

      setReports((previous) => [
        newReport,
        ...previous.filter((report) => !report.isDemo),
      ]);

      resetForm();
    } catch (error) {
      console.error("Submit Report Error:", error);
      setApiError("Unable to submit your report. Please try again.");
    } finally {
      submitLockRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div className="dashboard-content">

      {/* HERO */}

      <section className="welcome-section">
        <div>
          <p className="eyebrow">ROADWATCH COMMUNITY INTELLIGENCE</p>

          <h2>
            Know the road.
            <br />
            <span>Help others travel safely.</span>
          </h2>

          <p className="welcome-description">
            Report road hazards, share photographic evidence
            and help other travellers stay informed.
          </p>
        </div>

        <div className="date-card">
          <Navigation size={18} />
          <span>Road monitoring</span>
        </div>
      </section>

      {/* REPORT SUMMARY */}

      <section className="section-heading">
        <div>
          <h3>RoadWatch Overview</h3>
          <p>Community-submitted road hazard information</p>
        </div>

        <button
          className="report-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={17} />
          Report hazard
        </button>
      </section>

      <section className="roadwatch-stats">

        <div className="roadwatch-stat-card">
          <span>Total Reports</span>
          <h2>{reports.length}</h2>
          <p>Reports displayed</p>
        </div>

        <div className="roadwatch-stat-card">
          <span>Unverified</span>
          <h2>{reports.filter((r) => r.status === "Unverified").length}</h2>
          <p>Awaiting confirmation</p>
        </div>

        <div className="roadwatch-stat-card">
          <span>With Photos</span>
          <h2>{reports.filter((r) => r.photo).length}</h2>
          <p>Reports with image evidence</p>
        </div>

      </section>

      {/* COMMUNITY REPORTS */}

      <section className="section-heading">
        <div>
          <h3>Community Road Reports</h3>
          <p>Recent incidents and reported road conditions</p>
        </div>

        <span className="demo-badge">COMMUNITY DATA</span>
      </section>

      <section className="roadwatch-card">

        <div className="roadwatch-intro">
          <div className="roadwatch-icon">
            <Navigation size={23} />
          </div>

          <div>
            <h4>RoadWatch Reports</h4>
            <p>
              Community information is not independently verified.
            </p>
          </div>
        </div>

        <div className="report-list">

        {loading && <p>Loading road reports...</p>}

        {apiError && <p className="location-error">{apiError}</p>}

          {reports.map((report) => (

            <div className="report-item road-report-item" key={report.id}>

              <div className="report-type-icon orange">
                <AlertTriangle size={18} />
              </div>

              <div className="report-details">
                <h4>{report.type}</h4>

                <p>
                  <MapPin size={13} />
                  {report.location}
                </p>

                <p>{report.description}</p>

                {report.photo && (
                  <a
                    className="road-report-photo-link"
                    href={report.photo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ImageIcon size={13} />
                    View attached photo
                  </a>
                )}
              </div>

              {report.photo && (
                <img
                  className="road-report-thumbnail"
                  src={report.photo}
                  alt={`Evidence for ${report.type}`}
                />
              )}

              <div className="report-meta">
                <span className="status orange">
                  {report.status}
                </span>

                <small>
                  <Clock size={12} />
                  {report.time}
                </small>
              </div>

            </div>

          ))}

        </div>

        <div className="roadwatch-footer">
          <span>
            <ShieldCheck size={15} />
            Community information
          </span>

          <span>{reports.length} reports displayed</span>
        </div>

      </section>

      {/* REPORT FORM */}

      {showForm && (

        <div
          className="modal-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) resetForm();
          }}
        >

          <form className="report-modal road-report-modal" onSubmit={submitReport}>

            <button
              type="button"
              className="modal-close"
              onClick={resetForm}
              aria-label="Close report form"
            >
              <X size={19} />
            </button>

            <div className="modal-icon">
              <AlertTriangle size={24} />
            </div>

            <h2>Report a road hazard</h2>

            <p>
              Share incident details and optionally attach
              a photograph to help other travellers.
            </p>

            <label>Incident type</label>

            <select
              value={incidentType}
              onChange={(event) => setIncidentType(event.target.value)}
            >
              <option>Accident</option>
              <option>Road Blockage</option>
              <option>Vehicle Breakdown</option>
              <option>Animal Crossing</option>
              <option>Waterlogging</option>
              <option>Dense Fog</option>
              <option>Pothole / Damaged Road</option>
              <option>Fallen Tree</option>
              <option>Other Hazard</option>
            </select>

            <label>Location description</label>

            <input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Enter road or nearby landmark"
              required
            />

            <label>Additional details</label>

            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Describe what happened..."
              rows={3}
            />

            {/* PHOTO UPLOAD */}

            <label>Photo evidence (optional)</label>

            <div className="road-photo-actions">

              <button
                type="button"
                className="road-photo-button"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={18} />
                <span>Upload Photo</span>
              </button>

              <button
                type="button"
                className="road-photo-button"
                onClick={() => cameraInputRef.current?.click()}
              >
                <Camera size={18} />
                <span>Take Picture</span>
              </button>

            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={selectPhoto}
              hidden
            />

            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={selectPhoto}
              hidden
            />

            {photoPreview && (

              <div className="road-photo-preview">

                <img
                  src={photoPreview}
                  alt="Selected road incident"
                />

                <div className="road-photo-preview-info">
                  <FileImage size={16} />

                  <span>{photo?.name || "Selected photograph"}</span>

                  <button
                    type="button"
                    onClick={removePhoto}
                    aria-label="Remove selected photo"
                  >
                    <X size={17} />
                  </button>
                </div>

              </div>

            )}

            <p className="road-photo-hint">
              JPG, PNG or WEBP · Maximum 5 MB
            </p>

            <div className="modal-notice">
              Your report and optional photo evidence will be submitted
              to the WinterGuard server.
            </div>

           <button
            type="submit"
            className="submit-report"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit road report"}
          </button>

          </form>

        </div>

      )}

    </div>
  );
}

export default RoadWatch;