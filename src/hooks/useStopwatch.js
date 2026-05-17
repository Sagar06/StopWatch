import { useRef, useState, useCallback } from 'react'

/**
 * useStopwatch — manages elapsed time with lap tracking.
 * Uses a ref-based approach to avoid stale closure issues with setInterval.
 */
export function useStopwatch() {
  const [elapsed, setElapsed] = useState(0)       // total ms elapsed
  const [isRunning, setIsRunning] = useState(false)
  const [laps, setLaps] = useState([])

  const intervalRef = useRef(null)
  const startTimeRef = useRef(0)    // wall-clock time when interval started
  const accumulatedRef = useRef(0)  // ms accumulated before the last pause

  const start = useCallback(() => {
    if (isRunning) return
    startTimeRef.current = Date.now()
    intervalRef.current = setInterval(() => {
      setElapsed(accumulatedRef.current + (Date.now() - startTimeRef.current))
    }, 30)
    setIsRunning(true)
  }, [isRunning])

  const pause = useCallback(() => {
    if (!isRunning) return
    clearInterval(intervalRef.current)
    accumulatedRef.current += Date.now() - startTimeRef.current
    setIsRunning(false)
  }, [isRunning])

  const reset = useCallback(() => {
    clearInterval(intervalRef.current)
    accumulatedRef.current = 0
    setElapsed(0)
    setLaps([])
    setIsRunning(false)
  }, [])

  const lap = useCallback(() => {
    if (!isRunning) return
    setLaps(prev => [...prev, elapsed])
  }, [isRunning, elapsed])

  return { elapsed, isRunning, laps, start, pause, reset, lap }
}
