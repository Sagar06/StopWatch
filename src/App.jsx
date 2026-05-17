import React, { useState } from 'react'
import Stopwatch from './components/Stopwatch'
import Timer from './components/Timer'

// ── Tab icon SVGs ─────────────────────────────────────────────────────────────
const IconStopwatch = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2.5" />
    <path d="M9 2h6" />
    <path d="M12 2v3" />
  </svg>
)

const IconTimer = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 2h4" />
    <path d="M12 14l3-3" />
    <circle cx="12" cy="14" r="8" />
    <path d="M12 6V2" />
  </svg>
)

const TABS = [
  { id: 'stopwatch', label: 'Stopwatch', Icon: IconStopwatch },
  { id: 'timer',     label: 'Timer',     Icon: IconTimer },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('stopwatch')

  return (
    <>
      {/* Animated background orbs */}
      <div className="bg-orbs" aria-hidden="true">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
      </div>

      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <div className="app-logo">
            <IconStopwatch />
            <h1 className="app-title">TimeKit</h1>
          </div>
          <p className="app-subtitle">Stopwatch &amp; Countdown Timer</p>
        </header>

        {/* Tab Navigation */}
        <nav className="tab-nav" role="tablist" aria-label="App modes">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              id={`tab-${id}`}
              role="tab"
              className={`tab-btn ${activeTab === id ? 'active' : ''}`}
              aria-selected={activeTab === id}
              aria-controls={`panel-${id}`}
              onClick={() => setActiveTab(id)}
            >
              <Icon />
              {label}
            </button>
          ))}
        </nav>

        {/* Main Card */}
        <main
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="main-card"
        >
          {activeTab === 'stopwatch' && <Stopwatch />}
          {activeTab === 'timer'     && <Timer />}
        </main>
      </div>
    </>
  )
}
