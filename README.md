# Creator Strategy Dashboard

A structured experimentation tracker for creators — YouTubers, bloggers, podcasters, and developer-audience builders.

Stop relying on intuition. Log experiments, track results, link them to strategies, and let the data guide your next pivot.

---

## Features

- **Auth** — Email/password sign-up & sign-in, Google OAuth, password reset
- **Per-user data** — Each creator's experiments and strategies are fully private
- **Experiment Tracker** — Log experiments with hypothesis, platform, category, status, and results
- **Strategy Timeline** — Record strategy changes and see which experiments belong to each phase
- **Analytics** — Visualise follower growth, engagement rate, monthly views, and experiment outcomes by platform
- **Real-time sync** — Firestore onSnapshot listeners keep data live across tabs/devices
- **Seed data** — New accounts get sample data to explore the app immediately

---

## Tech Stack

| Layer      | Choice                        |
|------------|-------------------------------|
| Framework  | React 18 (Vite)               |
| Auth       | Firebase Authentication (email + Google) |
| Database   | Cloud Firestore               |
| Charts     | Recharts                      |
| Icons      | Lucide React                  |
| Fonts      | DM Serif Display + IBM Plex Mono + DM Sans |
| Styling    | Plain CSS with design tokens  |
| State      | React hooks + Firestore real-time listeners |

---

## Firebase Setup (Required)

### 1. Create a Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Click **Add project** → follow the wizard
3. On the project dashboard, click **</>** (Web) to register your app
4. Copy the `firebaseConfig` values shown

### 2. Enable Authentication

In Firebase Console → **Authentication** → **Sign-in method**:
- Enable **Email/Password**
- Enable **Google** (set a support email when prompted)

### 3. Create Firestore database

In Firebase Console → **Firestore Database** → **Create database**:
- Choose **Start in production mode**
- Select a region close to your users

### 4. Set Firestore security rules

In Firestore → **Rules**, replace the default with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Each user can only read/write their own data
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

Click **Publish**.

### 5. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in your values from step 1:

```
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abc123def456
```

> **Never commit `.env` to git.** It's already in `.gitignore`.

---

## Getting Started

```bash
# Install dependencies (includes firebase)
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

---

## Project Structure

```
src/
├── firebase/
│   ├── config.js       # Firebase app init (reads from env vars)
│   ├── auth.js         # Pure auth helpers (signUp, signIn, Google, reset)
│   └── firestore.js    # Firestore CRUD + real-time subscriptions
├── hooks/
│   ├── useAuth.js      # Auth context + provider + consumer hook
│   └── useDashboard.js # Dashboard state backed by Firestore listeners
├── components/
│   ├── AuthScreen.jsx              # Login / signup / reset UI
│   ├── Header.jsx                  # Nav + user avatar + sign-out
│   ├── MetricsStrip.jsx            # KPI cards
│   ├── ExperimentGrid.jsx          # Filter bar + card grid
│   ├── ExperimentCard.jsx          # Single experiment tile
│   ├── ExperimentModal.jsx         # Add/edit form
│   ├── ExperimentDetailPanel.jsx   # Slide-in detail
│   ├── StrategyView.jsx            # Strategy timeline
│   ├── AnalyticsView.jsx           # Charts
│   └── StatusBadge.jsx             # Status pill
├── data/
│   └── initialData.js  # Seed data + platform/category constants
├── utils/
│   └── helpers.js      # Pure utility functions
├── App.jsx             # Root — auth gate → LoadingScreen | AuthScreen | Dashboard
├── main.jsx            # Entry — wraps with <AuthProvider>
└── index.css           # Design tokens + global styles
```

### Data model (Firestore)

```
users/
  {uid}/
    experiments/
      {experimentId}   → { title, hypothesis, platform, category, status, startDate, endDate, result, strategyId, createdAt }
    strategies/
      {strategyId}     → { title, description, startDate, active, createdAt }
    growth/
      {monthId}        → { month, followers, engagement, views, index }
```

---

## Design Tokens

All colours, fonts, and shadows live in `src/index.css` as CSS variables:

```css
--amber          /* primary accent */
--bg-primary     /* page background */
--font-display   /* DM Serif Display */
--font-mono      /* IBM Plex Mono */
```

---

## License

MIT
