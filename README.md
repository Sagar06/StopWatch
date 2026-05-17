# ⏱ TimeKit — Stopwatch & Timer App

A polished, accessible **Stopwatch & Countdown Timer** built with **React + Vite**.

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-Vanilla-blue)

## ✨ Features

### Stopwatch
- ▶️ Start, ⏸ Pause, 🔄 Reset
- 🏁 Lap recording with **best / slowest** lap highlighting
- Animated progress ring (resets every 60 s)

### Timer
- Custom **Hours : Minutes : Seconds** input
- ⚡ Quick preset buttons (1 min → 30 min)
- Color-coded countdown ring (normal → warning → danger)
- 🎉 Finish notification alert

### UI / UX
- Dark glassmorphism design with animated background orbs
- `Space Mono` monospace font for crisp time display
- Fully **accessible** (ARIA roles, live regions, keyboard navigation)
- **Responsive** — works on mobile and desktop

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 🗂 Project Structure

```
src/
├── components/
│   ├── Controls.jsx      # Start/Pause/Reset/Lap buttons
│   ├── Stopwatch.jsx     # Stopwatch tab
│   ├── TimeDisplay.jsx   # Animated ring + time text
│   └── Timer.jsx         # Countdown timer tab
├── hooks/
│   ├── useStopwatch.js   # Wall-clock stopwatch logic
│   └── useTimer.js       # Wall-clock countdown logic
├── utils/
│   └── timeUtils.js      # Format / conversion helpers
├── App.jsx               # Tab navigation shell
├── index.css             # Design tokens + global styles
└── main.jsx              # React entry point
```

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| Vite 6 | Build tool & dev server |
| Vanilla CSS | Styling (no Tailwind) |
| Space Mono | Monospace display font |
| Inter | UI sans-serif font |

## 📄 License

MIT
