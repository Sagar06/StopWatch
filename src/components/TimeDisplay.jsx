import React, { useMemo } from 'react'
import { formatTime } from '../utils/timeUtils'

const CIRCUMFERENCE = 2 * Math.PI * 54 // radius=54

/**
 * TimeDisplay — animated ring + time text + ms + status badge.
 *
 * Props:
 *  ms        {number}  - current milliseconds to display
 *  progress  {number}  - ring fill 0.0–1.0 (0 = empty, 1 = full)
 *  status    {string}  - 'idle' | 'running' | 'paused' | 'finished'
 *  colorMode {string}  - 'normal' | 'warning' | 'danger' (timer countdown colors)
 *  showHours {boolean}
 */
export default function TimeDisplay({
  ms = 0,
  progress = 0,
  status = 'idle',
  colorMode = 'normal',
  showHours = false,
}) {
  const { formatted, formattedMs } = useMemo(() => formatTime(ms, showHours), [ms, showHours])

  const dashOffset = useMemo(
    () => CIRCUMFERENCE * (1 - progress),
    [progress]
  )

  const ringColor = useMemo(() => {
    if (colorMode === 'danger') return ['#f87171', '#fb923c']
    if (colorMode === 'warning') return ['#fb923c', '#fbbf24']
    return ['#7c6aff', '#a855f7']
  }, [colorMode])

  const statusLabels = {
    idle: 'Ready',
    running: 'Running',
    paused: 'Paused',
    finished: 'Finished!',
  }

  return (
    <div className="time-display-wrapper">
      <div className="time-ring">
        <svg className="time-ring-svg" viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={ringColor[0]} />
              <stop offset="100%" stopColor={ringColor[1]} />
            </linearGradient>
          </defs>
          {/* Track */}
          <circle className="time-ring-bg" cx="60" cy="60" r="54" />
          {/* Progress */}
          <circle
            className="time-ring-progress"
            cx="60"
            cy="60"
            r="54"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            style={{ stroke: 'url(#ringGradient)' }}
          />
        </svg>

        <div className="time-text-group">
          <span className="time-display" aria-live="polite" aria-label={`Time: ${formatted}`}>
            {formatted}
          </span>
          <span className="time-ms" aria-hidden="true">.{formattedMs}</span>
        </div>
      </div>

      <span className={`status-badge ${status}`}>
        <span className="status-dot" />
        {statusLabels[status] ?? status}
      </span>
    </div>
  )
}
