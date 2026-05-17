/**
 * Formats milliseconds to HH:MM:SS (and optional ms fraction).
 * @param {number} ms - Total milliseconds
 * @param {boolean} showHours - Always show HH even when 0
 * @returns {{ hours, minutes, seconds, ms, formatted, formattedMs }}
 */
export function formatTime(ms, showHours = false) {
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const milliseconds = Math.floor((ms % 1000) / 10) // 0–99

  const pad = (n) => String(n).padStart(2, '0')

  const formatted = hours > 0 || showHours
    ? `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
    : `${pad(minutes)}:${pad(seconds)}`

  return {
    hours,
    minutes,
    seconds,
    ms: milliseconds,
    formatted,
    formattedMs: pad(milliseconds),
  }
}

/**
 * Converts h/m/s parts to total milliseconds.
 */
export function partsToMs(hours = 0, minutes = 0, seconds = 0) {
  return ((hours * 3600) + (minutes * 60) + seconds) * 1000
}

/**
 * Clamps a numeric value to [min, max].
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}
