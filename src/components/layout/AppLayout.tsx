import { Outlet } from 'react-router'
import { ScrollManager } from '@/components/layout/ScrollManager'
import { SiteHeader } from '@/components/layout/SiteHeader'

export function AppLayout() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <ScrollManager />
    </div>
  )
}
