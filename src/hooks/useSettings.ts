import { useState, useEffect, useCallback } from 'react'
import type { Settings } from '../types'
import { defaultSettings } from '../types'

const STORAGE_KEY = 'hardware-monitor-settings'

export const useSettings = () => {
  const [settings, setSettings] = useState<Settings>(defaultSettings)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setSettings({ ...defaultSettings, ...parsed })
      } catch {
        setSettings(defaultSettings)
      }
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    }
  }, [settings, loaded])

  const updateSettings = useCallback((updates: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...updates }))
  }, [])

  const updateAlertSettings = useCallback((updates: Partial<Settings['alerts']>) => {
    setSettings(prev => ({
      ...prev,
      alerts: { ...prev.alerts, ...updates }
    }))
  }, [])

  const updateFloatWindowSettings = useCallback((updates: Partial<Settings['floatWindow']>) => {
    setSettings(prev => ({
      ...prev,
      floatWindow: { ...prev.floatWindow, ...updates }
    }))
  }, [])

  return {
    settings,
    loaded,
    updateSettings,
    updateAlertSettings,
    updateFloatWindowSettings
  }
}
