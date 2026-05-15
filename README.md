# 🏏 IPL Live Connect

**The Second Screen That Cricket Deserves.**

IPL Live Connect is a premium, high-fidelity Progressive Web Application (PWA) designed to be the ultimate companion during IPL cricket matches. Built to solve the common frustrations of streaming platforms (delays, ads, boring timeouts, fragmented apps), this app provides real-time scores, predictive gaming, structured social discussions, and an AI-powered insight engine—all in one unified, ad-free dashboard.

---

## ✨ Features

- **🔴 Zero-Delay Live Scores**: Connected to real-time APIs to deliver ball-by-ball updates faster than the stream.
- **📈 Real-Time Win Probability**: Dynamic, AI-powered win probability meter that shifts with every ball.
- **🎯 Predictive Gaming Engine**: Earn points and climb the leaderboard by predicting the next ball, over boundaries, or match outcomes.
- **💬 Context-Aware Discussions**: Chat threads linked to specific overs and deliveries, preventing random noise.
- **⚡ Timeout Activities**: Auto-triggering quizzes and polls when the match enters strategic timeouts.
- **🧠 AI Insights**: Powered by Gemini, ask natural language questions about the match and receive instant tactical breakdowns.
- **🎉 Watch Parties**: Create private, sync-view rooms with friends to compete on shared predictions.
- **😂 Meme Hub**: A dedicated zone to upload, vote, and react to match-specific memes.
- **🏆 Gamification**: Comprehensive user profiles, rank badging, and a live seasonal leaderboard.
- **🎨 Premium UI**: A highly responsive, glassmorphic dark-mode design with buttery-smooth micro-animations.

---

## 🛠 Tech Stack

- **Framework**: React 19 + Vite 6
- **Routing**: React Router v7
- **Styling**: Pure Vanilla CSS (Custom Design System, Glassmorphism, CSS Variables)
- **State Management**: React Context API (`useReducer`)
- **Real-Time Data**: CricketData.org API (with gracefully degrading offline simulation)
- **Deployment**: PWA Ready (`manifest.json` configured)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js (v18+) and npm installed.

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ipl-live-connect.git
cd ipl-live-connect
```

2. Install dependencies:
```bash
npm install
```

3. Configure your API Key:
   - Sign up at [CricketData.org](https://cricketdata.org) to get a free API key.
   - Open `src/services/api.js`.
   - Replace the `API_KEY` constant with your actual key.

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:3000`.

---

## 📂 Project Structure

```text
src/
├── components/          # Reusable UI widgets (ScoreCard, Polls, Chat, etc.)
├── context/             # Global State (MatchContext handles live API polling & simulation)
├── data/                # Mock data fallback, leaderboards, quiz questions
├── pages/               # Main route views (LiveMatch, Landing, Predictions, etc.)
├── services/            # External integrations (api.js for CricketData)
├── utils/               # Helper functions (Run rate calculators, formatting)
├── App.jsx              # Root component & Routing
├── main.jsx             # React DOM entry point
└── index.css            # Global Design System (Tokens, Animations, Responsive Utilities)
```

---

## 🛡️ Fallback Simulation Mode
To prevent UI breakage during API rate limits (or during the off-season), IPL Live Connect includes a built-in simulation engine. If the app cannot find a live IPL match, or if the API limit is hit, the app will smoothly transition into a localized simulation mode, generating realistic ball-by-ball outcomes every 8 seconds so you can still test the UI.

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!
Feel free to check the [issues page](https://github.com/yourusername/ipl-live-connect/issues).

---

## 📜 License
This project is licensed under the MIT License.
