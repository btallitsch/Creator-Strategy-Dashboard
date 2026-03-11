# Creator Strategy Dashboard

A structured experimentation tracker for creators — YouTubers, bloggers, podcasters, and developer-audience builders.

Stop relying on intuition. Log experiments, track results, link them to strategies, and let the data guide your next pivot.

---

## Features

- **Experiment Tracker** — Log experiments with hypothesis, platform, category, status, and results
- **Strategy Timeline** — Record strategy changes and see which experiments belong to each phase
- **Analytics** — Visualise follower growth, engagement rate, monthly views, and experiment outcomes by platform
- **Filtering** — Search, filter by status and platform across all experiments
- **Responsive** — Works on desktop and mobile

---

## Tech Stack

| Layer      | Choice                        |
|------------|-------------------------------|
| Framework  | React 18 (Vite)               |
| Charts     | Recharts                      |
| Icons      | Lucide React                  |
| Fonts      | DM Serif Display + IBM Plex Mono + DM Sans (Google Fonts) |
| Styling    | Plain CSS with design tokens (no framework dependency) |
| State      | React hooks only (`useState`, `useMemo`, `useCallback`) |

---

## Project Structure

```
src/
├── components/
│   ├── Header.jsx                # Sticky nav + tab switcher
│   ├── MetricsStrip.jsx          # KPI cards (always visible)
│   ├── ExperimentGrid.jsx        # Filter bar + card grid
│   ├── ExperimentCard.jsx        # Individual experiment card
│   ├── ExperimentModal.jsx       # Add / Edit experiment form
│   ├── ExperimentDetailPanel.jsx # Slide-in detail view
│   ├── StrategyView.jsx          # Strategy timeline tab
│   ├── AnalyticsView.jsx         # Charts tab
│   └── StatusBadge.jsx           # Reusable status pill
├── hooks/
│   └── useDashboard.js           # All state + business logic
├── data/
│   └── initialData.js            # Seed data + constants
├── utils/
│   └── helpers.js                # Pure utility functions
├── App.jsx                       # Root: wires all components together
├── main.jsx                      # React entry point
└── index.css                     # Design tokens + global styles
```

**Architecture rule:** Components are pure UI. All state and logic lives in `useDashboard.js`. Utility functions are pure and importable anywhere.

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Extending the App

### Add a new field to experiments
1. Add the field to `EMPTY_FORM` in `ExperimentModal.jsx`
2. Add a form input inside the modal body
3. Display it in `ExperimentCard.jsx` or `ExperimentDetailPanel.jsx`
4. Update the `Experiment` typedef in `useDashboard.js`

### Add persistence (localStorage)
In `useDashboard.js`, replace `useState(initialExperiments)` with:
```js
const [experiments, setExperiments] = useState(() => {
  const saved = localStorage.getItem('csd-experiments');
  return saved ? JSON.parse(saved) : initialExperiments;
});
// Then add a useEffect to persist on change:
useEffect(() => {
  localStorage.setItem('csd-experiments', JSON.stringify(experiments));
}, [experiments]);
```

### Add a new chart
Add your data transformation in `AnalyticsView.jsx` and drop in a new Recharts component.

---

## Design Tokens

All colours, fonts, spacing, and shadows are defined as CSS variables in `src/index.css`:

```css
--bg-primary, --bg-card, --bg-elevated   /* backgrounds */
--amber, --green, --red, --blue          /* accent colours */
--font-display, --font-mono, --font-sans /* type scale */
```

Change these to rebrand the entire app instantly.

---

## License

MIT
