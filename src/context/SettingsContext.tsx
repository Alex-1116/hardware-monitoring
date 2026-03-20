import { createContext, useContext, type ReactNode } from 'react'
import type { AppSettings } from '../types'
import { DEFAULT_SETTINGS } from '../types'

interface SettingsContextType {
  settings: AppSettings
  updateSettings: (updates: Partial<AppSettings>) => void
  resetSettings: () => void
  toggleTheme: () => void
}

const SettingsContext = createContext<SettingsContextType | null>(null)

interface SettingsProviderProps {
  children: ReactNode
  settings: AppSettings
  updateSettings: (updates: Partial<AppSettings>) => void
  resetSettings: () => void
  toggleTheme: () => void
}

export function SettingsProvider({
  children,
  settings,
  updateSettings,
  resetSettings,
  toggleTheme
}: SettingsProviderProps) {
  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings, toggleTheme }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettingsContext() {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error('useSettingsContext must be used within a SettingsProvider')
  }
  return context
}
