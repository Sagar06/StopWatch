import React, { useMemo } from 'react'
import { useStopwatch } from '../hooks/useStopwatch'
import { formatTime } from '../utils/timeUtils'
import TimeDisplay from './TimeDisplay'
import Controls from './Controls'

/**
 * Stopwatch tab — start/pause/reset + lap recording with best/worst highlighting.
 */
export default function Stopwatch() {
  const { elapsed, isRunning, laps, start, pause, reset, lap } = useStopwatch()

  // Derive status string
  const status = isRunning ? 'running' : elapsed > 0 ? 'paused' : 'idle'

  // Stopwatch ring spins every 60 seconds (progress resets each minute)
  const progress = (elapsed % 60000) / 60000

  // Identify fastest/slowest laps (lap deltas)
  const lapDeltas = useMemo(() => {
    return laps.map((lapMs, i) => (i === 0 ? lapMs : lapMs - laps[i - 1]))
  }, [laps])

  const fastestIdx = useMemo(() => {
    if (lapDeltas.length < 2) return -1
    return lapDeltas.indexOf(Math.min(...lapDeltas))
  }, [lapDeltas])

  const slowestIdx = useMemo(() => {
    if (lapDeltas.length < 2) return -1
    return lapDeltas.indexOf(Math.max(...lapDeltas))
  }, [lapDeltas])

  const getLapClass = (i) => {
    if (i === fastestIdx) return 'fastest'
    if (i === slowestIdx) return 'slowest'
    return ''
  }

  const getLapTag = (i) => {
    if (i === fastestIdx) return <span className="lap-tag fastest">Best</span>
    if (i === slowestIdx) return <span className="lap-tag slowest">Slow</span>
    return null
  }

  return (
    <>
      <TimeDisplay
        ms={elapsed}
        progress={progress}
        status={status}
        showHours={elapsed >= 3600000}
      />

      <Controls
        isRunning={isRunning}
        onStart={start}
        onPause={pause}
        onReset={reset}
        onLap={lap}
        lapDisabled={!isRunning}
      />

      {/* Lap List */}
      <div className="lap-section">
        <div className="lap-header">
          <span className="lap-count">
            {laps.length === 0
              ? 'No laps recorded'
              : `${laps.length} Lap${laps.length !== 1 ? 's' : ''}`}
          </span>
          {laps.length > 0 && (
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Total: {formatTime(elapsed).formatted}
            </span>
          )}
        </div>

        <div className="laps-list" role="list" aria-label="Lap times">
          {laps.length === 0 ? (
            <p className="no-laps">Tap Lap while the stopwatch is running</p>
          ) : (
            /* Render newest first */
            [...laps].reverse().map((lapMs, reversedIdx) => {
              const i = laps.length - 1 - reversedIdx
              const delta = i === 0 ? lapMs : lapMs - laps[i - 1]
              const { formatted: lapFormatted, formattedMs } = formatTime(delta)
              return (
                <div
                  key={i}
                  className={`lap-item ${getLapClass(i)}`}
                  role="listitem"
                >
                  <span className="lap-num">#{i + 1}</span>
                  <span className="lap-time">
                    {lapFormatted}
                    <span style={{ color: 'var(--accent-primary)', fontSize: '0.75em' }}>
                      .{formattedMs}
                    </span>
                  </span>
                  {getLapTag(i)}
                </div>
              )
            })
          )}
        </div>
      </div>
    </>
  )
}
