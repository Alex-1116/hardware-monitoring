import { useState, useEffect, useCallback, useRef } from 'react'
import type { AllHardwareInfo } from '../types'

export function useHardwareMonitor(interval: number = 2000) {
  const [hardwareInfo, setHardwareInfo] = useState<AllHardwareInfo | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const fetchHardwareInfo = useCallback(async () => {
    try {
      if (!window.electronAPI) {
        setError('Electron API not available')
        setIsLoading(false)
        return
      }
      
      const info = await window.electronAPI.getAllInfo()
      setHardwareInfo(info)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch hardware info')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const refresh = useCallback(() => {
    setIsLoading(true)
    fetchHardwareInfo()
  }, [fetchHardwareInfo])

  useEffect(() => {
    fetchHardwareInfo()

    if (interval > 0) {
      intervalRef.current = setInterval(fetchHardwareInfo, interval)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [interval, fetchHardwareInfo])

  return { hardwareInfo, isLoading, error, refresh }
}
