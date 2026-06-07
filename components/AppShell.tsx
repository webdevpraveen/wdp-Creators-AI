'use client'

import { usePathname } from 'next/navigation'
import Sidebar from './Sidebar'
import { DemoModeProvider } from '@/context/DemoModeContext'

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isSetup = pathname === '/setup'

  if (isSetup) {
    return <DemoModeProvider>{children}</DemoModeProvider>
  }

  return (
    <DemoModeProvider>
      <Sidebar />
      <main className="app-main-content" style={{ marginLeft: 230, flex: 1, maxWidth: 'calc(100vw - 230px)' }}>
        {children}
      </main>
    </DemoModeProvider>
  )
}
