'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

interface DemoModeContextType {
  isDemo: boolean
  toggleDemo: () => void
}

const DemoModeContext = createContext<DemoModeContextType>({
  isDemo: true, // Default to true (Demo Mode enabled)
  toggleDemo: () => {},
})

export function DemoModeProvider({ children }: { children: React.ReactNode }) {
  const [isDemo, setIsDemo] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('demo_mode')
    if (saved !== null) {
      setIsDemo(saved === 'true')
    }
  }, [])

  const toggleDemo = () => {
    setIsDemo((prev) => {
      const newVal = !prev
      localStorage.setItem('demo_mode', String(newVal))
      return newVal
    })
  }

  return (
    <DemoModeContext.Provider value={{ isDemo, toggleDemo }}>
      {children}
    </DemoModeContext.Provider>
  )
}

export function useDemoMode() {
  return useContext(DemoModeContext)
}
