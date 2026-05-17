import React from 'react'

// ── Icon helpers (inline SVG, no extra deps) ──────────────────────────────────
export const IconPlay = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5v14l11-7L8 5z" />
  </svg>
)

export const IconPause = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
)

export const IconReset = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </svg>
)

export const IconFlag = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
    <line x1="4" y1="22" x2="4" y2="15" />
  </svg>
)

// ── Controls Component ────────────────────────────────────────────────────────
/**
 * Renders the Start/Pause and Reset buttons.
 * Optionally renders a Lap button (Stopwatch only).
 *
 * Props:
 *  isRunning   {boolean}
 *  canStart    {boolean}  - false when timer has no duration set
 *  onStart     {fn}
 *  onPause     {fn}
 *  onReset     {fn}
 *  onLap       {fn}       - if provided, renders Lap button
 *  lapDisabled {boolean}
 */
export default function Controls({
  isRunning,
  canStart = true,
  onStart,
  onPause,
  onReset,
  onLap,
  lapDisabled = false,
}) {
  return (
    <div className="controls" role="group" aria-label="Timer controls">
      {/* Reset */}
      <button
        id="btn-reset"
        className="btn btn-secondary"
        onClick={onReset}
        aria-label="Reset"
        title="Reset"
      >
        <IconReset />
        Reset
      </button>

      {/* Start / Pause (primary CTA) */}
      {isRunning ? (
        <button
          id="btn-pause"
          className="btn btn-primary"
          onClick={onPause}
          aria-label="Pause"
        >
          <IconPause />
          Pause
        </button>
      ) : (
        <button
          id="btn-start"
          className="btn btn-primary"
          onClick={onStart}
          disabled={!canStart}
          aria-label="Start"
        >
          <IconPlay />
          Start
        </button>
      )}

      {/* Lap (only on Stopwatch) */}
      {onLap && (
        <button
          id="btn-lap"
          className="btn-lap"
          onClick={onLap}
          disabled={lapDisabled}
          aria-label="Record lap"
          title="Record lap"
        >
          <IconFlag />
          Lap
        </button>
      )}
    </div>
  )
}
