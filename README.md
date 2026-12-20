# WinterGuard ❄️
### Winter Weather Intelligence & Community Road Safety Platform

WinterGuard is a web-based winter safety platform designed to help users understand weather conditions, assess visibility-related travel risks, and stay informed about road hazards.

The platform combines weather intelligence, visibility-based risk assessment, community road reporting, and practical winter safety guidance in one interface.

## 🌐 Live Demo

**Live Website:** https://winterguard-nine.vercel.app

**GitHub Repository:** https://github.com/vinaychauhan23/WinterGuard

## ✨ Features

### 1. Overview Dashboard
- Weather and environmental condition overview.
- Location-based weather information.
- Winter safety status and risk indicators.
- Quick navigation to platform features.

### 2. Winter Intelligence
- Current weather information.
- Temperature, humidity, wind speed, and visibility indicators.
- Weather condition analysis.
- Travel outlook and winter safety observations.

### 3. FogSafe
- Visibility-based travel risk assessment.
- Risk classification: Low, Moderate, High, and Critical.
- Visibility indicators and driving recommendations.
- Safety guidance for reduced-visibility conditions.

### 4. RoadWatch
- Community-based road hazard reporting.
- Support for incident descriptions and locations.
- Photo upload and image preview.
- Report status indicators.
- Browser-based report persistence using LocalStorage.

### 5. Safety Guide
- Fog and low-visibility driving precautions.
- Snow and icy-road safety guidance.
- Cold-weather preparedness.
- Vehicle readiness checklist.
- Emergency contact information for India.

## 📸 Application Screenshots

### Overview Dashboard
![Overview](screenshots/overview.png)

### Winter Intelligence
![Winter Intelligence](screenshots/WinterIntelligence.png)

### FogSafe
![FogSafe](screenshots/FogSafe.png)

### RoadWatch
![RoadWatch](screenshots/RoadWatch.png)

### Safety Guide
![Safety Guide](screenshots/SafetyGuide.png)

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| CSS | Styling and responsive interface |
| Lucide React | Icons |
| Open-Meteo API | Weather information |
| BigDataCloud | Reverse geocoding |
| Browser Geolocation API | Location detection |
| LocalStorage | Local report persistence |
| Vercel | Deployment |
| Git & GitHub | Version control |

## ⚙️ Installation and Setup

### Prerequisites
- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/vinaychauhan23/WinterGuard.git
```

### 2. Navigate to the project directory

```bash
cd WinterGuard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 📊 Data Sources

- **Open-Meteo:** Provides weather information.
- **BigDataCloud:** Used for reverse geocoding.
- **Browser Geolocation:** Provides device location when permission is granted.

Weather availability and location accuracy depend on the external services, browser permissions, and device capabilities.

## ⚠️ Current Limitations

- RoadWatch reports are stored in the visitor's browser using LocalStorage.
- Reports are not shared between different users or devices.
- Community-submitted reports are not independently verified.
- Location accuracy depends on the device and browser.
- WinterGuard provides informational risk assessments and should not replace official weather alerts or road authority instructions.

## 🚀 Deployment

WinterGuard is deployed using Vercel.

**Production URL:** https://winterguard-nine.vercel.app

## 👨‍💻 Developer

**Vinay Chauhan**

B.Tech Computer Science and Engineering  
Cyber Security

---

*WinterGuard — Stay informed. Stay prepared. Travel safely.*