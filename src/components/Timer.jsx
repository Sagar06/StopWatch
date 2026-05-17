import React, { useState, useCallback, useEffect, useRef } from 'react'
import { useTimer } from '../hooks/useTimer'
import { partsToMs, clamp } from '../utils/timeUtils'
import TimeDisplay from './TimeDisplay'
import Controls from './Controls'

const PRESETS = [
  { label: '1 min', h: 0, m: 1, s: 0 },
  { label: '3 min', h: 0, m: 3, s: 0 },
  { label: '5 min', h: 0, m: 5, s: 0 },
  { label: '10 min', h: 0, m: 10, s: 0 },
  { label: '15 min', h: 0, m: 15, s: 0 },
  { label: '30 min', h: 0, m: 30, s: 0 },
]

/**
 * Timer tab — custom time input (h/m/s), quick presets, countdown display.
 */
export default function Timer() {
  // Local input state (h/m/s fields)
  const [inputH, setInputH] = useState(0)
  const [inputM, setInputM] = useState(5)
  const [inputS, setInputS] = useState(0)

  // Alert state
  const [showAlert, setShowAlert] = useState(false)
  const [alertHiding, setAlertHiding] = useState(false)
  const alertTimerRef = useRef(null)

  const handleFinish = useCallback(() => {
    setShowAlert(true)
    setAlertHiding(false)
    clearTimeout(alertTimerRef.current)
    alertTimerRef.current = setTimeout(() => {
      setAlertHiding(true)
      setTimeout(() => setShowAlert(false), 350)
    }, 4000)
  }, [])

  const {
    remaining,
    totalDuration,
    isRunning,
    isFinished,
    progress,
    start,
    pause,
    reset,
    setDuration,
  } = useTimer(handleFinish)

  // Derived state
  const hasInput = partsToMs(inputH, inputM, inputS) > 0
  const canStart = hasInput || remaining > 0
  const status = isFinished
    ? 'finished'
    : isRunning
    ? 'running'
    : remaining > 0
    ? 'paused'
    : 'idle'

  // Color mode based on remaining fraction
  const colorMode = (() => {
    if (!totalDuration || isFinished) return 'normal'
    const frac = remaining / totalDuration
    if (frac <= 0.1) return 'danger'
    if (frac <= 0.25) return 'warning'
    return 'normal'
  })()

  const dismissAlert = useCallback(() => {
    clearTimeout(alertTimerRef.current)
    setAlertHiding(true)
    setTimeout(() => setShowAlert(false), 350)
  }, [])

  // Apply inputs → set duration (when not running)
  const applyInputs = useCallback(() => {
    const ms = partsToMs(inputH, inputM, inputS)
    if (ms > 0) setDuration(ms)
  }, [inputH, inputM, inputS, setDuration])

  const handleStart = useCallback(() => {
    // If timer is idle (no remaining), apply current inputs first
    if (remaining === 0) {
      const ms = partsToMs(inputH, inputM, inputS)
      if (ms <= 0) return
      setDuration(ms)
      // useTimer.start uses remainingRef so we call it after state is set
      // Trick: schedule start in next tick so state propagates via ref update
      setTimeout(() => start(), 0)
    } else {
      start()
    }
  }, [remaining, inputH, inputM, inputS, setDuration, start])

  const handleReset = useCallback(() => {
    reset()
    clearTimeout(alertTimerRef.current)
    setShowAlert(false)
  }, [reset])

  const handlePreset = useCallback(({ h, m, s }) => {
    setInputH(h); setInputM(m); setInputS(s)
    setDuration(partsToMs(h, m, s))
  }, [setDuration])

  const makeInputHandler = (setter, max) => (e) => {
    const val = clamp(parseInt(e.target.value) || 0, 0, max)
    setter(val)
  }

  // Update inputs when inputs change while idle
  useEffect(() => {
    if (!isRunning && remaining === 0) applyInputs()
  }, [inputH, inputM, inputS]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {/* Finish alert */}
      {showAlert && (
        <div
          className={`timer-alert ${alertHiding ? 'hiding' : ''}`}
          role="alert"
          onClick={dismissAlert}
          style={{ cursor: 'pointer' }}
        >
          <span className="timer-alert-icon">🎉</span>
          <div className="timer-alert-text">
            <span className="timer-alert-title">Time&apos;s up!</span>
            <span className="timer-alert-sub">Click to dismiss</span>
          </div>
        </div>
      )}

      <TimeDisplay
        ms={remaining}
        progress={progress}
        status={status}
        colorMode={colorMode}
        showHours={inputH > 0 || totalDuration >= 3600000}
      />

      {/* Time input fields */}
      <div className="timer-input-section">
        <span className="section-label">Set Duration</span>
        <div className="time-inputs">
          <div className="time-input-group">
            <label className="time-input-label" htmlFor="timer-hours">Hours</label>
            <input
              id="timer-hours"
              className="time-input"
              type="number"
              min="0"
              max="23"
              value={inputH}
              onChange={makeInputHandler(setInputH, 23)}
              disabled={isRunning}
              aria-label="Hours"
            />
          </div>
          <span className="time-separator" aria-hidden="true">:</span>
          <div className="time-input-group">
            <label className="time-input-label" htmlFor="timer-minutes">Min</label>
            <input
              id="timer-minutes"
              className="time-input"
              type="number"
              min="0"
              max="59"
              value={inputM}
              onChange={makeInputHandler(setInputM, 59)}
              disabled={isRunning}
              aria-label="Minutes"
            />
          </div>
          <span className="time-separator" aria-hidden="true">:</span>
          <div className="time-input-group">
            <label className="time-input-label" htmlFor="timer-seconds">Sec</label>
            <input
              id="timer-seconds"
              className="time-input"
              type="number"
              min="0"
              max="59"
              value={inputS}
              onChange={makeInputHandler(setInputS, 59)}
              disabled={isRunning}
              aria-label="Seconds"
            />
          </div>
        </div>

        {/* Presets */}
        <div className="presets">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              className="preset-btn"
              onClick={() => handlePreset(p)}
              disabled={isRunning}
              aria-label={`Set timer to ${p.label}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <Controls
        isRunning={isRunning}
        canStart={canStart}
        onStart={handleStart}
        onPause={pause}
        onReset={handleReset}
      />
    </>
  )
}
