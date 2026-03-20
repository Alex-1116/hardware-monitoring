import { useState, useEffect, useCallback, useRef } from 'react'
import type { HardwareData, Settings } from '../types'

const initialData: HardwareData = {
  cpu: null,
  memory: null,
  gpus: [],
  disks: [],
  fans: [],
  systemInfo: null
}

export const useHardwareData = (settings: Settings) => {
  const [data, setData] = useState<HardwareData>(initialData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const fetchData = useCallback(async () => {
    try {
      // Check if running in Electron environment
      const api = window.hardwareAPI
      
      if (!api) {
        // Check if we're in a browser environment (not Electron)
        if (typeof window !== 'undefined' && !window.process) {
          throw new Error('Hardware API not available - 请在 Electron 环境中运行此应用')
        }
        throw new Error('Hardware API not available - 预加载脚本可能未正确加载')
      }

      const [cpu, memory, gpus, disks, fans, systemInfo] = await Promise.all([
        api.getCpuData(),
        api.getMemoryData(),
        api.getGpuData(),
        api.getDiskData(),
        api.getFansData(),
        api.getSystemInfo()
      ])

      setData({
        cpu,
        memory,
        gpus,
        disks,
        fans,
        systemInfo
      })
      setError(null)
    } catch (err) {
      console.error('[useHardwareData] Error:', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch hardware data')
    } finally {
      setLoading(false)
    }
  }, [])

  const startMonitoring = useCallback(() => {
    fetchData()
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    intervalRef.current = setInterval(fetchData, settings.refreshInterval)
  }, [fetchData, settings.refreshInterval])

  const stopMonitoring = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const refresh = useCallback(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    startMonitoring()
    return () => stopMonitoring()
  }, [startMonitoring, stopMonitoring])

  return {
    data,
    loading,
    error,
    refresh
  }
}
