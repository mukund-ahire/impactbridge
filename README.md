# 🌉 ImpactBridge — AI-Powered Volunteer Coordination Platform

> **Google Solution Challenge 2026 | Build with AI | Smart Resource Allocation Track**

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge)](https://impactbridge.web.app)
[![Google Gemini](https://img.shields.io/badge/Powered_by-Google_Gemini-4285F4?style=for-the-badge&logo=google)](https://ai.google.dev)
[![SDG](https://img.shields.io/badge/UN_SDG-1%20|%2010%20|%2011%20|%2017-E5243B?style=for-the-badge)](https://sdgs.un.org/goals)

## 🎯 Problem Statement

NGOs worldwide struggle with **fragmented community needs data** and **inefficient volunteer coordination**. Manual processes result in:
- ❌ Mismatched volunteer skills to community needs
- ❌ Duplicated efforts across organizations
- ❌ Critical needs going unaddressed
- ❌ Volunteer burnout from poor task allocation

**Result:** Vulnerable communities remain underserved despite available resources.

## 💡 Solution Overview

**ImpactBridge** is an AI-powered platform that leverages **Google Gemini** to transform how NGOs coordinate volunteers and allocate resources:

### Core Features

| Feature | Description | Google Tech |
|---------|-------------|-------------|
| 🧠 **AI Needs Analysis** | Gemini analyzes and prioritizes community needs by urgency, impact, and feasibility | Gemini API |
| 🤝 **Smart Volunteer Matching** | AI matches volunteers to tasks based on skills, location, and availability | Gemini API |
| 💬 **AI Command Center** | Natural language interface for NGO managers to query community data | Gemini API |
| 📊 **Impact Analytics** | Real-time dashboards tracking volunteer hours, needs fulfilled, and SDG alignment | Web Platform |
| 📝 **AI Report Generation** | Automated impact reports with insights and recommendations | Gemini API |

### How It Works

```
Community Needs Data → Gemini AI Analysis → Priority Ranking → Volunteer Matching → Impact Tracking
```

1. **NGOs report** community needs (food, shelter, health, education, environment)
2. **Gemini AI analyzes** and ranks needs by urgency, population affected, and resource availability
3. **AI matches** available volunteers based on skills, location, and schedule compatibility
4. **Dashboard tracks** impact metrics and SDG alignment in real-time
5. **AI generates** narrative reports and recommendations for improvement

## 🌍 UN SDG Alignment

| SDG | Goal | How ImpactBridge Contributes |
|-----|------|------------------------------|
| 🎯 SDG 1 | No Poverty | Directs food & shelter resources to most vulnerable communities |
| 🤝 SDG 10 | Reduced Inequalities | AI ensures fair and equitable resource distribution |
| 🏙️ SDG 11 | Sustainable Cities | Better community coordination and crisis response |
| 🤝 SDG 17 | Partnerships | Connects NGOs, volunteers, and communities effectively |

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **AI Engine** | Google Gemini 2.0 Flash API |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Design** | Glassmorphism, Responsive, Dark Theme |
| **Deployment** | Firebase Hosting / GitHub Pages |

## 🚀 Getting Started

### Prerequisites
- A Google Gemini API key (free from [Google AI Studio](https://aistudio.google.com/apikey))
- A modern web browser

### Run Locally
```bash
git clone https://github.com/YOUR_USERNAME/impactbridge.git
cd impactbridge
# Open index.html in your browser, or use a local server:
npx serve .
```

### Configuration
1. Launch the app
2. Enter your Gemini API key when prompted (or use Demo Mode)
3. Explore the dashboard, add needs, register volunteers, and run AI matching!

## 📁 Project Structure

```
impactbridge/
├── index.html          # Main SPA entry point
├── css/
│   └── style.css       # Design system (glassmorphism, dark theme)
├── js/
│   ├── data.js         # Sample data & demo AI responses
│   ├── gemini.js       # Gemini API integration
│   └── app.js          # Application logic & UI
├── assets/             # Images and data files
└── README.md           # Documentation
```

## 🏆 Key Differentiators

1. **Deep Gemini Integration** — Not a wrapper; genuinely intelligent matching with confidence scores and reasoning
2. **Production-Quality UI** — Premium glassmorphism design with smooth animations
3. **Actionable AI Insights** — Natural language querying and automated report generation
4. **Scalable Architecture** — Can integrate with real databases and expand to multiple NGOs
5. **Bias Detection** — AI flags potential inequities in resource distribution

## 👤 Team

**Solo Participant**
- Built with ❤️ for Google Solution Challenge 2026

## 📄 License

MIT License — Feel free to use, modify, and distribute.

---

*Built for the Google Solution Challenge 2026 — Addressing UN Sustainable Development Goals through technology and AI.*
