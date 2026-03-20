import { useEffect, useRef } from 'react'
import type { HardwareData, Settings } from '../types'

export const useAlerts = (data: HardwareData, settings: Settings) => {
  const alertedRef = useRef<Set<string>>(new Set())

  useEffect(() => {
    if (!settings.alerts.enabled) return

    const alerts: string[] = []

    if (data.cpu && data.cpu.temperature > settings.alerts.cpuTempThreshold) {
      const key = `cpu-temp-${Math.floor(Date.now() / 60000)}`
      if (!alertedRef.current.has(key)) {
        alerts.push(`CPU 温度过高: ${data.cpu.temperature.toFixed(1)}°C`)
        alertedRef.current.add(key)
        setTimeout(() => alertedRef.current.delete(key), 60000)
      }
    }

    data.gpus.forEach((gpu, index) => {
      if (gpu.temperature > settings.alerts.gpuTempThreshold) {
        const key = `gpu-temp-${index}-${Math.floor(Date.now() / 60000)}`
        if (!alertedRef.current.has(key)) {
          alerts.push(`${gpu.name} 温度过高: ${gpu.temperature.toFixed(1)}°C`)
          alertedRef.current.add(key)
          setTimeout(() => alertedRef.current.delete(key), 60000)
        }
      }
    })

    if (data.memory && data.memory.usage > settings.alerts.memoryThreshold) {
      const key = `memory-${Math.floor(Date.now() / 60000)}`
      if (!alertedRef.current.has(key)) {
        alerts.push(`内存使用率过高: ${data.memory.usage.toFixed(1)}%`)
        alertedRef.current.add(key)
        setTimeout(() => alertedRef.current.delete(key), 60000)
      }
    }

    alerts.forEach(alert => {
      console.warn('[Hardware Alert]', alert)
    })
  }, [data, settings])
}
