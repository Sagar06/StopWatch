import { useRef, useState, useCallback, useEffect } from 'react'

/**
 * useTimer — counts DOWN from a given duration (ms).
 * Calls onFinish when it reaches zero.
 */
export function useTimer(onFinish) {
  const [remaining, setRemaining] = useState(0)   // ms left
  const [totalDuration, setTotalDuration] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  const intervalRef = useRef(null)
  const endTimeRef = useRef(0)       // absolute wall-clock finish time
  const remainingRef = useRef(0)     // latest remaining ms (for closure-safe reads)

  // Keep ref in sync
  useEffect(() => { remainingRef.current = remaining }, [remaining])

  const start = useCallback(() => {
    if (isRunning || remainingRef.current <= 0) return
    endTimeRef.current = Date.now() + remainingRef.current
    intervalRef.current = setInterval(() => {
      const left = Math.max(0, endTimeRef.current - Date.now())
      setRemaining(left)
      if (left === 0) {
        clearInterval(intervalRef.current)
        setIsRunning(false)
        setIsFinished(true)
        onFinish?.()
      }
    }, 30)
    setIsRunning(true)
    setIsFinished(false)
  }, [isRunning, onFinish])

  const pause = useCallback(() => {
    if (!isRunning) return
    clearInterval(intervalRef.current)
    setIsRunning(false)
  }, [isRunning])

  const reset = useCallback((durationMs) => {
    clearInterval(intervalRef.current)
    const dur = durationMs ?? totalDuration
    setRemaining(dur)
    remainingRef.current = dur
    setIsRunning(false)
    setIsFinished(false)
  }, [totalDuration])

  const setDuration = useCallback((durationMs) => {
    clearInterval(intervalRef.current)
    setTotalDuration(durationMs)
    setRemaining(durationMs)
    remainingRef.current = durationMs
    setIsRunning(false)
    setIsFinished(false)
  }, [])

  // progress 0–1
  const progress = totalDuration > 0 ? 1 - remaining / totalDuration : 0

  return {
    remaining,
    totalDuration,
    isRunning,
    isFinished,
    progress,
    start,
    pause,
    reset,
    setDuration,
  }
}
